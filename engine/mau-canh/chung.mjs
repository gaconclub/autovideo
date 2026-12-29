// Khung trang dùng chung cho các mẫu cảnh mới (dong-thoi-gian, so-sanh, cau-do,
// hoa-don, trich-dan, lai-kep, infographic, bang-xep-hang).
// Mỗi mẫu chỉ viết hàm veCanh(canh, idx, lt, alpha) vẽ bằng Canvas 2D;
// khung này lo: font Be Vietnam Pro, ExplainerStage, chương, lời dẫn, mờ cảnh,
// và các hàm phụ (ngắt dòng, định dạng số Việt, hộp bo góc, tiêu đề).
// Mọi chuyển động là hàm thuần của thời gian t (không Date, không random).
//
// PRESET phong cách (data.preset, tùy chọn — không có thì dùng mặc định của họ mẫu):
//   {
//     bangMau: ["#nền", "#chính", "#nhấn"],   // ghi đè màu nền / chữ chính / điểm nhấn
//     chuyenDong: "mem" | "nay" | "truot" | "phong" | "nhanh",
//        // mem: mờ + nhấc nhẹ (mặc định) · nay: nảy overshoot · truot: trượt ngang
//        // phong: phóng to từ 82% · nhanh: như mem nhưng nhanh hơn ~40%
//     boCuc: 1 | 2 | 3,                        // biến thể bố cục của từng họ mẫu
//        // (cũng nhận chuỗi chứa "2"/"dao"/"nguoc" -> 2, "3"/"giua"/"lon" -> 3)
//     tenPhongCach: "Tên hiển thị",            // nhãn nhỏ phía trên tiêu đề cảnh
//     bienThe: "laptop"                        // biến thể hình riêng trong họ mẫu
//        // (vd dang-cu-3d: laptop|dien-thoai|phong-vu-an...; họ cũ bỏ qua)
//   }
// Nhờ preset, một họ mẫu ánh xạ được nhiều phong cách catalog khác nhau
// với màu / chuyển động / bố cục riêng thật, không chỉ đổi tên.

