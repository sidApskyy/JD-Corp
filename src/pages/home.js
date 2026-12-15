import { boot, gsap, ScrollTrigger, $, $$, clamp, reduced, isMobile, finePointer, splitChars, splitWords, heading, eyebrow, picture, ctaBand, setupTilt } from "../core.js";
import { home, businesses, img, vid } from "../content.js";

const render = () => `

  <section class="hero hx" id="top">
    <div class="hx-stage">
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="hx-frame">
        ${picture("jd-wall", "The JD Corporation feature wall in walnut with polished stone floor", "hx-media", true)}
        ${picture("exec-office", "The chairman's office at JD CORP, walnut shelves and a world map in brass", "hx-finale", false)}
        <div class="hx-scrim" aria-hidden="true"></div>
        <div class="hx-dim" aria-hidden="true"></div>
        <div class="hx-overlay">
          ${eyebrow(home.threshold.eyebrow)}
          <p class="hx-statement display">${splitWords(home.threshold.statement)}</p>
          <p class="hx-body">${home.threshold.body}</p>
        </div>
        <div class="hx-plate" aria-hidden="true"><img class="hx-plate-logo" src="/logo.png" alt="" /></div>
      </div>
      <div class="hx-ambience" aria-hidden="true">
        <i class="amb-glow amb-glow-a"></i>
        <i class="amb-glow amb-glow-b"></i>
        <i class="amb-sheen"></i>
        <span class="amb-dust"></span>
      </div>
      <h1 class="hx-title display">
        <span class="hl">${splitChars(home.hero.lineA)}</span>
        <span class="hl"><em>${splitChars(home.hero.lineB)}</em></span>
      </h1>
      <p class="hx-hint mono" aria-hidden="true"><span>Scroll to enter</span><i></i></p>
    </div>
  </section>

  <section class="walk" id="walk" aria-label="A walk through the JD CORP office">
    <div class="walk-stage">
      <div class="walk-media"><video class="walk-video" muted playsinline preload="auto" poster="${vid("walkthrough", "jpg")}"></video></div>
      <div class="walk-shade"></div>
      <div class="walk-doors" aria-hidden="true"><span class="wd wd-l"><b>J</b></span><span class="wd wd-r"><b>D</b></span></div>
      <div class="letterbox lb-top"></div><div class="letterbox lb-bot"></div>
      <div class="walk-hud" aria-hidden="true">
        <span class="corner c-tl"></span><span class="corner c-tr"></span><span class="corner c-bl"></span><span class="corner c-br"></span>
        <p class="hud-tl mono"><span class="rec"></span>Step inside / The office, in motion</p>
        <p class="hud-tr mono"><span class="hud-time">00:00:00</span></p>
        <div class="hud-ticks">${home.walk.map(() => `<span class="tick"><i></i></span>`).join("")}</div>
        <p class="hud-br mono">Scroll to walk · <span class="hud-pct">0%</span></p>
      </div>
      <div class="chapters" data-no-reveal>${home.walk
        .map(
          (ch) => `
        <article class="chapter">
          <p class="kicker mono">${ch.kicker}</p>
          <h3 class="display"><span class="ln"><span>${ch.title}</span></span><span class="ln"><em>${ch.accent}</em></span></h3>
          <p class="chapter-copy">${ch.copy}</p>
        </article>`
        )
        .join("")}</div>
    </div>
  </section>

  <section class="hdoors">
    <div class="hdoors-pin">
      <div class="hdoors-head wrap">
        <div>${eyebrow("The seven doors")}${heading("What we do.", "All of it, under one roof.")}</div>
        <p class="lede">Each door is a complete business. Open any one of them.</p>
      </div>
      <div class="hdoors-track">
        ${businesses
          .map(
            (b) => `
          <a class="hdoor" href="/businesses/${b.id}.html">
            <div class="hdoor-media">${picture(b.homeImg, b.alt, "", false, "(max-width: 900px) 100vw, 38vw")}</div>
            <div class="hdoor-body">
              <p class="mono"><span>${b.n}</span>${b.group}</p>
              <h3>${b.name}</h3>
              <p class="hdoor-line"><em>${b.line}</em></p>
              <p class="hdoor-short">${b.short}</p>
              <span class="hdoor-cta mono">Open the door →</span>
            </div>
          </a>`
          )
          .join("")}
        <a class="hdoor hdoor-all" href="/businesses.html">
          <span class="mono">Every business, in detail</span>
          <span class="display">View all<br /><em>seven.</em></span>
        </a>
      </div>
    </div>
  </section>

  <section class="interior">
    <div class="wrap">
      <div class="split-head">
        <div>${eyebrow(home.interior.eyebrow)}${heading(home.interior.title, home.interior.accent)}</div>
        <p class="lede">${home.interior.copy}</p>
      </div>
      <div class="interior-grid">
        ${home.interior.items
          .map(
            (it, i) => `
          <figure class="ifig ifig-${i}" data-speed="${[0.1, -0.08, 0.16, -0.12, 0.06][i]}">
            <div class="ifig-media">${picture(it.img, it.alt, "", false, "(max-width: 900px) 100vw, 48vw")}</div>
            <figcaption><span class="mono">0${i + 1} / ${it.cap}</span><em>${it.note}</em></figcaption>
          </figure>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="shelf">
    <div class="shelf-stage">
      <div class="shelf-frame">
        <div class="shelf-cam">${picture("office-shelf", "Lit walnut shelving with a brass compass, a globe and an hourglass")}
          ${home.shelf.items.map((s, i) => `<button class="hotspot" style="left:${s.x}%;top:${s.y}%" data-hot="${i}" aria-label="${s.object}"><i></i></button>`).join("")}
        </div>
      </div>
      <div class="shelf-shade"></div>
      <div class="shelf-ui wrap">
        <div class="shelf-head">
          ${eyebrow(home.shelf.eyebrow)}
          ${heading(home.shelf.title, home.shelf.accent)}
          <p class="lede">${home.shelf.copy}</p>
        </div>
        <div class="shelf-cards" data-no-reveal>
          ${home.shelf.items
            .map(
              (s, i) => `
            <article class="habit" data-habit="${i}">
              <p class="mono kicker">${s.n} / ${s.object}</p>
              <h3>${s.title}</h3>
              <p>${s.copy}</p>
            </article>`
            )
            .join("")}
          <div class="habit-dots">${home.shelf.items.map((_, i) => `<span data-dot="${i}"></span>`).join("")}</div>
        </div>
      </div>
    </div>
  </section>

  <section class="maproom">
    <div class="maproom-media">${picture("office-map", "Illuminated brass world map on the office wall", "", false)}
      <span class="pin" style="left:63%;top:47%"></span><span class="pin" style="left:49%;top:30%"></span><span class="pin" style="left:57%;top:42%"></span><span class="pin" style="left:76%;top:55%"></span>
    </div>
    <div class="maproom-shade"></div>
    <div class="maproom-inner wrap">
      ${eyebrow(home.map.eyebrow)}
      ${heading(home.map.title, home.map.accent)}
      <p class="lede">${home.map.copy}</p>
      <ul class="maproom-points">${home.map.points.map((p) => `<li data-reveal><span class="mono">${p.k}</span>${p.v}</li>`).join("")}</ul>
      <a href="/businesses/import-export.html" class="link-arrow mono">Explore Import & Export →</a>
    </div>
  </section>

  <section class="hproject">
    <div class="wrap hproject-grid">
      <div class="hproject-copy">
        ${eyebrow("From the site / Chintamani Ashray")}
        ${heading("Plots, roads, planting.", "Photographed on site.")}
        <p class="lede">A plotted development with internal roads, planted edges, and plots measured, numbered and made ready.</p>
        <a href="/projects.html" class="btn btn-line" data-magnetic><span>Open the project</span></a>
      </div>
      <div class="hproject-stack">
        ${[["ca-plots", "Marked plots, hill views"], ["ca-markers", "Numbered, measured plots"], ["ca-landscaped", "Planted road edges"]]
          .map(([im, cap], i) => `<figure class="pcard pcard-${i}">${picture(im, cap, "", false, "(max-width: 900px) 90vw, 45vw")}<figcaption class="mono">0${i + 1} — ${cap}</figcaption></figure>`)
          .join("")}
      </div>
    </div>
  </section>

  <section class="perspective">
    <div class="perspective-media">${picture("skyline-gold", "Gold architectural drawing of a waterfront skyline", "", false)}</div>
    <div class="perspective-shade"></div>
    <div class="perspective-inner">
      <p class="perspective-quote display" data-words>${splitWords(home.perspective.quote)}<br /><em>${splitWords(home.perspective.accent)}</em></p>
      <p class="mono perspective-note">${home.perspective.note}</p>
    </div>
    <div class="perspective-marquee display" aria-hidden="true"><span>Land · Real Estate · Construction · Investment · Trade · Hospitality · Marketing · </span><span>Land · Real Estate · Construction · Investment · Trade · Hospitality · Marketing · </span></div>
  </section>

  ${ctaBand({ ...home.epilogue, image: "city-walnut" })}
