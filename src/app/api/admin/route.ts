import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth";
import { getDb, type DbCoupon, type DbOrder, type DbProduct } from "@/lib/db";

async function requireAdmin() {
  const session = await getCurrentSession();
  if (!session || session.role !== "admin") {
    return null;
  }
  return session;
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin authorization required." }, { status: 403 });
  }

  const db = getDb();
  const products = db.prepare("SELECT * FROM products ORDER BY created_at DESC").all() as unknown as DbProduct[];
  const orders = db
    .prepare(
      `SELECT o.*, p.provider, p.payment_status, p.verified_via_webhook
       FROM orders o
       LEFT JOIN payments p ON p.order_id = o.id
       ORDER BY o.created_at DESC`
    )
    .all() as unknown as (DbOrder & { provider: string; payment_status: string; verified_via_webhook: number })[];
  const coupons = db.prepare("SELECT * FROM coupons ORDER BY code ASC").all() as unknown as DbCoupon[];
  const emailLogs = db.prepare("SELECT * FROM email_logs ORDER BY sent_at DESC LIMIT 20").all();
  const contactMessages = db.prepare("SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 20").all();

  const paidOrders = orders.filter((o) => o.status === "paid");
  const totalRevenueCents = paidOrders.reduce((sum, o) => sum + o.total_cents, 0);
  const totalCustomers = (
    db.prepare("SELECT COUNT(DISTINCT LOWER(customer_email)) as cnt FROM orders WHERE status = 'paid'").get() as {
      cnt: number;
    }
  ).cnt;
  const averageOrderValueCents =
    paidOrders.length > 0 ? Math.round(totalRevenueCents / paidOrders.length) : 0;

  const bestSellers = db
    .prepare(
      `SELECT oi.product_title as title, SUM(oi.quantity) as units, SUM(oi.price_cents * oi.quantity) as revenue_cents
       FROM order_items oi
       JOIN orders o ON o.id = oi.order_id
       WHERE o.status = 'paid'
       GROUP BY oi.product_title
       ORDER BY units DESC, revenue_cents DESC`
    )
    .all();

  return NextResponse.json({
    kpis: {
      totalRevenueCents,
      totalOrders: orders.length,
      paidOrdersCount: paidOrders.length,
      totalCustomers,
      averageOrderValueCents,
      conversionRate: orders.length > 0 ? Math.round((paidOrders.length / orders.length) * 1000) / 10 : 0,
    },
    bestSellers,
    products,
    orders,
    coupons,
    emailLogs,
    contactMessages,
  });
}

export async function POST(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin authorization required." }, { status: 403 });
  }

  try {
    const body = (await req.json()) as {
      action:
        | "toggle-publish"
        | "update-price"
        | "create-product"
        | "refund-order"
        | "resend-email"
        | "create-coupon"
        | "toggle-coupon";
      productId?: string;
      priceCents?: number;
      title?: string;
      shortDescription?: string;
      category?: string;
      orderId?: string;
      code?: string;
      discountPercent?: number;
      couponId?: string;
    };

    const db = getDb();

    if (body.action === "toggle-publish" && body.productId) {
      db.prepare("UPDATE products SET published = CASE WHEN published = 1 THEN 0 ELSE 1 END WHERE id = ?").run(
        body.productId
      );
      return NextResponse.json({ ok: true });
    }

    if (body.action === "update-price" && body.productId && typeof body.priceCents === "number") {
      const cents = Math.max(100, Math.round(body.priceCents));
      db.prepare("UPDATE products SET price_cents = ? WHERE id = ?").run(cents, body.productId);
      return NextResponse.json({ ok: true });
    }

    if (body.action === "create-product") {
      const title = (body.title ?? "").trim();
      const shortDescription = (body.shortDescription ?? "").trim();
      const category = (body.category ?? "Productivity").trim();
      const priceCents = Math.max(100, Math.round(Number(body.priceCents ?? 900)));
      if (!title || !shortDescription) {
        return NextResponse.json({ error: "Title and description are required." }, { status: 400 });
      }
      const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      const id = `prod_${crypto.randomBytes(5).toString("hex")}`;
      db.prepare(
        `INSERT INTO products (
          id, slug, title, short_description, description, price_cents, compare_at_cents,
          category, badge, audience, preview_image, google_sheets_view_url, google_sheets_copy_url,
          features_json, instructions_json, compatibility_json, preview_tabs_json, published, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, NULL, ?, 'New', 'Global users', '/previews/weekly-task-goal-planner.svg',
          'https://docs.google.com/spreadsheets/d/sheetcraft-custom/view',
          'https://docs.google.com/spreadsheets/d/sheetcraft-custom/copy',
          ?, ?, ?, ?, 1, ?)`
      ).run(
        id,
        `${slug}-${crypto.randomBytes(2).toString("hex")}`,
        title,
        shortDescription,
        shortDescription,
        priceCents,
        category,
        JSON.stringify(["Ready-to-use Excel & Google Sheets formulas", "Clean responsive layout"]),
        JSON.stringify(["Download .xlsx or copy the Google Sheet to get started."]),
        JSON.stringify(["Microsoft Excel (.xlsx)", "Google Sheets", "PDF Guide"]),
        JSON.stringify([
          {
            name: "Overview",
            columns: ["Item", "Category", "Metric", "Status"],
            rows: [[title, category, "$100.00", "Active"]],
            summaryMetrics: [{ label: "Template Status", value: "Ready" }],
          },
        ]),
        new Date().toISOString()
      );
      return NextResponse.json({ ok: true, id });
    }

    if (body.action === "refund-order" && body.orderId) {
      db.prepare("UPDATE orders SET status = 'refunded' WHERE id = ?").run(body.orderId);
      db.prepare("UPDATE payments SET payment_status = 'refunded' WHERE order_id = ?").run(body.orderId);
      return NextResponse.json({ ok: true });
    }

    if (body.action === "resend-email" && body.orderId) {
      const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(body.orderId) as DbOrder | undefined;
      if (!order) {
        return NextResponse.json({ error: "Order not found." }, { status: 404 });
      }
      db.prepare(
        `INSERT INTO email_logs (id, order_id, recipient_email, subject, status, sent_at)
         VALUES (?, ?, ?, ?, 'resent', ?)`
      ).run(
        `em_${crypto.randomBytes(6).toString("hex")}`,
        order.id,
        order.customer_email,
        `[Resent] Your SheetCraft Order ${order.order_number} & Downloads`,
        new Date().toISOString()
      );
      return NextResponse.json({ ok: true });
    }

    if (body.action === "create-coupon") {
      const code = (body.code ?? "").trim().toUpperCase();
      const discountPercent = Math.max(1, Math.min(90, Math.round(Number(body.discountPercent ?? 10))));
      if (!/^[A-Z0-9_-]{3,20}$/.test(code)) {
        return NextResponse.json({ error: "Coupon code must be 3-20 alphanumeric characters." }, { status: 400 });
      }
      db.prepare(
        "INSERT INTO coupons (id, code, discount_percent, active, expires_at) VALUES (?, ?, ?, 1, ?)"
      ).run(`coup_${crypto.randomBytes(4).toString("hex")}`, code, discountPercent, "2027-12-31T23:59:59.000Z");
      return NextResponse.json({ ok: true });
    }

    if (body.action === "toggle-coupon" && body.couponId) {
      db.prepare("UPDATE coupons SET active = CASE WHEN active = 1 THEN 0 ELSE 1 END WHERE id = ?").run(
        body.couponId
      );
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unknown admin action." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Admin action failed." }, { status: 400 });
  }
}
