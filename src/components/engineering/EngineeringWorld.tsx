"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy, X } from "lucide-react";
import {
  EDUCATION_CERTIFICATIONS,
  ENGINEERING_PROJECTS,
  PROFILE,
  RECOGNITION_LEADERSHIP,
  type EngineeringProject,
} from "@/data/portfolio";

function SystemSpecModal({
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
      className="portfolio-dialog font-eng"
    >
      {project && (
        <div className="bg-white">
          <div className="flex items-start justify-between gap-4 border-b border-[#E3EAF2] px-6 py-5">
            <div>
              <p className="font-eng-mono text-xs text-[#64748B]">
                {project.index} · {project.date}
              </p>
              <h1 id={titleId} className="mt-1 text-xl font-semibold tracking-[-0.02em] text-[#0F172A]">
                {project.title}
              </h1>
            </div>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close project details"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#D8E2EC] text-[#0F172A] transition-colors hover:border-[#0369A1] hover:text-[#0369A1]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="p-6 sm:p-8">
            <div className="overflow-hidden rounded-[4px] border border-[#E3EAF2] bg-[#F7FAFD]">
              <img
                src={project.imageSrc}
                alt={project.imageAlt}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#334155]">
              {project.architectureNote}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3EAF2] pt-5">
              <p className="font-eng-mono text-xs text-[#526071]">
                {project.stack.join(" · ")}
              </p>

              {hasLinks && (
                <div className="flex items-center gap-4">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-eng-mono text-xs font-medium text-[#0369A1] hover:underline"
                    >
                      <span>Source</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-eng-mono text-xs font-medium text-[#0F172A] hover:text-[#0369A1] hover:underline"
                    >
                      <span>Live</span>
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

export function EngineeringWorld() {
  const [selectedProject, setSelectedProject] = useState<EngineeringProject | null>(null);
  const [copied, setCopied] = useState(false);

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

  return (
    <div className="eng-paper-canvas font-eng min-h-dvh text-[#0F172A]">
      {/* Quiet Sticky Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#E3EAF2] bg-[#FAFBFD]/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-4 px-6 sm:px-10">
          <Link
            href="/"
            className="text-sm font-semibold tracking-[-0.02em] text-[#0F172A] transition-colors hover:text-[#0369A1]"
          >
            {PROFILE.shortName}
          </Link>

          <nav aria-label="Engineering navigation" className="flex items-center gap-5 sm:gap-7">
            <a
              href="#systems"
              className="hidden text-xs font-medium text-[#526071] transition-colors hover:text-[#0F172A] sm:inline"
            >
              Systems
            </a>
            <a
              href="#record"
              className="hidden text-xs font-medium text-[#526071] transition-colors hover:text-[#0F172A] sm:inline"
            >
              Record
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#526071] transition-colors hover:text-[#0F172A]"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <Link
              href="/creatives"
              className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#D8E2EC] bg-white px-3 py-1 font-eng-mono text-xs text-[#0F172A] transition-colors hover:border-[#0369A1] hover:text-[#0369A1]"
            >
              <span>Creatives</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 sm:px-10">
        {/* Generous Negative-Space Minimalist Hero */}
        <section className="pt-20 pb-24 sm:pt-28 sm:pb-32">
          <p className="font-eng-mono text-xs text-[#64748B]">{PROFILE.degree}</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#0F172A] sm:text-5xl">
            {PROFILE.name}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569]">
            {PROFILE.engineeringOneLiner}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 font-eng-mono text-xs font-medium text-[#0369A1] underline-offset-4 hover:underline"
            >
              <span>{PROFILE.email}</span>
              {copied ? (
                <span className="inline-flex items-center gap-1 text-[#059669]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </span>
              ) : (
                <Copy className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              )}
            </button>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#334155] transition-colors hover:text-[#0369A1]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#334155] transition-colors hover:text-[#0369A1]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <span className="sr-only" aria-live="polite">
            {copied ? `Copied ${PROFILE.email}` : ""}
          </span>
        </section>

        {/* Selected Systems — Concise Hairline Index */}
        <section id="systems" className="border-t border-[#E3EAF2] py-20 sm:py-24">
          <div className="mb-10 flex items-baseline justify-between">
            <h2 className="font-eng-mono text-xs uppercase tracking-[0.12em] text-[#64748B]">
              Selected Systems
            </h2>
            <span className="font-eng-mono text-xs text-[#94A3B8]">05</span>
          </div>

          <ol className="divide-y divide-[#E3EAF2] border-y border-[#E3EAF2]">
            {ENGINEERING_PROJECTS.map((project) => (
              <li key={project.id}>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="group grid w-full cursor-pointer grid-cols-1 gap-2 py-7 text-left transition-colors sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-eng-mono text-xs text-[#94A3B8] sm:col-span-1">
                    {project.index}
                  </span>

                  <div className="sm:col-span-9">
                    <h3 className="text-base font-semibold tracking-[-0.015em] text-[#0F172A] transition-colors group-hover:text-[#0369A1] sm:text-lg">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#526071]">{project.oneLiner}</p>
                    <p className="font-eng-mono mt-3 text-[11px] text-[#64748B]">
                      {project.stack.join(" · ")}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:col-span-2 sm:justify-end sm:gap-2">
                    <span className="font-eng-mono text-xs text-[#64748B]">
                      {project.date}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#94A3B8] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0369A1]"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </li>
            ))}
          </ol>
        </section>

        {/* Compact Two-Column Record */}
        <section id="record" className="py-20 sm:py-24">
          <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-14">
            {/* Recognition & Leadership */}
            <div>
              <h2 className="font-eng-mono mb-8 text-xs uppercase tracking-[0.12em] text-[#64748B]">
                Recognition &amp; Leadership
              </h2>
              <ol className="space-y-6">
                {RECOGNITION_LEADERSHIP.map((item) => (
                  <li key={item.id} className="border-b border-[#E3EAF2] pb-5 last:border-b-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-sm font-semibold text-[#0F172A]">{item.title}</p>
                      <span className="font-eng-mono shrink-0 text-[11px] text-[#64748B]">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#526071]">{item.organization}</p>
                    {item.note && (
                      <p className="mt-1.5 text-xs text-[#64748B]">{item.note}</p>
                    )}
                  </li>
                ))}
              </ol>
            </div>

            {/* Education & Credentials */}
            <div>
              <h2 className="font-eng-mono mb-8 text-xs uppercase tracking-[0.12em] text-[#64748B]">
                Education &amp; Credentials
              </h2>
              <ol className="space-y-6">
                {EDUCATION_CERTIFICATIONS.map((item) => (
                  <li key={item.id} className="border-b border-[#E3EAF2] pb-5 last:border-b-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-sm font-semibold text-[#0F172A]">{item.title}</p>
                      <span className="font-eng-mono shrink-0 text-[11px] text-[#64748B]">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#526071]">{item.organization}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Quiet Single-Line Footer */}
        <footer className="flex flex-col items-start justify-between gap-3 border-t border-[#E3EAF2] py-10 font-eng-mono text-xs text-[#64748B] sm:flex-row sm:items-center">
          <span>{PROFILE.location}</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="cursor-pointer text-[#0F172A] transition-colors hover:text-[#0369A1]"
            >
              {copied ? "Copied email" : PROFILE.email}
            </button>
            <Link href="/creatives" className="text-[#0369A1] hover:underline">
              Switch to Creatives →
            </Link>
          </div>
        </footer>
      </main>

      <SystemSpecModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
