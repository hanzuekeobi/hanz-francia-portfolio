"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useMode } from "@/context/ModeContext";
import { MODE_META, PROFILE } from "@/data/portfolio";

export function StudioStatusDock() {
  const { mode } = useMode();
  const [timeText, setTimeText] = useState<string>("--:--");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-PH", {
          timeZone: "Asia/Manila",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setTimeText(formatted);
      } catch {
        setTimeText("UTC+8");
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleQuickCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const area = document.createElement("textarea");
      area.value = PROFILE.email;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <aside
      aria-label="Quezon studio live status"
      className="fixed right-4 bottom-4 z-40 hidden sm:flex items-center gap-3 rounded-full border border-[var(--border-hairline)] bg-[rgba(255,255,255,0.9)] px-3.5 py-2 text-xs text-[#0F172A] shadow-[0_8px_24px_rgba(15,23,42,0.09)] backdrop-blur-[16px]"
    >
      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#334155]">
        <span className="creative-glint-dot h-2 w-2 rounded-full" aria-hidden="true" />
        <span>QUEZON {timeText}</span>
      </span>

      <span className="h-3.5 w-px bg-[var(--border-hairline)]" aria-hidden="true" />

      <span className="font-mono text-[11px] font-medium text-[var(--accent-primary)]">
        {MODE_META[mode].shortLabel}
      </span>

      <span className="h-3.5 w-px bg-[var(--border-hairline)]" aria-hidden="true" />

      <button
        type="button"
        onClick={handleQuickCopy}
        className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-medium text-[#0F172A] transition-colors hover:text-[#0284C7]"
      >
        {copied ? (
          <>
            <Check className="h-3 w-3 text-[#059669]" aria-hidden="true" />
            <span className="text-[#059669]">Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" aria-hidden="true" />
            <span>Email</span>
          </>
        )}
      </button>
    </aside>
  );
}
