// Xưởng Dựng Phim AUTO — máy chủ nhỏ trên Cloudflare Workers.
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
// Danh mục 160 phong cách (engine/phong-cach.json). Wrangler/esbuild tự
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
// Metadata dự phòng cho video cũ chưa có metadata.json chuẩn: suy ra từ
// tên/chủ đề thật của video, đánh dấu canRaSoat để không giả vờ đã duyệt.
// Không bịa nguồn hay timestamp.
function metadataDuPhong(ten, chuDe) {
  const sach = String(ten || "Video").trim();
  const ngan = sach.length > 90 ? sach.slice(0, 87).trim() + "…" : sach;
  const moTa = `${sach}.\n\nHình ảnh minh họa có hỗ trợ AI; giọng đọc tự động. Metadata dự phòng từ tên/chủ đề video cũ — cần rà soát nguồn, credit và nội dung trước khi đăng.`;
  const tagChuDe = { "dia-ly-lich-su":"#LichSu #DiaLy #VietNam", "khoa-hoc-doi-song":"#KhoaHoc #KhamPha #DoiSong", "cong-nghe-ai":"#CongNghe #AI #KhamPha", "kinh-te-tai-chinh":"#KinhTe #TaiChinh #DoiSong", "so-lieu-gay-soc":"#KhamPha #BiAn #KienThuc" }[chuDe] || "#KhamPha #KienThuc #VideoHay";
  return { canRaSoat: true, nguon: "",
    facebook: { tieuDe: ngan, moTa, tag: tagChuDe },
    youtube: { tieuDe: ngan, moTa, tag: tagChuDe.replace(/#/g, "").split(/\s+/).join(", ") },
    tiktok: { tieuDe: sach.length > 120 ? sach.slice(0,117).trim()+"…" : sach, moTa, tag: tagChuDe } };
}
function docDongMetadata(body, khoa) {
  if (!body) return null;
  const m = String(body).match(
    new RegExp(`^\\s*[-*]?\\s*${khoa}\\s*:\\s*([a-z0-9][a-z0-9-]*)\\s*$`, "im"),
  );
  return m ? m[1].toLowerCase() : null;
}



// Cổng poster + metadata phía máy chủ: không bỏ qua được bằng cách gọi
// thẳng /api/dung. Khớp form web, validator trang và engine/kich-ban.mjs.
function boDauW(x) {
  return String(x || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();
}
function kiemPosterMetadata(script) {
  const dau = {}; const noiDungDong = []; let trongCanh = false, anhCanh1 = "", soCanh = 0;
  for (const raw of String(script).split(/\r?\n/)) {
    const line = raw.trim();
    if (/^canh\s*\d*\s*:?$/.test(boDauW(line))) { trongCanh = true; soCanh++; continue; }
    const m = line.match(/^([^:]{1,30}):\s*(.*)$/);
    if (!m) continue;
    const khoa = boDauW(m[1]), v = m[2].trim().replace(/\\n/g, "\n");
    if (!trongCanh && v) dau[khoa] = v;
    if (trongCanh && v && !["anh","hinh","phong cach canh","the","cot","so","don vi","nhan","vung","chuyen dong","boi canh","trang phuc"].includes(khoa)) noiDungDong.push(v);
    if (trongCanh && soCanh === 1 && khoa === "anh" && !anhCanh1) anhCanh1 = v;
  }
  const lay = (...ks) => { for (const k of ks) if (dau[k]) return dau[k]; return ""; };
  const loi = [];
  const dungTu = new Set(["va","la","cua","cho","trong","mot","nhung","khi","voi","khong","duoc","nay","do","sao","vi","the","nao","ai","gi","video","clip","kham","pha","kien","thuc","hay","moi","ngay"]);
  const tuKhoa = (x) => new Set(boDauW(String(x || "").replace(/([a-z0-9])([A-Z])/g, "$1 $2")).split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !dungTu.has(w)));
  const noiDung = tuKhoa([dau.ten || "", lay("tieu de poster"), lay("dong phu poster", "dong phu"), ...noiDungDong].join(" "));
  const trung = (x) => [...tuKhoa(x)].filter((w) => noiDung.has(w)).length;
  const poAnh = lay("poster", "anh poster"), poTd = lay("tieu de poster"), poDp = lay("dong phu poster", "dong phu");
  if (!poAnh) loi.push("Thiếu POSTER bìa riêng");
  if (!poTd) loi.push("Thiếu TIÊU ĐỀ POSTER");
  if (!poDp) loi.push("Thiếu DÒNG PHỤ POSTER");
  if (poTd && (poTd.length > 72 || poTd.split(/\s+/).length > 12)) loi.push("TIÊU ĐỀ POSTER quá dài (tối đa 72 ký tự/12 từ)");
  if (poDp && (poDp.length > 90 || poDp.split(/\s+/).length > 16)) loi.push("DÒNG PHỤ POSTER quá dài (tối đa 90 ký tự/16 từ)");
  if (poAnh && /^[a-z0-9_-]+\.(jpe?g|png|webp)$/i.test(poAnh)) loi.push("POSTER chỉ là tên tệp trần, cần đường dẫn anh-video/... hoặc thu-vien/tai-nguyen/...");
  if (poAnh && anhCanh1 && poAnh === anhCanh1) loi.push("POSTER lặp nguyên ảnh cảnh 1");
  if (poTd && dau.ten && trung(poTd + " " + poDp) < 2) loi.push("TIÊU ĐỀ/DÒNG PHỤ POSTER chưa khớp nội dung video");
  if (!lay("nguon")) loi.push("Thiếu NGUỒN/credit thật");
  const gh = { fb:["FB",90,2200], yt:["YT",90,5000], tiktok:["TIKTOK",120,2200] };
  const meta = {};
  for (const [ma, [nhan, limTd, limMt]] of Object.entries(gh)) {
    const ks = ma === "yt" ? ["yt", "youtube"] : ma === "fb" ? ["fb", "facebook"] : [ma];
    const m = meta[ma] = {
      tieuDe: lay(...ks.map((k) => k + " tieu de")),
      moTa: lay(...ks.map((k) => k + " mo ta")),
      tag: lay(...ks.map((k) => k + " tag")),
    };
    if (!m.tieuDe) loi.push(`Thiếu ${nhan} TIÊU ĐỀ`);
    if (!m.moTa) loi.push(`Thiếu ${nhan} MÔ TẢ`);
    if (!m.tag) loi.push(`Thiếu ${nhan} TAG`);
    if (m.tieuDe && m.tieuDe.length > limTd) loi.push(`${nhan} TIÊU ĐỀ quá dài (${m.tieuDe.length}/${limTd})`);
    if (m.moTa && m.moTa.length > limMt) loi.push(`${nhan} MÔ TẢ quá dài (${m.moTa.length}/${limMt})`);
    if (m.moTa && m.moTa.length < 120) loi.push(`${nhan} MÔ TẢ dưới 120 ký tự/chung chung`);
    if (m.tieuDe && trung(m.tieuDe) < 2) loi.push(`${nhan} TIÊU ĐỀ chung chung/lệch nội dung`);
    if (m.moTa && trung(m.moTa) < 6) loi.push(`${nhan} MÔ TẢ chung chung, chưa nêu đủ chi tiết riêng của video`);
    if (m.tag && trung(m.tag) < 2) loi.push(`${nhan} TAG chung chung`);
    if (/(video hay|nội dung hấp dẫn|kiến thức bổ ích|đừng bỏ lỡ|theo dõi kênh|like và đăng ký)/i.test([m.tieuDe, m.moTa, m.tag].join(" ")))
      loi.push(`${nhan} metadata chứa câu mẫu chung chung`);
    if (m.moTa && /\b\d{1,2}:\d{2}(:\d{2})?\b/.test(m.moTa)) loi.push(`${nhan} MÔ TẢ có mốc giờ bịa`);
    if (m.tag && /#?(reup|reupload|copy)\b/i.test(m.tag)) loi.push(`${nhan} TAG cấm reup/reupload/copy`);
    if (ma === "yt") {
      const tags = m.tag.split(",").map((x) => x.trim()).filter(Boolean);
      if (m.tag && (tags.length < 3 || tags.length > 15 || m.tag.length > 500)) loi.push("YT TAG cần 3-15 tag cách nhau dấu phẩy, tổng tối đa 500 ký tự");
    } else {
      const tags = m.tag.split(/\s+/).filter((x) => x.startsWith("#"));
      if (m.tag && (tags.length < 3 || tags.length > 10)) loi.push(`${nhan} TAG cần 3-10 hashtag`);
    }
  }
  const moTas = Object.values(meta).map((m) => boDauW(m.moTa).replace(/\s+/g, " ")).filter(Boolean);
  if (moTas.length === 3 && new Set(moTas).size < 3) loi.push("MÔ TẢ FB/YT/TikTok copy giống nhau");
  const tds = Object.values(meta).map((m) => boDauW(m.tieuDe)).filter(Boolean);
  if (tds.length === 3 && new Set(tds).size < 2) loi.push("TIÊU ĐỀ FB/YT/TikTok giống hệt cả ba");
  return loi;
}

// ---- YouTube (Data API v3 + Analytics API) ----
// Secrets phía worker: YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN.
// Chưa đặt secret thì /api/yt/trang-thai báo daCauHinh=false, trang hiện
// hướng dẫn lấy khóa; không giả vờ đã kết nối.
const YT_SCOPES = [
  "https://www.googleapis.com/auth/youtube.upload",
  "https://www.googleapis.com/auth/youtube.readonly",
  "https://www.googleapis.com/auth/yt-analytics.readonly",
].join(" ");
async function ytToken(env) {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: env.YT_CLIENT_ID, client_secret: env.YT_CLIENT_SECRET,
      refresh_token: env.YT_REFRESH_TOKEN, grant_type: "refresh_token",
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) throw new Error(`Không lấy được quyền truy cập YouTube (${res.status}): ${data.error_description || data.error || ""}`);
  return data.access_token;
}
async function ytApi(env, path, init = {}) {
  const token = await ytToken(env);
  const res = await fetch(`https://www.googleapis.com/youtube/v3${path}`, {
    ...init, headers: { Authorization: `Bearer ${token}`, ...(init.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`YouTube API lỗi ${res.status}: ${(data.error && data.error.message) || ""}`);
  return data;
}

// ---- Trạng thái đăng video: ke-hoach/trang-thai-dang.json trong repo ----
// { video: { "<tag>": { trangThai: "da-dang", url, luc } } } — thiếu tag = chưa đăng.
async function docTrangThaiDang(env) {
  const res = await gh(env, "/contents/ke-hoach/trang-thai-dang.json?ref=main", {
    headers: { Accept: "application/vnd.github.raw+json" },
  });
  if (!res.ok) return { video: {} };
  const data = await res.json().catch(() => null);
  return data && typeof data.video === "object" && data.video ? data : { video: {} };
}
function maHoaBase64Utf8(text) {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
async function ghiTrangThaiDang(env, tag, trangThai, urlDang) {
  const lay = await gh(env, "/contents/ke-hoach/trang-thai-dang.json?ref=main");
  let sha = null, data = { video: {} };
  if (lay.ok) {
    const f = await lay.json();
    sha = f.sha;
    try { data = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(String(f.content).replace(/\n/g, "")), (c) => c.charCodeAt(0)))); } catch {}
    if (!data.video || typeof data.video !== "object") data.video = {};
  } else if (lay.status !== 404) {
    throw new Error(`Không đọc được file trạng thái đăng (${lay.status})`);
  }
  if (trangThai === "da-dang") data.video[tag] = { trangThai: "da-dang", url: urlDang || null, luc: new Date().toISOString() };
  else delete data.video[tag];
  data.capNhat = new Date().toISOString().slice(0, 10);
  const res = await gh(env, "/contents/ke-hoach/trang-thai-dang.json", {
    method: "PUT", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: `Trạng thái đăng ${tag}: ${trangThai}`,
      content: maHoaBase64Utf8(JSON.stringify(data, null, 2) + "\n"),
      branch: "main", ...(sha ? { sha } : {}),
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    const goiY = (res.status === 401 || res.status === 403) ? " Token GH_PAT thiếu quyền Contents: Read and write." : "";
    throw new Error(`GitHub từ chối ghi trạng thái đăng (${res.status}): ${text.slice(0, 200)}.${goiY}`);
  }
  return data;
}

// ---- Cổng thời lượng Bờm Trạng Quỳnh (Bom phán 2027-01-02: tập 20-25 giây
// không đạt). Chuẩn mỗi tập 50-65 giây, 14-16 nhịp, 230-300 từ thoại thật.
// Chỉ áp cho phong cách bom-trang-quynh/trang-quynh, không ảnh hưởng phong
// cách khác. Đếm từ thoại thật: dòng Bờm:/Phú Ông:/Thị Nở:/LỜI DẪN: sau
// CẢNH (bỏ CHỮ/HÌNH/THẺ và phần đầu kịch bản); dự kiến giây = từ/4,2 +
// số cảnh x 0,3. Dưới 200 từ hoặc dưới 45 giây dự kiến thì từ chối dựng.
const boDauWorker = (s) =>
  String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();
function laTrangQuynh(script, phongCachBody) {
  const pc = boDauWorker(phongCachBody || "").replace(/\s+/g, "-");
  if (pc === "bom-trang-quynh" || pc === "trang-quynh") return true;
  // Chỉ xét dòng PHONG CÁCH ở phần đầu (trước CẢNH đầu tiên); PHONG CÁCH
  // CẢNH trộn từng cảnh không kích cổng cả phim.
  for (const raw of String(script).split(/\r?\n/)) {
    const line = raw.trim();
    if (/^canh\s*\d*\s*:?$/.test(boDauWorker(line))) break;
    const idx = line.indexOf(":");
    if (idx < 0) continue;
    const khoa = boDauWorker(line.slice(0, idx));
    if (khoa !== "phong cach" && khoa !== "phong cach canh") continue;
    const giaTri = boDauWorker(line.slice(idx + 1)).replace(/\s+/g, "-");
    if (giaTri === "bom-trang-quynh" || giaTri === "trang-quynh") return true;
  }
  return false;
}
function demThoaiTrangQuynh(script) {
  let soCanh = 0, soTu = 0, trongCanh = false;
  for (const raw of String(script).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    if (/^canh\s*\d*\s*:?$/.test(boDauWorker(line))) { soCanh++; trongCanh = true; continue; }
    if (!trongCanh) continue;
    const idx = line.indexOf(":");
    if (idx < 0) continue;
    // Khóa thoại, bỏ biểu cảm trong ngoặc: "Bờm (cười): ..." vẫn là thoại.
    const khoa = boDauWorker(line.slice(0, idx)).replace(/\([^)]*\)\s*$/, "").trim();
    if (!["bom", "phu ong", "thi no", "loi dan"].includes(khoa)) continue;
    soTu += line.slice(idx + 1).trim().split(/\s+/).filter(Boolean).length;
  }
  return { soCanh, soTu, duKienGiay: soTu / 4.2 + soCanh * 0.3 };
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

      // Kế hoạch nhóm 5 AI: đọc ke-hoach/ke-hoach.json từ GitHub để sửa
      // file rồi push là web cập nhật, không cần deploy lại giao diện.
      if (url.pathname === "/api/ke-hoach" && req.method === "GET") {
        const res = await gh(env, "/contents/ke-hoach/ke-hoach.json?ref=main", {
          headers: { Accept: "application/vnd.github.raw+json" },
        });
        if (!res.ok) return json({ loi: `Không đọc được kế hoạch (${res.status})` }, 502);
        const data = await res.json().catch(() => null);
        if (!data || !Array.isArray(data.ai)) {
          return json({ loi: "File ke-hoach/ke-hoach.json chưa đúng định dạng" }, 502);
        }
        return json(data, 200, { "Cache-Control": "public, max-age=60" });
      }

      // Kho thư viện nhân vật/đạo cụ thống nhất: đọc thu-vien/thu-vien.json
      // từ GitHub, sửa file rồi push là web cập nhật như kế hoạch.
      if (url.pathname === "/api/thu-vien" && req.method === "GET") {
        const res = await gh(env, "/contents/thu-vien/thu-vien.json?ref=main", {
          headers: { Accept: "application/vnd.github.raw+json" },
        });
        if (!res.ok) return json({ loi: `Không đọc được thư viện (${res.status})` }, 502);
        const data = await res.json().catch(() => null);
        if (!data || !Array.isArray(data.muc)) {
          return json({ loi: "File thu-vien/thu-vien.json chưa đúng định dạng" }, 502);
        }
        return json(data, 200, { "Cache-Control": "public, max-age=60" });
      }

      // Quy trình thống nhất + nhật ký nâng cấp: một nguồn chuẩn duy nhất
      // quy-trinh/quy-trinh.json. Sửa file rồi push là web/API cập nhật,
      // không deploy lại giao diện. /api/changelog là lát cắt nhật ký.
      if ((url.pathname === "/api/quy-trinh" || url.pathname === "/api/changelog") && req.method === "GET") {
        const res = await gh(env, "/contents/quy-trinh/quy-trinh.json?ref=main", {
          headers: { Accept: "application/vnd.github.raw+json" },
        });
        if (!res.ok) return json({ loi: `Không đọc được quy trình (${res.status})` }, 502);
        const data = await res.json().catch(() => null);
        if (!data || !Array.isArray(data.buoc) || !Array.isArray(data.nhatKyNangCap)) {
          return json({ loi: "File quy-trinh/quy-trinh.json chưa đúng định dạng" }, 502);
        }
        if (url.pathname === "/api/changelog") {
          return json({ phienBanHeThong: data.phienBanHeThong, capNhat: data.capNhat,
            nguonChuanDuyNhat: data.nguonChuanDuyNhat, nhatKyNangCap: data.nhatKyNangCap },
            200, { "Cache-Control": "public, max-age=60" });
        }
        return json(data, 200, { "Cache-Control": "public, max-age=60" });
      }

      // Tải ảnh từng cảnh ngay trên trình duyệt (Bom 2027-01-02: làm việc
      // trên web, không render máy cá nhân). Ảnh nén ở trình duyệt rồi gửi
      // base64; worker ghi vào anh-video/web-tai/<mốc>/ trong kho và trả
      // đường dẫn để trang ghi dòng ẢNH: vào kịch bản. Giới hạn 6MB/ảnh.
      if (url.pathname === "/api/tai-anh" && req.method === "POST") {
        const body = await req.json().catch(() => ({}));
        const duLieu = String(body.duLieu || "");
        const mime = String(body.mime || "image/jpeg").toLowerCase();
        const duoi = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }[mime];
        if (!duoi) return json({ loi: "Chỉ nhận ảnh JPG/PNG/WebP" }, 400);
        if (!/^[A-Za-z0-9+/=]+$/.test(duLieu) || duLieu.length < 100)
          return json({ loi: "Dữ liệu ảnh không hợp lệ" }, 400);
        if (duLieu.length > 8_000_000)
          return json({ loi: "Ảnh quá lớn (tối đa khoảng 6MB sau nén). Hãy nén nhỏ lại rồi tải." }, 413);
        const tenSach = String(body.ten || "anh-canh").normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
          .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "anh-canh";
        const moc = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 14) +
          "-" + Math.random().toString(36).slice(2, 6);
        const duongDan = `anh-video/web-tai/${moc}/${tenSach}.${duoi}`;
        const res = await gh(env, `/contents/${duongDan}`, {
          method: "PUT", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: `Ảnh cảnh tải từ web: ${duongDan}`,
            content: duLieu, branch: "main",
          }),
        });
        if (!res.ok) {
          const text = await res.text();
          const goiY = (res.status === 401 || res.status === 403)
            ? " Token GH_PAT thiếu quyền Contents: Read and write." : "";
          return json({ loi: `GitHub từ chối lưu ảnh (${res.status}): ${text.slice(0, 200)}.${goiY}` }, 502);
        }
        return json({ ok: true, duongDan,
          url: `https://raw.githubusercontent.com/${env.REPO}/main/${duongDan}` });
      }

      // Đính kèm gói tài nguyên mới (Bom 2027-01-02 09:31): bối cảnh/đạo
      // cụ/nhân vật chưa có trên web làm trên máy, đóng gói .zip kèm mã
      // lệnh; web lưu gói vào thu-vien/goi-dinh-kem/, ghi vào thư viện
      // thu-vien.json để tái sử dụng, và lượt dựng giải nén dùng ĐÚNG file
      // đính kèm (không vẽ lại/thay thế — tránh lệch nhân vật như Trạng
      // Quỳnh). Trong zip, đường dẫn tương đối kho: engine/mau-canh/...,
      // anh-video/..., thu-vien/... (workflow chỉ giải nén 3 vùng này).
      if (url.pathname === "/api/tai-goi" && req.method === "POST") {
        const body = await req.json().catch(() => ({}));
        const duLieu = String(body.duLieu || "");
        if (!/^[A-Za-z0-9+/=]+$/.test(duLieu) || duLieu.length < 100)
          return json({ loi: "Dữ liệu gói không hợp lệ" }, 400);
        if (duLieu.length > 13_000_000)
          return json({ loi: "Gói quá lớn (tối đa khoảng 10MB). Hãy nén gọn chỉ file cần dựng." }, 413);
        const tenSach = String(body.ten || "goi-tai-nguyen").normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
          .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "goi-tai-nguyen";
        const moc = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 14) +
          "-" + Math.random().toString(36).slice(2, 6);
        const duongDan = `thu-vien/goi-dinh-kem/${moc}/${tenSach}.zip`;
        const res = await gh(env, `/contents/${duongDan}`, {
          method: "PUT", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: `Gói tài nguyên đính kèm từ web: ${duongDan}`,
            content: duLieu, branch: "main",
          }),
        });
        if (!res.ok) {
          const text = await res.text();
          return json({ loi: `GitHub từ chối lưu gói (${res.status}): ${text.slice(0, 200)}` }, 502);
        }
        // Cập nhật thư viện web để tái sử dụng (best-effort: gói đã lưu
        // vẫn dùng dựng được kể cả khi bước ghi danh mục trục trặc).
        let daVaoThuVien = false;
        try {
          const doc = await gh(env, `/contents/thu-vien/thu-vien.json?ref=main`);
          if (doc.ok) {
            const d = await doc.json();
            const tv = JSON.parse(new TextDecoder().decode(
              Uint8Array.from(atob(d.content.replace(/\n/g, "")), (c) => c.charCodeAt(0))));
            tv.muc = tv.muc || [];
            tv.muc.push({
              ma: `GOI-${moc}`, ten: String(body.tenHienThi || tenSach).slice(0, 120),
              loai: "goi-dinh-kem", phienBan: moc, trangThai: "dinh-kem-cho-chuan",
              nguonMay: String(body.ai || "web").slice(0, 40),
              ghiChu: `Gói đính kèm khi dựng, dùng đúng file gốc, chờ trưởng nhóm chốt chuẩn. ${duongDan}`,
              duongDan,
            });
            tv.tongSo = tv.muc.length;
            const ghi = await gh(env, `/contents/thu-vien/thu-vien.json`, {
              method: "PUT", headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                message: `Thư viện: thêm gói đính kèm GOI-${moc}`,
                content: btoa(unescape(encodeURIComponent(JSON.stringify(tv, null, 1)))),
                branch: "main", sha: d.sha,
              }),
            });
            daVaoThuVien = ghi.ok;
          }
        } catch { /* gói đã lưu, danh mục cập nhật sau */ }
        return json({ ok: true, duongDan, ma: `GOI-${moc}`, daVaoThuVien });
      }

      // Gói tài nguyên đính kèm (Bom 2027-01-02 09:31): zip manifest +
      // nhân vật/bối cảnh/đạo cụ mới tạo trên máy. Lưu vào kho, workflow
      // giải nén kiểm checksum, dùng nguyên trạng và cập nhật thư viện.
      if (url.pathname === "/api/dinh-kem" && req.method === "POST") {
        const body = await req.json().catch(() => ({}));
        const duLieu = String(body.duLieu || "");
        if (!/^[A-Za-z0-9+/=]+$/.test(duLieu) || duLieu.length < 100)
          return json({ loi: "Gói đính kèm không hợp lệ (cần file .zip)" }, 400);
        if (duLieu.length > 20_000_000)
          return json({ loi: "Gói quá lớn (tối đa khoảng 15MB). Hãy nén ảnh nhỏ lại." }, 413);
        const tenSach = String(body.ten || "goi-tai-nguyen").replace(/\.zip$/i, "").normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
          .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "goi-tai-nguyen";
        const moc = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 14) +
          "-" + Math.random().toString(36).slice(2, 6);
        const duongDan = `thu-vien/dinh-kem/${moc}-${tenSach}.zip`;
        const res = await gh(env, `/contents/${duongDan}`, {
          method: "PUT", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: `Gói tài nguyên đính kèm từ web: ${duongDan}`, content: duLieu, branch: "main" }),
        });
        if (!res.ok) return json({ loi: `GitHub từ chối lưu gói (${res.status}): ${(await res.text()).slice(0, 200)}` }, 502);
        return json({ ok: true, duongDan });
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
        // Chuẩn giọng Bom 2026-12-31: VieNeu Hải Đăng 1.12, cấm edge/eSpeak
        // và fallback lặng. Web không còn đường chọn giọng lỗi nữa.
        if (boGiong !== "vieneu") {
          return json({ loi: "Chỉ dựng bằng giọng VieNeu Hải Đăng 1.12 theo chuẩn nhóm; edge/eSpeak đã bị cấm." }, 400);
        }

        // Cổng poster + metadata bắt buộc phía máy chủ (không bỏ qua được).
        const loiPm = kiemPosterMetadata(script);
        if (loiPm.length) {
          return json({ loi: "Chưa đủ poster/metadata bắt buộc: " + loiPm.join("; ") + ". Điền form Poster + Metadata ở bước 3 Xưởng dựng phim rồi dựng lại.", loiPosterMetadata: loiPm }, 400);
        }

        // Cổng thời lượng Bờm Trạng Quỳnh: kịch bản ngắn bị từ chối ngay
        // tại web, không gọi máy dựng (chuẩn 50-65 giây, 14-16 nhịp,
        // 230-300 từ thoại thật; cổng chặn dưới 200 từ hoặc 45 giây).
        if (laTrangQuynh(script, body.phongCach)) {
          const { soCanh, soTu, duKienGiay } = demThoaiTrangQuynh(script);
          if (soTu < 200 || duKienGiay < 45) {
            return json({
              loi: `Kịch bản Bờm Trạng Quỳnh quá ngắn: ${soTu} từ thoại, ${soCanh} cảnh, dự kiến ${duKienGiay.toFixed(1)} giây. Chuẩn mỗi tập 50-65 giây, 14-16 nhịp, 230-300 từ thoại thật; cổng từ chối dưới 200 từ hoặc dưới 45 giây dự kiến. Hãy viết dài thêm theo cấu trúc móc - dựng cảnh - leo thang 3 nấc - phản ứng - bước ngoặt - chốt rồi dựng lại.`,
              soTu, soCanh, duKienGiay: Math.round(duKienGiay * 10) / 10,
            }, 400);
          }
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
              dinh_kem: /^thu-vien\/dinh-kem\/[a-z0-9-]+\.zip$/.test(String(body.dinhKem || "")) ? String(body.dinhKem) : "",
              dinh_kem_sha: /^[a-f0-9]{64}$/.test(String(body.dinhKemSha || "")) ? String(body.dinhKemSha) : "",
              bo_giong: boGiong,
              goi_tai_nguyen: /^thu-vien\/goi-dinh-kem\/[A-Za-z0-9._/-]+\.zip$/
                .test(String(body.goiDinhKem || "")) ? String(body.goiDinhKem) : "",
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
        // Lấy đủ các trang release (kho đã quá 100 video, một trang sẽ
        // cắt mất video cũ) rồi sắp xếp theo thời gian video thật sự
        // xuất hiện: published_at (created_at của draft release bị trùng
        // hàng loạt theo lô dựng, không dùng để xếp được). Mặc định
        // mới nhất trước.
        const layTrang = async (trang) => {
          const res = await gh(env, `/releases?per_page=100&page=${trang}`);
          if (!res.ok) throw new Error(`Không đọc được danh sách video (${res.status})`);
          return res.json();
        };
        let releases, ttDang, posterIndex = {}, metadataIndex = {};
        try {
          const trang1 = await layTrang(1);
          const them = trang1.length === 100
            ? await Promise.all([layTrang(2), layTrang(3)]) : [[], []];
          releases = [...trang1, ...them[0], ...them[1]];
          ttDang = await docTrangThaiDang(env);
          try {
            const rp = await fetch("https://raw.githubusercontent.com/gaconclub/autovideo/main/thu-vien/poster/index.json");
            if (rp.ok) posterIndex = await rp.json();
          } catch {}
          try {
            const rm = await fetch("https://raw.githubusercontent.com/gaconclub/autovideo/main/thu-vien/metadata/index.json");
            if (rm.ok) metadataIndex = await rm.json();
          } catch {}
        } catch (e) {
          return json({ loi: e.message }, 502);
        }
        const videos = releases.map((r) => {
          const chuDe = docDongMetadata(r.body, "Chu-de");
          const ai = docDongMetadata(r.body, "AI-phu-trach");
          const phongCach = docDongMetadata(r.body, "Phong-cach");
          return {
            id: r.id,
            ten: r.name || r.tag_name,
            ngay: r.published_at || r.created_at,
            tag: r.tag_name || null,
            // Thiếu metadata (video cũ) thì xếp vào "Chưa phân loại".
            chuDe: chuDe && CHU_DE_HOP_LE.has(chuDe) ? chuDe : "chua-phan-loai",
            boGiong: docDongMetadata(r.body, "Bo-giong") || null,
            ai: ai && AI_HOP_LE.has(ai) ? ai : null,
            phongCach: phongCach || null,
            // Mã tạo (kịch bản gốc + thiết lập dựng) lưu kèm release từ
            // 2027-01-02; video cũ không có tệp này thì coMaTao=false.
            coMaTao: (r.assets || []).some((a) => /ma-tao\.txt$/i.test(a.name)),
            // Bảng khung + báo cáo QC tự động kèm release (từ 2027-01-02):
            // QC ngay trên web, không cần tải về máy cá nhân kiểm.
            anhPoster: (posterIndex[r.tag_name] ? "https://raw.githubusercontent.com/gaconclub/autovideo/main/" + posterIndex[r.tag_name] : null) ||
              ((r.assets || []).find((a) => /-poster\.jpe?g$/i.test(a.name)) || {}).browser_download_url || null,
            metadataUrl: ((r.assets || []).find((a) => /-metadata\.json$/i.test(a.name)) || {}).browser_download_url ||
              (metadataIndex[r.tag_name] ? "https://raw.githubusercontent.com/gaconclub/autovideo/main/" + metadataIndex[r.tag_name] : null),
            metadataDuPhong: metadataDuPhong(r.name || r.tag_name, chuDe && CHU_DE_HOP_LE.has(chuDe) ? chuDe : "chua-phan-loai"),
            bangKhung: ((r.assets || []).find((a) => /bang-khung.*\.(jpe?g|png|webp)$/i.test(a.name)) || {}).browser_download_url || null,
            baoCaoQc: ((r.assets || []).find((a) => /(?<!poster-)qc\.json$/i.test(a.name)) || {}).browser_download_url || null,
            daDang: Boolean(r.tag_name && ttDang.video[r.tag_name] && ttDang.video[r.tag_name].trangThai === "da-dang"),
            urlDang: (r.tag_name && ttDang.video[r.tag_name] && ttDang.video[r.tag_name].url) || null,
            tep: (r.assets || []).map((a) => ({
              ten: a.name,
              url: a.browser_download_url,
              kichThuoc: a.size,
            })),
          };
        });
        videos.sort((a, b) => new Date(b.ngay) - new Date(a.ngay));
        return json({ videos });
      }


      // Xem Mã Tạo: đọc tệp *-ma-tao.txt đính kèm release của video.
      // Video cũ chưa lưu mã thì coMa=false kèm thông tin suy ra được
      // từ metadata release (phong cách/chủ đề/AI/bộ giọng), không bịa mã.
      if (url.pathname === "/api/ma-tao" && req.method === "GET") {
        const tag = String(url.searchParams.get("tag") || "").trim();
        if (!tag) return json({ loi: "Thiếu tag video" }, 400);
        const res = await gh(env, `/releases/tags/${encodeURIComponent(tag)}`);
        if (!res.ok) return json({ loi: `Không đọc được video ${tag} (${res.status})` }, 502);
        const r = await res.json();
        const thongTin = {
          ten: r.name || r.tag_name, tag: r.tag_name, ngay: r.published_at,
          chuDe: docDongMetadata(r.body, "Chu-de"),
          ai: docDongMetadata(r.body, "AI-phu-trach"),
          phongCach: docDongMetadata(r.body, "Phong-cach"),
          boGiong: docDongMetadata(r.body, "Bo-giong"),
          tep: (r.assets || []).map((a) => a.name),
        };
        const asset = (r.assets || []).find((a) => /ma-tao\.txt$/i.test(a.name));
        if (!asset) return json({ coMa: false, thongTin });
        const tai = await gh(env, `/releases/assets/${asset.id}`, {
          headers: { Accept: "application/octet-stream" },
        });
        if (!tai.ok) return json({ loi: `Không tải được mã tạo (${tai.status})` }, 502);
        const ma = await tai.text();
        return json({ coMa: true, ma, tenTep: asset.name, thongTin });
      }

      if (url.pathname === "/api/trang-thai-dang" && req.method === "GET") {
        return json(await docTrangThaiDang(env), 200, { "Cache-Control": "no-store" });
      }
      if (url.pathname === "/api/trang-thai-dang" && req.method === "POST") {
        const body = await req.json().catch(() => ({}));
        const tag = String(body.tag || "").trim();
        const trangThai = String(body.trangThai || "").trim();
        if (!tag || !["da-dang", "chua-dang"].includes(trangThai)) return json({ loi: "Thiếu tag hoặc trạng thái không hợp lệ" }, 400);
        try { return json({ ok: true, ...(await ghiTrangThaiDang(env, tag, trangThai, String(body.url || "") || null)) }); }
        catch (e) { return json({ loi: e.message }, 502); }
      }

      if (url.pathname === "/api/xoa-video" && req.method === "POST") {
        const body = await req.json().catch(() => ({}));
        const id = Number(body.id);
        const tag = String(body.tag || "").trim();
        if (!id || !tag) return json({ loi: "Thiếu mã video hoặc tag để xóa" }, 400);
        const res = await gh(env, `/releases/${id}`, { method: "DELETE" });
        if (res.status !== 204) {
          const text = await res.text();
          const goiY = (res.status === 401 || res.status === 403)
            ? " Token GH_PAT thiếu quyền Contents: Read and write cho kho này, hãy cấp thêm quyền rồi thử lại."
            : "";
          return json({ loi: `GitHub từ chối xóa video (${res.status}): ${text.slice(0, 200)}.${goiY}` }, 502);
        }
        const resTag = await gh(env, `/git/refs/tags/${encodeURIComponent(tag)}`, { method: "DELETE" });
        if (resTag.status !== 204 && resTag.status !== 404) {
          const text = await resTag.text();
          return json({ ok: true, loiTag: `Đã xóa video nhưng chưa xóa được tag ${tag} (${resTag.status}): ${text.slice(0, 200)}` });
        }
        return json({ ok: true });
      }

      // ---- YouTube ----
      if (url.pathname === "/api/yt/trang-thai" && req.method === "GET") {
        const daCauHinh = Boolean(env.YT_CLIENT_ID && env.YT_CLIENT_SECRET);
        const daKetNoi = Boolean(daCauHinh && env.YT_REFRESH_TOKEN);
        if (!daKetNoi) return json({ daCauHinh, daKetNoi });
        try {
          const data = await ytApi(env, "/channels?part=snippet,statistics&mine=true");
          const k = (data.items || [])[0];
          if (!k) return json({ daCauHinh, daKetNoi, loi: "Tài khoản Google chưa có kênh YouTube" });
          return json({ daCauHinh, daKetNoi, kenh: {
            id: k.id, ten: k.snippet.title,
            anh: k.snippet.thumbnails && k.snippet.thumbnails.default && k.snippet.thumbnails.default.url,
            nguoiDangKy: Number(k.statistics.subscriberCount || 0),
            soVideo: Number(k.statistics.videoCount || 0),
            luotXem: Number(k.statistics.viewCount || 0),
          }});
        } catch (e) { return json({ daCauHinh, daKetNoi, loi: e.message }); }
      }
      if (url.pathname === "/api/yt/ket-noi" && req.method === "GET") {
        if (!env.YT_CLIENT_ID) return json({ loi: "Chưa đặt secret YT_CLIENT_ID cho worker" }, 400);
        const params = new URLSearchParams({
          client_id: env.YT_CLIENT_ID,
          redirect_uri: url.origin + "/api/yt/callback",
          response_type: "code", scope: YT_SCOPES,
          access_type: "offline", prompt: "consent",
        });
        return Response.redirect("https://accounts.google.com/o/oauth2/v2/auth?" + params, 302);
      }
      if (url.pathname === "/api/yt/callback" && req.method === "GET") {
        const code = url.searchParams.get("code");
        if (!code) return new Response("Thiếu mã xác thực từ Google", { status: 400 });
        const res = await fetch("https://oauth2.googleapis.com/token", {
          method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ code, client_id: env.YT_CLIENT_ID, client_secret: env.YT_CLIENT_SECRET,
            redirect_uri: url.origin + "/api/yt/callback", grant_type: "authorization_code" }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.refresh_token) {
          return new Response(`Đổi mã thất bại (${res.status}): ${data.error_description || data.error || "Google không trả refresh token, hãy thử kết nối lại"}`,
            { status: 502, headers: { "Content-Type": "text/plain; charset=utf-8" } });
        }
        return new Response(`<!doctype html><html lang="vi"><meta charset="utf-8"><title>Kết nối YouTube</title>
<body style="font-family:system-ui;max-width:680px;margin:40px auto;padding:0 16px;line-height:1.6">
<h1>Sắp xong: lưu refresh token</h1>
<p>Google đã cấp quyền. Sao chép chuỗi dưới đây và đặt làm secret <b>YT_REFRESH_TOKEN</b> cho worker
(Cloudflare Dashboard → Workers → autovideo → Settings → Variables and Secrets), rồi tải lại trang Xưởng Dựng Phim AUTO.
Đừng chia sẻ chuỗi này cho ai.</p>
<textarea readonly rows="4" style="width:100%">${data.refresh_token}</textarea>
<p><a href="/">Quay lại Xưởng Dựng Phim AUTO</a></p></body></html>`,
          { headers: { "Content-Type": "text/html; charset=utf-8" } });
      }
      if (url.pathname === "/api/yt/video" && req.method === "GET") {
        try {
          const kenh = await ytApi(env, "/channels?part=contentDetails&mine=true");
          const uploads = kenh.items[0].contentDetails.relatedPlaylists.uploads;
          const ds = await ytApi(env, `/playlistItems?part=contentDetails&playlistId=${uploads}&maxResults=30`);
          const ids = (ds.items || []).map((i) => i.contentDetails.videoId).join(",");
          if (!ids) return json({ videos: [] });
          const chiTiet = await ytApi(env, `/videos?part=snippet,statistics,status&id=${ids}`);
          return json({ videos: (chiTiet.items || []).map((v) => ({
            id: v.id, tieuDe: v.snippet.title, ngayDang: v.snippet.publishedAt,
            anh: v.snippet.thumbnails && v.snippet.thumbnails.medium && v.snippet.thumbnails.medium.url,
            luotXem: Number(v.statistics.viewCount || 0),
            luotThich: Number(v.statistics.likeCount || 0),
            binhLuan: Number(v.statistics.commentCount || 0),
            quyenRiengTu: v.status.privacyStatus,
            lichDang: v.status.publishAt || null,
          }))});
        } catch (e) { return json({ loi: e.message }, 502); }
      }
      if (url.pathname === "/api/yt/hieu-suat" && req.method === "GET") {
        try {
          const token = await ytToken(env);
          const den = new Date(), tu = new Date(Date.now() - 27 * 864e5);
          const f = (d) => d.toISOString().slice(0, 10);
          const params = new URLSearchParams({ ids: "channel==MINE", startDate: f(tu), endDate: f(den),
            metrics: "views,estimatedMinutesWatched,subscribersGained,likes,comments", dimensions: "day", sort: "day" });
          const res = await fetch("https://youtubeanalytics.googleapis.com/v2/reports?" + params,
            { headers: { Authorization: `Bearer ${token}` } });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(`YouTube Analytics lỗi ${res.status}: ${(data.error && data.error.message) || ""}`);
          return json({ tu: f(tu), den: f(den), hang: data.rows || [] });
        } catch (e) { return json({ loi: e.message }, 502); }
      }
      if (url.pathname === "/api/yt/dang" && req.method === "POST") {
        // Chỉ chạy khi người dùng bấm xác nhận đăng trên trang.
        const body = await req.json().catch(() => ({}));
        const urlMp4 = String(body.urlMp4 || "");
        const tieuDe = String(body.tieuDe || "").trim();
        if (!urlMp4.startsWith("https://") || !tieuDe) return json({ loi: "Thiếu video hoặc tiêu đề" }, 400);
        const lichDang = body.lichDang ? new Date(body.lichDang).toISOString() : null;
        const quyen = lichDang ? "private" : (["public", "unlisted", "private"].includes(body.quyenRiengTu) ? body.quyenRiengTu : "private");
        try {
          const token = await ytToken(env);
          const tep = await fetch(urlMp4);
          if (!tep.ok || !tep.body) return json({ loi: `Không tải được tệp video (${tep.status})` }, 502);
          const moTa = { snippet: { title: tieuDe.slice(0, 100), description: String(body.moTa || ""),
              tags: String(body.tags || "").split(",").map((t) => t.trim()).filter(Boolean).slice(0, 15),
              categoryId: "27" },
            status: { privacyStatus: quyen, selfDeclaredMadeForKids: false, ...(lichDang ? { publishAt: lichDang } : {}) } };
          const khoiTao = await fetch("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", {
            method: "POST",
            headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json",
              "X-Upload-Content-Type": "video/mp4",
              ...(tep.headers.get("content-length") ? { "X-Upload-Content-Length": tep.headers.get("content-length") } : {}) },
            body: JSON.stringify(moTa),
          });
          const diaChiTai = khoiTao.headers.get("location");
          if (!khoiTao.ok || !diaChiTai) return json({ loi: `YouTube từ chối khởi tạo đăng (${khoiTao.status}): ${(await khoiTao.text()).slice(0, 200)}` }, 502);
          const tai = await fetch(diaChiTai, { method: "PUT", headers: { "Content-Type": "video/mp4" }, body: tep.body });
          const ketQua = await tai.json().catch(() => ({}));
          if (!tai.ok || !ketQua.id) return json({ loi: `Tải video lên YouTube thất bại (${tai.status}): ${(ketQua.error && ketQua.error.message) || ""}` }, 502);
          return json({ ok: true, id: ketQua.id, url: "https://youtu.be/" + ketQua.id, lichDang });
        } catch (e) { return json({ loi: e.message }, 502); }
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
