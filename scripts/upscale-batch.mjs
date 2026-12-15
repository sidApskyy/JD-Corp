// Batch-upscale low-resolution sources with Real-ESRGAN into images/upscaled/<key>.jpg|png
// Usage: node scripts/upscale-batch.mjs [key ...]   (no args = all sub-1800px sources)
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ffmpeg = require("ffmpeg-static");
const exe = path.resolve(".tools/realesrgan/realesrgan-ncnn-vulkan.exe");

// must mirror the map in build-images.mjs
import { fileURLToPath } from "node:url";
const bim = fs.readFileSync(path.resolve("scripts/build-images.mjs"), "utf8");
const mapBlock = bim.match(/const map = \{([\s\S]*?)\};/)[1];
const map = {};
for (const m of mapBlock.matchAll(/"([\w-]+)":\s*"([^"]+)"/g)) map[m[1]] = m[2];

const ILLUSTRATION = new Set(["sketch-journey", "sketch-construction", "sketch-blueprint", "sketch-port", "city-walnut", "golden-path", "bronze-wave", "skyline-gold"]);

const probe = (p) => {
  const r = spawnSync(ffmpeg, ["-i", p], { encoding: "utf8" });
  const m = (r.stderr || "").match(/(\d{2,5})x(\d{2,5})/);
  return m ? { w: +m[1], h: +m[2] } : null;
};

const only = process.argv.slice(2);
const jobs = [];
for (const [key, file] of Object.entries(map)) {
  if (only.length && !only.includes(key)) continue;
  const src = path.join("images", file);
  if (!fs.existsSync(src)) continue;
  const dim = probe(src);
  if (!dim || dim.w >= 1800) continue;
  jobs.push({ key, src, dim });
}

console.log(`upscaling ${jobs.length} images:`, jobs.map((j) => j.key).join(", "));
fs.mkdirSync("images/upscaled", { recursive: true });
for (const j of jobs) {
  const illus = ILLUSTRATION.has(j.key);
  const out = path.join("images/upscaled", `${j.key}.${illus ? "png" : "jpg"}`);
  if (fs.existsSync(out)) { console.log(`[skip] ${j.key}`); continue; }
  const args = ["-i", j.src, "-o", out, "-s", "2"];
  if (illus) args.push("-n", "realesrgan-x4plus-anime");
  const t0 = Date.now();
  const r = spawnSync(exe, args, { stdio: "pipe", encoding: "utf8" });
  const ok = fs.existsSync(out);
  console.log(`[${ok ? "done" : "FAIL"}] ${j.key} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
}
console.log("batch complete");
