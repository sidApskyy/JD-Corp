import { boot, gsap, ScrollTrigger, $, $$, reduced, heading, eyebrow, picture, pageHero, ctaBand } from "../core.js";
import { responsibility as R } from "../content-detail.js";

const render = () => `
  ${pageHero({ ...R.hero, index: "06 / ", media: picture("ca-landscaped", "Concrete road edged with planting beside marked plots", "", true) })}

  <section class="rpillars">
    <div class="wrap">
      <div class="split-head">
        <div>${eyebrow("Four things we look after")}${heading("The ground, the build,", "the people, the long hold.")}</div>
        <p class="lede">Responsibility is not a separate department. It is how each of the seven businesses is expected to work.</p>
      </div>
      <div class="rp-list">
        ${R.pillars
          .map(
            (p) => `
          <article class="rp" data-reveal>
            <span class="rp-n display">${p.n}</span>
            <h3 class="display">${p.t}</h3>
            <p>${p.d}</p>
          </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="rcommit">
    <div class="rcommit-media">${picture("sketch-port", "")}</div>
    <div class="wrap rcommit-grid">
      <div>
        ${eyebrow("What you can hold us to")}
        ${heading("Commitments,", "in plain terms.")}
        <p class="rcommit-note">${R.note}</p>
      </div>
      <ul class="rc-list">
        ${R.commitments.map((c, k) => `<li><span class="rc-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span><span class="mono">0${k + 1}</span><p>${c}</p></li>`).join("")}
      </ul>
    </div>
  </section>

  ${ctaBand({ eyebrow: "The twenty-year test", title: "Would we keep it?", accent: "Then we build it.", copy: "Tell us about the plot, the project or the partnership. We will tell you honestly how we would approach it.", image: "walnut-ribbed" })}
`;

function setupCommitments() {
  const items = $$(".rc-list li");
  items.forEach((li) =>
    ScrollTrigger.create({ trigger: li, start: "top 80%", onEnter: () => li.classList.add("is-on"), onLeaveBack: () => li.classList.remove("is-on") })
  );
  if (reduced) return items.forEach((li) => li.classList.add("is-on"));
  gsap.fromTo(".rcommit-media img", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".rcommit", start: "top bottom", end: "bottom top", scrub: true } });
}

boot({ page: "responsibility", render, setup: setupCommitments });
