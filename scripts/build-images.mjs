import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const ffmpeg = require("ffmpeg-static");
const SRC = path.resolve("images");
const OUT = path.resolve("public/media/img");
fs.mkdirSync(OUT, { recursive: true });

// WhatsApp-sourced photos carry heavy JPEG noise - denoise before scaling.
const NOISY = new Set(["jd-wall", "exec-office"]);

// stock sector photography gets a warm walnut-world grade so nothing looks off-site;
// ca-* real project photos get a half-strength version; real office shots stay untouched.
const GRADE_FULL = "colortemperature=temperature=5100,eq=saturation=0.82:brightness=0.02,colorbalance=rm=0.05:gm=0.01:bm=-0.06";
const GRADE_HALF = "colortemperature=temperature=5400,eq=saturation=0.9:brightness=0.01,colorbalance=rm=0.03:gm=0.0:bm=-0.03";
const GRADED_FULL = new Set(["land-home", "realestate-home", "construction-home", "investment-home", "trade-home", "resort-home", "marketing-home", "realestate", "construction", "investment", "trade", "resort", "office-chess"]);
const GRADED_HALF = new Set(["ca-roads", "ca-landscaped", "ca-markers", "ca-plots", "ca-sales"]);

const WIDTHS = [640, 1280, 1920];
const TIER_XL = 2560;
const FULLBLEED = new Set(["jd-wall", "exec-office", "skyline-gold", "golden-path", "city-walnut", "bronze-wave", "office-map", "office-shelf", "sketch-journey", "sketch-port", "portal", "walnut-ribbed", "ca-roads", "ca-landscaped", "office-light"]);
// images the site camera-zooms into (shelf zooms 2.1x) need a 3840 tier so the zoomed view still has real pixels
const TIER_ZOOM = 3840;
const ZOOMED = new Set(["office-shelf", "office-map"]);
const MAX_UPSCALE = 1.5; // never interpolate beyond 1.5x source width

const map = {
  "jd-wall": "WhatsApp Image 2026-10-30 at 10.29.18 PM.jpeg",
  "jd-wall-sign": "jd-wall-sign.jpg",
  "jd-wall-blur": "jd-wall-blur.jpg",
  "jd-wall-sign-blur": "jd-wall-sign-blur.jpg",
  "exec-office": "WhatsApp Image 2026-10-30 at 10.29.18 PM (1).jpeg",
  "office-shelf": "office-shelf-detail.png",
  "office-map": "office-map-detail.png",
  "office-desk": "office-desk-detail.jpg",
  "office-chess": "office-bronze-detail.jpg",
  "office-bull": "office-objects-detail.jpg",
  "office-lamp": "office-lamp-detail.jpg",
  "office-chair": "office-chair-detail.jpg",
  "office-light": "office-light-detail.jpg",
  "skyline-gold": "Golden  Waterfront Skyline.png",
  "city-walnut": "Cityscape on Walnut Grain.png",
  "golden-path": "golden-path.png",
  "bronze-wave": "bronze-waveform.png",
  "sketch-journey": "journey-sketch.png",
  "sketch-construction": "Architectural Construction Sketch with Cranes.png",
  "sketch-blueprint": "blueprint-sketch.png",
  "sketch-port": "port-sketch.png",
  "portal": "composition-walnut-portal.jpg",
  "brass-inlay": "composition-brass-inlay.jpg",
  "ivory-joinery": "composition-ivory-joinery.jpg",
  "walnut-ribbed": "material-walnut-ribbed.jpg",
  "ca-roads": "chintamani-ashray-internal-roads.jpg",
  "ca-landscaped": "chintamani-ashray-landscaped-road.jpg",
  "ca-markers": "chintamani-ashray-plot-markers.jpg",
  "ca-plots": "chintamani-ashray-plots.jpg",
  "ca-sales": "chintamani-ashray-sales-office.jpg",
  "land-home": "gallery-land.jpg",
  "realestate-home": "gallery-realestate.jpg",
  "construction-home": "infrastructure.jpg",
  "investment-home": "tower.jpg",
  "trade-home": "gallery-trade.jpg",
  "resort-home": "gallery-resort.jpg",
  "marketing-home": "marketing-services.jpg",
  "realestate": "residence.jpg",
  "construction": "gallery-construction.jpg",
  "investment": "facade.jpg",
  "trade": "import-export.jpg",
  "resort": "hotel-resorts.jpg",
  "land-w": "land-development-walnut.jpg",
  "realestate-w": "real-estate-walnut.jpg",
  "construction-w": "structure-walnut.jpg",
  "investment-w": "investment-walnut.jpg",
  "trade-w": "import-export-walnut.jpg",
  "resort-w": "hotel-resorts-walnut.jpg",
  "marketing-w": "marketing-services-walnut.jpg"
};

