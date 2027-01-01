# Glossary — Sri Nagaa Poly Sacks (SNPS)

Shared vocabulary covering both **PP/HDPE woven sack manufacturing** and the **web engineering / design system** used in this repository.

## Manufacturing & Packaging Terms

- **HDPE (High-Density Polyethylene):** A strong, rigid thermoplastic polymer extruded into flat tapes and woven into heavy-duty industrial sacks.
- **PP (Polypropylene):** Lightweight, high-tensile thermoplastic polymer widely used for woven sacks across flour, grain, fertilizer, chemical, and textile packaging.
- **PP Woven Unlaminated:** Classic open-weave polypropylene fabric that allows natural airflow while maintaining high load-bearing strength (ideal for rice, paddy, rubber sheets, and textile bales).
- **PP Woven Laminated:** Woven PP fabric extrusion-coated with a thin polymer film layer to create a moisture barrier and prevent fine-powder sifting (ideal for flour, SEM powder, fried gram, and fertilizers).
- **Multicolor Printed Woven:** Woven sacks printed with multi-color flexographic inks for clear brand logos, product grades, weight details, and retail/wholesale visibility.
- **Circular Weaving:** The loom process that weaves extruded PP/HDPE tapes into seamless tubular fabric rolls.
- **SEM Powder:** Fine mineral/construction powder requiring sift-proof laminated woven containment.
- **Flour Mill Bags:** Woven sacks tailored for atta, maida, semolina, and commercial mill output.
- **Cattle Feed Bags:** Heavy-load woven sacks built for pelleted animal feed, bran, and oilcake.
- **Millets Packing & Fried Gram Bags:** Food-grade woven packaging engineered for regional millets, pulses, and roasted gram.

## Design System & Web Engineering Terms

- **Design Tokens (`@theme inline`):** Named CSS variables in `src/app/globals.css` (e.g., `--color-brand-600: #002470`, `--color-accent: #b55d10`) that guarantee consistent colors and typography across every component.
- **WCAG AA Contrast:** Web Content Accessibility Guidelines minimum contrast standard (`>= 4.5:1` for normal text) verified on all buttons, links, and surface combinations.
- **`@layer base`:** Tailwind CSS v4 cascade layer used for base element rules (`body`, `h1–h4`) so utility classes like `text-white` always take precedence over default element styles.
- **Static Export (`output: "export"`):** Next.js build mode that pre-renders every route (`/`, `/products`, `/about`, `/contact`) into static HTML/CSS/JS files ready for Hostinger hosting.
- **App Router:** Next.js file-system router under `src/app/` where each folder's `page.tsx` defines a route.
- **`prefers-reduced-motion`:** Browser accessibility setting respected in `globals.css` so animations and transitions disable automatically for motion-sensitive users.
- **Focus Ring (`focus-visible`):** Visible `#002470` or `#FFFFFF` outline shown during keyboard navigation (`Tab`) for accessibility.
