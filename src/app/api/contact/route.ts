import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { checkRateLimit } from "@/lib/security";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  if (!checkRateLimit(`contact:${ip}`, 10, 60_000)) {
    return NextResponse.json({ error: "Too many messages sent. Please try again later." }, { status: 429 });
  }

  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    };
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim().toLowerCase();
    const subject = (body.subject ?? "").trim();
    const message = (body.message ?? "").trim();

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
      return NextResponse.json(
        { error: "Please provide your name, a valid email, and a message (at least 10 characters)." },
        { status: 400 }
      );
    }

    const db = getDb();
    db.prepare(
      `INSERT INTO contact_messages (id, name, email, subject, message, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(
      `msg_${crypto.randomBytes(6).toString("hex")}`,
      name,
      email,
      subject || "General Support",
      message,
      new Date().toISOString()
    );

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to send message." }, { status: 400 });
  }
}