const probe = (input) => {
  const r = spawnSync(ffmpeg, ["-hide_banner", "-i", input]);
  const m = /,\s*(\d{2,5})x\d{2,5}[\s,]/.exec(String(r.stderr));
  return m ? parseInt(m[1], 10) : 0;
};

const run = (args) => spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", ...args]);
let manifest = {};
if (process.argv.length > 2) {
  try {
    const existing = fs.readFileSync(path.resolve("src/imgmanifest.js"), "utf8");
    const m = /IMG_WIDTHS = (\{[\s\S]*\});/.exec(existing);
    if (m) manifest = JSON.parse(m[1]);
    const ml = /LQIP = (\{[\s\S]*\});/.exec(existing);
    if (ml) lqips = JSON.parse(ml[1]);
  } catch {}
}

const UPSCALED = path.resolve("images/upscaled");
const upscaledInput = (n) => [".jpg", ".png"].map((e) => path.join(UPSCALED, n + e)).find((p) => fs.existsSync(p)) || null;
let lqips = {};
const only = process.argv.slice(2);
for (const [name, file] of Object.entries(map)) {
  if (only.length && !only.includes(name)) continue;
  const up = upscaledInput(name);
  const input = up || path.join(SRC, file);
  if (up) console.log("[upscaled] " + name);
  if (!fs.existsSync(input)) { console.error(`missing source: ${file}`); continue; }
  const srcW = probe(input);
  if (!srcW) { console.error(`probe failed: ${file}`); continue; }

  const noisy = NOISY.has(name);
  const grade = GRADED_FULL.has(name) ? GRADE_FULL + "," : GRADED_HALF.has(name) ? GRADE_HALF + "," : "";
  const pre = (noisy ? "hqdn3d=1.4:1.4:6:6," : "") + grade;

  // og/fallback jpeg at native-ish width
  const r = run(["-i", input, "-vf", `${pre}scale='min(1600,iw)':-2:flags=lanczos`, "-q:v", "3", path.join(OUT, `${name}.jpg`)]);
  if (r.status !== 0) console.error(`failed jpg: ${file}`, String(r.stderr));

  // tiny base64 placeholder for the blur-up reveal
  const lqipFile = path.join(OUT, name + ".lqip.webp");
  run(["-i", input, "-vf", pre + "scale=24:-2:flags=lanczos", "-c:v", "libwebp", "-quality", "40", lqipFile]);
  if (fs.existsSync(lqipFile)) {
    lqips[name] = "data:image/webp;base64," + fs.readFileSync(lqipFile).toString("base64");
    fs.rmSync(lqipFile);
  }

  const widths = WIDTHS.filter((w) => w <= srcW * MAX_UPSCALE);
  if (FULLBLEED.has(name) && srcW * MAX_UPSCALE >= TIER_XL * 0.9 && !widths.includes(TIER_XL)) widths.push(TIER_XL);
  if (ZOOMED.has(name) && srcW >= TIER_ZOOM && !widths.includes(TIER_ZOOM)) widths.push(TIER_ZOOM);
  manifest[name] = widths;
  for (const w of widths) {
    const upscaled = w > srcW;
    const sharp = upscaled ? "unsharp=5:5:0.9:5:5:0.0" : "unsharp=5:5:0.55:5:5:0.0";
    const vf = `${pre}scale=${w}:-2:flags=lanczos,${sharp}`;
    const out = path.join(OUT, `${name}-${w}.webp`);
    const rr = run(["-i", input, "-vf", vf, "-c:v", "libwebp", "-quality", "85", "-compression_level", "6", out]);
    if (rr.status !== 0) console.error(`failed webp ${name}-${w}`, String(rr.stderr));
    const avif = path.join(OUT, name + "-" + w + ".avif");
    const ra = run(["-i", input, "-vf", vf, "-c:v", "libaom-av1", "-still-picture", "1", "-crf", "28", "-cpu-used", "8", avif]);
    if (ra.status !== 0) console.error("failed avif " + name + "-" + w, String(ra.stderr));
    // stale larger renditions from older pipeline runs must not survive
    for (const stale of [...WIDTHS, TIER_XL, TIER_ZOOM]) {
      if (!widths.includes(stale)) {
        for (const ext of [".webp", ".avif"]) {
          const p = path.join(OUT, name + "-" + stale + ext);
          if (fs.existsSync(p)) fs.rmSync(p);
        }
      }
    }
  }
}

fs.writeFileSync(
  path.resolve("src/imgmanifest.js"),
  "// generated by scripts/build-images.mjs - honest widths per image\n" +
  "export const IMG_WIDTHS = " + JSON.stringify(manifest, null, 1) + ";\n" +
  "export const LQIP = " + JSON.stringify(lqips, null, 1) + ";\n"
);
console.log(`built ${Object.keys(manifest).length} image sets`);
