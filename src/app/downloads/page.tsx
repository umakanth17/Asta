"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Download, ExternalLink, FileSpreadsheet, Lock, Search } from "lucide-react";
import { formatUsd } from "@/lib/catalog";

interface HydratedOrder {
  id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  billing_country: string;
  total_cents: number;
  status: string;
  created_at: string;
  items: {
    productId: string;
    productTitle: string;
    priceCents: number;
    quantity: number;
    googleSheetsCopyUrl: string;
    googleSheetsViewUrl: string;
  }[];
  downloads: {
    downloadId: string;
    fileId: string;
    label: string;
    format: string;
    expiry: string;
    downloadCount: number;
    downloadUrl: string;
  }[];
}

function DownloadsContent() {
  const params = useSearchParams();
  const initialOrder = params.get("order") ?? "";
  const initialEmail = params.get("email") ?? "";

  const [orderNumber, setOrderNumber] = useState(initialOrder);
  const [email, setEmail] = useState(initialEmail);
  const [orders, setOrders] = useState<HydratedOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOrders = useCallback(async (ord?: string, em?: string) => {
    try {
      const qs =
        ord && em
          ? `?orderNumber=${encodeURIComponent(ord)}&email=${encodeURIComponent(em)}`
          : "";
      const res = await fetch(`/api/orders${qs}`);
      const data = (await res.json()) as { orders?: HydratedOrder[]; error?: string };
      if (!res.ok) {
        setError(data.error ?? "Could not locate order.");
        setOrders([]);
      } else {
        setError(null);
        setOrders(data.orders ?? []);
      }
    } catch {
      setError("Failed to load downloads.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const ord = initialOrder || undefined;
    const em = initialEmail || undefined;
    const qs = ord && em ? `?orderNumber=${encodeURIComponent(ord)}&email=${encodeURIComponent(em)}` : "";
    fetch(`/api/orders${qs}`)
      .then(async (res) => {
        const data = (await res.json()) as { orders?: HydratedOrder[]; error?: string };
        if (!active) return;
        if (!res.ok) {
          setError(data.error ?? "Could not locate order.");
          setOrders([]);
        } else {
          setError(null);
          setOrders(data.orders ?? []);
        }
      })
      .catch(() => {
        if (active) setError("Failed to load downloads.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [initialOrder, initialEmail]);

  function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    void loadOrders(orderNumber, email);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4A5D50]">
            Protected Digital Vault
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#243B2C]">My Downloads</h1>
          <p className="mt-1 text-sm text-[#4A5D50]">
            Access verified purchases with expiring signed URLs for Excel (.xlsx), CSV, PDF guides, and Google Sheets copy links.
          </p>
        </div>
        <Link
          href="/account"
          className="text-sm font-semibold text-[#243B2C] underline underline-offset-4"
        >
          Sign in to view all account orders
        </Link>
      </div>

      <form
        onSubmit={handleLookup}
        className="mt-6 rounded-2xl border border-[#CFD9C4] bg-white p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="text-sm font-bold text-[#243B2C]">Guest Order Lookup</h2>
          <button
            type="button"
            onClick={() => {
              setOrderNumber("SC-2026-1001");
              setEmail("alex@example.com");
              loadOrders("SC-2026-1001", "alex@example.com");
            }}
            className="text-xs font-semibold text-[#243B2C] underline cursor-pointer"
          >
            Load Demo Order (SC-2026-1001)
          </button>
        </div>
        <div className="grid gap-3 sm:grid-cols-12">
          <input
            type="text"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            placeholder="Order # (e.g. SC-2026-1001)"
            aria-label="Order number"
            required
            className="sm:col-span-4 h-11 rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] px-3.5 text-sm font-mono"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Checkout email address"
            aria-label="Checkout email address"
            required
            className="sm:col-span-5 h-11 rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] px-3.5 text-sm"
          />
          <button
            type="submit"
            className="sm:col-span-3 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#243B2C] px-4 text-sm font-semibold text-[#F5F5EF] hover:bg-[#1a2c20] cursor-pointer"
          >
            <Search className="h-4 w-4 text-[#C8F36A]" aria-hidden="true" />
            Find Order
          </button>
        </div>
        {error && (
          <p role="alert" className="mt-2.5 text-xs font-medium text-[#B91C1C]">
            {error}
          </p>
        )}
      </form>

      <div className="mt-8 space-y-6">
        {loading ? (
          <div className="rounded-2xl border border-[#CFD9C4] bg-white p-8 text-center text-sm text-[#4A5D50]">
            Verifying purchase permissions...
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#CFD9C4] bg-white p-10 text-center">
            <Lock className="mx-auto h-8 w-8 text-[#4A5D50]" aria-hidden="true" />
            <p className="mt-3 text-base font-bold text-[#243B2C]">No unlocked orders shown yet</p>
            <p className="mt-1 text-sm text-[#4A5D50]">
              Enter your order number &amp; email above, or sign in on your Account page.
            </p>
          </div>
        ) : (
          orders.map((order) => (
            <section
              key={order.id}
              className="rounded-2xl border border-[#CFD9C4] bg-white p-6 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5ECD9] pb-4">
                <div>
                  <span className="font-mono text-sm font-bold text-[#243B2C]">
                    Order {order.order_number}
                  </span>
                  <p className="text-xs text-[#4A5D50]">
                    {order.customer_name} · {order.customer_email} · {order.billing_country}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-xs font-bold uppercase ${
                      order.status === "paid"
                        ? "bg-[#C8F36A] text-[#243B2C]"
                        : "bg-[#E5ECD9] text-[#4A5D50]"
                    }`}
                  >
                    {order.status}
                  </span>
                  <span className="font-mono text-base font-bold text-[#243B2C] tabular-nums">
                    {formatUsd(order.total_cents)}
                  </span>
                </div>
              </div>

              {order.status !== "paid" ? (
                <p className="rounded-xl bg-[#F5F5EF] p-4 text-sm text-[#4A5D50]">
                  Downloads are unavailable because this order status is <strong>{order.status}</strong>.
                </p>
              ) : (
                <>
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-[#243B2C]">Google Sheets Direct Links</h3>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {order.items.map((item) => (
                        <div
                          key={item.productId}
                          className="flex items-center justify-between gap-3 rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] p-3.5"
                        >
                          <div className="flex items-center gap-2.5">
                            <FileSpreadsheet className="h-4 w-4 text-[#243B2C]" aria-hidden="true" />
                            <span className="text-sm font-semibold text-[#243B2C]">
                              {item.productTitle}
                            </span>
                          </div>
                          <a
                            href={item.googleSheetsCopyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-[#243B2C] px-3 py-1.5 text-xs font-semibold text-[#F5F5EF] hover:bg-[#192b1f]"
                          >
                            Make a Copy
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-[#243B2C]">
                      Private File Downloads (.xlsx, .csv, .pdf)
                    </h3>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {order.downloads.map((dl) => (
                        <a
                          key={dl.downloadId}
                          href={dl.downloadUrl}
                          className="flex items-center justify-between gap-3 rounded-xl border border-[#CFD9C4] bg-white px-4 py-3 text-sm hover:border-[#243B2C] hover:bg-[#E5ECD9]/45 transition-colors cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className="font-semibold text-[#243B2C] truncate">{dl.label}</p>
                            <p className="font-mono text-[11px] text-[#4A5D50] uppercase">
                              {dl.format} · Downloads: {dl.downloadCount}
                            </p>
                          </div>
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#C8F36A] text-[#243B2C]">
                            <Download className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </section>
          ))
        )}
      </div>
    </div>
  );
}

export default function DownloadsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-12 text-sm text-[#4A5D50]">Loading downloads...</div>}>
      <DownloadsContent />
    </Suspense>
  );
}
