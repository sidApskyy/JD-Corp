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
- `npm run build:images` optimises source images from `images/` into `public/media/img/` at 640/1280/1920 WebP + jpg fallback (edit the map in `scripts/build-images.mjs` to add images). Raw originals live in `images/` (outside `public/` so they don't ship to dist).
- Animation gotcha: never put a CSS `transition` on `transform`/`opacity` for elements GSAP also animates — the transition fights per-tick writes and elements freeze at their start state.
- `npm run start` serves `dist/` in production (Node static server with byte-range support for video — needed because Render Web Services run a server; Static Sites do not).
- `npm run dev` / `npm run build`. Verify with `npm run build` plus a browser pass over all pages (desktop + ~390px mobile). Headless capture scripts live in `.verification/` (`pages.mjs`, env: `W`, `H`, `TAG`, `ONLY`).
