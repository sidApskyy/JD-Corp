# JD CORP cinematic website

- Stack: Vite multi-page (index, about, businesses, engage, projects, contact `.html`), vanilla JS, GSAP ScrollTrigger, Lenis.
- `src/content.js` holds all copy, the seven businesses, image assignments and the contact email.
- `src/core.js` is the shared shell (nav, menu overlay, curtain page transitions, footer, cursor), motion system and reusable sections; `src/pages/*.js` render and animate each page.
- Styles: `src/styles.css` (base + shared components), `src/pages.css` (page sections).
- Media rule: each video appears once on the site (hero-boardroom → home hero, walkthrough → home walk, about-wall → About hero, contact-corridor → Contact hero). Avoid repeating an image within a page.
- `npm run build:media` stabilises/grades raw footage from `videos/web/` into `public/media/` (cache in `.media-work/`).
- `npm run build:images` optimises source images from `public/images/` into `public/media/img/` (edit the map in `scripts/build-images.mjs` to add images).
- `npm run dev` / `npm run build`. Verify with `npm run build` and a browser pass over all six pages (desktop + ~390px mobile).
