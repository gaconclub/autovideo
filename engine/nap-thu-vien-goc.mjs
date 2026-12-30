// Nạp nguyên trạng toàn bộ demo gốc explainer-video vào vendor:
// đọc engine/phong-cach.json, lấy các mục nguonDung="goc-nguyen-trang",
// tải song song 8 qua layTemplateGoc(slug) của engine/goc.mjs
// (vendor tại engine/goc-vendor/<slug>/ gồm index.html + style.json +
// manifest.json sha256, không sửa một byte mã vẽ), rồi ghi tổng kết
// engine/goc-vendor/danh-muc.json (slug/bytes/sha256/duration/bgm).
//
// Chạy: node engine/nap-thu-vien-goc.mjs
// Idempotent: slug đã có cache khớp sha256 thì dùng lại, không tải lại.
// Thoát mã 1 nếu có slug thất bại (danh-muc.json vẫn ghi đủ phần xong + lỗi).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { layTemplateGoc, THU_MUC_VENDOR } from "./goc.mjs";

const ENGINE = path.dirname(fileURLToPath(import.meta.url));
const SONG_SONG = 8;
const SO_LAN_THU = 3;

const danhMucPhongCach = JSON.parse(
  fs.readFileSync(path.join(ENGINE, "phong-cach.json"), "utf-8"),
);
const mucGoc = (danhMucPhongCach.phongCach ?? []).filter(
  (muc) => muc.nguonDung === "goc-nguyen-trang",
);
if (mucGoc.length === 0) {
  throw new Error('Không có mục nào nguonDung="goc-nguyen-trang" trong phong-cach.json');
}

const ketQua = new Array(mucGoc.length).fill(null); // {slug,bytes,sha256,duration,bgm,tuCache}
const loi = []; // {slug, loi}
let chiSoTiep = 0;
let daXong = 0;
let dungVi429 = false;

const cho = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function napMot(slug) {
  let loiCuoi;
  for (let lan = 1; lan <= SO_LAN_THU; lan++) {
    try {
      return await layTemplateGoc(slug);
    } catch (err) {
      loiCuoi = err;
      const thongDiep = String(err?.message ?? err);
      // 429: dừng cứng toàn bộ, không thử lại / không tải tiếp.
      if (/\(429\)/.test(thongDiep)) {
        dungVi429 = true;
        throw err;
      }
      // Lỗi không tự khỏi khi thử lại: 404, slug/style không khớp.
      if (/\(404\)/.test(thongDiep) || /không khớp slug|không hợp lệ/.test(thongDiep)) {
        throw err;
      }
      if (lan < SO_LAN_THU) await cho(1000 * 2 ** (lan - 1));
    }
  }
  throw loiCuoi;
}

async function nhanVien() {
  while (!dungVi429) {
    const i = chiSoTiep++;
    if (i >= mucGoc.length) return;
    const { slug } = mucGoc[i];
    try {
      const { html, style, sha256, tuCache } = await napMot(slug);
      ketQua[i] = {
        slug,
        bytes: html.length,
        sha256,
        duration: style.duration ?? null,
        bgm: style.bgm ?? null,
        tuCache: Boolean(tuCache),
      };
    } catch (err) {
      loi.push({ slug, loi: String(err?.message ?? err) });
      console.error(`THẤT BẠI ${slug}: ${err?.message ?? err}`);
    }
    daXong++;
    if (daXong % 10 === 0 || daXong === mucGoc.length) {
      console.log(`... ${daXong}/${mucGoc.length} (lỗi: ${loi.length})`);
    }
  }
}

const batDau = Date.now();
await Promise.all(
  Array.from({ length: Math.min(SONG_SONG, mucGoc.length) }, () => nhanVien()),
);

const danhMuc = ketQua.filter(Boolean);
const tongBytes = danhMuc.reduce((tong, muc) => tong + muc.bytes, 0);
// Tổng dung lượng thật trên đĩa của các thư mục vendor đã nạp
// (index.html + style.json + manifest.json), không tính danh-muc.json.
let tongBytesVendor = 0;
for (const muc of danhMuc) {
  for (const tep of ["index.html", "style.json", "manifest.json"]) {
    tongBytesVendor += fs.statSync(path.join(THU_MUC_VENDOR, muc.slug, tep)).size;
  }
}

const tongKet = {
  nguon: "gaconclub/explainer-video — demo gốc nguyên trạng (MIT, xem engine/LICENSE-EXPLAINER)",
  capNhat: new Date().toISOString(),
  tongSo: mucGoc.length,
  thanhCong: danhMuc.length,
  thatBai: loi.length,
  tuCache: danhMuc.filter((muc) => muc.tuCache).length,
  tongBytes,
  tongBytesVendor,
  danhMuc: danhMuc.map(({ slug, bytes, sha256, duration, bgm }) => ({
    slug,
    bytes,
    sha256,
    duration,
    bgm,
  })),
  loi,
};

fs.mkdirSync(THU_MUC_VENDOR, { recursive: true });
fs.writeFileSync(
  path.join(THU_MUC_VENDOR, "danh-muc.json"),
  JSON.stringify(tongKet, null, 2) + "\n",
);

console.log(
  `Xong trong ${((Date.now() - batDau) / 1000).toFixed(1)}s: ` +
    `${tongKet.thanhCong}/${tongKet.tongSo} thành công ` +
    `(${tongKet.tuCache} từ cache), ${tongKet.thatBai} thất bại.`,
);
console.log(
  `Tổng index.html: ${tongBytes} bytes (${(tongBytes / 1024 / 1024).toFixed(2)} MiB); ` +
    `tổng vendor trên đĩa: ${tongBytesVendor} bytes (${(tongBytesVendor / 1024 / 1024).toFixed(2)} MiB).`,
);
console.log(`Đã ghi ${path.join(THU_MUC_VENDOR, "danh-muc.json")}`);
if (loi.length > 0) {
  console.error(`Slug thất bại: ${loi.map((muc) => muc.slug).join(", ")}`);
  process.exitCode = 1;
}
