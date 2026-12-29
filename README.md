# DevCraft — Developer Portfolio

A pixel-faithful, fully responsive implementation of the Figma design
[**DevCraft — Home Page**](https://www.figma.com/design/i7crULIC4hPMAa6EqT25jB/Untitled?node-id=1-11)
(1920 × 8702, nine sections).

**Stack:** Next.js 16 (App Router) · TypeScript (strict) · Tailwind CSS v4 · Framer Motion · lucide-react

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
npx tsc --noEmit # type check
```

---

## Sections

| # | Section | Notes |
| --- | --- | --- |
| 1 | Navbar | Glass pill, animated active indicator (`layoutId`), full mobile menu |
| 2 | Hero | Orbiting social ring, concentric avatar rings with pulse, greeting chip, glowing logo orb, About / Crafting Innovation cards |
| 3 | Intro | Badge, 68px gradient headline, dual CTA, infinite logo marquee with edge fades |
| 4 | Services | 4 cards with glowing icon tiles and hover arrow |
| 5 | Expertise | 6 cards with crosshair icon badges |
| 6 | Portfolio | Scroll-snap carousel, floating brand badges, prev/next + dots, `1 / 12` counter |
| 7 | Tools | 3 columns × 7 technology marks |
| 8 | FAQ | Two-column accordion with height animation, one open per column |
| 9 | CTA + Footer | Mirrored purple wash, social row, glowing mark on a hairline |

---

## Design tokens

Extracted from the Figma variables and encoded once in `src/app/globals.css` under `@theme`:

```
brand   #5547EB    brand-deep #0B0B47
ink     #05051A    panel      #050523    card #04041B
fg      #FFFFFF    muted      #B3B3B3    muted-2 #98989A    muted-3 #7E7E81

font: Manrope (400–800)   ·   container 1600px
radii: 10 field · 12 pill · 16 card · 20 panel · 100 orb
```

Reusable surface recipes (`.surface-card`, `.surface-chip`, `.surface-orb`, `.text-gradient`,
`.glow-top`) reproduce the Figma gradients and inset shadows, so no component re-declares them.

Fluid type utilities (`.text-display` … `.text-meta`) clamp between a mobile minimum and the
exact Figma desktop size — 1920px renders at the designed values, smaller screens scale down.

---

## Content

Everything editable lives in `src/data/`:

| File | Contains |
| --- | --- |
| `site.ts` | All section copy, transcribed verbatim from the design |
| `navigation.ts` | Header and footer links |
| `socials.ts` | Social profiles (hero ring + CTA row) |
| `content.ts` | Companies, services, expertise, projects, tool groups, FAQs |

> Social and project links are **placeholders** (`https://twitter.com/` etc.) — replace them
> with the real destinations. Project copy and imagery come from the Figma file.

---

## Assets

```
public/
  images/avatar.png              hero portrait (Figma export)
  images/projects/*.jpg          3 project previews (954×760, cover-cropped)
  images/projects/badge*.png     3 floating brand orbs (264×264, transparent)
  icons/logo-glyph.svg           DevCraft mark (Figma export)
  icons/social/*.svg             8 social marks (Figma exports)
  icons/brands/*.svg             7 company marks (simple-icons + Figma)
  icons/tech/*.svg               21 technology marks (simple-icons + Figma)
  decor/*.svg                    starfield, abstract wash, glow (Figma exports)
```

**Icon sourcing.** Photos, the logo, the social marks and the decorative artwork are the real
Figma exports. Brand and technology marks come from **simple-icons** (the official brand paths,
so they are visually identical) — which gives named, maintainable files instead of ~40 unnamed
SVG exports. Two marks simple-icons no longer ships for trademark reasons, **Slack** and **AWS**,
are the Figma exports. UI glyphs (arrows, plus/minus, service and expertise icons) use
**lucide-react**, matching the design's glyphs.

Two technology slots in the third column were not legible enough in the design to identify with
confidence; they ship as **Redis** and **Docker** — swap them in `src/data/content.ts` if the
original intent was different.

---

## Responsive behaviour

Breakpoints: `xs 420` · `sm 640` · `md 768` · `lg 1024` · `xl 1280` · `2xl 1536` · `3xl 1728`.
Gutters step 20 → 32 → 48 → 64px.

Per breakpoint the layout *changes*, not just scales:

- **Navbar** — full centre pill at `lg+`; below that a compact bar with a scroll-locked,
  focus-trapped mobile menu that closes on Escape or selection.
- **Hero** — the social constellation is positioned in percentages, so the whole ring scales
  with the viewport instead of overflowing; orb and avatar sizes step down at each breakpoint.
- **Services / Expertise / FAQ** — two columns collapse to one.
- **Portfolio** — 3 → 2 → 1 cards per view; the dot count derives from the scroller, so it stays
  correct at every width.
- **Tools** — 3 columns become stacked rows with dividers flipping from vertical to horizontal.
- **Marquee** — edge fades shrink from 394px to 96px so they never swallow the logos on mobile.

Horizontal overflow is prevented globally (`overflow-x: clip` on `body`).

---

## Motion

Framer Motion drives the hero entrance (staggered orbs, scaling avatar), scroll reveals
(`<Reveal />`), the navbar's sliding active indicator, the FAQ height animation and the mobile
menu. CSS keyframes handle the marquee, the avatar pulse ring and the floating project badges.

Every animation is disabled under `prefers-reduced-motion: reduce` — both in CSS and via Framer
Motion's `useReducedMotion`.

---

## Accessibility

Skip link, semantic landmarks and heading order, visible focus rings, `aria-current` on the
active nav item, a focus-trapped and scroll-locked mobile menu, real `aria-expanded` /
`aria-controls` on the accordion, labelled carousel controls with `role="tab"` dots, descriptive
`alt` text, decorative artwork marked `aria-hidden`, and full reduced-motion support.

---

## Before deploying

1. Set `NEXT_PUBLIC_SITE_URL` to the production origin (drives metadata, Open Graph, canonical).
2. Replace the placeholder social and project URLs in `src/data/socials.ts` / `content.ts`.
3. Swap `public/images/avatar.png` for the real portrait if this is a live personal site.

### Vercel

Push to GitHub, import at [vercel.com/new](https://vercel.com/new) (Next.js preset is detected),
add `NEXT_PUBLIC_SITE_URL`, deploy.

---

## Credits

This is a front-end implementation of the Figma design linked above, with demo content ("John Doe").
The design, photos, project images and brand logos belong to their owners.
