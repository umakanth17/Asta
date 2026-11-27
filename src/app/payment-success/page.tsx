"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Download, Mail, ShieldCheck } from "lucide-react";

function PaymentSuccessContent() {
  const params = useSearchParams();
  const order = params.get("order") ?? "";
  const email = params.get("email") ?? "";

  const downloadsHref =
    order && email
      ? `/downloads?order=${encodeURIComponent(order)}&email=${encodeURIComponent(email)}`
      : "/downloads";

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="rounded-3xl border border-[#CFD9C4] bg-white p-8 sm:p-10 text-center shadow-sm">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C8F36A] text-[#243B2C]">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>

        <p className="mt-4 font-mono text-xs font-bold uppercase tracking-wider text-[#4A5D50]">
          Payment Verified via Webhook
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#243B2C]">
          Thank you for your order!
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#4A5D50]">
          Your payment was verified server-side and your secure spreadsheet files are unlocked and ready to download.
        </p>

        {(order || email) && (
          <div className="mt-6 rounded-2xl border border-[#CFD9C4] bg-[#F5F5EF] p-4 text-left text-sm space-y-1.5">
            {order && (
              <div className="flex justify-between">
                <span className="text-[#4A5D50]">Order Number</span>
                <span className="font-mono font-bold text-[#243B2C]">{order}</span>
              </div>
            )}
            {email && (
              <div className="flex justify-between">
                <span className="text-[#4A5D50]">Confirmation Sent To</span>
                <span className="font-semibold text-[#243B2C]">{email}</span>
              </div>
            )}
          </div>
        )}

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href={downloadsHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#C8F36A] px-6 text-sm font-bold text-[#243B2C] hover:bg-[#B8EA50] transition-colors"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Open My Downloads</span>
          </Link>
          <Link
            href="/shop"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#243B2C] bg-white px-6 text-sm font-semibold text-[#243B2C] hover:bg-[#E5ECD9] transition-colors"
          >
            Continue Browsing
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-[#4A5D50]">
          <span className="inline-flex items-center gap-1">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            Receipt logged in confirmation email queue
          </span>
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Expiring signed download links active
          </span>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-2xl px-4 py-16 text-center text-sm text-[#4A5D50]">Loading confirmation...</div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
