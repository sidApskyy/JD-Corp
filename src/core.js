import "./styles.css";
import "./pages.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { site, businesses, rules as rulesData, contactPage, img, srcset, avifset } from "./content.js";
import { LQIP } from "./imgmanifest.js";

gsap.registerPlugin(ScrollTrigger);
// mobile browsers fire resize when the address bar shows/hides — without this every
// ScrollTrigger re-measures mid-scroll and pinned sections visibly jump.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };
export const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = window.matchMedia("(pointer: fine)").matches;
export const isMobile = window.matchMedia("(max-width: 760px)").matches;
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export let lenis = null;

/* ---------- Markup helpers ---------- */

export const splitChars = (text) =>
  text.split(" ").map((w) => `<span class="w">${[...w].map((c) => `<span class="c">${c}</span>`).join("")}</span>`).join(" ");
export const splitWords = (text) => text.split(" ").map((w) => `<span class="sw"><span>${w}</span></span>`).join(" ");
export const heading = (title, accent, tag = "h2", cls = "") =>
  `<${tag} class="display ${cls}"><span class="ln"><span>${title}</span></span><span class="ln"><em>${accent}</em></span></${tag}>`;
export const eyebrow = (text) => `<p class="eyebrow mono">${text}</p>`;
// avif-first picture element; the webp img remains the fallback. photos get the blur-up
// treatment (.ph) unless they carry a class gsap animates filter/opacity on (hx-*).
export const picture = (name, alt = "", cls = "", eager = false, sizes = "100vw") => {
  const ph = /(^|\s)hx-/.test(cls) ? "" : "ph ";
  const lq = LQIP[name] ? ` style="--lqip:url('${LQIP[name]}')"` : "";
  return `<picture><source type="image/avif" srcset="${avifset(name)}" sizes="${sizes}" /><img class="${ph}${cls}" src="${img(name)}" srcset="${srcset(name)}" sizes="${sizes}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${lq} /></picture>`;
};

export function pageHero({ eyebrow: eb, title, accent, lede, media, index }) {
  return `
  <section class="phero">
    <div class="phero-media">${media}</div>
    <div class="phero-shade"></div>
    <div class="phero-inner wrap">
      <p class="eyebrow mono phero-eyebrow">${index ? `<span>${index}</span>` : ""}${eb}</p>
      <h1 class="display phero-title"><span class="hl">${splitChars(title)}</span><span class="hl"><em>${splitChars(accent)}</em></span></h1>
      ${lede ? `<p class="phero-lede">${lede}</p>` : ""}
    </div>
    <div class="phero-scroll mono" aria-hidden="true"><i></i>Scroll</div>
  </section>`;
}

export function ctaBand({ eyebrow: eb, title, accent, copy, image, href = "/contact.html", label = "Start a conversation" }) {
  return `
  <section class="cta">
    <div class="cta-media" data-clip>${picture(image, "", "", false)}</div>
    <div class="cta-shade"></div>
    <div class="cta-inner wrap">
      ${eyebrow(eb)}
      ${heading(title, accent)}
      <p class="lede">${copy}</p>
      <div class="cta-actions">
        <a href="${href}" class="btn btn-solid"><span>${label}</span></a>
        <a href="mailto:${site.email}" class="btn btn-line"><span>${site.email}</span></a>
      </div>
    </div>
  </section>`;
}

export function chainMarkup() {
  return `
  <div class="chain-track">
    <div class="chain-line"><i></i></div>
    <ol class="chain-nodes">${businesses
      .map((b) => `<li class="chain-node"><span class="dot"></span><span class="mono">${b.n}</span><strong>${b.name}</strong><em>${b.short}</em></li>`)
      .join("")}</ol>
  </div>`;
}

export function rulesMarkup() {
  return `<div class="rules-grid">${rulesData
    .map(
      (r, i) => `
      <article class="rule" data-reveal>
        <span class="rule-n display">0${i + 1}</span>
        <p class="mono kicker">${r.tag}</p>
        <h3>${r.title}</h3>
        <p>${r.copy}</p>
      </article>`
    )
    .join("")}</div>`;
}

