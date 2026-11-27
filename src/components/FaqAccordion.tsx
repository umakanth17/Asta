"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export const FAQ_ITEMS = [
  {
    q: "Do SheetCraft templates work in both Microsoft Excel and Google Sheets?",
    a: "Yes. Every purchase includes an .xlsx Excel workbook, a CSV data file, a PDF quick-start guide, and a Google Sheets link so you can click File -> Make a copy directly into your Google Drive.",
  },
  {
    q: "Is this a one-time purchase or a recurring subscription?",
    a: "Every SheetCraft template and bundle is a one-time payment in USD. You keep lifetime access to the files you download without monthly fees.",
  },
  {
    q: "How do I receive my templates after checkout?",
    a: "Once our server verifies your payment confirmation from the gateway, your order unlocks immediately on Payment Success and inside My Downloads, and we send a confirmation email with your order details.",
  },
  {
    q: "Can beginners customize categories, currencies, and formulas?",
    a: "Yes. Each workbook keeps formula cells clearly separated from input columns and includes step-by-step instructions in the bundled PDF guide.",
  },
  {
    q: "What if I check out as a guest without creating an account?",
    a: "Guest checkout is fully supported. You can access your downloads anytime on the My Downloads page using your order number and checkout email address.",
  },
  {
    q: "What currencies and countries are supported?",
    a: "Prices are displayed in USD for international clarity. Customers across the United States, United Kingdom, Canada, Australia, India, and worldwide can check out using eligible international cards or PayPal.",
  },
];

export function FaqAccordion({ limit }: { limit?: number }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const list = limit ? FAQ_ITEMS.slice(0, limit) : FAQ_ITEMS;

  return (
    <div className="divide-y divide-[#CFD9C4] rounded-2xl border border-[#CFD9C4] bg-white">
      {list.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[#243B2C] hover:bg-[#F5F5EF]/60 transition-colors cursor-pointer"
            >
              <span className="text-sm sm:text-base">{item.q}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#4A5D50] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-sm text-[#4A5D50] leading-relaxed">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
