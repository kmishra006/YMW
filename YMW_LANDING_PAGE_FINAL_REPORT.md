# Yash Modular World — Landing Page Final Report

**Project:** Yash Modular World (YMW) — premium single-page landing website
**Location served:** Hyderabad, Telangana, India
**Build type:** Static, pre-rendered single page (Vite + TypeScript, no runtime framework)
**Date of build:** 2 December 2026
**Status:** Ready for controlled client review. **Not** published, **not** indexed.

Status vocabulary used throughout: **COMPLETE** (implemented), **TESTED** (executed and observed),
**SIMULATED** (representative data/imagery, not real business facts), **UNVERIFIED** (awaiting
client confirmation), **BLOCKED** (could not be executed in this environment).

---

## 0. Two important findings before anything else

1. **There was no existing template.** The workspace was empty — a single `.freebuff` directory, no
   `package.json`, no source files, no assets, no git history. The instruction to "preserve the
   strongest design elements of the existing template" therefore had nothing to preserve. The site
   was built from first principles as a bespoke static page rather than migrated or rebuilt from a
   framework. This also means there is no legacy template branding, dead component, or unused
   dependency to clean up, and no framework migration took place.
2. **The YMW logo was not available.** No image was attached to the brief and no logo file exists in
   the repository. Per the brief's fallback instruction, a temporary **text wordmark + monogram**
   (`Y` inside a hairline square) is used. It is a single inline SVG (`brand__mark`) with
   `currentColor`, so it adapts to ivory, charcoal and gold contexts. **Replacing it with the real
   logo is a one-file change** (see §5).

Both gaps are called out again in §16/§17 and do not block client presentation of the design.

---

## 1. Original template analysis

| Item | Finding |
| --- | --- |
| Framework | None present (empty workspace) |
| Existing CSS variables / palette | None |
| Typography | None |
| Layout / spacing system | None |
| Navigation components | None |
| Animations | None |
| Responsive implementation | None |
| Images / assets | None |
| Dependencies / config | None |
| Security configuration | None |
| Baseline build status | **Not applicable** — no build existed to baseline |

Because a baseline could not be established, the baseline is the project created here: `npm run
build` exits 0 from the first successful build onwards.

---

## 2. Final design direction

An editorial, architecture-led studio site rather than a generic SaaS landing page.

- **Editorial typography.** Cormorant Garamond display headings at weight 300, optical sizing left to
  the typeface, tight leading (1.02–1.08), with italic emphasis in warm sand on the hero.
- **Large, calm photography.** Every image is a full-bleed or fixed-ratio interior plate; no
  decorative illustration, no gradients as decoration.
- **Generous whitespace.** Section rhythm `clamp(4.5rem, 9vw, 8rem)`; a 1320 px container with fluid
  gutters so the page breathes at 1920 px without stretching.
- **Subtle architectural lines.** Hairline rules (`#E2DBCF`) mark section transitions, process steps
  and contact rows; the About image is offset by a 1 px sand frame, not a drop shadow.
- **Dark "process" interlude.** One charcoal band between the light gallery and contact gives the
  page a deliberate structure and carries the required 20% charcoal weight.
- **Restraint.** Two corner radii (2 px and one pill for the primary CTA), one shadow token used once
  on the consultation card, no glassmorphism, no neon, no icon library, no animation library.

---

## 3. Final colour palette

The palette is the brief's luxury interior set, retained unchanged because it complements a
walnut/brass interior brand. All values are centralised as CSS custom properties in `src/styles.css`.

