import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { CATALOG_PRODUCTS, type Category } from "./catalog";
import { hashPassword } from "./security";

const DATA_DIR =
  process.env.SHEETCRAFT_DATA_DIR ||
  (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
    ? path.join(os.tmpdir(), "sheetcraft-data")
    : path.join(process.cwd(), ".data"));
const DB_PATH = path.join(DATA_DIR, "sheetcraft.sqlite");

export interface DbProduct {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  description: string;
  price_cents: number;
  compare_at_cents: number | null;
  category: Category;
  badge: string | null;
  audience: string;
  preview_image: string;
  google_sheets_view_url: string;
  google_sheets_copy_url: string;
  features_json: string;
  instructions_json: string;
  compatibility_json: string;
  preview_tabs_json: string;
  published: number;
  created_at: string;
}

export interface DbProductFile {
  id: string;
  product_id: string;
  file_path: string;
  format: string;
  label: string;
}

export interface DbCoupon {
  id: string;
  code: string;
  discount_percent: number;
  active: number;
  expires_at: string | null;
}

export interface DbOrder {
  id: string;
  order_number: string;
  user_id: string | null;
  customer_name: string;
  customer_email: string;
  billing_country: string;
  subtotal_cents: number;
  discount_cents: number;
  total_cents: number;
  coupon_code: string | null;
  status: "pending" | "paid" | "failed" | "refunded";
  created_at: string;
}

const globalForDb = globalThis as unknown as { __sheetcraftDb?: DatabaseSync };

