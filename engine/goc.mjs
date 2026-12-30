// Đường dựng TEMPLATE GỐC NGUYÊN TRẠNG (lệnh Bom 2026-12-30 09:13):
// phong cách gốc trong thư viện giữ nguyên, không thêm bớt chế biến.
// Kịch bản ghi `PHONG CÁCH: goc/<slug>` -> lấy đúng demo gốc
// styles/<slug>/demo/index.html của gaconclub/explainer-video (MIT,
// ghi nguồn trong engine/LICENSE-EXPLAINER), KHÔNG sửa một byte mã vẽ;
// kịch bản chỉ điền lời dẫn tiếng Việt + tên phim. Chữ vẽ trong cảnh
// là chữ gốc của demo — muốn đổi chữ/nội dung hình phải viết lại demo
// riêng (bản tự chế), không gọi là gốc.
//
// Demo gốc là phim mẫu hoàn chỉnh có nhịp cắt cố định (style.json
// duration), không phải khung điền tự do: lời dẫn phải vừa đúng
// thời lượng gốc, chuan-bi.mjs kiểm tra và báo số từ cần sửa.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ENGINE = path.dirname(fileURLToPath(import.meta.url));
const KHO_GOC = "https://raw.githubusercontent.com/gaconclub/explainer-video/main";
export const THU_MUC_VENDOR = path.join(ENGINE, "goc-vendor");

async function tai(url) {
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) throw new Error(`Tải template gốc thất bại (${res.status}): ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

// Lấy demo gốc nguyên trạng cho slug; cache tại engine/goc-vendor/<slug>/
// kèm manifest sha256 để chứng minh không sửa. Trả { html, style, sha256, nguon }.
export async function layTemplateGoc(slug) {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) throw new Error(`Slug gốc không hợp lệ: ${slug}`);
  const thuMuc = path.join(THU_MUC_VENDOR, slug);
  const tepHtml = path.join(thuMuc, "index.html");
  const tepStyle = path.join(thuMuc, "style.json");
  const tepManifest = path.join(thuMuc, "manifest.json");
  if (fs.existsSync(tepHtml) && fs.existsSync(tepStyle) && fs.existsSync(tepManifest)) {
    const html = fs.readFileSync(tepHtml);
    const manifest = JSON.parse(fs.readFileSync(tepManifest, "utf-8"));
    const sha = crypto.createHash("sha256").update(html).digest("hex");
    if (sha === manifest.sha256) {
      return { html, style: JSON.parse(fs.readFileSync(tepStyle, "utf-8")), sha256: sha, nguon: manifest.nguon, tuCache: true };
    }
    // Cache lệch checksum: bỏ, tải lại nguyên trạng.
  }
  const nguon = `${KHO_GOC}/styles/${slug}/demo/index.html`;
  const [html, styleBuf] = await Promise.all([
    tai(nguon),
    tai(`${KHO_GOC}/styles/${slug}/style.json`),
  ]);
  const style = JSON.parse(styleBuf.toString("utf-8"));
  if (style.id !== slug) throw new Error(`style.json id "${style.id}" không khớp slug "${slug}"`);
  const sha256 = crypto.createHash("sha256").update(html).digest("hex");
  fs.mkdirSync(thuMuc, { recursive: true });
  fs.writeFileSync(tepHtml, html);
  fs.writeFileSync(tepStyle, styleBuf);
  fs.writeFileSync(tepManifest, JSON.stringify({
    slug, nguon, sha256, bytes: html.length,
    giayPhep: "MIT — gaconclub/explainer-video (xem engine/LICENSE-EXPLAINER)",
    ghiChu: "Bản sao nguyên trạng demo gốc, không sửa mã vẽ. Kịch bản chỉ điền lời dẫn.",
  }, null, 2));
  return { html, style, sha256, nguon, tuCache: false };
}
