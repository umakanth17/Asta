"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";
import { getExternalCheckoutUrl } from "@/lib/catalog";

export function AddToCartButton({
  product,
  label = "Add to Cart",
  className = "",
}: {
  product: {
    id: string;
    slug: string;
    title: string;
    price_cents: number;
    category: string;
    preview_image: string;
  };
  label?: string;
  className?: string;
}) {
  const { addItem } = useCart();
  const externalUrl = getExternalCheckoutUrl(product.slug);
  const baseClass = `inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#C8F36A] px-6 py-3 text-sm font-bold text-[#243B2C] hover:bg-[#B8EA50] transition-colors cursor-pointer ${className}`;

  if (externalUrl) {
    return (
      <a href={externalUrl} className={baseClass}>
        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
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
      className={baseClass}
    >
      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