| Role | Token | HEX |
| --- | --- | --- |
| Primary background (Ivory) | `--ivory` | `#F7F4EF` |
| Primary text (Charcoal) | `--charcoal` | `#242424` |
| Primary brand accent (Walnut) | `--walnut` | `#795C45` |
| Walnut (deep, hover/shadow) | `--walnut-deep` | `#5C4534` |
| Secondary surface (Warm Sand) | `--sand` | `#C5B39D` |
| Sand (light, hero italic) | `--sand-light` | `#E4D6C2` |
| Luxury accent (Muted Gold) | `--gold` | `#B69A60` |
| White | `--white` | `#FFFFFF` |
| Warm tonal surface (gallery) | `--surface-alt` | `#F1ECE4` |
| Dark surface (process band) | `--surface-dark` | `#242424` |
| Footer surface | `--charcoal-deep` | `#1B1A18` |
| Body text (soft) | `--text-soft` | `#4C4743` |
| Muted text | `--text-muted` | `#6B6560` |
| Border / hairline | `--border` | `#E2DBCF` |
| Border (strong) | `--border-strong` | `#D3C8B8` |
| WhatsApp action (only shown when a verified number exists) | `--whatsapp` | `#1F5C48` |

Nothing outside these tokens is used in components. The only literal colours in the stylesheet are
alpha variants of the inverse text/border colours used over photography and dark surfaces.

---

## 4. Colour usage and design-token implementation

Distribution achieved, close to the brief's guideline:

- **~60% ivory / warm neutrals** — page background, contact band, footer adjacent surfaces.
- **~20% charcoal** — process band, primary buttons, footer, hero scrim.
- **~10% walnut** — eyebrows, links, hovers, form-free card borders, accents.
- **~7% warm sand** — image offset frame, gallery image beds, borders.
- **~3% muted gold** — process numerals, hero eyebrow rule, focus rings on dark surfaces.

Token groups defined in `:root`: brand palette, semantic surfaces, text, borders, typography, spacing
(`--gutter`, `--section-y`, `--container-max`, `--nav-h`), radius (`--radius`, `--radius-pill`),
shadows (`--shadow-sm`, `--shadow-md`) and motion (`--ease`, `--dur-fast`, `--dur`, `--dur-slow`).

**Measured contrast** (WCAG 2.1 relative-luminance formula, calculated in a throwaway script, not
eyeballed):

| Pair | Ratio | AA normal text |
| --- | --- | --- |
| Charcoal on Ivory | 14.15:1 | Pass |
| Charcoal on White | 15.52:1 | Pass |
| Muted text on White | 5.74:1 | Pass |
| Muted text on warm surface `#F1ECE4` | 4.89:1 | Pass |
| Walnut accent on Ivory | 5.58:1 | Pass |
| Walnut accent on White | 6.12:1 | Pass |
| Ivory on Charcoal | 14.15:1 | Pass |
| Ivory on Walnut (button hover) | 5.58:1 | Pass |
| Gold numerals on Charcoal | 5.75:1 | Pass |
| Sand labels on Charcoal | 7.62:1 | Pass |
| Ivory on WhatsApp green | 7.14:1 | Pass |
| Footer text on `#1B1A18` | 8.52:1 | Pass |

Gold is never used for small text on ivory (it would be decorative-only); it appears on charcoal,
where it measures 5.75:1.

---

## 5. Logo integration

**Current state — temporary wordmark (BLOCKED on the original asset).**

- Header: hairline-square monogram + `Yash Modular World` in Cormorant Garamond, with the strapline
  `Interiors & Modular Living` in 0.55 rem Manrope, upper-case, 0.2 em tracking.
- Footer: the same lockup in ivory + gold on `#1B1A18`.
- The mark is `40×40` (34×34 under 480 px) and uses `currentColor`, so it inverts correctly in the
  transparent header, the scrolled header and the footer.
- Aspect ratio is fixed by `viewBox="0 0 40 40"`; it cannot distort at any width.
- The monogram is the favicon source: `public/favicon.svg` (charcoal plate, gold frame, ivory `Y`) and
  `public/apple-touch-icon.png` (180×180, generated from the SVG).

**To swap in the real logo** (no layout changes required):

1. Place the original file at `public/logo.svg` (SVG preferred) or `public/logo.png` at ≥ 3× display
   size.
