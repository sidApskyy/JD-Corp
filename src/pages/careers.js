import { boot, gsap, $, $$, reduced, finePointer, heading, eyebrow, picture, pageHero, ctaBand } from "../core.js";
import { careers as K } from "../content-detail.js";

const render = () => `
  ${pageHero({ ...K.hero, index: "07 / ", media: picture("office-light", "Warm lights above walnut shelving and a brass world map", "", true) })}

  <section class="kwhy">
    <div class="wrap">
      <div class="split-head">
        <div>${eyebrow("Why JD CORP")}${heading("Work that connects", "to other work.")}</div>
        <p class="lede">A single project here can need a surveyor, an engineer, an analyst, a trader, a host and a storyteller. You will meet all of them.</p>
      </div>
      <div class="kwhy-grid">
        ${K.why.map((w, k) => `<article class="kw" data-spot data-reveal><span class="mono">0${k + 1}</span><h3 class="display">${w.t}</h3><p>${w.d}</p></article>`).join("")}
      </div>
    </div>
  </section>

  <section class="kfields">
    <div class="wrap">
      ${eyebrow("Fields we hire across")}
      <ul class="kf-list" aria-label="Fields">
        ${K.fields.map((f) => `<li><span class="display">${f}</span></li>`).join("")}
      </ul>
    </div>
  </section>

  ${ctaBand({ eyebrow: "Applications", title: K.apply.title, accent: K.apply.accent, copy: K.apply.copy, image: "office-desk", label: "Write to us" })}
`;

function setupFields() {
  if (reduced) return;
  gsap.from(".kf-list li span", { y: 90, opacity: 0, stagger: 0.06, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".kf-list", start: "top 80%", once: true } });
}

boot({ page: "careers", render, setup: setupFields });
