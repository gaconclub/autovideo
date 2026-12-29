// Sinh trang cảnh (index.html) từ dữ liệu kịch bản đã đọc, theo mẫu của phong cách.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ENGINE = path.dirname(fileURLToPath(import.meta.url));

export async function sinhCanh(data, id) {
  const mau = await import(path.join(ENGINE, "mau-canh", `${data.phongCach}.mjs`));
  const html = mau.taoTrang(data);
  const thuMuc = path.join(ENGINE, "projects", id);
  fs.mkdirSync(thuMuc, { recursive: true });
  fs.writeFileSync(path.join(thuMuc, "index.html"), html);
  fs.writeFileSync(path.join(thuMuc, "data.json"), JSON.stringify(data, null, 2));
  return { thuMuc, duongDan: `projects/${id}/index.html` };
}
