import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer data-surface="dark" className="border-t border-[#CFD9C4] bg-[#243B2C] text-[#F5F5EF]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 font-bold text-lg text-[#F5F5EF]">
              <span
                aria-hidden="true"
                className="grid h-8 w-8 grid-cols-2 grid-rows-2 gap-0.5 rounded-lg bg-[#F5F5EF]/15 p-1.5"
              >
                <span className="rounded-[2px] bg-[#C8F36A]" />
                <span className="rounded-[2px] bg-[#E5ECD9]" />
                <span className="rounded-[2px] bg-[#E5ECD9]" />
                <span className="rounded-[2px] bg-[#F5F5EF]" />
              </span>
              <span>SheetCraft</span>
            </Link>
            <p className="mt-3 text-sm text-[#E5ECD9]/85 leading-relaxed">
              Practical, formula-ready Excel and Google Sheets templates for budgeting, small businesses, fitness, and daily productivity worldwide.
            </p>
            <p className="mt-4 font-mono text-xs text-[#C8F36A]">
              All prices displayed in USD · Instant digital delivery
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#C8F36A]">Templates</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#E5ECD9]">
              <li><Link href="/shop" className="hover:text-[#C8F36A] transition-colors">All Templates</Link></li>
              <li><Link href="/shop?category=Personal+Finance" className="hover:text-[#C8F36A] transition-colors">Personal Finance</Link></li>
              <li><Link href="/shop?category=Business" className="hover:text-[#C8F36A] transition-colors">Business</Link></li>
              <li><Link href="/shop?category=Productivity" className="hover:text-[#C8F36A] transition-colors">Productivity</Link></li>
              <li><Link href="/shop?category=Fitness+%26+Habits" className="hover:text-[#C8F36A] transition-colors">Fitness &amp; Habits</Link></li>
              <li><Link href="/products/sheetcraft-starter-bundle" className="hover:text-[#C8F36A] transition-colors">Starter Bundle ($29)</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#C8F36A]">Customer Care</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#E5ECD9]">
              <li><Link href="/downloads" className="hover:text-[#C8F36A] transition-colors">My Downloads</Link></li>
              <li><Link href="/account" className="hover:text-[#C8F36A] transition-colors">Account &amp; Orders</Link></li>
              <li><Link href="/about" className="hover:text-[#C8F36A] transition-colors">About Us</Link></li>
              <li><Link href="/faq" className="hover:text-[#C8F36A] transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-[#C8F36A] transition-colors">Contact Support</Link></li>
              <li><Link href="/admin" className="hover:text-[#C8F36A] transition-colors">Admin Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#C8F36A]">Legal &amp; Social</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#E5ECD9]">
              <li><Link href="/privacy" className="hover:text-[#C8F36A] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#C8F36A] transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link href="/refund-policy" className="hover:text-[#C8F36A] transition-colors">Refund Policy</Link></li>
              <li className="pt-2 text-xs text-[#E5ECD9]/80">
                Support: <a href="mailto:support@sheetcraft.site" className="underline hover:text-[#C8F36A]">support@sheetcraft.site</a>
              </li>
              <li className="flex gap-3 pt-1 text-xs text-[#E5ECD9]">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#C8F36A]">Instagram</a>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="hover:text-[#C8F36A]">TikTok</a>
                <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-[#C8F36A]">Pinterest</a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-[#C8F36A]">YouTube</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E5ECD9]/20 pt-6 text-xs text-[#E5ECD9]/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SheetCraft. All rights reserved.</p>
          <p>Compatible with Microsoft Excel (.xlsx), Google Sheets, CSV, and PDF guides.</p>
        </div>
      </div>
    </footer>
  );
}
