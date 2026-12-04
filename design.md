# Plexia design system (locked)

This file fixes the system the site is built in. New pages follow it; changing it is a decision, not a side effect.

## What the site is

Plexia is a **fictional digital agency**: a portfolio project by Abdeljalil Rajli. The site is built like a real agency site (work, services, about, contact). The projects it shows are Abdeljalil's own design work: two self-initiated products (TalentScore, NestLux) and five brand identities from his Behance (Cortex IT, Le Palais d'Aya, Wire Up, Hayve, Aquilla). The footer, the FAQ, every case study and the About page say so plainly, and that Plexia had no part in them.

## Honesty rules (never break)

- No invented metrics, results, testimonials or client logos. Case studies describe a challenge, an approach and what was made, never outcomes.
- No project is presented as a Plexia commission. Each case study ends with a credit note (`creditNote` in `projects.js`): self-initiated for the products; designer and co-designer, first published on Behance, for the identities.
- **Images are never cropped.** `Shot` gives every frame its image's own `w / h`; motion moves whole images (lift, drift) and never scales them inside a mask.
- The contact form never claims to have sent anything it did not send.

## Tokens

All colour and type goes through `app/styles/tokens.css`. No literal colours or font families elsewhere.

- Site: dark by default (`--color-paper` `oklch(24% 0.006 190)`, accent teal `oklch(79% 0.135 180)`), light mode under `[data-mode="light"]`.
- Brand swatches: `--brand-teal`, `--brand-teal-deep`, `--brand-cyan`, `--brand-cyan-deep`, `--brand-shadow`, `--brand-paper`, and `--step-1` to `--step-5` for the flattened logo gradient.
- Each project has its own palette tokens (`--ts-*`, `--nl-*`, `--cx-*`, `--pa-*`, `--wu-*`, `--hy-*`, `--aq-*`), used only for its frame tone, palette board and type board.

## Type

- Display: Unbounded Variable, weight 450, standing in for ND Gambit (no web licence). Headings only. Hero size `--text-hero`.
- Body: Switzer 400 and 600, from Fontshare.
- Labels are body face, a step smaller, sentence case, untracked.

## Layout

- Container 1440 px, gutters 64 / 24 / 16 px (desktop / 60 rem / 40 rem). Responsive tokens live in `tokens.css`, unlayered.
- One primary button (`.btn`, accent pill), one quiet button (`.btn-quiet`).
- One teal field band per page at most.
- **One closing call to action per page**: the footer's marquee band. Pages never end with their own CTA section above it. On `/contact` the band is skipped.

## Components

- `Nav`: hides on scroll down, roll-hover links. On mobile, a round teal toggle whose bars cross into an X opens a floating teal card (circle clip from the toggle corner) with numbered links, the latest project and the mode switch. Focus is trapped, Escape closes it, the page behind is inert.
- `Showreel`: every project's cover, whole, at one shared height, moving slowly under the home hero; pauses on hover and focus.
- `ProjectRow`: a featured project as a row, cover on one side and facts on the other, alternating (home).
- `WorkCard`: cover, name, kind, summary, service tags; the image lifts on hover and a "View project" pill follows the pointer (/work).
- `ProjectMedia`: `Shot` (any image, whole), `ProjectCover`, `PaletteBoard`.
- `Split`: headings whose words rise in. `Marquee`: two-row ticker that pauses on hover. `LocalTime`: Marrakesh time in the home hero.
- `MarkFigure`: the interactive Hairline drawing of the Plexia P, on the About page.

## Motion

- `app/motion/useReveal.js` marks `[data-reveal]` and `.split` elements `.is-in` as they enter the viewport (and anything a fast scroll carried past). Variants: default rise, `fade`, `clip`. Stagger with `--i`.
- Hidden start states apply only under `html.js`, so the page is complete without JavaScript.
- Intro curtain (`Intro`): the logo rises on brand teal and the panel lifts away while the first section and the nav play in; once a session (`sessionStorage`), never under reduced motion, never without scripts.
- Reveal variants also include `zoom` (whole element rises and settles from 92%, never cropped) and `slide`. `ScrollText` lights statements word by word with the scroll. A hairline `.scroll-progress` bar tracks reading. `.grow` opens a case cover to full size as it enters. Buttons lean toward the pointer (`motion/useMagnetic.js`, fine pointers only).
- Route change: the old page sinks back and dims, the new one sweeps up over it on a rounded edge (view transitions).
- Scroll-linked drift on home project rows (`.drift`, `animation-timeline: view()`, inside `@supports`), the showreel, sticky stacking cards for the process, marquee bands, route view transitions.
- `transform`, `opacity` and `clip-path` only, never `transition: all`. Every animation has a `prefers-reduced-motion` fallback.

## CSS architecture

`@layer reset, base, components, pages, utilities`. Shared classes in `app/styles/global.css` (which carries the design notes), one CSS Module per component and route.