`;

async function loadWalkthrough() {
  const video = $(".walk-video");
  const src = vid(isMobile ? "walkthrough-mobile" : "walkthrough");
  const meta = await fetch(vid("walkthrough", "json")).then((r) => r.json()).catch(() => ({ duration: 0, chapters: [] }));
  video.src = src;
  video.load();

  fetch(src)
    .then((r) => (r.ok ? r.blob() : Promise.reject()))
    .then((blob) => {
      // swapping to the blob url rebuilds the media pipeline — a ~150ms hit — so only do it
      // while the user is momentarily still and nowhere near the walkthrough; otherwise the
      // byte-range stream already in progress scrubs fine and we leave it untouched.
      const url = URL.createObjectURL(blob);
      const swap = () => {
        const walk = $(".walk");
        const near = walk && window.scrollY > walk.offsetTop - innerHeight * 1.25;
        if (near || !walk) return;
        if (Math.abs(window.__lenisVelocity || 0) > 0.4) {
          setTimeout(swap, 800);
          return;
        }
        const t = video.currentTime;
        video.src = url;
        video.addEventListener("loadeddata", () => (video.currentTime = t), { once: true });
      };
      swap();
    })
    .catch(() => {});
  return { video, meta };
}

let walkState = null;

function setupHeroExpand() {
  if (reduced) return;
  const ix = isMobile ? 14 : 29;
  const iy = isMobile ? 24 : 21;

  gsap.set(".hx-title", { opacity: 0 });
  gsap.set(".hx-title .c", { yPercent: 112 });
  const dust = $(".amb-dust");
  if (dust) {
    const n = isMobile ? 12 : 20;
    for (let i = 0; i < n; i++) {
      const m = document.createElement("i");
      const size = 2.5 + Math.random() * 3.5;
      m.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-duration:${14 + Math.random() * 16}s;animation-delay:-${Math.random() * 24}s;--dx:${(Math.random() - 0.5) * 120}px;--o:${0.45 + Math.random() * 0.45}`;
      dust.appendChild(m);
    }
  }
  document.body.classList.add("hx-light");
  ScrollTrigger.create({
    trigger: ".hx",
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => document.body.classList.toggle("hx-light", self.progress < 0.3),
    onLeaveBack: () => document.body.classList.add("hx-light")
  });

  gsap
    .timeline({ scrollTrigger: { trigger: ".hx", start: "top top", end: "bottom bottom", scrub: true } })
    // the doorway opens
    .fromTo(".hx-frame", { clipPath: `inset(${iy}% ${ix}% ${iy}% ${ix}% round 26px)` }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1, ease: "power1.inOut" }, 0)
    .fromTo(".hx-media, .hx-finale", { scale: 1.35 }, { scale: 1, duration: 1, ease: "power1.inOut" }, 0)
    // the brand plate gives way to the walnut wall
    .to(".hx-plate-logo", { opacity: 0, scale: 0.92, duration: 0.2, ease: "power1.in" }, 0.08)
    .to(".hx-plate", { opacity: 0, duration: 0.32, ease: "none" }, 0.26)
    // the beige surround disappears as the frame reaches full bleed
    .to(".hero-bg, .hx-ambience", { opacity: 0, duration: 0.4, ease: "none" }, 0.55)
    // the tagline arrives over the crisp wall
    .to(".hx-title", { opacity: 1, duration: 0.12, ease: "none" }, 0.46)
    .fromTo(".hx-title .c", { yPercent: 112 }, { yPercent: 0, duration: 0.3, ease: "expo.out", stagger: 0.014 }, 0.58)
    // hold crisp, then the tagline lifts away for the manifesto
    .to(".hx-title", { opacity: 0, y: -40, scale: 1.04, duration: 0.24, ease: "power1.in" }, 1.14)
    .to(".hx-scrim", { opacity: 0.96, duration: 0.3, ease: "none" }, 1.14)
    // the wall gives way to the house itself for the manifesto
    .to(".hx-finale", { opacity: 1, duration: 0.42, ease: "none" }, 1.18)
    .fromTo(".hx-dim", { opacity: 0 }, { opacity: 0.16, duration: 0.3, ease: "none" }, 1.16)
    .to(".hx-hint", { opacity: 0, y: 8, duration: 0.12, ease: "none" }, 0)
    .fromTo(".hx-overlay", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.22, ease: "none" }, 1.42)
    .fromTo(".hx-overlay .eyebrow", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.16 }, 1.48)
    .fromTo(".hx-statement .sw > span", { opacity: 0, yPercent: 50 }, { opacity: 1, yPercent: 0, stagger: 0.018, duration: 0.24 }, 1.54)
    .fromTo(".hx-body", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.22 }, 1.68)
    .to({}, { duration: 0.3 });
}

