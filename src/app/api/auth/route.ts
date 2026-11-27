import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession, SESSION_COOKIE_NAME } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { checkRateLimit, hashPassword, signSessionToken, verifyPassword } from "@/lib/security";

interface DbUser {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  role: "customer" | "admin";
  country: string | null;
}

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ user: null });
  }
  const db = getDb();
  const user = db
    .prepare("SELECT id, name, email, role, country FROM users WHERE id = ?")
    .get(session.userId) as Omit<DbUser, "password_hash"> | undefined;
  return NextResponse.json({ user: user ?? null });
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  if (!checkRateLimit(`auth:${ip}`, 30, 60_000)) {
    return NextResponse.json({ error: "Too many auth requests. Try again shortly." }, { status: 429 });
  }

  try {
    const body = (await req.json()) as {
      action?: "login" | "register" | "logout" | "reset-password" | "update-profile" | "demo-login";
      name?: string;
      email?: string;
      password?: string;
      country?: string;
      role?: "admin" | "customer";
    };

    const db = getDb();
    const isSecureCookie = process.env.NODE_ENV === "production";

    if (body.action === "demo-login") {
      const demoAllowed =
        process.env.ENABLE_DEMO_LOGIN === "true" || !process.env.VERCEL;
      if (!demoAllowed) {
        return NextResponse.json(
          { error: "Demo sign-in is disabled in production. Sign in with your email and password." },
          { status: 403 }
        );
      }
      const targetRole = body.role === "admin" ? "admin" : "customer";
      const demoUser = db
        .prepare("SELECT id, name, email, role, country FROM users WHERE role = ? LIMIT 1")
        .get(targetRole) as Omit<DbUser, "password_hash"> | undefined;
      if (!demoUser) {
        return NextResponse.json({ error: "Demo user not available." }, { status: 404 });
      }
      const token = signSessionToken({
        userId: demoUser.id,
        email: demoUser.email,
        name: demoUser.name,
        role: demoUser.role,
      });
      const res = NextResponse.json({ ok: true, user: demoUser });
      res.cookies.set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: isSecureCookie,
        path: "/",
        maxAge: 7 * 24 * 60 * 60,
      });
      return res;
    }

    if (body.action === "logout") {
      const res = NextResponse.json({ ok: true });
      res.cookies.delete(SESSION_COOKIE_NAME);
      return res;
    }

    if (body.action === "register") {
      const name = (body.name ?? "").trim();
      const email = (body.email ?? "").trim().toLowerCase();
      const password = body.password ?? "";
      const country = (body.country ?? "US").trim();

      if (name.length < 2) {
        return NextResponse.json({ error: "Name must be at least 2 characters." }, { status: 400 });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
      }
      if (password.length < 8) {
        return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
      }

      const exists = db.prepare("SELECT id FROM users WHERE LOWER(email) = ?").get(email);
      if (exists) {
        return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
      }

      const userId = `usr_${crypto.randomBytes(6).toString("hex")}`;
      db.prepare(
        `INSERT INTO users (id, name, email, password_hash, role, country, created_at)
         VALUES (?, ?, ?, ?, 'customer', ?, ?)`
      ).run(userId, name, email, hashPassword(password), country, new Date().toISOString());

      // Link any prior guest orders with same email
      db.prepare("UPDATE orders SET user_id = ? WHERE LOWER(customer_email) = ? AND user_id IS NULL").run(
        userId,
        email
      );

      const token = signSessionToken({ userId, email, name, role: "customer" });
      const res = NextResponse.json({
        ok: true,
        user: { id: userId, name, email, role: "customer", country },
      });
      res.cookies.set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: isSecureCookie,
        path: "/",
        maxAge: 7 * 24 * 60 * 60,
      });
      return res;
    }

    if (body.action === "login") {
      const email = (body.email ?? "").trim().toLowerCase();
      const password = body.password ?? "";
      const user = db
        .prepare("SELECT * FROM users WHERE LOWER(email) = ?")
        .get(email) as DbUser | undefined;

      if (!user || !verifyPassword(password, user.password_hash)) {
        return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
      }

      const token = signSessionToken({
        userId: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      });
      const res = NextResponse.json({
        ok: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          country: user.country,
        },
      });
      res.cookies.set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: isSecureCookie,
        path: "/",
        maxAge: 7 * 24 * 60 * 60,
      });
      return res;
    }

    if (body.action === "reset-password") {
      const email = (body.email ?? "").trim().toLowerCase();
      const newPassword = body.password ?? "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return NextResponse.json({ error: "Enter a valid account email." }, { status: 400 });
      }
      if (newPassword.length < 8) {
        return NextResponse.json({ error: "New password must be at least 8 characters." }, { status: 400 });
      }
      const user = db.prepare("SELECT id FROM users WHERE LOWER(email) = ?").get(email) as
        | { id: string }
        | undefined;
      if (user) {
        db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(
          hashPassword(newPassword),
          user.id
        );
      }
      return NextResponse.json({
        ok: true,
        message: "If an account exists for that email, the password has been updated.",
      });
    }

    if (body.action === "update-profile") {
      const session = await getCurrentSession();
      if (!session) {
        return NextResponse.json({ error: "Sign in required." }, { status: 401 });
      }
      const name = (body.name ?? "").trim();
      const country = (body.country ?? "US").trim();
      if (name.length < 2) {
        return NextResponse.json({ error: "Name must be at least 2 characters." }, { status: 400 });
      }
      db.prepare("UPDATE users SET name = ?, country = ? WHERE id = ?").run(
        name,
        country,
        session.userId
      );
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unsupported auth action." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Authentication request failed." }, { status: 400 });
  }
}
