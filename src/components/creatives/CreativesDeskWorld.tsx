"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Film,
  Maximize2,
  X,
} from "lucide-react";
import {
  LAYOUT_SPREADS,
  PHOTO_GALLERY,
  PROFILE,
  SKETCHBOOK_PAGES,
  VIDEO_SHOWCASES,
} from "@/data/portfolio";
import { PhotoLightbox, type LightboxMediaItem } from "@/components/PhotoLightbox";
import { VideoPreviewCard } from "@/components/VideoPreviewCard";

type StudioAppId = "photos" | "reels" | "spreads" | "about";

const PHOTO_LIGHTBOX_ITEMS: LightboxMediaItem[] = PHOTO_GALLERY.map((photo) => ({
  id: photo.id,
  index: photo.index,
  title: photo.title,
  category: photo.category,
  date: photo.date,
  src: photo.src,
  alt: photo.alt,
  caption: photo.caption,
  storyContext: photo.storyContext,
  shootNotes: photo.shootNotes,
}));

const LAYOUT_LIGHTBOX_ITEMS: LightboxMediaItem[] = LAYOUT_SPREADS.map((spread) => ({
  id: spread.id,
  index: spread.index,
  title: spread.title,
  category: `${spread.publication} · ${spread.role}`,
  date: spread.date,
  src: spread.src,
  alt: spread.alt,
  caption: spread.caption,
  storyContext: spread.storyContext,
  shootNotes: spread.shootNotes,
}));

function useNativeDialog(open: boolean) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  return ref;
}

const DESKTOP_APPS: {
  id: StudioAppId;
  label: string;
  windowTitle: string;
  icon: typeof Camera;
}[] = [
  { id: "photos", label: "Photos", windowTitle: "Photos — HNZ Visuals", icon: Camera },
  { id: "reels", label: "Reels", windowTitle: "Reels — Video Editing", icon: Film },
  { id: "spreads", label: "Spreads", windowTitle: "Spreads — The Spark SLSU", icon: BookOpen },
  { id: "about", label: "About.txt", windowTitle: "About.txt — Studio Note", icon: FileText },
];

