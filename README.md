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

* **🍏 Optical Liquid Glass Interface:** Tuned glassmorphism (`backdrop-filter`), specular rim reflections, pointer-tracked radial sheen (`LiquidCard`), concentric radii, and physical `0.96` active press feedback.
* **✨ Full 2.5D Parallax Hero:** Transparent portrait cutout floating across multi-plane scroll & pointer depth layers with dual-tone azure/amber lighting matching the subject.
* **💎 GPU-Composited Caustic Backdrop:** Pure `transform3d` drifting radial light fields (`AmbientBackground`) that pause automatically when the browser tab is hidden—replacing heavy SVG mask loops.
* **🔷 Custom Personal Monogram:** Geometric NA ribbon SVG logo (`BrandMark`) used across navigation, footer, and generated app/apple icons.
* **🌐 Internationalization (i18n):** Native multi-language routing (`en` / `id`) powered by `next-intl` with `Plus Jakarta Sans` typography via `next/font/google`.
* **🌓 Dynamic Theme Switching:** FOUC-free Light/Dark toggling with transition suppression so colors never smear.
* **♿️ Accessible & Reduced-Motion Safe:** Full `<MotionConfig reducedMotion="user">` compliance, visible keyboard focus rings, and touch-safe `@media (hover: hover)` gating.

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
