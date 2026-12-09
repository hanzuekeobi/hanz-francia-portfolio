# AGENTS.md — Dual-World Design & Engineering Guardrails

This repository contains the personal portfolio for **Hanz Kirby R. Francia** (`Computer Engineering Senior · Visual Media`), built with Next.js (App Router), TypeScript, and Tailwind CSS for Vercel deployment.

All future edits MUST strictly preserve the **two-world separation**, **less-is-more negative space**, **brutal text economy**, and **non-cliché typography** defined below.

---

## 1. Core Architectural Principle: Full Two-World Separation

There is **no `"All"` mode**. Engineering and Visual Media are fully separated into dedicated App Router experiences joined by a quiet entry portal:

1. **`/` — Minimalist Gateway Portal:** Generous negative space on a serene daylight canvas (`#F7FAFD`), Hanz's name, one ultra-short descriptor, and two contrasting tactile doors (`Engineering` and `Creatives`).
2. **`/engineering` — Pure Minimalist Engineering:** Swiss restraint, generous margins and whitespace (`max-w-4xl`), crisp daylight paper (`#FAFBFD`), high-contrast `#0F172A` ink, single deep cobalt `#0369A1` accent, `1px` hairline rows, zero tickers/marquees/lanyards/docks/floating noise. Concise 1-line project entries open clean native `<dialog>` Spec Sheets on click.
3. **`/creatives` — Sunlit Studio Desk & `HNZ Studio OS`:** Zero-scroll desktop diorama (`100dvh`) blending `louieaniez.com`'s tactile desk + OS window playfulness with `jsxcreatives.com/home/`'s zero-paragraph thumbnail shelves and progressive-disclosure modals—set inside Hanz's daylight **"blue sky & white clouds"** / restrained Frutiger Aero aesthetic. Keep ONLY 4 desktop icons (`Photos`, `Reels`, `Spreads`, `About.txt`) and ONLY 3 uncluttered desk props (35mm Camera, Handwritten Sticky Note, Spiral Sketchbook).

---

## 2. Negative Space, Text Economy & Banned AI Clichés

- **Less Is More:** Protect empty breathing room around every block, icon, and desk prop. Never stack repetitive boxed card grids or competing motion gimmicks.
- **Brutal Text Economy:** Engineering project rows get **Title + 1 short sentence (≤ 14 words)** at rest. Media thumbnails get **pure visual frames (optional tiny code/title)** with zero resting paragraphs; details open only inside clean modals.
- **Banned AI-Cliché Fonts:** Never re-introduce `Inter`, `JetBrains Mono`, `Playfair Display`, `Plus Jakarta Sans`, `Instrument Serif`, or `Space Grotesk`.
- **Approved Font Stack (loaded via Google Fonts `<link>` in `src/app/layout.tsx`, never `next/font/google`):**
  - Engineering: **`IBM Plex Sans`** (`400`, `500`, `600`) + **`IBM Plex Mono`** (`400`, `500`)
  - Creatives: **`Bricolage Grotesque`** (`500`, `600`, `700`) + **`Courier Prime`** (`400`, `700`) + **`Caveat`** (`500`, `600` for physical paper props)

---

## 3. Content & Native Modal Conventions

- **Centralized Content:** All projects, media entries, credentials, and external links live in `src/data/portfolio.ts`.
- **Optional Project Links:** Engineering `repoUrl` and `demoUrl` fields are optional—never render dead buttons when omitted.
- **Native Modals:** All spec sheets, photo lightboxes, video players, sticky notes, and sketchbooks use native `<dialog>` with `showModal()`, `closedby="any"` (with Safari pointer fallback), and CSS `overscroll-behavior: contain`.
