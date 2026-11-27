import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How SheetCraft collects, secures, and handles customer information.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 space-y-6">
      <h1 className="text-3xl font-bold text-[#243B2C]">Privacy Policy</h1>
      <p className="text-sm text-[#4A5D50]">Effective Date: November 27, 2026</p>
      <div className="space-y-4 rounded-2xl border border-[#CFD9C4] bg-white p-6 text-sm text-[#4A5D50] leading-relaxed">
        <p>
          <strong className="text-[#243B2C]">1. Information We Collect:</strong> When you purchase a template or register an account on SheetCraft, we collect your name, email address, billing country, and order history solely to process purchases and deliver digital downloads.
        </p>
        <p>
          <strong className="text-[#243B2C]">2. Payment Security:</strong> Payment card and wallet details are processed by our eligible third-party payment providers (such as Stripe, PayPal, or Razorpay International). SheetCraft never stores raw card numbers on its servers.
        </p>
        <p>
          <strong className="text-[#243B2C]">3. Private File Access:</strong> Purchased files are served via signed, time-limited download links tied to verified orders. Customer data is never exposed publicly or sold to third parties.
        </p>
        <p>
          <strong className="text-[#243B2C]">4. Contact:</strong> To request data export or deletion, email <span className="font-mono text-[#243B2C]">support@sheetcraft.site</span>.
        </p>
      </div>
    </div>
  );
}