export function faqMarkup(items) {
  return `<div class="faq-list">${items
    .map(
      (f, i) => `
      <div class="faq-item">
        <button class="faq-q" aria-expanded="false" aria-controls="faq-${i}"><span>${f.q}</span><i aria-hidden="true"></i></button>
        <div class="faq-a" id="faq-${i}" role="region"><p>${f.a}</p></div>
      </div>`
    )
    .join("")}</div>`;
}

export function formMarkup() {
  return `
  <form class="form" novalidate>
    <p class="mono kicker">Enquiry form / 01</p>
    <fieldset class="topics">
      <legend>I'm getting in touch about</legend>
      ${contactPage.topics.map((t, i) => `<label><input type="radio" name="topic" value="${t}" ${i === 0 ? "checked" : ""}/><span>${t}</span></label>`).join("")}
    </fieldset>
    <label class="field"><input name="name" required autocomplete="name" placeholder=" " /><span>Your name *</span></label>
    <label class="field"><input name="email" type="email" required autocomplete="email" placeholder=" " /><span>Email address *</span></label>
    <label class="field"><input name="org" autocomplete="organization" placeholder=" " /><span>Organisation (optional)</span></label>
    <label class="field"><textarea name="message" rows="4" required placeholder=" "></textarea><span>Your message *</span></label>
    <input type="text" name="_gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
    <button class="btn btn-solid" type="submit"><span>Send enquiry</span></button>
    <p class="form-status mono" role="status" aria-live="polite"></p>
  </form>`;
}

export function planMarkup() {
  return `
  <div class="plan">
    <svg class="plan-svg" viewBox="0 0 600 600" role="img" aria-label="Illustrative plot layout of a plotted development"></svg>
    <p class="plan-tip mono">Plot —</p>
    <p class="plan-note mono">Illustrative layout</p>
  </div>`;
}

/* ---------- Shell ---------- */

function shell(page, main) {
  const links = site.pages
    .filter((p) => p.nav)
    .map((p) => `<a href="${p.href}" class="${p.id === page ? "is-current" : ""}" ${p.id === page ? 'aria-current="page"' : ""}>${p.label}</a>`)
    .join("");
  const menuLinks = site.pages
    .map(
      (p, i) => `
      <a href="${p.href}" class="menu-link ${p.id === page ? "is-current" : ""}" data-menu-img="${i}">
        <span class="mono">0${i + 1}</span><span class="menu-label">${p.label}</span><em>${p.note}</em>
      </a>`
    )
    .join("");
  const homeMenuIdx = site.pages.length;
  const menuImgs = site.pages.map((p, i) => `<div class="menu-img" data-menu-img="${i}">${picture(p.image, "", "", false, "45vw")}</div>`).join("") + `<div class="menu-img" data-menu-img="${homeMenuIdx}">${picture("jd-wall", "", "", false, "45vw")}</div>`;
  const footerBiz = businesses.map((b) => `<a href="/businesses/${b.id}.html">${b.name}</a>`).join("");

  return `
  <div class="vignette-veil" aria-hidden="true"></div>
  <div class="curtain" aria-hidden="true">
    <div class="curtain-panel"></div>
    <img class="curtain-logo" src="/logo.png" alt="" />
  </div>
  <a class="skip" href="#main">Skip to content</a>
  <div class="grain" aria-hidden="true"></div>
  <div class="progress" aria-hidden="true"><i></i></div>

  <header class="nav">
    <a href="/" class="logo" aria-label="JD CORP home">
      <img class="logo-img" src="/logo.png" alt="" width="768" height="512" />
    </a>
    <nav class="nav-links" aria-label="Primary">${links}</nav>
    <div class="nav-right">
      <a href="/contact.html" class="nav-cta">Let's connect</a>
      <button class="nav-menu" aria-label="Open menu" aria-expanded="false"><span class="mono">Menu</span><i><b></b><b></b></i></button>
    </div>
  </header>

  <div class="menu" aria-hidden="true">
    <div class="menu-imgs">${menuImgs}<div class="menu-imgs-shade"></div></div>
    <div class="menu-body">
      <nav class="menu-nav" aria-label="Site">${`<a href="/" class="menu-link ${page === "home" ? "is-current" : ""}" data-menu-img="${homeMenuIdx}"><span class="mono">00</span><span class="menu-label">Home</span><em>Land to landmark</em></a>`}${menuLinks}</nav>
      <div class="menu-foot">
        <div><p class="mono kicker">The seven businesses</p><div class="menu-biz">${footerBiz}</div></div>
        <div><p class="mono kicker">Connect</p><a href="mailto:${site.email}">${site.email}</a></div>
      </div>
    </div>
  </div>

  <main id="main">${main}</main>

  <footer class="footer">
    <div class="wrap footer-top">
      <div class="footer-brand">
        <img src="/logo.png" alt="Joseph Dsouza Corp — Business beyond boundaries" loading="lazy" />
        <p>Seven businesses. One group.<br />A plot, a project or a partnership? Tell us about it.</p>
        <a href="/contact.html" class="btn btn-line"><span>Get in touch</span></a>
      </div>
      <div><p class="mono kicker">Discover</p><a href="/">Home</a>${site.pages.map((p) => `<a href="${p.href}">${p.label}</a>`).join("")}</div>
      <div><p class="mono kicker">Businesses</p>${footerBiz}</div>
    </div>
    <div class="footer-word display" aria-hidden="true">${splitChars("JD CORP")}</div>
    <div class="wrap footer-base mono"><span>© ${new Date().getFullYear()} ${site.legal}. All rights reserved.</span><span>Sector photography is illustrative</span><a href="#top" data-top>Back to top ↑</a></div>
  </footer>`;
}

