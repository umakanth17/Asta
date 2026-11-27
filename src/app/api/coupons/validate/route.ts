import { NextRequest, NextResponse } from "next/server";
import { getDb, type DbCoupon } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { code?: string; subtotalCents?: number };
    const code = (body.code ?? "").trim().toUpperCase();
    const subtotalCents = Math.max(0, Number(body.subtotalCents ?? 0));

    if (!code) {
      return NextResponse.json({ valid: false, error: "Enter a coupon code." }, { status: 400 });
    }

    const db = getDb();
    const coupon = db
      .prepare("SELECT * FROM coupons WHERE UPPER(code) = ? AND active = 1")
      .get(code) as DbCoupon | undefined;

    if (!coupon) {
      return NextResponse.json({ valid: false, error: "Coupon code is invalid or inactive." }, { status: 404 });
    }

    if (coupon.expires_at && new Date(coupon.expires_at).getTime() < Date.now()) {
      return NextResponse.json({ valid: false, error: "This coupon code has expired." }, { status: 400 });
    }

    const discountCents = Math.round((subtotalCents * coupon.discount_percent) / 100);
    return NextResponse.json({
      valid: true,
      code: coupon.code,
      discountPercent: coupon.discount_percent,
      discountCents,
      finalCents: Math.max(0, subtotalCents - discountCents),
    });
  } catch {
    return NextResponse.json({ valid: false, error: "Unable to validate coupon." }, { status: 400 });
  }
}
