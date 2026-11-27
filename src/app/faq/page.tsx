import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about SheetCraft Excel & Google Sheets templates, delivery, and compatibility.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
      <div>
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4A5D50]">
          Help Center
        </p>
        <h1 className="mt-1 text-4xl font-bold tracking-tight text-[#243B2C]">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-base text-[#4A5D50]">
          Everything you need to know about formats, Google Sheets copying, international payments, and downloads.
        </p>
      </div>

      <FaqAccordion />

      <div className="rounded-2xl border border-[#CFD9C4] bg-[#E5ECD9]/60 p-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm font-medium text-[#243B2C]">
          Still need help with an order or template setup?
        </p>
        <Link
          href="/contact"
          className="inline-flex min-h-[42px] items-center rounded-xl bg-[#243B2C] px-5 text-sm font-semibold text-[#F5F5EF]"
        >
          Contact Support
        </Link>
      </div>
    </div>
  );
}
