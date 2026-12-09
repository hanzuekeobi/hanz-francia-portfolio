"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useMode } from "@/context/ModeContext";
import {
  HERO_TYPEWRITER_LINES,
  MODE_META,
  PROFILE,
  TICKER_ITEMS,
} from "@/data/portfolio";
import { ArchivalFolder } from "@/components/ArchivalFolder";
import { DraggableLanyard } from "@/components/DraggableLanyard";

export function Hero() {
  const { mode } = useMode();
  const activeMeta = MODE_META[mode];
  const lines = HERO_TYPEWRITER_LINES[mode];

  const [lineIndex, setLineIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [pointerXY, setPointerXY] = useState({ x: 142, y: 121 });

  // Reset typewriter smoothly whenever active mode changes
  useEffect(() => {
    setLineIndex(0);
    setTypedLength(0);
    setIsDeleting(false);
  }, [mode]);

  useEffect(() => {
    const currentLine = lines[lineIndex % lines.length] ?? lines[0];
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setTypedLength(currentLine.length);
      return;
    }

    let timeoutMs = isDeleting ? 24 : 42;
    if (!isDeleting && typedLength === currentLine.length) {
      timeoutMs = 2200;
    } else if (isDeleting && typedLength === 0) {
      timeoutMs = 260;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedLength < currentLine.length) {
        setTypedLength((prev) => prev + 1);
      } else if (!isDeleting && typedLength === currentLine.length) {
        setIsDeleting(true);
      } else if (isDeleting && typedLength > 0) {
        setTypedLength((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setLineIndex((prev) => (prev + 1) % lines.length);
      }
    }, timeoutMs);

    return () => window.clearTimeout(timer);
  }, [lines, lineIndex, typedLength, isDeleting]);

  const displayedLine = (lines[lineIndex % lines.length] ?? lines[0]).slice(0, typedLength);

  const primaryCtaClass =
    mode === "engineering"
      ? "rounded-[4px] bg-[#0369A1] text-white hover:bg-[#075985]"
      : mode === "creative"
        ? "rounded-full bg-gradient-to-b from-[#0284C7] to-[#0369A1] text-white shadow-[0_8px_22px_rgba(2,132,199,0.28),inset_0_1px_0_rgba(255,255,255,0.45)] hover:brightness-105"
        : "rounded-full bg-[#0F172A] text-white hover:bg-[#0369A1]";

  const secondaryLinkClass =
    mode === "engineering"
      ? "rounded-[4px] border border-[#C3D4E5] bg-white text-[#0B1324] hover:border-[#0369A1] hover:text-[#0369A1]"
      : mode === "creative"
        ? "rounded-full border border-white/90 bg-white/80 text-[#0F172A] shadow-[0_4px_14px_rgba(2,132,199,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] ring-1 ring-sky-400/25 hover:bg-white"
        : "rounded-full border border-[#D4E2EF] bg-white text-[#0F172A] hover:border-[#0284C7] hover:text-[#0284C7]";

  return (
    <section
      id="top"
      onMouseMove={(e) => {
        if (mode === "engineering") {
          setPointerXY({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
        }
      }}
      className="relative overflow-x-clip"
    >
      {/* Background Giant Editorial Watermark Marquee */}
      <div
        className="pointer-events-none absolute inset-x-0 top-10 overflow-hidden select-none opacity-[0.06]"
        aria-hidden="true"
      >
        <div className="animate-marquee-slow items-baseline gap-12 whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-baseline gap-12 pr-12">
              <span className="font-editorial text-[9rem] font-bold tracking-[-0.04em] text-[#0369A1] sm:text-[12rem]">
                HANZ KIRBY
              </span>
              <span className="font-serif-editorial text-[9.5rem] italic text-[#0F172A] sm:text-[12.5rem]">
                Visual Storyteller
              </span>
              <span className="font-editorial text-[9rem] font-bold tracking-[-0.04em] text-[#0369A1] sm:text-[12rem]">
                COMPUTER ENGINEER
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Band 1: Full-Bleed Daylight Hero Stage + Physics Draggable Lanyard */}
      <div className="relative mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12 sm:pb-20 lg:px-8">
        {/* Subtle Live Telemetry Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-2 text-[var(--accent-primary)]">
            <span className="creative-glint-dot h-2 w-2 rounded-full" aria-hidden="true" />
            {PROFILE.eyebrow}
          </span>
          <span>
            {mode === "engineering"
              ? `CURSOR XY [${String(pointerXY.x).padStart(4, "0")}, ${String(pointerXY.y).padStart(4, "0")}] • SLSU BS CpE '27`
              : mode === "creative"
                ? "OPTICAL HUD • 35MM • ƒ/2.8 • 1/500S • DAYLIGHT"
                : `${PROFILE.location} • ${PROFILE.coordinates}`}
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Typographic Statement (7 cols) */}
          <div className="lg:col-span-7">
            <h1 className="font-editorial text-5xl font-bold leading-[0.98] tracking-[-0.035em] text-[var(--text-primary)] sm:text-6xl lg:text-[4.65rem]">
              <span className="block">{PROFILE.firstName}</span>
              <span className="font-serif-editorial block whitespace-nowrap font-normal italic text-[var(--accent-primary)]">
                R. {PROFILE.lastName}
              </span>
            </h1>

            {/* Typewriter Discipline Statement */}
            <p
              className="mt-5 min-h-[2.25rem] font-serif-editorial text-2xl italic leading-snug text-[var(--text-primary)] sm:text-[1.75rem]"
              aria-live="polite"
            >
              <span>{displayedLine}</span>
              <span
                className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-0.5 bg-[var(--accent-primary)] align-baseline"
                aria-hidden="true"
              />
            </p>

            {/* Mode-Reactive Focus Strip */}
            <div className="mt-7">
              <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Active Lens — {activeMeta.lensTitle}
              </p>
              <ul
                aria-label="Current discipline highlights"
                className="flex flex-wrap items-center gap-2"
              >
                {activeMeta.focusItems.map((item) => (
                  <li
                    key={item}
                    className={`inline-flex items-center gap-1.5 border px-3 py-1 text-xs font-medium text-[var(--text-primary)] transition-all duration-250 ${
                      mode === "engineering"
                        ? "rounded-[3px] border-[#C3D4E5] bg-white font-mono"
                        : mode === "creative"
                          ? "rounded-full border-white/90 bg-white/85 ring-1 ring-sky-400/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]"
                          : "rounded-full border-[#D4E2EF] bg-white"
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
                <span>HNZ Visuals</span>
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

          {/* Right Signature Toy: Physics-Draggable Flippable Lanyard (5 cols) */}
          <div className="lg:col-span-5">
            <DraggableLanyard />
          </div>
        </div>
      </div>

      {/* Full-Bleed Kinetic Cobalt Ticker Ribbon */}
      <div
        className="pause-on-hover w-full overflow-hidden border-y border-[#0369A1]/25 bg-[#0369A1] py-3 text-white"
        aria-label="Discipline highlights ticker"
      >
        <div className="animate-ticker items-center gap-8 whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 font-mono text-xs font-medium tracking-[0.14em] text-sky-50"
            >
              <span>{item}</span>
              <span className="text-sky-300" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Band 2: Editorial Manifesto + Interactive Tactile Archival Folder */}
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-primary)]">
              00 / Practice
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-bold leading-[1.12] text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              Half circuit bench,{" "}
              <span className="font-serif-editorial font-normal italic text-[var(--accent-primary)]">
                half 35mm contact sheet.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {PROFILE.subheadline}
            </p>

            {/* Grounded Stat Hairline Strip (No Boxed Cards) */}
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[var(--border-hairline)] pt-6">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  Degree
                </dt>
                <dd className="font-editorial mt-1 text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  BS CpE &apos;27
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  OJT Honor
                </dt>
                <dd className="font-editorial mt-1 text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  Best Intern
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  Publication
                </dt>
                <dd className="font-editorial mt-1 text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  The Spark
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <ArchivalFolder />
          </div>
        </div>
      </div>
    </section>
  );
}
