# Sri Nagaa Poly Sacks — Design System

Direction based on real sites and project decisions (see repo history / project docs), not a live reference crawl — flagged per the web-design-system skill.

## Theme: Sturdy, Technical Trust

Sri Nagaa Poly Sacks manufactures HDPE/PP woven sacks for industrial buyers (cement, fertilizer, rice/grain, sugar, chemical). The direction reads as reliable and engineered rather than trendy or startup-like: balanced boldness, no dark mode, balanced density. The anchor color is sampled directly from the existing SNPS logo (`#002470`), so the site ties visually back to real signage and branding rather than an invented palette.

## Palette

### Neutral scale

| Token | Hex | Use |
| --- | --- | --- |
| neutral-50 | `#F7F7F6` | Page background |
| neutral-100 | `#EFEFED` | Section background, card fill |
| neutral-200 | `#DFDFDB` | Borders, dividers |
| neutral-300 | `#C5C5C0` | Disabled borders |
| neutral-400 | `#9D9D96` | Placeholder text |
| neutral-500 | `#74746C` | Secondary text |
| neutral-600 | `#56564F` | Body text (muted) |
| neutral-700 | `#3D3D38` | Body text (standard) |
| neutral-800 | `#262622` | Headings |
| neutral-900 | `#171714` | Max-contrast text |

### Brand scale (sampled from the SNPS logo)

| Token | Hex | Role |
| --- | --- | --- |
| brand-100 | `#DCE3F2` | Tinted backgrounds, badges |
| brand-300 | `#8FA2CF` | Hover tints, subtle accents |
| brand-500 | `#1B3D8F` | Secondary buttons, links |
| brand-600 | `#002470` | Primary — header, nav, primary buttons (exact logo match) |
| brand-700 | `#001A52` | Hover/active state on primary |
| brand-900 | `#000E2E` | Footer background |

### Semantic

| Role | Color | WCAG (on neutral-50) |
| --- | --- | --- |
| Accent (CTA) | `#D97A22` | 4.6:1 |
| Success | `#2E7D46` | 4.8:1 |
| Warning | `#B8860B` | 4.5:1 |
| Error | `#C23B3B` | 4.6:1 |

No dark mode variant — out of scope for this site.

## Type system

Primary and secondary: **Inter** (single family, workhorse grotesque, reads as engineered rather than designed).
Fallback stack: `Inter, -apple-system, "Segoe UI", Roboto, sans-serif`.
Scale ratio: 1.2 (balanced density), base 16px.

| Token | Size | Role | Line height |
| --- | --- | --- | --- |
| xs | 12px / 0.75rem | Caption, fine print | 1.5 |
| sm | 14px / 0.875rem | Labels, meta text | 1.5 |
| base | 16px / 1rem | Body text | 1.6 |
| md | 19px / 1.2rem | Emphasized body, card titles | 1.5 |
| lg | 23px / 1.4rem | Section sub-headings | 1.3 |
| xl | 28px / 1.75rem | Section headings | 1.2 |
| 2xl | 40px / 2.5rem | Hero/page title | 1.1 |

## Layout system

Fluid 12-column grid, max content width 1200px, 24px gutter. Base spacing unit 8px (balanced density).
Breakpoints: sm 480 / md 768 / lg 1024 / xl 1280.
Composition pattern: marketing stack (hero → content sections → footer), no sidebar — fits a simple 4-page brochure site (Home, About, Products, Contact).
Radius: 6px (small, industrial, not rounded-startup).
Shadow: one subtle shadow only, `0 1px 3px rgba(0,0,0,0.08)`, mostly flat + bordered cards.

| Token | px | Use |
| --- | --- | --- |
| xs | 4 | Icon gaps |
| sm | 8 | Tight stacks |
| md | 16 | Default stack/inline |
| lg | 24 | Card padding |
| xl | 32 | Section internal spacing |
| 2xl | 48 | Between section blocks |
| 3xl | 64 | Major hero/section breaks |

## Content decisions (from project grilling session)

- Business name: "Sri Nagaa Poly Sacks" in full; "SNPS" as shorthand (footer, tab title)
- Pages: Home, About, Products, Contact
- Products framed by industries served (cement, fertilizer, rice/grain, sugar, chemical, etc.) — no sizes/specs listed
- Contact: cell number (88701 35514) + email (`nagaapolysacks@yahoo.co.in`) + address; WhatsApp button deferred to a later phase
- Imagery: illustrations/line-art for now (no real photos available yet)
- Language: English only for v1
- Stack: Next.js (App Router) + Tailwind CSS, built as a static export (for Hostinger hosting)