export function CreativesDeskWorld() {
  const [activeApp, setActiveApp] = useState<StudioAppId | null>("photos");
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [lightboxState, setLightboxState] = useState<{
    group: "photos" | "layouts";
    index: number;
  } | null>(null);

  const [stickyOpen, setStickyOpen] = useState(false);
  const [sketchbookOpen, setSketchbookOpen] = useState(false);
  const [sketchPageIndex, setSketchPageIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [clockText, setClockText] = useState("PST");

  const stickyRef = useNativeDialog(stickyOpen);
  const sketchbookRef = useNativeDialog(sketchbookOpen);
  const stickyTitleId = useId();
  const sketchbookTitleId = useId();

  useEffect(() => {
    const updateClock = () => {
      try {
        const t = new Intl.DateTimeFormat("en-PH", {
          timeZone: "Asia/Manila",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setClockText(t);
      } catch {
        setClockText("UTC+8");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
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

  const currentSpread = LAYOUT_SPREADS[spreadIndex];
  const currentSketchPage = SKETCHBOOK_PAGES[sketchPageIndex];
  const activeMeta = DESKTOP_APPS.find((app) => app.id === activeApp) ?? null;

  const activeLightboxItems =
    lightboxState?.group === "layouts" ? LAYOUT_LIGHTBOX_ITEMS : PHOTO_LIGHTBOX_ITEMS;

  return (
    <div className="font-creative relative flex min-h-dvh flex-col justify-between overflow-x-clip bg-gradient-to-b from-[#E5F3FD] via-[#F2F9FF] to-[#EAF1F8] text-[#0F172A] md:h-dvh md:overflow-hidden">
      {/* Calm Sunlit Studio Window Light Accent */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 42% at 22% 8%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0) 72%), radial-gradient(48% 36% at 84% 12%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0) 70%)",
        }}
        aria-hidden="true"
      />

      {/* Unobtrusive Top Utility Bar */}
      <header className="relative z-20 flex items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="font-script inline-flex items-center gap-1.5 text-xs text-[#475569] transition-colors hover:text-[#0F172A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Portal</span>
        </Link>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE.links.hnzVisuals}
            target="_blank"
            rel="noopener noreferrer"
            className="font-script hidden items-center gap-1 text-xs text-[#0369A1] hover:underline sm:inline-flex"
          >
            <span>HNZ Visuals</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <Link
            href="/engineering"
            className="font-script inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/85 px-3.5 py-1.5 text-xs text-[#0F172A] shadow-xs backdrop-blur-md transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
          >
            <span>Engineering</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Center Stage: Studio Monitor + Generous Calm Wall Space */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 pb-4 sm:px-8 md:pb-0">
        {/* Desk Prop 1 (Top-Left Wall): Handwritten Yellow Sticky Note */}
        <button
          type="button"
          onClick={() => setStickyOpen(true)}
          aria-label="Open sticky note with contact info"
          className="font-hand hidden xl:flex absolute top-6 left-6 z-20 w-36 -rotate-3 cursor-pointer flex-col justify-between rounded-[3px] border border-amber-300/70 bg-[#FEF3B3] p-3.5 text-left text-[#3F3212] shadow-[0_10px_22px_rgba(15,23,42,0.1)] transition-transform duration-200 hover:-translate-y-1 hover:rotate-0"
        >
          <span className="text-lg leading-tight font-semibold">Shoot or edit?</span>
          <span className="mt-2 text-sm text-[#6B541B]">let&apos;s talk →</span>
        </button>

        {/* Centered Daylight Studio Monitor (HNZ STUDIO OS) */}
        <div className="w-full max-w-[920px]">
          {/* Aluminum Bezel */}
          <div className="rounded-[22px] border border-white/90 bg-gradient-to-b from-[#FFFFFF] via-[#F3F7FB] to-[#E3ECF4] p-2.5 shadow-[0_28px_70px_rgba(2,132,199,0.16),0_4px_14px_rgba(15,23,42,0.06)] sm:p-3.5">
            {/* Inner Daylight Sky Screen */}
            <div className="studio-sky-wallpaper relative flex min-h-[480px] flex-col justify-between overflow-hidden rounded-[14px] border border-sky-200/80 md:h-[min(60dvh,510px)] md:min-h-[450px]">
              {/* Desktop Workspace Area */}
              <div className="relative flex flex-1 flex-col gap-4 overflow-hidden p-4 sm:p-5 md:flex-row">
                {/* 4 Spacious Desktop Icons (Left Rail on Desktop, Row on Mobile) */}
                <nav
                  aria-label="HNZ Studio OS apps"
                  className="flex shrink-0 flex-row justify-between gap-2 md:w-[92px] md:flex-col md:justify-start md:gap-3"
                >
                  {DESKTOP_APPS.map((app) => {
                    const Icon = app.icon;
                    const isSelected = activeApp === app.id;
                    return (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => setActiveApp(app.id)}
                        className={`group flex flex-1 cursor-pointer flex-col items-center gap-1.5 rounded-[12px] p-2 text-center transition-all md:flex-none ${
                          isSelected
                            ? "bg-white/75 shadow-[0_4px_14px_rgba(2,132,199,0.14)] ring-1 ring-white"
                            : "hover:bg-white/50"
                        }`}
                      >
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-[12px] border transition-transform group-hover:scale-105 ${
                            isSelected
                              ? "border-sky-300 bg-gradient-to-b from-[#38BDF8] to-[#0284C7] text-white shadow-sm"
                              : "border-white/95 bg-white/85 text-[#0369A1] shadow-xs"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-script text-[11px] font-bold text-[#0F172A]">
                          {app.label}
                        </span>
                      </button>
                    );
                  })}
                </nav>

                {/* Active Frosted Aero OS Window */}
                <div className="flex min-h-0 min-w-0 flex-1 items-center justify-center">
                  {activeApp && activeMeta ? (
                    <section
                      aria-label={activeMeta.windowTitle}
                      className="aero-glass flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[14px]"
                    >
                      {/* Clean Window Titlebar (Safe Inner Margin) */}
                      <div className="flex shrink-0 items-center justify-between border-b border-sky-200/70 bg-white/75 px-4 py-2.5">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2 w-2 rounded-full bg-[#10B981]"
                            aria-hidden="true"
                          />
                          <span className="font-script text-xs font-bold text-[#0F172A]">
                            {activeMeta.windowTitle}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          {activeApp === "photos" && (
                            <a
                              href={PROFILE.links.hnzVisuals}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-script hidden items-center gap-1 text-[11px] text-[#0369A1] hover:underline sm:inline-flex"
                            >
                              <span>Facebook Archive</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => setActiveApp(null)}
                            aria-label="Close window"
                            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-sky-200 bg-white text-[#475569] transition-colors hover:border-[#0284C7] hover:text-[#0F172A]"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {/* Window Content Body */}
                      <div className="clean-shelf flex-1 overflow-y-auto p-4 sm:p-5">
                        {/* PHOTOS APP — Zero-Paragraph Contact Sheet */}
                        {activeApp === "photos" && (
                          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
                            {PHOTO_GALLERY.map((photo, index) => (
                              <button
                                key={photo.id}
                                type="button"
                                onClick={() =>
                                  setLightboxState({ group: "photos", index })
                                }
                                aria-label={`Inspect ${photo.title}`}
                                className="group cursor-pointer text-left"
                              >
                                <div className="relative overflow-hidden rounded-[8px] border border-sky-200/70 bg-white">
                                  <img
                                    src={photo.src}
                                    alt={photo.alt}
                                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                                  />
                                </div>
                                <p className="font-script mt-1.5 truncate text-[11px] text-[#334155] group-hover:text-[#0284C7]">
                                  {photo.filename}
                                </p>
                              </button>
                            ))}
                          </div>
                        )}

                        {/* REELS APP — jsxcreatives-Inspired Horizontal 16:9 Shelf */}
                        {activeApp === "reels" && (
                          <div className="flex h-full flex-col justify-center">
                            <div className="clean-shelf flex gap-4 overflow-x-auto pb-2">
                              {VIDEO_SHOWCASES.map((video) => (
                                <VideoPreviewCard
                                  key={video.id}
                                  item={video}
                                  className="w-[260px] sm:w-[300px]"
                                />
                              ))}
                            </div>
                            <p className="font-script mt-3 text-[11px] text-[#64748B]">
                              Hover to preview · Click any reel to open player
                            </p>
                          </div>
                        )}

                        {/* SPREADS APP — Clean 2-Page Spread Viewer */}
                        {activeApp === "spreads" && (
                          <div className="flex h-full flex-col justify-between gap-4">
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxState({ group: "layouts", index: spreadIndex })
                              }
                              aria-label={`Zoom ${currentSpread.title}`}
                              className="group relative block overflow-hidden rounded-[8px] border border-sky-200/80 bg-white shadow-xs cursor-pointer"
                            >
                              <img
                                src={currentSpread.src}
                                alt={currentSpread.alt}
                                className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                              />
                              <div
                                className="pointer-events-none absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-slate-900/10 to-transparent"
                                aria-hidden="true"
                              />
                              <span className="font-script absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] text-[#0F172A] shadow-xs">
                                <Maximize2 className="h-3 w-3 text-[#0284C7]" aria-hidden="true" />
                                <span>Zoom</span>
                              </span>
                            </button>

                            <div className="flex items-center justify-between gap-3">
                              <div>
                                <p className="font-creative text-sm font-bold text-[#0F172A]">
                                  {currentSpread.title}
                                </p>
                                <p className="font-script text-[11px] text-[#64748B]">
                                  {currentSpread.publication} · {currentSpread.pages}
                                </p>
                              </div>

                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSpreadIndex(
                                      (prev) =>
                                        (prev - 1 + LAYOUT_SPREADS.length) %
                                        LAYOUT_SPREADS.length
                                    )
                                  }
                                  aria-label="Previous spread"
                                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-sky-200 bg-white text-[#0F172A] hover:border-[#0284C7] hover:text-[#0284C7]"
                                >
                                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSpreadIndex(
                                      (prev) => (prev + 1) % LAYOUT_SPREADS.length
                                    )
                                  }
                                  aria-label="Next spread"
                                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-sky-200 bg-white text-[#0F172A] hover:border-[#0284C7] hover:text-[#0284C7]"
                                >
                                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* ABOUT.TXT — Concise 3-Line Notepad */}
                        {activeApp === "about" && (
                          <div className="flex h-full flex-col justify-between rounded-[8px] border border-sky-100 bg-white/95 p-5">
                            <div>
                              <p className="font-creative text-lg font-bold text-[#0F172A]">
                                {PROFILE.name}
                              </p>
                              <ul className="font-script mt-4 space-y-2.5 text-xs leading-relaxed text-[#334155]">
                                {PROFILE.creativeBioLines.map((line) => (
                                  <li key={line}>— {line}</li>
                                ))}
                              </ul>
                            </div>

                            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-sky-100 pt-4 font-script text-xs">
                              <a
                                href={PROFILE.links.hnzVisuals}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-bold text-[#0369A1] hover:underline"
                              >
                                <span>HNZ Visuals (Facebook)</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                              <button
                                type="button"
                                onClick={handleCopyEmail}
                                className="inline-flex cursor-pointer items-center gap-1 text-[#475569] hover:text-[#0F172A]"
                              >
                                {copied ? (
                                  <>
                                    <Check className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                                    <span className="text-[#059669]">Copied email</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>{PROFILE.email}</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </section>
                  ) : (
                    /* Clean Open Daylight Desktop when all windows are closed */
                    <div className="rounded-full border border-white/85 bg-white/65 px-5 py-2.5 text-center backdrop-blur-md">
                      <p className="font-script text-xs text-[#334155]">
                        Select an icon or desk prop to open
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Frosted Aero Bottom Taskbar */}
              <div className="flex h-10 shrink-0 items-center justify-between border-t border-white/85 bg-white/75 px-3.5 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0284C7] px-2.5 py-0.5 font-creative text-[11px] font-bold text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" aria-hidden="true" />
                    HNZ OS
                  </span>
                  {activeMeta && (
                    <span className="font-script hidden text-[11px] text-[#475569] sm:inline">
                      {activeMeta.label}
                    </span>
                  )}
                </div>

                <span className="font-script text-[11px] text-[#475569]">
                  Quezon · {clockText}
                </span>
              </div>
            </div>

            {/* Subtle Monitor Chin Nameplate */}
            <div className="mt-2 flex items-center justify-center">
              <span className="font-script text-[10px] tracking-[0.22em] text-[#64748B]">
                HNZ · STUDIO
              </span>
            </div>
          </div>

          {/* Minimal Aluminum Monitor Neck (Desktop) */}
          <div className="mx-auto hidden h-5 w-28 bg-gradient-to-b from-[#CBD8E6] to-[#E2EAF2] md:block" aria-hidden="true" />
          <div className="mx-auto hidden h-2 w-44 rounded-t-full bg-[#D7E2EE] md:block" aria-hidden="true" />
        </div>
      </main>

      {/* Light Birch Studio Desk Surface + 3 Spaced Physical Props */}
      <section
        aria-label="Physical studio desk props"
        className="relative z-20 border-t border-[#DFD2C0] bg-gradient-to-b from-[#F4E9DA] to-[#E9DAC5] px-5 py-4 sm:px-8"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
          {/* Prop 1: Minimal 35mm Camera */}
          <button
            type="button"
            onClick={() => setActiveApp("photos")}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-[12px] border border-[#D4C3AC] bg-[#FBF7F1] px-4 py-2.5 text-left shadow-xs transition-transform hover:-translate-y-0.5"
          >
            <span className="flex h-9 w-11 items-center justify-center rounded-[7px] bg-[#1E293B] text-white shadow-inner">
              <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-sky-300/80 bg-[#0F172A]">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
              </span>
            </span>
            <span>
              <span className="block font-creative text-xs font-bold text-[#0F172A] group-hover:text-[#0284C7]">
                HNZ-35 Camera
              </span>
              <span className="font-script block text-[10px] text-[#64748B]">
                Open Photos
              </span>
            </span>
          </button>

          {/* Prop 2 (Mobile/Tablet Sticky Note Shortcut — hidden on xl where monitor sticky note is pinned) */}
          <button
            type="button"
            onClick={() => setStickyOpen(true)}
            className="font-hand inline-flex cursor-pointer items-center gap-2 rounded-[4px] border border-amber-300/80 bg-[#FEF3B3] px-4 py-2 text-base font-semibold text-[#3F3212] shadow-xs transition-transform hover:-translate-y-0.5 xl:hidden"
          >
            <span>Sticky note · Contact →</span>
          </button>

          {/* Prop 3: Spiral Sketchbook */}
          <button
            type="button"
            onClick={() => {
              setSketchPageIndex(0);
              setSketchbookOpen(true);
            }}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-[10px] border border-[#C7D7E8] bg-white px-4 py-2.5 text-left shadow-xs transition-transform hover:-translate-y-0.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-[6px] border border-sky-200 bg-[#E6F4FF] text-[#0369A1]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-creative text-xs font-bold text-[#0F172A] group-hover:text-[#0284C7]">
                Field Sketchbook
              </span>
              <span className="font-script block text-[10px] text-[#64748B]">
                Craft &amp; tools
              </span>
            </span>
          </button>
        </div>
      </section>

      {/* Physical Prop Modal 1: Handwritten Yellow Sticky Note */}
      <dialog
        ref={stickyRef}
        aria-labelledby={stickyTitleId}
        onClose={() => {
          if (stickyRef.current) stickyRef.current.returnValue = "";
          setStickyOpen(false);
        }}
        {...({ closedby: "any" } as Record<string, string>)}
        className="portfolio-dialog max-w-[380px] border-amber-300/80 bg-[#FEF3B3]"
      >
        <div className="bg-[#FEF3B3] p-6 text-[#3F3212]">
          <div className="flex items-start justify-between gap-4">
            <h1 id={stickyTitleId} className="font-hand text-3xl font-semibold leading-none">
              Let&apos;s collaborate!
            </h1>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close sticky note"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#6B541B] hover:bg-amber-200/70"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          <p className="font-hand mt-3 text-xl leading-snug text-[#5A4616]">
            Photo coverage, video edits, or publication spreads—drop a quick message.
          </p>

          <div className="mt-5 space-y-2.5 border-t border-amber-400/40 pt-4 font-script text-xs">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex w-full cursor-pointer items-center justify-between rounded-[6px] bg-white/75 px-3 py-2 text-[#0F172A] hover:bg-white"
            >
              <span>{PROFILE.email}</span>
              <span className="font-bold text-[#0369A1]">
                {copied ? "Copied ✓" : "Copy"}
              </span>
            </button>

            <a
              href={PROFILE.links.hnzVisuals}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-[6px] bg-white/75 px-3 py-2 text-[#0F172A] hover:bg-white"
            >
              <span>HNZ Visuals (Facebook)</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#0369A1]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </dialog>

      {/* Physical Prop Modal 2: Spiral Lined Field Sketchbook */}
      <dialog
        ref={sketchbookRef}
        aria-labelledby={sketchbookTitleId}
        onClose={() => {
          if (sketchbookRef.current) sketchbookRef.current.returnValue = "";
          setSketchbookOpen(false);
        }}
        {...({ closedby: "any" } as Record<string, string>)}
        className="portfolio-dialog max-w-[540px]"
      >
        <div className="ruled-paper relative min-h-[380px] p-7 pl-12 sm:p-9 sm:pl-16">
          {/* Red Notebook Margin Rule */}
          <div
            className="pointer-events-none absolute inset-y-0 left-8 w-px bg-rose-300/70 sm:left-11"
            aria-hidden="true"
          />

          <div className="flex items-start justify-between gap-4">
            <div>
              <h1
                id={sketchbookTitleId}
                className="font-hand text-4xl font-semibold leading-none text-[#0F172A]"
              >
                {currentSketchPage.heading}
              </h1>
              <p className="font-hand mt-1 text-xl text-[#0369A1]">
                ~ {currentSketchPage.subtitle} ~
              </p>
            </div>

            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close sketchbook"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-sky-200 bg-white text-[#475569] hover:border-[#0284C7] hover:text-[#0F172A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          <ul className="font-hand mt-7 space-y-4 text-2xl leading-snug text-[#1E293B]">
            {currentSketchPage.bullets.map((line) => (
              <li key={line}>• {line}</li>
            ))}
          </ul>

          <div className="mt-10 flex items-center justify-between border-t border-sky-200/70 pt-4">
            <button
              type="button"
              onClick={() =>
                setSketchPageIndex(
                  (prev) => (prev - 1 + SKETCHBOOK_PAGES.length) % SKETCHBOOK_PAGES.length
                )
              }
              className="font-script cursor-pointer text-xs text-[#475569] hover:text-[#0369A1]"
            >
              ← prev
            </button>

            <div className="flex items-center gap-2">
              {SKETCHBOOK_PAGES.map((page, idx) => (
                <button
                  key={page.id}
                  type="button"
                  aria-label={`Page ${idx + 1}: ${page.heading}`}
                  onClick={() => setSketchPageIndex(idx)}
                  className={`h-2 w-2 cursor-pointer rounded-full transition-colors ${
                    idx === sketchPageIndex ? "bg-[#0284C7]" : "bg-sky-200"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setSketchPageIndex((prev) => (prev + 1) % SKETCHBOOK_PAGES.length)
              }
              className="font-script cursor-pointer text-xs text-[#475569] hover:text-[#0369A1]"
            >
              next →
            </button>
          </div>
        </div>
      </dialog>

      {/* Shared Photo & Spread Full-Screen Lightbox */}
      <PhotoLightbox
        items={activeLightboxItems}
        activeIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onNavigate={(nextIndex) =>
          setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />
    </div>
  );
}
