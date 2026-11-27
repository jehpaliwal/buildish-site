# build.ish design system

Locked. Every page follows this. Tokens live in `src/styles/global.css` (`@theme`); never use raw hex in components.

## Colour (from the logo, nothing else)

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F5F2EA` | Page background (warm off-white), under a crumpled-paper texture (`/paper.webp`, multiplied). Opaque light panels use `.bg-tex` so the texture continues. Tones vary it: `.tone-white` (#FBFAF6) for the statement sheet and the in-practice section, `.tone-sand` (#EBE4D3) on every other service card |
| `paper-2` | `#ECE8DC` | Raised blocks, tags, hover rows |
| `line` | `#D9D4C6` | Hairlines, borders |
| `ink` | `#151F2A` | Text, dark sections (logo navy-black) |
| `ink-2` | `#535B66` | Secondary text on paper (6.1:1) |
| `ink-3` | `#1F2C3A` | Raised surfaces on ink |
| `white` | `#FFFFFF` | Chips and tags on tints |
| `sky` | `#CFE4F6` | Supporting tint |
| `blush` | `#F6D3DF` | Supporting tint |
| `butter` | `#F7E7A8` | Supporting tint |
| `mint` | `#DCF3C4` | Supporting tint |
| `lime` | `#6CE406` | The one accent (logo dot) |
| `mist` | `#A9B1BB` | Secondary text on ink (7.7:1) |

Lime rules: lime is **never text on paper** (1.5:1, fails). Use it as a fill (buttons, dots, highlights) with `ink` on top (10:1), or as text/marks on `ink` sections (10:1). Links on paper are `ink` with a lime underline.

Lime + ink are the brand. The four tints are supporting colour for cards, stickers, service hovers and project cards: always with `ink` text, never as large page backgrounds, never two of the same tint side by side.

## Type

Heavy, tight grotesk with a soft serif voice: confident, not shouty.

- Headings: **Archivo** variable (Google, OFL), `font-stretch: 90%`, weights 700–800, tracking −0.025 to −0.045em.
- Body/UI: **Archivo** at normal width, 400–600. One family across the site.
- Serif accent: **Instrument Serif** 400 (Google, OFL), class `.t-serif`, for the soft second half of a two-part headline only ("Boring brands don't survive. *Cool ones do.*"). One per section at most, never a single highlighted word.

| Role | Size | Line height | Notes |
|---|---|---|---|
| `display` | `clamp(2.4rem, 7.6vw, 7.5rem)` | 0.94 | 800, −0.045em. Hero uses `clamp(3.25rem, 8.4vw, 8.25rem)` |
| `h1` | `clamp(2rem, 5vw, 4.75rem)` | 1 | 780, −0.04em |
| `h2` | `clamp(1.6rem, 3.4vw, 3rem)` | 1.04 | 750, −0.035em |
| `h3` | `clamp(1.3rem, 1.7vw, 1.6rem)` | 1.12 | 700, −0.025em |
| `lead` | `clamp(1.125rem, 1.4vw, 1.3rem)` | 1.5 | Intro paragraphs |
| `body` | `1.0625rem` | 1.65 | Max 65ch |
| `small` | `0.875–0.95rem` | 1.5 | |

## Spacing & layout

- Base 4px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- Container: `max-width: 88rem`, side padding `clamp(1.25rem, 4vw, 3rem)`.
- Section rhythm: `padding-block: clamp(4.5rem, 9vw, 8rem)`.
- Grid: 12 columns desktop, single column mobile. Text blocks offset (start col 5 or 6), not centred.

## Radii

- `sm` 6px: tags, inputs. `md` 12px: cards, media. `pill` 999px: primary buttons, header pill.
- Large dark sections round their top corners at 24px (`lg`) to read as sheets.

## Motion

Playful, physical, brand-led. GSAP + ScrollTrigger + Lenis (smooth scroll) in `src/scripts/motion.ts`; CSS for entrances and hovers.

