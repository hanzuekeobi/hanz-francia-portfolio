"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import type { LayoutSpreadItem } from "@/data/portfolio";

interface SpreadFlipDeckProps {
  spreads: LayoutSpreadItem[];
  onInspect: (index: number) => void;
}

export function SpreadFlipDeck({ spreads, onInspect }: SpreadFlipDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = spreads[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + spreads.length) % spreads.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % spreads.length);
  };

  return (
    <div id="layout-spreads" className="editorial-card overflow-hidden p-5 sm:p-7">
      {/* Publication Desk Running Folio */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
            {current.index} • {current.publication}
          </span>
          <span className="hidden h-3 w-px bg-[var(--border-hairline)] sm:inline-block" aria-hidden="true" />
          <span className="font-mono text-xs text-[var(--text-muted)]">{current.pages}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous spread"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white text-[#0F172A] transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {String(activeIndex + 1).padStart(2, "0")} / {String(spreads.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next spread"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white text-[#0F172A] transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Open Physical Double-Page Spread Stage */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <button
            type="button"
            onClick={() => onInspect(activeIndex)}
            aria-label={`Inspect full spread: ${current.title}`}
            className="group relative block w-full cursor-pointer overflow-hidden rounded-[6px] border border-[#CBD8E6] bg-white shadow-[0_16px_42px_rgba(15,23,42,0.1)]"
          >
            <img
              src={current.src}
              alt={current.alt}
              className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
            />
            {/* Realistic Center Magazine Spine Shadow */}
            <div
              className="pointer-events-none absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-slate-900/12 to-transparent"
              aria-hidden="true"
            />
            <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-white bg-white/95 px-3 py-1.5 font-mono text-[11px] font-medium text-[#0F172A] shadow-sm transition-transform duration-200 group-hover:scale-105">
              <Maximize2 className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
              <span>Inspect Full Spread</span>
            </span>
          </button>
        </div>

        {/* Spread Editorial Notes */}
        <div className="flex flex-col justify-between lg:col-span-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent-primary)]">
              {current.role} • {current.date}
            </p>
            <h5 className="font-editorial mt-2 text-2xl font-bold leading-snug text-[var(--text-primary)]">
              {current.title}
            </h5>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {current.summary}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
              {current.storyContext}
            </p>
          </div>

          {/* Spread Selector Dots / Tabs */}
          <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
              Turn Page
            </p>
            <div className="flex flex-wrap gap-2">
              {spreads.map((spread, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={spread.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                      isSelected
                        ? "border-[#0F172A] bg-[#0F172A] text-white"
                        : "border-[var(--border-hairline)] bg-white text-[var(--text-muted)] hover:border-[#0284C7] hover:text-[#0F172A]"
                    }`}
                  >
                    {spread.index}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
