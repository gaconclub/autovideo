// Kiểm UI chọn định dạng: bấm từng thẻ, tạo khung + mẫu, xuất kịch bản ra JSON.
import { chromium } from "playwright-core";
import { writeFileSync } from "node:fs";

const exe = process.env.HOME +
  "/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell";
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1280, height: 1600 } });
const loiTrang = [];
page.on("pageerror", (e) => loiTrang.push(String(e)));
page.on("dialog", (d) => d.accept());
await page.route("**/api/**", (r) =>
  r.fulfill({ status: 200, contentType: "application/json", body: "{}" }));
await page.goto("file://" + process.cwd() + "/web/src/page.html");
await page.waitForTimeout(600);
await page.click('[data-tab="xuong"]');
await page.waitForTimeout(300);

const ketQua = { loiTrang, dinhDang: {} };
const ids = await page.$$eval("[data-dd]", (els) => els.map((e) => e.dataset.dd));
ketQua.theDinhDang = ids;
for (const id of ids) {
  await page.click(`[data-dd="${id}"]`);
  await page.waitForTimeout(150);
  const truong = await page.$$eval("#dd-thiet-lap [data-dd-truong], #dd-thiet-lap [data-dd-multi]",
    (els) => [...new Set(els.map((e) => e.dataset.ddTruong || e.dataset.ddMulti))]);
  // Điền chủ đề mẫu rồi tạo khung
  const oChuDe = await page.$('[data-dd-truong="chuDeVideo"]');
  if (oChuDe) await oChuDe.fill("Chủ đề kiểm thử " + id + "?");
  await page.click("#nut-dd-tao");
  await page.waitForTimeout(200);
  const khung = await page.$eval("#kich-ban", (e) => e.value);
  const kiemTra = await page.$eval("#ket-qua-kiem-tra", (e) => e.textContent.trim());
  const soCanhSoan = await page.$$eval("#ds-canh-soan .canh-soan", (els) => els.length);
  await page.click("#nut-dd-mau");
  await page.waitForTimeout(200);
  const mau = await page.$eval("#kich-ban", (e) => e.value);
  const kiemTraMau = await page.$eval("#ket-qua-kiem-tra", (e) => e.textContent.trim());
  ketQua.dinhDang[id] = { truong, khung, kiemTra, soCanhSoan, mau, kiemTraMau };
}
await page.screenshot({ path: "/tmp/dd-xuong.png", fullPage: false });
writeFileSync("/tmp/dd-ket-qua.json", JSON.stringify(ketQua, null, 1));
console.log("thẻ:", ids.join(", "));
for (const [id, r] of Object.entries(ketQua.dinhDang))
  console.log(id, "| trường:", r.truong.join(","), "| cảnh soạn:", r.soCanhSoan,
    "| kiểm khung:", r.kiemTra.slice(0, 60), "| kiểm mẫu:", r.kiemTraMau.slice(0, 60));
console.log("lỗi trang:", loiTrang.length ? loiTrang : "không");
await browser.close();
