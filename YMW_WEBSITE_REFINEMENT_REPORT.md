# Yash Modular World — Website Refinement Report

**Project:** Premium single-page modular kitchen & wardrobe website
**Location:** `C:\Users\krish\.config\freebuff-desktop\local-projects\223940ce-2f97-4516-a586-b2747fc8c90f`
**Date:** 7 December 2026
**Stack:** Vite 6 · TypeScript · plain HTML/CSS (no framework, no backend)
**Status key:** **COMPLETE** (implemented) · **TESTED** (observed in browser/CLI) · **UNVERIFIED** (not measurable here) · **BLOCKED** (needs client input)

---

## 1. Reference websites reviewed

Each site was read in its rendered-text form; visual/mobile comparison was not possible with the available tooling (see §14).

| Site | What was observed | What was adopted |
| --- | --- | --- |
| **Aristo India** (aristo-india.com) | Product-led mega navigation split into Sliding Wardrobes, Openable Wardrobes, Room Partition and Modular Kitchen, with named collections (Tesseract, Latitude, Mosaic…). Almost the entire first screen is photography; one persistent “Get Consultation” action; catalogue downloads. | Organise by **collection first**, keep one persistent consultation CTA, let photography lead. |
| **Nolte Küchen India** (nolteindia.com) | Rotating full-bleed image hero with a three-word headline and a single “Book a Consultation” button repeated at every scroll depth; mega menu separated into homeowners/professionals; minimal body copy. | Very short headlines over large imagery, **repeated single CTA**, restrained navigation depth. |
| **Asian Paints Kitchens** | Kitchen styles (straight / L / U), shutter finishes, store consultation. Copy is long and explanatory, with many competing modules. | Used as the **anti-pattern** for copy length: kitchens are shown, not explained. |
| **Livspace Modular Interiors** | Clear offering categories (Kitchen, Wardrobe, Storage), a step-by-step timeline with payment milestones, designer biographies, FAQ blocks and lead forms. | Adopted the **numbered, compact process**; rejected long forms, FAQs and payment detail (not applicable to a single-page brand site). |
| **Apro Living** (aproliving.com) | Split hero with a short dual-line statement, numbered kitchen designs, a six-step process, wardrobe categories (sliding / walk-in / classic), studio locations. | Adopted **numbered collections and process**, quiet neutral palette, editorial image spacing. |

**Conclusion:** the strongest shared pattern is image-first layouts with one-line headings and a single, repeated consultation CTA. The weakest pattern is explanatory paragraph copy. Both drove the redesign.

---

## 2. Original website analysis

- **Framework/template:** the project is a bespoke Vite + TypeScript static site from the previous phase — not a third-party template. No framework migration was made.
- **Palette:** established ivory/charcoal/walnut/sand/gold tokens were already centralised in `src/styles.css`. They were kept and extended, not replaced.
- **Logo:** no official logo file existed; a text wordmark and an inline SVG monogram were in use. **Replaced by the supplied official logo** (see §3).
- **Typography:** Cormorant Garamond headings + Manrope body, self-hosted through `@fontsource` (no Google Fonts request). Retained.
- **Structure:** navigation, hero, long about section, six service cards, five-tile gallery, process band, contact, footer.
- **Content:** ~600 visible words, including three long about paragraphs and six service descriptions.
- **Working functionality preserved:** sticky header, accessible mobile menu with focus containment, IntersectionObserver section highlighting, reveal animations, config-driven contact rendering, reduced-motion support, CSP-compatible build.

---

## 3. Official logo integration

**Source of truth:** the client-supplied file (1280 × 853 WebP, light-grey backdrop, no alpha).

| Step | Detail |
| --- | --- |
| Preservation | Copied byte-for-byte to `brand/ymw-logo-original.webp`; never edited. |
| Technical preparation | Edge flood-fill background removal with edge un-matting, margin trim, proportional resize to 320 px wide. No recolour, stretch, rotation, crop of content, shadow or filter. |
| Navigation | `public/brand/ymw-logo.png` — displayed 86 × 64 px desktop and 65 × 48 px mobile, aspect ratio 1.351 preserved. |
| Footer | Same file, 68 px tall. |
| Favicon | Flower element cropped from the logo (no new symbol), exported at 64 px and as a 180 px Apple touch icon. |
| Social preview | `public/brand/og-image.jpg`, 1200 × 630, logo on ivory with a hairline frame. |
| Reproducibility | `scripts/build-brand.mjs` regenerates every brand asset from the untouched original. |
| Colours | Tagline blue sampled from the logo and normalised to `--logo-blue: #1d6a9e`, used only for focus rings; logo colours were not spread across the UI. |

