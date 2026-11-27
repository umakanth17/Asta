"use client";

import React, { useState } from "react";
import { Mail, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Order or Download Help");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, subject, message }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    setSubmitting(false);
    if (!res.ok || !data.ok) {
      setError(data.error ?? "Unable to submit message.");
      return;
    }
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5 space-y-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4A5D50]">
            Customer Support
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#243B2C]">Contact SheetCraft</h1>
          <p className="text-sm text-[#4A5D50] leading-relaxed">
            Need help accessing a download, setting up Google Sheets, or requesting a custom business template? Reach our team anytime.
          </p>
          <div className="rounded-2xl border border-[#CFD9C4] bg-white p-5 space-y-2 text-sm">
            <p className="flex items-center gap-2 font-bold text-[#243B2C]">
              <Mail className="h-4 w-4" aria-hidden="true" />
              support@sheetcraft.site
            </p>
            <p className="text-xs text-[#4A5D50]">
              Response window: within 1 business day (US, UK, CA, AU, IN &amp; global).
            </p>
          </div>
        </div>

        <div className="md:col-span-7">
          {sent ? (
            <div className="rounded-2xl border border-[#CFD9C4] bg-white p-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#243B2C]" aria-hidden="true" />
              <h2 className="mt-3 text-xl font-bold text-[#243B2C]">Message received</h2>
              <p className="mt-1 text-sm text-[#4A5D50]">
                Thank you for contacting SheetCraft. We will reply to your email shortly.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-5 rounded-xl bg-[#C8F36A] px-5 py-2.5 text-sm font-bold text-[#243B2C] cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#CFD9C4] bg-white p-6 space-y-4"
            >
              {error && (
                <p role="alert" className="rounded-lg bg-[#B91C1C]/10 px-3 py-2 text-xs font-semibold text-[#B91C1C]">
                  {error}
                </p>
              )}
              <div>
                <label htmlFor="c-name" className="block text-sm font-semibold text-[#243B2C]">
                  Your Name
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] px-3.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="c-email" className="block text-sm font-semibold text-[#243B2C]">
                  Email Address
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] px-3.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="c-subj" className="block text-sm font-semibold text-[#243B2C]">
                  Topic
                </label>
                <select
                  id="c-subj"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] px-3.5 text-sm"
                >
                  <option>Order or Download Help</option>
                  <option>Excel / Google Sheets Question</option>
                  <option>Billing &amp; Refund Request</option>
                  <option>Custom Template Inquiry</option>
                </select>
              </div>
              <div>
                <label htmlFor="c-msg" className="block text-sm font-semibold text-[#243B2C]">
                  Message
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  required
                  minLength={10}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#CFD9C4] bg-[#F5F5EF] p-3.5 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#C8F36A] text-sm font-bold text-[#243B2C] hover:bg-[#B8EA50] cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
