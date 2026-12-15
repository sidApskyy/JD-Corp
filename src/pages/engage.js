import { boot, gsap, ScrollTrigger, $, $$, clamp, reduced, finePointer, heading, eyebrow, picture, pageHero, ctaBand } from "../core.js";
import { engagePage as P, stages, businesses } from "../content.js";

const seats = businesses.map((b, i) => {
  const top = i < 4;
  const k = top ? i : i - 4;
  return { ...b, x: top ? 110 + k * 160 : 190 + k * 160, y: top ? 92 : 268 };
});

const render = () => `
  <div class="ivory">
    ${pageHero({ ...P.hero, index: "03 / ", media: picture("sketch-journey", "", "", true) })}

    <section class="seq">
      <div class="seq-stage">
        <div class="seq-art" aria-hidden="true">
          <div class="seq-base">${picture("sketch-blueprint", "")}</div>
          <div class="seq-build">${picture("sketch-construction", "")}</div>
          <div class="seq-real">${picture("ca-roads", "")}</div>
          <span class="seq-scan"></span>
        </div>
        <div class="seq-ui wrap">
          <div class="seq-head" data-no-reveal>
            ${eyebrow(P.sequence.eyebrow)}
            ${heading(P.sequence.title, P.sequence.accent)}
            <p class="seq-note">${P.sequence.note}</p>
          </div>
          <div class="seq-stages">
            ${stages
              .map(
                (s, i) => `
              <article class="sstage" data-sstage="${i}">
                <p class="mono kicker">${s.n} / ${s.verb}</p>
                <h3 class="display">${s.name}</h3>
                <p>${s.copy}</p>
                <ul>${s.tags.map((t) => `<li class="mono">${t}</li>`).join("")}</ul>
              </article>`
              )
              .join("")}
          </div>
          <ol class="seq-bar">${stages.map((s, i) => `<li data-sbar="${i}"><i></i><span class="mono">${s.n} ${s.name}</span></li>`).join("")}</ol>
        </div>
      </div>
    </section>
  </div>

  <section class="table">
    <div class="table-bg">${picture("walnut-ribbed", "")}</div>
    <div class="table-shade"></div>
    <div class="wrap table-grid">
      <div class="table-copy">
        ${eyebrow(P.table.eyebrow)}
        ${heading(P.table.title, P.table.accent)}
        <p class="lede">${P.table.copy}</p>
        <div class="table-info"><p class="mono kicker table-info-n">Hover or tap a seat</p><p class="table-info-t">Every desk weighs in before we commit.</p></div>
        <a href="/contact.html" class="btn btn-solid"><span>Start a conversation</span></a>
      </div>
      <div class="table-svg-wrap">
        <svg class="table-svg" viewBox="-20 0 740 360" role="img" aria-label="Seven businesses seated around one table">
          <defs>
            <linearGradient id="wood" x1="0" x2="1"><stop offset="0" stop-color="#3b2516"/><stop offset=".5" stop-color="#5a3a22"/><stop offset="1" stop-color="#3b2516"/></linearGradient>
            <radialGradient id="glow"><stop offset="0" stop-color="#e3c58f" stop-opacity=".55"/><stop offset="1" stop-color="#e3c58f" stop-opacity="0"/></radialGradient>
          </defs>
          <ellipse cx="350" cy="180" rx="340" ry="130" fill="url(#glow)" class="table-glow"/>
          <rect x="70" y="135" width="560" height="90" rx="45" fill="url(#wood)" stroke="#c9a46a" stroke-opacity=".6"/>
          <text x="350" y="186" text-anchor="middle" class="table-label">ONE TABLE</text>
          ${seats
            .map(
              (s, i) => `
            <g class="seat" data-seat="${i}" transform="translate(${s.x} ${s.y})" tabindex="0" role="button" aria-label="${s.name}">
              <circle r="48" class="seat-hit"/><circle r="30" class="seat-ring"/><circle r="22" class="seat-core"/>
              <text y="5" text-anchor="middle" class="seat-n">${s.n}</text>
              <text y="${s.y < 180 ? -42 : 54}" text-anchor="middle" class="seat-name">${s.name}</text>
            </g>`
            )
            .join("")}
        </svg>
      </div>
    </div>
  </section>

  <section class="start">
    <div class="wrap">
      <div class="split-head">
        <div>${eyebrow(P.start.eyebrow)}${heading(P.start.title, P.start.accent)}</div>
        <p class="lede">${P.start.copy}</p>
      </div>
      <div class="start-grid">
        ${businesses
          .slice(0, 3)
          .map(
            (b) => `
          <a class="scard" href="/businesses/${b.id}.html" data-reveal>
            <div class="scard-media">${picture(b.img, b.alt, "", false, "(max-width: 900px) 100vw, 33vw")}</div>
            <div class="scard-body">
              <p class="mono kicker">JD / ${b.n} — ${b.group}</p>
              <h3>${b.name}</h3>
              <p><em>${b.line}</em></p>
              <p class="scard-copy">${b.copy}</p>
              <p class="mono scard-scope">${b.scope.join(" / ")}</p>
            </div>
          </a>`
          )
          .join("")}
      </div>
      <a href="/businesses.html" class="link-arrow mono start-all">All seven businesses →</a>
    </div>
  </section>

  ${ctaBand({ ...P.close, image: "city-walnut" })}
`;

