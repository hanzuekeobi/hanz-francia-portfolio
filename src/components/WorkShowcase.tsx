"use client";

import { useState } from "react";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { useMode } from "@/context/ModeContext";
import {
  ENGINEERING_PROJECTS,
  HNZ_VISUALS_INTRO,
  LAYOUT_SHOWCASE_INTRO,
  LAYOUT_SPREADS,
  PHOTO_GALLERY,
  PROFILE,
  VIDEO_SHOWCASE_INTRO,
  VIDEO_SHOWCASES,
  type EngineeringProject,
} from "@/data/portfolio";
import { PhotoLightbox, type LightboxMediaItem } from "@/components/PhotoLightbox";
import { VideoPreviewCard } from "@/components/VideoPreviewCard";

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
  category: `${spread.publication} • ${spread.role}`,
  date: spread.date,
  src: spread.src,
  alt: spread.alt,
  caption: spread.caption,
  storyContext: spread.storyContext,
  shootNotes: spread.shootNotes,
}));

function EngineeringCard({ project }: { project: EngineeringProject }) {
  const { mode } = useMode();
  const hasLinks = Boolean(project.repoUrl || project.demoUrl);

  const spanClass =
    project.gridSpan === "full"
      ? "lg:col-span-12"
      : project.gridSpan === "wide"
        ? "lg:col-span-7"
        : "lg:col-span-5";

  if (project.featured) {
    return (
      <article
        className={`editorial-card editorial-card-interactive overflow-hidden ${spanClass}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Narrative & Technical Specs */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
                    {project.index}
                  </span>
                  <span className="h-3 w-px bg-[var(--border-hairline)]" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    {project.category}
                  </span>
                </div>
                <span className="mode-badge px-2.5 py-0.5 font-mono text-[11px] font-medium">
                  Featured • {project.date}
                </span>
              </div>

              <h3 className="font-editorial mt-5 text-2xl font-bold leading-snug text-[var(--text-primary)] sm:text-[1.65rem]">
                {project.title}
              </h3>

              <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
                {project.summary}
              </p>
            </div>

            <div className="mt-6">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Methods &amp; Stack
              </p>
              <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="tech-tag border border-[#D5E3F0] bg-[#F4F8FC] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              {hasLinks && (
                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-4">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-primary)] hover:underline"
                    >
                      <span>Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] hover:underline"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Framed Media Plate (/public/projects/...) */}
          <figure className="flex flex-col justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface-subtle)] p-4 sm:p-6 lg:col-span-6 lg:border-t-0 lg:border-l">
            <div
              className={`overflow-hidden border border-[var(--border-hairline)] bg-white ${
                mode === "engineering" ? "rounded-[3px]" : "rounded-[8px]"
              }`}
            >
              <img
                src={project.imageSrc}
                alt={project.imageAlt}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
              <span>{project.imageCaption}</span>
              <span className="shrink-0 text-[10px] uppercase tracking-wider opacity-80">
                Fig. {project.index}
              </span>
            </figcaption>
          </figure>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`editorial-card editorial-card-interactive flex flex-col justify-between overflow-hidden ${spanClass}`}
    >
      <div>
        {/* Screenshot Placeholder Frame (/public/projects/...) */}
        <figure className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface-subtle)] p-3.5 sm:p-4">
          <div
            className={`overflow-hidden border border-[var(--border-hairline)] bg-white ${
              mode === "engineering" ? "rounded-[3px]" : "rounded-[6px]"
            }`}
          >
            <img
              src={project.imageSrc}
              alt={project.imageAlt}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </figure>

        {/* Card Content */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
              {project.index} • {project.category}
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)]">{project.date}</span>
          </div>

          <h3 className="font-editorial mt-2.5 text-lg font-bold leading-snug text-[var(--text-primary)] sm:text-xl">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
            {project.summary}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="tech-tag border border-[#D5E3F0] bg-[#F4F8FC] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
            >
              {tech}
            </li>
          ))}
        </ul>

        {hasLinks && (
          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-3.5">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-primary)] hover:underline"
              >
                <span>Repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] hover:underline"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function WorkShowcase() {
  const { mode, setMode } = useMode();
  const [lightboxState, setLightboxState] = useState<{
    group: "photos" | "layouts";
    index: number;
  } | null>(null);

  const showEngineering = mode === "all" || mode === "engineering";
  const showCreative = mode === "all" || mode === "creative";

  const activeLightboxItems =
    lightboxState?.group === "layouts" ? LAYOUT_LIGHTBOX_ITEMS : PHOTO_LIGHTBOX_ITEMS;

  return (
    <section id="work" className="pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Master Header */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-primary)]">
              Selected Work
            </p>
            <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {mode === "engineering"
                ? "Engineering & Software Development"
                : mode === "creative"
                  ? "Visual Storytelling & Media"
                  : "Engineering Systems & Visual Media"}
            </h2>
          </div>

          {mode !== "all" && (
            <button
              type="button"
              onClick={() => setMode("all")}
              className="w-fit cursor-pointer font-mono text-xs font-medium text-[var(--accent-primary)] underline-offset-4 hover:underline"
            >
              Show both disciplines (All) →
            </button>
          )}
        </div>

        {/* ==============================================================
            TRACK 1: ENGINEERING & SOFTWARE DEVELOPMENT
            ============================================================== */}
        {showEngineering && (
          <div className={showCreative ? "mb-20" : ""}>
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
                  TRACK 01
                </span>
                <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  Engineering &amp; Software Development
                </h3>
              </div>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                05 Systems &amp; Prototypes
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {ENGINEERING_PROJECTS.map((project) => (
                <EngineeringCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}

        {/* ==============================================================
            TRACK 2: VISUAL STORYTELLING & MEDIA
            ============================================================== */}
        {showCreative && (
          <div className="space-y-16">
            <div>
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
                    TRACK 02
                  </span>
                  <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                    Visual Storytelling &amp; Media
                  </h3>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  Photography • Video • Editorial Layout
                </span>
              </div>

              {/* 2A. HNZ Visuals — Photography & Photojournalism */}
              <div className="mb-6 max-w-3xl">
                <h4 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                  {HNZ_VISUALS_INTRO.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
                  {HNZ_VISUALS_INTRO.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
                {PHOTO_GALLERY.map((photo, index) => (
                  <article
                    key={photo.id}
                    className={`editorial-card editorial-card-interactive group overflow-hidden ${photo.gridSpanClass}`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxState({ group: "photos", index })}
                      aria-label={`Inspect photograph: ${photo.title}`}
                      className="flex h-full w-full cursor-pointer flex-col text-left"
                    >
                      <div
                        className={`relative w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-surface-subtle)] ${photo.aspectClass}`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-white/80 bg-white/92 px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F172A] shadow-xs transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                          <Maximize2 className="h-3 w-3 text-[#0284C7]" aria-hidden="true" />
                          <span>Inspect</span>
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-[var(--accent-primary)]">
                            {photo.index} • {photo.category}
                          </span>
                          <span className="font-mono text-[11px] text-[var(--text-muted)]">
                            {photo.date}
                          </span>
                        </div>
                        <p className="font-editorial mt-1.5 text-base font-bold text-[var(--text-primary)]">
                          {photo.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                          {photo.caption}
                        </p>
                      </div>
                    </button>
                  </article>
                ))}
              </div>

              {/* Dedicated HNZ Visuals Facebook CTA Banner */}
              <div className="editorial-card mt-6 flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-7">
                <div>
                  <div className="inline-flex items-center gap-2">
                    <span
                      className="creative-glint-dot h-2 w-2 rounded-full"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent-primary)]">
                      HNZ Visuals Archive
                    </span>
                  </div>
                  <h5 className="font-editorial mt-1.5 text-lg font-bold text-[var(--text-primary)]">
                    {HNZ_VISUALS_INTRO.ctaTitle}
                  </h5>
                  <p className="mt-1 max-w-2xl text-sm text-[var(--text-muted)]">
                    {HNZ_VISUALS_INTRO.ctaDescription}
                  </p>
                </div>

                <a
                  href={PROFILE.links.hnzVisuals}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex shrink-0 items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 ${
                    mode === "creative"
                      ? "rounded-full bg-gradient-to-b from-[#0284C7] to-[#0369A1] shadow-[0_6px_18px_rgba(2,132,199,0.25),inset_0_1px_0_rgba(255,255,255,0.45)] hover:brightness-105"
                      : "rounded-full bg-[#0F172A] hover:bg-[#0369A1]"
                  }`}
                >
                  <span>{HNZ_VISUALS_INTRO.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* 2B. Video Editing — Personal & Commissioned Showcases */}
            <div>
              <div className="mb-6 max-w-3xl">
                <h4 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                  {VIDEO_SHOWCASE_INTRO.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
                  {VIDEO_SHOWCASE_INTRO.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <VideoPreviewCard item={VIDEO_SHOWCASES[0]} className="lg:col-span-7" />
                <VideoPreviewCard item={VIDEO_SHOWCASES[1]} className="lg:col-span-5" />
                <VideoPreviewCard item={VIDEO_SHOWCASES[2]} className="lg:col-span-7" />

                {/* Editorial Post-Production Spec Block (balances Row 2 asymmetrically) */}
                <aside className="editorial-card flex flex-col justify-between p-6 lg:col-span-5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent-primary)]">
                      Post-Production Workflow
                    </p>
                    <h5 className="font-editorial mt-2 text-lg font-bold text-[var(--text-primary)]">
                      Cutting, Color &amp; Motion Discipline
                    </h5>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      Every edit—from fast-turnaround event highlights to narrative short cuts—is
                      built around clean audio pacing, natural color balance, and legible title
                      typography.
                    </p>
                  </div>

                  <dl className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-4 text-xs">
                    <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-hairline)] pb-2.5">
                      <dt className="font-mono uppercase tracking-wider text-[var(--text-muted)]">
                        Assembly &amp; Cut
                      </dt>
                      <dd className="font-medium text-[var(--text-primary)]">
                        Adobe Premiere Pro
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-hairline)] pb-2.5">
                      <dt className="font-mono uppercase tracking-wider text-[var(--text-muted)]">
                        Motion &amp; Titles
                      </dt>
                      <dd className="font-medium text-[var(--text-primary)]">
                        Adobe After Effects
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="font-mono uppercase tracking-wider text-[var(--text-muted)]">
                        Color Grading
                      </dt>
                      <dd className="font-medium text-[var(--text-primary)]">
                        DaVinci Resolve
                      </dd>
                    </div>
                  </dl>
                </aside>
              </div>
            </div>

            {/* 2C. Editorial & Publication Layout Design */}
            <div>
              <div className="mb-6 max-w-3xl">
                <h4 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                  {LAYOUT_SHOWCASE_INTRO.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
                  {LAYOUT_SHOWCASE_INTRO.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {LAYOUT_SPREADS.map((spread, index) => {
                  const isWideRow = index === 2;
                  const spanClass =
                    index === 0
                      ? "lg:col-span-7"
                      : index === 1
                        ? "lg:col-span-5"
                        : "lg:col-span-12";

                  return (
                    <article
                      key={spread.id}
                      className={`editorial-card editorial-card-interactive group overflow-hidden ${spanClass}`}
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxState({ group: "layouts", index })}
                        aria-label={`Inspect publication spread: ${spread.title}`}
                        className={`w-full cursor-pointer text-left ${
                          isWideRow
                            ? "grid grid-cols-1 lg:grid-cols-12"
                            : "flex h-full flex-col"
                        }`}
                      >
                        <div
                          className={`relative overflow-hidden bg-[var(--bg-surface-subtle)] p-4 ${
                            isWideRow
                              ? "border-b border-[var(--border-hairline)] lg:col-span-7 lg:border-r lg:border-b-0"
                              : "border-b border-[var(--border-hairline)]"
                          }`}
                        >
                          <img
                            src={spread.src}
                            alt={spread.alt}
                            className="aspect-[16/10] w-full rounded-[6px] border border-[var(--border-hairline)] bg-white object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                          />
                          <span className="absolute right-6 bottom-6 inline-flex items-center gap-1 rounded-full border border-white/80 bg-white/92 px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F172A] shadow-xs transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                            <Maximize2 className="h-3 w-3 text-[#0284C7]" aria-hidden="true" />
                            <span>Inspect Spread</span>
                          </span>
                        </div>

                        <div
                          className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${
                            isWideRow ? "lg:col-span-5" : ""
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[11px] font-medium text-[var(--accent-primary)]">
                                {spread.index} • {spread.publication}
                              </span>
                              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                                {spread.date}
                              </span>
                            </div>
                            <h5 className="font-editorial mt-2 text-lg font-bold text-[var(--text-primary)]">
                              {spread.title}
                            </h5>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                              {spread.summary}
                            </p>
                          </div>

                          <p className="mt-4 border-t border-[var(--border-hairline)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
                            Role: <span className="text-[var(--text-primary)]">{spread.role}</span>
                          </p>
                        </div>
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Shared Native Modal Lightbox for HNZ Visuals & Publication Spreads */}
      <PhotoLightbox
        items={activeLightboxItems}
        activeIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onNavigate={(nextIndex) =>
          setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />
    </section>
  );
}