export function getDb(): DatabaseSync {
  if (globalForDb.__sheetcraftDb) return globalForDb.__sheetcraftDb;

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'customer',
      country TEXT DEFAULT 'US',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      short_description TEXT NOT NULL,
      description TEXT NOT NULL,
      price_cents INTEGER NOT NULL,
      compare_at_cents INTEGER,
      category TEXT NOT NULL,
      badge TEXT,
      audience TEXT NOT NULL,
      preview_image TEXT NOT NULL,
      google_sheets_view_url TEXT NOT NULL,
      google_sheets_copy_url TEXT NOT NULL,
      features_json TEXT NOT NULL,
      instructions_json TEXT NOT NULL,
      compatibility_json TEXT NOT NULL,
      preview_tabs_json TEXT NOT NULL,
      published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS product_files (
      id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      file_path TEXT NOT NULL,
      format TEXT NOT NULL,
      label TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS carts (
      id TEXT PRIMARY KEY,
      user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cart_items (
      id TEXT PRIMARY KEY,
      cart_id TEXT NOT NULL REFERENCES carts(id) ON DELETE CASCADE,
      product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      quantity INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      order_number TEXT NOT NULL UNIQUE,
      user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      billing_country TEXT NOT NULL,
      subtotal_cents INTEGER NOT NULL,
      discount_cents INTEGER NOT NULL DEFAULT 0,
      total_cents INTEGER NOT NULL,
      coupon_code TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      product_id TEXT NOT NULL REFERENCES products(id),
      product_title TEXT NOT NULL,
      price_cents INTEGER NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS payments (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      provider TEXT NOT NULL,
      provider_ref TEXT NOT NULL,
      payment_status TEXT NOT NULL,
      verified_via_webhook INTEGER NOT NULL DEFAULT 0,
      verified_at TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS downloads (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      file_id TEXT NOT NULL REFERENCES product_files(id) ON DELETE CASCADE,
      download_count INTEGER NOT NULL DEFAULT 0,
      expiry TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS coupons (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL UNIQUE,
      discount_percent INTEGER NOT NULL,
      active INTEGER NOT NULL DEFAULT 1,
      expires_at TEXT
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      author_name TEXT NOT NULL,
      product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      rating INTEGER NOT NULL,
      comment TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS email_logs (
      id TEXT PRIMARY KEY,
      order_id TEXT REFERENCES orders(id) ON DELETE CASCADE,
      recipient_email TEXT NOT NULL,
      subject TEXT NOT NULL,
      status TEXT NOT NULL,
      sent_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  seedInitialData(db);
  globalForDb.__sheetcraftDb = db;
  return db;
}

function seedInitialData(db: DatabaseSync) {
  const existingProducts = db.prepare("SELECT COUNT(*) as cnt FROM products").get() as { cnt: number };
  const now = new Date().toISOString();

  if (existingProducts.cnt === 0) {
    const insertProduct = db.prepare(`
      INSERT INTO products (
        id, slug, title, short_description, description, price_cents, compare_at_cents,
        category, badge, audience, preview_image, google_sheets_view_url, google_sheets_copy_url,
        features_json, instructions_json, compatibility_json, preview_tabs_json, published, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
    `);

    const insertFile = db.prepare(`
      INSERT INTO product_files (id, product_id, file_path, format, label)
      VALUES (?, ?, ?, ?, ?)
    `);

    for (const p of CATALOG_PRODUCTS) {
      insertProduct.run(
        p.id,
        p.slug,
        p.title,
        p.shortDescription,
        p.description,
        p.priceCents,
        p.compareAtCents ?? null,
        p.category,
        p.badge ?? null,
        p.audience,
        p.previewImage,
        p.googleSheetsViewUrl,
        p.googleSheetsCopyUrl,
        JSON.stringify(p.features),
        JSON.stringify(p.instructions),
        JSON.stringify(p.compatibility),
        JSON.stringify(p.previewTabs),
        now
      );

      if (p.id === "prod_starter_bundle") {
        const individualProducts = CATALOG_PRODUCTS.filter((item) => item.id !== "prod_starter_bundle");
        for (const ind of individualProducts) {
          for (const f of ind.files) {
            insertFile.run(
              `file_bundle_${ind.slug}_${f.format}`,
              p.id,
              f.filename,
              f.format,
              `${ind.title} — ${f.label}`
            );
          }
        }
      } else {
        for (const f of p.files) {
          insertFile.run(`file_${p.slug}_${f.format}`, p.id, f.filename, f.format, f.label);
        }
      }
    }
  }

  const existingCoupons = db.prepare("SELECT COUNT(*) as cnt FROM coupons").get() as { cnt: number };
  if (existingCoupons.cnt === 0) {
    const insCoupon = db.prepare(
      "INSERT INTO coupons (id, code, discount_percent, active, expires_at) VALUES (?, ?, ?, 1, ?)"
    );
    insCoupon.run("coup_launch10", "LAUNCH10", 10, "2027-12-31T23:59:59.000Z");
    insCoupon.run("coup_save15", "SAVE15", 15, "2027-12-31T23:59:59.000Z");
    insCoupon.run("coup_welcome20", "WELCOME20", 20, "2027-12-31T23:59:59.000Z");
  }

  const existingUsers = db.prepare("SELECT COUNT(*) as cnt FROM users").get() as { cnt: number };
  if (existingUsers.cnt === 0) {
    const insUser = db.prepare(
      "INSERT INTO users (id, name, email, password_hash, role, country, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
    );
    const adminEmail = (process.env.ADMIN_EMAIL || "admin@sheetcraft.site").trim().toLowerCase();
    const adminPass = process.env.ADMIN_PASSWORD || crypto.randomBytes(16).toString("hex");
    const customerPass = process.env.DEMO_CUSTOMER_PASSWORD || crypto.randomBytes(16).toString("hex");

    insUser.run(
      "usr_admin_1",
      "SheetCraft Owner",
      adminEmail,
      hashPassword(adminPass),
      "admin",
      "IN",
      now
    );
    insUser.run(
      "usr_customer_1",
      "Alex Morgan",
      "alex@example.com",
      hashPassword(customerPass),
      "customer",
      "US",
      now
    );
  }

  const existingOrders = db.prepare("SELECT COUNT(*) as cnt FROM orders").get() as { cnt: number };
  if (existingOrders.cnt === 0) {
    const expiry = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    const demoOrders = [
      {
        id: "ord_demo_1001",
        num: "SC-2026-1001",
        userId: "usr_customer_1",
        name: "Alex Morgan",
        email: "alex@example.com",
        country: "US",
        productId: "prod_starter_bundle",
        title: "SheetCraft Starter Bundle",
        price: 2900,
        provider: "Stripe",
        daysAgo: 4,
      },
      {
        id: "ord_demo_1002",
        num: "SC-2026-1002",
        userId: null,
        name: "Priya Nair",
        email: "priya.nair@example.in",
        country: "IN",
        productId: "prod_business_finance",
        title: "Business Finance Kit",
        price: 1200,
        provider: "Razorpay International",
        daysAgo: 2,
      },
      {
        id: "ord_demo_1003",
        num: "SC-2026-1003",
        userId: null,
        name: "Liam Bennett",
        email: "liam.bennett@example.co.uk",
        country: "UK",
        productId: "prod_monthly_budget",
        title: "Monthly Budget Planner",
        price: 900,
        provider: "PayPal",
        daysAgo: 1,
      },
    ];

    for (const o of demoOrders) {
      const createdAt = new Date(Date.now() - o.daysAgo * 86400_000).toISOString();
      db.prepare(
        `INSERT INTO orders (id, order_number, user_id, customer_name, customer_email, billing_country, subtotal_cents, discount_cents, total_cents, coupon_code, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, NULL, 'paid', ?)`
      ).run(o.id, o.num, o.userId, o.name, o.email, o.country, o.price, o.price, createdAt);

      db.prepare(
        `INSERT INTO order_items (id, order_id, product_id, product_title, price_cents, quantity)
         VALUES (?, ?, ?, ?, ?, 1)`
      ).run(`oi_${o.id}`, o.id, o.productId, o.title, o.price);

      db.prepare(
        `INSERT INTO payments (id, order_id, provider, provider_ref, payment_status, verified_via_webhook, verified_at, created_at)
         VALUES (?, ?, ?, ?, 'succeeded', 1, ?, ?)`
      ).run(`pay_${o.id}`, o.id, o.provider, `gw_${crypto.randomBytes(6).toString("hex")}`, createdAt, createdAt);

      const files = db
        .prepare("SELECT id FROM product_files WHERE product_id = ?")
        .all(o.productId) as { id: string }[];
      for (const f of files) {
        db.prepare(
          `INSERT INTO downloads (id, order_id, file_id, download_count, expiry, created_at)
           VALUES (?, ?, ?, 1, ?, ?)`
        ).run(`dl_${o.id}_${f.id}`, o.id, f.id, expiry, createdAt);
      }

      db.prepare(
        `INSERT INTO email_logs (id, order_id, recipient_email, subject, status, sent_at)
         VALUES (?, ?, ?, ?, 'sent', ?)`
      ).run(`em_${o.id}`, o.id, o.email, `Your SheetCraft Order ${o.num} & Downloads`, createdAt);
    }
  }

  const existingReviews = db.prepare("SELECT COUNT(*) as cnt FROM reviews").get() as { cnt: number };
  if (existingReviews.cnt === 0) {
    const insRev = db.prepare(
      "INSERT INTO reviews (id, user_id, author_name, product_id, rating, comment, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
    );
    insRev.run(
      "rev_1",
      "usr_customer_1",
      "Alex M. (USA)",
      "prod_monthly_budget",
      5,
      "Set up my entire November budget in 10 minutes. The variance column immediately caught two unused subscriptions.",
      now
    );
    insRev.run(
      "rev_2",
      null,
      "Priya N. (India)",
      "prod_business_finance",
      5,
      "Cleanest freelance invoice & P&L sheet I have used. Works seamlessly in both Excel and Google Sheets.",
      now
    );
    insRev.run(
      "rev_3",
      null,
      "Daniel K. (UK)",
      "prod_gym_workout",
      5,
      "Love having automatic 1RM and weekly training volume without paying $12/month for another fitness app.",
      now
    );
  }
}

export function getPublishedProducts(): DbProduct[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM products WHERE published = 1 ORDER BY price_cents ASC, title ASC")
    .all() as unknown as DbProduct[];
  return rows.map((row) => ({ ...row }));
}

export function getProductBySlug(slug: string): DbProduct | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM products WHERE slug = ?").get(slug) as DbProduct | undefined;
  return row ? { ...row } : null;
}

export function getProductFiles(productId: string): DbProductFile[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM product_files WHERE product_id = ? ORDER BY format ASC")
    .all(productId) as unknown as DbProductFile[];
  return rows.map((row) => ({ ...row }));
}

export function getProductReviews(productId: string) {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM reviews WHERE product_id = ? ORDER BY created_at DESC")
    .all(productId) as unknown as {
      id: string;
      author_name: string;
      rating: number;
      comment: string;
      created_at: string;
    }[];
  return rows.map((row) => ({ ...row }));
}
