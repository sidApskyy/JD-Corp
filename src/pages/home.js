import { boot, gsap, ScrollTrigger, lenis, $, $$, clamp, reduced, isMobile, finePointer, splitChars, splitWords, heading, eyebrow, picture, ctaBand } from "../core.js";
import { home, businesses, img, srcset, avifset, vid } from "../content.js";

const render = () => `

  <section class="hero hx" id="top">
    <div class="hx-stage">
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="hx-frame">
        <picture>
          <source media="(max-width: 760px)" type="image/avif" srcset="${avifset("jd-wall-sign")}" sizes="100vw" />
          <source type="image/avif" srcset="${avifset("jd-wall")}" sizes="100vw" />
          <source media="(max-width: 760px)" type="image/webp" srcset="${srcset("jd-wall-sign")}" sizes="100vw" />
          <img class="hx-media" src="${img("jd-wall")}" srcset="${srcset("jd-wall")}" sizes="100vw" alt="The JD Corporation feature wall in walnut with polished stone floor" fetchpriority="high" decoding="async" />
        </picture>
        <picture>
          <source media="(max-width: 760px)" type="image/avif" srcset="${avifset("jd-wall-sign-blur")}" sizes="100vw" />
          <source type="image/avif" srcset="${avifset("jd-wall-blur")}" sizes="100vw" />
          <source media="(max-width: 760px)" type="image/webp" srcset="${srcset("jd-wall-sign-blur")}" sizes="100vw" />
          <img class="hx-blur" src="${img("jd-wall-blur")}" srcset="${srcset("jd-wall-blur")}" sizes="100vw" alt="" fetchpriority="high" decoding="async" />
        </picture>
        <div class="hx-plate" aria-hidden="true"><img class="hx-plate-logo" src="/logo.png" alt="" /></div>
        ${picture("exec-office", "The chairman's office at JD CORP, walnut shelves and a world map in brass", "hx-finale", false)}
        <div class="hx-scrim" aria-hidden="true"></div>
        <div class="hx-dim" aria-hidden="true"></div>
        <div class="hx-overlay">
          ${eyebrow(home.threshold.eyebrow)}
          <p class="hx-statement display">${splitWords(home.threshold.statement)}</p>
          <p class="hx-body">${home.threshold.body}</p>
        </div>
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
      <div class="hdoors-progress" aria-hidden="true">
        <span class="hdoors-drag mono">Drag</span>
        <div class="hdoors-rail"><i></i></div>
        <span class="hdoors-count mono"><b data-hdnow>01</b> / ${String(businesses.length + 1).padStart(2, "0")}</span>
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
        <div class="shelf-cam">${picture("office-shelf", "Lit walnut shelving with a brass compass, a globe and an hourglass", "", false, "(max-width: 760px) 853px, 210vw")}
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
    <div class="maproom-media"><div class="maproom-cam">${picture("office-map", "Illuminated brass world map on the office wall", "", false, "(max-width: 760px) 853px, 215vw")}
      <span class="pin" data-pin="0" style="left:63%;top:47%"></span><span class="pin" data-pin="1" style="left:49%;top:30%"></span><span class="pin" style="left:57%;top:42%"></span><span class="pin" style="left:76%;top:55%"></span>
    </div></div>
    <div class="maproom-shade"></div>
    <div class="maproom-dim" aria-hidden="true"></div>
    <div class="maproom-inner wrap">
      ${eyebrow(home.map.eyebrow)}
      ${heading(home.map.title, home.map.accent)}
      <p class="lede">${home.map.copy}</p>
      <ul class="maproom-points">${home.map.points.map((p, i) => `<li data-reveal data-mapcam="${i}" tabindex="0" role="button" aria-label="Fly the map camera to ${p.k}"><span class="mono">${p.k}</span>${p.v}</li>`).join("")}</ul>
      <a href="/businesses/import-export.html" class="link-arrow mono">Explore Import & Export →</a>
    </div>
  </section>

  <section class="hproject">
    <div class="wrap hproject-grid">
      <div class="hproject-copy">
        ${eyebrow("From the site / Chintamani Ashray")}
        ${heading("Plots, roads, planting.", "Photographed on site.")}
        <p class="lede">A plotted development with internal roads, planted edges, and plots measured, numbered and made ready.</p>
        <a href="/projects.html" class="btn btn-line"><span>Open the project</span></a>
        <p class="hproject-hint mono" aria-hidden="true">Tap a photograph to shuffle the deck</p>
      </div>
      <div class="hproject-stack">
        ${[["ca-plots", "Marked plots, hill views"], ["ca-markers", "Numbered, measured plots"], ["ca-landscaped", "Planted road edges"]]
          .map(([im, cap], i) => `<figure class="pcard pcard-${i}" data-pcard="${i}" tabindex="0" role="button" aria-label="Bring ${cap} to the front">${picture(im, cap, "", false, "(max-width: 900px) 90vw, 45vw")}<figcaption class="mono">0${i + 1} — ${cap}</figcaption></figure>`)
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
  const prime = () => video.play().then(() => video.pause()).catch(() => {});
  prime();
  addEventListener("touchstart", prime, { once: true, passive: true });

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
        // Safari/WebKit rejects blob: video (MEDIA_ERR_SRC_NOT_SUPPORTED) — fall straight back to the
        // streamed file so the walkthrough never dies there; the swap only runs far from the walk
        video.addEventListener("error", () => {
          URL.revokeObjectURL(url);
          video.src = src;
          video.load();
          video.addEventListener("loadeddata", () => (video.currentTime = t), { once: true });
          video.play().then(() => video.pause()).catch(() => {});
        }, { once: true });
        video.src = url;
        video.addEventListener("loadeddata", () => (video.currentTime = t), { once: true });
        video.play().then(() => video.pause()).catch(() => {});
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
  gsap
    .timeline({ scrollTrigger: { trigger: ".hx", start: "top top", end: "bottom bottom", scrub: true } })
    // the doorway opens
    .fromTo(".hx-frame", { clipPath: `inset(${iy}% ${ix}% ${iy}% ${ix}% round 26px)` }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1, ease: "power1.inOut" }, 0)
    .fromTo(".hx-media, .hx-finale, .hx-blur", { scale: 1.2 }, { scale: 1, duration: 1, ease: "power1.inOut" }, 0)
    // the logo lifts away as the room pulls into focus
    .to(".hx-plate-logo", { opacity: 0, scale: 0.92, duration: 0.2, ease: "power1.in" }, 0.08)
    .to(".hx-plate", { opacity: 0, duration: 0.32, ease: "none" }, 0.26)
    .to(".hx-blur", { opacity: 0, duration: 0.5, ease: "none" }, 0.14)
    // the dark surround disappears as the frame reaches full bleed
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
    .to({}, { duration: 0.2 })
    .to(".hx-overlay", { opacity: 0, y: -34, duration: 0.16, ease: "power1.in" })
    .to(".hx-dim", { opacity: 0.55, duration: 0.16, ease: "none" }, "<");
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
  const outro = gsap
    .timeline({ paused: true })
    .to(".chapter", { opacity: 0, y: -24, duration: 0.45, ease: "power1.in" }, 0)
    .to(".letterbox", { scaleY: 0, duration: 1 }, 0)
    .to(".walk-shade", { opacity: 1, duration: 1 }, 0)
    .to(".walk-media", { opacity: 0, duration: 0.7, ease: "none" }, 0.3);
  const DOOR = 0.05;
  ScrollTrigger.create({
    trigger: ".walk",
    start: "top top",
    end: "bottom bottom",
    onToggle: (self) => (walkState.live = self.isActive),
    onUpdate: (self) => {
      const p = self.progress;
      intro.progress(clamp(p / DOOR, 0, 1));
      outro.progress(clamp((p - 0.945) / 0.055, 0, 1));
      // the film ends at 90%: the final frame and its chapter hold before the outro takes the stage
      target = clamp((p - DOOR) / (0.9 - DOOR), 0, 1) * Math.max(0, duration - 0.05);
      $(".hud-pct").textContent = `${Math.round(p * 100)}%`;
      $(".walk-hud").classList.toggle("is-live", p > DOOR * 0.6 && p < 0.95);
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
    const pin = $(".hdoors-pin");
    const dist = () => track.scrollWidth - innerWidth + 64;
    let pinLive = false;
    const tween = gsap.to(track, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: {
        trigger: ".hdoors", start: "top top", end: () => `+=${dist()}`, scrub: 1, pin: ".hdoors-pin", invalidateOnRefresh: true, anticipatePin: 1,
        onToggle: (self) => (pinLive = self.isActive),
        onUpdate: (self) => {
          const rail = $(".hdoors-rail i");
          if (rail) rail.style.transform = `scaleX(${self.progress})`;
          const now = $("[data-hdnow]");
          if (now) now.textContent = String(clamp(Math.floor(self.progress * (businesses.length + 1)) + 1, 1, businesses.length + 1)).padStart(2, "0");
        }
      }
    });
    $$(".hdoor-media img").forEach((im) =>
      gsap.fromTo(im, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: im.closest(".hdoor"), containerAnimation: tween, start: "left right", end: "right left", scrub: true } })
    );

    // drag-to-scroll: while the pin is live, horizontal dragging drives the page scroll
    // powering the scrub. momentum carries the flick, and clicks are suppressed after drags.
    let down = false, engaged = false, sx = 0, sy = 0, startScroll = 0, lastX = 0, lastT = 0, vel = 0, justDragged = false;
    const GAIN = 1.7;
    pin.addEventListener("dragstart", (e) => e.preventDefault());
    pin.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch" || !pinLive) return;
      down = true; engaged = false; sx = e.clientX; sy = e.clientY; startScroll = window.scrollY; vel = 0; lastX = e.clientX; lastT = performance.now();
    });
    pin.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = sx - e.clientX, dy = sy - e.clientY;
      if (!engaged) {
        if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          engaged = true;
          try { pin.setPointerCapture(e.pointerId); } catch {}
          pin.classList.add("is-dragging");
        } else if (Math.abs(dy) > 10) {
          down = false;
          return;
        }
      }
      if (!engaged) return;
      e.preventDefault();
      const now = performance.now();
      const dt = now - lastT;
      if (dt > 4) {
        vel = vel * 0.6 + ((lastX - e.clientX) / dt) * 0.4;
        lastX = e.clientX;
        lastT = now;
      }
      const y = startScroll + (sx - e.clientX) * GAIN;
      if (lenis) lenis.scrollTo(y, { immediate: true });
      else window.scrollTo(0, y);
    });
    const release = (e, momentum) => {
      if (!down) return;
      down = false;
      pin.classList.remove("is-dragging");
      if (!engaged) return;
      engaged = false;
      justDragged = true;
      setTimeout(() => (justDragged = false), 350);
      if (!momentum) return;
      const extra = clamp(vel * 420 * GAIN, -1400, 1400);
      if (Math.abs(extra) > 70) {
        const target = window.scrollY + extra;
        if (lenis) lenis.scrollTo(target, { duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 3) });
        else window.scrollTo({ top: target, behavior: "smooth" });
      }
    };
    pin.addEventListener("pointerup", (e) => release(e, true));
    pin.addEventListener("pointercancel", (e) => release(e, false));
    pin.addEventListener("click", (e) => {
      if (justDragged) {
        e.preventDefault();
        e.stopPropagation();
        justDragged = false;
      }
    }, true);

    return () => tween.scrollTrigger?.kill();
  });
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
    if (i < 0) return gsap.to(cam, { scale: 1, x: 0, y: 0, duration: 1.6, ease: "expo.inOut" });
    const { x, y } = items[i];
    const s = isMobile ? 1.9 : 2.1;
    // aim from the photo's real rendered box (cover-fit), so phones frame the object too
    const iw = Math.max(cam.offsetWidth, cam.offsetHeight * 1.5);
    const dx = (x / 100 - 0.5) * iw * s;
    const dy = (y / 100 - 0.5) * (iw / 1.5) * s;
    const to = isMobile ? { x: -dx, y: -dy - innerHeight * 0.2 } : { x: -dx * 0.9, y: -dy * 0.9 };
    gsap.to(cam, { scale: s, ...to, duration: 1.6, ease: "expo.inOut", overwrite: true });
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
  const cam = $(".maproom-cam");
  if (!cam) return;
  // the wall breathes: a slow ken-burns drift inside the camera, with scale headroom so edges never show
  const mapImg = cam.querySelector("img");
  gsap.set(mapImg, { scale: 1.05 });
  const drift = gsap.to(mapImg, { x: 16, y: -12, duration: 17, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true });
  ScrollTrigger.create({ trigger: ".maproom", start: "top bottom", end: "bottom top", onToggle: (self) => (self.isActive ? drift.play() : drift.pause()) });
  const regions = [
    { x: 62, y: 47, s: 2.15, pins: [0] },
    { x: 49, y: 29, s: 2.0, pins: [1] },
    { x: 50, y: 46, s: 1.06, pins: [0, 1, 2, 3] }
  ];
  const pins = $$(".maproom-cam .pin");
  const rows = $$("[data-mapcam]");
  // aim from the photograph's real cover-fit box so phones frame regions too
  const aim = (x, y, s) => {
    const iw = Math.max(cam.offsetWidth, cam.offsetHeight * 1.5);
    return { x: -(x / 100 - 0.5) * iw * s, y: -(y / 100 - 0.5) * (iw / 1.5) * s };
  };
  const fly = (i) => {
    const r = regions[i];
    const cur = Number(gsap.getProperty(cam, "scale")) || 1;
    const pull = Math.max(1, Math.min(cur, r.s) * 0.82); // the crane widens before it pushes in
    const near = aim(r.x, r.y, r.s);
    const mid = aim(r.x, r.y, pull);
    gsap.timeline({ overwrite: true })
      .to(cam, { scale: pull, x: mid.x * 0.6, y: mid.y * 0.6, duration: 0.65, ease: "power2.inOut" })
      .to(cam, { scale: r.s, x: near.x, y: near.y, duration: 1.6, ease: "expo.inOut" }, "-=0.05");
    gsap.to(pins, { scale: 1 / r.s, duration: 1.6, ease: "expo.inOut", overwrite: true });
    gsap.to(".maproom-dim", { opacity: 0.3, duration: 1.2, ease: "power2.out", overwrite: true });
    pins.forEach((p, j) => p.classList.toggle("is-lit", r.pins.includes(j)));
    rows.forEach((li, j) => li.classList.toggle("is-focus", j === i));
  };
  const rest = () => {
    gsap.to(cam, { scale: 1, x: 0, y: 0, duration: 1.6, ease: "expo.inOut", overwrite: true });
    gsap.to(pins, { scale: 1, duration: 1.4, ease: "expo.inOut", overwrite: true });
    gsap.to(".maproom-dim", { opacity: 0, duration: 1.1, ease: "power2.out", overwrite: true });
    pins.forEach((p) => p.classList.remove("is-lit"));
    rows.forEach((li) => li.classList.remove("is-focus"));
  };
  rows.forEach((li) => {
    const i = Number(li.dataset.mapcam);
    li.addEventListener("mouseenter", () => finePointer && fly(i));
    li.addEventListener("focus", () => fly(i));
    li.addEventListener("click", () => fly(i));
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fly(i);
      }
    });
  });
  $(".maproom-points")?.addEventListener("mouseleave", rest);
}

function setupProjectStack() {
  if (reduced) return;
  const cards = $$(".pcard");
  const imgs = cards.map((c) => c.querySelector("img"));
  // slot i = position in the deck, 0 back .. 2 front; cards carry a continuous slot so shuffles tween smoothly
  const order = cards.map((c, i) => ({ el: c, img: imgs[i], slot: i }));
  const fan = [
    { rot: -11, x: -21, y: 7, sc: 0.95 },
    { rot: 3, x: 0, y: -4, sc: 0.985 },
    { rot: 11, x: 22, y: 9, sc: 1 }
  ];
  const deck = { t: 0 }; // 0 = stacked face-down below, 1 = fully dealt fan
  const lift = [0, 0, 0]; // arced lift while a card travels during a shuffle

  const dealT = (slot, t) => clamp(t * 1.35 - slot * 0.12, 0, 1); // back card lands first, front card last
  const pose = (slot, t) => {
    const f = fan[Math.max(0, Math.min(2, Math.round(slot)))];
    const tc = dealT(slot, t);
    return {
      rotation: f.rot * tc,
      xPercent: f.x * (isMobile ? 0.52 : 1) * tc,
      yPercent: f.y * tc + (1 - tc) * 92,
      rotationX: (1 - tc) * 34,
      scale: (f.sc - 1) * tc + 1,
      zIndex: Math.round(slot) + 1
    };
  };
  const render = () => {
    order.forEach((c, i) => {
      const p = pose(c.slot, deck.t);
      if (lift[i] > 1) p.zIndex = 8; // the traveling card flies above the deck mid-shuffle
      gsap.set(c.el, { ...p, y: -lift[i], transformPerspective: 1100 });
      // the photograph settles from its own zoom as the card lands
      const sc = 1.32 - 0.32 * dealT(c.slot, deck.t);
      if (Math.abs(sc - (c.sc ?? -1)) > 0.0005) gsap.set(c.img, { scale: (c.sc = sc), force3D: true });
    });
  };
  render();

  gsap.timeline({ scrollTrigger: { trigger: ".hproject", start: "top 78%", end: "center 42%", scrub: 1 } })
    .to(deck, { t: 1, duration: 1, ease: "none", onUpdate: render }, 0);

  // shuffle: clicked card rides an arc to the front, the others slide back one slot
  let busy = false;
  const shuffleTo = (idx, manual = false) => {
    if (busy || order[idx].slot === 2) return;
    if (manual) lastManual = Date.now();
    busy = true;
    const target = [...order].sort((a, b) => a.slot - b.slot).filter((c) => c !== order[idx]).concat(order[idx]);
    target.forEach((c, slot) => {
      const li = order.indexOf(c);
      lift[li] = 0;
      gsap.to(c, { slot, duration: 1.15, ease: "expo.inOut", onUpdate: render });
      gsap.to(lift, { [li]: c === order[idx] ? 90 : 34, duration: 0.55, ease: "power2.out", yoyo: true, repeat: 1, onUpdate: render, onComplete: () => { if (c === order[idx]) busy = false; } });
    });
  };
  cards.forEach((el, i) => {
    el.addEventListener("click", () => shuffleTo(i, true));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); shuffleTo(i, true); }
    });
  });

  // the deck rotates itself: the back card rides forward every few seconds — but only while the
  // section is on screen, the deck is dealt, and the user hasn't taken control recently
  let lastManual = 0;
  let inView = false;
  new IntersectionObserver((entries) => (inView = entries[0].isIntersecting), { threshold: 0.25 }).observe($(".hproject"));
  setInterval(() => {
    if (!inView || busy || document.hidden || deck.t < 0.9) return;
    if (Date.now() - lastManual < 9000) return; // the user is playing dealer — let them
    const back = order.find((c) => Math.round(c.slot) === 0);
    if (back) shuffleTo(order.indexOf(back));
  }, 4600);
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
    .from(".hero-bg", { opacity: 0, duration: 2.4 }, 0)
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
