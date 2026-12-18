import { boot, gsap, lenis, $, $$, reduced, heading, eyebrow, picture, pageHero, ctaBand, planMarkup, setupPlan } from "../core.js";
import { projectsPage as P } from "../content.js";

const gallery = P.gallery.slice(1);

const render = () => `
  ${pageHero({ ...P.hero, index: "04 / ", media: picture("ca-roads", P.gallery[0].alt, "", true) })}

  <section class="poverview">
    <div class="wrap poverview-grid">
      <div>
        ${eyebrow(P.overview.eyebrow)}
        ${heading(P.overview.title, P.overview.accent)}
      </div>
      <div>
        <p class="lede">${P.overview.copy}</p>
        <dl class="pfacts">${P.overview.facts.map((f) => `<div data-reveal><dt class="mono">${f.k}</dt><dd class="display">${f.v}</dd></div>`).join("")}</dl>
      </div>
    </div>
  </section>

  <section class="pgallery">
    <div class="pgallery-pin">
      <div class="pgallery-head wrap">
        ${eyebrow("From the site / 01 — 0" + P.gallery.length)}
        <p class="pgallery-count display"><span class="pg-now">02</span><span>/0${P.gallery.length}</span></p>
      </div>
      <div class="pgallery-track">
        ${gallery
          .map(
            (g) => `
          <figure class="pslide" data-pslide="${g.n}" tabindex="0" role="button" aria-label="Expand photograph: ${g.t}">
            <div class="pslide-media">${picture(g.img, g.alt, "", false, "(max-width: 900px) 100vw, 55vw")}</div>
            <figcaption><span class="mono">${g.n}</span>${g.t}</figcaption>
          </figure>`
          )
          .join("")}
      </div>
      <div class="pgallery-bar"><i></i></div>
    </div>
  </section>

  <section class="playout">
    <div class="wrap playout-grid">
      <div>
        ${eyebrow(P.plan.eyebrow)}
        ${heading(P.plan.title, P.plan.accent)}
        <p class="lede">${P.plan.copy}</p>
        <ul class="playout-legend mono">
          <li><i class="lg-road"></i>Spine & internal roads</li>
          <li><i class="lg-plot"></i>Measured plots</li>
          <li><i class="lg-tree"></i>Planted edges</li>
          <li><i class="lg-office"></i>Sales office</li>
        </ul>
      </div>
      ${planMarkup()}
    </div>
  </section>

  <div class="lightbox" role="dialog" aria-modal="true" aria-label="Site photographs" hidden>
    <div class="lb-backdrop"></div>
    <figure class="lb-figure">
      <div class="lb-media"></div>
      <figcaption class="lb-cap"><span class="mono lb-n"></span><span class="lb-t"></span></figcaption>
    </figure>
    <p class="lb-count mono"></p>
    <button class="lb-btn lb-prev" aria-label="Previous photograph"><span>←</span></button>
    <button class="lb-btn lb-next" aria-label="Next photograph"><span>→</span></button>
    <button class="lb-close" aria-label="Close"><span></span><span></span></button>
  </div>

  ${ctaBand({ ...P.next, image: "ivory-joinery", label: "Discuss Your Next Project" })}
`;

function setupGallery() {
  if (reduced) return;
  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px)", () => {
    const track = $(".pgallery-track");
    const slides = $$(".pslide");
    const dist = () => track.scrollWidth - innerWidth + 80;
    const tween = gsap.to(track, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: {
        trigger: ".pgallery",
        start: "top top",
        end: () => `+=${dist() * 1.2}`,
        scrub: 1,
        pin: ".pgallery-pin",
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          $(".pgallery-bar i").style.transform = `scaleX(${self.progress})`;
          $(".pg-now").textContent = `0${Math.min(slides.length, Math.floor(self.progress * slides.length) + 1) + 1}`;
        }
      }
    });
    slides.forEach((s) => {
      gsap.fromTo(s.querySelector("img"), { xPercent: -10, scale: 1.15 }, { xPercent: 10, scale: 1.15, ease: "none", scrollTrigger: { trigger: s, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      gsap.fromTo(s, { rotate: 2, y: 30 }, { rotate: -1, y: -10, ease: "none", scrollTrigger: { trigger: s, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
    });
    return () => tween.scrollTrigger?.kill();
  });
}

function setupLightbox() {
  const lb = $(".lightbox");
  if (!lb) return;
  const media = $(".lb-media", lb);
  const items = gallery;
  let idx = 0, open = false, lastFocus = null;
  const fill = (i, dir = 0) => {
    const g = items[i];
    $(".lb-n", lb).textContent = g.n;
    $(".lb-t", lb).textContent = g.t;
    $(".lb-count", lb).textContent = `${i + 1} / ${items.length}`;
    media.innerHTML = picture(g.img, g.alt, "", true, "92vw");
    const im = media.querySelector("img");
    im.classList.remove("ph");
    im.style.opacity = 1;
    if (!reduced) {
      gsap.fromTo(media, { opacity: 0, x: dir * 46, scale: 0.985 }, { opacity: 1, x: 0, scale: 1, duration: 0.65, ease: "expo.out" });
    }
  };
  const show = (i, dir = 1) => {
    idx = (i + items.length) % items.length;
    fill(idx, dir);
  };
  const openLb = (i) => {
    idx = i;
    open = true;
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.classList.add("lb-open");
    lenis?.stop();
    fill(idx);
    if (!reduced) gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" });
    $(".lb-close", lb).focus();
  };
  const closeLb = () => {
    if (!open) return;
    open = false;
    const done = () => {
      lb.hidden = true;
      document.body.classList.remove("lb-open");
      lenis?.start();
      lastFocus?.focus?.();
    };
    if (reduced) done();
    else gsap.to(lb, { opacity: 0, duration: 0.3, ease: "power1.in", onComplete: done });
  };
  $$(".pslide").forEach((f, i) => {
    f.addEventListener("click", () => openLb(i));
    f.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLb(i);
      }
    });
  });
  $(".lb-close", lb).addEventListener("click", closeLb);
  $(".lb-backdrop", lb).addEventListener("click", closeLb);
  $(".lb-prev", lb).addEventListener("click", () => show(idx - 1, -1));
  $(".lb-next", lb).addEventListener("click", () => show(idx + 1, 1));
  document.addEventListener("keydown", (e) => {
    if (!open) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") show(idx - 1, -1);
    if (e.key === "ArrowRight") show(idx + 1, 1);
  });
  // swipe to navigate
  let sx = null;
  lb.addEventListener("pointerdown", (e) => (sx = e.clientX));
  lb.addEventListener("pointerup", (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx;
    sx = null;
    if (Math.abs(dx) > 56) show(idx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });
}

boot({
  page: "projects",
  render,
  setup: () => {
    setupGallery();
    setupPlan();
    setupLightbox();
  }
});