- Easing: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, springy pops `cubic-bezier(0.34, 1.5, 0.64, 1)`.
- Durations: press 140ms, hover/colour 180ms, menu open 380ms spring (close 200ms), entrances 700–900ms.
- Only `transform`, `opacity`, `clip-path`, colour. Never `transition: all`.
- Buttons `scale(0.97)` on press; primary CTAs are magnetic. Hovers gated by `(hover: hover) and (pointer: fine)`.
- Collapse chain (home, all sizes): the road slides up over the work section (its stage stays pinned one extra screen) and the closing CTA slides up over the road (pinned by its bottom edge); the covered section shrinks to 92% and dims, like the services stack.
- Phones/tablets (<900px): "The road" steps become a sticky deck of paper cards (each sticks 0.9rem lower so edges peek; the covered card shrinks to 93% and dims) instead of the drawn path.
- Signature moments (home): hero lines rise + stickers pop in, float and follow the pointer; the hero pins while a rounded sheet slides over it (stickers scatter, spark turns); statement: big sans + serif pair whose words rise once in view, then a small paragraph that gets a lime marker swipe word by word as you scroll; service chips float in the empty right side and drift with the scroll; services stack as pinned full-screen cards with a bottom pill nav (sub-service rows light up as you scroll; each card's visual plays when it's the active one: a House of Baisa site recording, a search for "best website agency" that lands on build.ish (a cursor clicks it), an AI assistant recommending build.ish, ads, and an n8n-style automation graph (webhook → AI agent → branch to CRM + Slack or nurture email, with dashes flowing and pulses travelling the edges)); the "in practice" section is the final sheet of that stack (the last card holds and dims while it slides over with a rounded top), its heading words rise and its tilted 16:9 card straightens as it scrolls and plays the 45s hand-drawn build.ish short (muted autoplay loop, captions burned in, a Sound on pill; paused on its poster for reduced motion), with five paper-cut colour shapes (lime, sky, blush, butter, mint) wandering and changing shape behind it; work pins and cards fly across with a counter; "The road": on a full lime section, an ink line is drawn down to the middle of the screen as you scroll (the glowing white tip with a pulsing ring rides at ~55% of the viewport and curls through two small loops). The line keeps to a middle lane (x 40–60%) and each step's text sits outside it, left of the left stops and right of the right stops, so line and text never touch with a lime dot at its tip and a dotted path ahead; each step slides in and turns solid as the line reaches it (list on phones); CTA letters hop under the pointer; a spinning BOOK A CALL badge fills the CTA's top-right corner.
- Inner pages: at most two scroll moments each, picked from the set above. No fade-in on every section.
- `html.motion` (no reduced motion, ≥768px) turns on Lenis and the pinned moments. Without it everything sits in its final state: work becomes a swipe row.
- `prefers-reduced-motion: reduce`: no smooth scroll, no pins, no loops, no intro; content fully visible.
- Intro: "Hey, we're build.ish", CSS-only, ≤1.2s, once per session, any key/tap skips it.

## Components

- Header: fixed, centred small white box (10px radius, not a pill) with the logo + a MENU button. Menu = panel that drops from the box (all widths).
- Services: full-screen cards that pin in turn; each new card slides over the last, which scales to 0.92 and dims. Number in muted grey + title, visual left (real screenshots or UI mocks on a tint panel), blurb + sub-service rows right. A fixed pill nav at the bottom (small squares, active one becomes a lime pill with its label) shows while the stack is on screen and jumps between cards.
- Work "Your brand, next?" card: paper texture, ink text (no lime, no gradient).
- Work cards: full-bleed screenshot, dark gradient at the bottom, white tag chips top-left, name + summary bottom-left, square arrow button bottom-right. No tint backgrounds.
- Stickers: small UI cards (search result, AI answer, ad, automation, order) in brand colours; illustrative, never fake stats.
- Spark: the logo's dot + rays, drawn large as a graphic (hero, CTA).
- Buttons: main calls to action use `.btn-arrow` (lime square with an arrow + uppercase label; on hover the lime grows out to fill the whole button; `.btn-arrow-lg` for hero/CTA). Secondary = ink outline pill.
- Service rows: hovering one keeps it dark while the others fade back; its arrow nudges right.
- Phones: type scale minimums are smaller (display 2.4rem, h1 2rem, h2 1.6rem, body 1rem); the road becomes a straight rail down the left that fills to mid-screen as you scroll and lights each stop as it passes.
- Tags: `label` style on `paper-2`, `sm` radius.
- Focus: 2px `ink` outline, 3px offset on paper; 2px `lime` on ink sections. Always visible.

## Section order and surfaces (home)

Hero (paper) → statement sheet (white paper) → service cards (paper / sand alternating) → in practice (white paper) → work (ink, ends on the paper "Your brand, next?" card) → the road (lime) → closing CTA (paper) → footer (ink). Never two neighbouring sections on the same surface.

## Inner pages

- Every inner page starts with `PageHero` (breadcrumb, optional label, one H1 that rises in, lead, slot for buttons) and ends with `CtaBlock`.
- Service pages (`/services/[slug]/`, content in `src/data/services.ts`): hero → problem (white sheet, sans + serif pair, marker paragraph) → what we do (tint cards) → how it runs (ink, 4 steps) → what you get (sand) → work we've shipped → FAQ (`<details>`) → pairs well with → CTA.
- Work pages, about, contact, blog and privacy reuse the same surfaces and the shared `.pcard` project card and `.tint-*` fills from `global.css`.
- Structured data: BreadcrumbList on every inner page (`breadcrumbLd` in `src/site.ts`), plus Service + FAQPage (services), CreativeWork (work), AboutPage + Person (about), ContactPage (contact), BlogPosting (posts).
- Work index (`/work/`): just the endless moodboard wall, full screen (after mandelo.agency/werk's structure): no visible hero, CTA or footer (the H1 is visually hidden). Wheel, touch and arrow keys move four columns (two on phones) of same-size tiles (10:13) that loop forever, all upward at speeds 1 / 1.12 / 1.24 / 1.47 with staggered starts (motion.ts → wall). Tiles fade and settle in on load. Reduced motion / no JS: a plain scrolling grid with the footer. Only the first tile of each project is a heading and tab stop; focusing an off-screen tile slides it into view.
