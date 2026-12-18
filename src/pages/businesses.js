import { boot, gsap, ScrollTrigger, $, $$, reduced, heading, eyebrow, picture, pageHero, ctaBand, scrollToTarget } from "../core.js";
import { businessesPage as P, businesses } from "../content.js";

const render = () => `
  ${pageHero({ ...P.hero, index: "02 / ", media: picture("bronze-wave", "", "", true) })}

  <section class="finder">
    <div class="wrap finder-grid">
      <div class="finder-left">
        ${eyebrow(P.finder.eyebrow)}
        ${heading(P.finder.title, P.finder.accent)}
        <p class="lede">${P.finder.copy}</p>
        <ol class="finder-list">
          ${businesses.map((b, i) => `<li><button class="finder-opt ${i === 0 ? "is-active" : ""}" data-opt="${i}">${b.bring}</button></li>`).join("")}
        </ol>
      </div>
      <div class="finder-card">
        <div class="finder-media">${businesses.map((b, i) => `<div class="finder-img ${i === 0 ? "is-active" : ""}" data-fimg="${i}">${picture(b.thumb, b.alt, "", false, "(max-width: 900px) 100vw, 45vw")}</div>`).join("")}</div>
        <div class="finder-body">
          <p class="mono kicker">Start with <span class="finder-name">${businesses[0].name}</span></p>
          <h3 class="finder-line">${businesses[0].line}</h3>
          <p class="finder-copy">${businesses[0].copy}</p>
          <a href="#${businesses[0].id}" class="link-arrow mono finder-go">Open ${businesses[0].name} →</a>
        </div>
      </div>
    </div>
  </section>

  <nav class="biz-rail" aria-label="Businesses">
    ${businesses.map((b) => `<a href="#${b.id}" data-rail="${b.id}"><b>${b.name}</b></a>`).join("")}
  </nav>

  <div class="biz-chapters">
    ${businesses
      .map(
        (b, i) => `
      <section class="biz ${i % 2 ? "biz-flip" : ""}" id="${b.id}">
        <div class="biz-media">
          <div class="biz-img">${picture(b.img, b.alt, "", false, "(max-width: 900px) 100vw, 55vw")}</div>
        </div>
        <div class="biz-body">
          <p class="mono kicker">JD CORP — ${b.group}</p>
          <h2 class="display biz-name"><span class="ln"><span>${b.name}</span></span></h2>
          <p class="biz-line"><em>${b.line}</em></p>
          <p class="biz-copy">${b.copy}</p>
          <div class="biz-scope">
            <p class="mono">What it covers</p>
            <ul>${b.scope.map((s) => `<li>${s}</li>`).join("")}</ul>
          </div>
          <p class="biz-bring"><span class="mono">You bring</span>${b.bring}</p>
          <div class="biz-actions"><a href="/businesses/${b.id}.html" class="btn btn-solid"><span>Open ${b.name}</span></a><a href="/contact.html" class="btn btn-line"><span>Enquire</span></a></div>
        </div>
      </section>`
      )
      .join("")}
  </div>

  <section class="biz-more">
    <div class="wrap biz-more-inner">
      ${eyebrow("The group")}
      ${heading("More ventures.", "Always growing.")}
      <p class="lede">Our group continues to grow. Get in touch to hear about our newest ventures and partnership opportunities.</p>
      <a href="/contact.html" class="btn btn-line"><span>Get in touch</span></a>
    </div>
  </section>

  ${ctaBand({ ...P.close, label: "Contact Us", image: "brass-inlay" })}
`;

function setupFinder() {
  const opts = $$(".finder-opt");
  const imgs = $$(".finder-img");
  const card = $(".finder-body");
  let cur = 0;
  if (!reduced) imgs.forEach((m, j) => gsap.set(m, { opacity: j === 0 ? 1 : 0, zIndex: j === 0 ? 2 : 1 }));
  const wipe = (i) => {
    if (reduced) {
      imgs.forEach((m, j) => m.classList.toggle("is-active", j === i));
      return;
    }
    const dir = i > cur ? 1 : -1;
    const inc = imgs[i], out = imgs[cur];
    gsap.set(inc, { zIndex: 3, opacity: 1, clipPath: dir > 0 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)", scale: 1.12 });
    gsap.to(inc, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.05, ease: "expo.inOut" });
    gsap.to(out, { yPercent: 5 * dir, scale: 1.05, duration: 1.05, ease: "expo.inOut" });
    gsap.set(out, { opacity: 0, yPercent: 0, zIndex: 1, delay: 1.06 });
    gsap.set(inc, { zIndex: 2, delay: 1.06 });
  };
  const set = (i) => {
    if (i === cur) return;
    wipe(i);
    cur = i;
    const b = businesses[i];
    opts.forEach((o, j) => o.classList.toggle("is-active", j === i));
    const swap = () => {
      $(".finder-name").textContent = b.name;
      $(".finder-line").textContent = b.line;
      $(".finder-copy").textContent = b.copy;
      const go = $(".finder-go");
      go.textContent = `Open ${b.name} →`;
      go.setAttribute("href", `#${b.id}`);
    };
    if (reduced) return swap();
    gsap.timeline().to(card.children, { y: -16, opacity: 0, duration: 0.25, stagger: 0.03, ease: "power2.in", onComplete: swap }).to(card.children, { y: 0, opacity: 1, duration: 0.7, stagger: 0.05, ease: "expo.out" });
  };
  opts.forEach((o, i) => {
    o.addEventListener("mouseenter", () => set(i));
    o.addEventListener("click", () => set(i));
  });
}

function setupChapters() {
  const rail = $$("[data-rail]");
  $$(".biz").forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: "top 55%",
      end: "bottom 55%",
      onToggle: (self) => self.isActive && rail.forEach((r) => r.classList.toggle("is-active", r.dataset.rail === sec.id))
    });
    if (reduced) return;
    const im = sec.querySelector(".biz-img");
    gsap.fromTo(im, { clipPath: sec.classList.contains("biz-flip") ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0%)", ease: "none", scrollTrigger: { trigger: sec, start: "top 85%", end: "top 25%", scrub: true } });
    gsap.fromTo(im.querySelector("img"), { scale: 1.35 }, { scale: 1, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(sec.querySelectorAll(".biz-line, .biz-copy, .biz-scope li, .biz-bring, .biz-body .btn, .biz-body .kicker"), { y: 40, opacity: 0, stagger: 0.06, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: sec.querySelector(".biz-body"), start: "top 75%", once: true } });
  });
  ScrollTrigger.create({
    trigger: ".biz-chapters",
    start: "top 60%",
    end: "bottom 40%",
    onToggle: (self) => $(".biz-rail").classList.toggle("is-on", self.isActive)
  });
  $(".finder-go").addEventListener("click", (e) => {
    e.preventDefault();
    scrollToTarget($(e.currentTarget.getAttribute("href")));
  });
}

boot({
  page: "businesses",
  render,
  setup: () => {
    setupFinder();
    setupChapters();
  }
});
