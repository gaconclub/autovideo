// Xưởng Giải Thích — máy chủ nhỏ trên Cloudflare Workers.
// Việc của nó: nhận kịch bản rồi gọi máy dựng GitHub Actions,
// liệt kê video đã làm từ GitHub Releases, và phục vụ thư viện phong cách.
// Nó không tự dựng phim.
//
// Cần đặt trong kho GitHub (Settings -> Secrets and variables -> Actions):
//   GH_PAT        chìa khóa GitHub (quyền Actions + Contents, chỉ kho này)
// Web đang phát triển (quyết định của Bom 30/12/2026): mở công khai,
// không mật khẩu, không chống lạm dụng. Hoàn thiện sẽ bật lại bằng cờ dưới:
//   BAT_MAT_KHAU = true  -> yêu cầu header x-mat-khau khớp secret APP_PASSWORD
//   CHONG_LAM_DUNG = true -> giới hạn 30.000 ký tự + tối đa 3 tác vụ đồng thời
// Biến REPO nằm trong web/wrangler.toml.
//
// Quy ước metadata video (dùng chung giữa trang web, workflow và release):
//   - Workflow dung-phim.yml nhận thêm hai input: chu_de và ai (có thể rỗng).
//   - Khi tạo GitHub Release cho video, phần mô tả (body) ghi ba dòng:
//       Chu-de: <slug chủ đề>
//       AI-phu-trach: <slug AI>
//       Phong-cach: <slug phong cách/mẫu>
//   - GET /api/video đọc ba dòng đó để phân loại video theo chủ đề và AI.
//     Thiếu dòng Chu-de (hoặc slug lạ) thì chuDe = "chua-phan-loai";
//     thiếu dòng AI-phu-trach (hoặc slug lạ) thì ai = null.
import PAGE from "./page.html";
// Danh mục 133 phong cách (engine/phong-cach.json). Wrangler/esbuild tự
// đóng gói JSON vào worker khi deploy, không cần khai báo rule riêng.
import CATALOG from "../../engine/phong-cach.json";

const WORKFLOW = "dung-phim.yml";
const BAT_MAT_KHAU = false;
const CHONG_LAM_DUNG = false;

// Danh sách cho phép — khớp với dữ liệu nhóm/chủ đề cố định ở page.html.
const CHU_DE_HOP_LE = new Set([
  "dia-ly-lich-su", // Địa lý & lịch sử Việt Nam (Cooper)
  "khoa-hoc-doi-song", // Khoa học đời sống (Milo)
  "cong-nghe-ai", // Công nghệ & AI (Wally)
  "kinh-te-tai-chinh", // Kinh tế & tài chính cá nhân (Oanh Đỗ)
  "so-lieu-gay-soc", // Số liệu gây sốc (Bom)
]);
const AI_HOP_LE = new Set(["cooper", "milo", "wally", "oanh", "bom"]);

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...extra },
  });
}

