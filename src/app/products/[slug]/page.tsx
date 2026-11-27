import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, FileSpreadsheet, Star } from "lucide-react";
import { getProductBySlug, getProductReviews } from "@/lib/db";
import { formatUsd, type SpreadsheetPreviewTab } from "@/lib/catalog";
import { AddToCartButton } from "@/components/AddToCartButton";
import { SpreadsheetPreview } from "@/components/SpreadsheetPreview";

export const dynamic = "force-dynamic";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product || product.published !== 1) {
    notFound();
  }

  const features = JSON.parse(product.features_json) as string[];
  const instructions = JSON.parse(product.instructions_json) as string[];
  const compatibility = JSON.parse(product.compatibility_json) as string[];
  const previewTabs = JSON.parse(product.preview_tabs_json) as SpreadsheetPreviewTab[];
  const reviews = getProductReviews(product.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A5D50] hover:text-[#243B2C]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to all templates
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-6">
          <div className="overflow-hidden rounded-2xl border border-[#CFD9C4] bg-white p-3">
            <Image
              src={product.preview_image}
              alt={`${product.title} preview`}
              width={640}
              height={400}
              className="aspect-[16/10] w-full rounded-xl object-cover"
              priority
            />
          </div>

          <SpreadsheetPreview title={product.title} tabs={previewTabs} />
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#E5ECD9] px-2.5 py-1 text-xs font-semibold text-[#243B2C]">
                {product.category}
              </span>
              {product.badge && (
                <span className="rounded-md bg-[#C8F36A] px-2.5 py-1 font-mono text-xs font-bold text-[#243B2C]">
                  {product.badge}
                </span>
              )}
              <span className="text-xs text-[#4A5D50]">For {product.audience}</span>
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#243B2C] sm:text-4xl">
              {product.title}
            </h1>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-mono text-3xl font-bold text-[#243B2C] tabular-nums">
                {formatUsd(product.price_cents)}
              </span>
              {product.compare_at_cents && (
                <span className="font-mono text-base text-[#4A5D50] line-through tabular-nums">
                  {formatUsd(product.compare_at_cents)}
                </span>
              )}
              <span className="text-xs font-medium text-[#4A5D50]">USD · One-time payment</span>
            </div>

            <p className="mt-4 text-base text-[#4A5D50] leading-relaxed">
              {product.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <AddToCartButton
                product={product}
                label={`Add to Cart — ${formatUsd(product.price_cents)}`}
                className="flex-1 sm:flex-none"
              />
              <Link
                href="/products/sheetcraft-starter-bundle"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#243B2C] bg-white px-5 text-sm font-semibold text-[#243B2C] hover:bg-[#E5ECD9] transition-colors"
              >
                Or Get All 6 for $29
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-[#CFD9C4] bg-white p-5">
            <h2 className="text-base font-bold text-[#243B2C]">Key Features</h2>
            <ul className="mt-3 space-y-2.5">
              {features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-[#4A5D50]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#243B2C]" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#CFD9C4] bg-[#E5ECD9]/45 p-5">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#243B2C]">
              <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
              Excel &amp; Google Sheets Compatibility
            </h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {compatibility.map((c) => (
                <li
                  key={c}
                  className="rounded-lg border border-[#CFD9C4] bg-white px-3 py-2 text-xs font-semibold text-[#243B2C]"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#CFD9C4] bg-white p-5">
            <h2 className="text-base font-bold text-[#243B2C]">Instructions for Use</h2>
            <ol className="mt-3 space-y-2 text-sm text-[#4A5D50] list-decimal pl-5">
              {instructions.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          {reviews.length > 0 && (
            <div className="rounded-2xl border border-[#CFD9C4] bg-white p-5">
              <h2 className="text-base font-bold text-[#243B2C]">Verified Buyer Feedback</h2>
              <div className="mt-3 space-y-3">
                {reviews.map((r) => (
                  <div key={r.id} className="rounded-xl bg-[#F5F5EF] p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#243B2C]">{r.author_name}</span>
                      <span className="inline-flex items-center gap-0.5 text-[#243B2C]" aria-label={`${r.rating} out of 5 stars`}>
                        {Array.from({ length: r.rating }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-[#C8F36A] text-[#243B2C]" />
                        ))}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#4A5D50]">{r.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