/* ---------- Infrastructure ---------- */

function setupLenis() {
  if (reduced) return;
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, touchMultiplier: 1.2 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => {
    lenis.raf(t * 1000);
    window.__lenisVelocity = lenis.velocity;
  });
  gsap.ticker.lagSmoothing(0);
}

export function scrollToTarget(target, offset = 0) {
  if (target == null) return;
  if (lenis) lenis.scrollTo(target, { offset, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else (typeof target === "number" ? window.scrollTo({ top: target, behavior: "smooth" }) : target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" }));
}

function setupLinks() {
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
    const href = a.getAttribute("href") || "";
    if (a.hasAttribute("data-top")) {
      e.preventDefault();
      scrollToTarget(0);
      return;
    }
    if (href.startsWith("#")) {
      const t = $(href);
      if (!t) return;
      e.preventDefault();
      closeMenu();
      scrollToTarget(t);
      return;
    }
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || href.startsWith("mailto:")) return;
    const samePage = url.pathname.replace(/index\.html$/, "") === location.pathname.replace(/index\.html$/, "");
    if (samePage && url.hash) {
      e.preventDefault();
      closeMenu();
      scrollToTarget($(url.hash));
      return;
    }
    if (samePage) {
      e.preventDefault();
      closeMenu();
      scrollToTarget(0);
      return;
    }
    e.preventDefault();
    const menuTile = a.classList.contains("menu-link") ? $(".menu-img.is-active") : null;
    const src = menuTile || a.querySelector(".hdoor-media, .scard-media, .biz-img, .pfig-media, .cta-media");
    leave(url.href, src);
  });
}

// cross-document view transitions exist only where the pagereveal event does
// (Chrome/Edge 126+); everywhere else the curtain carries the transition instead.
export const vtSupported = "onpagereveal" in window;

