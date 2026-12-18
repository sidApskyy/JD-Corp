import { boot, gsap, $, reduced, finePointer, heading, eyebrow, pageHero, formMarkup, faqMarkup } from "../core.js";
import { contactPage as P, site, vid } from "../content.js";

const render = () => `
  ${pageHero({
    ...P.hero,
    index: "05 / ",
    media: `<video src="${vid("contact-corridor")}" poster="${vid("contact-corridor", "jpg")}" muted loop playsinline autoplay preload="auto"></video>`
  })}

  <section class="cmain">
    <div class="wrap cmain-grid">
      <div class="cmain-left">
        ${eyebrow("The door is open")}
        ${heading("The first step", "is a simple one.")}
        <p class="lede">Use the form to share your enquiry. It opens in your email app, ready to send, so you keep a copy of exactly what you wrote.</p>
        <div class="emblem" aria-hidden="true">
          <img src="/logo.png" alt="" />
          <span class="emblem-shine"></span>
        </div>
        <dl class="cdetails">
          <div><dt class="mono">Visit us</dt><dd>${site.address}</dd></div>
          <div><dt class="mono">Office hours</dt><dd>${site.hours}</dd></div>
          <div><dt class="mono">Write to the group</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
        </dl>
      </div>
      ${formMarkup()}
    </div>
  </section>

  <section class="cmap">
    <div class="wrap">
      <iframe class="cmap-frame" src="https://www.google.com/maps?q=Solitaire%20Business%20Hub%2C%20Kalyani%20Nagar%2C%20Pune%2C%20Maharashtra%20411006&output=embed" title="Map — JD CORP, Solitaire Business Hub, Kalyani Nagar, Pune" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
    </div>
  </section>

  <section class="faq">
    <div class="wrap faq-grid">
      <div>${eyebrow("Before you write")}${heading("A few honest", "answers.")}<p class="lede">The questions people usually ask before pressing send.</p></div>
      ${faqMarkup(P.faq)}
    </div>
  </section>
`;

function setupEmblem() {
  if (!finePointer || reduced) return;
  const em = $(".emblem");
  const rx = gsap.quickTo(em, "rotationX", { duration: 1, ease: "power3" });
  const ry = gsap.quickTo(em, "rotationY", { duration: 1, ease: "power3" });
  gsap.set(em, { transformPerspective: 800 });
  window.addEventListener("mousemove", (e) => {
    ry((e.clientX / innerWidth - 0.5) * 24);
    rx(-(e.clientY / innerHeight - 0.5) * 18);
    em.style.setProperty("--sx", `${(e.clientX / innerWidth) * 100}%`);
  });
}

boot({ page: "contact", render, setup: setupEmblem });
