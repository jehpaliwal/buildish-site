# Content placeholders

What's still open. No `[TODO]` markers are visible on the site any more: copy marked "written by Claude" below is live but worth a read so it sounds like you.

## Before launch
- [x] Web3Forms access key: set in `src/pages/contact.astro` (public by design). In the Web3Forms dashboard, restrict it to the buildish.in domain.

## Global (`src/site.ts`)
- [x] Email: build.ish1@gmail.com
- [x] WhatsApp: +91 93433 53092, floating button on every page plus footer and contact page, with a prefilled first message (edit it in `whatsapp.message`)
- [ ] `bookingUrl`: real booking link (Cal.com / Calendly). Currently points to `/contact/`
- [x] Favicon: the logo spark traced from the logo (ink rays + lime dot on white), as SVG, ICO, Apple touch icon and 192/512 PNGs
- [ ] Logo as SVG (the header and footer still use a PNG cut from the supplied image)
- [ ] Social profile URLs (for footer + `sameAs` in JSON-LD)
- [ ] Later: move to a hello@buildish.in inbox (domain is live) (change `email` in one place)

## Work (`src/site.ts` → `work`)
Covers are homepage screenshots taken 2026-11-26.
- [ ] Brief and "What we did" for each project: written by Claude from what each live site shows. Check them and add specifics (features, integrations, SEO/ads work)
- [ ] Tags are only SHOPIFY/WEB + UI: add SEO / ADS / AI where true
- [ ] Results: the case studies show a "See it live" link instead. Add a Results row back only with real numbers you can back up
- [ ] Client quote per project, only if the client actually said it

## Concept sites (`public/sanjeevani-hospital/`, `public/muskaan-dental/`, `src/site.ts` → `work`)
Sanjeevani Hospital and Muskaan Dental Studio are sample builds, live at buildish.in/sanjeevani-hospital/ and buildish.in/muskaan-dental/
(old /demo/ links forward there). Hidden from Google (noindex) and tagged CONCEPT in the work lists; no on-site concept label.
- [ ] If you edit a demo, edit the original in `Documents/dental website/`, then run `python scripts/sync-demos.py` (it re-copies and adds noindex)
- [ ] Their claims (NABH, bed counts, years, reviews) are fictional: say they're samples when you share the links

- [ ] Dream Direction and Hakimi Dental are real businesses that have not signed yet: get their OK for the listing, and drop the CONCEPT tag if they become clients

## Home (`src/pages/index.astro`)
- [ ] SEO + AI search cards show build.ish winning "best website agency" searches. That's an illustration, not a real result; swap for real screenshots once build.ish actually ranks or gets cited
- [ ] Service card videos: short screen recordings for SEO, AI search, ads and automation (only Websites has a real recording: House of Baisa)
- [ ] "The road" steps: confirm the step names and what each one delivers
- [ ] Homepage film (`/film/build-ish-story.mp4`): record the voiceover from `film/narration.txt` and re-mux it over the soundtrack (or keep it captions-only)

## Contact (`src/pages/contact.astro`)
- [ ] Budget ranges in the form: confirm or change ($2k / $5k / $10k bands)

## About (`src/pages/about.astro`)
- [x] Photo of Jay
- [ ] Bio: written by Claude from what's known (the kinds of brands you've built for, founder-led, based in India). Add your own background and why you started build.ish

## Service pages (`src/data/services.ts`)
- [ ] Read through all seven pages: copy, FAQs and deliverables are written from the brief; adjust anything you don't offer
- [ ] "Work we've shipped" on SEO / ads / automation pages shows real builds, not proof of that specific service: swap once you have matching case studies

## Privacy (`src/pages/privacy.astro`)
- [x] Now covers the contact form (Web3Forms), Gmail, WhatsApp and Cloudflare, and says the site sets no cookies or analytics. Update it if you add analytics later

## Blog (`src/content/blog/`)
- [ ] One starter post is live ("What are AEO and GEO?"). Add more as Markdown files; title ≤ 60 chars, description ≤ 155