2. In `index.html`, replace the two `<svg class="brand__mark">…</svg>` blocks (header and footer) with
   `<img class="brand__mark" src="/logo.svg" alt="" width="40" height="40" />`.
3. Regenerate `favicon.svg` / `apple-touch-icon.png` from the supplied mark and rebuild.

The design deliberately leaves room for a wide horizontal logo: `.brand__mark` is a fixed 40 px box
and the wordmark text can be dropped in one edit if the real logo includes the name.

---

## 6. Typography selection

| Use | Family | Weights | Source |
| --- | --- | --- | --- |
| Display / headings / brand | **Cormorant Garamond** | 300, 400, 400 italic | `@fontsource/cormorant-garamond` (self-hosted) |
| Body / UI / labels | **Manrope** | 400, 500, 600 | `@fontsource/manrope` (self-hosted) |

- Both are self-hosted from npm packages — **no request to Google Fonts**, so the CSP can stay
  `font-src 'self'` and there is no third-party font dependency or privacy leak.
- Only the Latin subset is imported: 3 woff2 (display) + 3 woff2 (body) ≈ 100 KB, plus woff fallbacks
  that modern browsers never request.
- Scale: display `clamp(2.05rem, 4.3vw, 3.6rem)` for section titles, hero
  `clamp(2.6rem, 7.2vw, 5.5rem)` (caps at 88 px on a 1920 px screen), body `0.9–1.2rem`,
  labels `0.63–0.72rem` at 0.18–0.26 em tracking. No more than five sizes are visible per viewport.

---

## 7. Website sections completed

Single page, six anchored sections plus header and footer. **COMPLETE / TESTED.**

| Section | Anchor | Content |
| --- | --- | --- |
| Navigation | — | Wordmark, Home / About / Services / Projects / Contact, "Book a Consultation", sticky with ivory blur after the hero, full-screen mobile panel |
| Hero | `#home` | Full-bleed interior plate, scrim, eyebrow, "Beautiful Spaces. *Thoughtfully Designed.*", supporting line, primary + secondary CTA, scroll cue |
| About | `#about` | `ABOUT US`, "Designed Around the Way You Live.", balanced image/text, three positioning points (planning, materials, detail) — **no invented history, years, statistics or counts** |
| Services | `#services` | "Transform Every Corner of Your Home.", 6 cards (Modular Kitchens, Custom Wardrobes, Complete Home Interiors, Living Room Interiors, Custom Furniture, TV & Entertainment Units) each with photo, name, description and an "Enquire" link to contact. Explicit note that categories are **proposed** |
| Projects | `#projects` | "Spaces That Inspire.", editorial gallery (Kitchens, Wardrobes, Living Rooms, Bedrooms, Furniture) with hover zoom and captions; footnote states the imagery is inspiration and **not completed YMW projects** |
| Process | `#process` | "From Your Vision to Your Space." 01 Consultation → 02 Design → 03 Planning → 04 Installation on the charcoal band |
| Contact | `#contact` | "Let's Bring Your Vision to Life.", Hyderabad location, phone/email rows with explicit pending state, consultation CTA, demonstration disclaimer. **No enquiry form** — see §11 |
| Footer | — | Wordmark, short introduction, quick links, studio address, copyright, demonstration disclaimer |

Navigation uses native anchors with `scroll-margin-top`, so section links work without JavaScript and
with `prefers-reduced-motion`.

---

## 8. Files created and modified

Everything below was created; nothing pre-existing was modified because the workspace was empty.

