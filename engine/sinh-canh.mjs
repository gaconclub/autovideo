// Sinh trang cảnh (index.html) từ dữ liệu kịch bản đã đọc, theo mẫu của phong cách.
// Chuẩn hình-trước (30/12/2026):
// - Cảnh có ẢNH: ảnh được tải (https) hoặc đọc từ kho (đường dẫn tương đối
//   gốc kho, vd anh-video/<slug>/01.jpg), nén JPEG rộng tối đa 1080 rồi
//   NHÚNG thẳng vào trang cảnh (data URI) — trang tự chứa, máy vẽ khúc
//   không cần tải lại, release không phụ thuộc link ngoài.
// - Trộn phong cách theo cảnh: PHONG CÁCH CẢNH khác phong cách phim, hoặc
//   bất kỳ cảnh nào có ẢNH, thì sinh trang ghép: mỗi cảnh vẽ bằng họ mẫu
//   của cảnh đó (preset riêng), cảnh có ảnh vẽ lớp phủ hình-ảnh.
// - Bốn họ mẫu cũ (ban-do-vox, chu-dong, bieu-do, nguoi-que) chỉ dùng làm
//   phong cách toàn phim; khi trộn theo cảnh chúng ánh xạ sang họ mẫu
//   chung gần nhất (xem ANH_XA_TRON) — ghi rõ trong tài liệu.
import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { taoTrangChung } from "./mau-canh/chung.mjs";

const ENGINE = path.dirname(fileURLToPath(import.meta.url));
const GOC_KHO = path.resolve(ENGINE, "..");

// Họ mẫu dùng khung chung (xuất MA_VE để ghép trộn cảnh).
const HO_CHUNG = new Set([
  "dong-thoi-gian", "so-sanh", "cau-do", "hoa-don", "trich-dan", "lai-kep",
  "infographic", "bang-xep-hang", "dua-cot", "ap-phich-du-lieu",
  "boc-tach-chi-phi", "thu-cong-vs-ai", "banh-da-noi-dung",
  "duong-ong-tu-dong", "lop-cong-cu", "dam-may-vs-tai-may", "so-do-dam-may",
  "mo-phong-thuat-toan", "huong-dan-dong-lenh", "ruot-duoi-hai",
  "giai-dau-hai", "ho-so-loai", "ban-do-bao-ton", "tai-lieu-thien-nhien",
  "vlog-dia-diem", "lia-chi-tiet", "dang-cu-3d", "shader-nen",
  "cat-lop-ky-thuat", "nhan-vat-bong", "tranh-ve", "hinh-anh", "ong-tu", "lang-que", "trang-quynh",
]);
// Họ cũ khi xuất hiện trong phim trộn cảnh -> họ chung gần nhất.
const ANH_XA_TRON = {
  "ban-do-vox": "ban-do-bao-ton",
  "chu-dong": "hinh-anh",
  "bieu-do": "ap-phich-du-lieu",
  "nguoi-que": "tranh-ve",
};
const mauTron = (ho) => (HO_CHUNG.has(ho) ? ho : ANH_XA_TRON[ho] || "hinh-anh");

async function taiAnh(nguon, soCanh) {
  if (/^https:\/\//i.test(nguon)) {
    const res = await fetch(nguon, { redirect: "follow" });
    if (!res.ok) throw new Error(`Cảnh ${soCanh}: tải ảnh ${nguon} thất bại (${res.status})`);
    return Buffer.from(await res.arrayBuffer());
  }
  // Đường dẫn trong kho: tương đối gốc kho (anh-video/...) hoặc engine/.
  for (const goc of [GOC_KHO, ENGINE]) {
    const tep = path.resolve(goc, nguon);
    if (tep.startsWith(goc) && fs.existsSync(tep)) return fs.readFileSync(tep);
  }
  throw new Error(`Cảnh ${soCanh}: không thấy tệp ảnh "${nguon}" trong kho (đường dẫn tính từ gốc kho, vd anh-video/<slug>/01.jpg)`);
}

// Nén ảnh JPEG rộng <=1080 bằng ffmpeg (có sẵn ở máy dựng); thiếu ffmpeg
// thì nhúng nguyên bản. Trả data URI.
function nenAnh(buffer) {
  try {
    const ra = execFileSync("ffmpeg", [
      "-v", "error", "-i", "pipe:0",
      "-vf", "scale='min(1080,iw)':-2", "-frames:v", "1",
      "-q:v", "4", "-f", "image2pipe", "-c:v", "mjpeg", "pipe:1",
    ], { input: buffer, maxBuffer: 64 * 1024 * 1024 });
    if (ra.length) return "data:image/jpeg;base64," + ra.toString("base64");
  } catch { /* rơi xuống nhúng nguyên bản */ }
  const loai = buffer[0] === 0x89 ? "png" : buffer.slice(0, 4).toString() === "RIFF" ? "webp" : "jpeg";
  return `data:image/${loai};base64,` + buffer.toString("base64");
}

