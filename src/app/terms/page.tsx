import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Licensing and website usage terms for SheetCraft digital spreadsheet templates.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 space-y-6">
      <h1 className="text-3xl font-bold text-[#243B2C]">Terms &amp; Conditions</h1>
      <p className="text-sm text-[#4A5D50]">Effective Date: November 27, 2026</p>
      <div className="space-y-4 rounded-2xl border border-[#CFD9C4] bg-white p-6 text-sm text-[#4A5D50] leading-relaxed">
        <p>
          <strong className="text-[#243B2C]">1. Single-User License:</strong> Each SheetCraft purchase grants a non-exclusive, lifetime license for personal or internal business use by the purchaser.
        </p>
        <p>
          <strong className="text-[#243B2C]">2. Restrictions:</strong> You may customize templates for your own workflows, but you may not redistribute, resell, or publish SheetCraft `.xlsx`, `.csv`, `.pdf`, or Google Sheets templates as competing digital products.
        </p>
        <p>
          <strong className="text-[#243B2C]">3. Pricing &amp; Currency:</strong> Prices are listed in USD. Final checkout totals reflect any active coupon discounts and applicable taxes based on billing country.
        </p>
        <p>
          <strong className="text-[#243B2C]">4. Disclaimer:</strong> Templates are organizational tools and do not constitute tax, legal, accounting, or medical advice.
        </p>
      </div>
    </div>
  );
}
