"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FileSpreadsheet, ShoppingBag, ArrowUpRight } from "lucide-react";
import { useCart } from "./CartProvider";
import { formatUsd, getExternalCheckoutUrl } from "@/lib/catalog";

export interface ProductCardData {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  price_cents: number;
  compare_at_cents: number | null;
  category: string;
  badge: string | null;
  preview_image: string;
}

export function ProductCard({ product }: { product: ProductCardData }) {
  const { addItem } = useCart();
  const externalUrl = getExternalCheckoutUrl(product.slug);

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#CFD9C4] bg-white p-5 transition-all duration-200 hover:border-[#243B2C] hover:shadow-md">
      <div>
        <Link
          href={`/products/${product.slug}`}
          className="block overflow-hidden rounded-xl border border-[#E5ECD9] bg-[#F5F5EF]"
        >
          <Image
            src={product.preview_image}
            alt={`${product.title} spreadsheet preview`}
            width={640}
            height={400}
            className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
          />
        </Link>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-md bg-[#E5ECD9] px-2.5 py-1 text-xs font-semibold text-[#243B2C]">
            {product.category}
          </span>
          {product.badge && (
            <span className="inline-flex items-center rounded-md bg-[#C8F36A] px-2.5 py-1 font-mono text-xs font-bold text-[#243B2C]">
              {product.badge}
            </span>
          )}
        </div>

        <div className="mt-3 flex items-baseline justify-between gap-3">
          <Link href={`/products/${product.slug}`} className="hover:underline">
            <h3 className="text-lg font-bold text-[#243B2C] leading-snug">
              {product.title}
            </h3>
          </Link>
          <div className="flex items-baseline gap-1.5 shrink-0">
            {product.compare_at_cents && (
              <span className="font-mono text-xs text-[#4A5D50] line-through tabular-nums">
                {formatUsd(product.compare_at_cents)}
              </span>
            )}
            <span className="font-mono text-lg font-bold text-[#243B2C] tabular-nums">
              {formatUsd(product.price_cents)}
            </span>
          </div>
        </div>

        <p className="mt-2 text-sm text-[#4A5D50] leading-relaxed line-clamp-2">
          {product.short_description}
        </p>

        <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#4A5D50]">
          <FileSpreadsheet className="h-3.5 w-3.5 text-[#243B2C]" aria-hidden="true" />
          <span>Excel (.xlsx) · Google Sheets · CSV · PDF Guide</span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 pt-4 border-t border-[#E5ECD9]">
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl border border-[#243B2C] bg-white px-3 text-sm font-semibold text-[#243B2C] hover:bg-[#E5ECD9] transition-colors cursor-pointer"
        >
          <span>View Details</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        {externalUrl ? (
          <a
            href={externalUrl}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#C8F36A] px-3 text-sm font-semibold text-[#243B2C] hover:bg-[#B8EA50] transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add to Cart</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() =>
              addItem({
                productId: product.id,
                slug: product.slug,
                title: product.title,
                priceCents: product.price_cents,
                category: product.category,
                previewImage: product.preview_image,
              })
            }
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#C8F36A] px-3 text-sm font-semibold text-[#243B2C] hover:bg-[#B8EA50] transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add to Cart</span>
          </button>
        )}
      </div>
    </article>
  );
}