```
index.html                      Page markup, metadata, semantic structure
package.json                    Scripts + pinned dependencies
package-lock / bun.lock         Lockfile (bun)
tsconfig.json                   Strict TypeScript, no emit
vite.config.ts                  Static build, no inline preload shim (CSP)
eslint.config.js                Flat ESLint + typescript-eslint config
.gitignore                      node_modules, dist, OS files
src/main.ts                     Nav state, mobile menu, reveals, active links, contact config render
src/config.ts                   Single source of truth for business/contact details
src/styles.css                  Design tokens + all components + responsive + reduced motion
public/favicon.svg              Monogram favicon
public/apple-touch-icon.png     180×180 touch icon
public/og-image.jpg             1200×630 social card (hero crop)
public/_headers                 CSP + security headers + cache policy (host-level file)
public/robots.txt               Disallow all (pre-launch)
public/images/*.webp            26 responsive WebP files (13 images × 2 widths), 856 KB total
assets-src/*.jpg                Source JPEGs kept for provenance/regeneration (not shipped)
screenshots/*.png               Review captures (11 files)
YMW_LANDING_PAGE_FINAL_REPORT.md  This report
```

No `README` was added; §18 covers local development.

---

## 9. Responsive design verification

Measured in the running page at each width. Method: `document.documentElement.scrollWidth` versus
`clientWidth`, plus a scan for any element whose bounding box exceeds the viewport, plus computed
styles for navigation and grid columns.

| Width | Horizontal overflow | Element overflow | Nav | Services columns |
| --- | --- | --- | --- | --- |
| 360 px | `scrollWidth 360 = clientWidth 360` | none | mobile panel | 1 |
| 390 px (real 390×844 viewport) | none | none | mobile panel | 1 |
| 768 px | `768 = 768` | none | mobile panel (breakpoint < 921) | 2 |
| 1024 px | `1007 ≤ 1024` (scrollbar) | none | desktop inline | 2 |
| 1440 px | `1423 ≤ 1440` | none | desktop inline | 3 (367 px each, container 1320) |
| 1920 px | `1903 ≤ 1920` | none | desktop inline | 3 |

Also checked and photographed: hero content fits inside `100svh` at 390×844 (CTA row ends at 728 px
within a 776 px hero), gallery collapses to a single column with 4:3 crops below 760 px, the about
image moves above its copy, process becomes one column below 760 px, contact rows stack their labels
below 480 px, and the footer becomes a single column below 480 px.

**Screenshots captured** (see §15): desktop hero, services, projects, process, contact; mobile hero,
menu, about, services, contact, footer. Desktop *about* and *footer* stills were discarded rather
than ship images with clipped columns — see §17.

---

## 10. Accessibility verification

| Item | Result |
| --- | --- |
| Landmarks | `header`, `nav[aria-label="Primary"]`, `main#main`, `footer`, `address` — **COMPLETE** |
| Skip link | First focusable element, moves into view on focus — **COMPLETE** |
| Heading hierarchy | one `h1`, `h2` per section, `h3` for cards/steps/panels, footer column titles `h2` — **COMPLETE** |
| Image alt text | 13/13 images have descriptive, non-duplicative alt text — **TESTED** (DOM scan) |
| Decorative graphics | Monogram SVGs `aria-hidden="true"`, gradient scrims `aria-hidden` — **COMPLETE** |
| Menu semantics | `aria-expanded`, `aria-controls`, `aria-label` toggling Open/Close, Escape closes and restores focus, focus moves to the first link on open, `main`/`footer` set `inert` while open — **COMPLETE** |
| Current-section state | `aria-current="true"` maintained by IntersectionObserver — **TESTED** |
| Keyboard reachability | All navigation, CTAs and links are native anchors/buttons; no click handlers on non-interactive elements — **TESTED** |
| Focus visibility | `:focus-visible` 2 px walnut on light surfaces, gold on dark/photo surfaces, 3 px offset — **COMPLETE** (selector-level; not screenshot-verified, see §17) |
| Motion | Full `prefers-reduced-motion: reduce` block disables reveals, hero settle, smooth scroll; JS also skips creating the reveal observer — **COMPLETE** |
| Contrast | All text pairs ≥ 4.5:1 (§4) — **TESTED** |
| Touch targets | Buttons ≥ 50 px tall, nav links padded, menu toggle 46×46 px — **COMPLETE** |
| Zoom / reflow | Fluid clamps, no fixed widths, no horizontal scroll at 360 px — **TESTED** |

