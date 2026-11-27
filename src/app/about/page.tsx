import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Globe2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn how SheetCraft makes spreadsheet management simple, affordable, and accessible worldwide.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <div>
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4A5D50]">
          About SheetCraft
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#243B2C]">
          Spreadsheets designed for clarity, not busywork.
        </h1>
        <p className="mt-4 text-base text-[#4A5D50] leading-relaxed">
          SheetCraft was built to solve a frustrating everyday problem: spreadsheets are the most flexible tools for managing budgets, small businesses, study plans, and workouts — yet setting up formulas, layouts, and summaries from scratch wastes hours.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#CFD9C4] bg-white p-6">
          <Globe2 className="h-6 w-6 text-[#243B2C]" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-bold text-[#243B2C]">Built for an international audience</h2>
          <p className="mt-2 text-sm text-[#4A5D50] leading-relaxed">
            Serving students, freelancers, employees, fitness enthusiasts, and small business owners across the United States, United Kingdom, Canada, Australia, India, and worldwide.
          </p>
        </div>

        <div className="rounded-2xl border border-[#CFD9C4] bg-white p-6">
          <CheckCircle2 className="h-6 w-6 text-[#243B2C]" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-bold text-[#243B2C]">One-time pricing, zero lock-in</h2>
          <p className="mt-2 text-sm text-[#4A5D50] leading-relaxed">
            Every purchase gives you portable `.xlsx`, `.csv`, `.pdf` documentation, and a Google Sheets copy link — no monthly SaaS subscription required.
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-[#243B2C] p-8 text-[#F5F5EF] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold">Ready to skip formatting from scratch?</h2>
          <p className="mt-1 text-sm text-[#E5ECD9]">Explore all 6 templates or grab the $29 Starter Bundle.</p>
        </div>
        <Link
          href="/shop"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[#C8F36A] px-5 text-sm font-bold text-[#243B2C] hover:bg-[#B8EA50]"
        >
          Browse Templates
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