function leave(href, sourceEl = null) {
  if (reduced) return (location.href = href);
  if (vtSupported) {
    if (sourceEl) sourceEl.style.viewTransitionName = "jdhero";
    sessionStorage.setItem("jd-vt", sourceEl ? "hero" : "root");
    lenis?.stop();
    location.href = href;
    return;
  }
  sessionStorage.setItem("jd-transition", "1");
  lenis?.stop();
  gsap
    .timeline({ onComplete: () => (location.href = href) })
    .set(".curtain", { visibility: "visible" })
    .fromTo(".curtain-panel", { yPercent: 100 }, { yPercent: 0, duration: 0.9, ease: "expo.inOut" })
    .fromTo(".curtain-logo", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.6, ease: "expo.out" }, "-=0.35");
}

export function revealCurtain() {
  return new Promise((resolve) => {
    if (reduced) {
      gsap.set(".curtain", { visibility: "hidden" });
      return resolve();
    }
    gsap
      .timeline({ onComplete: () => (gsap.set(".curtain", { visibility: "hidden" }), resolve()) })
      .set(".curtain", { visibility: "visible" })
      .set(".curtain-panel", { yPercent: 0 })
      .fromTo(".curtain-logo", { opacity: 1 }, { opacity: 0, scale: 1.1, duration: 0.5, ease: "power2.in" })
      .to(".curtain-panel", { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "-=0.15");
  });
}

window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    gsap.set(".curtain", { visibility: "hidden" });
    lenis?.start();
  }
});

function setupNav() {
  const nav = $(".nav");
  let last = 0;
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      const y = self.scroll();
      nav.classList.toggle("is-solid", y > 40);
      nav.classList.toggle("is-hidden", y > last && y > 500 && !document.body.classList.contains("menu-open"));
      last = y;
      gsap.set(".progress i", { scaleX: self.progress });
    }
  });

  const btn = $(".nav-menu");
  btn.addEventListener("click", () => (document.body.classList.contains("menu-open") ? closeMenu() : openMenu()));
  window.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());

  const imgs = $$(".menu-img");
  const setImg = (i) => imgs.forEach((m, j) => m.classList.toggle("is-active", j === i));
  setImg($$(".menu-img").length - 1);
  $$(".menu-link").forEach((l) => l.addEventListener("mouseenter", () => setImg(Number(l.dataset.menuImg))));
}

function openMenu() {
  document.body.classList.add("menu-open");
  setTimeout(() => $(".menu-link")?.focus(), reduced ? 50 : 650);
  $(".nav-menu").setAttribute("aria-expanded", "true");
  $(".menu").setAttribute("aria-hidden", "false");
  lenis?.stop();
  if (!reduced) {
    gsap.fromTo(".menu-link", { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.05, duration: 1, ease: "expo.out", delay: 0.25 });
    gsap.fromTo(".menu-foot > *", { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.9, ease: "expo.out", delay: 0.5 });
  }
}

function closeMenu() {
  if (!document.body.classList.contains("menu-open")) return;
  document.body.classList.remove("menu-open");
  $(".nav-menu")?.setAttribute("aria-expanded", "false");
  $(".menu")?.setAttribute("aria-hidden", "true");
  lenis?.start();
  if ($(".menu")?.contains(document.activeElement)) $(".nav-menu")?.focus();
}

export function setupAmbientVideos(root = document) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          if (target.preload === "none") target.preload = "auto";
          target.play().catch(() => {});
        } else target.pause();
      }),
    { rootMargin: "200px 0px" }
  );
  $$("video[data-ambient]", root).forEach((v) => io.observe(v));
}

/* ---------- Motion ---------- */

