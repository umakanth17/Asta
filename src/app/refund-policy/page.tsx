import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Refund conditions for SheetCraft digital spreadsheet purchases.",
};

export default function RefundPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 space-y-6">
      <h1 className="text-3xl font-bold text-[#243B2C]">Refund Policy</h1>
      <p className="text-sm text-[#4A5D50]">Effective Date: November 27, 2026</p>
      <div className="space-y-4 rounded-2xl border border-[#CFD9C4] bg-white p-6 text-sm text-[#4A5D50] leading-relaxed">
        <p>
          <strong className="text-[#243B2C]">1. Digital Products:</strong> Because SheetCraft templates are instant digital downloads, purchases are generally non-refundable once files have been downloaded or copied.
        </p>
        <p>
          <strong className="text-[#243B2C]">2. Eligible Exceptions:</strong> We happily issue refunds via your original payment provider within 14 days if: (a) a duplicate charge occurred, (b) a technical defect prevents opening the template and our support team cannot resolve it, or (c) no files from the order have been downloaded.
        </p>
        <p>
          <strong className="text-[#243B2C]">3. How to Request:</strong> Include your order number on our{" "}
          <Link href="/contact" className="underline text-[#243B2C] font-semibold">Contact Support</Link> page. Once a refund is processed, download access for that order is automatically deactivated.
        </p>
      </div>
    </div>
  );
}
