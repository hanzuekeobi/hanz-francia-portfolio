# Media Drop-In Guide

Replace any editorial placeholder plate with your real screenshots, photographs, video reels, publication spreads, or resume PDF by dropping files into the corresponding folders under `public/` and updating paths in `src/data/portfolio.ts`.

## 1. Resume PDF
- Place your resume at: `public/resume.pdf` (automatically linked by the Navbar `Resume ↗` button).

## 2. Engineering Project Screenshots (`public/projects/`)
Update `imageSrc` (and optionally add `repoUrl` / `demoUrl`) in `ENGINEERING_PROJECTS` inside `src/data/portfolio.ts`:
- `public/projects/quezelco-solar-microgrids.png`
- `public/projects/tayabas-drrm.png`
- `public/projects/fantasy-bookfinds.png`
- `public/projects/k-chingu.png`
- `public/projects/chemskill-hardware.png`

## 3. Press Pass Portrait & HNZ Visuals Photography (`public/photos/`)
Update `portraitSrc` (for the interactive Press Pass lanyard) and `PHOTO_GALLERY` entries inside `src/data/portfolio.ts`:
- `public/photos/hanz-portrait.jpg` *(Press Pass lanyard portrait)*
- `public/photos/hnz-campus-beat.jpg`
- `public/photos/hnz-candid-portrait.jpg`
- `public/photos/hnz-event-stage.jpg`
- `public/photos/hnz-quezon-daylight.jpg`
- `public/photos/hnz-editorial-feature.jpg`

## 4. Video Showcases (`public/videos/`)
Add compressed web-ready `.mp4` files (720p/1080p H.264) and poster thumbnails into `public/videos/`, then set `posterSrc` and `videoSrc` in `VIDEO_SHOWCASES` inside `src/data/portfolio.ts` to activate silent hover previews and full modal video playback.

## 5. Editorial & Publication Layout Spreads (`public/layouts/`)
Drop high-resolution spread mockups into `public/layouts/` and update `LAYOUT_SPREADS` inside `src/data/portfolio.ts`:
- `public/layouts/spark-feature-spread.png`
- `public/layouts/spark-cover-folio.png`
- `public/layouts/commissioned-booklet.png`
