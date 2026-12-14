import { boot, gsap, $, $$, reduced, finePointer, heading, eyebrow, picture, pageHero, ctaBand, chainMarkup, rulesMarkup, setupChain, splitWords } from "../core.js";
import { about, businesses, img, vid } from "../content.js";

const render = () => `
  ${pageHero({
    ...about.hero,
    index: "01 / ",
    media: `<video src="${vid("about-wall")}" poster="${vid("about-wall", "jpg")}" muted loop playsinline autoplay preload="auto"></video>`
  })}

  <section class="brief">
    <div class="wrap brief-grid">
      <div class="brief-copy">
        ${eyebrow(about.brief.eyebrow)}
        ${heading(about.brief.title, about.brief.accent)}
        ${about.brief.paras.map((p) => `<p class="brief-p" data-reveal>${p}</p>`).join("")}
        <dl class="brief-groups">${about.brief.groups.map((g) => `<div data-reveal><dt class="mono">${g.k}</dt><dd>${g.v}</dd></div>`).join("")}</dl>
      </div>
      <figure class="brief-figure" data-clip>
        ${picture("exec-office", "The JD CORP executive office with walnut shelving and an illuminated brass world map")}
        <figcaption class="mono">The executive office</figcaption>
      </figure>
    </div>
  </section>

  <section class="chain">
    <div class="wrap">
      <div class="split-head">
        <div>${eyebrow(about.chain.eyebrow)}${heading(about.chain.title, about.chain.accent)}</div>
        <p class="lede">${about.chain.copy}</p>
      </div>
      ${chainMarkup()}
    </div>
  </section>

  <section class="purpose">
    <div class="purpose-media">${picture("golden-path", "A golden path winding through misty mountains")}</div>
    <div class="purpose-shade"></div>
    <div class="purpose-inner wrap">
      ${eyebrow(about.purpose.eyebrow)}
      <p class="purpose-quote display" data-words>${splitWords(about.purpose.quote)} <em>${splitWords(about.purpose.accent)}</em></p>
    </div>
  </section>

  <section class="rules">
    <div class="wrap">
      <div class="split-head">
        <div>${eyebrow(about.rules.eyebrow)}${heading(about.rules.title, about.rules.accent)}</div>
        <p class="lede">${about.rules.copy}</p>
      </div>
      ${rulesMarkup()}
    </div>
  </section>

  <section class="directory">
    <div class="wrap">
      <div class="split-head">
        <div>${eyebrow(about.directory.eyebrow)}${heading(about.directory.title, about.directory.accent)}</div>
        <p class="lede">${about.directory.copy}</p>
      </div>
      <ul class="dir-list">
        ${businesses
          .map(
            (b) => `
          <li data-reveal>
            <a href="/businesses/${b.id}.html" class="dir-row" data-thumb="${img(b.thumb, 640)}" data-cursor="open">
              <span class="mono">${b.n}</span>
              <span class="dir-name">${b.name}</span>
              <em>${b.line}</em>
              <span class="dir-group mono">${b.group}</span>
            </a>
          </li>`
          )
          .join("")}
      </ul>
    </div>
    <div class="dir-preview" aria-hidden="true"><img alt="" /></div>
  </section>

  ${ctaBand({ eyebrow: "Before the first drawing", title: "Every landmark began as", accent: "a conversation.", copy: "A plot, a project or a partnership? Tell us about it.", image: "portal" })}
`;

function setupDirectory() {
  const preview = $(".dir-preview");
  const pimg = preview.querySelector("img");
  if (!finePointer || reduced) return;
  const px = gsap.quickTo(preview, "x", { duration: 0.6, ease: "power3" });
  const py = gsap.quickTo(preview, "y", { duration: 0.6, ease: "power3" });
  const rot = gsap.quickTo(preview, "rotate", { duration: 0.8, ease: "power3" });
  let lastX = 0;
  window.addEventListener("mousemove", (e) => {
    px(e.clientX);
    py(e.clientY);
    rot(Math.max(-12, Math.min(12, (e.clientX - lastX) * 0.6)));
    lastX = e.clientX;
  });
  $$(".dir-row").forEach((row) => {
    row.addEventListener("mouseenter", () => {
      pimg.src = row.dataset.thumb;
      preview.classList.add("is-on");
    });
    row.addEventListener("mouseleave", () => preview.classList.remove("is-on"));
  });
}

function setupPurpose() {
  if (reduced) return;
  gsap.fromTo(".purpose-media img", { scale: 1.25, yPercent: -8 }, { scale: 1, yPercent: 8, ease: "none", scrollTrigger: { trigger: ".purpose", start: "top bottom", end: "bottom top", scrub: true } });
}

boot({
  page: "about",
  render,
  setup: () => {
    setupChain();
    setupPurpose();
    setupDirectory();
  }
});