function setupWalk({ video, meta }) {
  const chapters = $$(".chapter");
  const ticks = $$(".tick");
  const starts = meta.chapters?.length ? meta.chapters : chapters.map((_, i) => i * 5);
  let duration = meta.duration || 0;
  let target = 0;
  let shown = 0;
  let active = -1;
  video.addEventListener("loadedmetadata", () => (duration = video.duration || duration));
  video.pause();
  if (reduced) {
    video.controls = true;
    return;
  }

  const showChapter = (i) => {
    if (i === active) return;
    const prev = chapters[active];
    active = i;
    if (prev) gsap.to(prev.querySelectorAll(".ln > *, .kicker, .chapter-copy"), { yPercent: -110, opacity: 0, duration: 0.5, ease: "power3.in", stagger: 0.03, overwrite: true });
    const next = chapters[i];
    if (next) gsap.fromTo(next.querySelectorAll(".kicker, .ln > *, .chapter-copy"), { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.07, delay: prev ? 0.3 : 0, overwrite: true });
  };
  const fmt = (t) => `00:${String(Math.floor(t)).padStart(2, "0")}:${String(Math.floor((t % 1) * 30)).padStart(2, "0")}`;

  const intro = gsap
    .timeline({ paused: true })
    .to(".wd-l", { xPercent: -101, ease: "power2.inOut", duration: 1 }, 0)
    .to(".wd-r", { xPercent: 101, ease: "power2.inOut", duration: 1 }, 0)
    .fromTo(".walk-media", { scale: 1.18 }, { scale: 1, ease: "power2.out", duration: 1 }, 0)
    .fromTo(".letterbox", { scaleY: 0 }, { scaleY: 1, ease: "power2.out", duration: 0.8 }, 0.2)
    .fromTo(".chapters", { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: "power2.out", duration: 0.4 }, 0.6);
  const outro = gsap.timeline({ paused: true }).to(".letterbox", { scaleY: 0, duration: 1 }, 0).to(".walk-shade", { opacity: 1, duration: 1 }, 0);
  const DOOR = 0.05;
  ScrollTrigger.create({
    trigger: ".walk",
    start: "top top",
    end: "bottom bottom",
    onToggle: (self) => (walkState.live = self.isActive),
    onUpdate: (self) => {
      const p = self.progress;
      intro.progress(clamp(p / DOOR, 0, 1));
      outro.progress(clamp((p - 0.95) / 0.05, 0, 1));
      target = clamp((p - DOOR) / (0.97 - DOOR), 0, 1) * Math.max(0, duration - 0.05);
      $(".hud-pct").textContent = `${Math.round(p * 100)}%`;
      $(".walk-hud").classList.toggle("is-live", p > DOOR * 0.6);
    }
  });
  walkState = { live: false };
  gsap.ticker.add(() => {
    if (!duration) return;
    shown += (target - shown) * 0.12;
    if (Math.abs(target - shown) < 0.002) shown = target;
    if (video.readyState >= 2 && !video.seeking && Math.abs(video.currentTime - shown) > 0.012) video.currentTime = shown;
    let idx = 0;
    for (let i = 0; i < starts.length; i++) if (shown >= starts[i] - 0.15) idx = i;
    showChapter(Math.min(idx, chapters.length - 1));
    ticks.forEach((t, i) => t.style.setProperty("--fill", clamp((shown - starts[i]) / ((starts[i + 1] ?? duration) - starts[i]), 0, 1)));
    $(".hud-time").textContent = fmt(shown);
  });
  showChapter(0);
}

