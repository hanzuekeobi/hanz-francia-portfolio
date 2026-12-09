"use client";

import { useEffect, useId, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxMediaItem {
  id: string;
  index: string;
  title: string;
  category: string;
  date: string;
  src: string;
  alt: string;
  caption: string;
  storyContext: string;
  shootNotes: string;
}

interface PhotoLightboxProps {
  items: LightboxMediaItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function PhotoLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: PhotoLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  // Sync React open state with native <dialog> showModal() / close()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Safari fallback for closedby="any" light-dismiss (pointerdown + pointerup outside dialog box)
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

  // Arrow key navigation while open (Esc is handled natively by <dialog>)
  useEffect(() => {
    if (!isOpen || activeIndex === null || items.length <= 1) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        onNavigate((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, items.length, onNavigate]);

  const handlePrev = () => {
    if (activeIndex === null) return;
    onNavigate((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    onNavigate((activeIndex + 1) % items.length);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = "";
        }
        onClose();
      }}
      {...({ closedby: "any" } as Record<string, string>)}
      className="editorial-dialog"
    >
      {activeItem && (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Framed Visual Plate */}
          <div className="relative flex items-center justify-center bg-[#EDF4FA] p-4 sm:p-6 lg:col-span-8">
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="max-h-[70dvh] w-full rounded-[4px] border border-[#D5E3F0] bg-white object-contain"
            />
          </div>

          {/* Editorial Context Panel */}
          <div className="flex flex-col justify-between border-t border-[var(--border-hairline)] bg-white p-5 sm:p-6 lg:col-span-4 lg:border-t-0 lg:border-l">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
                  {activeItem.index} • {activeItem.date}
                </span>
                <form method="dialog">
                  <button
                    type="submit"
                    autoFocus
                    aria-label="Close lightbox"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D5E3F0] text-[#0F172A] transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              </div>

              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                {activeItem.category}
              </p>

              <h1
                id={titleId}
                className="font-editorial mt-1.5 text-xl font-bold text-[var(--text-primary)]"
              >
                {activeItem.title}
              </h1>

              <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">
                {activeItem.caption}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                {activeItem.storyContext}
              </p>

              <div className="mt-5 rounded-[6px] border border-[#D5E3F0] bg-[#F4F8FC] p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  Camera / Production Notes
                </p>
                <p className="mt-1 font-mono text-xs leading-relaxed text-[#0F172A]">
                  {activeItem.shootNotes}
                </p>
              </div>
            </div>

            {/* Gallery Step Controls */}
            {items.length > 1 && activeIndex !== null && (
              <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous item"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D5E3F0] text-[#0F172A] transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next item"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D5E3F0] text-[#0F172A] transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
