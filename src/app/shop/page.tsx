import React from "react";
import type { Metadata } from "next";
import { getPublishedProducts } from "@/lib/db";
import { ShopCatalog } from "@/components/ShopCatalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Templates Shop",
  description:
    "Browse all SheetCraft Excel and Google Sheets templates for budgeting, small business finance, fitness, and productivity.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const products = getPublishedProducts();
  const initialCategory = params.category ?? "All";

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4A5D50]">
          SheetCraft Catalogue
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#243B2C] sm:text-4xl">
          Excel &amp; Google Sheets Templates
        </h1>
        <p className="mt-2 text-base text-[#4A5D50]">
          Filter by category, sort by USD price, preview formulas before buying, and download immediately after verified checkout.
        </p>
      </div>

      <div className="mt-8">
        <ShopCatalog products={products} initialCategory={initialCategory} />
      </div>
    </div>
  );
}
