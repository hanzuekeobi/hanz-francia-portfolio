"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCw } from "lucide-react";
import { useMode } from "@/context/ModeContext";
import { PROFILE } from "@/data/portfolio";

interface Vec2 {
  x: number;
  y: number;
}

export function DraggableLanyard() {
  const { mode } = useMode();
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [offset, setOffset] = useState<Vec2>({ x: 0, y: 0 });
  const [tilt, setTilt] = useState<Vec2>({ x: 0, y: 0 });

  const posRef = useRef<Vec2>({ x: 0, y: 0 });
  const velRef = useRef<Vec2>({ x: 0, y: 0 });
  const dragStartRef = useRef<{ pointerX: number; pointerY: number; originX: number; originY: number } | null>(null);
  const movedDuringDragRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  // Sync badge face automatically with the selected portfolio mode
  useEffect(() => {
    setIsFlipped(mode === "engineering");
  }, [mode]);

  // Subtle entrance sway on mount (skipped under prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    posRef.current = { x: 22, y: 8 };
    velRef.current = { x: -2.2, y: 0 };
    startSpringLoop();

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const startSpringLoop = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    const stiffness = 0.085;
    const damping = 0.84;

    const tick = () => {
      if (dragStartRef.current) return;

      const fx = -posRef.current.x * stiffness;
      const fy = -posRef.current.y * stiffness;

      velRef.current.x = (velRef.current.x + fx) * damping;
      velRef.current.y = (velRef.current.y + fy) * damping;

      posRef.current.x += velRef.current.x;
      posRef.current.y += velRef.current.y;

      setOffset({ x: posRef.current.x, y: posRef.current.y });
      setTilt({
        x: Math.max(-14, Math.min(14, -posRef.current.y * 0.14)),
        y: Math.max(-18, Math.min(18, posRef.current.x * 0.16)),
      });

      const speed = Math.abs(velRef.current.x) + Math.abs(velRef.current.y);
      const dist = Math.abs(posRef.current.x) + Math.abs(posRef.current.y);

      if (speed > 0.04 || dist > 0.12) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        posRef.current = { x: 0, y: 0 };
        velRef.current = { x: 0, y: 0 };
        setOffset({ x: 0, y: 0 });
        setTilt({ x: 0, y: 0 });
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    dragStartRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      originX: posRef.current.x,
      originY: posRef.current.y,
    };
    movedDuringDragRef.current = false;
    setIsDragging(true);
    setHasInteracted(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start) return;

    const rawDx = start.originX + (e.clientX - start.pointerX);
    const rawDy = start.originY + (e.clientY - start.pointerY);

    if (Math.hypot(e.clientX - start.pointerX, e.clientY - start.pointerY) > 6) {
      movedDuringDragRef.current = true;
    }

    const clampedX = Math.max(-135, Math.min(135, rawDx));
    const clampedY = Math.max(-28, Math.min(105, rawDy));

    velRef.current = {
      x: (clampedX - posRef.current.x) * 0.65,
      y: (clampedY - posRef.current.y) * 0.65,
    };
    posRef.current = { x: clampedX, y: clampedY };

    setOffset({ x: clampedX, y: clampedY });
    setTilt({
      x: Math.max(-16, Math.min(16, -clampedY * 0.14)),
      y: Math.max(-20, Math.min(20, clampedX * 0.16)),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragStartRef.current = null;
    setIsDragging(false);

    if (!movedDuringDragRef.current) {
      setIsFlipped((prev) => !prev);
    }
    startSpringLoop();
  };

  // Dynamic lanyard ribbon geometry anchored at top center (160, 0)
  const anchorX = 160;
  const clipX = anchorX + offset.x;
  const clipY = 82 + offset.y;
  const ctrlX = anchorX + offset.x * 0.42;
  const ctrlY = 44 + offset.y * 0.65;
  const swingDeg = Math.max(-22, Math.min(22, -offset.x * 0.14));

  return (
    <div className="relative mx-auto flex w-full max-w-[340px] flex-col items-center select-none">
      {/* Dynamic Woven Lanyard Strap SVG */}
      <svg
        viewBox="0 0 320 116"
        className="pointer-events-none mt-0 h-[100px] w-[320px] overflow-visible"
        aria-hidden="true"
      >
        {/* Top Anchor Grommet */}
        <circle cx={anchorX} cy="4" r="6" fill="#0F172A" />
        <circle cx={anchorX} cy="4" r="2.5" fill="#E0F2FE" />
        {/* Back strap */}
        <path
          d={`M ${anchorX - 10} 6 Q ${ctrlX - 8} ${ctrlY}, ${clipX - 4} ${clipY}`}
          stroke="#0369A1"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
        {/* Front strap */}
        <path
          d={`M ${anchorX + 10} 6 Q ${ctrlX + 8} ${ctrlY}, ${clipX + 4} ${clipY}`}
          stroke="#0284C7"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
        {/* Subtle woven center stitch */}
        <path
          d={`M ${anchorX + 10} 6 Q ${ctrlX + 8} ${ctrlY}, ${clipX + 4} ${clipY}`}
          stroke="#BAE6FD"
          strokeWidth="1.5"
          strokeDasharray="4 5"
          fill="none"
          opacity="0.7"
        />
        {/* Metallic Swivel Clasp */}
        <g transform={`translate(${clipX}, ${clipY}) rotate(${swingDeg})`}>
          <rect x="-11" y="-6" width="22" height="14" rx="4" fill="#0F172A" />
          <rect x="-6" y="6" width="12" height="14" rx="3" fill="#CBD5E1" stroke="#475569" strokeWidth="1.2" />
          <circle cx="0" cy="14" r="2.2" fill="#0F172A" />
        </g>
      </svg>

      {/* Physics-Draggable 3D Badge */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="group"
        aria-label="Interactive Press Pass and Computer Engineering ID Lanyard. Drag to swing or click to flip."
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y - 24}px, 0) rotateZ(${swingDeg}deg)`,
          perspective: "1100px",
          touchAction: "none",
        }}
        className={`relative z-10 w-[282px] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y + (isFlipped ? 180 : 0)}deg)`,
          }}
          className="preserve-3d relative h-[396px] w-full transition-transform duration-500 ease-out"
        >
          {/* ==============================================================
              FRONT FACE: HNZ VISUALS / THE SPARK SLSU PRESS PASS
              ============================================================== */}
          <div
            className={`backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden border bg-white p-4 shadow-[0_22px_50px_rgba(2,132,199,0.18)] ${
              mode === "engineering"
                ? "rounded-[8px] border-[#0369A1]/40"
                : "rounded-[20px] border-white ring-1 ring-sky-400/35"
            }`}
          >
            {/* Glossy top sheen */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-sky-100/70 to-transparent"
              aria-hidden="true"
            />

            {/* Punch Slot & Top Strip */}
            <div className="relative z-10">
              <div className="mx-auto mb-3 h-2.5 w-12 rounded-full border border-slate-300 bg-[#E8F2FA] shadow-inner" />
              <div className="flex items-center justify-between border-b border-[#D5E3F0] pb-2.5">
                <div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#0284C7]">
                    PRESS // VISUALS
                  </p>
                  <p className="font-editorial text-sm font-bold text-[#0F172A]">
                    HNZ VISUALS
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] px-2.5 py-0.5 font-mono text-[10px] font-medium text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                  LIVE
                </span>
              </div>
            </div>

            {/* Portrait Frame */}
            <div className="relative z-10 my-3 overflow-hidden rounded-[12px] border border-[#CBD8E6] bg-[#EDF6FD]">
              <img
                src={PROFILE.portraitSrc}
                alt="Hanz Kirby R. Francia Press Pass portrait frame"
                draggable={false}
                className="aspect-[5/4] w-full object-cover"
              />
              <span className="absolute top-2 right-2 rounded bg-white/90 px-1.5 py-0.5 font-mono text-[9px] font-medium text-[#0369A1]">
                35MM • DAYLIGHT
              </span>
            </div>

            {/* Holder Info & Barcode */}
            <div className="relative z-10">
              <p className="font-editorial text-lg font-bold leading-tight text-[#0F172A]">
                Hanz Kirby R. Francia
              </p>
              <p className="mt-0.5 font-serif-editorial text-base italic text-[#0369A1]">
                Visual Storyteller &amp; Layout Director
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#475569]">
                THE SPARK SLSU • {PROFILE.coordinates}
              </p>

              {/* Editorial Barcode Strip */}
              <div className="mt-3 flex items-center justify-between border-t border-[#D5E3F0] pt-2.5">
                <div className="flex h-5 items-end gap-[2px]" aria-hidden="true">
                  {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 3, 1, 2].map((w, idx) => (
                    <span
                      key={idx}
                      style={{ width: `${w}px` }}
                      className="h-full bg-[#0F172A]/85"
                    />
                  ))}
                </div>
                <span className="font-mono text-[10px] font-medium text-[#475569]">
                  ID-2027-HNZ
                </span>
              </div>
            </div>
          </div>

          {/* ==============================================================
              BACK FACE: SLSU COMPUTER ENGINEERING CIRCUIT BENCH PASS
              ============================================================== */}
          <div
            className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden border bg-[#0B1F3A] p-4 text-white shadow-[0_22px_50px_rgba(11,31,58,0.28)] ${
              mode === "engineering"
                ? "rounded-[8px] border-sky-400/40"
                : "rounded-[20px] border-sky-300/35"
            }`}
          >
            {/* Subtle Blueprint Grid Overlay */}
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #7DD3FC 1px, transparent 1px), linear-gradient(to bottom, #7DD3FC 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="mx-auto mb-3 h-2.5 w-12 rounded-full border border-sky-300/30 bg-[#061326]" />
              <div className="flex items-center justify-between border-b border-sky-300/20 pb-2.5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sky-300">
                    BENCH PASS // CPE
                  </p>
                  <p className="font-editorial text-sm font-bold text-white">
                    SLSU ENGINEERING
                  </p>
                </div>
                <span className="rounded border border-sky-300/35 bg-sky-400/15 px-2 py-0.5 font-mono text-[10px] text-sky-200">
                  SO2 • ICPEP
                </span>
              </div>
            </div>

            {/* Technical Spec Table */}
            <div className="relative z-10 my-3 space-y-2.5 rounded-[10px] border border-sky-300/20 bg-[#071529]/80 p-3.5 font-mono text-[11px]">
              <div className="flex justify-between gap-2 border-b border-sky-300/15 pb-2">
                <span className="text-sky-300/80">PROGRAM</span>
                <span className="text-right text-white">BS CpE &apos;27</span>
              </div>
              <div className="flex justify-between gap-2 border-b border-sky-300/15 pb-2">
                <span className="text-sky-300/80">ML / GIS</span>
                <span className="text-right text-white">GeoPandas • SKL</span>
              </div>
              <div className="flex justify-between gap-2 border-b border-sky-300/15 pb-2">
                <span className="text-sky-300/80">SYSTEMS</span>
                <span className="text-right text-white">Java • PHP/MySQL</span>
              </div>
              <div className="flex justify-between gap-2 border-b border-sky-300/15 pb-2">
                <span className="text-sky-300/80">HARDWARE</span>
                <span className="text-right text-white">ESP32 • Arduino</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-sky-300/80">HONOR</span>
                <span className="text-right text-[#34D399]">CDC Best Intern</span>
              </div>
            </div>

            <div className="relative z-10 border-t border-sky-300/20 pt-2.5">
              <p className="font-mono text-[10px] leading-relaxed text-sky-200/80">
                QUEZELCO I SOLAR MICROGRIDS • TAYABAS DRRM • GIYAHERO TOP 15
              </p>
              <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-sky-300">
                <span>QUEZON, PH</span>
                <span>REV 2026.12</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tactile Hint + Explicit Flip Button */}
      <div className="mt-1 flex items-center gap-3">
        <span
          className={`font-mono text-[11px] text-[var(--text-muted)] transition-opacity duration-300 ${
            hasInteracted ? "opacity-65" : "opacity-100"
          }`}
        >
          Drag to swing
        </span>
        <span className="text-[var(--border-hairline)]">•</span>
        <button
          type="button"
          onClick={() => {
            setHasInteracted(true);
            setIsFlipped((prev) => !prev);
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--accent-primary)] hover:underline"
        >
          <RotateCw className="h-3 w-3" aria-hidden="true" />
          <span>{isFlipped ? "Flip to Press Pass" : "Flip to CpE Pass"}</span>
        </button>
      </div>
    </div>
  );
}
