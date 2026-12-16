# ⚡️ Personal Portfolio — Muhammad Naufal Arif

[![Next.js](https://img.shields.io/badge/Next.js-16.4.5-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-14-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

A high-performance, fluid, and responsive personal portfolio web application designed with **Apple-inspired UI/UX principles**, hardware-accelerated ambient animations, and multi-language support.

**Live Demo:** [https://naufalarif.vercel.app/en](https://naufalarif.vercel.app/en)

---

## ✨ Key Features

* **🍏 Optical Liquid Glass Interface:** Unified translucent glassmorphism (`backdrop-filter: blur(10px) saturate(145%)`), specular highlights, pointer-tracked radial sheen (`LiquidCard`), magnetic CTAs (`MagneticButton`), and tactile press feedback.
* **🏔️ 3D Wireframe Terrain Canvas:** Lightweight pure 2D HTML5 `<canvas>` elevation mesh (`AmbientBackground`) inspired by spatial LiDAR contours, adaptive to light/dark themes, paused on hidden tabs and reduced motion.
* **✨ 2.5D Cutout Hero & Kinetic Type:** Seamless transparent WebP portrait cutout (`naufal-portrait-v2.webp`) with scroll/pointer depth parallax and staggered masked headline entrance.
* **💧 Draggable Liquid Navigation:** Smart hide/show floating capsule (`NavBar`) with draggable water-droplet indicator (`LiquidTabs`), velocity-reactive marquee (`VelocityMarquee`), and contextual desktop cursor pill (`LiquidCursor`).
* **📱 One-Hand Mobile Ergonomics:** Bottom thumb-zone dock (`MobileDock`), zero-scrollbar 4-column services grid, native free continuous card scrolling on `Work History` and `Selected Work`, and mandatory 1-image snap inside project preview slideshows.
* **🔷 Custom Personal Monogram:** Modern fluid **N** ribbon logo (`BrandMark`) across navigation, footer, `app/icon.tsx`, `app/apple-icon.tsx`, and `opengraph-image.tsx`.
* **📄 Lightweight Public CVs:** Two static PDF downloads (~194 KB each) for Web Builder and Data Annotator roles inside `public/docs/`.
* **🌐 Internationalization (i18n):** Native `en` (clear A2 level) / `id` (natural humanized copy) routing via `next-intl` with `Plus Jakarta Sans` typography.

---

## 🛠️ Tech Stack

### Core Framework & Logic
* **Framework:** Next.js (App Router)
* **Language:** TypeScript (`strict: true`)
* **Localization:** `next-intl`
* **Theme Management:** `next-themes`

### Styling & Animation
* **Styling Engine:** Tailwind CSS v4 (`@theme` token configuration)
* **Animation Engine:** Framer Motion (Spring physics & MotionValues)
* **Icons:** Lucide React

---

## 📁 Project Structure

```text
naufal-portfolio/
├── app/
│   ├── [locale]/          # Next-intl localized route handlers
│   │   ├── layout.tsx     # Root layout with Theme & Intl Provider
│   │   └── page.tsx       # Main landing page composition
│   └── globals.css        # Tailwind CSS v4 setup & custom utilities
├── components/
│   ├── ui/                # Reusable UI primitives (NavBar, AmbientBackground)
│   ├── sections/          # Page sections (Hero, Timeline, ProjectSlider, Stack, Contact)
│   └── ThemeProvider.tsx  # Theme context wrapper
├── messages/              # i18n translation dictionaries
│   ├── en.json            # English translations
│   └── id.json            # Indonesian translations
├── public/                # Static assets & images
├── LICENSE                # MIT License
└── package.json

```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed locally:

* **Node.js:** `>= 20.9.0` (Use a supported Node.js release)
* **Package Manager:** `pnpm` / `npm` / `yarn`

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/naufallariff/naufal-portfolio.git
cd naufal-portfolio

```


2. **Install dependencies:**
```bash
npm install
# or
pnpm install

```


3. **Run the development server:**
```bash
npm run dev
# or
pnpm dev

```


4. **Open in browser:**
Navigate to [http://localhost:3000](http://localhost:3000) to view the project.

---

## 🏗️ Production Build

To build the application for production deployment:

```bash
npm run build
npm run start

```

---

## 📄 License

This project is open-source under the terms of the [MIT License](https://www.google.com/search?q=LICENSE).

---

## 📬 Contact & Connect

* **Author:** Muhammad Naufal Arif
* **LinkedIn:** [linkedin.com/in/muhammadnaufalarif](https://www.linkedin.com/in/muhammadnaufalarif/)
* **Instagram:** [@naufalariff_09](https://www.google.com/search?q=https://www.instagram.com/naufalariff_09/)
* **Location:** Tangerang, Indonesia

## Content and release checks

See [release notes](RELEASE_NOTES.md) for the current content and asset scope. Run `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` before release.
