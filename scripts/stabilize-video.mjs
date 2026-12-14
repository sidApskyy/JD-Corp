import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const ffmpegPath = require("ffmpeg-static");

const input = process.argv[2];
const output = process.argv[3] || "src/assets/media/processed/walkthrough-stabilized.mp4";

if (!input) {
  console.error("Usage: npm run stabilize -- path/to/raw-video.mp4 [path/to/output.mp4]");
  process.exit(1);
}

if (!fs.existsSync(input)) {
  console.error(`Input file not found: ${input}`);
  process.exit(1);
}

fs.mkdirSync(path.dirname(output), { recursive: true });

const transformsName = `transforms-${Date.now()}.trf`;
const transformsFile = path.resolve(transformsName);

function run(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpegPath, args, { stdio: "inherit" });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited with code ${code}`));
    });
  });
}

async function stabilize() {
  console.log("Analyzing camera motion...");
  await run([
    "-y",
    "-i", input,
    "-vf", `vidstabdetect=shakiness=8:accuracy=15:result=${transformsName}`,
    "-f", "null",
    "-"
  ]);

  console.log("Rendering stabilized walkthrough...");
  await run([
    "-y",
    "-i", input,
    "-vf", `vidstabtransform=smoothing=30:zoom=5:input=${transformsName},scale=1920:-2:flags=lanczos,unsharp=5:5:0.35:5:5:0.0`,
    "-c:v", "libx264",
    "-preset", "slow",
    "-crf", "18",
    "-pix_fmt", "yuv420p",
    "-movflags", "+faststart",
    "-an",
    output
  ]);

  if (fs.existsSync(transformsFile)) fs.rmSync(transformsFile);
  console.log(`Stabilized video written to ${output}`);
}

stabilize().catch(async (error) => {
  console.error(`Advanced stabilization failed: ${error.message}`);
  console.error("Trying ffmpeg deshake fallback...");
  try {
    await run([
      "-y",
      "-i", input,
      "-vf", "deshake=x=0:y=0:w=-1:h=-1:rx=32:ry=32,scale=1920:-2:flags=lanczos",
      "-c:v", "libx264",
      "-preset", "slow",
      "-crf", "19",
      "-pix_fmt", "yuv420p",
      "-movflags", "+faststart",
      "-an",
      output
    ]);
    console.log(`Deshaken video written to ${output}`);
  } catch (fallbackError) {
    console.error(fallbackError.message);
    process.exit(1);
  }
});
