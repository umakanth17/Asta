"use client";

import React, { useState } from "react";
import { FunctionSquare, Table2 } from "lucide-react";
import type { SpreadsheetPreviewTab } from "@/lib/catalog";

export function SpreadsheetPreview({
  title,
  tabs,
}: {
  title: string;
  tabs: SpreadsheetPreviewTab[];
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showFormulas, setShowFormulas] = useState(false);

  const activeTab = tabs[activeIdx] ?? tabs[0];
  if (!activeTab) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#CFD9C4] bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CFD9C4] bg-[#243B2C] px-4 py-3 text-[#F5F5EF]">
        <div className="flex items-center gap-2">
          <Table2 className="h-4 w-4 text-[#C8F36A]" aria-hidden="true" />
          <span className="text-sm font-semibold">{title} — Live Sheet Preview</span>
        </div>
        <button
          type="button"
          onClick={() => setShowFormulas((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5ECD9]/30 bg-[#F5F5EF]/10 px-2.5 py-1 font-mono text-xs font-medium text-[#C8F36A] hover:bg-[#F5F5EF]/20 transition-colors cursor-pointer"
        >
          <FunctionSquare className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showFormulas ? "Hide Formulas" : "Inspect Formulas"}</span>
        </button>
      </div>

      {tabs.length > 1 && (
        <div
          role="tablist"
          aria-label="Spreadsheet worksheet tabs"
          className="flex gap-1 border-b border-[#CFD9C4] bg-[#F5F5EF] px-4 pt-2"
        >
          {tabs.map((tab, idx) => (
            <button
              key={tab.name}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              onClick={() => setActiveIdx(idx)}
              className={`rounded-t-lg border border-b-0 px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                idx === activeIdx
                  ? "border-[#CFD9C4] bg-white text-[#243B2C]"
                  : "border-transparent text-[#4A5D50] hover:text-[#243B2C]"
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>
      )}

      <div className="p-4">
        <div className="mb-4 grid gap-2.5 sm:grid-cols-3">
          {activeTab.summaryMetrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-[#CFD9C4] bg-[#E5ECD9]/60 px-3.5 py-2.5"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4A5D50]">
                {m.label}
              </p>
              <p className="mt-0.5 font-mono text-base font-bold text-[#243B2C] tabular-nums">
                {showFormulas && m.formula ? m.formula : m.value}
              </p>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#CFD9C4]">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#E5ECD9] text-[#243B2C]">
                <th className="w-9 border-b border-r border-[#CFD9C4] px-2.5 py-2 text-center font-mono text-[11px] text-[#4A5D50]">
                  #
                </th>
                {activeTab.columns.map((col) => (
                  <th
                    key={col}
                    className="border-b border-r last:border-r-0 border-[#CFD9C4] px-3 py-2 font-semibold whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {activeTab.rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className={rIdx % 2 === 1 ? "bg-[#F5F5EF]/70" : "bg-white"}
                >
                  <td className="border-b border-r border-[#E5ECD9] px-2.5 py-2 text-center font-mono text-[11px] text-[#4A5D50]">
                    {rIdx + 2}
                  </td>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`border-b border-r last:border-r-0 border-[#E5ECD9] px-3 py-2 whitespace-nowrap ${
                        cIdx > 0 ? "font-mono tabular-nums" : "font-medium text-[#243B2C]"
                      }`}
                    >
                      {String(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
