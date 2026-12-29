#!/usr/bin/env node
// Ghép các khúc hình (không tiếng) + gắn bản âm thanh một lần ở cuối + lấy ảnh bìa.
// Dùng: node engine/ghep.mjs --doan thu-muc-chua-doan --audio mix.wav --out phim.mp4 --poster bia.webp
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const args = process.argv.slice(2);
const getOpt = (f, d = null) => {
  const i = args.indexOf(f);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : d;
};

const doanDir = getOpt("--doan");
const audio = getOpt("--audio");
const out = getOpt("--out");
const poster = getOpt("--poster");
if (!doanDir || !out) {
  console.error("Cần --doan và --out");
  process.exit(1);
}

const files = fs.readdirSync(doanDir)
  .filter((f) => /^doan-\d+\.mp4$/.test(f))
  .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]))
  .map((f) => path.resolve(doanDir, f));
if (!files.length) {
  console.error(`Không thấy khúc nào (doan-<số>.mp4) trong ${doanDir}`);
  process.exit(1);
}

fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
const listPath = path.join(doanDir, "danh-sach-ghep.txt");
fs.writeFileSync(listPath, files.map((f) => `file '${f.replace(/'/g, "'\\''")}'`).join("\n"));

const hinhGhep = path.join(doanDir, "hinh-ghep.mp4");
execFileSync("ffmpeg", ["-y", "-f", "concat", "-safe", "0", "-i", listPath, "-c", "copy", hinhGhep],
  { stdio: "inherit" });

if (audio && fs.existsSync(audio)) {
  execFileSync("ffmpeg", ["-y", "-i", hinhGhep, "-i", audio,
    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", out], { stdio: "inherit" });
} else {
  fs.copyFileSync(hinhGhep, out);
}

if (poster) {
  execFileSync("ffmpeg", ["-y", "-ss", "1", "-i", out, "-frames:v", "1",
    "-vf", "scale=540:-2", poster], { stdio: "inherit" });
}
console.log(JSON.stringify({ ok: true, out, soDoan: files.length, poster: poster || null }));