// dHash 8x8 (trùng gần): thu ảnh về 9x8 xám, so bit kề ngang.
function dHash(buffer) {
  try {
    const ra = execFileSync("ffmpeg", ["-v", "error", "-i", "pipe:0",
      "-vf", "scale=9:8,format=gray", "-frames:v", "1",
      "-f", "rawvideo", "pipe:1"], { input: buffer, maxBuffer: 1024 * 1024 });
    if (ra.length < 72) return null;
    let bit = 0n;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++)
      bit = (bit << 1n) | (ra[y * 9 + x] > ra[y * 9 + x + 1] ? 1n : 0n);
    return bit;
  } catch { return null; }
}
const khoangCachBit = (a, b) => { let x = a ^ b, d = 0; while (x) { d += Number(x & 1n); x >>= 1n; } return d; };

export async function kiemAnhTruoc(data) {
  const cache = new Map(), daDung = [];
  for (let i = 0; i < data.canh.length; i++) {
    const canh = data.canh[i];
    if (!canh.anh) continue;
    if (!cache.has(canh.anh)) cache.set(canh.anh, await taiAnh(canh.anh, i + 1));
    const buffer = cache.get(canh.anh);
    const hash = crypto.createHash("sha256").update(buffer).digest("hex");
    const dh = dHash(buffer);
    for (const truoc of daDung) {
      if (truoc.hash === hash) throw new Error(`Ảnh lặp: cảnh ${truoc.canh} và cảnh ${i + 1} dùng cùng một ảnh (${canh.anh}). Mỗi nhịp phải có hình riêng.`);
      if (dh != null && truoc.dhash != null && khoangCachBit(dh, truoc.dhash) <= 6)
        throw new Error(`Ảnh trùng gần: cảnh ${truoc.canh} (${truoc.nguon}) và cảnh ${i + 1} (${canh.anh}) gần như một ảnh. Mỗi nhịp phải có hình riêng.`);
    }
    daDung.push({ canh: i + 1, nguon: canh.anh, hash, dhash: dh });
  }
  console.error(`Kiểm ảnh trước giọng: ${daDung.length} ảnh, trùng/trùng gần = 0`);
}

export async function sinhCanh(data, id) {
  // CỔNG CHẤT LƯỢNG (Bom 2026-12-30, video 0 điểm vì ảnh lặp + bản đồ AI):
  // - Mỗi nhịp một ảnh riêng: trùng đường dẫn, trùng hash hoặc trùng gần
  //   (dHash <= 6) đều dừng dựng, báo rõ cảnh nào.
  // - Cảnh bản đồ chỉ dữ liệu thật (BẢN-ĐỒ-THẬT), cấm ảnh AI địa hình/ranh giới.
  const cache = new Map();
  const daDung = []; // {canh, nguon, hash, dhash}
  for (let i = 0; i < data.canh.length; i++) {
    const canh = data.canh[i];
    if (canh.hinh === "ban-do-that" && !canh.banDoThat)
      throw new Error(`Cảnh ${i + 1}: bản đồ phải có BẢN-ĐỒ-THẬT (nguồn dữ liệu thật), cấm ảnh AI mô tả bản đồ`);
    if (!canh.anh) continue;
    if (!cache.has(canh.anh)) cache.set(canh.anh, await taiAnh(canh.anh, i + 1));
    const buffer = cache.get(canh.anh);
    const hash = crypto.createHash("sha256").update(buffer).digest("hex");
    const dh = dHash(buffer);
    for (const truoc of daDung) {
      if (truoc.hash === hash)
        throw new Error(`Ảnh lặp: cảnh ${truoc.canh} và cảnh ${i + 1} dùng cùng một ảnh (${canh.anh}). Mỗi nhịp phải có hình riêng.`);
      if (dh != null && truoc.dhash != null && khoangCachBit(dh, truoc.dhash) <= 6)
        throw new Error(`Ảnh trùng gần: cảnh ${truoc.canh} (${truoc.nguon}) và cảnh ${i + 1} (${canh.anh}) gần như một ảnh. Mỗi nhịp phải có hình riêng.`);
    }
    daDung.push({ canh: i + 1, nguon: canh.anh, hash, dhash: dh });
    canh.anhData = nenAnh(buffer);
  }
  for (let i = 0; i < data.canh.length; i++) {
    const canh = data.canh[i];
    if (!canh.anhPopup) continue;
    if (!canh.nguonPopup) throw new Error(`Cảnh ${i + 1}: ảnh popup thật cần NGUỒN-POPUP (credit/nguồn)`);
    canh.popupData = nenAnh(await taiAnh(canh.anhPopup, i + 1));
  }
  console.error(`Cổng ảnh: ${daDung.length} ảnh, trùng/trùng gần = 0`);

  const coGocCanh = data.canh.some((c) => c.dungGocCanh);
  if (coGocCanh) {
    const html = await taoTrangTronGoc(data, id);
    const thuMuc = path.join(ENGINE, "projects", id);
    fs.mkdirSync(thuMuc, { recursive: true });
    fs.writeFileSync(path.join(thuMuc, "index.html"), html);
    const duLieuNhe = JSON.parse(JSON.stringify(data, (k, v) => (k === "anhData" || k === "popupData" ? undefined : v)));
    fs.writeFileSync(path.join(thuMuc, "data.json"), JSON.stringify(duLieuNhe, null, 2));
    return { thuMuc, duongDan: `projects/${id}/index.html`, tronGoc: true };
  }
  const html = await taoHtmlThuong(data);
  const thuMuc = path.join(ENGINE, "projects", id);
  fs.mkdirSync(thuMuc, { recursive: true });
  fs.writeFileSync(path.join(thuMuc, "index.html"), html);
  const duLieuNhe = JSON.parse(JSON.stringify(data, (k, v) => (k === "anhData" || k === "popupData" ? undefined : v)));
  fs.writeFileSync(path.join(thuMuc, "data.json"), JSON.stringify(duLieuNhe, null, 2));
  return { thuMuc, duongDan: `projects/${id}/index.html` };
}