function setupSequence() {
  const els = $$(".sstage");
  const bars = $$("[data-sbar]");
  let active = -1;
  const set = (i) => {
    if (i === active) return;
    active = i;
    els.forEach((e, j) => e.classList.toggle("is-active", j === i));
    if (!reduced) gsap.fromTo(els[i].querySelectorAll("h3, p, li"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.05, ease: "expo.out", overwrite: true });
  };
  ScrollTrigger.create({
    trigger: ".seq",
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => {
      const p = self.progress;
      const n = stages.length;
      set(clamp(Math.floor(p * n), 0, n - 1));
      bars.forEach((b, i) => b.style.setProperty("--fill", clamp(p * n - i, 0, 1)));
      const bp = clamp(p / 0.55, 0, 1);
      const rp = clamp((p - 0.55) / 0.4, 0, 1);
      $(".seq-build").style.clipPath = `inset(0 ${100 - bp * 100}% 0 0)`;
      $(".seq-real").style.clipPath = `inset(0 ${100 - rp * 100}% 0 0)`;
      $(".seq-scan").style.left = `${p * 100}%`;
      $(".seq-scan").style.opacity = String(p > 0.97 ? 0 : 1);
      $(".seq-base").style.opacity = String(0.55 - p * 0.35);
    }
  });
  set(0);
}

function setupTable() {
  const info = $(".table-info");
  const all = $$(".seat");
  const show = (i) => {
    all.forEach((s, j) => s.classList.toggle("is-focus", j === i));
    const b = seats[i];
    $(".table-info-n").textContent = `${b.n} / ${b.name}`;
    $(".table-info-t").textContent = `${b.line} ${b.short}`;
    if (!reduced) gsap.fromTo(info.children, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: "expo.out", overwrite: true });
  };
  // touch: the first tap arms a seat and reveals its business, a second tap opens it
  let armed = -1;
  all.forEach((s, i) => {
    s.addEventListener("mouseenter", () => show(i));
    s.addEventListener("focus", () => show(i));
    s.addEventListener("click", () => {
      if (!finePointer && armed !== i) {
        armed = i;
        return show(i);
      }
      location.href = `/businesses/${seats[i].id}.html`;
    });
  });
  ScrollTrigger.create({
    trigger: ".table-svg-wrap",
    start: "top 80%",
    end: "bottom 40%",
    scrub: true,
    onUpdate: (self) => all.forEach((s, i) => s.classList.toggle("is-on", self.progress >= i / (all.length - 1) - 0.01))
  });
  if (!reduced) gsap.fromTo(".table-glow", { opacity: 0.4 }, { opacity: 1, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
}

boot({
  page: "engage",
  render,
  setup: () => {
    setupSequence();
    setupTable();
  }
});
