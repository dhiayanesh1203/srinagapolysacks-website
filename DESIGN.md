# Sri Nagaa Poly Sacks — Design System

## Theme: Sturdy, Technical Trust

Sri Nagaa Poly Sacks manufactures HDPE/PP woven sacks for industrial buyers (cement, fertilizer, rice/grain, sugar, chemical). The visual direction reads as reliable and engineered rather than startup-like: balanced density, high-contrast light surfaces, and no dark mode.

The primary brand color is sampled directly from the **SNPS** oval logo (`#002470`) so the site ties back to real signage and branding.

> **Logo vs. Business Card Note:** The standalone SNPS logo uses deep navy (`#002470`), whereas the printed business card uses crimson red for display text and dark brown/charcoal for the address bar. The website standardizes on the logo's navy (`#002470`) as the primary brand color and pairs it with a high-contrast industrial amber/rust CTA accent (`#B55D10`) rather than mixing navy and red in the UI.

## Palette

### Neutral scale

| Token | Hex | Use |
| --- | --- | --- |
| `neutral-50` | `#F7F7F6` | Page background |
| `neutral-100` | `#EFEFED` | Section background, card fill |
| `neutral-200` | `#DFDFDB` | Borders, dividers |
| `neutral-300` | `#C5C5C0` | Disabled borders |
| `neutral-400` | `#9D9D96` | Placeholder text |
| `neutral-500` | `#74746C` | Secondary text |
| `neutral-600` | `#56564F` | Body text (muted) |
| `neutral-700` | `#3D3D38` | Body text (standard) |
| `neutral-800` | `#262622` | Headings |
| `neutral-900` | `#171714` | Max-contrast text |

### Brand scale (sampled from the SNPS logo)

| Token | Hex | Role |
| --- | --- | --- |
| `brand-100` | `#DCE3F2` | Tinted backgrounds, badges |
| `brand-300` | `#8FA2CF` | Hover tints, subtle accents |
| `brand-500` | `#1B3D8F` | Secondary buttons, links |
| `brand-600` | `#002470` | Primary — header, nav, primary buttons (exact logo match) |
| `brand-700` | `#001A52` | Hover/active state on primary |
| `brand-900` | `#000E2E` | Footer background |

### Semantic & CTA

| Role | Color | Contrast Note |
| --- | --- | --- |
| Accent (CTA) | `#B55D10` | `>= 4.6:1` with white text (`#FFFFFF`) and on `neutral-50` (`#F7F7F6`) |
| Accent Hover | `#964B0B` | Darker active/hover state for primary CTAs |
| Success | `#2E7D46` | `4.8:1` on `neutral-50` |
| Warning | `#9E6E08` | `>= 4.5:1` on `neutral-50` |
| Error | `#C23B3B` | `4.6:1` on `neutral-50` |

No dark mode variant — out of scope for this site.

## Type system

- **Display / Headings:** **Barlow Condensed** (`600`, `700`) — echoes the bold condensed lettering of the `SNPS` oval mark and gives industrial authority without decorative clutter.
- **Body / UI:** **Inter** (`400`, `500`, `600`) — legible, workhorse grotesque for technical copy, navigation, and forms.
- **Fallback stack:** `Inter, -apple-system, "Segoe UI", Roboto, sans-serif`.
- **Scale ratio:** `1.2` (balanced density), base `16px`, max body measure `65ch–75ch` (`< 80` chars).

| Token | Size | Role | Weight | Line height | Letter spacing |
| --- | --- | --- | --- | --- | --- |
| `xs` | `12px` / `0.75rem` | Caption, fine print | 400 | `1.5` | `0.01em` |
| `sm` | `14px` / `0.875rem` | Labels, meta text, nav | 500 | `1.5` | `0.01em` |
| `base` | `16px` / `1rem` | Body text | 400 | `1.6` | `0` |
| `md` | `19px` / `1.2rem` | Emphasized body, card titles | 600 | `1.4` | `-0.01em` |
| `lg` | `23px` / `1.4rem` | Section sub-headings | 600 | `1.3` | `-0.01em` |
| `xl` | `28px` / `1.75rem` | Section headings | 700 | `1.2` | `-0.015em` |
| `2xl` | `40px` / `2.5rem` | Hero / page title | 700 | `1.1` | `-0.02em` |