// Trang điều phối trộn demo GỐC nguyên trạng theo cảnh với cảnh họ mẫu/ảnh.
// Mỗi slug gốc là một iframe trỏ thẳng engine/goc-vendor/<slug>/index.html
// (không sửa một byte demo); cảnh thường nằm trong canh-thuong.html cạnh
// index.html. seekTo(t) của trang cha chọn cảnh theo mốc giọng thật
// (batDau/thoiLuong do chuan-bi.mjs đo), hiện đúng iframe và tua demo gốc
// theo tỉ lệ thời lượng cảnh (toàn bộ nhịp demo gốc gói trong cảnh =
// giọng + 0,3s). READY chỉ bật khi mọi iframe đã READY + có seekTo.
async function taoTrangTronGoc(data, id) {
  const thuMuc = path.join(ENGINE, "projects", id);
  fs.mkdirSync(thuMuc, { recursive: true });
  const coThuong = data.canh.some((c) => !c.dungGocCanh);
  if (coThuong) {
    // Bản sao cho trang thường: cảnh gốc giữ chỗ bằng họ mẫu phim (bị ẩn
    // dưới iframe gốc), mốc thời gian giữ nguyên toàn phim.
    const banSao = JSON.parse(JSON.stringify(data));
    banSao.canh.forEach((c, i) => {
      if (c.dungGocCanh) { c.phongCachMau = data.phongCach; c.preset = null; }
      if (data.canh[i].anhData) c.anhData = data.canh[i].anhData;
      if (data.canh[i].popupData) c.popupData = data.canh[i].popupData;
    });
    const htmlThuong = await taoHtmlThuong(banSao);
    fs.writeFileSync(path.join(thuMuc, "canh-thuong.html"), htmlThuong);
  }
  const slugGoc = [...new Set(data.canh.filter((c) => c.dungGocCanh).map((c) => c.dungGocCanh))];
  for (const slug of slugGoc) {
    const tep = path.join(ENGINE, "goc-vendor", slug, "index.html");
    if (!fs.existsSync(tep))
      throw new Error(`Demo gốc "${slug}" chưa có trong engine/goc-vendor (chạy nap-thu-vien-goc.mjs hoặc kiểm tra slug)`);
    let thoiLuongGoc = data.canh.find((c) => c.dungGocCanh === slug)?.thoiLuongGoc;
    if (!thoiLuongGoc) {
      try {
        thoiLuongGoc = JSON.parse(
          fs.readFileSync(path.join(ENGINE, "goc-vendor", slug, "style.json"), "utf-8")).duration;
      } catch { /* chuan-bi.mjs đã điền; thiếu thì tỉ lệ 1:1 */ }
    }
    for (const c of data.canh) if (c.dungGocCanh === slug && thoiLuongGoc) c.thoiLuongGoc = thoiLuongGoc;
  }
  const lich = data.canh.map((c) => ({
    batDau: c.batDau || 0,
    thoiLuong: c.thoiLuong || 0,
    goc: c.dungGocCanh || "",
    thoiLuongGoc: c.thoiLuongGoc || c.thoiLuong || 0,
  }));
  const tong = data.tongThoiLuong || lich.reduce((s, c) => Math.max(s, c.batDau + c.thoiLuong), 0);
  return `<!doctype html>
<html lang="vi"><head><meta charset="utf-8">
<title>${String(data.ten || "Video giải thích").replace(/[<>&"]/g, "")}</title>
<style>html,body{margin:0;padding:0;background:#000;overflow:hidden}
iframe{position:fixed;inset:0;width:100vw;height:100vh;border:0;display:none;background:#000}
iframe.hien{display:block}</style></head><body>
<script>
const LICH = ${JSON.stringify(lich)};
const SLUG = ${JSON.stringify(slugGoc)};
const CO_THUONG = ${coThuong ? "true" : "false"};
const TONG = ${JSON.stringify(tong)};
const params = new URLSearchParams(location.search);
const aspect = params.get("aspect") || ${JSON.stringify(data.kho || "9:16")};
const khung = {};
function taoKhung(khoa, src) {
  const f = document.createElement("iframe");
  f.src = src + "?aspect=" + encodeURIComponent(aspect) + "&capture=1";
  document.body.appendChild(f);
  khung[khoa] = f;
  return f;
}
for (const slug of SLUG) taoKhung("goc:" + slug, "/goc-vendor/" + slug + "/index.html");
if (CO_THUONG) taoKhung("thuong", "canh-thuong.html");
window.DUR = TONG;
window.EXPLAINER_META = { id: ${JSON.stringify(id)}, title: ${JSON.stringify(data.ten || "")}, duration: TONG };
let choSeek = null;
function sanSang() {
  return Object.values(khung).every((f) => {
    try { return f.contentWindow && f.contentWindow.READY === true && typeof f.contentWindow.seekTo === "function"; }
    catch { return false; }
  });
}
window.seekTo = function (t) {
  t = Math.max(0, Math.min(TONG, Number(t) || 0));
  if (!sanSang()) { choSeek = t; return; }
  let idx = 0;
  for (let i = 0; i < LICH.length; i++) if (t >= LICH[i].batDau) idx = i;
  const canh = LICH[idx];
  const khoa = canh.goc ? "goc:" + canh.goc : "thuong";
  for (const [k, f] of Object.entries(khung)) f.classList.toggle("hien", k === khoa);
  const w = khung[khoa].contentWindow;
  if (canh.goc) {
    const tiLe = canh.thoiLuong > 0 ? (t - canh.batDau) / canh.thoiLuong : 0;
    w.seekTo(Math.max(0, Math.min(canh.thoiLuongGoc - 0.001, tiLe * canh.thoiLuongGoc)));
  } else {
    w.seekTo(t);
  }
};
window.render = window.seekTo;
const hen = setInterval(() => {
  if (sanSang()) {
    clearInterval(hen);
    window.seekTo(choSeek == null ? 0 : choSeek);
    window.READY = true;
  }
}, 50);
</script></body></html>`;
}