No automated accessibility tooling (axe/Lighthouse) was available, so the above is a mix of DOM
assertions, computed-style checks and code review rather than a formal audit — stated plainly in §17.

---

## 11. Security findings and fixes

### Source audit — **COMPLETE**

| Check | Result |
| --- | --- |
| Hardcoded API keys / credentials | None. No secrets, no `.env` files, no tokens anywhere in the project |
| Unsafe HTML rendering | None. No `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `eval`, `new Function` |
| XSS surface | No user input is read, reflected or rendered; the only dynamic text is static config values written with `textContent` |
| External links | Only the (hidden) WhatsApp link, which receives `target="_blank"` **and** `rel="noopener noreferrer"` at the moment it is enabled. No other `target` attributes exist |
| Third-party scripts | None. Zero external scripts, styles or fonts at runtime |
| Debug output | No `console` calls in shipped source; ESLint `no-console` is set to `error` to keep it that way |
| Template auth/admin | None exists (no framework, no backend, no routes) |
| Storage | No `localStorage`, `sessionStorage`, cookies, IndexedDB or analytics. Nothing about a visitor is persisted |
| Enquiry handling | **Deliberately no form.** A form that cannot deliver would either fake a success message or silently discard data; instead the contact card states that direct channels are being confirmed. Nothing to submit, nothing to store, nothing to misrepresent |
| Client-side validation | Not applicable (no inputs) |
| Build output | No secrets or source maps in `dist/`; 2.65 KB of JS, no inline scripts |

### Frontend protections — **COMPLETE (configuration), UNVERIFIED (enforcement)**

`public/_headers` ships with the build and is ready for Cloudflare Pages / Netlify style static hosts:

- `Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self'; script-src
  'self'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action
  'none'; frame-ancestors 'none'; upgrade-insecure-requests`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: accelerometer=(), camera=(), geolocation=(), gyroscope=(), microphone=(),
  payment=(), usb=(), interest-cohort=()`
- `X-Frame-Options: DENY`
- Long-lived immutable caching for `/assets/*` and `/images/*`

**CSP compatibility was designed for, not assumed:** Vite's inline module-preload polyfill is disabled
(`modulePreload.polyfill = false`), there are no inline `<script>` or `<style>` blocks in the built
HTML (verified by grep), and no third-party origins are used. JavaScript sets element styles through
CSSOM (allowed by CSP) rather than inline `style` attributes.

`_headers` is a **host-level file**. `vite preview` and the dev server do not apply it, so the headers
are **not active anywhere yet**. They must be verified on the real host after deployment (see §19).

### Privacy — **COMPLETE**

No analytics, no tracking pixels, no cookies, no chat widgets, no maps embed, no font CDN, no form,
no customer data stored anywhere. The page discloses that it is a demonstration website in the contact
block and the footer.

---

## 12. Dependency audit results

`bun audit` (the package manager used for install, with a real lockfile):

```
No vulnerabilities found (checked 165 packages) [581.00ms]
```

`npm audit` could not run because the repository uses `bun.lock` — `npm` refuses without a
`package-lock.json` (`ENOLOCK`). This is a tooling limitation, not a finding; the equivalent audit was
executed with the package manager that owns the lockfile.

Runtime dependencies are only the two self-hosted font families (`@fontsource/cormorant-garamond`,
`@fontsource/manrope`). Dev dependencies are `vite 6.4.6`, `typescript 5.9.3`, `eslint 9.39.5`,
`@eslint/js`, `typescript-eslint 8.74.0`. No dependency is unused. `sharp` was installed temporarily to
generate the WebP/OG/icon assets and then **removed** — it is not part of the project.

