"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, ShieldCheck, CreditCard, AlertCircle } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { formatUsd } from "@/lib/catalog";

const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "India",
  "Germany",
  "Singapore",
  "Other International",
];

const GATEWAYS = [
  { id: "Stripe", label: "Stripe (International Cards & Apple Pay)" },
  { id: "PayPal", label: "PayPal (Global Wallet & Cards)" },
  { id: "Razorpay International", label: "Razorpay International (India & Cross-Border Cards)" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, coupon, subtotalCents, discountCents, totalCents, clearCart } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [billingCountry, setBillingCountry] = useState("United States");
  const [paymentMethod, setPaymentMethod] = useState("Stripe");
  const [simulateOutcome, setSimulateOutcome] = useState<"success" | "fail">("success");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail,
          billingCountry,
          paymentMethod,
          couponCode: coupon?.code,
          simulateOutcome,
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        orderNumber?: string;
        customerEmail?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setError(data.error ?? "Payment failed. No downloads were unlocked.");
        setSubmitting(false);
        return;
      }

      clearCart();
      router.push(
        `/payment-success?order=${encodeURIComponent(data.orderNumber ?? "")}&email=${encodeURIComponent(
          data.customerEmail ?? customerEmail
        )}`
      );
    } catch {
      setError("Network error while verifying payment.");
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-[#243B2C]">Checkout</h1>
        <p className="mt-2 text-sm text-[#4A5D50]">
          Your cart is empty. Select a spreadsheet template first.
        </p>
        <Link
          href="/shop"
          className="mt-5 inline-flex min-h-[44px] items-center rounded-xl bg-[#C8F36A] px-6 text-sm font-bold text-[#243B2C]"
        >
          Browse Templates
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#243B2C]">Secure Checkout</h1>
          <p className="mt-1 text-sm text-[#4A5D50]">
            Downloads unlock only after server-side payment webhook verification.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5ECD9] px-3.5 py-1.5 text-xs font-semibold text-[#243B2C]">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          Server-Verified Fulfillment
        </span>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <form onSubmit={handleCheckout} className="lg:col-span-7 space-y-6 rounded-2xl border border-[#CFD9C4] bg-white p-6">
          <h2 className="text-lg font-bold text-[#243B2C]">Customer &amp; Billing Details</h2>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-[#B91C1C]/30 bg-[#B91C1C]/10 p-3.5 text-sm font-medium text-[#B91C1C]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="chk-name" className="block text-sm font-semibold text-[#243B2C]">
                Full Name
              </label>
              <input
                id="chk-name"
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Alex Morgan"
                className="mt-1.5 h-11 w-full rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] px-3.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="chk-email" className="block text-sm font-semibold text-[#243B2C]">
                Email Address (for receipt &amp; downloads)
              </label>
              <input
                id="chk-email"
                type="email"
                required
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="alex@example.com"
                className="mt-1.5 h-11 w-full rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] px-3.5 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="chk-country" className="block text-sm font-semibold text-[#243B2C]">
              Billing Country
            </label>
            <select
              id="chk-country"
              value={billingCountry}
              onChange={(e) => setBillingCountry(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] px-3.5 text-sm cursor-pointer"
            >
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="space-y-2.5">
            <legend className="text-sm font-semibold text-[#243B2C]">Payment Method</legend>
            {GATEWAYS.map((gw) => (
              <label
                key={gw.id}
                className={`flex items-center gap-3 rounded-xl border p-3.5 text-sm cursor-pointer ${
                  paymentMethod === gw.id
                    ? "border-[#243B2C] bg-[#E5ECD9]/60 font-semibold"
                    : "border-[#CFD9C4] bg-white"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={gw.id}
                  checked={paymentMethod === gw.id}
                  onChange={() => setPaymentMethod(gw.id)}
                />
                <CreditCard className="h-4 w-4 text-[#243B2C]" aria-hidden="true" />
                <span>{gw.label}</span>
              </label>
            ))}
          </fieldset>

          <div className="rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#4A5D50]">
              Test Gateway Mode (Local Sandbox)
            </p>
            <div className="mt-2 flex flex-wrap gap-3 text-sm">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="simOutcome"
                  checked={simulateOutcome === "success"}
                  onChange={() => setSimulateOutcome("success")}
                />
                <span>Approve &amp; Verify Webhook</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="simOutcome"
                  checked={simulateOutcome === "fail"}
                  onChange={() => setSimulateOutcome("fail")}
                />
                <span>Simulate Declined Payment</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#C8F36A] px-6 text-sm font-bold text-[#243B2C] hover:bg-[#B8EA50] transition-colors cursor-pointer disabled:opacity-60"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>{submitting ? "Verifying payment..." : `Pay ${formatUsd(totalCents)} USD Now`}</span>
          </button>
        </form>

        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-[#CFD9C4] bg-white p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#243B2C]">Order Summary</h2>
            <ul className="divide-y divide-[#E5ECD9]">
              {items.map((item) => (
                <li key={item.productId} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <p className="font-semibold text-[#243B2C]">{item.title}</p>
                    <p className="text-xs text-[#4A5D50]">Qty {item.quantity}</p>
                  </div>
                  <span className="font-mono font-bold text-[#243B2C] tabular-nums">
                    {formatUsd(item.priceCents * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="space-y-1.5 border-t border-[#E5ECD9] pt-3 text-sm">
              <div className="flex justify-between text-[#4A5D50]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatUsd(subtotalCents)}</span>
              </div>
              {discountCents > 0 && coupon && (
                <div className="flex justify-between text-[#243B2C]">
                  <span>Coupon ({coupon.code})</span>
                  <span className="font-mono tabular-nums">-{formatUsd(discountCents)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#E5ECD9] pt-2.5 text-lg font-bold text-[#243B2C]">
                <span>Checkout Currency Total</span>
                <span className="font-mono tabular-nums">{formatUsd(totalCents)} USD</span>
              </div>
            </div>

            <p className="text-xs text-[#4A5D50] leading-relaxed">
              By completing this order, you agree to our{" "}
              <Link href="/terms" className="underline">Terms</Link> and{" "}
              <Link href="/refund-policy" className="underline">Refund Policy</Link>. Digital files remain private and unlock via expiring download links after verified payment.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
