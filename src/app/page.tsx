import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Sparkles,
  ShieldCheck,
  Wallet,
  Briefcase,
  CheckSquare,
  Dumbbell,
} from "lucide-react";
import { getPublishedProducts } from "@/lib/db";
import { CATALOG_PRODUCTS, FREE_SAMPLE } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { SpreadsheetPreview } from "@/components/SpreadsheetPreview";
import { FaqAccordion } from "@/components/FaqAccordion";
import { AddToCartButton } from "@/components/AddToCartButton";

export const dynamic = "force-dynamic";

const CATEGORY_CARDS = [
  {
    name: "Personal Finance",
    description: "Monthly budgets, cash-flow tracking, and goal savings buckets.",
    icon: Wallet,
    href: "/shop?category=Personal+Finance",
  },
  {
    name: "Business",
    description: "Client invoice registers, expenses, and monthly Profit & Loss.",
    icon: Briefcase,
    href: "/shop?category=Business",
  },
  {
    name: "Productivity",
    description: "Weekly priorities, task statuses, and study/work deadlines.",
    icon: CheckSquare,
    href: "/shop?category=Productivity",
  },
  {
    name: "Fitness & Habits",
    description: "Workout volume, 1RM progression, and 31-day habit streaks.",
    icon: Dumbbell,
    href: "/shop?category=Fitness+%26+Habits",
  },
];

const WHY_ITEMS = [
  {
    title: "Ready to use in seconds",
    detail: "Open and start entering numbers immediately — zero formula setup required.",
  },
  {
    title: "Beginner-friendly structure",
    detail: "Clear input cells, protected calculation columns, and step-by-step PDF guides.",
  },
  {
    title: "Calm, professional design",
    detail: "Clean typography and legible color hierarchy that makes reviews effortless.",
  },
  {
    title: "Excel & Google Sheets",
    detail: "Every purchase includes .xlsx, .csv, a Google Sheets copy link, and a PDF guide.",
  },
  {
    title: "One-time payment",
    detail: "Pay once in USD and own your spreadsheet templates forever — no subscriptions.",
  },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Choose your template", desc: "Browse by finance, business, productivity, or fitness and inspect live previews." },
  { step: "02", title: "Purchase & download", desc: "Complete secure USD checkout and unlock verified files in My Downloads." },
  { step: "03", title: "Open in Excel or Sheets", desc: "Download the .xlsx workbook or click Make a Copy in Google Sheets." },
  { step: "04", title: "Customise & start", desc: "Adjust categories or units once and let built-in formulas handle the math." },
];