export function heroIntro(scope = ".phero") {
  if (reduced) return;
  const el = $(scope);
  if (!el) return;
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  tl.from(el.querySelector(`${scope}-media, .hero-media`), { scale: 1.2, duration: 2.6, ease: "power3.out" }, 0)
    .from(el.querySelectorAll(".hl .c"), { yPercent: 120, rotate: 5, duration: 1.4, stagger: 0.03 }, 0.1)
    .from(el.querySelectorAll(".phero-eyebrow, .phero-lede, .phero-scroll, .hero-eyebrow, .hero-lede, .hero-actions > *, .hero-meta > div, .hero-scroll"), { y: 30, opacity: 0, duration: 1.1, stagger: 0.07 }, 0.55)
    .from(".nav > *", { y: -20, opacity: 0, duration: 1, stagger: 0.06 }, 0.4);
  const rule = el.querySelector(".hero-rule");
  if (rule) tl.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.inOut" }, 1.15);
  if (scope === ".hero") gsap.fromTo(".hero-shade", { "--sheen": "-70%" }, { "--sheen": "170%", duration: 2.6, ease: "power2.inOut", delay: 1 });

  gsap.to(el.querySelector(`${scope}-media, .hero-media`), { yPercent: 16, scale: 1.08, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
  gsap.to(el.querySelector(`${scope}-inner, .hero-inner`), { yPercent: -18, opacity: 0, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "85% top", scrub: true } });
}

function setupReveals() {
  if (reduced) return;
  $$(".display").forEach((h) => {
    if (h.closest("[data-no-reveal], .phero, .hero")) return;
    const parts = h.querySelectorAll(".ln > *");
    if (!parts.length) return;
    gsap.from(parts, { yPercent: 115, duration: 1.3, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: h, start: "top 87%", once: true } });
  });
  $$("[data-reveal]").forEach((el, i) =>
    gsap.from(el, { y: 70, opacity: 0, duration: 1.2, ease: "expo.out", delay: (i % 3) * 0.08, scrollTrigger: { trigger: el, start: "top 90%", once: true } })
  );
  $$("main .eyebrow, main .lede").forEach((el) => {
    if (el.closest("[data-no-reveal], .phero, .hero")) return;
    gsap.from(el, { y: 24, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
  });
  $$("[data-clip]").forEach((el) => {
    const inner = el.querySelector("img, video");
    gsap.fromTo(el, { clipPath: "inset(14% 8% 14% 8%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 30%", scrub: true } });
    if (inner) gsap.fromTo(inner, { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });
  $$("[data-parallax]").forEach((el) => {
    const amt = Number(el.dataset.parallax) || 12;
    gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });
  $$("[data-words]").forEach((el) =>
    gsap.fromTo(el.querySelectorAll(".sw > span"), { opacity: 0.12, yPercent: 30 }, { opacity: 1, yPercent: 0, stagger: 0.08, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: true } })
  );
  const fw = $(".footer-word");
  if (fw) gsap.from(fw.querySelectorAll(".c"), { yPercent: 100, stagger: 0.05, ease: "expo.out", duration: 1.4, scrollTrigger: { trigger: fw, start: "top 95%", once: true } });
}

// developing-photograph reveal: the host container carries the blurred LQIP as its
// background and the sharp photo crossfades over it once loaded AND entering the
// viewport — opacity-only, so scrolling never pays for a blurred repaint.
function setupPhotos(root = document) {
  if (reduced) {
    $$("img.ph", root).forEach((im) => im.classList.add("ph-in"));
    return;
  }
  const hostLqip = (im) => {
    const lq = im.style.getPropertyValue("--lqip");
    if (!lq) return;
    const host = (im.closest("picture") || im).parentElement;
    if (!host || host.classList.contains("lqip-host")) return;
    if (getComputedStyle(host).backgroundImage !== "none") return;
    host.classList.add("lqip-host");
    host.style.backgroundImage = lq;
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const im = e.target;
        const develop = () => im.classList.add("ph-in");
        if (im.complete && im.naturalWidth) develop();
        else im.addEventListener("load", develop, { once: true });
        io.unobserve(im);
      }
    },
    { rootMargin: "160px 0px" }
  );
  $$("img.ph", root).forEach((im) => {
    hostLqip(im);
    io.observe(im);
  });
}

export function setupChain() {
  const nodes = $$(".chain-node");
  if (!nodes.length) return;
  ScrollTrigger.create({
    trigger: ".chain-track",
    start: "top 75%",
    end: "bottom 45%",
    scrub: true,
    onUpdate: (self) => {
      $(".chain-line i").style.setProperty("--p", self.progress);
      nodes.forEach((n, i) => n.classList.toggle("is-on", self.progress >= i / (nodes.length - 1) - 0.02));
    }
  });
}

