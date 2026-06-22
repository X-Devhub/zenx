# ZenX Elegant Portfolio System

A premium, production-ready digital portfolio and personal identity system custom-designed for **ZenX**, a Computer Science student, UI designer, video editor, and multi-disciplinary creative professional from Nepal.

Built with **Next.js 15 (App Router)**, **TypeScript Typesaving**, **Tailwind CSS v4**, **Framer Motion Integration**, and lazy-initialized **Resend Email API handlers**.

---

## 🎨 Visual Aesthetics & Design Core

This system implements high-contrast dark visual components inspired by modern Vercel, Linear, and Apple brand aesthetics:

- **Theme Engine**: Unified near-black deep canvas (`#0A0A0A`) with frosted glassmorphic card overlays, custom gradients, and 0.05 opacity borders for visual luxury.
- **Micro-Animations**: Custom spring-interpolated trailing cursors, top-scroll progress indicators, interactive scale lifts, and typewriter animations.
- **Aesthetic Overlays**: Dynamic vector mesh profiles, dot-grid alignments, and visual noise canvas overlays.

---

## 🛠️ Technological Stacks

- **Framework**: [Next.js v15.4](https://nextjs.org) with Standalone deployment optimizations.
- **Shorthand Styling**: [Tailwind CSS v4.1](https://tailwindcss.com) mapping deep `@theme` properties directly.
- **Animations Engine**: [Framer Motion v12](https://motion.dev) controlling entry state lists, tabs, and filters.
- **Icons Vector**: [Lucide React](https://lucide.dev) supplying crisp UI indicators.
- **SMTP Handling**: [Resend Email SDK](https://resend.com) executing client contact form submissions.

---

## 📂 Project Architecture

```txt
/
├── app/                  # App Router views & modules
│   ├── api/contact/      # Full-stack SMTP API routing handler
│   ├── globals.css       # Tailwind v4 configuration & utility definitions
│   ├── layout.tsx        # SEO configurations & Google Inter/JetBrains fonts mapping
│   ├── page.tsx          # Portfolios routing center
│   └── not-found.tsx     # Customized brand 404 coordinates mapping
├── components/           # Reusable UI component slices
│   ├── loading-screen.tsx# Introductory monogram loader
│   ├── custom-cursor.tsx # Spring pointer indicator
│   ├── navbar.tsx        # Intersection-monitored fixed header
│   ├── hero-section.tsx  # Interactive wordmark covers
│   ├── about-section.tsx # Detailed profile sheets
│   ├── skills-section.tsx# Core skills categorizations
│   ├── projects-section.tsx# Filterable projects grid
│   ├── experience-section.tsx# Chronological timeline axis
│   ├── education-section.tsx# Dual academic monitors
│   ├── certifications-section.tsx# verified certified badges
│   ├── contact-section.tsx# Contact form dispatcher
│   └── footer.tsx        # Copyrights and nav maps
├── lib/                  # Helper utilities and constants
│   ├── constants.ts      # Strictly-typed project datasets
│   └── utils.ts          # Styles merging utilities (clsx/tailwind-merge)
├── public/               # Public files
│   ├── robots.txt        # Web crawlers guidelines
│   └── sitemap.xml       # Index coordinates mapping
```

---

## 🚀 Setup & Execution

### 1. Prerequisites

Verify you have standard [Node.js (v18+)](https://nodejs.org) and [NPM / Bun](https://bun.sh) installed.

### 2. Installations

Clone your repository and install dependencies:

```bash
npm install
```

### 3. Setting Environment Variables

Create a `.env.local` file inside the root directory:

```env
# Contact Form Dispatcher Integration
RESEND_API_KEY="re_your_api_key_here"
```

### 4. Running Development Servers

Fire up the Next.js development engine:

```bash
npm run dev
```

The application is hosted locally on **[http://localhost:3000](http://localhost:3000)**.

### 5. Compiling Production Builds

Build a performance-optimized release:

```bash
npm run build
npm run start
```
