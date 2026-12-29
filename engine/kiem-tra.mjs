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
kiem("bảng màu preset hợp lệ",
  Object.values(PRESET_PHONG_CACH).every((p) =>
    Array.isArray(p.bangMau) && p.bangMau.length === 3 &&
    p.bangMau.every((m) => /^#[0-9A-Fa-f]{6}$/.test(m))));

const { loi } = docKichBan("CẢNH 1\nHÌNH: sai");
kiem("báo lỗi kịch bản sai", loi.length >= 2, loi.join("; "));

console.log(hong ? `\n${hong} mục hỏng` : "\nTất cả đều ổn");
process.exit(hong ? 1 : 0);