const thoatHtml = (s) =>
  String(s ?? "").replace(/[&<>"]/g, (ch) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);

const mauHopLe = (s) => (typeof s === "string" && /^#[0-9a-fA-F]{6}$/.test(s) ? s : null);

// Mã phụ trợ nhúng vào trang. Tránh dấu ` và ${ trong chuỗi này.
const MA_PHU = `
const c = st.ctx;
const FONT = '"Be Vietnam Pro", sans-serif';
const PRESET = (DATA.preset && typeof DATA.preset === "object") ? DATA.preset : {};
const BANG_MAU = Array.isArray(PRESET.bangMau) ? PRESET.bangMau : [];
function mauPreset(i) {
  const m = BANG_MAU[i];
  return (typeof m === "string" && /^#[0-9a-fA-F]{6}$/.test(m)) ? m : null;
}
const MAU_NEN = mauPreset(0);     // nền
const MAU_CHINH = mauPreset(1);   // chữ / khối chính
const MAU_NHAN = mauPreset(2);    // điểm nhấn
const TEN_PHONG_CACH = String(PRESET.tenPhongCach || "").trim();
const BIEN_THE = boDau(PRESET.bienThe || "");
function boDau(s) {
  return String(s || "").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "")
    .replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();
}
const DONG_RAW = boDau(PRESET.chuyenDong);
const DONG = /nay|bounce|pop/.test(DONG_RAW) ? "nay"
  : /truot|slide/.test(DONG_RAW) ? "truot"
  : /phong|zoom|scale/.test(DONG_RAW) ? "phong"
  : /nhanh|fast/.test(DONG_RAW) ? "nhanh" : "mem";
const BO_CUC_RAW = boDau(PRESET.boCuc);
const BO_CUC = (PRESET.boCuc === 2 || /2|dao|nguoc|phai|ben/.test(BO_CUC_RAW)) ? 2
  : (PRESET.boCuc === 3 || /3|giua|lon|rong/.test(BO_CUC_RAW)) ? 3 : 1;
function hexRgb(hex) {
  const n = parseInt(String(hex).slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
// Pha hai màu hex: k=0 lấy a, k=1 lấy b. Dùng để suy màu phụ từ preset.
function phaMau(a, b, k) {
  const A = hexRgb(a), B = hexRgb(b), t = clamp(k, 0, 1);
  const f = function (i) { return Math.round(A[i] + (B[i] - A[i]) * t); };
  return "rgb(" + f(0) + "," + f(1) + "," + f(2) + ")";
}
// Màu chữ đọc được trên nền: giữ màu chính nếu đủ tương phản, không thì đen/trắng.
function mauChuTren(nen, chinh) {
  function lum(hex) {
    const v = hexRgb(hex).map(function (x) { x = x / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  }
  const ln = lum(nen);
  if (chinh && Math.abs(lum(chinh) - ln) > 0.16) return chinh;
  return ln > 0.35 ? "#16202B" : "#F5F8FF";
}
function mauMo(hex, alpha) {
  const A = hexRgb(hex);
  return "rgba(" + A[0] + "," + A[1] + "," + A[2] + "," + clamp(alpha, 0, 1) + ")";
}
function ease(u) { return Easing.easeOutCubic(clamp(u, 0, 1)); }
function easeBack(u) {
  const x = clamp(u, 0, 1), s = 1.70158;
  return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
}
// Tiến trình xuất hiện theo preset.chuyenDong (nay có overshoot > 1).
function vao(lt, batDau, khoang) {
  const k = (khoang || 0.5) * (DONG === "nhanh" ? 0.6 : 1);
  const u = clamp((lt - batDau) / k, 0, 1);
  return DONG === "nay" ? easeBack(u) : Easing.easeOutCubic(u);
}
function xuatHien(lt, batDau, khoang) { return vao(lt, batDau, khoang); }
// Áp biến đổi "vào cảnh" quanh tâm (tamX,tamY); huong -1 trượt từ trái, +1 từ phải.
// Người gọi phải c.restore() sau khi vẽ xong phần tử.
function apDungVao(p, tamX, tamY, huong, cuLy) {
  let dx = 0, dy = 0, s = 1;
  if (DONG === "truot") dx = (huong || -1) * (cuLy || 110) * (1 - p);
  else if (DONG === "phong") { s = 0.82 + 0.18 * clamp(p, 0, 1); dy = 14 * (1 - p); }
  else if (DONG === "nay") { dy = 30 * (1 - p); s = 0.94 + 0.06 * p; }
  else dy = 26 * (1 - p);
  c.save();
  c.globalAlpha *= clamp(p, 0, 1);
  c.translate(tamX + dx, tamY + dy);
  c.scale(s, s);
  c.translate(-tamX, -tamY);
}
function dinhDangSo(v, tp) {
  if (tp == null) tp = (isFinite(v) && Math.round(v) !== v) ? 1 : 0;
  const phan = Math.abs(v).toFixed(tp).split(".");
  phan[0] = phan[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".");
  return (v < 0 ? "-" : "") + phan.join(",");
}
function doRong(chu, co, dam) {
  c.save(); c.font = (dam || 600) + " " + co + "px " + FONT;
  const w = c.measureText(String(chu || "")).width; c.restore(); return w;
}
function ngatDong(chu, co, dam, rongToiDa, maxDong) {
  const tu = String(chu || "").split(/\\s+/).filter(Boolean);
  if (!tu.length) return [];
  const dong = []; let hien = tu[0];
  for (let i = 1; i < tu.length; i++) {
    const thu = hien + " " + tu[i];
    if (doRong(thu, co, dam) <= rongToiDa || dong.length >= (maxDong || 99) - 1) hien = thu;
    else { dong.push(hien); hien = tu[i]; }
  }
  dong.push(hien); return dong;
}
function chonCo(chu, coLon, coNho, dam, rongToiDa, maxDong) {
  let co = coLon;
  while (co > coNho && ngatDong(chu, co, dam, rongToiDa, 99).length > maxDong) co -= 4;
  return co;
}
// Vẽ chữ nhiều dòng (baseline top). o: {co,dam,mau,can,rong,maxDong,alpha,caoDong}
// Trả về y đáy khối chữ.
function veChuDong(chu, x, y, o) {
  o = o || {};
  const co = o.co || 36, dam = o.dam || 600, rong = o.rong || st.safe.w;
  const dong = ngatDong(chu, co, dam, rong, o.maxDong || 4);
  const caoDong = o.caoDong || co * 1.22;
  dong.forEach(function (d, i) {
    st.drawText(d, x, y + i * caoDong, {
      size: co, weight: dam, family: FONT, color: o.mau || "#FFFFFF",
      align: o.can || "left", baseline: "top",
      alpha: o.alpha == null ? 1 : o.alpha, maxWidth: rong,
    });
  });
  return y + dong.length * caoDong;
}
function hop(x, y, w, h, r, mau, alpha) {
  c.save(); c.globalAlpha *= alpha == null ? 1 : alpha;
  c.fillStyle = mau; c.beginPath();
  c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); c.fill(); c.restore();
}
function vienHop(x, y, w, h, r, mau, day, alpha) {
  c.save(); c.globalAlpha *= alpha == null ? 1 : alpha;
  c.strokeStyle = mau; c.lineWidth = day || 3; c.beginPath();
  c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); c.stroke(); c.restore();
}
function duongKe(x1, y1, x2, y2, mau, day, alpha, dut) {
  c.save(); c.globalAlpha *= alpha == null ? 1 : alpha;
  c.strokeStyle = mau; c.lineWidth = day || 3; c.lineCap = "round";
  if (dut) c.setLineDash(dut);
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore();
}
function hinhTron(x, y, r, mau, alpha) {
  c.save(); c.globalAlpha *= alpha == null ? 1 : alpha;
  c.fillStyle = mau; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, Math.PI * 2); c.fill(); c.restore();
}
// Nền chuyển sắc dọc + chấm lưới mờ (xác định, không ngẫu nhiên).
function nenMau(mauTren, mauDuoi, mauCham) {
  const g = c.createLinearGradient(0, 0, 0, st.H);
  g.addColorStop(0, mauTren); g.addColorStop(1, mauDuoi || mauTren);
  c.fillStyle = g; c.fillRect(0, 0, st.W, st.H);
  if (mauCham) {
    c.fillStyle = mauCham;
    const buoc = st.isPortrait ? 58 : 64;
    for (let x = buoc; x < st.W; x += buoc)
      for (let y = buoc; y < st.H; y += buoc) {
        c.beginPath(); c.arc(x, y, 2.2, 0, Math.PI * 2); c.fill();
      }
  }
}
// Nhãn tên phong cách (preset.tenPhongCach), chữ hoa nhỏ. Trả về y đáy (0 nếu không có).
function veNhanPhongCach(x, y, alpha, mau, can) {
  if (!TEN_PHONG_CACH) return y;
  st.drawText(TEN_PHONG_CACH.toUpperCase(), x, y, {
    size: 25, weight: 800, family: FONT, color: mau || "#FFFFFF",
    align: can || "left", baseline: "top", alpha: alpha * 0.75,
    letterSpacing: 3, maxWidth: st.safe.w,
  });
  return y + 38;
}
// Tiêu đề cảnh ở đầu vùng an toàn, gạch nhấn phía trên, nhãn phong cách trên cùng.
// Trả về y đáy.
function veTieuDe(chu, u, alpha, o) {
  o = o || {};
  const safe = st.safe;
  const canGiua = o.can === "center";
  const xCan = canGiua ? safe.x + safe.w / 2 : safe.x;
  let yTren = safe.y;
  if (TEN_PHONG_CACH && !o.boNhan)
    yTren = veNhanPhongCach(xCan, safe.y, alpha, o.mauNhan || o.mauGach, canGiua ? "center" : "left");
  if (!chu) return yTren;
  const coLon = o.coLon || (st.isPortrait ? 64 : 58);
  const co = chonCo(chu, coLon, 36, 800, safe.w, 2);
  const p = vao(u, 0, 0.55);
  const dich = 24 * (1 - clamp(p, 0, 1));
  const gx = canGiua ? safe.x + safe.w / 2 - 32 * clamp(p, 0, 1) : safe.x;
  hop(gx, yTren + dich, 64 * clamp(p, 0, 1), 8, 4, o.mauGach || "#FFB340", alpha * clamp(p, 0, 1));
  const yChu = yTren + 26 + dich;
  const yDay = veChuDong(chu, xCan, yChu, {
    co: co, dam: 800, mau: o.mau || "#FFFFFF", can: canGiua ? "center" : "left",
    rong: safe.w, maxDong: 2, alpha: alpha * clamp(p, 0, 1), caoDong: co * 1.16,
  });
  return Math.max(yDay, yTren + 26 + co * 1.16);
}
// Tách "trái | phải" theo dấu | đầu tiên.
function tachHai(s) {
  const t = String(s || "");
  const i = t.indexOf("|");
  if (i < 0) return [t.trim(), ""];
  return [t.slice(0, i).trim(), t.slice(i + 1).trim()];
}
// Tách mọi phần "a | b | c" -> ["a","b","c"].
function tachNhieu(s) {
  return String(s || "").split("|").map(function (x) { return x.trim(); });
}
// Dòng nguồn / ghi chú nhỏ ở đáy vùng an toàn (canh.nguon ghi đè DATA.nguon).
function veNguon(canh, alpha, mau, can) {
  const chu = String((canh && canh.nguon) || DATA.nguon || "").trim();
  if (!chu) return;
  const safe = st.safe;
  st.drawText(chu, can === "center" ? safe.x + safe.w / 2 : safe.x,
    safe.y + safe.h - 6, {
      size: 25, weight: 600, family: FONT, color: mau || "#FFFFFF",
      align: can === "center" ? "center" : "left", baseline: "bottom",
      alpha: alpha * 0.75, maxWidth: safe.w,
    });
}
`;

export function taoTrangChung(data, { slug, tenMacDinh, nen, maVe }) {
  const duLieu = JSON.stringify(data ?? {})
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  const tieuDe = thoatHtml(data?.ten || tenMacDinh);
  // Màu nền preset (nếu có) áp ngay cho khung trang, trước cả khi vẽ cảnh.
  const nenThuc = mauHopLe(data?.preset?.bangMau?.[0]) || nen;
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${tieuDe}</title>
<style>
@font-face { font-family: "Be Vietnam Pro"; font-weight: 600; src: url("/assets/fonts/BeVietnamPro-SemiBold.ttf") format("truetype"); }
@font-face { font-family: "Be Vietnam Pro"; font-weight: 800; src: url("/assets/fonts/BeVietnamPro-ExtraBold.ttf") format("truetype"); }
html, body { margin: 0; padding: 0; background: ${nenThuc}; }
</style>
<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script>
</head>
<body>
<script type="module">
import { ExplainerStage } from "/core/runtime/stage.js";
import { clamp, Easing, lerp } from "/core/runtime/motion.js";

const DATA = ${duLieu};
const CANH = Array.isArray(DATA.canh) ? DATA.canh : [];
const tenChuong = (canh, i) =>
  String(canh.chu || "").split("|")[0].trim() || DATA.ten || ("Cảnh " + (i + 1));

const st = new ExplainerStage({
  id: ${JSON.stringify(slug)},
  title: DATA.ten || ${JSON.stringify(tenMacDinh)},
  bg: ${JSON.stringify(nenThuc)},
  fps: 30,
  aspect: DATA.kho === "16:9" ? "16:9" : "9:16",
  duration: DATA.tongThoiLuong || 15,
  chapters: CANH.map((canh, i) => ({
    start: canh.batDau || 0,
    end: (canh.batDau || 0) + (canh.thoiLuong || 0),
    title: tenChuong(canh, i),
  })),
  events: CANH.slice(1).map((canh) => ({ t: canh.batDau || 0, sfx: "whoosh", gain: 0.4 })),
});
st.meta.bgm = DATA.nhac;
st.meta.lang = "vi";
st.meta.voice = DATA.giong || "nam";
st.meta.narration = CANH.filter((canh) => String(canh.loiDan || "").trim())
  .map((canh) => ({ at: (canh.batDau || 0) + 0.35, text: canh.loiDan }));
${MA_PHU}
${maVe}

await Promise.all([
  document.fonts.load('800 80px "Be Vietnam Pro"'),
  document.fonts.load('600 40px "Be Vietnam Pro"'),
]).catch(function () {});

st.start(function (t) {
  if (!CANH.length) { nenMau(${JSON.stringify(nenThuc)}, ${JSON.stringify(nenThuc)}); return; }
  let idx = 0;
  for (let i = 0; i < CANH.length; i++) if (t >= (CANH[i].batDau || 0)) idx = i;
  const canh = CANH[idx];
  const lt = clamp(t - (canh.batDau || 0), 0, canh.thoiLuong || 0);
  let alpha = ease(lt / 0.3);
  if (idx < CANH.length - 1 && canh.thoiLuong)
    alpha *= clamp((canh.thoiLuong - lt) / 0.3, 0, 1);
  veCanh(canh, idx, lt, alpha);
});
</script>
</body>
</html>`;
}
