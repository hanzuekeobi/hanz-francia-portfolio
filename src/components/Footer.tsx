"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useMode } from "@/context/ModeContext";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  const { mode } = useMode();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = PROFILE.email;
      textArea.setAttribute("readonly", "");
      textArea.style.position = "absolute";
      textArea.style.left = "-9999px";
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-[var(--border-hairline)] bg-white/75 pt-20 pb-20 backdrop-blur-xs sm:pt-24 sm:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          {/* Oversized Editorial Closing Headline */}
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-primary)]">
              Direct Contact • {PROFILE.location}
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              Let&apos;s build something{" "}
              <span className="font-serif-editorial font-normal italic text-[var(--accent-primary)]">
                worth framing.
              </span>
            </h2>

            {/* Oversized Tactile Copy-to-Clipboard Email Pill */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex cursor-pointer items-center gap-3 border px-5 py-3.5 font-mono text-sm font-medium text-[var(--text-primary)] transition-all duration-200 sm:text-base ${
                  mode === "engineering"
                    ? "rounded-[4px] border-[#0369A1] bg-[#F9FBFD] hover:bg-[#0369A1] hover:text-white"
                    : "rounded-full border-[#0F172A] bg-[#0F172A] text-white shadow-[0_10px_28px_rgba(15,23,42,0.14)] hover:border-[#0369A1] hover:bg-[#0369A1]"
                }`}
              >
                <span>{PROFILE.email}</span>
                {copied ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981] px-2.5 py-0.5 text-xs font-semibold text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs opacity-80">
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </span>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono text-xs font-medium text-[var(--accent-primary)] underline-offset-4 hover:underline"
              >
                Open mail client ↗
              </a>

              <span className="sr-only" aria-live="polite">
                {copied ? `Copied ${PROFILE.email} to clipboard` : ""}
              </span>
            </div>
          </div>

          {/* Direct Channels Column */}
          <div className="lg:col-span-4 lg:text-right">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Direct Links
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 lg:justify-end">
              <li>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.links.hnzVisuals}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                >
                  <span>HNZ Visuals</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
            <p className="mt-4 font-mono text-xs text-[var(--text-muted)]">
              {PROFILE.location} • {PROFILE.coordinates}
            </p>
          </div>
        </div>

        {/* Colophon Hairline */}
        <div className="mt-14 flex flex-col items-start justify-between gap-2 border-t border-[var(--border-hairline)] pt-6 font-mono text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PROFILE.name}.</p>
          <p>Computer Engineering Senior • Visual Storyteller</p>
        </div>
      </div>
    </footer>
  );
}