// Trang thường: một họ mẫu cả phim hoặc ghép họ mẫu/ảnh theo cảnh.
async function taoHtmlThuong(data) {
  const coAnh = data.canh.some((c) => c.anhData);
  const tronCanh = data.canh.some(
    (c) => c.phongCachMau && c.phongCachMau !== data.phongCach);
  let html;
  if (!coAnh && !tronCanh) {
    // Đường cũ nguyên vẹn: một họ mẫu cho cả phim.
    const mau = await import(path.join(ENGINE, "mau-canh", `${data.phongCach}.mjs`));
    html = mau.taoTrang(data);
  } else {
    // Trang ghép: họ mẫu của phim + họ mẫu riêng từng cảnh.
    const canMau = new Set([mauTron(data.phongCach), "hinh-anh"]);
    for (const c of data.canh) if (c.phongCachMau) canMau.add(mauTron(c.phongCachMau));
    const maVeTheoMau = {};
    for (const ho of canMau) {
      const mau = await import(path.join(ENGINE, "mau-canh", `${ho}.mjs`));
      if (!mau.MA_VE) throw new Error(`Họ mẫu ${ho} chưa xuất MA_VE để trộn cảnh`);
      maVeTheoMau[ho] = mau.MA_VE;
    }
    // Chuẩn hóa tên họ mẫu từng cảnh theo ánh xạ trộn (giữ preset riêng).
    for (const c of data.canh) {
      c.phongCachMau = mauTron(c.phongCachMau || data.phongCach);
    }
    html = taoTrangChung(data, {
      slug: mauTron(data.phongCach),
      tenMacDinh: data.ten || "Video giải thích",
      nen: "#101828",
      maVe: maVeTheoMau[mauTron(data.phongCach)],
      maVeTheoMau,
    });
  }
  return html;
}