**Verification:** one logo file is referenced in both header and footer; `grep` found no remaining `brand__mark`, `favicon.svg`, old OG image or old wordmark; logo, favicon and OG all return 200 and render correctly on ivory; contrast of the black wordmark on the ivory header is 14.15:1.

---

## 4. Final colour palette

| Token | Value | Use |
| --- | --- | --- |
| `--ivory` | `#F7F4EF` | Page background, header |
| `--ivory-2` | `#EFEAE1` | Details band, footer |
| `--sand-soft` | `#ECE4D8` | About band |
| `--sand` | `#C5B39D` | Eyebrow accents on dark, borders |
| `--walnut` | `#795C45` | Eyebrows, links, small labels |
| `--walnut-deep` | `#57402F` | Primary button hover |
| `--gold` | `#B69A60` | Decorative numerals on charcoal only |
| `--charcoal` | `#242424` | Text, buttons, process band |
| `--white` | `#FFFDFA` | Contact card |
| `--logo-blue` | `#1D6A9E` | Focus rings (sampled from the logo) |

All values remain CSS custom properties in `:root`. No section introduces an ad-hoc colour.

**Measured contrast (WCAG):** ink/ivory 14.15 · muted/ivory 6.01 · muted/sand-soft 5.23 · walnut/ivory 5.58 · walnut/sand-soft 4.86 · walnut/white 6.03 · ivory/charcoal 14.15 · sand/charcoal 7.62 · gold/charcoal 5.75 · logo-blue/ivory 5.31. Gold was removed from small text on light surfaces (it measured 2.46:1) and is now decorative-only on charcoal.

---

## 5. Design changes

1. **Navigation** reduced from Home/About/Services/Projects/Contact to Home/**Collections**/About/**Gallery**/Contact, with a persistent “Book a Consultation”. Logo replaces the monogram.
2. **Hero** rebuilt around a wide kitchen photograph, the three-word headline “Crafted for Your Space.”, a six-word supporting line and two CTAs. A directional scrim was added so the eyebrow and headline read over bright cabinetry.
3. **Collections** replaces the six-card service grid with two large editorial cards (Modular Kitchens, Bespoke Wardrobes) at 4:5, numbered 01/02, with hover zoom and a single line of copy each.
4. **Design Details** is a new compact three-plate strip — Walnut Grain, Brushed Brass, Interior Storage — labelled, not explained.
5. **About** reduced to one 17-word sentence with a single portrait-crop image.
6. **The People Behind YMW** is a new two-profile editorial section with 4:5 portraits, alternating offset and config-driven content.
7. **Gallery** rebuilt as a seven-tile editorial grid (7/5, 4/4/4, 5/7 spans) with an accessible native `<dialog>` lightbox, arrow-key navigation and focus return.
8. **Process** kept but compressed to four labels on charcoal, explicitly marked provisional.
9. **Contact** rebuilt around “Let’s Design Your Space.”, a clean details card and honest pending states.
10. **Footer** moved to warm ivory (the black wordmark would not read on charcoal), with logo, minimal nav, studio line and legal bar.
11. **Motion** limited to a hero image entrance, hover transitions and scroll reveals; all disabled under `prefers-reduced-motion`.
12. **Secondary categories** added as a compact four-item row beneath the two collection cards (Bedroom Furniture, Custom Storage, Study & Dressing, Office Furniture).
13. **Trust band** added: four short principles with no testimonials, plus a hidden rating slot that only renders with a named source and review count.
14. **Contact** now shows the publicly listed address, phone, hours and a Maps link, with click-to-call and WhatsApp actions; details are marked as pending owner confirmation.

---

## 6. Content reduction

