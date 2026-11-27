"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES } from "@/lib/catalog";
import { ProductCard, type ProductCardData } from "./ProductCard";

export function ShopCatalog({
  products,
  initialCategory = "All",
}: {
  products: ProductCardData[];
  initialCategory?: string;
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const filterOptions = ["All", ...CATEGORIES, "Bundle"];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.short_description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price_cents - b.price_cents);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price_cents - a.price_cents);
    }
    return list;
  }, [products, search, category, sortBy]);

  return (
    <div>
      <div className="rounded-2xl border border-[#CFD9C4] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A5D50]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search templates (budget, invoice, workout...)"
              aria-label="Search templates by name"
              className="h-11 w-full rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] pl-10 pr-4 text-sm text-[#243B2C] placeholder:text-[#4A5D50]"
            />
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#4A5D50]" aria-hidden="true" />
            <label htmlFor="shop-sort" className="text-sm font-medium text-[#4A5D50]">
              Sort:
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")}
              className="rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] px-3.5 py-2.5 text-sm font-medium leading-5 text-[#243B2C] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High (USD)</option>
              <option value="price-desc">Price: High to Low (USD)</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {filterOptions.map((opt) => {
            const active = category === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setCategory(opt)}
                aria-pressed={active}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#243B2C] text-[#F5F5EF]"
                    : "bg-[#E5ECD9]/70 text-[#243B2C] hover:bg-[#E5ECD9]"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-[#4A5D50]">
        <p>
          Showing <strong className="text-[#243B2C]">{filtered.length}</strong>{" "}
          {filtered.length === 1 ? "template" : "templates"} · All prices in USD
        </p>
        {(category !== "All" || search.trim() !== "") && (
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setSearch("");
            }}
            className="inline-flex items-center gap-1 font-semibold text-[#243B2C] underline cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-[#CFD9C4] bg-white p-10 text-center">
          <p className="text-lg font-bold text-[#243B2C]">No templates match your search</p>
          <p className="mt-1 text-sm text-[#4A5D50]">
            Clear filters or browse all 7 SheetCraft templates.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setSearch("");
            }}
            className="mt-4 inline-flex min-h-[42px] items-center rounded-xl bg-[#C8F36A] px-5 text-sm font-semibold text-[#243B2C] hover:bg-[#B8EA50] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