### Typographic & Copy Discipline

- Keep headlines in sentence case or clean title case — avoid accenting a single word in a different color/italic.
- Avoid decorative all-caps eyebrows above every section heading and avoid fake `01 / 02 / 03` numbering unless presenting a true sequence.
- Use plain, direct language and active verbs on CTAs (e.g., `"Request a quote"`, `"Call 88701 35514"`).

## Layout & Interaction System

- **Grid:** Fluid 12-column grid, max content width `1200px`, `24px` gutter, base spacing unit `8px`.
- **Breakpoints:** `sm` `480px` / `md` `768px` / `lg` `1024px` / `xl` `1280px`.
- **Composition:** Marketing stack (`header → hero → content sections → footer`), left-aligned by default, no sidebar — fits a 4-page brochure site (`Home`, `About`, `Products`, `Contact`).
- **Radius:** `6px` (small, industrial, not rounded-startup).
- **Elevation:** Flat + `1px solid #DFDFDB` bordered surfaces; one subtle shadow only (`0 1px 3px rgba(0, 0, 0, 0.08)`).
- **Accessibility & States:**
  - Minimum `44px × 44px` tap targets on mobile buttons, nav links, and form controls.
  - Visible keyboard focus ring (`2px solid #002470`, `2px` offset) on all interactive elements.
  - Respect `prefers-reduced-motion`; use motion only to confirm user actions.

| Token | px | Use |
| --- | --- | --- |
| `xs` | `4` | Icon gaps |
| `sm` | `8` | Tight stacks |
| `md` | `16` | Default stack/inline |
| `lg` | `24` | Card padding |
| `xl` | `32` | Section internal spacing |
| `2xl` | `48` | Between section blocks |
| `3xl` | `64` | Major hero/section breaks |

## Business & Content Decisions

- **Business name:** `"Sri Nagaa Poly Sacks"` in full; `"SNPS"` as shorthand (logo mark, footer, tab title).
- **Tagline:** `"Mfrs : HDPE / PP Plastic Woven Sacks"`
- **Primary contact:** `R.V. Muthukumar`
- **Phone (Cell):** `88701 35514`
- **WhatsApp:** `94438 30767` *(WhatsApp button deferred to a later phase)*
- **Email:** `nagaapolysacks@yahoo.co.in`
- **Address:** `A 56, Madurai Automobile Co-operative Industrial Estate, Kappalur, MADURAI - 625 008.`
- **Pages:** `Home`, `About`, `Products`, `Contact`
- **Products:** Framed by industries served (cement, fertilizer, rice/grain, sugar, chemical, etc.) — no sizes/specs listed in v1.
- **Imagery:** Illustrations/line-art for v1 (no real factory/product photos available yet).
- **Language:** English only for v1.
- **Stack:** Next.js (App Router) + Tailwind CSS, built as a static export (for Hostinger hosting).

## Implemented Applications & Finishes

- **11 Core Bag Applications (`src/data/catalog.ts`):** Flour Mill Bags, Rice Bags, Millets Packing Bags, Fried Gram Bags, Cattle Feed Bags, Fertilizer Bags, Chemical Bags, SEM Powder Bags, Rubber Bags, Rubber Balls Packaging, and Textile Bags.
- **3 Woven Finishes (`src/components/BagFinishPreview.tsx`):** PP Woven Laminated, PP Woven Unlaminated, and Multicolor Printed Woven.
- **Brand Mark (`src/components/SnpsLogo.tsx`):** Fisheye-contoured vector oval mark matching the physical `#002470` SNPS stamp.
- **Surface Texture (`src/app/globals.css`):** Subtle `.bg-woven-light` and `.bg-woven-dark` cross-hatch patterns referencing woven polypropylene fabric.

## Factory Photography Checklist (For Real Imagery Replacement)

1. **Wide Factory & Exterior:** Kappalur plant signage, circular weaving looms in operation, baled inventory stacks.
2. **Finish Macro Shots:** Close-ups of unlaminated weave texture, laminated moisture-barrier sheen, and multicolor printed sacks.
3. **11 Individual Product Shots:** Clean, consistent flat-lay or upright filled bags for each application.
4. **Process & Dispatch:** Tape extrusion spools, bottom stitching seams, and lorry/tempo dispatch loading.