| Measure | Before | After |
| --- | --- | --- |
| Visible words in the page (all UI + copy) | ~600 | **365** |
| Main marketing copy (headings, leads, product lines) | — | **241** |
| Hero headline | 5 words + 2-line alternative | **3 words** |
| About copy | three paragraphs + three bullets | **18 words**, one sentence |
| Service descriptions | six × ~20 words | two × 7 words |
| Process copy | four × ~18 words | four × 3 words |

All invented history, experience, statistics and achievements were removed or never added. The only factual claims are “Hyderabad”, the two product categories and the supplied brand line.

---

## 7. Owner and architect section

- Implemented as **Section 07 — The People Behind YMW**, now a **single combined owner–architect profile** with one 4:5 portrait and an editorial text column; it stacks on mobile.
- Content is declared in one place: `src/config.ts` → `team: TeamMember[]` (name, role, 25-word bio, image, alt).
- **Anoop Kumar Mishra**, designation **Owner & Lead Architect**, with a 22-word biography recording **20 years of experience** in interiors and modular design (supplied by the owner).
- His photograph has not been supplied, so the portrait area renders a clearly labelled placeholder: the flower mark, “Portrait to be supplied”, and a “Placeholder — awaiting details” chip. No fictional portrait, qualification or achievement was generated.
- When the portrait is added to `public/images/team/` and referenced in config, the placeholder disappears automatically; the layout already handles the real image.
- To go live: place `owner.webp` / `lead-architect.webp` in `public/images/team/`, set `name`, `bio` and `image` in `src/config.ts`, rebuild. The placeholder disappears automatically per profile.

---

## 8. Image sources

| Group | Files | Source |
| --- | --- | --- |
| Previous build | `about`, `g-kitchen`, `g-wardrobe`, `g-living`, `g-bedroom`, `g-furniture`, `hero` (replaced), `kitchens/wardrobes/living/furniture/tv-units/home-interiors` (retired) | AI-generated representative interiors for this project in the previous phase; not stock, no third-party licence. |
| This phase | `k-hero`, `c-kitchens`, `c-wardrobes`, `d-wood`, `d-hardware`, `d-storage` | Generated for this project on 7 Dec 2026 with the image tool; prompts specified walnut/ivory/brass materials and natural light. |
| Logo | `brand/ymw-logo-original.webp` | Supplied by the client. |

All photography is presented as **design inspiration**, never as completed YMW projects: the gallery carries an explicit disclaimer, and no image is captioned as a project. Source JPEGs remain in `assets-src/`; only optimised WebP is shipped. Generated images are not watermarked and carry no competing branding.

---

## 9. Files modified

- `index.html` — full restructure, logo, metadata, lightbox dialog.
- `src/styles.css` — rewritten around the same tokens; new layout, responsive and reduced-motion rules.
- `src/main.ts` — config-driven team rendering, gallery lightbox, retained nav/reveal/contact logic.
- `src/config.ts` — `team` config added; contact fields still `null`.
- `public/brand/*` — logo, mark, favicons, OG image; old `favicon.svg`, `apple-touch-icon.png`, `og-image.jpg` removed.
- `public/images/*` — 13 new responsive files; 14 unused files removed.
- `public/_headers` — CSP asset cache rule updated for `/brand/*`.
- `netlify.toml` — build config, strict CSP/security headers, immutable asset caching.
- `eslint.config.js` — local `scripts/` excluded from app lint.
- `package.json` / `bun.lock` — `sharp` used only for asset generation, then removed.
- `scripts/build-brand.mjs`, `scripts/build-images.mjs` — reproducible asset pipelines.
- `screenshots/*` — new review captures.
- `YMW_LANDING_PAGE_FINAL_REPORT.md` — retained as the previous phase's record; superseded by this report.

---

## 10. Responsive results

Measured in Chromium at each width (`scrollWidth − clientWidth`, where `clientWidth` excludes the scrollbar):

| Viewport | clientWidth | scrollWidth | Overflow | Notes |
| --- | --- | --- | --- | --- |
| 360 | 345 | 345 | **0** | mobile menu, single-column cards/gallery |
| 390 | 375 | 375 | **0** | mobile hero 692 px, stacked CTAs |
| 768 | 753 | 753 | **0** | 2-col gallery, 1-col team, 2×2 process |
| 1024 | 1009 | 1009 | **0** | desktop nav visible, 2-col collections |
| 1440 | 1425 | 1425 | **0** | 1400 px container, 3-col details |
| 1920 | 1905 | 1905 | **0** | container capped at 1400, hero capped at 900 |

