import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getDb, type DbOrder } from "@/lib/db";
import { verifyWebhookSignature } from "@/lib/security";

export interface WebhookEventBody {
  eventType: "payment.succeeded" | "payment.failed";
  orderId: string;
  provider: string;
  providerRef: string;
}

export function fulfillOrderFromVerifiedWebhook(event: WebhookEventBody) {
  const db = getDb();
  const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(event.orderId) as DbOrder | undefined;
  if (!order) {
    return { ok: false as const, status: 404, error: "Order not found" };
  }

  const now = new Date().toISOString();

  if (event.eventType === "payment.failed") {
    db.prepare("UPDATE orders SET status = 'failed' WHERE id = ?").run(order.id);
    db.prepare(
      `UPDATE payments SET payment_status = 'failed', verified_via_webhook = 1, verified_at = ?
       WHERE order_id = ?`
    ).run(now, order.id);
    return { ok: true as const, status: 200, orderStatus: "failed" as const };
  }

  if (order.status !== "paid") {
    db.prepare("UPDATE orders SET status = 'paid' WHERE id = ?").run(order.id);
    db.prepare(
      `UPDATE payments SET payment_status = 'succeeded', provider = ?, provider_ref = ?, verified_via_webhook = 1, verified_at = ?
       WHERE order_id = ?`
    ).run(event.provider, event.providerRef, now, order.id);

    const orderItems = db
      .prepare("SELECT product_id FROM order_items WHERE order_id = ?")
      .all(order.id) as { product_id: string }[];

    const expiry = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    const insertDownload = db.prepare(`
      INSERT OR IGNORE INTO downloads (id, order_id, file_id, download_count, expiry, created_at)
      VALUES (?, ?, ?, 0, ?, ?)
    `);

    for (const item of orderItems) {
      const files = db
        .prepare("SELECT id FROM product_files WHERE product_id = ?")
        .all(item.product_id) as { id: string }[];
      for (const f of files) {
        insertDownload.run(`dl_${order.id}_${f.id}`, order.id, f.id, expiry, now);
      }
    }

    db.prepare(
      `INSERT INTO email_logs (id, order_id, recipient_email, subject, status, sent_at)
       VALUES (?, ?, ?, ?, 'sent', ?)`
    ).run(
      `em_${crypto.randomBytes(6).toString("hex")}`,
      order.id,
      order.customer_email,
      `Your SheetCraft Order ${order.order_number} & Secure Downloads`,
      now
    );
  }

  return { ok: true as const, status: 200, orderStatus: "paid" as const };
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-sheetcraft-signature");

  if (!verifyWebhookSignature(rawBody, signature)) {
    return NextResponse.json(
      { error: "Invalid payment webhook signature" },
      { status: 401 }
    );
  }

  try {
    const event = JSON.parse(rawBody) as WebhookEventBody;
    const result = fulfillOrderFromVerifiedWebhook(event);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }
    return NextResponse.json({ received: true, orderStatus: result.orderStatus });
  } catch {
    return NextResponse.json({ error: "Malformed webhook payload" }, { status: 400 });
  }
}