function setupDoors() {
  if (reduced) return;
  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px)", () => {
    const track = $(".hdoors-track");
    const dist = () => track.scrollWidth - innerWidth + 64;
    const tween = gsap.to(track, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: { trigger: ".hdoors", start: "top top", end: () => `+=${dist()}`, scrub: 1, pin: ".hdoors-pin", invalidateOnRefresh: true, anticipatePin: 1 }
    });
    $$(".hdoor-media img").forEach((im) =>
      gsap.fromTo(im, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: im.closest(".hdoor"), containerAnimation: tween, start: "left right", end: "right left", scrub: true } })
    );
    return () => tween.scrollTrigger?.kill();
  });
  setupTilt(".hdoor", 4);
}

function setupInterior() {
  if (reduced) return;
  $$(".ifig").forEach((f) => {
    const s = Number(f.dataset.speed);
    gsap.fromTo(f, { yPercent: s * 100 }, { yPercent: -s * 100, ease: "none", scrollTrigger: { trigger: ".interior-grid", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.fromTo(f.querySelector(".ifig-media"), { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: f, start: "top 88%", once: true } });
    gsap.fromTo(f.querySelector("img"), { scale: 1.4 }, { scale: 1, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: f, start: "top 88%", once: true } });
  });
}

function setupShelf() {
  const items = home.shelf.items;
  const habits = $$(".habit");
  const dots = $$("[data-dot]");
  const hots = $$(".hotspot");
  const cam = $(".shelf-cam");
  let active = -1;
  let manual = null;
  const focus = (i) => {
    if (i === active) return;
    active = i;
    habits.forEach((h, j) => h.classList.toggle("is-active", j === i));
    dots.forEach((d, j) => d.classList.toggle("is-active", j === i));
    hots.forEach((h, j) => h.classList.toggle("is-active", j === i));
    if (i < 0) return gsap.to(cam, { scale: 1, xPercent: 0, yPercent: 0, duration: 1.6, ease: "expo.inOut" });
    const { x, y } = items[i];
    const s = isMobile ? 1.9 : 2.1;
    gsap.to(cam, { scale: s, xPercent: (50 - x) * s * 0.9, yPercent: (50 - y) * s * 0.9, duration: 1.6, ease: "expo.inOut", overwrite: true });
    if (!reduced) gsap.fromTo(habits[i].querySelectorAll("h3, p"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: "expo.out", overwrite: true });
  };
  ScrollTrigger.create({
    trigger: ".shelf",
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => {
      if (manual !== null) return;
      const p = self.progress;
      focus(p < 0.12 ? -1 : clamp(Math.floor(((p - 0.12) / 0.8) * items.length), 0, items.length - 1));
    },
    onLeave: () => (manual = null),
    onLeaveBack: () => (manual = null, focus(-1))
  });
  hots.forEach((h, i) => {
    h.addEventListener("mouseenter", () => finePointer && (manual = i, focus(i)));
    h.addEventListener("click", () => (manual = i, focus(i)));
    h.addEventListener("mouseleave", () => (manual = null));
  });
}

function setupMaproom() {
  if (reduced) return;
  gsap.fromTo(".maproom-media", { scale: 1.25 }, { scale: 1.02, ease: "none", scrollTrigger: { trigger: ".maproom", start: "top bottom", end: "bottom top", scrub: true } });
}

function setupProjectStack() {
  if (reduced) return;
  const tl = gsap.timeline({ scrollTrigger: { trigger: ".hproject", start: "top 75%", end: "center 40%", scrub: 1 } });
  tl.fromTo(".pcard-0", { rotate: 0, x: 0, y: 0 }, { rotate: -8, xPercent: -18, yPercent: 6 }, 0)
    .fromTo(".pcard-1", { rotate: 0 }, { rotate: 3, xPercent: 4, yPercent: -4 }, 0)
    .fromTo(".pcard-2", { rotate: 0, x: 0 }, { rotate: 10, xPercent: 22, yPercent: 10 }, 0);
}

function setupPerspective() {
  if (reduced) return;
  gsap.fromTo(".perspective-media img", { scale: 1.3, yPercent: -6 }, { scale: 1, yPercent: 6, ease: "none", scrollTrigger: { trigger: ".perspective", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.fromTo(".perspective-marquee", { xPercent: 0 }, { xPercent: -50, ease: "none", scrollTrigger: { trigger: ".perspective", start: "top bottom", end: "bottom top", scrub: true } });
}

function hxIntro() {
  if (reduced) return;
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  tl.from(".hx-frame", { opacity: 0, scale: 0.94, duration: 2 }, 0)
    .from(".hx-plate-logo", { opacity: 0, scale: 0.86, y: 18, duration: 1.6 }, 0.35)
    .from(".hx-hint", { opacity: 0, y: 10, duration: 1 }, 1.2)
    .from(".nav > *", { y: -20, opacity: 0, duration: 1, stagger: 0.06 }, 0.8);
}

let walkData;
boot({
  page: "home",
  render,
  beforeReveal: async () => {
    gsap.set(".curtain", { visibility: "hidden" });
    walkData = await loadWalkthrough();
  },
  intro: hxIntro,
  reveal: () => {},
  setup: () => {
    setupHeroExpand();
    setupWalk(walkData);
    setupDoors();
    setupInterior();
    setupShelf();
    setupMaproom();
    setupProjectStack();
    setupPerspective();
  }
});
