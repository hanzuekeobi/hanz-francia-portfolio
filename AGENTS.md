# AGENTS.md — Design & Engineering Guardrails

This repository contains the personal portfolio for **Hanz Kirby R. Francia** (`Computer Engineering Senior • Visual Storyteller`), built with Next.js (App Router), TypeScript, and Tailwind CSS for Vercel deployment.

All future edits, refactors, and content additions MUST strictly adhere to the design and architectural guardrails below.

---

## 1. Anti-Template Visual Guardrails

- **Daylight "Blue Sky & White Clouds" Foundation:** Always maintain a bright, daylight atmospheric canvas with high-contrast dark ink typography (`#0F172A` / `#0B1324`) that satisfies strict WCAG contrast requirements.
- **No Generic Dark Mode or Neon Gradients:** Never introduce dark slate backgrounds, glowing purple/cyan neon accents, or dark-mode developer boilerplate.
- **No Floating Glassmorphism Blobs:** Never scatter blurred colorful orbs, ambient floating circles, or generic 3D stock illustrations behind sections.
- **No Uniform Bento Grids:** Avoid repetitive 3-column icon cards with Lucide icons stamped on every block. Maintain an asymmetric 12-column editorial magazine grid with varied card spans, crisp hairline rules, monospace technical indexing, and real media frames.
- **Grounded Editorial Copy Only:** Keep all text concrete, factual, and human. Never insert buzzword filler (e.g., *"passionate innovator crafting seamless digital experiences"*).
- **Purposeful Motion Only:** Avoid continuous floating or gratuitous scroll-bounce animations. Transitions must be fast (`250ms–300ms ease`), state-driven, and honor `prefers-reduced-motion`.

---

## 2. Three-State CSS-Variable Mode Architecture

The site transforms across three modes driven by React Context (`src/context/ModeContext.tsx`), synced to `document.documentElement[data-mode]` and the `?mode=` URL query parameter, and styled purely through semantic CSS custom properties in `src/app/globals.css`:

1. **`data-mode="all"` (Balanced Editorial Bridge — Default):**
   - Soft daylight sky canvas (`#F4F8FC`) with subtle top sky wash, crisp `#FFFFFF` editorial cards (`10px` radius, `#D5E3F0` hairline border, soft shadow), cerulean accent (`#0284C7`), slate ink secondary (`#0F172A`).
   - Displays both **Engineering & Software Development** and **Visual Storytelling & Media**.
2. **`data-mode="engineering"` (Formal, Architectural, Crisp):**
   - Architectural paper canvas (`#F9FBFD`) with faint `1px` blueprint grid (`rgba(3, 105, 161, 0.04)`), flat zero-shadow `#FFFFFF` cards (`4px` sharp corners, `#CBD8E6` border), deep cobalt blueprint accent (`#0369A1`), prominent `JetBrains Mono` metadata/dates/tags.
   - Filters the work showcase to Engineering & Software Development.
3. **`data-mode="creative"` (Modern, Restrained Frutiger Aero):**
   - Daylight sky gradient (`linear-gradient(180deg, #D6EEFF 0%, #EFF8FF 42%, #FFFFFF 100%)`) with subtle, static sunlit cloud radial highlights, translucent frosted surfaces (`rgba(255, 255, 255, 0.72)` with `blur(14px) saturate(140%)`), tactile `18px` corners, dual inner-white/outer-sky rims, glossy inset top highlight, luminous sky cyan (`#0EA5E9`) accent, and fresh aqua-emerald (`#10B981`) active badge glints.
   - Filters the work showcase to Visual Storytelling & Media.

---

## 3. Typography & Content Conventions

- **Headings:** `Plus Jakarta Sans` (weights `600`, `700`; `-0.02em` tight tracking).
- **Body:** `Inter` (weights `400`, `500`).
- **Technical Metadata / Dates / Tags:** `JetBrains Mono` (weights `400`, `500`).
- **Centralized Content:** All projects, photos, videos, editorial spreads, credentials, and social links live in `src/data/portfolio.ts`.
- **Optional Links:** Engineering project `repoUrl` and `demoUrl` fields are optional—never render dead or placeholder action buttons when omitted.
- **Native Modals:** Lightbox and video player overlays use native `<dialog>` with `showModal()`, `closedby="any"` (with Safari pointer fallback), and CSS `overscroll-behavior: contain` scroll containment.
