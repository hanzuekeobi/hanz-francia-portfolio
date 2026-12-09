"use client";

import { useState } from "react";
import { useMode } from "@/context/ModeContext";
import { SKILL_BAND_ROWS } from "@/data/portfolio";

export function InteractiveSkillsBand() {
  const { mode } = useMode();
  const [activeRowId, setActiveRowId] = useState<string | null>(null);

  const visibleRows = SKILL_BAND_ROWS.filter((row) => {
    if (mode === "engineering") return row.discipline === "engineering";
    if (mode === "creative") return row.discipline === "creative";
    return true;
  });

  return (
    <section
      aria-labelledby="skills-band-heading"
      className={`w-full border-y transition-colors duration-300 ${
        mode === "engineering"
          ? "border-[#0369A1]/25 bg-[#E6F1FA]"
          : mode === "creative"
            ? "border-sky-300/60 bg-gradient-to-b from-[#CBE9FF] via-[#DFF2FF] to-[#CBE9FF]"
            : "border-[#BAE6FD] bg-[#D6EEFF]"
      }`}
    >
      {/* Full-Bleed Header Bar */}
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 pt-14 pb-8 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0369A1]">
            Toolchain &amp; Craft
          </p>
          <h2
            id="skills-band-heading"
            className="font-editorial mt-2 text-3xl font-bold text-[#0F172A] sm:text-4xl lg:text-5xl"
          >
            What do I{" "}
            <span className="font-serif-editorial font-normal italic text-[#0369A1]">
              actually use?
            </span>
          </h2>
        </div>
        <p className="font-mono text-xs text-[#334155]">
          Hover or tap any row to reveal the stack →
        </p>
      </div>

      {/* Edge-to-Edge Hover-Inverting Rows */}
      <div className="border-t border-[#0F172A]/15">
        {visibleRows.map((row) => {
          const isInverted = activeRowId === row.id;

          return (
            <div
              key={row.id}
              onMouseEnter={() => setActiveRowId(row.id)}
              onMouseLeave={() => setActiveRowId(null)}
              onClick={() =>
                setActiveRowId((prev) => (prev === row.id ? null : row.id))
              }
              role="button"
              tabIndex={0}
              aria-expanded={isInverted}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveRowId((prev) => (prev === row.id ? null : row.id));
                }
              }}
              className={`relative cursor-pointer overflow-hidden border-b border-[#0F172A]/15 transition-colors duration-250 ${
                isInverted ? "bg-[#0F172A] text-white" : "bg-transparent text-[#0F172A]"
              }`}
            >
              {!isInverted ? (
                <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-7 sm:flex-row sm:items-baseline sm:justify-between sm:px-6 sm:py-8 lg:px-8">
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-xs font-medium text-[#0369A1]">
                      {row.index}
                    </span>
                    <span className="font-serif-editorial text-3xl sm:text-4xl lg:text-[2.85rem] leading-none">
                      {row.category}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#334155] sm:text-right">
                    {row.subtitle}
                  </span>
                </div>
              ) : (
                <div className="py-6 sm:py-7">
                  <div className="mx-auto mb-3 flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sky-300">
                      {row.index} • {row.category}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {row.tools.length} Tools
                    </span>
                  </div>

                  {/* Infinite Streaming Pill Marquee */}
                  <div className="overflow-hidden">
                    <div className="animate-pill-stream items-center gap-3">
                      {[...row.tools, ...row.tools, ...row.tools].map((tool, i) => (
                        <span
                          key={`${row.id}-${tool}-${i}`}
                          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-1.5 font-mono text-xs font-medium text-[#0F172A] shadow-xs sm:text-sm"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#0284C7]"
                            aria-hidden="true"
                          />
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
