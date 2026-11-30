# Urban Logistics Company India — Responsive Landing Page

A single-page React + Vite landing page built from the supplied Urban Logistics design references, brand guidelines, and content file. The page covers Header, Hero, Services, How It Works, Shipment Brief, and Footer, with a working local checklist download.

- **GitHub:** https://github.com/Ajai8027/urban-logistics-landing
- **Live deployment:** https://urban-logistics-landing.vercel.app
- **Vercel project:** https://vercel.com/ajaikarthicks-projects/urban-logistics-landing

## Stack and versions

| Item | Version |
| --- | --- |
| Node.js (local) | 24.19.0 |
| Node.js (project engine) | `>=22.12.0` |
| npm | 11.17.0 |
| React / React DOM | 19.2.0 |
| Vite | 7.2.2 |
| Styling | CSS Modules + global CSS custom properties |
| Lighthouse (QA only, not a dependency) | 13.6.0 |
| Browser used for checks | Microsoft Edge 158.0.4370.45 |

No runtime dependencies beyond React/React DOM were added. Lighthouse and Puppeteer Core were installed only in a temporary QA folder outside the repository.

## Setup and scripts

```bash
npm ci
npm run dev       # Vite dev server at http://127.0.0.1:5173
npm run build     # production output in dist/
npm run preview   # production preview at http://127.0.0.1:4173
```

`npm ci` may print an npm 11 `allow-scripts` notice for `esbuild`; the pinned build completes successfully. `npm audit --omit=dev` reports 0 production vulnerabilities. The supplied Vite 7.2.2 dev-toolchain has a known dev-server advisory fixed in 7.3.8; it does not affect the static production build, and the pinned baseline was retained as requested.

## Project structure

```text
.
├── index.html                  # Vite entry plus self-contained static preview fallback
├── package.json / package-lock.json
├── public/
│   ├── assets/                 # Supplied brand logo, hero illustration, service icons
│   └── shipment-checklist.txt  # Supplied downloadable checklist
├── src/
│   ├── main.jsx
│   ├── App.jsx                 # Composes header, main sections, footer
│   ├── App.module.css          # Skip link and main wrapper
│   ├── global.css              # Reset, palette tokens, focus and reduced-motion rules
│   ├── data/pageContent.json   # Verbatim supplied copy
│   └── components/
│       ├── Header/             # Logo, primary nav, accessible mobile menu
│       ├── Hero/               # Eyebrow, h1, body, two CTA anchors, illustration
│       ├── Services/           # Three service articles
│       ├── Process/            # Ordered three-step list
│       ├── ShipmentBrief/      # Dark contact band and checklist download
│       └── Footer/             # Tagline, footer nav, copyright
└── deliverables/               # Gitignored Google Drive handoff staging
    ├── screenshots/
    ├── lighthouse/
    ├── qa-report.json
    └── documentation copies
```

## Styling and responsive strategy

- **Palette:** forest `#0F5D55`, ink `#163C37`, muted `#48655F`, canvas `#F8F6EF`, mint `#DDEEE5`, white `#FFFFFF`, gold `#F4B84A`, line `#D1DDD4`.
- **Type:** Arial/system sans-serif only; no remote fonts. Hero heading 56px desktop / 38px mobile, body 18px desktop / 16px mobile, section headings 36px / 28px.
- **Layout:** `width: min(100% - gutters, 1120px)` with 20px mobile gutters, fluid `clamp()` spacing and type, Flexbox/Grid, and auto-fit service cards. No fixed page widths or absolute positioning for layout.
- **Breakpoints:** primary structural threshold near `48rem`; hero becomes two columns near `60rem`. Layout reflows continuously rather than only at named device widths.
- **Controls:** all interactive controls are at least 44px high.
- **200% zoom:** verified as an equivalent 720px CSS viewport at a 1440px physical width; no overflow was observed.

## Accessibility

- Semantic `header`, `nav`, `main`, `section`, `article`, `ol`, and `footer` landmarks.
- One `h1`, logical `h2`/`h3` order, descriptive link text.
- Visible skip link that is the first tab stop and reveals on focus.
- Mobile menu with `aria-expanded`, `aria-controls`, keyboard activation, Escape-to-close, focus return, and close-on-navigation.
- `:focus-visible` outlines on all controls and reduced-motion support.
- Informative hero image uses the supplied alt text; decorative service icons use `alt=""` and `aria-hidden="true"`.

## Static file preview

The root `index.html` contains a self-contained, semantic fallback page that renders the complete landing page when the file is opened directly from disk (for example in a static preview panel). When the project is served by Vite or deployed, React mounts into `#root`, sets `data-app-ready="true"`, and the fallback is removed from the DOM so only the React page remains. This keeps the project React-based while ensuring a plain file preview is never blank.

A file:// preview logs one expected `ERR_FILE_NOT_FOUND` for the Vite module entry because modules cannot run from disk; the visible page and its relative assets still display correctly. Vite dev/preview and the live deployment have zero console errors.

## Verification summary (2026-11-30, India Standard Time)

| Check | Result |
| --- | --- |
| `npm ci`, `npm run build`, `npm run preview` | Passed; no runtime console errors |
| Viewports 320 / 375 / 414 / 720 / 768 / 900 / 1024 / 1440 / 1600px | No horizontal overflow; no broken images; controls >= 44px |
| 200% zoom (emulated 720px CSS viewport) | Passed |
| `#services`, `#process`, `#contact`, skip link | All reach their targets |
| Mobile menu keyboard/touch behavior | Passed |
| Checklist download on live host | HTTP 200, 665 bytes, supplied text confirmed |
| Browsers | Edge 158 only; Chrome and Firefox were not installed (see limitations) |
| Mobile Lighthouse scores | 100, 100, 99 — **median 100** |

Lighthouse settings: final live URL, Mobile form factor, Navigation, Performance category only, default simulated throttling, fresh browser profile per run. Reports are in `deliverables/lighthouse/mobile-{1,2,3}.report.html` with matching JSON. Automated viewport/interaction results are in `deliverables/qa-report.json`. Full results for all 14 supplied cases are in `TEST_RESULTS.csv`.

## Credits

Brand treatment, palette, SVG artwork, copy, checklist, design diagrams, and starter source were supplied as original project materials. React and Vite retain their upstream licenses; no third-party photography, fonts, tracking, or backend services are used. See `SOURCE_CREDITS.txt` in the supplied inputs and `LICENSE` in this repository.

## Limitations

- Chrome and Firefox were not installed locally; browser checks and Lighthouse runs used Microsoft Edge 158 (Chromium-based). No actual-device testing was performed.
- 200% zoom was emulated by resizing the CSS viewport rather than invoking the browser zoom control.
- The Google Drive folder was prepared locally under `deliverables/` but was not uploaded or shared; authorized Drive credentials were not available.
- The page intentionally has no backend, forms, quote calculator, tracking, testimonials, or extra business information.
- Vercel SSO deployment protection was disabled so preview and deployment URLs are publicly viewable.
- Lighthouse scores are a point-in-time lab measurement, not field data or a performance certification.