Unresolved vulnerabilities: **none reported**. Nothing was upgraded blindly or removed to make the
audit pass.

---

## 13. Performance measurements

Measured from the production build output and the served `dist/`:

| Metric | Value |
| --- | --- |
| Total `dist/` | **1.2 MB** (including fonts and all imagery) |
| JavaScript | **2.65 kB** raw, **1.27 kB** gzip |
| CSS | **19.94 kB** raw, **4.95 kB** gzip |
| HTML | 24.6 kB raw, ~5.2 kB gzip |
| Images | 856 KB for 26 WebP files (13 plates × 2 widths) |
| Largest image | hero 1300 px — 69 KB; hero 800 px — 28 KB |
| Fonts (woff2, latin only) | ~100 KB across 6 files |
| Network requests, cold dev load | 31–33 |
| Layout stability | Every `<img>` carries `width`/`height` and every card has a fixed `aspect-ratio`, so images cannot cause layout shift |

Optimisations applied: WebP encoding (quality 76) at two widths per image with `srcset`/`sizes`;
`loading="lazy"` + `decoding="async"` on all below-the-fold images; `fetchpriority="high"` and a
`<link rel="preload">` with `imagesrcset` for the hero; hero animation is transform-only; reveals are
opacity/transform; no animation library; no icon font; no CSS framework.

**Not measured — stated as a limitation:** Largest Contentful Paint, Cumulative Layout Shift scores
and a Lighthouse report. The preview renderer was not producing paint/LCP entries in this session
(`performance.getEntriesByType('paint')` returned empty, `document.hasFocus()` false), so any LCP
figure would have been invented. Navigation timings from the served build were
`DOMContentLoaded 109 ms`, `load 197 ms` on localhost with warm cache — an environment measurement,
not a field score, and not a substitute for Lighthouse.

---

## 14. Actual build and test results

All commands run in the project root; exit status captured without masking.

