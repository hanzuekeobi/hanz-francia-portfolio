import Link from "next/link";
import { ArrowRight, ArrowUpRight, Camera, Film, Layers } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function GatewayPortalPage() {
  return (
    <div className="flex min-h-dvh flex-col justify-between bg-[#F7FAFD] px-6 py-8 sm:px-12 sm:py-10">
      {/* Quiet Top Bar */}
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between text-xs text-[#526071]">
        <span className="font-eng font-medium text-[#0F172A]">{PROFILE.name}</span>
        <span className="font-eng-mono hidden sm:inline">{PROFILE.location}</span>
      </header>

      {/* Centered 2-Door Portal with Generous Negative Space */}
      <main className="mx-auto my-auto flex w-full max-w-4xl flex-col py-16 sm:py-20">
        <div className="mb-12 sm:mb-14">
          <p className="font-eng-mono text-xs text-[#64748B]">{PROFILE.degree}</p>
          <h1 className="font-eng mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#0F172A] sm:text-4xl">
            Select a portfolio.
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {/* Door 01: Minimalist Engineering */}
          <Link
            href="/engineering"
            className="group flex min-h-[290px] flex-col justify-between rounded-[4px] border border-[#D8E2EC] bg-white p-8 transition-colors duration-200 hover:border-[#0369A1]"
          >
            <div className="flex items-center justify-between font-eng-mono text-[11px] text-[#64748B]">
              <span>01 / MINIMALIST</span>
              <span>/engineering</span>
            </div>

            <div className="my-10">
              <h2 className="font-eng text-2xl font-semibold tracking-[-0.025em] text-[#0F172A] transition-colors group-hover:text-[#0369A1] sm:text-[1.75rem]">
                Engineering
              </h2>
              <p className="font-eng-mono mt-2.5 text-xs text-[#526071]">
                Geospatial ML · Software · Hardware
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[#E6EDF4] pt-4 font-eng-mono text-xs font-medium text-[#0F172A] transition-colors group-hover:text-[#0369A1]">
              <span>Enter workspace</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </Link>

          {/* Door 02: Interactive Creatives Studio */}
          <Link
            href="/creatives"
            className="group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-[20px] border border-sky-200/80 bg-white p-8 shadow-[0_14px_38px_rgba(2,132,199,0.09)] transition-all duration-250 hover:-translate-y-0.5 hover:border-[#0284C7]/60 hover:shadow-[0_20px_48px_rgba(2,132,199,0.16)]"
          >
            {/* Sunlit Sky Preview Header */}
            <div
              className="studio-sky-wallpaper pointer-events-none absolute inset-x-0 top-0 h-28 opacity-90"
              aria-hidden="true"
            />

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/90 ring-1 ring-sky-400/35" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/90 ring-1 ring-sky-400/35" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/85" />
              </div>
              <span className="font-script rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] text-[#0369A1] backdrop-blur-xs">
                HNZ Studio OS
              </span>
            </div>

            <div className="relative z-10 my-10">
              <div className="mb-3 flex items-center gap-2 text-[#0284C7]">
                <Camera className="h-4 w-4" aria-hidden="true" />
                <Film className="h-4 w-4" aria-hidden="true" />
                <Layers className="h-4 w-4" aria-hidden="true" />
              </div>
              <h2 className="font-creative text-2xl font-bold tracking-[-0.02em] text-[#0F172A] transition-colors group-hover:text-[#0284C7] sm:text-[1.85rem]">
                Creatives
              </h2>
              <p className="font-script mt-2 text-xs text-[#475569]">
                HNZ Visuals · Video Reels · Editorial Layout
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-sky-100 pt-4 font-creative text-sm font-semibold text-[#0F172A] transition-colors group-hover:text-[#0284C7]">
              <span>Open Studio Desk</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </Link>
        </div>
      </main>

      {/* Quiet External Links Footer */}
      <footer className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 text-xs text-[#526071]">
        <span className="font-eng-mono">{PROFILE.email}</span>
        <nav aria-label="External links" className="flex flex-wrap items-center gap-5">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#0F172A]"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#0F172A]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#0F172A]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.links.hnzVisuals}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#0F172A]"
          >
            <span>HNZ Visuals</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </nav>
      </footer>
    </div>
  );
}