function gh(env, path, init = {}) {
  return fetch(`https://api.github.com/repos/${env.REPO}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${env.GH_PAT}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "xuong-giai-thich",
      ...(init.headers || {}),
    },
  });
}

// Đọc một dòng metadata kiểu "Chu-de: dia-ly-lich-su" trong mô tả release.
// Chấp nhận gạch đầu dòng markdown và khoảng trắng thừa; trả slug hoặc null.
function docDongMetadata(body, khoa) {
  if (!body) return null;
  const m = String(body).match(
    new RegExp(`^\\s*[-*]?\\s*${khoa}\\s*:\\s*([a-z0-9][a-z0-9-]*)\\s*$`, "im"),
  );
  return m ? m[1].toLowerCase() : null;
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(PAGE, {
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    if (url.pathname.startsWith("/api/")) {
      if (BAT_MAT_KHAU && req.headers.get("x-mat-khau") !== env.APP_PASSWORD) {
        return json({ loi: "Sai hoặc thiếu mật khẩu" }, 401);
      }

      // Thư viện phong cách: nguyên danh mục engine/phong-cach.json
      // { tongSo, nhom: [{slug, ten}], phongCach: [{so, slug, ten, ...}] }.
      if (url.pathname === "/api/phong-cach" && req.method === "GET") {
        return json(CATALOG, 200, { "Cache-Control": "private, max-age=300" });
      }

      if (url.pathname === "/api/dung" && req.method === "POST") {
        const body = await req.json().catch(() => ({}));
        const script = String(body.script || "").trim();
        if (!script) return json({ loi: "Chưa có kịch bản" }, 400);
        if (CHONG_LAM_DUNG && script.length > 30000) return json({ loi: "Kịch bản dài quá 30.000 ký tự" }, 400);

        // Chủ đề + AI phụ trách: để trống được, nhưng nếu gửi thì phải
        // nằm trong danh sách cho phép (tránh slug gõ sai làm video lạc nhóm).
        let chuDe = String(body.chuDe || "").trim().toLowerCase();
        if (chuDe === "chua-phan-loai") chuDe = "";
        if (chuDe && !CHU_DE_HOP_LE.has(chuDe)) {
          return json({ loi: `Chủ đề không hợp lệ: ${chuDe}` }, 400);
        }
        const ai = String(body.ai || "").trim().toLowerCase();
        if (ai && !AI_HOP_LE.has(ai)) {
          return json({ loi: `AI phụ trách không hợp lệ: ${ai}` }, 400);
        }
        const boGiong = String(body.boGiong || "vieneu").trim().toLowerCase();
        if (!["vieneu", "edge"].includes(boGiong)) {
          return json({ loi: `Bộ giọng không hợp lệ: ${boGiong}` }, 400);
        }

        // Chống lạm dụng (khi CHONG_LAM_DUNG): tối đa 3 phim dựng cùng lúc.
        const runsRes = CHONG_LAM_DUNG
          ? await gh(env, `/actions/workflows/${WORKFLOW}/runs?per_page=10`)
          : { ok: false };
        if (runsRes.ok) {
          const runsData = await runsRes.json();
          const dangChay = (runsData.workflow_runs || []).filter(
            (r) => r.status === "queued" || r.status === "in_progress").length;
          if (dangChay >= 3) {
            return json({ loi: `Máy dựng đang bận (${dangChay} phim đang chờ/chạy). Bạn chờ vài phút rồi bấm dựng lại nhé.` }, 429);
          }
        }
        const jobId =
          "phim-" + new Date().toISOString().replace(/[-:T]/g, "").slice(0, 14) +
          "-" + Math.random().toString(36).slice(2, 6);
        const res = await gh(env, `/actions/workflows/${WORKFLOW}/dispatches`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ref: "main",
            inputs: {
              job_id: jobId,
              script,
              phong_cach: String(body.phongCach || ""),
              kho: String(body.kho || ""),
              giong: String(body.giong || ""),
              // Workflow ghi hai giá trị này vào mô tả release
              // (Chu-de: ... / AI-phu-trach: ...) để /api/video phân loại.
              chu_de: chuDe,
              ai,
              bo_giong: boGiong,
            },
          }),
        });
        if (res.status !== 204) {
          const text = await res.text();
          return json({ loi: `GitHub từ chối dựng phim (${res.status}): ${text.slice(0, 200)}` }, 502);
        }
        return json({ ok: true, jobId });
      }

      if (url.pathname === "/api/video" && req.method === "GET") {
        const res = await gh(env, "/releases?per_page=30");
        if (!res.ok) return json({ loi: `Không đọc được danh sách video (${res.status})` }, 502);
        const releases = await res.json();
        const videos = releases.map((r) => {
          const chuDe = docDongMetadata(r.body, "Chu-de");
          const ai = docDongMetadata(r.body, "AI-phu-trach");
          const phongCach = docDongMetadata(r.body, "Phong-cach");
          return {
            ten: r.name || r.tag_name,
            ngay: r.published_at,
            tag: r.tag_name || null,
            // Thiếu metadata (video cũ) thì xếp vào "Chưa phân loại".
            chuDe: chuDe && CHU_DE_HOP_LE.has(chuDe) ? chuDe : "chua-phan-loai",
            boGiong: docDongMetadata(r.body, "Bo-giong") || null,
            ai: ai && AI_HOP_LE.has(ai) ? ai : null,
            phongCach: phongCach || null,
            tep: (r.assets || []).map((a) => ({
              ten: a.name,
              url: a.browser_download_url,
              kichThuoc: a.size,
            })),
          };
        });
        return json({ videos });
      }

      if (url.pathname === "/api/trang-thai" && req.method === "GET") {
        const res = await gh(env, `/actions/workflows/${WORKFLOW}/runs?per_page=5`);
        if (!res.ok) return json({ loi: `Không đọc được trạng thái (${res.status})` }, 502);
        const data = await res.json();
        const runs = (data.workflow_runs || []).map((r) => ({
          id: r.id,
          ten: r.name,
          trangThai: r.status,
          ketQua: r.conclusion,
          luc: r.created_at,
          url: r.html_url,
        }));
        return json({ runs });
      }
    }

    return new Response("Không tìm thấy trang", { status: 404 });
  },
};
