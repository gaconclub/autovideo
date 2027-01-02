#!/usr/bin/env node
// Kiểm tra nhanh: đọc 3 kịch bản mẫu, sinh cảnh cho cả 3 phong cách,
// kiểm tra cú pháp script nhúng trong trang cảnh và của worker.
// Dùng: npm run kiem-tra
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { docKichBan } from "./kich-ban.mjs";
import { sinhCanh } from "./sinh-canh.mjs";
import { PRESET_PHONG_CACH } from "./preset-phong-cach.mjs";

const GOC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let hong = 0;
const kiem = (ten, dieuKien, them = "") => {
  console.log(`${dieuKien ? "OK " : "HỎNG"} ${ten}${them ? " — " + them : ""}`);
  if (!dieuKien) hong++;
};

// Tự quét mọi kịch bản mẫu trong mau/ kể cả mau/phong-cach/ (thêm mẫu mới
// không cần sửa danh sách).
function quetMau(thuMuc, tienTo) {
  return fs.readdirSync(thuMuc, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? quetMau(path.join(thuMuc, e.name), tienTo + e.name + "/")
      : e.name.endsWith(".txt") ? [tienTo + e.name] : []);
}
const cacMau = quetMau(path.join(GOC, "mau"), "mau/").sort();
for (const tep of cacMau) {
  const { data, loi } = docKichBan(fs.readFileSync(path.join(GOC, tep), "utf-8"));
  kiem(`đọc ${tep}`, loi.length === 0, loi.join("; ") || `${data.canh.length} cảnh, ${data.tongThoiLuong}s`);
  if (data.dungGoc) {
    // Mẫu đường gốc: không sinh cảnh tự chế; demo gốc lấy nguyên trạng khi dựng.
    kiem(`mẫu gốc ${tep} nhận slug gốc`, /^[a-z0-9-]+$/.test(data.dungGoc), data.dungGoc);
    continue;
  }
  const idKiem = "kiem-tra-" + tep.replace(/^mau\//, "").replace(/\.txt$/, "").replace(/[^a-z0-9-]/gi, "-");
  const { duongDan } = await sinhCanh(data, idKiem);
  const html = fs.readFileSync(path.join(GOC, "engine", duongDan), "utf-8");
  const m = html.match(/<script type="module">([\s\S]*?)<\/script>/);
  kiem(`sinh cảnh ${tep} (${data.phongCachGoc || data.phongCach})`, Boolean(m) && html.includes(data.canh[0].loiDan.slice(0, 20)));
  if (m) {
    const tmp = path.join(GOC, "engine/projects", `${idKiem}.mjs`);
    fs.writeFileSync(tmp, m[1]);
    try {
      execFileSync("node", ["--check", tmp], { stdio: "pipe" });
      kiem(`cú pháp script nhúng ${tep}`, true);
    } catch (e) {
      kiem(`cú pháp script nhúng ${tep}`, false, String(e.stderr || e).slice(0, 200));
    }
    fs.rmSync(tmp, { force: true });
  }
}

for (const tep of ["web/src/worker.js", "engine/chuan-bi.mjs", "engine/render-doan.mjs", "engine/ghep.mjs"]) {
  try {
    execFileSync("node", ["--check", path.join(GOC, tep)], { stdio: "pipe" });
    kiem(`cú pháp ${tep}`, true);
  } catch (e) {
    kiem(`cú pháp ${tep}`, false, String(e.stderr || e).slice(0, 200));
  }
}

// Sổ preset khớp danh mục: da-co-mau đúng bằng các slug có preset + kịch bản mẫu.
const danhMuc = JSON.parse(fs.readFileSync(path.join(GOC, "engine/phong-cach.json"), "utf-8"));
const slugPreset = Object.keys(PRESET_PHONG_CACH).sort();
const slugSanSang = danhMuc.phongCach.filter((p) => p.trangThai === "da-co-mau").map((p) => p.slug).sort();
kiem("danh mục da-co-mau khớp sổ preset",
  JSON.stringify(slugPreset) === JSON.stringify(slugSanSang),
  `${slugSanSang.length}/${danhMuc.phongCach.length} phong cách đã có mẫu`);
kiem("mọi preset có kịch bản mẫu mau/phong-cach/",
  slugPreset.every((slug) => fs.existsSync(path.join(GOC, "mau/phong-cach", slug + ".txt"))));
// Nhãn nguồn dựng rõ ràng: gốc nguyên trạng khác bản tự chế.
{
  const dem = (v) => danhMuc.phongCach.filter((p) => p.nguonDung === v).length;
  kiem("danh mục ghi rõ nguồn dựng (133 gốc / 20 tự chế / 8 video tham khảo + Ông Tư + làng quê Bom)",
    dem("goc-nguyen-trang") === 133 && dem("goc-tham-chieu-stickman") === 20 &&
    dem("tu-che-tu-video-tham-khao") === 8 && dem("thu-vien-lang-que-cua-bom") === 1,
    `${dem("goc-nguyen-trang")}/${dem("goc-tham-chieu-stickman")}/${dem("tu-che-tu-video-tham-khao")}`);
  kiem("mọi mục gốc có cách dùng goc/<slug>",
    danhMuc.phongCach.filter((p) => p.nguonDung === "goc-nguyen-trang")
      .every((p) => p.cachDungGoc === `PHONG CÁCH: goc/${p.slug}`));
}
kiem("bảng màu preset hợp lệ",
  Object.values(PRESET_PHONG_CACH).every((p) =>
    Array.isArray(p.bangMau) && p.bangMau.length === 3 &&
    p.bangMau.every((m) => /^#[0-9A-Fa-f]{6}$/.test(m))));

// Chuẩn hình-trước: trộn phong cách theo cảnh + ẢNH/ẢNH-MÔ-TẢ/CHUYỂN ĐỘNG.
{
  const { data, loi } = docKichBan([
    "TÊN: Thử trộn", "PHONG CÁCH: hinh-anh", "",
    "CẢNH 1", "LỜI DẪN: Một.", "CHỮ: MỘT",
    "PHONG CÁCH CẢNH: infographic", "HÌNH: so-lon",
    "ẢNH: anh-video/bau-troi-xanh/01-bau-troi-xanh.jpg", "CHUYỂN ĐỘNG: zoom-in", "",
    "CẢNH 2", "LỜI DẪN: Hai.", "CHỮ: HAI",
    "ẢNH: bầu trời xanh dọc 9:16, không chữ, vùng dưới sạch", "",
    "CẢNH 3", "LỜI DẪN: Ba.", "CHỮ: BA",
    "ẢNH-MÔ-TẢ: hoàng hôn đỏ trên biển",
    "ẢNH: anh-video/bau-troi-xanh/03-hoang-hon.jpg",
  ].join("\n"));
  // Cảnh 2 chỉ có mô tả, chưa có ảnh thật: cổng 2027-01-02 chặn rõ
  // (web chưa tự sinh ảnh), đúng 1 lỗi đó, còn lại đọc đúng.
  kiem("đọc trộn phong cách + ảnh theo cảnh", loi.length === 1 &&
    loi[0].includes("ẢNH-MÔ-TẢ") &&
    data.canh[0].phongCachMau === "infographic" &&
    data.canh[0].anh.endsWith(".jpg") && data.canh[0].chuyenDongAnh === "zoom-in" &&
    data.canh[1].anh === "" && data.canh[1].anhMoTa.includes("bầu trời") &&
    data.canh[2].anh.endsWith("03-hoang-hon.jpg") && data.canh[2].anhMoTa.includes("hoàng hôn"),
    loi.join("; "));
  const https = docKichBan("TÊN: X\nCẢNH 1\nLỜI DẪN: Một.\nẢNH: https://example.com/anh.jpg");
  kiem("ẢNH nhận URL https", https.loi.length === 0 &&
    https.data.canh[0].anh === "https://example.com/anh.jpg");
  const { duongDan } = await sinhCanh(data, "kiem-tra-tron-anh");
  const html = fs.readFileSync(path.join(GOC, "engine", duongDan), "utf-8");
  kiem("sinh trang ghép nhúng ảnh + nhà máy mẫu",
    html.includes("data:image/jpeg") && html.includes("NHA_MAY_VE") &&
    html.includes("veCanhAnh"));
}

const { loi } = docKichBan("CẢNH 1\nHÌNH: sai");
kiem("báo lỗi kịch bản sai", loi.length >= 2, loi.join("; "));

console.log(hong ? `\n${hong} mục hỏng` : "\nTất cả đều ổn");
process.exit(hong ? 1 : 0);
