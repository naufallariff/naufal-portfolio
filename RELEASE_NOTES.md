# Portfolio update, December 2026

## Visual & Motion System

- **3D Wireframe Terrain Canvas (`AmbientBackground.tsx`):** Lightweight pure 2D HTML5 `<canvas>` projection creating flowing spatial LiDAR-style elevation ridges, adaptive in both light and dark modes, with tab-visibility pause and `prefers-reduced-motion` support.
- **Unified Apple Liquid Glass:** Tuned `backdrop-filter: blur(10px) saturate(145%)` with specular edge highlights and subtle film grain across every card, control, dropdown, and modal for smooth 60fps scrolling.
- **Draggable Liquid Droplet Switchers (`NavBar.tsx` & `LiquidTabs.tsx`):** Smooth spring-stretched droplet navigation with smart hide/show scroll behavior and magnetic scroll lock (`scrollLockUntilRef`).
- **Mobile One-Hand Ergonomics:** Added a bottom thumb-zone `MobileDock`, zero-scrollbar 4-column `Capabilities` tabs, native free continuous horizontal scroll on `Work History` and `Selected Work` card tracks, and mandatory 1-image snap inside project preview slideshows.
- **Custom Brand Identity:** Modern fluid **N** ribbon monogram in `BrandMark.tsx`, `app/icon.tsx`, `app/apple-icon.tsx`, and `app/[locale]/opengraph-image.tsx`.

## Content, Links & CV Downloads

- **Bilingual Copywriting:** Refined English (clear A2 level, client-focused, zero em-dashes) and Indonesian (natural humanized style following `bahasa-inti` / `humanizer-indonesia`). Grounded in owner-verified facts: annotation Feb-Sep 2026, Data QA May-Sep 2026, Uwais Telur handed over December 2026 (one project, three deliverables: offline Tauri/Rust POS, bilingual product website, release page), English B1-B2, up to 20 hours/week remote capacity.
- **Public CVs:** Two lightweight static PDFs (~194 KB each) served from `public/docs/naufal-arif-web-cv.pdf` and `public/docs/naufal-arif-data-qa-cv.pdf`.
- **ShelfUI Link:** Updated secondary link and creator attribution to `https://shelfui.pages.dev`.

## Verification

Run `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
