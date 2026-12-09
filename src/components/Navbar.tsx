"use client";

import { ArrowUpRight } from "lucide-react";
import { useMode, type PortfolioMode } from "@/context/ModeContext";
import { PROFILE } from "@/data/portfolio";

const MODE_OPTIONS: { value: PortfolioMode; label: string }[] = [
  { value: "all", label: "All" },
  { value: "engineering", label: "Engineering" },
  { value: "creative", label: "Visual Media" },
];

export function Navbar() {
  const { mode, setMode } = useMode();

  const switcherTrackClass =
    mode === "engineering"
      ? "rounded-[4px] border-[#CBD8E6] bg-[#EEF4F9]"
      : mode === "creative"
        ? "rounded-full border-sky-200/90 bg-sky-50/95 shadow-[inset_0_1px_2px_rgba(2,132,199,0.12)]"
        : "rounded-full border-[#D5E3F0] bg-[#ECF3FA]";

  const getOptionButtonClass = (isActive: boolean) => {
    const base =
      "relative inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer whitespace-nowrap";

    if (mode === "engineering") {
      return isActive
        ? `${base} rounded-[3px] bg-[#0369A1] text-white font-mono tracking-tight`
        : `${base} rounded-[3px] text-[#334155] hover:text-[#0B1324] font-mono tracking-tight`;
    }

    if (mode === "creative") {
      return isActive
        ? `${base} rounded-full bg-white text-[#0F172A] shadow-[0_2px_8px_rgba(2,132,199,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] ring-1 ring-sky-300/60`
        : `${base} rounded-full text-[#334155] hover:text-[#0F172A]`;
    }

    return isActive
      ? `${base} rounded-full bg-[#0F172A] text-white shadow-xs`
      : `${base} rounded-full text-[#475569] hover:text-[#0F172A]`;
  };

  return (
    <header className="editorial-nav sticky top-0 z-50 border-b border-[var(--border-hairline)] bg-[rgba(255,255,255,0.88)] backdrop-blur-[16px]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Left: Clean Wordmark */}
          <a
            href="#top"
            className="font-editorial inline-flex items-baseline gap-0.5 text-sm font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[15px]"
          >
            <span>HANZ</span>
            <span className="font-mono text-[var(--accent-primary)]">.</span>
            <span>FRANCIA</span>
          </a>

          {/* Center: 3-State Mode Switcher Pill (Desktop) */}
          <div
            role="radiogroup"
            aria-label="Portfolio discipline mode"
            className={`hidden md:inline-flex items-center border p-1 transition-all duration-250 ${switcherTrackClass}`}
          >
            {MODE_OPTIONS.map((option) => {
              const isActive = mode === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  onClick={() => setMode(option.value)}
                  className={getOptionButtonClass(isActive)}
                >
                  {isActive && mode === "creative" && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right: Anchor Links + Resume Button */}
          <nav
            aria-label="Primary sections"
            className="flex items-center gap-4 sm:gap-6"
          >
            <a
              href="#work"
              className="hidden text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] sm:inline-block"
            >
              Work
            </a>
            <a
              href="#credentials"
              className="hidden text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] sm:inline-block"
            >
              Credentials
            </a>
            <a
              href="#contact"
              className="hidden text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] sm:inline-block"
            >
              Contact
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 border px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-all duration-200 sm:text-sm ${
                mode === "engineering"
                  ? "rounded-[4px] border-[#CBD8E6] bg-white font-mono hover:border-[#0369A1] hover:text-[#0369A1]"
                  : mode === "creative"
                    ? "rounded-full border-white/90 bg-white/80 shadow-[0_2px_10px_rgba(2,132,199,0.10),inset_0_1px_0_rgba(255,255,255,0.95)] ring-1 ring-sky-300/40 hover:bg-white"
                    : "rounded-full border-[#D5E3F0] bg-white hover:border-[#0284C7] hover:text-[#0284C7]"
              }`}
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>

        {/* Mobile Mode Switcher Row */}
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] py-2.5 md:hidden">
          <div
            role="radiogroup"
            aria-label="Portfolio discipline mode"
            className={`inline-flex w-full items-center justify-between border p-1 transition-all duration-250 ${switcherTrackClass}`}
          >
            {MODE_OPTIONS.map((option) => {
              const isActive = mode === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  onClick={() => setMode(option.value)}
                  className={`flex-1 justify-center ${getOptionButtonClass(isActive)}`}
                >
                  {isActive && mode === "creative" && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
