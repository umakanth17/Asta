"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Trash2, Plus, Minus, Tag, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";
import { formatUsd } from "@/lib/catalog";

export function CartDrawer() {
  const {
    items,
    coupon,
    drawerOpen,
    subtotalCents,
    discountCents,
    totalCents,
    removeItem,
    updateQuantity,
    applyCoupon,
    removeCoupon,
    closeDrawer,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);

  if (!drawerOpen) return null;

  async function handleApplyCoupon(e: React.FormEvent) {
    e.preventDefault();
    setCouponError(null);
    setApplying(true);
    const res = await applyCoupon(couponInput);
    setApplying(false);
    if (!res.ok) {
      setCouponError(res.error ?? "Invalid coupon.");
    } else {
      setCouponInput("");
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#243B2C]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-[#F5F5EF] shadow-2xl border-l border-[#CFD9C4]">
        <div className="flex items-center justify-between border-b border-[#CFD9C4] bg-white px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#243B2C]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#243B2C]">Your Cart</h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CFD9C4] text-[#243B2C] hover:bg-[#E5ECD9] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#CFD9C4] bg-white p-8 text-center">
              <ShoppingBag className="h-10 w-10 text-[#4A5D50] mb-3" aria-hidden="true" />
              <p className="text-base font-bold text-[#243B2C]">Your cart is empty</p>
              <p className="mt-1 text-sm text-[#4A5D50]">
                Explore ready-to-use Excel and Google Sheets templates starting at $6, or save 43% with the $29 Starter Bundle.
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#C8F36A] px-5 py-2.5 text-sm font-semibold text-[#243B2C] hover:bg-[#B8EA50] cursor-pointer"
              >
                Browse Templates
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.productId}
                  className="flex gap-3 rounded-xl border border-[#CFD9C4] bg-white p-3"
                >
                  <Image
                    src={item.previewImage}
                    alt={item.title}
                    width={96}
                    height={60}
                    className="h-16 w-24 shrink-0 rounded-lg border border-[#E5ECD9] object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeDrawer}
                          className="text-sm font-semibold text-[#243B2C] hover:underline line-clamp-1"
                        >
                          {item.title}
                        </Link>
                        <p className="text-xs text-[#4A5D50]">{item.category}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        aria-label={`Remove ${item.title} from cart`}
                        className="text-[#4A5D50] hover:text-[#B91C1C] p-1 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-[#CFD9C4] bg-[#F5F5EF]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          className="px-2 py-1 text-[#243B2C] hover:bg-[#E5ECD9] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-2.5 font-mono text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.title}`}
                          className="px-2 py-1 text-[#243B2C] hover:bg-[#E5ECD9] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#243B2C] tabular-nums">
                        {formatUsd(item.priceCents * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#CFD9C4] bg-white p-5 space-y-4">
            <form onSubmit={handleApplyCoupon} className="space-y-1.5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A5D50]" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon code (try LAUNCH10)"
                    aria-label="Coupon code"
                    className="h-10 w-full rounded-lg border border-[#CFD9C4] bg-[#F5F5EF] pl-9 pr-3 text-sm text-[#243B2C] placeholder:text-[#4A5D50]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={applying}
                  className="h-10 rounded-lg border border-[#243B2C] px-4 text-sm font-semibold text-[#243B2C] hover:bg-[#E5ECD9] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {applying ? "..." : "Apply"}
                </button>
              </div>
              {couponError && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {couponError}
                </p>
              )}
              {coupon && (
                <div className="flex items-center justify-between rounded-lg bg-[#E5ECD9] px-3 py-1.5 text-xs font-medium text-[#243B2C]">
                  <span>
                    Code <strong className="font-mono">{coupon.code}</strong> ({coupon.discountPercent}% off)
                  </span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="font-semibold underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}
            </form>

            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#4A5D50]">
                <span>Subtotal (USD)</span>
                <span className="font-mono tabular-nums">{formatUsd(subtotalCents)}</span>
              </div>
              {discountCents > 0 && (
                <div className="flex justify-between text-[#243B2C] font-medium">
                  <span>Discount</span>
                  <span className="font-mono tabular-nums">-{formatUsd(discountCents)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#E5ECD9] pt-2 text-base font-bold text-[#243B2C]">
                <span>Total (USD)</span>
                <span className="font-mono tabular-nums">{formatUsd(totalCents)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#243B2C] bg-white px-4 text-sm font-semibold text-[#243B2C] hover:bg-[#E5ECD9] transition-colors cursor-pointer"
              >
                View Cart
              </Link>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#C8F36A] px-4 text-sm font-semibold text-[#243B2C] hover:bg-[#B8EA50] transition-colors cursor-pointer"
              >
                Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
