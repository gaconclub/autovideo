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

const GOC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let hong = 0;
const kiem = (ten, dieuKien, them = "") => {
  console.log(`${dieuKien ? "OK " : "HỎNG"} ${ten}${them ? " — " + them : ""}`);
  if (!dieuKien) hong++;
};

// Tự quét mọi kịch bản mẫu trong mau/ (thêm mẫu mới không cần sửa danh sách).
const cacMau = fs.readdirSync(path.join(GOC, "mau"))
  .filter((f) => f.endsWith(".txt"))
  .sort()
  .map((f) => "mau/" + f);
for (const tep of cacMau) {
  const { data, loi } = docKichBan(fs.readFileSync(path.join(GOC, tep), "utf-8"));
  kiem(`đọc ${tep}`, loi.length === 0, loi.join("; ") || `${data.canh.length} cảnh, ${data.tongThoiLuong}s`);
  const { duongDan } = await sinhCanh(data, "kiem-tra-" + data.phongCach);
  const html = fs.readFileSync(path.join(GOC, "engine", duongDan), "utf-8");
  const m = html.match(/<script type="module">([\s\S]*?)<\/script>/);
  kiem(`sinh cảnh ${data.phongCach}`, Boolean(m) && html.includes(data.canh[0].loiDan.slice(0, 20)));
  if (m) {
    const tmp = path.join(GOC, "engine/projects", `kiem-tra-${data.phongCach}.mjs`);
    fs.writeFileSync(tmp, m[1]);
    try {
      execFileSync("node", ["--check", tmp], { stdio: "pipe" });
      kiem(`cú pháp script nhúng ${data.phongCach}`, true);
    } catch (e) {
      kiem(`cú pháp script nhúng ${data.phongCach}`, false, String(e.stderr || e).slice(0, 200));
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

const { loi } = docKichBan("CẢNH 1\nHÌNH: sai");
kiem("báo lỗi kịch bản sai", loi.length >= 2, loi.join("; "));

console.log(hong ? `\n${hong} mục hỏng` : "\nTất cả đều ổn");
process.exit(hong ? 1 : 0);
