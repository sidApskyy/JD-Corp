import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const ffmpeg = require("ffmpeg-static");
const SRC = path.resolve("public/images");
const OUT = path.resolve("public/media/img");
fs.mkdirSync(OUT, { recursive: true });

const map = {
  "jd-wall": ["WhatsApp Image 2026-10-30 at 10.29.18 PM.jpeg", 1800],
  "exec-office": ["WhatsApp Image 2026-10-30 at 10.29.18 PM (1).jpeg", 1800],
  "office-shelf": ["office-shelf-detail.jpg", 2000],
  "office-map": ["office-map-detail.jpg", 2000],
  "office-desk": ["office-desk-detail.jpg", 1400],
  "office-chess": ["office-bronze-detail.jpg", 1200],
  "office-bull": ["office-objects-detail.jpg", 1200],
  "office-lamp": ["office-lamp-detail.jpg", 900],
  "office-chair": ["office-chair-detail.jpg", 1400],
  "office-light": ["office-light-detail.jpg", 1800],
  "skyline-gold": ["Golden  Waterfront Skyline.png", 2000],
  "city-walnut": ["Cityscape on Walnut Grain.png", 2000],
  "golden-path": ["golden-path.png", 2000],
  "bronze-wave": ["bronze-waveform.png", 2000],
  "sketch-journey": ["journey-sketch.png", 2000],
  "sketch-construction": ["Architectural Construction Sketch with Cranes.png", 2000],
  "sketch-blueprint": ["blueprint-sketch.png", 2000],
  "sketch-port": ["port-sketch.png", 2000],
  "portal": ["composition-walnut-portal.jpg", 1400],
  "brass-inlay": ["composition-brass-inlay.jpg", 1400],
  "ivory-joinery": ["composition-ivory-joinery.jpg", 1400],
  "walnut-ribbed": ["material-walnut-ribbed.jpg", 1800],
  "ca-roads": ["chintamani-ashray-internal-roads.jpg", 1600],
  "ca-landscaped": ["chintamani-ashray-landscaped-road.jpg", 1600],
  "ca-markers": ["chintamani-ashray-plot-markers.jpg", 1600],
  "ca-plots": ["chintamani-ashray-plots.jpg", 1600],
  "ca-sales": ["chintamani-ashray-sales-office.jpg", 1600],
  "land-home": ["gallery-land.jpg", 1400],
  "realestate-home": ["gallery-realestate.jpg", 1400],
  "construction-home": ["infrastructure.jpg", 1400],
  "investment-home": ["tower.jpg", 1400],
  "trade-home": ["gallery-trade.jpg", 1400],
  "resort-home": ["gallery-resort.jpg", 1400],
  "marketing-home": ["marketing-services.jpg", 1400],
  "realestate": ["residence.jpg", 1800],
  "construction": ["gallery-construction.jpg", 1800],
  "investment": ["facade.jpg", 1800],
  "trade": ["import-export.jpg", 1800],
  "resort": ["hotel-resorts.jpg", 1800],
  "land-w": ["land-development-walnut.jpg", 900],
  "realestate-w": ["real-estate-walnut.jpg", 900],
  "construction-w": ["structure-walnut.jpg", 900],
  "investment-w": ["investment-walnut.jpg", 900],
  "trade-w": ["import-export-walnut.jpg", 900],
  "resort-w": ["hotel-resorts-walnut.jpg", 900],
  "marketing-w": ["marketing-services-walnut.jpg", 900]
};

const run = (args) => spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", ...args]);
for (const [name, [file, width]] of Object.entries(map)) {
  const input = path.join(SRC, file);
  const r = run(["-i", input, "-vf", `scale='min(${width},iw)':-2:flags=lanczos`, "-q:v", "3", path.join(OUT, `${name}.jpg`)]);
  if (r.status !== 0) console.error(`failed: ${file}`, String(r.stderr));
  for (const w of [640, 1280, 1920]) {
    run(["-i", input, "-vf", `scale='min(${Math.min(w, width)},iw)':-2:flags=lanczos`, "-c:v", "libwebp", "-quality", w === 640 ? "74" : "78", "-compression_level", "6", path.join(OUT, `${name}-${w}.webp`)]);
  }
}

spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-i", path.join(SRC, "logo.png"), "-vf", "crop=iw*0.70:ih*0.62:iw*0.16:ih*0.03,colorkey=0x000000:0.22:0.18,scale=360:-2:flags=lanczos,format=rgba", path.join(OUT, "logo-mark.png")]);
spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-i", path.join(SRC, "logo.png"), "-vf", "colorkey=0x000000:0.22:0.18,scale=600:-2:flags=lanczos,format=rgba", path.join(OUT, "logo-full.png")]);
console.log(`Images written to ${OUT}`);