| Command | Result |
| --- | --- |
| `npm run typecheck` (`tsc --noEmit`, strict) | **PASS**, exit 0 |
| `npm run lint` (`eslint .`, flat config, `no-console` as error) | **PASS**, exit 0, 0 warnings |
| `npm run build` (`tsc --noEmit && vite build`) | **PASS**, exit 0, 10 modules, built in 509 ms |
| `bun audit` | **PASS**, 0 vulnerabilities in 165 packages |
| Production server check (`vite preview` on 127.0.0.1:4173) | `/` 200 `text/html`; `/images/hero-1300.webp` 200 `image/webp`; CSS 200 `text/css`; JS 200 `text/javascript`; `/favicon.svg` 200 `image/svg+xml`; `/robots.txt` 200 `text/plain` |
| Broken reference scan of built HTML | No missing `src`/`href` targets |
| Browser console | No errors (only Vite's dev HMR messages) |
| Network failures | None — all images, fonts and assets returned 200 |

There are **no automated tests**, because there is no application logic beyond navigation, menu and
reveal behaviour — the brief asked not to over-engineer. Behaviour was verified in the browser instead
(§9, §10).

Verification during the build also caught and fixed real defects:

1. **Hero photography was invisible** — negative `z-index` on the hero image and scrim placed them
   behind the section background. Rebuilt the stacking order (`0 / 1 / 2`) and re-verified.
2. **The gallery left a hole** — the fifth tile spanned two columns after two single tiles, forcing a
   third row with an empty cell. Rebalanced the grid to 2+1 / 1+1+1.
3. **The WhatsApp button appeared with no verified number** — `.btn { display:inline-flex }` overrode
   the `hidden` attribute. Added a global `[hidden] { display: none !important }` so unverified
   channels can never render. This was a genuine privacy/accuracy bug, not a styling nit.
4. **Outline button hover lost its label on the hero** — `background: currentColor` turned the button
   ivory while the text stayed ivory. Split the hero and scrolled-header hover states.
5. **Footer muted text was ~4.4:1** — raised two rgba values to reach 8.5:1 and 5.7:1.

---

## 15. Desktop and mobile screenshots

Captured from the running dev server during review.

| View | File |
| --- | --- |
| Desktop hero (1280) | `screenshots/01-hero-desktop.png` |
| Desktop services (1280) | `screenshots/03-services-desktop.png` |
| Desktop projects (1280) | `screenshots/04-projects-desktop.png` |
| Desktop process (1280) | `screenshots/05-process-desktop.png` |
| Desktop contact (1280) | `screenshots/06-contact-desktop.png` |
| Mobile hero (390×844) | `screenshots/07-hero-mobile.png` |
| Mobile menu (390) | `screenshots/08-menu-mobile.png` |
| Mobile about (390) | `screenshots/09-about-mobile.png` |
| Mobile services (390) | `screenshots/10-services-mobile.png` |
| Mobile contact (390) | `screenshots/11-contact-mobile.png` |
| Mobile footer (390) | `screenshots/12-footer-mobile.png` |

Capture-area caveats, stated rather than hidden: the desktop hero still was taken in a 1440 px layout
and is cropped to 1280 px wide and 720 px of the 900 px viewport, so its right edge (the header CTA)
and the hero's CTA row fall outside the frame. The layout itself was measured as fitting at every
width (§9) and the mobile hero shows the full composition including both CTAs. No screenshot was
fabricated, retouched or recreated.

---

## 16. Unverified business information

Nothing below was invented. Each item is either confirmed by the brief or explicitly pending.

| Item | State |
| --- | --- |
| Business name "Yash Modular World" | Confirmed by brief |
| City / state / country (Hyderabad, Telangana, India) | Confirmed by brief |
| Phone number | **UNVERIFIED — deliberately omitted** |
| Email address | **UNVERIFIED — deliberately omitted** |
| WhatsApp number | **UNVERIFIED — deliberately omitted; button stays hidden** |
| Studio street address | **UNVERIFIED — omitted** |
| Years in business, project counts, team size, awards | **Not stated anywhere** |
| Customer testimonials / ratings / reviews | **None** — none were supplied and none were invented |
| Founder or company history | **None** — the About copy describes approach, not biography |
| The six service categories | **SIMULATED / PROPOSED** — labelled as proposed on the page |
| Gallery captions ("Kitchens", "Wardrobes", …) | Category labels only, with an explicit note that the images are not completed YMW projects |
| Opening hours, service areas, pricing | **Not stated** |

**All contact fields are centrally configurable in `src/config.ts`.** Setting `phone`, `phoneRaw`,
`email`, `streetAddress` and `mapsUrl` immediately renders the phone/email rows, points the
consultation CTA at a real channel, reveals the WhatsApp button with a pre-filled message, and hides
the "being confirmed" note — no markup changes required.

> Demonstration note shown to visitors, verbatim: *"Direct phone, email and WhatsApp details are
> being confirmed with the studio for this demonstration site. Please use the channels shared with
> you by Yash Modular World."*

---

## 17. Remaining limitations

1. **Client logo not supplied** — temporary monogram/wordmark in place (§5). Favicon and social card
   are derived from the temporary mark and must be regenerated with the real logo.
2. **No real project photography** — all 13 plates are **AI-generated representative imagery**
   (produced for this project with Freebuff's image generator; originals kept in `assets-src/`, no
   third-party stock licence to clear). They are labelled as inspiration on the page and must be
   replaced with YMW's own photographs before a public launch, at which point the disclaimer should be
   removed.
3. **Security headers not active** — `_headers` is host-level configuration; nothing in this session
   could verify enforcement. GitHub Pages ignores `_headers` entirely; use a host that honours it
   (§19) or configure the same headers at the edge.
4. **`og:image` is a root-relative path** — Open Graph requires an absolute URL. It must be pointed at
   the production domain at launch, together with the canonical URL (intentionally absent while no
   domain is confirmed).
5. **Lighthouse / LCP / CLS not measured** — see §13. No score is claimed.
6. **Focus-ring appearance not screenshot-verified** — the preview renderer never held OS focus
   (`document.hasFocus()` was false), so `:focus-visible` did not activate under simulated Tab. The
   rules exist with deliberately high-contrast colours and 3 px offset; confirm visually in a real
   browser window.
7. **Desktop about/footer stills were not usable** — captures clipped the second column when the
   preview panel narrowed. Those two views were verified by measurement and are covered by the mobile
   equivalents; no substituted image was used.
8. **Reduced-motion support is code-complete but not runtime-emulated** — media-query emulation was
   not available in this toolchain. The CSS block and the JS guard are in place.
9. **Single page only** — by instruction. There is no services detail page, no blog, no privacy policy
   page; the site makes no compliance claims.

---

## 18. Local development instructions

Requirements: Node 20+ (or Bun 1.1+), npm or bun.

```bash
bun install            # or: npm install
bun run dev            # Vite dev server on http://127.0.0.1:5173
bun run build          # typecheck + production build into dist/
bun run preview        # serve dist/ on http://127.0.0.1:4173
bun run typecheck      # tsc --noEmit
bun run lint           # eslint .
bun audit              # dependency vulnerability scan
```

Editing business details: `src/config.ts`. Editing colour, type or spacing: `:root` in
`src/styles.css`. Editing copy: `index.html`.

Replacing imagery: drop a JPEG/PNG into `assets-src/`, generate WebP variants at 720 px and 1100 px
(1300 px for the hero), write them to `public/images/`, and update the `src`, `srcset`, `width` and
`height` attributes together so the intrinsic ratio stays correct.

---

## 19. Recommended deployment configuration

- **Host:** a static host that honours a `_headers` file — Cloudflare Pages or Netlify. (Vercel uses
  `vercel.json`; GitHub Pages ignores custom headers.)
- **Build command:** `npm run build` · **Output directory:** `dist` · **Node:** 20+
- **Protocol:** HTTPS only; keep `upgrade-insecure-requests` and HSTS.
- **Verify after deploy:** `curl -I` the page and confirm CSP, HSTS, `X-Content-Type-Options`,
  `Referrer-Policy`, `Permissions-Policy` and `X-Frame-Options` are present, then load the page and
  check DevTools for CSP violations (fonts, images and the module script must all load).
- **Before public launch:**
  1. Add verified phone/email/WhatsApp to `src/config.ts` and rebuild.
  2. Replace the placeholder logo and all representative imagery.
  3. Set the absolute `og:image` URL and add a canonical URL.
  4. Replace `public/robots.txt` with an allow rule and remove
     `<meta name="robots" content="noindex, nofollow">` — **indexing is intentionally disabled now**.
  5. Re-run `npm run build` and the header checks.

Suggested cache policy is already in `public/_headers` (immutable for `/assets/*` and `/images/*`).

---

## 20. Final release decision

**Ready for controlled client review — not approved for public launch.**

**Completed and tested:** the full single-page site, brand system, responsive behaviour at all six
target widths, keyboard-reachable navigation and mobile menu, semantic structure, alt text, contrast
ratios, reduced-motion handling, strict typecheck, lint, production build, dependency audit, CSP-ready
markup, and an end-to-end HTTP check of the built output.

**Simulated, and labelled as such on the page:** the photography and the six service categories.

**Unverified, and deliberately left blank rather than invented:** phone, email, WhatsApp, street
address, history, statistics and testimonials.

**Blocked in this environment:** the original logo (not supplied), enforcement of the security headers
(host-level), and Lighthouse/LCP/CLS scoring (no working measurement path).

The design goal — a premium, restrained interior-design studio presence that does not overstate what
the business has done — is met. The remaining work is client-supplied content and hosting verification,
not engineering.
