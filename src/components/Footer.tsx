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
      // Fallback for restricted clipboard contexts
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
    <footer id="contact" className="border-t border-[var(--border-hairline)] pt-16 pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="editorial-card p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-primary)]">
                Direct Contact
              </p>
              <h2 className="font-editorial mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Open for software, engineering, and visual media collaborations.
              </h2>
              <p className="mt-2.5 text-sm text-[var(--text-muted)]">
                Based in {PROFILE.location}. Click below to copy my direct university email address.
              </p>

              {/* One-Click Copy-to-Clipboard Email */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex cursor-pointer items-center gap-2.5 border px-4 py-2.5 font-mono text-sm font-medium text-[var(--text-primary)] transition-all duration-200 ${
                    mode === "engineering"
                      ? "rounded-[4px] border-[#CBD8E6] bg-[#F9FBFD] hover:border-[#0369A1] hover:text-[#0369A1]"
                      : mode === "creative"
                        ? "rounded-full border-white/90 bg-white/85 shadow-[0_4px_14px_rgba(2,132,199,0.10),inset_0_1px_0_rgba(255,255,255,0.95)] ring-1 ring-sky-400/25 hover:bg-white"
                        : "rounded-full border-[#D5E3F0] bg-[#F4F8FC] hover:border-[#0284C7] hover:text-[#0284C7]"
                  }`}
                >
                  <span>{PROFILE.email}</span>
                  {copied ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </span>
                  )}
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-xs font-medium text-[var(--accent-primary)] underline-offset-4 hover:underline"
                >
                  Open in mail app ↗
                </a>

                <span className="sr-only" aria-live="polite">
                  {copied ? `Copied ${PROFILE.email} to clipboard` : ""}
                </span>
              </div>
            </div>

            {/* Direct External Links */}
            <div className="lg:col-span-5 lg:text-right">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Profiles &amp; Channels
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 lg:justify-end">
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
                {PROFILE.location}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="mt-8 flex flex-col items-start justify-between gap-2 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p className="font-mono">
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <p className="font-mono">
            Computer Engineering Senior • Visual Storyteller
          </p>
        </div>
      </div>
    </footer>
  );
}
