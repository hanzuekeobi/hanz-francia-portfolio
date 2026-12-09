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
        playPromise.catch(() => {});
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

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isModalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isModalOpen && dialog.open) {
      dialog.close();
    }
  }, [isModalOpen]);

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

  const handleDialogClose = () => {
    if (modalVideoRef.current) modalVideoRef.current.pause();
    if (dialogRef.current) dialogRef.current.returnValue = "";
    setIsModalOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onMouseEnter={handleStartPreview}
        onMouseLeave={handleStopPreview}
        onFocus={handleStartPreview}
        onBlur={handleStopPreview}
        onClick={() => setIsModalOpen(true)}
        aria-label={`Play ${item.title}`}
        className={`group flex shrink-0 cursor-pointer flex-col text-left transition-transform duration-200 hover:-translate-y-1 ${className}`}
      >
        {/* Pure 16:9 Media Frame — Zero Resting Paragraph Clutter */}
        <div className="relative aspect-video w-full overflow-hidden rounded-[10px] border border-sky-200/80 bg-[#EAF4FD] shadow-[0_8px_22px_rgba(2,132,199,0.08)]">
          <img
            src={item.posterSrc}
            alt={item.posterAlt}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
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
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
                isHovering ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          <span className="font-script absolute right-2.5 bottom-2.5 rounded-full bg-[#0F172A]/82 px-2 py-0.5 text-[10px] text-white">
            {item.duration}
          </span>

          <span className="absolute inset-0 flex items-center justify-center bg-[#0F172A]/0 transition-colors duration-200 group-hover:bg-[#0F172A]/12">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/92 text-[#0284C7] shadow-md transition-transform duration-200 group-hover:scale-105">
              <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
            </span>
          </span>
        </div>

        {/* Concise Title + Filename Only */}
        <div className="mt-2.5 flex items-baseline justify-between gap-2 px-0.5">
          <p className="font-creative text-sm font-semibold text-[#0F172A] group-hover:text-[#0284C7]">
            {item.title}
          </p>
          <span className="font-script shrink-0 text-[11px] text-[#64748B]">
            {item.category}
          </span>
        </div>
      </button>

      {/* Clean Progressive-Disclosure Video Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={handleDialogClose}
        {...({ closedby: "any" } as Record<string, string>)}
        className="portfolio-dialog"
      >
        <div className="bg-white">
          <div className="flex items-center justify-between gap-4 border-b border-[#E3ECF4] px-6 py-4">
            <div>
              <p className="font-script text-[11px] text-[#0284C7]">
                {item.filename} · {item.duration}
              </p>
              <h1 id={titleId} className="font-creative text-lg font-bold text-[#0F172A]">
                {item.title}
              </h1>
            </div>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close video player"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D5E3F0] text-[#0F172A] hover:border-[#0284C7] hover:text-[#0284C7]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="bg-[#0B1324] p-4">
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
              <div className="relative aspect-video w-full overflow-hidden rounded-[6px] bg-[#0F172A]">
                <img
                  src={item.posterSrc}
                  alt={item.posterAlt}
                  className="h-full w-full object-cover opacity-50"
                />
                <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                  <div className="rounded-[12px] bg-white/95 px-5 py-4 text-[#0F172A] shadow-lg">
                    <Film className="mx-auto h-5 w-5 text-[#0284C7]" aria-hidden="true" />
                    <p className="font-creative mt-2 text-sm font-bold">Reel slot ready</p>
                    <p className="font-script mt-1 text-xs text-[#475569]">
                      Add /public/videos/{item.filename} in src/data/portfolio.ts
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
            <p className="text-sm text-[#475569]">{item.summary}</p>
            <p className="font-script text-xs text-[#64748B]">{item.tools.join(" · ")}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
