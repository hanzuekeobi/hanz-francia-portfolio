"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useMode } from "@/context/ModeContext";
import { FOLDER_CARDS, type FolderHighlightCard } from "@/data/portfolio";

export function ArchivalFolder() {
  const { setMode } = useMode();
  const [isOpen, setIsOpen] = useState(false);

  const handleSelectCard = (card: FolderHighlightCard) => {
    setMode(card.targetMode);
    window.setTimeout(() => {
      const el = document.querySelector(card.targetHref);
      el?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  const fanTransforms = [
    isOpen
      ? "-translate-x-14 -translate-y-24 -rotate-12 scale-100 opacity-100"
      : "-translate-x-4 -translate-y-4 -rotate-3 scale-95 opacity-95",
    isOpen
      ? "translate-x-0 -translate-y-32 rotate-0 scale-105 opacity-100 z-20"
      : "translate-x-0 -translate-y-6 rotate-1 scale-95 opacity-95 z-10",
    isOpen
      ? "translate-x-14 -translate-y-24 rotate-12 scale-100 opacity-100"
      : "translate-x-4 -translate-y-4 rotate-3 scale-95 opacity-95",
  ];

  return (
    <div
      className="relative mx-auto flex w-full max-w-[380px] flex-col items-center pt-28 pb-2"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Folder Stage */}
      <div className="relative h-[220px] w-[300px] sm:w-[328px]">
        {/* Back Folder Tab & Body */}
        <div
          className="absolute inset-x-0 bottom-0 h-[196px] rounded-[14px] border border-[#0369A1]/30 bg-gradient-to-b from-[#0284C7] to-[#0369A1] shadow-[0_18px_38px_rgba(3,105,161,0.22)]"
          aria-hidden="true"
        >
          <div className="absolute -top-6 left-4 h-8 w-36 rounded-t-[10px] border-t border-r border-l border-[#0369A1]/30 bg-[#0284C7] px-3 pt-1.5">
            <span className="font-mono text-[10px] font-medium tracking-wider text-sky-100">
              HNZ_ARCHIVE_25
            </span>
          </div>
        </div>

        {/* 3 Interactive Fanned Prints */}
        <div className="absolute inset-x-0 bottom-10 flex items-center justify-center">
          {FOLDER_CARDS.map((card, idx) => (
            <button
              key={card.id}
              type="button"
              onClick={() => handleSelectCard(card)}
              className={`group absolute w-[158px] cursor-pointer overflow-hidden rounded-[8px] border border-white bg-white p-1.5 text-left shadow-[0_12px_28px_rgba(15,23,42,0.16)] transition-all duration-350 ease-out hover:z-30 hover:-translate-y-36 hover:scale-108 sm:w-[170px] ${fanTransforms[idx]}`}
            >
              <div className="overflow-hidden rounded-[4px] border border-[#DCE7F2] bg-[#F4F8FC]">
                <img
                  src={card.imageSrc}
                  alt={card.title}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="px-1 pt-1.5 pb-0.5">
                <p className="font-mono text-[9px] font-medium text-[#0284C7]">{card.tag}</p>
                <p className="font-editorial mt-0.5 line-clamp-1 text-xs font-bold text-[#0F172A]">
                  {card.title}
                </p>
                <p className="font-mono text-[9px] text-[#475569]">{card.meta}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Front Folder Pocket Lip */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className={`absolute inset-x-0 bottom-0 z-30 flex h-[138px] w-full cursor-pointer flex-col justify-between rounded-[14px] border border-sky-200/70 bg-gradient-to-b from-[#38BDF8] via-[#0EA5E9] to-[#0284C7] p-5 text-left text-white shadow-[0_14px_34px_rgba(2,132,199,0.28),inset_0_1px_0_rgba(255,255,255,0.65)] transition-transform duration-300 origin-bottom ${
            isOpen ? "scale-y-[0.94] translate-y-1" : "scale-y-100"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-white backdrop-blur-xs">
              {isOpen ? "OPEN ARCHIVE" : "HOVER OR TAP TO FAN"}
            </span>
            <ArrowUpRight className="h-4 w-4 text-white/90" aria-hidden="true" />
          </div>

          <div>
            <p className="font-editorial text-lg font-bold leading-tight text-white">
              Selected Artifacts
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-sky-100">
              03 Quick Jumps • Engineering &amp; Visual Media
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
