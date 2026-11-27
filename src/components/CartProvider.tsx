"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export interface CartItem {
  productId: string;
  slug: string;
  title: string;
  priceCents: number;
  category: string;
  previewImage: string;
  quantity: number;
}

export interface AppliedCoupon {
  code: string;
  discountPercent: number;
}

interface CartContextValue {
  items: CartItem[];
  coupon: AppliedCoupon | null;
  drawerOpen: boolean;
  totalCount: number;
  subtotalCents: number;
  discountCents: number;
  totalCents: number;
  addItem: (item: Omit<CartItem, "quantity">, openDrawer?: boolean) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => Promise<{ ok: boolean; error?: string }>;
  removeCoupon: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "sheetcraft_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [coupon, setCoupon] = useState<AppliedCoupon | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as { items?: CartItem[]; coupon?: AppliedCoupon | null };
          if (Array.isArray(parsed.items)) setItems(parsed.items);
          if (parsed.coupon) setCoupon(parsed.coupon);
        }
      } catch {
        // Ignore malformed storage
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, coupon }));
    } catch {
      // Ignore quota errors
    }
  }, [items, coupon, hydrated]);

  const addItem = useCallback((item: Omit<CartItem, "quantity">, shouldOpen = true) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === item.productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === item.productId ? { ...i, quantity: Math.min(10, i.quantity + 1) } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    if (shouldOpen) setDrawerOpen(true);
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.productId === productId ? { ...i, quantity: Math.min(10, Math.floor(quantity)) } : i
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setCoupon(null);
  }, []);

  const subtotalCents = items.reduce((sum, i) => sum + i.priceCents * i.quantity, 0);
  const discountCents = coupon
    ? Math.round((subtotalCents * coupon.discountPercent) / 100)
    : 0;
  const totalCents = Math.max(0, subtotalCents - discountCents);
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const applyCoupon = useCallback(
    async (code: string) => {
      try {
        const res = await fetch("/api/coupons/validate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, subtotalCents }),
        });
        const data = (await res.json()) as {
          valid?: boolean;
          code?: string;
          discountPercent?: number;
          error?: string;
        };
        if (!res.ok || !data.valid || !data.code || typeof data.discountPercent !== "number") {
          return { ok: false, error: data.error ?? "Invalid coupon code." };
        }
        setCoupon({ code: data.code, discountPercent: data.discountPercent });
        return { ok: true };
      } catch {
        return { ok: false, error: "Could not validate coupon right now." };
      }
    },
    [subtotalCents]
  );

  const removeCoupon = useCallback(() => setCoupon(null), []);
  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  return (
    <CartContext.Provider
      value={{
        items,
        coupon,
        drawerOpen,
        totalCount,
        subtotalCents,
        discountCents,
        totalCents,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        openDrawer,
        closeDrawer,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
