#!/usr/bin/env node
// Vẽ một khúc của phim (không tiếng). Mỗi máy dựng của GitHub Actions chạy một khúc.
// Dùng: node engine/render-doan.mjs --project projects/<id>/index.html --kho 9:16
//        --start-frame 0 --frames 450 --out doan-0.mp4
import { renderExplainer } from "./core/render/render-video.mjs";

const FPS = 30;
const args = process.argv.slice(2);
const getOpt = (f, d = null) => {
  const i = args.indexOf(f);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : d;
};

const project = getOpt("--project");
const kho = getOpt("--kho", "9:16");
const startFrame = Number(getOpt("--start-frame", "0"));
const frames = Number(getOpt("--frames", "0"));
const out = getOpt("--out");
if (!project || !out || !frames) {
  console.error("Cần --project, --frames, --out");
  process.exit(1);
}

const res = await renderExplainer({
  target: project,
  aspect: kho,
  fps: FPS,
  duration: frames / FPS,
  startTime: startFrame / FPS,
  outMp4: out,
});
console.log(JSON.stringify({ ok: true, out, startFrame, frames, duration: res?.duration ?? frames / FPS }));
