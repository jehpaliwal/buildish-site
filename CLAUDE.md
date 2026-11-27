build.ish — agency website
Project

* Site for build.ish, a digital growth & creative studio run by founder Jay Paliwal (India).
* Domain: buildish.co (not bought yet — use it in canonical/sitemap config anyway).
* Audience: US/global clients first, India second. Prices/claims in USD where shown.
* Services: websites & Shopify, SEO, AEO/GEO (AI search visibility), Google Ads & Meta Ads, AI automation.
* Goal: a real multi-page site that ranks on Google and gets cited by AI search. Not a landing page.

Stack

* Astro (latest) + Tailwind CSS, static output, deployed to Cloudflare Pages from GitHub.
* Ship minimal JS. Motion with CSS first; small GSAP only where it clearly earns it. No React unless a component truly needs it.
* Self-host fonts (Fontshare or Google Fonts, free licences only). Images via `astro:assets`.
* Contact form: Web3Forms (access key placeholder `WEB3FORMS_KEY` in `.env`).
* Windows machine, PowerShell. Run `npm run build` after every step; it must pass with no errors.

Design direction
Reference: https://www.mandelo.agency/diensten — take the structure and feel, never their name, logo, copy, images, exact fonts or exact colours.

* Warm off-white background, near-black text, one bold accent colour of our own.
* Bold, tight grotesk headlines with a soft serif accent; clean body text. Generous whitespace. Sizes: see DESIGN.md.
* Services shown as numbered blocks (01, 02…) each with a short paragraph + list of sub-services.
* Case-study grid with tags (UX, SEO, ADS…). Big closing CTA section with email + "Book a call".
* Optional short intro moment ("Hey, we're build.ish") — fast, skippable, never blocks content.
* Motion: one or two deliberate moments per section. Respect `prefers-reduced-motion`.
* Lock the design system in `DESIGN.md` (colours, fonts, type scale, spacing, radii, motion) before building pages, then follow it everywhere.

Skills to use

* `ui-ux-pro-max` → choose the design system, write `DESIGN.md`.
* `design-taste-frontend` + `frontend-design` → avoid generic AI-looking layouts.
* `emil-design-eng` → spacing, easing and motion polish.
* Ponytail is on lite: keep code lean, but do not cut design polish, SEO or accessibility.
* Before running any script bundled inside a skill, say what it does and ask first.

Pages (URL → purpose)

* `/` home
* `/services/` hub
* `/services/website-design-development/`
* `/services/shopify-development/`
* `/services/seo/`
* `/services/ai-search-optimization/` (AEO + GEO)
* `/services/google-ads/`
* `/services/meta-ads/`
* `/services/ai-automation/`
* `/work/` + `/work/[slug]/` (start with House of Baisa, Nathlibai)
* `/about/`, `/contact/`, `/blog/` (+ Markdown content collection), `/privacy/`, custom `404`

Each service page: H1 with its main keyword, problem → what we do → process → deliverables → related work → FAQ (4–6 Qs) → CTA, plus links to 2–3 related services.

SEO & AI-search requirements (every page)

* Unique `<title>` (≤60 chars) and meta description (≤155), one H1, logical H2/H3, canonical URL on buildish.co.
* Open Graph + Twitter tags with an OG image.
* `@astrojs/sitemap`, `robots.txt`, and `/llms.txt` summarising the business and pages.
* JSON-LD: `Organization` + `ProfessionalService` (home), `Service` (service pages), `BreadcrumbList` (inner pages), `FAQPage` (where FAQs exist), `BlogPosting` (posts).
* Descriptive alt text, semantic HTML, internal links with descriptive anchor text, clean trailing-slash URLs.
* Lighthouse target 95+ on all four scores; no layout shift; WCAG AA contrast; visible focus states.

Content rules

* English, confident and casual — a sharp founder-led studio, not a corporate firm.
* Never invent stats, results, testimonials, client logos or awards. Use clearly marked placeholders like `[TODO: real result from Jay]`.
* Keep a running list of every placeholder in `TODO-CONTENT.md`.

Workflow

* Build one step at a time, then stop and show me (dev server: `npm run dev`, http://localhost:4321).
* Keep this file short; put design detail in `DESIGN.md`, not here.