Also verified: 4:5 portraits (614 × 767), 3:2 detail plates (411 × 274), 4:5 collection cards, 16:10/4:5 gallery crops, logo 86 × 64 desktop / 65 × 48 mobile, no uncontained element at any width.

---

## 11. Security findings and fixes

| Check | Finding | Action |
| --- | --- | --- |
| Credentials / keys | None in source, HTML or assets | Pass |
| Customer data | No form, no `localStorage`, `sessionStorage`, cookies or network calls | Pass — nothing collected or stored |
| XSS | No `innerHTML`, `eval`, `document.write`; team content built with `textContent` | Pass |
| External links | Only a conditional WhatsApp link; `target="_blank"` + `rel="noopener noreferrer"` | Pass |
| Third-party scripts | None — all fonts self-hosted | Pass |
| Dependencies | `bun audit` — **no vulnerabilities (165 packages)** | Pass |
| Inline code / CSP | Built HTML contains **0** `style=` attributes; `modulePreload.polyfill` disabled; CSP has no `unsafe-inline` | Pass |
| Headers | `public/_headers` (host-level) and `netlify.toml` now carry the same CSP, HSTS, nosniff, frame deny, referrer and permissions policies | Prepared — **not enforced by `vite preview`** |
| Indexing | `noindex, nofollow` + `robots.txt` disallow | Intentionally on |

No claim is made that hosting-level headers were exercised: the preview server does not apply them.

---

## 12. Build, test and browser results

| Check | Command | Result |
| --- | --- | --- |
| TypeScript | `npm run typecheck` | **exit 0** |
| Lint | `npm run lint` | **exit 0** |
| Production build | `npm run build` | **exit 0**, built in under 1 s |
| Dependency audit | `bun audit` | **No vulnerabilities found (165 packages)** |
| Production HTTP | `vite preview` on 127.0.0.1:4173 | `/`, logo, favicon, OG, hero and detail images all **200** |
| Console | Chromium after navigation, menu, lightbox and CTA tests | **no errors** |
| Broken links | All `#` targets resolved | **0 broken** |
| Broken images | 19 images, all decoded | **0 broken** |
| Headings | one `<h1>`, ordered `<h2>`/`<h3>` | Pass |

Output sizes: HTML 25.0 kB (gzip 4.6) · CSS 23.3 kB (gzip 5.5) · JS 6.9 kB (gzip 2.8) · `dist` 1.2 MB including all imagery.

**Interaction tests (observed):** mobile menu opens/closes by button and Escape, focus moves to the first link and returns to the toggle, `main`/footer become `inert`, page scroll is locked; gallery lightbox opens modally, advances with the next control, closes with Escape and restores focus to the trigger; “Book a Consultation” focuses and flashes the pending-contact note rather than pretending to submit.

**Reduced motion:** the test browser reports `prefers-reduced-motion: reduce`; under it, `[data-reveal]` computes to `opacity: 1`, `transform: none`, transitions 0.001 ms, confirming the fallback. The animated reveal path therefore could not be visually observed here (see §14).

---

## 13. Screenshots

All in `screenshots/`, captured from the production build at 127.0.0.1:4173:

`01-hero-desktop` · `02-collections-desktop` · `03-collections-cards` · `04-details-desktop` · `05-about-team-desktop` · `06-team-desktop` · `07-gallery-desktop` · `08-process-desktop` · `09-contact-desktop` · `10-hero-mobile` · `11-menu-mobile` · `12-collections-mobile` · `13-team-mobile` · `14-gallery-mobile` · `15-contact-mobile` · `16-lightbox-desktop` · `17-trust-desktop` · `19-footer-desktop`. The superseded two-profile capture (`18-team-captions-desktop`) was deleted.

Some captures are letterboxed by the preview panel's canvas size; layout dimensions were verified through the DOM rather than the image scale.

---

## 14. Missing information and assets (BLOCKED on the client)

