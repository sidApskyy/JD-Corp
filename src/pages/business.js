import { boot, gsap, ScrollTrigger, $, $$, reduced, finePointer, splitChars, heading, eyebrow, picture, pageHero, ctaBand, faqMarkup } from "../core.js";
import { businesses, bizHref, img } from "../content.js";
import { details } from "../content-detail.js";

const id = document.body.dataset.business;
const i = Math.max(0, businesses.findIndex((b) => b.id === id));
const b = businesses[i];
const d = details[b.id];
const prev = businesses[i - 1];
const next = businesses[(i + 1) % businesses.length];

const render = () => `
  ${pageHero({ eyebrow: `${b.group} / The ${["first", "second", "third", "fourth", "fifth", "sixth", "seventh"][i]} door`, index: `JD / ${b.n} — `, title: b.name, accent: b.line, lede: b.copy, media: picture(b.img, b.alt, "", true) })}

  <section class="bintro">
    <div class="wrap bintro-grid">
      <aside class="bintro-side" data-reveal>
        <p class="mono kicker">At a glance</p>
        <dl>
          <div><dt class="mono">Group</dt><dd>${b.group}</dd></div>
          <div><dt class="mono">Door</dt><dd>${b.n} of 07</dd></div>
          <div><dt class="mono">You bring</dt><dd>${b.bring}</dd></div>
        </dl>
        <a href="/contact.html" class="btn btn-solid" data-magnetic><span>Enquire about ${b.name}</span></a>
      </aside>
      <div class="bintro-copy">
        <p class="bintro-lead display" data-words>${d.intro[0].split(" ").map((w) => `<span class="sw"><span>${w}</span></span>`).join(" ")}</p>
        <p class="bintro-p" data-reveal>${d.intro[1]}</p>
      </div>
    </div>
  </section>

  <section class="bservices">
    <div class="wrap">
      <div class="split-head">
        <div>${eyebrow("What it covers")}${heading("Three disciplines.", "One standard.")}</div>
        <p class="lede">Hover each to open it. Scope is agreed project by project, in writing.</p>
      </div>
      <div class="bsv">
        ${d.services
          .map(
            (s, k) => `
          <article class="bsv-item ${k === 0 ? "is-open" : ""}" tabindex="0" data-cursor="open">
            <span class="bsv-n display">0${k + 1}</span>
            <div class="bsv-body">
              <h3>${s.t}</h3>
              <p>${s.d}</p>
            </div>
            <span class="bsv-plus" aria-hidden="true"></span>
          </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="bapproach">
    <div class="wrap">
      ${eyebrow("How we work on it")}
      ${heading("In this order.", "Every time.")}
      <ol class="bsteps">
        <span class="bsteps-line"><i></i></span>
        ${d.approach.map((s, k) => `<li><span class="dot"></span><span class="mono">Step 0${k + 1}</span><strong>${s}</strong></li>`).join("")}
      </ol>
    </div>
  </section>

  <section class="bchain">
    <div class="wrap">
      <div class="split-head">
        <div>${eyebrow("In the chain")}${heading("Clean work in.", "Clean work out.")}</div>
        <p class="lede">Every business receives work from the one before it and hands clean work to the next. This is where ${b.name} sits.</p>
      </div>
      <div class="bchain-row">
        ${[prev, b, i < businesses.length - 1 ? next : null]
          .map((x, k) =>
            x
              ? `<a class="bchain-card ${k === 1 ? "is-here" : ""}" href="${bizHref(x)}" ${k === 1 ? 'aria-current="page"' : ""}>
                  <div class="bchain-media">${picture(x.thumb, "", "", false, "(max-width: 900px) 100vw, 30vw")}</div>
                  <span class="mono">${k === 0 ? "Receives from" : k === 1 ? "You are here" : "Hands on to"}</span>
                  <strong>${x.name}</strong><em>${x.line}</em>
                </a>`
              : `<div class="bchain-card bchain-end"><span class="mono">${k === 0 ? "The first door" : "The final door"}</span><strong>${k === 0 ? "Everything starts here" : "Where the guest arrives"}</strong></div>`
          )
          .join(`<span class="bchain-arrow" aria-hidden="true">→</span>`)}
      </div>
    </div>
  </section>

  <section class="faq">
    <div class="wrap faq-grid">
      <div>${eyebrow("Questions")}${heading("Before you", "get in touch.")}</div>
      ${faqMarkup(d.faq)}
    </div>
  </section>

  <a class="bnext" href="${bizHref(next)}" data-cursor="open">
    <div class="bnext-media">${picture(next.img, "", "", false)}</div>
    <div class="bnext-shade"></div>
    <div class="bnext-inner wrap">
      <span class="mono">Next door / ${next.n}</span>
      <span class="bnext-title display">${splitChars(next.name)}</span>
      <em>${next.line}</em>
    </div>
  </a>

  ${ctaBand({ eyebrow: `Start with ${b.name}`, title: "Bring us the brief.", accent: "We will seat it.", copy: "One conversation can involve this business and any of the other six. Tell us what you are holding.", image: b.homeImg })}
`;

function setupServices() {
  const items = $$(".bsv-item");
  const open = (el) => items.forEach((x) => x.classList.toggle("is-open", x === el));
  items.forEach((el) => {
    el.addEventListener("mouseenter", () => open(el));
    el.addEventListener("focus", () => open(el));
    el.addEventListener("click", () => open(el));
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(el); } });
  });
}

function setupSteps() {
  const steps = $$(".bsteps li");
  ScrollTrigger.create({
    trigger: ".bsteps",
    start: "top 75%",
    end: "bottom 50%",
    scrub: true,
    onUpdate: (self) => {
      $(".bsteps-line i").style.setProperty("--p", self.progress);
      steps.forEach((s, k) => s.classList.toggle("is-on", self.progress >= k / (steps.length - 1) - 0.02));
    }
  });
}

function setupNext() {
  if (reduced) return;
  gsap.fromTo(".bnext-media img", { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".bnext", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.from(".bnext-title .c", { y: 60, opacity: 0, stagger: 0.025, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".bnext", start: "top 70%", once: true } });
}

boot({
  page: "businesses",
  render,
  setup: () => {
    setupServices();
    setupSteps();
    setupNext();
  }
});