export function setupPlan() {
  const svg = $(".plan-svg");
  if (!svg) return;
  const ns = "http://www.w3.org/2000/svg";
  const el = (tag, attrs) => {
    const e = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
    return e;
  };
  const g = (cls) => svg.appendChild(el("g", { class: cls }));
  const roads = g("plan-roads");
  const trees = g("plan-trees");
  const plots = g("plan-plots");
  const office = g("plan-office");
  [["M40 300 H560", 1], ["M300 40 V560", 1], ["M40 140 H300", 0], ["M300 460 H560", 0], ["M160 300 V560", 0], ["M440 40 V300", 0]].forEach(([d, main]) =>
    roads.appendChild(el("path", { d, class: main ? "road road-main" : "road" }))
  );
  let n = 1;
  const block = (x0, y0, cols, rows, w, h) => {
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const rect = el("rect", { x: x0 + c * (w + 6), y: y0 + r * (h + 6), width: w, height: h, rx: 2, class: "plot" });
        rect.dataset.plot = n++;
        rect.dataset.area = String(Math.round((w * h) / 2.2 / 10) * 10);
        plots.appendChild(rect);
      }
  };
  block(56, 56, 6, 1, 34, 66);
  block(56, 160, 6, 2, 34, 56);
  block(320, 56, 3, 3, 34, 70);
  block(460, 56, 2, 3, 40, 70);
  block(56, 322, 2, 4, 40, 50);
  block(180, 322, 3, 4, 33, 50);
  block(320, 322, 6, 2, 34, 56);
  block(320, 480, 6, 1, 34, 66);
  for (let x = 60; x <= 540; x += 24) {
    if (Math.abs(x - 300) < 52 || Math.abs(x - 160) < 12) continue;
    [283, 317].forEach((y) => trees.appendChild(el("circle", { cx: x, cy: y, r: 3.5, class: "tree" })));
  }
  office.appendChild(el("rect", { x: 262, y: 262, width: 76, height: 76, rx: 6, class: "office" }));
  const label = el("text", { x: 300, y: 305, "text-anchor": "middle", class: "office-label" });
  label.textContent = "SALES";
  office.appendChild(label);
  $$(".road", svg).forEach((p) => {
    const len = p.getTotalLength();
    p.style.strokeDasharray = len;
    p.style.strokeDashoffset = reduced ? 0 : len;
  });
  const tip = $(".plan-tip");
  $$(".plot", svg).forEach((p) => {
    p.addEventListener("mouseenter", () => {
      tip.textContent = `Plot ${String(p.dataset.plot).padStart(2, "0")} · ${p.dataset.area} sq.yd (illustrative)`;
      tip.classList.add("is-on");
    });
    p.addEventListener("mouseleave", () => tip.classList.remove("is-on"));
    p.addEventListener("click", () => p.dispatchEvent(new MouseEvent("mouseenter")));
  });
  if (reduced) return;
  gsap
    .timeline({ scrollTrigger: { trigger: ".plan", start: "top 80%", end: "center 45%", scrub: 1 } })
    .to(".road", { strokeDashoffset: 0, stagger: 0.08, ease: "none" })
    .from(".plot", { opacity: 0, scale: 0.6, transformOrigin: "center", stagger: { each: 0.008, from: "random" }, ease: "power2.out" }, 0.2)
    .from(".tree", { scale: 0, transformOrigin: "center", stagger: 0.01 }, 0.5)
    .from(".office", { scale: 0, transformOrigin: "300px 300px", ease: "back.out(2)" }, 0.7)
    .from(".office-label", { opacity: 0 }, 0.85);
}

/* ---------- Interactions ---------- */



