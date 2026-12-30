#!/usr/bin/env node
// Ảnh xem trước chụp từ TEMPLATE GỐC nguyên trạng (Bom 2026-12-30):
// mở demo gốc engine/goc-vendor/<slug>/, seek tới 45% thời lượng,
// chụp khung 1080x1920 -> web/anh-xem-truoc/<slug>.webp 360x640.
// Dùng: CHROME_PATH=... node engine/tao-anh-goc.mjs [--phan i/n] [slug...]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { launchHeadlessBrowser } from "./core/render/browser.mjs";
import { startStaticServer, REPO_ROOT } from "./core/render/server.mjs";

const ENGINE = path.dirname(fileURLToPath(import.meta.url));
const GOC = path.resolve(ENGINE, "..");
const args = process.argv.slice(2);
let slugs = args.filter((a) => !a.startsWith("--") && !/^\d+\/\d+$/.test(a));
if (!slugs.length) {
  const dm = JSON.parse(fs.readFileSync(path.join(ENGINE, "goc-vendor/danh-muc.json"), "utf-8"));
  slugs = dm.danhMuc.map((d) => d.slug);
}
const iPhan = args.indexOf("--phan");
if (iPhan >= 0) {
  const [i, n] = args[iPhan + 1].split("/").map(Number);
  slugs = slugs.filter((_, k) => k % n === i);
}
// glb-3d-showcase cần file .glb người dùng nạp, demo gốc không tự chạy.
slugs = slugs.filter((s) => s !== "glb-3d-showcase");
const raDir = process.env.ANH_GOC_RA ? path.resolve(process.env.ANH_GOC_RA) : path.join(GOC, "web", "anh-xem-truoc");
fs.mkdirSync(raDir, { recursive: true });
const srv = await startStaticServer({ rootDir: REPO_ROOT });
const browser = await launchHeadlessBrowser();
let xong = 0; const loi = [];
for (const slug of slugs) {
  const page = await browser.newPage({ viewport: { width: 540, height: 960 } });
  try {
    const style = JSON.parse(fs.readFileSync(path.join(ENGINE, "goc-vendor", slug, "style.json"), "utf-8"));
    const duAn = path.join(ENGINE, "projects", `xem-truoc-goc-${slug}`);
    fs.mkdirSync(duAn, { recursive: true });
    fs.copyFileSync(path.join(ENGINE, "goc-vendor", slug, "index.html"), path.join(duAn, "index.html"));
    await page.goto(`${srv.baseUrl}/projects/xem-truoc-goc-${slug}/index.html?aspect=9:16&capture=1`,
      { waitUntil: "networkidle", timeout: 30000 });
    await page.waitForFunction(() => window.READY === true && typeof window.seekTo === "function",
      null, { timeout: 60000 });
    const moc = Math.max(0.5, (style.duration || 20) * 0.45);
    await page.evaluate((t) => window.seekTo(t), moc);
    await page.waitForTimeout(350);
    const png = `/tmp/xem-truoc-goc-${slug}.png`;
    await page.screenshot({ path: png });
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", png,
      "-vf", "scale=360:640", "-frames:v", "1",
      "-c:v", "libwebp", "-quality", "82", path.join(raDir, `${slug}.webp`)]);
    fs.rmSync(png, { force: true });
    xong++; console.log(`OK ${slug}`);
  } catch (e) { loi.push(slug); console.error(`LOI ${slug}: ${e.message.split("\n")[0]}`); }
  await page.close().catch(() => {});
}
await browser.close().catch(() => {});
srv.server?.close?.();
console.log(JSON.stringify({ xong, loi, tong: slugs.length }));
process.exit(loi.length ? 1 : 0);
