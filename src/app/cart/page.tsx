"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { formatUsd } from "@/lib/catalog";

export default function CartPage() {
  const {
    items,
    coupon,
    subtotalCents,
    discountCents,
    totalCents,
    removeItem,
    updateQuantity,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);

  async function handleCoupon(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setApplying(true);
    const res = await applyCoupon(code);
    setApplying(false);
    if (!res.ok) setError(res.error ?? "Invalid coupon.");
    else setCode("");
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-[#243B2C]">Shopping Cart</h1>
      <p className="mt-1 text-sm text-[#4A5D50]">
        Review your selected Excel &amp; Google Sheets templates before secure checkout.
      </p>

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-[#CFD9C4] bg-white p-12 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#4A5D50]" aria-hidden="true" />
          <h2 className="mt-3 text-xl font-bold text-[#243B2C]">Your cart is empty</h2>
          <p className="mt-1 text-sm text-[#4A5D50]">
            Browse individual templates from $6 or save 43% with the $29 Starter Bundle.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#C8F36A] px-6 text-sm font-bold text-[#243B2C] hover:bg-[#B8EA50]"
          >
            Browse Templates
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex flex-col gap-4 rounded-2xl border border-[#CFD9C4] bg-white p-4 sm:flex-row sm:items-center"
              >
                <Image
                  src={item.previewImage}
                  alt={item.title}
                  width={160}
                  height={100}
                  className="aspect-[16/10] w-full rounded-xl border border-[#E5ECD9] object-cover sm:w-36"
                />
                <div className="flex-1">
                  <span className="text-xs font-semibold text-[#4A5D50]">{item.category}</span>
                  <Link href={`/products/${item.slug}`} className="block hover:underline">
                    <h2 className="text-lg font-bold text-[#243B2C]">{item.title}</h2>
                  </Link>
                  <p className="mt-1 text-xs text-[#4A5D50]">
                    Includes .xlsx, Google Sheets copy link, .csv, and .pdf guide
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-xl border border-[#CFD9C4] bg-[#F5F5EF]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      aria-label={`Decrease ${item.title} quantity`}
                      className="px-3 py-2 text-[#243B2C] hover:bg-[#E5ECD9] cursor-pointer"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-3 font-mono text-sm font-bold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      aria-label={`Increase ${item.title} quantity`}
                      className="px-3 py-2 text-[#243B2C] hover:bg-[#E5ECD9] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <span className="min-w-[60px] text-right font-mono text-base font-bold text-[#243B2C] tabular-nums">
                    {formatUsd(item.priceCents * item.quantity)}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeItem(item.productId)}
                    aria-label={`Remove ${item.title}`}
                    className="rounded-lg p-2 text-[#4A5D50] hover:bg-[#F5F5EF] hover:text-[#B91C1C] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-[#CFD9C4] bg-white p-6 space-y-5">
              <h2 className="text-lg font-bold text-[#243B2C]">Order Summary</h2>

              <form onSubmit={handleCoupon} className="space-y-2">
                <label htmlFor="cart-coupon" className="text-xs font-semibold text-[#4A5D50]">
                  Coupon Code (e.g. LAUNCH10, SAVE15)
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A5D50]" />
                    <input
                      id="cart-coupon"
                      type="text"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="Enter code"
                      className="h-10 w-full rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] pl-9 pr-3 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={applying}
                    className="h-10 rounded-xl border border-[#243B2C] px-4 text-sm font-semibold text-[#243B2C] hover:bg-[#E5ECD9] cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {error && (
                  <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                    {error}
                  </p>
                )}
                {coupon && (
                  <div className="flex items-center justify-between rounded-lg bg-[#E5ECD9] px-3 py-1.5 text-xs font-medium">
                    <span>
                      Applied <strong className="font-mono">{coupon.code}</strong> ({coupon.discountPercent}% off)
                    </span>
                    <button type="button" onClick={removeCoupon} className="underline cursor-pointer">
                      Remove
                    </button>
                  </div>
                )}
              </form>

              <div className="space-y-2 border-t border-[#E5ECD9] pt-4 text-sm">
                <div className="flex justify-between text-[#4A5D50]">
                  <span>Subtotal (USD)</span>
                  <span className="font-mono tabular-nums">{formatUsd(subtotalCents)}</span>
                </div>
                {discountCents > 0 && (
                  <div className="flex justify-between font-medium text-[#243B2C]">
                    <span>Coupon Discount</span>
                    <span className="font-mono tabular-nums">-{formatUsd(discountCents)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#E5ECD9] pt-3 text-lg font-bold text-[#243B2C]">
                  <span>Total Payable (USD)</span>
                  <span className="font-mono tabular-nums">{formatUsd(totalCents)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#C8F36A] px-6 text-sm font-bold text-[#243B2C] hover:bg-[#B8EA50] transition-colors"
              >
                Continue to Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
