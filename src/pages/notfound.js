import { boot, eyebrow, splitChars } from "../core.js";
import { site } from "../content.js";

const render = () => `
  <section class="nf">
    <div class="nf-glow" aria-hidden="true"></div>
    <div class="wrap nf-inner">
      ${eyebrow("404 / This door is locked")}
      <h1 class="display nf-title"><span class="hl">${splitChars("Wrong")}</span><span class="hl"><em>${splitChars("door.")}</em></span></h1>
      <p class="lede">The page you were looking for does not exist or has moved. Every other door is still open.</p>
      <div class="nf-links">
        <a href="/" class="btn btn-solid" data-magnetic><span>Back to the entrance</span></a>
        ${site.pages.slice(0, 4).map((p) => `<a href="${p.href}" class="btn btn-line" data-magnetic><span>${p.label}</span></a>`).join("")}
      </div>
    </div>
  </section>
`;

boot({ page: "notfound", render, intro: () => {} });
