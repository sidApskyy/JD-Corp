import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const ffmpeg = require("ffmpeg-static");

const SRC = path.resolve("videos/web");
const OUT = path.resolve("public/media");
const WORK = path.resolve(".media-work");
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(WORK, { recursive: true });

const GRADE = [
  "eq=contrast=1.06:brightness=-0.012:saturation=1.07:gamma=0.97",
  "colorbalance=rs=0.025:gs=0.0:bs=-0.03:rm=0.015:bm=-0.02:rh=0.01:bh=-0.015",
  "vignette=angle=PI/5:mode=forward",
  "unsharp=5:5:0.35:5:5:0"
].join(",");

const LIFT = "eq=gamma=1.07:brightness=0.012:saturation=1.03";

const DN = "hqdn3d=1.5:1.5:4:4";
const clips = [
  { name: "scene-corridor", in: 0.3, len: 5.2 },
  { name: "about-wall", in: 0.5, len: 6.0 },
  { name: "hero-boardroom", in: 0.4, len: 7.5 },
  { name: "scene-shelves", in: 0.2, len: 5.0 },
  { name: "scene-desk", in: 0.3, len: 5.6, fx: DN },
  { name: "scene-lounge", in: 0.5, len: 5.4, fx: DN },
  { name: "contact-corridor", in: 0.6, len: 5.4, fx: DN },
  { name: "night-city", in: 4.0, len: 2.7, speed: 1.7, fx: `crop=iw:ih*0.7:0:ih*0.3,scale=1920:1080:flags=lanczos,${DN},eq=brightness=0.02:saturation=1.1` }
].map((c) => ({ ...c, out: c.len * (c.speed || 1) }));
const ambient = ["about-wall", "contact-corridor"];

function run(args, cwd = WORK) {
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", ...args], { cwd, stdio: "inherit" });
    child.on("error", reject);
    child.on("close", (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}: ${args.join(" ")}`))));
  });
}

async function stabilizeAndGrade(name) {
  const input = path.join(SRC, `${name}.mp4`);
  const trf = `${name}.trf`;
  const graded = path.join(WORK, `${name}.graded.mp4`);
  if (fs.existsSync(graded)) return graded;
  console.log(`[stabilize] ${name}`);
  await run(["-i", input, "-vf", `vidstabdetect=shakiness=6:accuracy=15:stepsize=6:result=${trf}`, "-f", "null", "-"]);
  await run([
    "-i", input,
    "-vf", `vidstabtransform=input=${trf}:smoothing=24:optzoom=1:zoomspeed=0.2:interpol=bicubic,fps=30,scale=1920:1080:flags=lanczos,setsar=1,${GRADE}`,
    "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-pix_fmt", "yuv420p", "-an", graded
  ]);
  return graded;
}

async function exportAmbient(name) {
  const graded = path.join(WORK, `${name}.graded.mp4`);
  console.log(`[ambient] ${name}`);
  await run([
    "-i", graded,
    "-vf", `scale=1600:900:flags=lanczos,${LIFT}`,
    "-c:v", "libx264", "-preset", "slow", "-crf", "25", "-profile:v", "high", "-g", "30",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", path.join(OUT, `${name}.mp4`)
  ]);
  await run(["-ss", "1", "-i", graded, "-frames:v", "1", "-vf", `scale=1600:900:flags=lanczos,${LIFT}`, "-q:v", "4", path.join(OUT, `${name}.jpg`)]);
}

async function buildWalkthrough() {
  console.log("[master] walkthrough");
  const fade = 0.9;
  const inputs = clips.flatMap((c) => ["-ss", String(c.in), "-t", String(c.len), "-i", path.join(WORK, `${c.name}.graded.mp4`)]);
  const parts = [];
  clips.forEach((c, i) => parts.push(`[${i}:v]settb=AVTB,setpts=${c.speed || 1}*(PTS-STARTPTS),fps=30,${c.fx ? c.fx + "," : ""}format=yuv420p[v${i}]`));
  let last = "v0";
  let offset = clips[0].out - fade;
  const chapters = [0];
  for (let i = 1; i < clips.length; i++) {
    const outLabel = i === clips.length - 1 ? "vx" : `x${i}`;
    const transition = i % 3 === 0 ? "fadeblack" : "fade";
    parts.push(`[${last}][v${i}]xfade=transition=${transition}:duration=${fade}:offset=${offset.toFixed(3)}[${outLabel}]`);
    chapters.push(Number((offset + fade / 2).toFixed(3)));
    last = outLabel;
    offset += clips[i].out - fade;
  }
  const total = offset + fade;
  parts.push(`[vx]${LIFT},fade=t=in:st=0:d=0.6,fade=t=out:st=${(total - 0.8).toFixed(3)}:d=0.8[final]`);
  const filter = parts.join(";");
  const master = path.join(WORK, "walkthrough.master.mp4");
  if (!fs.existsSync(master)) {
    await run([...inputs, "-filter_complex", filter, "-map", "[final]", "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-pix_fmt", "yuv420p", "-an", master]);
  } else {
    console.log("[master] cached");
  }

  const scrubArgs = (w, h, crf, file) => [
    "-i", master,
    "-vf", `scale=${w}:${h}:flags=lanczos`,
    "-c:v", "libx264", "-preset", "slow", "-crf", String(crf), "-tune", "film",
    "-g", "5", "-keyint_min", "5", "-bf", "0", "-sc_threshold", "0",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", path.join(OUT, file)
  ];
  await run(scrubArgs(1600, 900, 23, "walkthrough.mp4"));
  await run(scrubArgs(960, 540, 25, "walkthrough-mobile.mp4"));
  await run(["-ss", "0.8", "-i", master, "-frames:v", "1", "-vf", "scale=1600:900", "-q:v", "4", path.join(OUT, "walkthrough.jpg")]);

  fs.writeFileSync(path.join(OUT, "walkthrough.json"), JSON.stringify({ duration: Number(total.toFixed(3)), chapters, clips: clips.map((c) => c.name) }, null, 2));
  console.log(`[master] duration ${total.toFixed(2)}s, chapters ${chapters.join(", ")}`);
}

const names = [...new Set([...clips.map((c) => c.name), ...ambient])];
for (const name of names) await stabilizeAndGrade(name);
for (const name of ambient) await exportAmbient(name);
await buildWalkthrough();
console.log("Media build complete.");