1. Owner portrait (the biography and 20-year experience statement are now supplied).
2. Owner confirmation of the publicly listed phone, address, hours, WhatsApp and Maps link; email address.
3. Rating source and review count (without both, the 4.9/5 component stays hidden).
4. Confirmation of the service list, secondary categories and the four-step process.
5. Real project photography (current imagery is representative only).
6. Verified social media links.
7. Production domain, so `og:image` can become an absolute URL and indexing can be enabled.

---

## 15. Remaining limitations

- **No Lighthouse / Core Web Vitals run.** No performance score is claimed; only transfer sizes and local load behaviour were measured.
- **Security headers are not enforced locally**; they are configuration for Netlify/Cloudflare only.
- **Reference research was textual**, not a visual or mobile walkthrough of the five sites.
- **Scroll-reveal animation was not observed** because the available browser reports reduced motion; the reduced path is verified instead.
- **Not tested on physical iOS/Android devices**; responsive checks were Chromium viewport emulation.
- Placeholder portraits and pending contact details are intentional, not finished content.
- `og:image` remains root-relative until a production domain exists.
- No deployment was run from this machine. The repository is connected to Netlify (a Netlify bot commit exists on `origin/master`), so pushing to `master` can trigger a build; the deployment result was not verified here.

---

## 16. Final release decision

**READY FOR CONTROLLED CLIENT REVIEW — NOT APPROVED FOR PUBLIC LAUNCH.**

The visual refinement, logo integration, business-detail wiring, combined owner–architect profile, responsive layout, accessibility basics, security configuration, build and audits are complete and passing. Public launch should wait for the owner's photograph and confirmation of contact details, a rating source and count if the score is to be shown, confirmed process/services, project photography, a production domain, and explicit approval to remove `noindex`.

---

## 17. Addendum — business information and owner profile

Added after the initial refinement, from publicly listed business research supplied by the client. All values live in `src/config.ts` and remain subject to owner confirmation.

| Field | Configured value | Rendered as |
| --- | --- | --- |
| Company / short name | Yash Modular World / YMW | Logo lockup, metadata, footer |
| Owner | Anoop Kumar Mishra | Team profile heading |
| Designation | Owner & Lead Architect | Profile role line |
| Experience | 20 years (owner-supplied) | Profile biography |
| Location | Hafeezpet, Hyderabad, Telangana | Contact + footer |
| Phone | +91 98668 90395 | Click-to-call link, footer, consultation CTA |
| Address | 4-1756, My Home Mangala Road, B Block, Prem Nagar, Hafeezpet, Hyderabad, Telangana 500049 | Contact card + footer |
| Hours | Mon–Sat 9 AM–9 PM; Sun 9 AM–5 PM | Contact card |
| WhatsApp | `wa.me/919866890395` with a prefilled message | Contact button (no longer hidden) |
| Maps | Google Maps search for the listed business and address | “Get directions” link, opened in a new tab with `noopener` |
| Rating | 4.9/5 recorded in config | **Not displayed** — source and review count are null, so the component stays hidden rather than showing an unattributed score |

**Secondary categories** are now rendered under the two primary collections: Bedroom Furniture, Custom Storage Solutions, Study and Dressing Units, Office Furniture and Workstations.

**Combined profile:** the owner is also the lead architect, so the second placeholder profile and its screenshot were deleted; the section now renders one wide editorial profile with a 22-word biography that includes 20 years of experience (owner-supplied).

**Trust section** added as a compact four-item band (Thoughtful Design, Practical Functionality, Clear Quotations, Personalised Solutions) with no testimonials or invented claims.

**Copy changes:** About now reads “Thoughtfully Designed. Beautifully Crafted.” with the supplied 18-word sentence; the pending-contact placeholder disappears because a phone number is configured, replaced by the line “Publicly listed details — owner confirmation pending.”

**Verification after the change:** typecheck, lint and build exit 0; no console errors; overflow remains 0 px at 360/390/768/1024/1440/1920; the phone resolves to `tel:+919866890395`, WhatsApp to `wa.me/919866890395`, Maps to a Google Maps search; the email row stays hidden because no email is listed; the rating stays hidden by design. WhatsApp button contrast was corrected from 3.77:1 to **5.51:1** (hover 7.39:1) to meet WCAG AA.
