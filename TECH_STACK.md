# Technology Stack & Architecture — Sri Nagaa Poly Sacks (SNPS)

This document records the languages, frameworks, styling system, and build setup used for the **Sri Nagaa Poly Sacks** website.

## Core Languages & Frameworks

- **TypeScript (`5.x`):** Primary application language for strict type safety across product data (`src/data/catalog.ts`), UI components, and Next.js routes.
- **React (`19.x`) & Next.js (`16.5.3`, App Router):** Component-based UI framework using the `src/app/` directory for route-based code splitting and metadata management.
- **Tailwind CSS (`4.x` with `@tailwindcss/turbopack`):** Utility-first CSS configured via CSS-first `@theme inline` tokens and `@layer base` rules in `src/app/globals.css`.

## Static Hosting & Deployment Setup

- **Static Export (`output: "export"`):** Configured in `next.config.ts` with `images: { unoptimized: true }` so `npm run build` produces pure static HTML/CSS/JS files in `out/` for **Hostinger** or any static web server.
- **No Backend Database Required:** Product catalog (`src/data/catalog.ts`) is statically bundled; quote inquiries route directly to phone (`tel:+918870135514`) and email (`mailto:nagaapolysacks@yahoo.co.in`).

## Project Structure

```text
src/
├── app/
│   ├── about/page.tsx       # About SNPS & Kappalur Industrial Estate details
│   ├── contact/page.tsx     # Factory contact info & interactive quote form
│   ├── products/page.tsx    # Full 11-industry catalog + interactive finish comparison
│   ├── globals.css          # Tailwind v4 @theme tokens, woven texture, @layer base
│   ├── layout.tsx           # Root HTML shell, Barlow Condensed & Inter fonts, Header/Footer
│   └── page.tsx             # Home landing page (Hero, Metrics, Finish Preview, Catalog, Process)
├── components/
│   ├── BagFinishPreview.tsx # Interactive Laminated / Unlaminated / Multicolor visualizer
│   ├── MotionReveal.tsx     # IntersectionObserver scroll-reveal respecting reduced motion
│   ├── ProductCatalog.tsx   # Client-side filterable catalog across 11 applications
│   ├── SectorIcons.tsx      # Bespoke geometric SVG icons
│   ├── SiteFooter.tsx       # Footer with Kappalur, Madurai address & contact links
│   ├── SiteHeader.tsx       # Sticky responsive header with mobile drawer
│   └── SnpsLogo.tsx         # Fisheye-contoured vector SNPS oval mark
└── data/
    └── catalog.ts           # Typed product catalog & finish specifications
```

## Tooling & Commands

- `npm run dev` — Start local Turbopack development server (`http://localhost:3000`).
- `npm run build` — Run TypeScript type checks and build static export into `out/`.
- `npm run lint` — Run ESLint (`eslint-config-next`).
