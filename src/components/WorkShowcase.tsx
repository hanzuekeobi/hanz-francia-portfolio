"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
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
import { SpreadFlipDeck } from "@/components/SpreadFlipDeck";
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

function EngineeringDossierModal({
  project,
  onClose,
}: {
  project: EngineeringProject | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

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
      if (pressedOutside && isOutside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const hasLinks = Boolean(project?.repoUrl || project?.demoUrl);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
        onClose();
      }}
      {...({ closedby: "any" } as Record<string, string>)}
      className="editorial-dialog"
    >
      {project && (
        <div className="bg-white">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-6 py-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#0369A1]">
                DOSSIER {project.index} • {project.category} • {project.date}
              </p>
              <h1
                id={titleId}
                className="font-editorial mt-1 text-xl font-bold text-[#0F172A] sm:text-2xl"
              >
                {project.title}
              </h1>
            </div>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close project dossier"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#CBD8E6] text-[#0F172A] transition-colors hover:border-[#0369A1] hover:text-[#0369A1]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="border-b border-[var(--border-hairline)] bg-[#EFF6FC] p-5 lg:col-span-7 lg:border-r lg:border-b-0">
              <img
                src={project.imageSrc}
                alt={project.imageAlt}
                className="aspect-[16/10] w-full rounded-[6px] border border-[#CBD8E6] bg-white object-cover"
              />
              <p className="mt-3 font-mono text-[11px] text-[#475569]">
                {project.imageCaption}
              </p>
            </div>

            <div className="flex flex-col justify-between p-6 lg:col-span-5">
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#475569]">
                    Overview
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#0F172A]">
                    {project.summary}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#475569]">
                    System Architecture
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {project.architectureNote}
                  </p>
                </div>

                <div>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#475569]">
                    Methods &amp; Stack
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-[4px] border border-[#CBD8E6] bg-[#F4F8FC] px-2.5 py-1 font-mono text-[11px] text-[#0F172A]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {hasLinks && (
                <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border-hairline)] pt-4">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] px-4 py-2 font-mono text-xs font-medium text-white hover:bg-[#0369A1]"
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
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD8E6] px-4 py-2 font-mono text-xs font-medium text-[#0F172A] hover:border-[#0369A1] hover:text-[#0369A1]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function WorkShowcase() {
  const { mode, setMode } = useMode();

  const flagshipProject = ENGINEERING_PROJECTS[0];
  const indexProjects = ENGINEERING_PROJECTS.slice(1);

  const [hoveredProjectId, setHoveredProjectId] = useState<string>(indexProjects[0].id);
  const [dossierProject, setDossierProject] = useState<EngineeringProject | null>(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState<number>(0);
  const [lightboxState, setLightboxState] = useState<{
    group: "photos" | "layouts";
    index: number;
  } | null>(null);

  const showEngineering = mode === "all" || mode === "engineering";
  const showCreative = mode === "all" || mode === "creative";

  const previewProject =
    indexProjects.find((p) => p.id === hoveredProjectId) ?? indexProjects[0];
  const activeVideo = VIDEO_SHOWCASES[activeVideoIndex] ?? VIDEO_SHOWCASES[0];

  const activeLightboxItems =
    lightboxState?.group === "layouts" ? LAYOUT_LIGHTBOX_ITEMS : PHOTO_LIGHTBOX_ITEMS;

  return (
    <section id="work" className="pb-20">
      {/* ================================================================
          TRACK 1: ENGINEERING & SOFTWARE DEVELOPMENT
          ================================================================ */}
      {showEngineering && (
        <div id="engineering-track">
          {/* Full-Bleed Architectural Cobalt Flagship Band (01 QUEZELCO I) */}
          <div className="relative w-full overflow-hidden border-y border-[#075985] bg-[#0369A1] text-white">
            {/* Subtle Architectural Blueprint Grid */}
            <div
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/25 pb-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-sky-200">
                    Track 01 • Engineering &amp; Software Development
                  </p>
                  <h2 className="mt-1.5 font-editorial text-3xl font-bold text-white sm:text-4xl">
                    Featured{" "}
                    <span className="font-serif-editorial font-normal italic text-sky-200">
                      Engineering Dossier
                    </span>
                  </h2>
                </div>

                {mode !== "all" && (
                  <button
                    type="button"
                    onClick={() => setMode("all")}
                    className="cursor-pointer font-mono text-xs text-sky-100 underline-offset-4 hover:underline"
                  >
                    View both tracks (All) →
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center gap-2.5 font-mono text-xs text-sky-200">
                    <span>{flagshipProject.index}</span>
                    <span className="h-3 w-px bg-white/30" aria-hidden="true" />
                    <span>{flagshipProject.category}</span>
                    <span className="h-3 w-px bg-white/30" aria-hidden="true" />
                    <span>{flagshipProject.date}</span>
                  </div>

                  <h3 className="mt-4 font-editorial text-2xl font-bold leading-snug text-white sm:text-3xl">
                    {flagshipProject.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-sky-50/90 sm:text-base">
                    {flagshipProject.summary}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-sky-100/80">
                    {flagshipProject.architectureNote}
                  </p>

                  <ul
                    className="mt-6 flex flex-wrap gap-2"
                    aria-label="QUEZELCO I technologies"
                  >
                    {flagshipProject.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-[4px] border border-white/30 bg-white/12 px-2.5 py-1 font-mono text-[11px] text-white"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setDossierProject(flagshipProject)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-xs font-semibold text-[#0B1324] transition-transform hover:scale-[1.02]"
                    >
                      <span>Inspect Blueprint Dossier</span>
                      <Maximize2 className="h-3.5 w-3.5 text-[#0369A1]" aria-hidden="true" />
                    </button>

                    {flagshipProject.repoUrl && (
                      <a
                        href={flagshipProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-sky-100 hover:underline"
                      >
                        <span>Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {flagshipProject.demoUrl && (
                      <a
                        href={flagshipProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-sky-100 hover:underline"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Flagship Spatial Schematic Frame (/public/projects/...) */}
                <figure className="lg:col-span-6">
                  <button
                    type="button"
                    onClick={() => setDossierProject(flagshipProject)}
                    aria-label={`Inspect ${flagshipProject.title}`}
                    className="group block w-full cursor-pointer overflow-hidden rounded-[6px] border border-white/35 bg-white p-2 text-left shadow-[0_24px_60px_rgba(7,25,48,0.3)]"
                  >
                    <img
                      src={flagshipProject.imageSrc}
                      alt={flagshipProject.imageAlt}
                      className="aspect-[16/10] w-full rounded-[3px] object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                  </button>
                  <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] text-sky-100/85">
                    <span>{flagshipProject.imageCaption}</span>
                    <span>FIG. 01</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>

          {/* Swiss Interactive Engineering Spec Index (Projects 02–05) */}
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-primary)]">
                  Systems Index • 02 — 05
                </p>
                <h3 className="font-editorial mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  Software &amp;{" "}
                  <span className="font-serif-editorial font-normal italic text-[var(--accent-primary)]">
                    Hardware Builds
                  </span>
                </h3>
              </div>
              <p className="font-mono text-xs text-[var(--text-muted)]">
                Hover a build to inspect • Click for full dossier
              </p>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Left 7 Cols: Crisp 1px-Ruled Interactive Project Rows */}
              <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] lg:col-span-7">
                {indexProjects.map((project) => {
                  const isActive = previewProject.id === project.id;
                  const hasLinks = Boolean(project.repoUrl || project.demoUrl);

                  return (
                    <article
                      key={project.id}
                      onMouseEnter={() => setHoveredProjectId(project.id)}
                      onFocus={() => setHoveredProjectId(project.id)}
                      className={`group py-6 transition-colors duration-200 ${
                        isActive ? "bg-sky-50/70 px-4 -mx-4 rounded-[6px]" : ""
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
                          {project.index} • {project.category}
                        </span>
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          {project.date}
                        </span>
                      </div>

                      <div className="mt-2 flex items-start justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setDossierProject(project)}
                          className="cursor-pointer text-left"
                        >
                          <h4 className="font-editorial text-xl font-bold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)] sm:text-2xl">
                            {project.title}
                          </h4>
                        </button>

                        <button
                          type="button"
                          onClick={() => setDossierProject(project)}
                          aria-label={`Open dossier for ${project.shortTitle}`}
                          className="mt-1 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white text-[#0F172A] transition-colors group-hover:border-[#0284C7] group-hover:text-[#0284C7]"
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                        {project.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
                          {project.stack.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-[3px] border border-[var(--border-hairline)] bg-white px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>

                        {hasLinks && (
                          <div className="flex items-center gap-3">
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-primary)] hover:underline"
                              >
                                <span>Repo</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            )}
                            {project.demoUrl && (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--text-primary)] hover:underline"
                              >
                                <span>Demo</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Right 5 Cols: Sticky Live Blueprint Preview Stage */}
              <aside className="lg:sticky lg:top-24 lg:col-span-5">
                <div className="editorial-card overflow-hidden">
                  {/* Mini Document Window Header (prch-inspired architectural detail) */}
                  <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface-subtle)] px-4 py-2.5 font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="truncate font-medium text-[var(--text-primary)]">
                      SPEC // {previewProject.index} — {previewProject.shortTitle}
                    </span>
                    <span className="shrink-0 text-[var(--accent-primary)]">
                      {previewProject.date}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDossierProject(previewProject)}
                    aria-label={`Inspect preview for ${previewProject.title}`}
                    className="group block w-full cursor-pointer p-4 text-left"
                  >
                    <div className="overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-white">
                      <img
                        src={previewProject.imageSrc}
                        alt={previewProject.imageAlt}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                      {previewProject.architectureNote}
                    </p>
                    <div className="mt-3 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 font-mono text-[11px]">
                      <span className="text-[var(--text-muted)]">
                        {previewProject.imageCaption}
                      </span>
                      <span className="shrink-0 font-medium text-[var(--accent-primary)]">
                        Inspect ↗
                      </span>
                    </div>
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================
          TRACK 2: VISUAL STORYTELLING & MEDIA
          ================================================================ */}
      {showCreative && (
        <div
          id="visual-track"
          className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
            showEngineering ? "border-t border-[var(--border-hairline)] pt-16 sm:pt-20" : "pt-8"
          }`}
        >
          {/* Track 2 Header */}
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                Track 02 • Visual Storytelling &amp; Media
              </p>
              <h2 className="font-editorial mt-1.5 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                Contact Sheet,{" "}
                <span className="font-serif-editorial font-normal italic text-[var(--accent-primary)]">
                  Cutting Room &amp; Press
                </span>
              </h2>
            </div>

            {mode !== "all" && (
              <button
                type="button"
                onClick={() => setMode("all")}
                className="cursor-pointer font-mono text-xs font-medium text-[var(--accent-primary)] underline-offset-4 hover:underline"
              >
                Show both disciplines (All) →
              </button>
            )}
          </div>

          <div className="space-y-20">
            {/* 2A. HNZ Visuals — Daylight 35mm Contact Sheet & Tilted Polaroids */}
            <div>
              <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-primary)]">
                    2A / Daylight Light-Table
                  </p>
                  <h3 className="font-editorial mt-1 text-2xl font-bold text-[var(--text-primary)]">
                    {HNZ_VISUALS_INTRO.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
                    {HNZ_VISUALS_INTRO.summary}
                  </p>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  Click any print to open Lightbox ↗
                </span>
              </div>

              {/* Tilted Physical Polaroid / 35mm Contact Sheet Grid */}
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-12">
                {PHOTO_GALLERY.map((photo, index) => {
                  const spanClass =
                    index === 0
                      ? "lg:col-span-7"
                      : index === 1
                        ? "lg:col-span-5"
                        : "lg:col-span-4";

                  return (
                    <article key={photo.id} className={spanClass}>
                      <button
                        type="button"
                        onClick={() => setLightboxState({ group: "photos", index })}
                        aria-label={`Inspect photograph: ${photo.title}`}
                        className={`group block w-full cursor-pointer rounded-[8px] border border-[#D4E2EF] bg-white p-3 pb-4 text-left shadow-[0_12px_30px_rgba(15,23,42,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(2,132,199,0.16)] ${photo.tiltClass}`}
                      >
                        {/* 35mm Film Strip Header */}
                        <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-wider text-[#64748B]">
                          <span>{photo.frameCode}</span>
                          <span>{photo.date}</span>
                        </div>

                        <div className="relative overflow-hidden rounded-[4px] border border-[#DCE7F2] bg-[#EDF5FC]">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            className={`w-full object-cover transition-transform duration-350 group-hover:scale-[1.03] ${
                              index === 0
                                ? "aspect-[16/10]"
                                : index === 1
                                  ? "aspect-[4/3] lg:aspect-[11/10]"
                                  : "aspect-[4/3]"
                            }`}
                          />

                          {/* Optical Camera Viewfinder Corner Brackets on Hover */}
                          <span
                            className="pointer-events-none absolute inset-3 border border-transparent opacity-0 transition-opacity duration-250 group-hover:opacity-100"
                            aria-hidden="true"
                          >
                            <span className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#0369A1]" />
                            <span className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-[#0369A1]" />
                            <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#0369A1]" />
                            <span className="absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-[#0369A1]" />
                          </span>

                          <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[10px] font-medium text-[#0F172A] shadow-xs">
                            <Maximize2 className="h-3 w-3 text-[#0284C7]" aria-hidden="true" />
                            <span>Inspect</span>
                          </span>
                        </div>

                        <div className="mt-3">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
                            {photo.category}
                          </p>
                          <p className="font-editorial mt-1 text-base font-bold text-[#0F172A]">
                            {photo.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                            {photo.caption}
                          </p>
                        </div>
                      </button>
                    </article>
                  );
                })}
              </div>

              {/* Editorial HNZ Visuals Facebook Banner */}
              <div className="mt-10 flex flex-col justify-between gap-5 rounded-[14px] border border-[#0284C7]/25 bg-gradient-to-r from-[#E6F4FF] via-[#F2F9FF] to-white p-6 sm:flex-row sm:items-center sm:p-8">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#0369A1]">
                    <span className="creative-glint-dot h-2 w-2 rounded-full" aria-hidden="true" />
                    HNZ Visuals • Official Page
                  </div>
                  <h4 className="font-editorial mt-1.5 text-xl font-bold text-[#0F172A] sm:text-2xl">
                    {HNZ_VISUALS_INTRO.ctaTitle}
                  </h4>
                  <p className="mt-1 max-w-xl text-sm text-[#475569]">
                    {HNZ_VISUALS_INTRO.ctaDescription}
                  </p>
                </div>

                <a
                  href={PROFILE.links.hnzVisuals}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#0F172A] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0369A1]"
                >
                  <span>{HNZ_VISUALS_INTRO.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* 2B. Video Editing — Interactive NLE Cutting Room */}
            <div>
              <div className="mb-8 max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-primary)]">
                  2B / NLE Cutting Room
                </p>
                <h3 className="font-editorial mt-1 text-2xl font-bold text-[var(--text-primary)]">
                  {VIDEO_SHOWCASE_INTRO.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
                  {VIDEO_SHOWCASE_INTRO.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                {/* Primary Active Screening Monitor */}
                <div className="lg:col-span-8">
                  <VideoPreviewCard key={activeVideo.id} item={activeVideo} />
                </div>

                {/* Tactile Timeline Clip Switcher */}
                <div className="editorial-card p-5 lg:col-span-4">
                  <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent-primary)]">
                      Sequence Timeline
                    </span>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      24 FPS • 16:9
                    </span>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    {VIDEO_SHOWCASES.map((clip, idx) => {
                      const isSelected = idx === activeVideoIndex;
                      return (
                        <button
                          key={clip.id}
                          type="button"
                          onClick={() => setActiveVideoIndex(idx)}
                          className={`block w-full cursor-pointer rounded-[8px] border p-3.5 text-left transition-all ${
                            isSelected
                              ? "border-[#0284C7] bg-sky-50/90 shadow-xs"
                              : "border-[var(--border-hairline)] bg-white hover:border-[#0284C7]/50"
                          }`}
                        >
                          <div className="flex items-center justify-between font-mono text-[10px]">
                            <span
                              className={
                                isSelected ? "font-semibold text-[#0369A1]" : "text-[#64748B]"
                              }
                            >
                              {clip.index} • {clip.category}
                            </span>
                            <span className="text-[#475569]">{clip.duration}</span>
                          </div>
                          <p className="font-editorial mt-1 text-sm font-bold text-[#0F172A]">
                            {clip.title}
                          </p>
                          <p className="mt-1 font-mono text-[10px] text-[#64748B]">
                            TC {clip.timecode}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Mini Timeline Visual Bar */}
                  <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                    <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                      Post-Production Suite
                    </p>
                    <p className="font-mono text-xs text-[var(--text-primary)]">
                      Premiere Pro • After Effects • DaVinci Resolve
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 2C. Editorial & Publication Layout Design — Physical Spread Flip-Deck */}
            <div>
              <div className="mb-8 max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-primary)]">
                  2C / Print &amp; Publication Desk
                </p>
                <h3 className="font-editorial mt-1 text-2xl font-bold text-[var(--text-primary)]">
                  {LAYOUT_SHOWCASE_INTRO.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
                  {LAYOUT_SHOWCASE_INTRO.summary}
                </p>
              </div>

              <SpreadFlipDeck
                spreads={LAYOUT_SPREADS}
                onInspect={(index) => setLightboxState({ group: "layouts", index })}
              />
            </div>
          </div>
        </div>
      )}

      {/* Native Modal Dossier for Engineering Projects */}
      <EngineeringDossierModal
        project={dossierProject}
        onClose={() => setDossierProject(null)}
      />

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
