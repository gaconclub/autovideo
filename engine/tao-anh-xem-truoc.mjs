#!/usr/bin/env node
// Chụp ảnh xem trước phong cách từ kịch bản mẫu mau/phong-cach/<slug>.txt:
// sinh trang cảnh, render 1 giây ở giữa cảnh 2 (hoặc cảnh 1), trích khung
// giữa, thu về webp 360x640 tại web/anh-xem-truoc/<slug>.webp.
// Dùng: node engine/tao-anh-xem-truoc.mjs <slug...> | --ho <hoMau> | --tat-ca
// Cần CHROME_PATH trỏ chrome-headless-shell (máy này: explainer-video/.browsers).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { docKichBan } from "./kich-ban.mjs";
import { sinhCanh } from "./sinh-canh.mjs";
import { renderExplainer } from "./core/render/render-video.mjs";
import { PRESET_PHONG_CACH } from "./preset-phong-cach.mjs";

const ENGINE = path.dirname(fileURLToPath(import.meta.url));
const GOC = path.resolve(ENGINE, "..");
const args = process.argv.slice(2);
let slugs = args.filter((a) => !a.startsWith("--"));
if (args.includes("--tat-ca")) slugs = Object.keys(PRESET_PHONG_CACH);
const iHo = args.indexOf("--ho");
if (iHo >= 0) {
  const ho = args[iHo + 1];
  slugs = Object.entries(PRESET_PHONG_CACH)
    .filter(([, p]) => p.hoMau === ho).map(([s]) => s);
}
if (!slugs.length) { console.error("Cần slug, --ho <hoMau> hoặc --tat-ca"); process.exit(1); }

const raDir = path.join(GOC, "web", "anh-xem-truoc");
fs.mkdirSync(raDir, { recursive: true });
let xong = 0, loi = 0;
for (const slug of slugs) {
  try {
    const tepMau = path.join(GOC, "mau", "phong-cach", `${slug}.txt`);
    const { data, loi: loiDoc } = docKichBan(fs.readFileSync(tepMau, "utf-8"));
    if (loiDoc?.length) throw new Error(loiDoc.join("; "));
    const { duongDan } = await sinhCanh(data, `xem-truoc-${slug}`);
    const canh = data.canh[1] || data.canh[0];
    const batDau = (canh.batDau || 0) + Math.min(1.6, (canh.thoiLuong || 4) * 0.45);
    const mp4 = `/tmp/xem-truoc-${slug}.mp4`;
    await renderExplainer({
      target: `engine/${duongDan}`, aspect: "9:16", fps: 30,
      duration: 1, startTime: batDau, outMp4: mp4,
    });
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", mp4,
      "-vf", "select='eq(n\\,15)',scale=360:640", "-frames:v", "1",
      "-c:v", "libwebp", "-quality", "82",
      path.join(raDir, `${slug}.webp`)]);
    fs.rmSync(mp4, { force: true });
    xong++; console.log(`OK ${slug}`);
  } catch (e) {
    loi++; console.error(`LOI ${slug}: ${e.message}`);
  }
}
console.log(JSON.stringify({ xong, loi, tong: slugs.length }));
process.exit(loi ? 1 : 0);
