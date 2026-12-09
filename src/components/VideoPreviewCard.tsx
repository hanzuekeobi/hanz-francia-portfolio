"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Film, Play, X } from "lucide-react";
import type { VideoShowcaseItem } from "@/data/portfolio";

interface VideoPreviewCardProps {
  item: VideoShowcaseItem;
  className?: string;
}

export function VideoPreviewCard({ item, className = "" }: VideoPreviewCardProps) {
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [isHovering, setIsHovering] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const titleId = useId();

  const handleStartPreview = () => {
    setIsHovering(true);
    const video = previewVideoRef.current;
    if (video && item.videoSrc) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Ignore browser autoplay restrictions silently
        });
      }
    }
  };

  const handleStopPreview = () => {
    setIsHovering(false);
    const video = previewVideoRef.current;
    if (video && item.videoSrc) {
      video.pause();
      video.currentTime = 0;
    }
  };

  // Sync modal open state with native <dialog> showModal()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isModalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isModalOpen && dialog.open) {
      dialog.close();
    }
  }, [isModalOpen]);

  // Safari fallback for closedby="any" light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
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
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const handleDialogClose = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
    if (dialogRef.current) {
      dialogRef.current.returnValue = "";
    }
    setIsModalOpen(false);
  };

  return (
    <>
      <article
        className={`editorial-card editorial-card-interactive group flex flex-col overflow-hidden ${className}`}
      >
        {/* Interactive Poster / Silent Hover Video Preview */}
        <button
          type="button"
          onMouseEnter={handleStartPreview}
          onMouseLeave={handleStopPreview}
          onFocus={handleStartPreview}
          onBlur={handleStopPreview}
          onClick={() => setIsModalOpen(true)}
          aria-label={`Open video showcase: ${item.title}`}
          className="relative aspect-video w-full cursor-pointer overflow-hidden border-b border-[var(--border-hairline)] bg-[#E8F2FA] text-left"
        >
          <img
            src={item.posterSrc}
            alt={item.posterAlt}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />

          {item.videoSrc && (
            <video
              ref={previewVideoRef}
              src={item.videoSrc}
              poster={item.posterSrc}
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-250 ${
                isHovering ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          {/* Top Bar: Index + Duration */}
          <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
            <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#0F172A] shadow-xs ring-1 ring-slate-900/10">
              {item.index} • {item.category}
            </span>
            <span className="rounded-full bg-[#0F172A]/85 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
              {item.duration}
            </span>
          </div>

          {/* Center Play Cue */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0F172A]/0 transition-colors duration-250 group-hover:bg-[#0F172A]/12">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/92 px-3.5 py-2 text-xs font-semibold text-[#0F172A] shadow-md transition-transform duration-200 group-hover:scale-105">
              <Play className="h-3.5 w-3.5 fill-[#0284C7] text-[#0284C7]" aria-hidden="true" />
              <span>
                {item.videoSrc && isHovering ? "Playing Preview • Watch Full" : "Watch Showcase"}
              </span>
            </span>
          </div>
        </button>

        {/* Card Editorial Body */}
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent-primary)]">
                {item.role}
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">{item.date}</span>
            </div>

            <h3 className="font-editorial mt-1.5 text-lg font-bold text-[var(--text-primary)]">
              {item.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {item.summary}
            </p>
          </div>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Editing software">
            {item.tools.map((tool) => (
              <li
                key={tool}
                className="tech-tag border border-[#D5E3F0] bg-[#F4F8FC] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </article>

      {/* Native Video Player Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={handleDialogClose}
        {...({ closedby: "any" } as Record<string, string>)}
        className="editorial-dialog"
      >
        <div className="bg-white">
          <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-4 sm:px-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent-primary)]">
                {item.index} • {item.category} • {item.duration}
              </p>
              <h1
                id={titleId}
                className="font-editorial mt-0.5 text-lg font-bold text-[var(--text-primary)] sm:text-xl"
              >
                {item.title}
              </h1>
            </div>

            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close video player"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D5E3F0] text-[#0F172A] transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="bg-[#0B1324] p-3 sm:p-5">
            {item.videoSrc ? (
              <video
                ref={modalVideoRef}
                src={item.videoSrc}
                poster={item.posterSrc}
                controls
                playsInline
                className="aspect-video w-full rounded-[6px] bg-black"
              />
            ) : (
              <div className="relative aspect-video w-full overflow-hidden rounded-[6px] border border-slate-700/60 bg-[#0F172A]">
                <img
                  src={item.posterSrc}
                  alt={item.posterAlt}
                  className="h-full w-full object-cover opacity-55"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <div className="rounded-[10px] border border-white/25 bg-white/95 px-5 py-4 text-[#0F172A] shadow-lg">
                    <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-[#0284C7]">
                      <Film className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <p className="font-editorial mt-2.5 text-sm font-bold">
                      Video Reel Slot Ready
                    </p>
                    <p className="mt-1 max-w-md font-mono text-xs text-[#475569]">
                      Drop an MP4 file into <span className="text-[#0369A1]">public/videos/</span>{" "}
                      and set <span className="text-[#0369A1]">videoSrc</span> in{" "}
                      <span className="text-[#0369A1]">src/data/portfolio.ts</span> to enable
                      silent hover preview and full playback.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="max-w-2xl text-sm text-[var(--text-muted)]">{item.summary}</p>
            <ul className="flex flex-wrap gap-1.5">
              {item.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full border border-[#D5E3F0] bg-[#F4F8FC] px-2.5 py-0.5 font-mono text-[11px] text-[#0F172A]"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </dialog>
    </>
  );
}
