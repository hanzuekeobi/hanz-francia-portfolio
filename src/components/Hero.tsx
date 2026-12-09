"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useMode } from "@/context/ModeContext";
import { MODE_META, PROFILE } from "@/data/portfolio";

export function Hero() {
  const { mode, setMode } = useMode();
  const activeMeta = MODE_META[mode];

  const primaryCtaClass =
    mode === "engineering"
      ? "rounded-[4px] bg-[#0369A1] text-white hover:bg-[#075985]"
      : mode === "creative"
        ? "rounded-full bg-gradient-to-b from-[#0284C7] to-[#0369A1] text-white shadow-[0_8px_20px_rgba(2,132,199,0.28),inset_0_1px_0_rgba(255,255,255,0.45)] hover:brightness-105"
        : "rounded-full bg-[#0F172A] text-white hover:bg-[#0369A1]";

  const secondaryLinkClass =
    mode === "engineering"
      ? "rounded-[4px] border border-[#CBD8E6] bg-white text-[#0B1324] hover:border-[#0369A1] hover:text-[#0369A1]"
      : mode === "creative"
        ? "rounded-full border border-white/85 bg-white/75 text-[#0F172A] shadow-[0_4px_14px_rgba(2,132,199,0.08),inset_0_1px_0_rgba(255,255,255,0.92)] ring-1 ring-sky-400/25 hover:bg-white"
        : "rounded-full border border-[#D5E3F0] bg-white text-[#0F172A] hover:border-[#0284C7] hover:text-[#0284C7]";

  return (
    <section id="top" className="pt-12 pb-14 sm:pt-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          {/* Left Editorial Lead (8 cols) */}
          <div className="lg:col-span-8">
            <div className="mb-5 inline-flex items-center gap-2.5">
              <span
                className="creative-glint-dot h-2 w-2 rounded-full transition-colors duration-250"
                aria-hidden="true"
              />
              <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent-primary)] sm:text-[13px]">
                {PROFILE.eyebrow}
              </p>
            </div>

            <h1 className="font-editorial text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.75rem]">
              {PROFILE.name}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {PROFILE.subheadline}
            </p>

            {/* Mode-Reactive Focus Strip */}
            <div className="mt-7">
              <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Active Focus — {activeMeta.lensTitle}
              </p>
              <ul
                aria-label="Current discipline highlights"
                className="flex flex-wrap items-center gap-2"
              >
                {activeMeta.focusItems.map((item) => (
                  <li
                    key={item}
                    className={`tech-tag inline-flex items-center gap-1.5 border px-3 py-1 text-xs font-medium text-[var(--text-primary)] transition-all duration-250 ${
                      mode === "engineering"
                        ? "rounded-[3px] border-[#CBD8E6] bg-white font-mono"
                        : mode === "creative"
                          ? "rounded-full border-white/85 bg-white/80 ring-1 ring-sky-400/20"
                          : "rounded-full border-[#D5E3F0] bg-white"
                    }`}
                  >
                    {mode === "creative" && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-all duration-200 ${primaryCtaClass}`}
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.links.hnzVisuals}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition-all duration-200 ${secondaryLinkClass}`}
              >
                <span>HNZ Visuals (Facebook)</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition-all duration-200 ${secondaryLinkClass}`}
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition-all duration-200 ${secondaryLinkClass}`}
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Editorial Ledger Card (4 cols) */}
          <aside className="lg:col-span-4">
            <div className="editorial-card p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  Folio Index
                </span>
                <span className="mode-badge inline-flex items-center gap-1.5 px-2.5 py-0.5 font-mono text-[11px] font-medium">
                  <span
                    className="creative-glint-dot h-1.5 w-1.5 rounded-full"
                    aria-hidden="true"
                  />
                  {activeMeta.shortLabel}
                </span>
              </div>

              <dl className="mt-4 space-y-3.5 text-sm">
                <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    Base
                  </dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    {PROFILE.location}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    Academic
                  </dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    SLSU — BS CpE (&apos;27)
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    Tracks
                  </dt>
                  <dd className="flex flex-wrap justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => setMode("engineering")}
                      className="cursor-pointer font-mono text-xs font-medium text-[var(--accent-primary)] underline-offset-4 hover:underline"
                    >
                      01 Engineering
                    </button>
                    <span className="text-[var(--text-muted)]">/</span>
                    <button
                      type="button"
                      onClick={() => setMode("creative")}
                      className="cursor-pointer font-mono text-xs font-medium text-[var(--accent-primary)] underline-offset-4 hover:underline"
                    >
                      02 Visual Media
                    </button>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {/* Section Hairline Divider */}
        <div className="mt-12 border-t border-[var(--border-hairline)]" />
      </div>
    </section>
  );
}
