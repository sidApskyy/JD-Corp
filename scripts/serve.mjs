import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist");
const PORT = Number(process.env.PORT) || 3000;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2"
};

const cacheFor = (rel) => {
  if (rel.startsWith("assets/")) return "public, max-age=31536000, immutable";
  if (rel.startsWith("media/")) return "public, max-age=604800";
  if (rel.endsWith(".html")) return "no-cache";
  return "public, max-age=3600";
};

const resolveFile = (urlPath) => {
  let p;
  try {
    p = decodeURIComponent(urlPath.split("?")[0]);
  } catch {
    return null;
  }
  const clean = path.normalize(p).replace(/^([/\\])+/, "");
  const abs = path.join(ROOT, clean);
  if (!abs.startsWith(ROOT)) return null;
  const candidates = [];
  if (p === "/" || p === "") candidates.push(path.join(ROOT, "index.html"));
  candidates.push(abs);
  if (!path.extname(abs)) candidates.push(abs + ".html", path.join(abs, "index.html"));
  for (const c of candidates) {
    try {
      const st = fs.statSync(c);
      if (st.isFile()) return { file: c, rel: path.relative(ROOT, c).replace(/\\/g, "/"), size: st.size };
    } catch {}
  }
  return null;
};

const server = http.createServer((req, res) => {
  const found = resolveFile(req.url || "/");
  const target = found || (() => {
    const f = path.join(ROOT, "404.html");
    try {
      return { file: f, rel: "404.html", size: fs.statSync(f).size, missing: true };
    } catch {
      return null;
    }
  })();
  if (!target) {
    res.writeHead(404).end("Not found");
    return;
  }

  const ext = path.extname(target.file).toLowerCase();
  const type = MIME[ext] || "application/octet-stream";
  const baseHeaders = {
    "Content-Type": type,
    "Cache-Control": cacheFor(target.rel),
    "X-Content-Type-Options": "nosniff",
    "Accept-Ranges": "bytes"
  };
  const head = req.method === "HEAD";

  const range = req.headers.range;
  const m = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (m && (m[1] !== "" || m[2] !== "")) {
    let start = m[1] === "" ? Math.max(0, target.size - Number(m[2])) : Number(m[1]);
    let end = m[2] === "" || m[1] === "" ? target.size - 1 : Math.min(target.size - 1, Number(m[2]));
    if (start >= target.size || start > end) {
      res.writeHead(416, { ...baseHeaders, "Content-Range": `bytes */${target.size}` }).end();
      return;
    }
    const len = end - start + 1;
    res.writeHead(206, { ...baseHeaders, "Content-Range": `bytes ${start}-${end}/${target.size}`, "Content-Length": len });
    if (head) return res.end();
    const stream = fs.createReadStream(target.file, { start, end });
    res.on("close", () => stream.destroy());
    stream.on("error", () => res.destroy());
    stream.pipe(res);
    return;
  }

  res.writeHead(target.missing ? 404 : 200, { ...baseHeaders, "Content-Length": target.size });
  if (head) return res.end();
  const stream = fs.createReadStream(target.file);
  res.on("close", () => stream.destroy());
  stream.on("error", () => res.destroy());
  stream.pipe(res);
});

server.listen(PORT, "0.0.0.0", () => console.log(`JD CORP — serving dist on port ${PORT}`));
