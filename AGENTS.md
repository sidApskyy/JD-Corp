# JD CORP cinematic website

- Stack: Vite multi-page, vanilla JS, GSAP ScrollTrigger, Lenis.
- `pages.config.js` is the page registry — titles, meta, og images, which script each HTML loads. `node scripts/gen-pages.mjs` regenerates all HTML shells + `public/sitemap.xml` + `public/robots.txt`. Set `SITE_URL` env for the canonical domain. Vite `build.rollupOptions.input` reads the same registry.
- 16 pages: home + about, businesses, engage, projects, responsibility, careers, contact, 7× `businesses/<slug>.html` (one template `src/pages/business.js` driven by `data-business` + `src/content-detail.js`), 404.
- `src/content.js` holds all copy, the seven businesses, image assignments, contact email and `formEndpoint` (paste a Formspree/Getform endpoint to make the form POST; empty = mailto fallback).
- `src/content-detail.js` holds the long copy for business detail pages, Responsibility and Careers.
- `src/core.js` is the shared shell (nav, menu overlay, curtain page transitions, footer, cursor), motion system and reusable sections; `src/pages/*.js` render and animate each page.
- Styles: `src/styles.css` (base + shared components), `src/pages.css` (page sections).
- Media rule: each video appears once on the site (hero-boardroom → home hero, walkthrough → home walk, about-wall → About hero, contact-corridor → Contact hero). Avoid repeating an image within a page.
- `npm run build:media` stabilises/grades raw footage from `videos/web/` into `public/media/` (cache in `.media-work/`). Chapter timings land in `public/media/walkthrough.json`; keep `content.js` walk chapters in sync with clip order.
- `npm run build:images` optimises source images from `images/` into `public/media/img/` at 640/1280/1920 (+2560 for full-bleed slots) in WebP **and AVIF** + jpg fallback (edit the map in `scripts/build-images.mjs` to add images). Raw originals live in `images/` (outside `public/` so they don't ship to dist). If `images/upscaled/<key>.jpg|png` exists it is preferred over the original — regenerate those with `node scripts/upscale-batch.mjs` (needs the Real-ESRGAN binary in `.tools/`, sub-1800px sources only). Placeholders (base64 LQIP in `src/imgmanifest.js`) regenerate with `node scripts/gen-lqip.mjs` or any full build:images run; the blur-up "developing photo" reveal is driven by `img.ph` in core.js — never put `.ph` on images GSAP animates filter/opacity on (hx-* hero layers). When the client supplies original-resolution photos, drop them into `images/` replacing the WhatsApp versions and delete the matching `images/upscaled/` file so the real pixels win.
- Animation gotcha: never put a CSS `transition` on `transform`/`opacity` for elements GSAP also animates — the transition fights per-tick writes and elements freeze at their start state.
- `npm run start` serves `dist/` in production (Node static server with byte-range support for video — needed because Render Web Services run a server; Static Sites do not).
- `npm run dev` / `npm run build`. Verify with `npm run build` plus a browser pass over all pages (desktop + ~390px mobile). Headless capture scripts live in `.verification/` (`pages.mjs`, env: `W`, `H`, `TAG`, `ONLY`).

## Performance rules (measured in Phase 2 — do not regress)

- Never scrub or transition a CSS `filter` on large images — it repaints the full layer every frame. Dim via a black overlay's opacity instead (see `.hx-dim`), blur via a scaled-down LQIP that is inherently soft.
- The blur-up reveal is opacity-only for this reason: `setupPhotos` copies the LQIP onto the image's host container (`.lqip-host`) and the sharp photo crossfades over it.
- No `filter: blur()` on oversized decorative layers — use multi-stop radial-gradients instead (`.amb-glow`).
- `.grain` must stay small (inset -10%) — it was once inset -100%, a 9x-viewport composited layer.
- `ScrollTrigger.config({ ignoreMobileResize: true })` is load-bearing — removing it makes mobile pinned sections jump when the address bar shows/hides.
- The walkthrough blob swap (memory-resident video for butter-smooth scrubbing) only happens while the user is still and far from the walk section — a pipeline reset mid-scroll costs a ~150ms frame. Don't revert to unconditional swapping.
- Frame-time harness: `.verification/perf.mjs` (env `W`, `H`, `TAG`, `ONLY`) — scrolls with real wheel input under uncapped frame rate and reports per-800px-band p95. Budget: no band over 20ms, p95 under 12ms.
- WINDOWS GOTCHA: always kill the dev/preview server (port 3000) before `npm run build` — in-flight video streams hold `dist/media/*.mp4` open and vite's rimraf dies with EPERM (delete-pending). Sequence: kill server, build, restart server.
- Easing grammar (keep consistent): `none` for scrubbed tweens, `expo.out` for entrances, `powerN.in` for exits, `expo.inOut` for large moves, `sine.inOut` only for infinite yoyo loops.

## Interaction rules (Phase 3 — do not regress)

- NO cursor-following effects — the client removed them repeatedly (custom cursor, magnetic buttons, tilt, mouse-follow previews are all deleted; do not reintroduce). Interactions respond to scroll, drag, click, hover-in-place.
- CSS press/hover feedback on elements GSAP also animates must use the independent `scale`/`translate` properties, never `transform` transitions.
- The doors strip and any pinned horizontal scroller: horizontal drags map to page scroll (see setupDoors) with click suppression after drags. Only active while pinned.
- Cross-document view transitions: `@view-transition` in styles.css + "onpagereveal" detection in core.js. Supported browsers morph clicked cards into destination heroes (view-transition-name "jdhero" handoff via sessionStorage) and SKIP the curtain; unsupported browsers keep the curtain. Both paths must stay in sync when navigation markup changes.
- Lightbox/finder overlays stop lenis while open; always restart on close including the Escape path.
- Hero opening: dark walnut room + lit window; at rest the wall is OUT OF FOCUS with logo.png over it (`.hx-plate`), scrolling focus-pulls the room sharp. The blur is BAKED into derivative assets (jd-wall-blur / jd-wall-sign-blur, generated with PIL from the upscaled wall + sign crop) and crossfaded with opacity — NEVER scrub a live blur filter (repaint cost, the Phase 2 lesson). Client wants the logo visible in the opening — do not remove it again. Mobile uses art-directed jd-wall-sign(+blur) portrait keyhole crop via picture source media queries — keep crops in sync if the wall photo changes.
- Shelf section camera-zooms office-shelf 2.1x: it has a 3840 tier (ZOOMED set in build-images.mjs) and a zoom-aware `sizes` ("285vh" phones / "210vw" desktop) — keep sizes in sync with the zoom factor. Its upscaled input is Real-ESRGAN x4 blended 80/20 with the original + light grain (pure AI output looked painted). Don't add `will-change: transform` to `.shelf-cam` (locks raster at 1x before zoom). On phones `.shelf-cam` is the photo's full 3:2 box and the camera aims from real cover geometry.
- The deck auto-shuffles on a 4.6s interval: back card rides forward, but only while the section is >=25% visible, the deal has completed, no shuffle is mid-flight, and the user hasn't manually shuffled in the last 9s. Do not remove the visibility/manual-yield guards — an always-on timer wastes battery and fights the user.
- Maproom: same zoom rules as the shelf — office-map is in the ZOOMED set (3840 tier), upscaled input is ESRGAN x4 blended 80/20 + grain. Camera aims from real cover geometry, cranes (widens before pushing in), pins counter-scale to stay constant screen size, ken-burns drift lives on the inner img with 1.05 scale headroom (never translate a cover img without headroom — edges show).
- The project deck (.pcard) is slot-driven: poses interpolate from each card's continuous slot, never hard-tween fixed targets — shuffles tween the slot so scroll-fan and clicks coexist. Hover feedback uses CSS scale/translate (never transform).
- serve.mjs destroys file streams on client disconnect — removing that reintroduces the Windows build lock + production memory leak.
