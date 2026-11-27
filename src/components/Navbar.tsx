"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, Download, User } from "lucide-react";
import { useCart } from "./CartProvider";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Templates" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalCount, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#CFD9C4] bg-[#F5F5EF]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 text-[#243B2C] font-bold tracking-tight cursor-pointer whitespace-nowrap"
        >
          <span
            aria-hidden="true"
            className="grid h-9 w-9 shrink-0 grid-cols-2 grid-rows-2 gap-0.5 rounded-lg bg-[#243B2C] p-1.5"
          >
            <span className="rounded-[2px] bg-[#C8F36A]" />
            <span className="rounded-[2px] bg-[#E5ECD9]" />
            <span className="rounded-[2px] bg-[#E5ECD9]" />
            <span className="rounded-[2px] bg-[#F5F5EF]" />
          </span>
          <span className="text-lg sm:text-xl">SheetCraft</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#E5ECD9] text-[#243B2C] font-semibold"
                    : "text-[#4A5D50] hover:bg-[#E5ECD9]/60 hover:text-[#243B2C]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/downloads"
            className="hidden lg:inline-flex whitespace-nowrap items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-[#243B2C] hover:bg-[#E5ECD9]/70 transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>My Downloads</span>
          </Link>

          <Link
            href="/account"
            aria-label="Account"
            className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#CFD9C4] bg-white text-[#243B2C] hover:bg-[#E5ECD9]/60 transition-colors cursor-pointer"
          >
            <User className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open shopping cart with ${totalCount} items`}
            className="relative inline-flex h-10 shrink-0 whitespace-nowrap items-center gap-2 rounded-lg bg-[#243B2C] px-3.5 text-sm font-semibold text-[#F5F5EF] hover:bg-[#1b2d21] transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-[#C8F36A]" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C8F36A] px-1.5 font-mono text-xs font-bold text-[#243B2C] tabular-nums">
              {totalCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#CFD9C4] bg-white text-[#243B2C] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#CFD9C4] bg-[#F5F5EF] px-4 py-3 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#243B2C] hover:bg-[#E5ECD9]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/downloads"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#243B2C] hover:bg-[#E5ECD9]"
            >
              My Downloads
            </Link>
            <Link
              href="/account"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#243B2C] hover:bg-[#E5ECD9]"
            >
              Account & Orders
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
