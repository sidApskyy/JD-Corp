import { boot, gsap, $, $$, reduced, heading, eyebrow, picture, pageHero, ctaBand, planMarkup, setupPlan } from "../core.js";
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
          <figure class="pslide" data-cursor="drag">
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

  ${ctaBand({ ...P.next, image: "ivory-joinery", label: "Tell us about your site" })}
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

boot({
  page: "projects",
  render,
  setup: () => {
    setupGallery();
    setupPlan();
  }
});
