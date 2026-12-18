import fs from "node:fs";
import { copyFileSync } from "node:fs";
import path from "node:path";
import { pages, SITE_URL } from "../pages.config.js";

// brand asset: always ship the original logo verbatim
if (fs.existsSync("images/logo.png")) copyFileSync("images/logo.png", "public/logo.png");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const org = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "JD CORP",
  legalName: "Joseph Dsouza Corp",
  slogan: "Business beyond boundaries",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description: "A Pune-based business group with interests in land development, real estate, construction, investment, import & export, hospitality and marketing."
};

for (const p of pages) {
  const image = `/media/img/${p.image || "jd-wall"}.jpg`;
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(p.title)}</title>
    <meta name="description" content="${esc(p.description)}" />
    ${p.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${SITE_URL}${p.path === "/" ? "/" : p.path}" />`}
    <meta name="theme-color" content="#0b0806" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="JD CORP" />
    <meta property="og:title" content="${esc(p.title)}" />
    <meta property="og:description" content="${esc(p.description)}" />
    <meta property="og:image" content="${SITE_URL}${image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
    ${p.script === "home" ? `<script type="application/ld+json">${JSON.stringify(org)}</script>` : ""}
  </head>
  <body data-page="${p.script}"${p.business ? ` data-business="${p.business}"` : ""}>
    <div id="app"></div>
    <noscript><p style="padding:2rem;color:#efe6d8;background:#0b0806">${esc(p.title)} — ${esc(p.description)}</p></noscript>
    <script type="module" src="/src/pages/${p.script}.js"></script>
  </body>
</html>
`;
  fs.mkdirSync(path.dirname(p.file), { recursive: true });
  fs.writeFileSync(p.file, html);
}

const urls = pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`).join("\n");
fs.writeFileSync("public/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
fs.writeFileSync("public/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`Generated ${pages.length} pages, sitemap and robots.txt`);
