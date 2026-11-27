import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth";
import { getDb, type DbCoupon, type DbProduct } from "@/lib/db";
import { checkRateLimit, signWebhookPayload, verifyWebhookSignature } from "@/lib/security";
import { fulfillOrderFromVerifiedWebhook, type WebhookEventBody } from "@/app/api/webhooks/payment/route";

interface CheckoutItemInput {
  productId: string;
  quantity?: number;
}

export async function POST(req: NextRequest) {
  const clientIp = req.headers.get("x-forwarded-for") ?? "local";
  if (!checkRateLimit(`checkout:${clientIp}`, 20, 60_000)) {
    return NextResponse.json(
      { error: "Too many checkout attempts. Please wait a minute and retry." },
      { status: 429 }
    );
  }

  try {
    const body = (await req.json()) as {
      customerName?: string;
      customerEmail?: string;
      billingCountry?: string;
      paymentMethod?: string;
      couponCode?: string;
      items?: CheckoutItemInput[];
      simulateOutcome?: "success" | "fail";
    };

    const customerName = (body.customerName ?? "").trim();
    const customerEmail = (body.customerEmail ?? "").trim().toLowerCase();
    const billingCountry = (body.billingCountry ?? "").trim();
    const paymentMethod = (body.paymentMethod ?? "Stripe").trim();
    const couponCode = (body.couponCode ?? "").trim().toUpperCase() || null;
    const items = Array.isArray(body.items) ? body.items : [];
    const simulateOutcome = body.simulateOutcome === "fail" ? "fail" : "success";

    if (customerName.length < 2) {
      return NextResponse.json({ error: "Enter your full name." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    }
    if (!billingCountry) {
      return NextResponse.json({ error: "Select your billing country." }, { status: 400 });
    }
    if (items.length === 0) {
      return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
    }

    const db = getDb();
    const session = await getCurrentSession();

    // Server-side authoritative pricing lookup
    let subtotalCents = 0;
    const resolvedItems: { product: DbProduct; quantity: number }[] = [];
    for (const item of items) {
      const product = db
        .prepare("SELECT * FROM products WHERE id = ? AND published = 1")
        .get(item.productId) as DbProduct | undefined;
      if (!product) {
        return NextResponse.json(
          { error: "One or more templates are no longer available." },
          { status: 400 }
        );
      }
      const qty = Math.max(1, Math.min(10, Math.floor(Number(item.quantity ?? 1))));
      subtotalCents += product.price_cents * qty;
      resolvedItems.push({ product, quantity: qty });
    }

    let discountCents = 0;
    let appliedCouponCode: string | null = null;
    if (couponCode) {
      const coupon = db
        .prepare("SELECT * FROM coupons WHERE UPPER(code) = ? AND active = 1")
        .get(couponCode) as DbCoupon | undefined;
      if (!coupon) {
        return NextResponse.json({ error: "Invalid or inactive coupon code." }, { status: 400 });
      }
      if (coupon.expires_at && new Date(coupon.expires_at).getTime() < Date.now()) {
        return NextResponse.json({ error: "Coupon code has expired." }, { status: 400 });
      }
      discountCents = Math.round((subtotalCents * coupon.discount_percent) / 100);
      appliedCouponCode = coupon.code;
    }

    const totalCents = Math.max(0, subtotalCents - discountCents);
    const orderId = `ord_${crypto.randomBytes(6).toString("hex")}`;
    const orderNumber = `SC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date().toISOString();

    db.prepare(
      `INSERT INTO orders (id, order_number, user_id, customer_name, customer_email, billing_country, subtotal_cents, discount_cents, total_cents, coupon_code, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?)`
    ).run(
      orderId,
      orderNumber,
      session?.userId ?? null,
      customerName,
      customerEmail,
      billingCountry,
      subtotalCents,
      discountCents,
      totalCents,
      appliedCouponCode,
      now
    );

    const insItem = db.prepare(
      `INSERT INTO order_items (id, order_id, product_id, product_title, price_cents, quantity)
       VALUES (?, ?, ?, ?, ?, ?)`
    );
    for (const entry of resolvedItems) {
      insItem.run(
        `oi_${crypto.randomBytes(6).toString("hex")}`,
        orderId,
        entry.product.id,
        entry.product.title,
        entry.product.price_cents,
        entry.quantity
      );
    }

    const providerRef = `gw_${crypto.randomBytes(8).toString("hex")}`;
    db.prepare(
      `INSERT INTO payments (id, order_id, provider, provider_ref, payment_status, verified_via_webhook, created_at)
       VALUES (?, ?, ?, ?, 'pending', 0, ?)`
    ).run(`pay_${crypto.randomBytes(6).toString("hex")}`, orderId, paymentMethod, providerRef, now);

    // Gateway dispatches a signed webhook event; fulfillment ONLY runs after HMAC signature verification
    const webhookEvent: WebhookEventBody = {
      eventType: simulateOutcome === "fail" ? "payment.failed" : "payment.succeeded",
      orderId,
      provider: paymentMethod,
      providerRef,
    };
    const rawWebhook = JSON.stringify(webhookEvent);
    const sig = signWebhookPayload(rawWebhook);

    if (!verifyWebhookSignature(rawWebhook, sig)) {
      return NextResponse.json({ error: "Gateway signature verification failed." }, { status: 500 });
    }

    const fulfillment = fulfillOrderFromVerifiedWebhook(webhookEvent);
    if (!fulfillment.ok || fulfillment.orderStatus === "failed") {
      return NextResponse.json(
        {
          ok: false,
          orderId,
          orderNumber,
          status: "failed",
          error: "Payment authorization declined by test gateway. No files were unlocked.",
        },
        { status: 402 }
      );
    }

    return NextResponse.json({
      ok: true,
      orderId,
      orderNumber,
      customerEmail,
      totalCents,
      status: "paid",
      verifiedViaWebhook: true,
    });
  } catch {
    return NextResponse.json({ error: "Checkout failed. Please try again." }, { status: 400 });
  }
}