export function setupFaq() {
  $$(".faq-q").forEach((q) =>
    q.addEventListener("click", () => {
      const item = q.parentElement;
      const open = !item.classList.contains("is-open");
      $$(".faq-item.is-open").forEach((o) => {
        if (o === item) return;
        o.classList.remove("is-open");
        o.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        gsap.to(o.querySelector(".faq-a"), { height: 0, duration: 0.6, ease: "expo.out" });
      });
      item.classList.toggle("is-open", open);
      q.setAttribute("aria-expanded", String(open));
      gsap.to(item.querySelector(".faq-a"), { height: open ? "auto" : 0, duration: 0.7, ease: "expo.out", onComplete: () => ScrollTrigger.refresh() });
    })
  );
}

export function setupForm() {
  const form = $(".form");
  if (!form) return;
  const status = $(".form-status", form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const missing = ["name", "email", "message"].filter((k) => !String(data.get(k) || "").trim());
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email") || ""));
    $$(".field", form).forEach((f) => {
      const input = f.querySelector("input,textarea");
      const bad = missing.includes(input.name) || (input.name === "email" && !emailOk);
      f.classList.toggle("is-error", bad);
      input.setAttribute("aria-invalid", String(bad));
    });
    if (missing.length || !emailOk) {
      status.textContent = "Please complete the required fields with a valid email address.";
      status.className = "form-status mono is-error";
      return;
    }
    const btn = form.querySelector('button[type="submit"]');
    if (site.formEndpoint) {
      btn.disabled = true;
      btn.classList.add("is-sending");
      status.textContent = "Sending…";
      status.className = "form-status mono";
      fetch(site.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then((r) => {
          if (!r.ok) throw new Error();
          form.reset();
          status.textContent = "Received. We reply personally within two working days.";
          status.className = "form-status mono is-ok";
        })
        .catch(() => {
          status.textContent = `Sending failed — please email ${site.email} directly.`;
          status.className = "form-status mono is-error";
        })
        .finally(() => { btn.disabled = false; btn.classList.remove("is-sending"); });
      return;
    }
    const subject = `${data.get("topic")} — ${data.get("name")}${data.get("org") ? ` (${data.get("org")})` : ""}`;
    const body = `${data.get("message")}\n\n— ${data.get("name")}\n${data.get("email")}${data.get("org") ? `\n${data.get("org")}` : ""}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = "Your email app should open with the enquiry ready to send.";
    status.className = "form-status mono is-ok";
  });
}

/* ---------- Boot ---------- */

export async function boot({ page, render, beforeReveal, intro, reveal, setup }) {
  document.querySelector("#app").innerHTML = shell(page, render());
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
  setupLenis();
  setupLinks();
  setupAmbientVideos();
  const arrived = sessionStorage.getItem("jd-transition") === "1";
  sessionStorage.removeItem("jd-transition");

  // view-transition arrival: the outgoing page tagged its clicked media as "jdhero" —
  // tag this page's hero with the same name before first paint so the browser morphs
  // the card into the hero, and skip the curtain since the transition already carried it.
  const vtMode = vtSupported ? sessionStorage.getItem("jd-vt") : null;
  sessionStorage.removeItem("jd-vt");
  if (vtMode === "hero") {
    const heroMedia = $(".phero-media") || $(".hx-frame");
    if (heroMedia) {
      heroMedia.style.viewTransitionName = "jdhero";
      setTimeout(() => (heroMedia.style.viewTransitionName = ""), 2100);
    }
  }

  lenis?.stop();
  if (beforeReveal) await beforeReveal({ arrived });
  setupNav();
  intro ? intro() : heroIntro();
  if (vtMode) {
    gsap.set(".curtain", { visibility: "hidden" });
  } else {
    await (reveal ? reveal() : revealCurtain());
  }
  lenis?.start();

  setup?.();
  setupPhotos();
  setupReveals();
  setupFaq();
  setupForm();
  ScrollTrigger.refresh();
  window.addEventListener("load", () => ScrollTrigger.refresh());
  if (location.hash) setTimeout(() => scrollToTarget($(location.hash)), 300);
}
