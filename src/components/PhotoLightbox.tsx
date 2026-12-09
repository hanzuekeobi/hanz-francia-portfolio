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

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Safari fallback for closedby="any"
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

  useEffect(() => {
    if (!isOpen || activeIndex === null || items.length <= 1) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        onNavigate((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, activeIndex, items.length, onNavigate]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
        onClose();
      }}
      {...({ closedby: "any" } as Record<string, string>)}
      className="portfolio-dialog"
    >
      {activeItem && (
        <div className="grid grid-cols-1 bg-white lg:grid-cols-12">
          <div className="flex items-center justify-center bg-[#EEF6FD] p-5 sm:p-7 lg:col-span-8">
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="max-h-[70dvh] w-full rounded-[6px] border border-[#D5E3F0] bg-white object-contain"
            />
          </div>

          <div className="flex flex-col justify-between border-t border-[#E3ECF4] p-6 lg:col-span-4 lg:border-t-0 lg:border-l">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4">
                <span className="font-script text-xs text-[#0284C7]">
                  {activeItem.index} · {activeItem.date}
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

              <p className="font-script text-[11px] uppercase tracking-wider text-[#64748B]">
                {activeItem.category}
              </p>
              <h1
                id={titleId}
                className="font-creative mt-1 text-xl font-bold text-[#0F172A]"
              >
                {activeItem.title}
              </h1>

              <p className="mt-3 text-sm text-[#334155]">{activeItem.caption}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                {activeItem.storyContext}
              </p>

              <p className="font-script mt-5 rounded-[6px] bg-[#F4F8FC] px-3 py-2 text-[11px] text-[#475569]">
                {activeItem.shootNotes}
              </p>
            </div>

            {items.length > 1 && activeIndex !== null && (
              <div className="mt-6 flex items-center justify-between border-t border-[#E3ECF4] pt-4">
                <span className="font-script text-xs text-[#64748B]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate((activeIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous item"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D5E3F0] text-[#0F172A] hover:border-[#0284C7] hover:text-[#0284C7]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex + 1) % items.length)}
                    aria-label="Next item"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D5E3F0] text-[#0F172A] hover:border-[#0284C7] hover:text-[#0284C7]"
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
