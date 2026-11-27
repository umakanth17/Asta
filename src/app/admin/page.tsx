"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { BarChart3, Lock, Mail, Package, RefreshCw, Tag } from "lucide-react";
import { formatUsd } from "@/lib/catalog";

interface AdminPayload {
  kpis: {
    totalRevenueCents: number;
    totalOrders: number;
    paidOrdersCount: number;
    totalCustomers: number;
    averageOrderValueCents: number;
    conversionRate: number;
  };
  bestSellers: { title: string; units: number; revenue_cents: number }[];
  products: {
    id: string;
    slug: string;
    title: string;
    category: string;
    price_cents: number;
    published: number;
  }[];
  orders: {
    id: string;
    order_number: string;
    customer_name: string;
    customer_email: string;
    billing_country: string;
    total_cents: number;
    status: string;
    provider: string;
    verified_via_webhook: number;
    created_at: string;
  }[];
  coupons: {
    id: string;
    code: string;
    discount_percent: number;
    active: number;
  }[];
  emailLogs: {
    id: string;
    recipient_email: string;
    subject: string;
    status: string;
    sent_at: string;
  }[];
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<AdminPayload | null>(null);
  const [forbidden, setForbidden] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  // Create product form
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newCategory, setNewCategory] = useState("Productivity");
  const [newPrice, setNewPrice] = useState("10");

  // Create coupon form
  const [couponCode, setCouponCode] = useState("");
  const [couponPct, setCouponPct] = useState("15");

  const loadAdmin = useCallback(async () => {
    const res = await fetch("/api/admin");
    if (res.status === 403 || res.status === 401) {
      setForbidden(true);
      setLoading(false);
      return;
    }
    const json = (await res.json()) as AdminPayload;
    setData(json);
    setForbidden(false);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin")
      .then(async (res) => {
        if (!active) return;
        if (res.status === 403 || res.status === 401) {
          setForbidden(true);
          return;
        }
        const json = (await res.json()) as AdminPayload;
        if (!active) return;
        setData(json);
        setForbidden(false);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function adminAction(body: Record<string, unknown>, successMsg: string) {
    setNotice(null);
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      setNotice(successMsg);
      await loadAdmin();
    }
  }

  const [authError, setAuthError] = useState<string | null>(null);

  async function handleDemoAdminLogin() {
    setAuthError(null);
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "demo-login",
        role: "admin",
      }),
    });
    if (res.ok) {
      await loadAdmin();
    } else {
      const err = (await res.json()) as { error?: string };
      setAuthError(err.error ?? "Demo login is disabled. Please sign in via Account.");
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[#4A5D50]">
        Loading SheetCraft Admin Dashboard...
      </div>
    );
  }

  if (forbidden || !data) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="rounded-3xl border border-[#CFD9C4] bg-white p-8">
          <Lock className="mx-auto h-10 w-10 text-[#243B2C]" aria-hidden="true" />
          <h1 className="mt-4 text-2xl font-bold text-[#243B2C]">Admin Access Required</h1>
          <p className="mt-2 text-sm text-[#4A5D50]">
            Admin routes enforce server-side role verification separated from customer accounts.
          </p>
          {authError && (
            <p role="alert" className="mt-3 rounded-lg bg-[#B91C1C]/10 px-3 py-2 text-xs font-semibold text-[#B91C1C]">
              {authError}
            </p>
          )}
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleDemoAdminLogin}
              className="min-h-[44px] rounded-xl bg-[#C8F36A] px-5 text-sm font-bold text-[#243B2C] hover:bg-[#B8EA50] cursor-pointer"
            >
              Sign In as Demo Store Owner
            </button>
            <Link
              href="/account"
              className="text-sm font-semibold text-[#243B2C] underline"
            >
              Go to Account Sign In
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const maxUnits = Math.max(1, ...data.bestSellers.map((b) => b.units));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#4A5D50]">
            Owner Portal
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#243B2C]">Admin Dashboard</h1>
        </div>
        <button
          type="button"
          onClick={loadAdmin}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#CFD9C4] bg-white px-4 py-2 text-sm font-semibold text-[#243B2C] hover:bg-[#E5ECD9] cursor-pointer"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Refresh Metrics
        </button>
      </div>

      {notice && (
        <div role="status" className="rounded-xl bg-[#C8F36A] px-4 py-2.5 text-sm font-bold text-[#243B2C]">
          {notice}
        </div>
      )}

      {/* KPI Overview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: "Total Revenue", val: formatUsd(data.kpis.totalRevenueCents) },
          { label: "Paid Orders", val: `${data.kpis.paidOrdersCount} / ${data.kpis.totalOrders}` },
          { label: "Customers", val: String(data.kpis.totalCustomers) },
          { label: "Avg Order Value", val: formatUsd(data.kpis.averageOrderValueCents) },
          { label: "Conversion Rate", val: `${data.kpis.conversionRate}%` },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-2xl border border-[#CFD9C4] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#4A5D50]">{kpi.label}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#243B2C] tabular-nums">{kpi.val}</p>
          </div>
        ))}
      </div>

      {/* Best-selling products & Coupons */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="lg:col-span-7 rounded-2xl border border-[#CFD9C4] bg-white p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#243B2C]">
            <BarChart3 className="h-5 w-5" aria-hidden="true" />
            Best-Selling Templates &amp; Revenue
          </h2>
          <div className="mt-4 space-y-3">
            {data.bestSellers.map((item) => (
              <div key={item.title}>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-[#243B2C]">{item.title}</span>
                  <span className="font-mono text-xs text-[#4A5D50] tabular-nums">
                    {item.units} sold · {formatUsd(item.revenue_cents)}
                  </span>
                </div>
                <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-[#E5ECD9]">
                  <div
                    className="h-full rounded-full bg-[#243B2C]"
                    style={{ width: `${Math.round((item.units / maxUnits) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 rounded-2xl border border-[#CFD9C4] bg-white p-6 space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#243B2C]">
            <Tag className="h-5 w-5" aria-hidden="true" />
            Coupon Management
          </h2>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await adminAction(
                { action: "create-coupon", code: couponCode, discountPercent: Number(couponPct) },
                `Coupon ${couponCode.toUpperCase()} created.`
              );
              setCouponCode("");
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              placeholder="NEWCODE"
              required
              className="h-10 flex-1 rounded-lg border border-[#CFD9C4] bg-[#F5F5EF] px-3 text-sm font-mono uppercase"
            />
            <input
              type="number"
              min={1}
              max={90}
              value={couponPct}
              onChange={(e) => setCouponPct(e.target.value)}
              className="h-10 w-20 rounded-lg border border-[#CFD9C4] bg-[#F5F5EF] px-2 text-sm font-mono"
            />
            <button
              type="submit"
              className="h-10 rounded-lg bg-[#243B2C] px-3.5 text-xs font-semibold text-[#F5F5EF] cursor-pointer"
            >
              Add
            </button>
          </form>

          <ul className="divide-y divide-[#E5ECD9]">
            {data.coupons.map((c) => (
              <li key={c.id} className="flex items-center justify-between py-2.5 text-sm">
                <span className="font-mono font-bold text-[#243B2C]">
                  {c.code} ({c.discount_percent}% off)
                </span>
                <button
                  type="button"
                  onClick={() => adminAction({ action: "toggle-coupon", couponId: c.id }, `Updated ${c.code}`)}
                  className={`rounded-md px-2.5 py-1 text-xs font-bold cursor-pointer ${
                    c.active ? "bg-[#C8F36A] text-[#243B2C]" : "bg-[#F5F5EF] text-[#4A5D50]"
                  }`}
                >
                  {c.active ? "Active" : "Inactive"}
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Product Management */}
      <section className="rounded-2xl border border-[#CFD9C4] bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#243B2C]">
            <Package className="h-5 w-5" aria-hidden="true" />
            Product Management
          </h2>
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await adminAction(
              {
                action: "create-product",
                title: newTitle,
                shortDescription: newDesc,
                category: newCategory,
                priceCents: Math.round(Number(newPrice) * 100),
              },
              `Added template "${newTitle}"`
            );
            setNewTitle("");
            setNewDesc("");
          }}
          className="grid gap-3 rounded-xl bg-[#F5F5EF] p-4 sm:grid-cols-12"
        >
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="New template title"
            required
            className="sm:col-span-3 h-10 rounded-lg border border-[#CFD9C4] bg-white px-3 text-sm"
          />
          <input
            type="text"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="Short description"
            required
            className="sm:col-span-4 h-10 rounded-lg border border-[#CFD9C4] bg-white px-3 text-sm"
          />
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="sm:col-span-2 h-10 rounded-lg border border-[#CFD9C4] bg-white px-2 text-sm"
          >
            <option>Personal Finance</option>
            <option>Business</option>
            <option>Productivity</option>
            <option>Fitness &amp; Habits</option>
          </select>
          <input
            type="number"
            min={1}
            step="1"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            placeholder="USD"
            className="sm:col-span-1 h-10 rounded-lg border border-[#CFD9C4] bg-white px-2 text-sm font-mono"
          />
          <button
            type="submit"
            className="sm:col-span-2 h-10 rounded-lg bg-[#C8F36A] text-xs font-bold text-[#243B2C] hover:bg-[#B8EA50] cursor-pointer"
          >
            + Add Product
          </button>
        </form>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#CFD9C4] text-xs uppercase text-[#4A5D50]">
                <th className="py-2.5 pr-4">Template</th>
                <th className="py-2.5 pr-4">Category</th>
                <th className="py-2.5 pr-4">Price (USD)</th>
                <th className="py-2.5 pr-4">Visibility</th>
                <th className="py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5ECD9]">
              {data.products.map((p) => (
                <tr key={p.id}>
                  <td className="py-3 pr-4 font-semibold text-[#243B2C]">{p.title}</td>
                  <td className="py-3 pr-4 text-[#4A5D50]">{p.category}</td>
                  <td className="py-3 pr-4 font-mono tabular-nums">{formatUsd(p.price_cents)}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        p.published ? "bg-[#C8F36A] text-[#243B2C]" : "bg-[#E5ECD9] text-[#4A5D50]"
                      }`}
                    >
                      {p.published ? "Published" : "Hidden"}
                    </span>
                  </td>
                  <td className="py-3 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() =>
                        adminAction(
                          { action: "update-price", productId: p.id, priceCents: p.price_cents + 100 },
                          `Increased ${p.title} by $1`
                        )
                      }
                      className="rounded-lg border border-[#CFD9C4] px-2.5 py-1 text-xs font-semibold hover:bg-[#F5F5EF] cursor-pointer"
                    >
                      +$1
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        adminAction(
                          { action: "toggle-publish", productId: p.id },
                          `Toggled visibility for ${p.title}`
                        )
                      }
                      className="rounded-lg border border-[#CFD9C4] px-2.5 py-1 text-xs font-semibold hover:bg-[#F5F5EF] cursor-pointer"
                    >
                      {p.published ? "Unpublish" : "Publish"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Order Management */}
      <section className="rounded-2xl border border-[#CFD9C4] bg-white p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#243B2C]">Order &amp; Refund Management</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#CFD9C4] text-xs uppercase text-[#4A5D50]">
                <th className="py-2.5 pr-4">Order #</th>
                <th className="py-2.5 pr-4">Customer</th>
                <th className="py-2.5 pr-4">Gateway</th>
                <th className="py-2.5 pr-4">Total</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5ECD9]">
              {data.orders.map((o) => (
                <tr key={o.id}>
                  <td className="py-3 pr-4 font-mono font-bold text-[#243B2C]">{o.order_number}</td>
                  <td className="py-3 pr-4">
                    <p className="font-semibold text-[#243B2C]">{o.customer_name}</p>
                    <p className="text-xs text-[#4A5D50]">{o.customer_email} · {o.billing_country}</p>
                  </td>
                  <td className="py-3 pr-4 text-xs text-[#4A5D50]">
                    {o.provider} {o.verified_via_webhook ? "· Webhook ✓" : ""}
                  </td>
                  <td className="py-3 pr-4 font-mono tabular-nums">{formatUsd(o.total_cents)}</td>
                  <td className="py-3 pr-4">
                    <span className="rounded-full bg-[#E5ECD9] px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-[#243B2C]">
                      {o.status}
                    </span>
                  </td>
                  <td className="py-3 text-right space-x-2 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() =>
                        adminAction(
                          { action: "resend-email", orderId: o.id },
                          `Confirmation email resent for ${o.order_number}`
                        )
                      }
                      className="rounded-lg border border-[#CFD9C4] px-2.5 py-1 text-xs font-semibold hover:bg-[#F5F5EF] cursor-pointer"
                    >
                      Resend Email
                    </button>
                    {o.status === "paid" && (
                      <button
                        type="button"
                        onClick={() =>
                          adminAction(
                            { action: "refund-order", orderId: o.id },
                            `Order ${o.order_number} refunded and downloads revoked.`
                          )
                        }
                        className="rounded-lg border border-[#B91C1C]/40 px-2.5 py-1 text-xs font-semibold text-[#B91C1C] hover:bg-[#B91C1C]/10 cursor-pointer"
                      >
                        Refund
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Email Logs */}
      <section className="rounded-2xl border border-[#CFD9C4] bg-white p-6 space-y-3">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[#243B2C]">
          <Mail className="h-5 w-5" aria-hidden="true" />
          Recent Transactional Email Logs
        </h2>
        <ul className="divide-y divide-[#E5ECD9] text-sm">
          {data.emailLogs.map((log) => (
            <li key={log.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <span className="font-medium text-[#243B2C]">
                {log.recipient_email} — <span className="text-[#4A5D50]">{log.subject}</span>
              </span>
              <span className="font-mono text-xs uppercase text-[#4A5D50]">{log.status}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
