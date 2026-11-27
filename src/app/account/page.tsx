"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { LogOut, Shield, UserCheck } from "lucide-react";
import { formatUsd } from "@/lib/catalog";

interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
  country: string | null;
}

interface AccountOrder {
  id: string;
  order_number: string;
  total_cents: number;
  status: string;
  created_at: string;
  items: { productTitle: string }[];
}

export default function AccountPage() {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [orders, setOrders] = useState<AccountOrder[]>([]);
  const [mode, setMode] = useState<"login" | "register" | "reset">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [country, setCountry] = useState("United States");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchAccount = useCallback(async () => {
    const res = await fetch("/api/auth");
    const data = (await res.json()) as { user: SessionUser | null };
    setUser(data.user);
    if (data.user) {
      setName(data.user.name);
      setCountry(data.user.country ?? "United States");
      const ordRes = await fetch("/api/orders");
      const ordData = (await ordRes.json()) as { orders?: AccountOrder[] };
      setOrders(ordData.orders ?? []);
    } else {
      setOrders([]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/auth")
      .then((r) => r.json() as Promise<{ user: SessionUser | null }>)
      .then(async (data) => {
        if (!active) return;
        setUser(data.user);
        if (data.user) {
          setName(data.user.name);
          setCountry(data.user.country ?? "United States");
          const ordRes = await fetch("/api/orders");
          const ordData = (await ordRes.json()) as { orders?: AccountOrder[] };
          if (active) setOrders(ordData.orders ?? []);
        } else {
          setOrders([]);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function submitAuth(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: mode === "reset" ? "reset-password" : mode, name, email, password, country }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string; message?: string };
    if (!res.ok) {
      setError(data.error ?? "Authentication failed.");
      return;
    }
    if (mode === "reset") {
      setMessage(data.message ?? "Password updated.");
      setMode("login");
      return;
    }
    await fetchAccount();
  }

  async function quickLogin(role: "customer" | "admin") {
    setError(null);
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "demo-login", role }),
    });
    if (res.ok) {
      await fetchAccount();
    } else {
      const data = (await res.json()) as { error?: string };
      setError(data.error ?? "Demo login unavailable.");
    }
  }

  async function updateProfile(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update-profile", name, country }),
    });
    if (res.ok) {
      setMessage("Profile saved.");
      await fetchAccount();
    } else {
      setError("Unable to update profile.");
    }
  }

  async function logout() {
    await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    await fetchAccount();
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-sm text-[#4A5D50]">
        Loading account...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-[#CFD9C4] bg-white p-7 shadow-sm">
          <h1 className="text-2xl font-bold text-[#243B2C]">
            {mode === "login"
              ? "Sign in to SheetCraft"
              : mode === "register"
              ? "Create your account"
              : "Reset password"}
          </h1>
          <p className="mt-1 text-sm text-[#4A5D50]">
            Manage orders and re-download your Excel &amp; Google Sheets templates anytime.
          </p>

          <div className="mt-4 flex gap-2 rounded-xl bg-[#F5F5EF] p-1 text-xs font-semibold">
            {(["login", "register", "reset"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setMode(tab);
                  setError(null);
                }}
                className={`flex-1 rounded-lg py-2 capitalize cursor-pointer ${
                  mode === tab ? "bg-[#243B2C] text-[#F5F5EF]" : "text-[#4A5D50]"
                }`}
              >
                {tab === "reset" ? "Reset Password" : tab}
              </button>
            ))}
          </div>

          <form onSubmit={submitAuth} className="mt-5 space-y-4">
            {error && (
              <p role="alert" className="rounded-lg bg-[#B91C1C]/10 px-3 py-2 text-xs font-semibold text-[#B91C1C]">
                {error}
              </p>
            )}
            {message && (
              <p className="rounded-lg bg-[#E5ECD9] px-3 py-2 text-xs font-semibold text-[#243B2C]">
                {message}
              </p>
            )}

            {mode === "register" && (
              <div>
                <label htmlFor="acc-name" className="block text-sm font-semibold text-[#243B2C]">
                  Full Name
                </label>
                <input
                  id="acc-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] px-3.5 text-sm"
                />
              </div>
            )}

            <div>
              <label htmlFor="acc-email" className="block text-sm font-semibold text-[#243B2C]">
                Email Address
              </label>
              <input
                id="acc-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 h-11 w-full rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] px-3.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="acc-pass" className="block text-sm font-semibold text-[#243B2C]">
                {mode === "reset" ? "New Password (min 8 chars)" : "Password"}
              </label>
              <input
                id="acc-pass"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 h-11 w-full rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] px-3.5 text-sm"
              />
            </div>

            <button
              type="submit"
              className="min-h-[46px] w-full rounded-xl bg-[#C8F36A] text-sm font-bold text-[#243B2C] hover:bg-[#B8EA50] cursor-pointer"
            >
              {mode === "login"
                ? "Sign In"
                : mode === "register"
                ? "Create Account"
                : "Update Password"}
            </button>
          </form>

          <div className="mt-6 border-t border-[#E5ECD9] pt-4">
            <p className="text-xs font-semibold text-[#4A5D50]">Demo Accounts (Local Preview)</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => quickLogin("customer")}
                className="rounded-lg border border-[#CFD9C4] px-3 py-2 text-xs font-semibold text-[#243B2C] hover:bg-[#E5ECD9] cursor-pointer"
              >
                Demo Customer
              </button>
              <button
                type="button"
                onClick={() => quickLogin("admin")}
                className="rounded-lg border border-[#CFD9C4] px-3 py-2 text-xs font-semibold text-[#243B2C] hover:bg-[#E5ECD9] cursor-pointer"
              >
                Demo Admin
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#CFD9C4] bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#243B2C] text-[#C8F36A]">
            <UserCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#243B2C]">{user.name}</h1>
            <p className="text-sm text-[#4A5D50]">
              {user.email} · Role: <strong className="uppercase font-mono text-xs">{user.role}</strong>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          {user.role === "admin" && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#C8F36A] px-4 py-2 text-sm font-bold text-[#243B2C]"
            >
              <Shield className="h-4 w-4" />
              Admin Dashboard
            </Link>
          )}
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#CFD9C4] px-4 py-2 text-sm font-semibold text-[#243B2C] hover:bg-[#F5F5EF] cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={updateProfile}
          className="lg:col-span-5 rounded-2xl border border-[#CFD9C4] bg-white p-6 space-y-4 self-start"
        >
          <h2 className="text-lg font-bold text-[#243B2C]">Account Profile</h2>
          {message && (
            <p className="rounded-lg bg-[#E5ECD9] px-3 py-2 text-xs font-semibold text-[#243B2C]">
              {message}
            </p>
          )}
          <div>
            <label htmlFor="prof-name" className="block text-sm font-semibold text-[#243B2C]">
              Display Name
            </label>
            <input
              id="prof-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 h-11 w-full rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] px-3.5 text-sm"
            />
          </div>
          <div>
            <label htmlFor="prof-country" className="block text-sm font-semibold text-[#243B2C]">
              Country
            </label>
            <input
              id="prof-country"
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="mt-1 h-11 w-full rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] px-3.5 text-sm"
            />
          </div>
          <button
            type="submit"
            className="min-h-[44px] w-full rounded-xl bg-[#243B2C] text-sm font-semibold text-[#F5F5EF] hover:bg-[#1a2c20] cursor-pointer"
          >
            Save Changes
          </button>
        </form>

        <div className="lg:col-span-7 rounded-2xl border border-[#CFD9C4] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#243B2C]">Order History</h2>
            <Link href="/downloads" className="text-sm font-semibold text-[#243B2C] underline">
              Open My Downloads
            </Link>
          </div>
          {orders.length === 0 ? (
            <p className="text-sm text-[#4A5D50]">No orders found yet for this account.</p>
          ) : (
            <ul className="divide-y divide-[#E5ECD9]">
              {orders.map((o) => (
                <li key={o.id} className="flex items-center justify-between py-3.5 text-sm">
                  <div>
                    <p className="font-mono font-bold text-[#243B2C]">{o.order_number}</p>
                    <p className="text-xs text-[#4A5D50]">
                      {o.items.map((i) => i.productTitle).join(", ")}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-[#E5ECD9] px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-[#243B2C]">
                      {o.status}
                    </span>
                    <span className="font-mono font-bold tabular-nums">
                      {formatUsd(o.total_cents)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