export default function HomePage() {
  const products = getPublishedProducts();
  const featured = products.filter((p) => p.slug !== "sheetcraft-starter-bundle").slice(0, 3);
  const bundleProduct = products.find((p) => p.slug === "sheetcraft-starter-bundle");
  const heroBudgetTabs = CATALOG_PRODUCTS[0].previewTabs;

  return (
    <div>
      {/* 7.2 Hero Section */}
      <section className="border-b border-[#CFD9C4] bg-[#F5F5EF] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CFD9C4] bg-[#E5ECD9] px-3.5 py-1 text-xs font-semibold text-[#243B2C]">
              <Sparkles className="h-3.5 w-3.5 text-[#243B2C]" aria-hidden="true" />
              Excel (.xlsx) &amp; Google Sheets Templates · Instant Download
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#243B2C] sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
              Less time formatting. More time doing.
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-[#4A5D50] leading-relaxed">
              Beautiful, practical Excel and Google Sheets templates that turn everyday busywork into a few simple clicks.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/shop"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#C8F36A] px-6 py-3 text-sm font-bold text-[#243B2C] hover:bg-[#B8EA50] transition-colors cursor-pointer"
              >
                <span>Find Your Template</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#243B2C] bg-white px-6 py-3 text-sm font-semibold text-[#243B2C] hover:bg-[#E5ECD9] transition-colors cursor-pointer"
              >
                See How It Works
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#4A5D50]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#243B2C]" aria-hidden="true" />
                One-time USD purchase
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#243B2C]" aria-hidden="true" />
                Verified instant delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileSpreadsheet className="h-4 w-4 text-[#243B2C]" aria-hidden="true" />
                Works in US, UK, CA, AU, IN &amp; worldwide
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SpreadsheetPreview title="Monthly Budget Planner ($9)" tabs={heroBudgetTabs} />
          </div>
        </div>
      </section>

      {/* 7.3 Featured Templates */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4A5D50]">
                Featured Templates
              </p>
              <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#243B2C]">
                Built to solve real daily workflows
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#243B2C] underline underline-offset-4 hover:text-[#4A5D50]"
            >
              <span>Explore all 7 templates</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 7.4 Categories */}
      <section className="border-y border-[#CFD9C4] bg-[#E5ECD9]/45 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4A5D50]">
              Browse by Category
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#243B2C]">
              Templates tailored to how you work and live
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORY_CARDS.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.name}
                  href={cat.href}
                  className="group rounded-2xl border border-[#CFD9C4] bg-white p-6 transition-all hover:border-[#243B2C] hover:shadow-md cursor-pointer"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#243B2C] text-[#C8F36A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#243B2C]">{cat.name}</h3>
                  <p className="mt-1.5 text-sm text-[#4A5D50] leading-relaxed">
                    {cat.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#243B2C] group-hover:underline">
                    Explore category
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bundle Spotlight + Free Sample CSV */}
      {bundleProduct && (
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              data-surface="dark"
              className="grid gap-8 rounded-3xl bg-[#243B2C] p-8 text-[#F5F5EF] sm:p-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <span className="inline-flex rounded-full bg-[#C8F36A] px-3 py-1 font-mono text-xs font-bold text-[#243B2C]">
                  BEST VALUE · SAVE $22 (43% OFF)
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  Get all 6 templates in the SheetCraft Starter Bundle
                </h2>
                <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#E5ECD9] leading-relaxed">
                  Monthly Budget Planner, Business Finance Kit, Weekly Task &amp; Goal Planner, Gym &amp; Workout Tracker, Savings Goal Tracker, and Habit &amp; Routine Tracker — all in one $29 purchase instead of $51 separately.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <AddToCartButton product={bundleProduct} label="Add Starter Bundle — $29" />
                  <Link
                    href="/products/sheetcraft-starter-bundle"
                    className="inline-flex min-h-[48px] items-center rounded-xl border border-[#E5ECD9]/40 px-5 text-sm font-semibold text-[#F5F5EF] hover:bg-[#F5F5EF]/10 transition-colors"
                  >
                    See All 6 Included Sheets
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-[#E5ECD9]/20 bg-[#F5F5EF]/10 p-6">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#C8F36A]">
                  Try Before You Buy
                </p>
                <h3 className="mt-2 text-xl font-bold text-[#F5F5EF]">
                  Download our free sample CSV
                </h3>
                <p className="mt-2 text-sm text-[#E5ECD9]">
                  {FREE_SAMPLE.description}
                </p>
                <a
                  href={FREE_SAMPLE.href}
                  download={FREE_SAMPLE.filename}
                  className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F5F5EF] px-4 py-2.5 text-sm font-bold text-[#243B2C] hover:bg-[#E5ECD9] transition-colors cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Free Sample (.csv)</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7.5 Why SheetCraft */}
      <section className="border-t border-[#CFD9C4] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4A5D50]">
              Why SheetCraft
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#243B2C]">
              Everything spreadsheets should be
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#CFD9C4] bg-[#F5F5EF]/70 p-5"
              >
                <CheckCircle2 className="h-5 w-5 text-[#243B2C]" aria-hidden="true" />
                <h3 className="mt-3 text-base font-bold text-[#243B2C]">{item.title}</h3>
                <p className="mt-1.5 text-sm text-[#4A5D50] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7.6 How It Works */}
      <section id="how-it-works" className="border-t border-[#CFD9C4] bg-[#F5F5EF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4A5D50]">
              How It Works
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#243B2C]">
              From template discovery to your Drive in 4 steps
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-[#CFD9C4] bg-white p-6"
              >
                <span className="inline-flex rounded-lg bg-[#C8F36A] px-2.5 py-1 font-mono text-xs font-bold text-[#243B2C]">
                  STEP {step.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#243B2C]">{step.title}</h3>
                <p className="mt-1.5 text-sm text-[#4A5D50] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7.7 FAQ Preview */}
      <section className="border-t border-[#CFD9C4] bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4A5D50]">
                FAQ
              </p>
              <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#243B2C]">
                Common questions
              </h2>
            </div>
            <Link href="/faq" className="text-sm font-semibold text-[#243B2C] underline">
              View all questions
            </Link>
          </div>
          <FaqAccordion limit={4} />
        </div>
      </section>
    </div>
  );
}
