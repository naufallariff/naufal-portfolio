# Portfolio update, December 2026

## Liquid Glass & 2.5D Hero Refactor

The portfolio now uses a cohesive **optical Liquid Glass** visual system powered by `Plus Jakarta Sans` (`next/font/google`), tuned GPU-friendly frosted glass layers, pointer-tracked specular sheen (`LiquidCard`), and a paused-when-hidden caustic backdrop (`AmbientBackground`) replacing the heavy SVG mask animation loops.

The hero features a **full-width 2.5D parallax composition** driven by both damped pointer tracking and scroll depth, using a clean transparent cutout portrait (`public/images/profile/naufal-portrait.webp`, 77.5 KB, replacing the previous JPEG/WebP and raw PNG). A custom geometric **NA ribbon monogram** (`BrandMark`) powers the navbar, footer, `app/icon.tsx`, and `app/apple-icon.tsx`. Unused Next.js starter SVGs in `public/` have been removed.

## Content & Links

The English and Indonesian pages show the completed data annotation and data QA roles, the December 2026 Uwais Telur delivery, and two selected projects with actual WebP screenshots. Contact opens an email directly. ShelfUI (`https://shelfui.pages.dev`) remains a secondary link. The resume download is unavailable while an updated public version is prepared.

Next.js and `eslint-config-next` are pinned to `16.4.5`. Existing project slideshow interaction contracts and reduced-motion accessibility remain enforced.

## Validation

Run `npm test`, `node .agents/content-contract.test.mjs`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` before release.
