# AGENTS.md — Design & Engineering Guardrails

This repository contains the personal portfolio for **Hanz Kirby R. Francia** (`Computer Engineering Senior • Visual Storyteller`), built with Next.js (App Router), TypeScript, and Tailwind CSS for Vercel deployment.

All future edits, refactors, and content additions MUST strictly adhere to the creative and architectural guardrails below.

---

## 1. Anti-Template & Craft Guardrails

- **Daylight "Blue Sky & White Clouds" Foundation:** Maintain a bright, luminous daylight atmospheric canvas (`#F4F8FC`, `#F9FBFD`, `#D6EEFF → #EFF8FF → #FFFFFF`) with high-contrast dark ink typography (`#0F172A` / `#0B1324`) and intentional full-bleed contrast bands (deep architectural cobalt `#0369A1`, sky-blue `#CBE8FF` hover-inverting rows, crisp `1px` Swiss hairlines).
- **No Generic Dark Mode or Neon Gradients:** Never revert to generic dark-slate developer templates with glowing purple/cyan neon orbs.
- **No Boxed-Card Fatigue:** Never stack repetitive `max-w-6xl` white rounded card grids section after section. Break visual rhythm with full-bleed color-blocked bands, edge-to-edge typography, `1px` Swiss hairline indices, and discipline-native tactile artifacts (physics lanyard, archival desk folder, 35mm contact sheet, NLE timeline monitor, double-page magazine flip-deck).
- **Expressive Editorial Typography:** Pair tight bold geometric sans (`Plus Jakarta Sans`) with expressive serif italics (`Instrument Serif`) for mid-headline tension, grounded body (`Inter`), and crisp technical metadata (`JetBrains Mono`). Load via standard Google Fonts `<link>` tags in `src/app/layout.tsx` (do not use `next/font/google`).
- **Grounded Editorial Copy Only:** Keep all text concrete, factual, and human—zero AI buzzword filler.
- **Purposeful Motion & Accessibility:** Honor `@media (prefers-reduced-motion: reduce)` on all marquees, spring physics, and hover flips.

---

## 2. Three-State CSS-Variable Mode Architecture

Managed by `src/context/ModeContext.tsx`, synced to `document.documentElement[data-mode]` and `?mode=`, and styled through semantic CSS custom properties in `src/app/globals.css`:

1. **`data-mode="all"` (Balanced Editorial Studio — Default):**
   - Daylight sky wash (`#F4F8FC`), crisp editorial sans + *italic serif*, interactive Press Pass lanyard, archival desk folder, full dual-track showcase, and hover-inverting skills band.
2. **`data-mode="engineering"` (Architectural Blueprint Spec Sheet):**
   - Crisp drafting paper (`#F9FBFD`) with `1px` `rgba(3, 105, 161, 0.05)` blueprint grid, sharp `4px` technical geometry, monospace-forward metadata, live `(X, Y)` hero coordinate telemetry, lanyard auto-flipped to the **SLSU CpE Circuit Bench Pass** side, focusing directly on Engineering & Hardware.
3. **`data-mode="creative"` (Restrained Modern Frutiger Aero):**
   - Daylight sky gradient (`linear-gradient(180deg, #D6EEFF 0%, #EFF8FF 42%, #FFFFFF 100%)`) with static sunlit cloud highlights, frosted translucent glass surfaces (`blur(16px) saturate(145%)`), tactile `18px` smooth contours, crisp white inner rims + sky outer borders, `#10B981` aqua-emerald active badge glints, optical camera viewfinder HUD on hover, lanyard auto-flipped to the **HNZ Visuals Press Pass** side, focusing directly on Visual Storytelling & Media.

---

## 3. Content & Native Modal Conventions

- **Centralized Content:** All projects, photos, videos, spreads, skill rows, credentials, and social links live in `src/data/portfolio.ts`.
- **Optional Project Links:** Engineering `repoUrl` and `demoUrl` fields are optional—never render dead buttons when absent.
- **Native Modals:** Project dossiers, photo lightboxes, and video players use native `<dialog>` with `showModal()`, `closedby="any"` (with Safari pointer fallback), and CSS `overscroll-behavior: contain`.
