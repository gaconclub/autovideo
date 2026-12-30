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
let PRESET = (DATA.preset && typeof DATA.preset === "object") ? DATA.preset : {};
let BANG_MAU = Array.isArray(PRESET.bangMau) ? PRESET.bangMau : [];
function mauPreset(i) {
  const m = BANG_MAU[i];
  return (typeof m === "string" && /^#[0-9a-fA-F]{6}$/.test(m)) ? m : null;
}
let MAU_NEN = mauPreset(0);     // nền
let MAU_CHINH = mauPreset(1);   // chữ / khối chính
let MAU_NHAN = mauPreset(2);    // điểm nhấn
let TEN_PHONG_CACH = String(PRESET.tenPhongCach || "").trim();
let BIEN_THE = "";
function boDau(s) {
  return String(s || "").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "")
    .replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();
}
let DONG = "mem";
let BO_CUC = 1;
// Áp preset của cảnh hiện tại (trộn phong cách theo cảnh). Gọi trước khi
// tạo hàm vẽ của họ mẫu để các hằng màu trong mẫu đọc đúng preset cảnh.
function apPreset(preset) {
  PRESET = (preset && typeof preset === "object") ? preset
    : ((DATA.preset && typeof DATA.preset === "object") ? DATA.preset : {});
  BANG_MAU = Array.isArray(PRESET.bangMau) ? PRESET.bangMau : [];
  MAU_NEN = mauPreset(0); MAU_CHINH = mauPreset(1); MAU_NHAN = mauPreset(2);
  TEN_PHONG_CACH = String(PRESET.tenPhongCach || "").trim();
  BIEN_THE = boDau(PRESET.bienThe || "");
  const dr = boDau(PRESET.chuyenDong);
  DONG = /nay|bounce|pop/.test(dr) ? "nay" : /truot|slide/.test(dr) ? "truot"
    : /phong|zoom|scale/.test(dr) ? "phong" : /nhanh|fast/.test(dr) ? "nhanh" : "mem";
  const br = boDau(PRESET.boCuc);
  BO_CUC = (PRESET.boCuc === 2 || /2|dao|nguoc|phai|ben/.test(br)) ? 2
    : (PRESET.boCuc === 3 || /3|giua|lon|rong/.test(br)) ? 3 : 1;
}
apPreset(null);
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
  return y; // DA TAT nhan phong cach (Bom 2026-12-30): khong in ten preset len khung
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
// ===== Hiệu ứng giàu hình dùng chung (nâng cấp 30/12/2026) =====
// Mọi hàm là hàm thuần của (lt, hạt giống) — xác định, render khúc nào cũng khớp.
// bam: số giả ngẫu nhiên xác định 0..1 từ hạt giống nguyên.
function bam(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
// Halftone: lưới chấm to dần theo đường chéo (chất Vox/editorial).
function halftone(mau, alpha, buoc, rMax) {
  buoc = buoc || 46; rMax = rMax || 7;
  c.save(); c.globalAlpha *= alpha; c.fillStyle = mau;
  for (let y = buoc / 2, hang = 0; y < st.H; y += buoc, hang++)
    for (let x = buoc / 2 + (hang % 2) * buoc / 2; x < st.W; x += buoc) {
      const k = (x / st.W + y / st.H) / 2;
      const r = 0.6 + rMax * k * k;
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
  c.restore();
}
// Hạt giấy/film grain xác định, nhấp nháy nhẹ theo lt.
function hatGiay(alpha, lt) {
  c.save(); c.globalAlpha *= alpha;
  const buoc = 26, dich = Math.floor(lt * 8) % 3;
  for (let y = 13; y < st.H; y += buoc)
    for (let x = 13; x < st.W; x += buoc) {
      const v = bam(x * 3 + y * 7 + dich * 131);
      c.fillStyle = v > 0.5 ? "#FFFFFF" : "#000000";
      c.fillRect(x + v * 10, y + bam(y + x) * 10, 2.4, 2.4);
    }
  c.restore();
}
// Hạt sáng bay lên chậm (bụi/đom đóm/sao), soLuong hạt, mau, lt giây.
function hatBay(lt, soLuong, mau, alpha, rMax) {
  c.save();
  for (let i = 0; i < soLuong; i++) {
    const x0 = bam(i * 17 + 3) * st.W;
    const toc = 14 + bam(i * 29 + 5) * 30;
    const y = st.H - ((bam(i * 41 + 7) * st.H + lt * toc) % (st.H + 80)) + 40;
    const x = x0 + Math.sin(lt * (0.5 + bam(i) ) + i) * 26;
    const nhap = 0.35 + 0.65 * Math.abs(Math.sin(lt * (1 + bam(i * 3)) + i * 2.1));
    c.globalAlpha = alpha * nhap;
    c.fillStyle = mau;
    c.beginPath(); c.arc(x, y, 1.6 + bam(i * 13) * (rMax || 4), 0, Math.PI * 2); c.fill();
  }
  c.restore();
}
// Quầng sáng mềm sau chủ thể.
function quangSang(x, y, r, mau, alpha) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, mauMo(mau, 0.55)); g.addColorStop(1, mauMo(mau, 0));
  c.save(); c.globalAlpha *= alpha; c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2); c.restore();
}
// Vòng xung lan từ tâm (ping) — nhịp nhấn số liệu/điểm bản đồ.
function vongXung(x, y, lt, mau, alpha, rMax) {
  for (let i = 0; i < 2; i++) {
    const u = ((lt * 0.55 + i * 0.5) % 1);
    c.save(); c.globalAlpha *= alpha * (1 - u) * 0.8;
    c.strokeStyle = mau; c.lineWidth = 5 * (1 - u) + 1;
    c.beginPath(); c.arc(x, y, 18 + u * (rMax || 130), 0, Math.PI * 2); c.stroke();
    c.restore();
  }
}
// Vệt sáng quét chéo qua một hộp (shine) theo tiến trình p 0..1.
function vetSang(x, y, w, h, r, p, alpha) {
  if (p <= 0 || p >= 1) return;
  c.save(); c.globalAlpha *= alpha;
  c.beginPath(); c.roundRect(x, y, w, h, r); c.clip();
  const cx = x - w * 0.4 + p * w * 1.8;
  const g = c.createLinearGradient(cx - 90, y, cx + 90, y + h);
  g.addColorStop(0, "rgba(255,255,255,0)");
  g.addColorStop(0.5, "rgba(255,255,255,0.28)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g; c.fillRect(x, y, w, h); c.restore();
}
// Pháo giấy bùng từ (x,y) khi p chạy 0..1 (chốt cảnh/số lớn).
function phaoGiay(x, y, p, alpha, bangMau) {
  if (p <= 0 || p >= 1) return;
  const mau = bangMau || ["#FFC531", "#E4572E", "#2A9D8F", "#4361EE", "#F15BB5"];
  c.save();
  for (let i = 0; i < 46; i++) {
    const goc = bam(i * 7 + 1) * Math.PI * 2;
    const luc = 260 + bam(i * 11 + 2) * 520;
    const px = x + Math.cos(goc) * luc * p;
    const py = y + Math.sin(goc) * luc * p + 620 * p * p;
    c.save(); c.translate(px, py); c.rotate(p * (4 + bam(i) * 8) + i);
    c.globalAlpha = alpha * (1 - p);
    c.fillStyle = mau[i % mau.length];
    c.fillRect(-9, -5, 18, 10); c.restore();
  }
  c.restore();
}
// Đồi/mây lớp sâu phía sau (parallax nhẹ theo lt): 3 lớp sóng.
function lopSau(lt, mau1, mau2, mau3, alpha, yDay) {
  const lop = [[mau1, 0.30, 90, 6], [mau2, 0.52, 130, 11], [mau3, 0.78, 180, 17]];
  lop.forEach(function (L) {
    c.save(); c.globalAlpha *= alpha; c.fillStyle = L[0];
    c.beginPath(); c.moveTo(0, st.H);
    for (let x = 0; x <= st.W; x += 36) {
      const y = (yDay || st.H * 0.72) + L[2] * 0.4
        + Math.sin(x / L[2] + lt * 0.12 * L[3] / 10) * L[2] * 0.32
        + Math.sin(x / 61 + L[3]) * 18;
      c.lineTo(x, y - L[1] * 120);
    }
    c.lineTo(st.W, st.H); c.closePath(); c.fill(); c.restore();
  });
}
// Mây phẳng trôi.
function mayTroi(lt, mau, alpha) {
  c.save(); c.fillStyle = mau;
  for (let i = 0; i < 5; i++) {
    const x = ((bam(i * 31 + 4) * (st.W + 500) + lt * (12 + i * 5)) % (st.W + 500)) - 250;
    const y = 120 + bam(i * 47) * st.H * 0.34;
    const s = 0.7 + bam(i * 53) * 0.9;
    c.globalAlpha = alpha * (0.5 + bam(i) * 0.5);
    c.beginPath();
    c.ellipse(x, y, 120 * s, 42 * s, 0, 0, Math.PI * 2);
    c.ellipse(x - 70 * s, y + 14 * s, 80 * s, 34 * s, 0, 0, Math.PI * 2);
    c.ellipse(x + 76 * s, y + 12 * s, 88 * s, 36 * s, 0, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}
// Biểu tượng phẳng vẽ code: sao|tia|dong-xu|bieu-do|ghim|tim|banh-rang|mui-ten|den|la|tui|dong-ho
function bieuTuong(loai, x, y, r, mau, alpha, lt) {
  c.save(); c.globalAlpha *= alpha; c.fillStyle = mau; c.strokeStyle = mau;
  c.translate(x, y);
  const nhip = 1 + Math.sin((lt || 0) * 3) * 0.04; c.scale(nhip, nhip);
  if (loai === "sao") {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 ? r * 0.45 : r, a = -Math.PI / 2 + i * Math.PI / 5;
      c[i ? "lineTo" : "moveTo"](Math.cos(a) * rr, Math.sin(a) * rr);
    }
    c.closePath(); c.fill();
  } else if (loai === "tia") {
    c.beginPath();
    c.moveTo(r * 0.25, -r); c.lineTo(-r * 0.55, r * 0.15); c.lineTo(-r * 0.02, r * 0.15);
    c.lineTo(-r * 0.25, r); c.lineTo(r * 0.55, -r * 0.15); c.lineTo(r * 0.02, -r * 0.15);
    c.closePath(); c.fill();
  } else if (loai === "dong-xu") {
    c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill();
    c.globalAlpha *= 0.85; c.strokeStyle = "rgba(255,255,255,0.75)"; c.lineWidth = r * 0.12;
    c.beginPath(); c.arc(0, 0, r * 0.72, 0, Math.PI * 2); c.stroke();
    st.drawText("₫", 0, r * 0.08, { size: r * 1.05, weight: 800, family: FONT,
      color: "rgba(255,255,255,0.95)", align: "center", baseline: "middle", alpha: 1 });
  } else if (loai === "bieu-do") {
    const cot = [0.45, 0.75, 1];
    cot.forEach(function (k, i) {
      c.fillRect(-r + i * r * 0.72, r - r * 2 * k, r * 0.5, r * 2 * k);
    });
    c.lineWidth = r * 0.16; c.lineCap = "round"; c.beginPath();
    c.moveTo(-r * 0.9, r * 0.1); c.lineTo(0, -r * 0.45); c.lineTo(r * 0.95, -r * 0.95); c.stroke();
  } else if (loai === "ghim") {
    c.beginPath(); c.arc(0, -r * 0.25, r * 0.72, Math.PI * 0.85, Math.PI * 2.15);
    c.lineTo(0, r); c.closePath(); c.fill();
    c.fillStyle = "rgba(255,255,255,0.92)";
    c.beginPath(); c.arc(0, -r * 0.25, r * 0.32, 0, Math.PI * 2); c.fill();
  } else if (loai === "tim") {
    const k = 1 + Math.sin((lt || 0) * 5) * 0.07; c.scale(k, k);
    c.beginPath();
    c.moveTo(0, r * 0.85);
    c.bezierCurveTo(-r * 1.25, -r * 0.05, -r * 0.62, -r * 1.05, 0, -r * 0.38);
    c.bezierCurveTo(r * 0.62, -r * 1.05, r * 1.25, -r * 0.05, 0, r * 0.85);
    c.fill();
  } else if (loai === "banh-rang") {
    c.rotate((lt || 0) * 0.7);
    for (let i = 0; i < 8; i++) {
      c.save(); c.rotate(i * Math.PI / 4); c.fillRect(-r * 0.16, -r, r * 0.32, r * 0.42); c.restore();
    }
    c.beginPath(); c.arc(0, 0, r * 0.68, 0, Math.PI * 2); c.fill();
    c.globalCompositeOperation = "destination-out";
    c.beginPath(); c.arc(0, 0, r * 0.3, 0, Math.PI * 2); c.fill();
  } else if (loai === "mui-ten") {
    c.beginPath();
    c.moveTo(-r, -r * 0.32); c.lineTo(r * 0.25, -r * 0.32); c.lineTo(r * 0.25, -r * 0.75);
    c.lineTo(r, 0); c.lineTo(r * 0.25, r * 0.75); c.lineTo(r * 0.25, r * 0.32);
    c.lineTo(-r, r * 0.32); c.closePath(); c.fill();
  } else if (loai === "den") {
    quangSang(0, -r * 0.1, r * 2.1, mau, 0.5);
    c.beginPath(); c.arc(0, -r * 0.15, r * 0.72, 0, Math.PI * 2); c.fill();
    c.fillRect(-r * 0.3, r * 0.5, r * 0.6, r * 0.42);
  } else if (loai === "la") {
    c.rotate(Math.sin((lt || 0) * 1.6) * 0.16);
    c.beginPath();
    c.moveTo(0, r);
    c.bezierCurveTo(-r * 1.1, r * 0.2, -r * 0.5, -r, r * 0.85, -r * 0.95);
    c.bezierCurveTo(r * 0.9, r * 0.1, r * 0.45, r * 0.8, 0, r);
    c.fill();
    c.strokeStyle = "rgba(255,255,255,0.65)"; c.lineWidth = r * 0.09; c.beginPath();
    c.moveTo(0, r * 0.9); c.quadraticCurveTo(r * 0.1, 0, r * 0.7, -r * 0.8); c.stroke();
  } else if (loai === "dong-ho") {
    c.lineWidth = r * 0.2; c.beginPath(); c.arc(0, 0, r * 0.85, 0, Math.PI * 2); c.stroke();
    c.lineCap = "round"; c.beginPath();
    c.moveTo(0, 0); c.lineTo(0, -r * 0.55);
    c.moveTo(0, 0);
    const a = (lt || 0) * 1.2; c.lineTo(Math.sin(a) * r * 0.68, -Math.cos(a) * r * 0.68);
    c.stroke();
  } else { // tui / mặc định: túi xách
    c.beginPath(); c.roundRect(-r * 0.85, -r * 0.35, r * 1.7, r * 1.25, r * 0.22); c.fill();
    c.lineWidth = r * 0.18; c.beginPath();
    c.arc(0, -r * 0.35, r * 0.45, Math.PI, 0); c.stroke();
  }
  c.restore();
}
// Chọn biểu tượng theo từ khóa nội dung (Việt, bỏ dấu để khớp).
function bieuTuongTheoChu(chu) {
  const s = boDau(chu);
  if (/tien|gia|chi phi|luong|von|lai|ngan sach|dong|vnd|usd|do la/.test(s)) return "dong-xu";
  if (/dien|nang luong|pin|sac|toc do|nhanh|set/.test(s)) return "tia";
  if (/tang|giam|so lieu|thong ke|phan tram|ty le|bieu do/.test(s)) return "bieu-do";
  if (/dia diem|noi|vung|tinh|thanh pho|ban do|duong/.test(s)) return "ghim";
  if (/suc khoe|tim|yeu|thich|nguoi/.test(s)) return "tim";
  if (/may|cong nghe|he thong|tu dong|robot|ai\b/.test(s)) return "banh-rang";
  if (/y tuong|sang tao|giai phap|hoc|kien thuc/.test(s)) return "den";
  if (/cay|la|rung|thien nhien|moi truong|xanh/.test(s)) return "la";
  if (/thoi gian|nam|thang|ngay|gio|lich/.test(s)) return "dong-ho";
  if (/mua|ban|hang|san pham|thi truong/.test(s)) return "tui";
  if (/tot nhat|hang dau|cham|danh gia|noi bat/.test(s)) return "sao";
  return "mui-ten";
}
// Nhân vật phẳng hai đoạn tay (chất Infographics Show): đầu, tóc, áo, tay vẫy/chỉ,
// mắt chớp, miệng nói theo lt. (x,y) = tâm bàn chân; cao = chiều cao px.
// o: {ao, da, toc, quan, tuThe: "vay"|"chi"|"cam"|"dung", huong: 1|-1, noi: bool}
function nhanVatPhang(x, y, cao, lt, alpha, o) {
  o = o || {};
  const ao = o.ao || "#2A9D8F", da = o.da || "#F2C49B", toc = o.toc || "#263238";
  const quan = o.quan || "#37474F", huong = o.huong || 1;
  const nhun = Math.sin(lt * 2.2) * cao * 0.006;
  const rDau = cao * 0.115, yDau = y - cao + rDau + nhun;
  const yVai = yDau + rDau * 1.15, yHong = y - cao * 0.42 + nhun;
  c.save(); c.globalAlpha *= alpha;
  // bóng oval dưới chân
  c.fillStyle = "rgba(0,0,0,0.18)";
  c.beginPath(); c.ellipse(x, y + 6, cao * 0.20, cao * 0.035, 0, 0, Math.PI * 2); c.fill();
  // chân + giày
  c.strokeStyle = quan; c.lineWidth = cao * 0.055; c.lineCap = "round";
  [-1, 1].forEach(function (s) {
    c.beginPath(); c.moveTo(x + s * cao * 0.055, yHong);
    c.lineTo(x + s * cao * 0.085, y - cao * 0.02); c.stroke();
    c.fillStyle = "#263238";
    c.beginPath(); c.ellipse(x + s * cao * 0.095 + huong * cao * 0.02, y,
      cao * 0.055, cao * 0.022, 0, 0, Math.PI * 2); c.fill();
  });
  // thân áo (hình thang bo góc)
  c.fillStyle = ao; c.beginPath();
  c.moveTo(x - cao * 0.13, yVai); c.lineTo(x + cao * 0.13, yVai);
  c.lineTo(x + cao * 0.16, yHong + cao * 0.03); c.lineTo(x - cao * 0.16, yHong + cao * 0.03);
  c.closePath(); c.fill();
  c.fillStyle = "rgba(255,255,255,0.16)";
  c.fillRect(x - cao * 0.13, yVai, cao * 0.07, yHong - yVai);
  // tay hai đoạn: vai -> khuỷu -> cổ tay, góc theo tư thế + nhịp
  function tay(s, gocVai, gocKhuyu) {
    const vx = x + s * cao * 0.125, vy = yVai + cao * 0.03;
    const d1 = cao * 0.17, d2 = cao * 0.155;
    const kx = vx + Math.sin(gocVai) * d1, ky = vy + Math.cos(gocVai) * d1;
    const cx2 = kx + Math.sin(gocVai + gocKhuyu) * d2;
    const cy2 = ky + Math.cos(gocVai + gocKhuyu) * d2;
    c.strokeStyle = ao; c.lineWidth = cao * 0.052;
    c.beginPath(); c.moveTo(vx, vy); c.lineTo(kx, ky); c.stroke();
    c.strokeStyle = da; c.lineWidth = cao * 0.042;
    c.beginPath(); c.moveTo(kx, ky); c.lineTo(cx2, cy2); c.stroke();
    c.fillStyle = da;
    c.beginPath(); c.arc(cx2, cy2, cao * 0.032, 0, Math.PI * 2); c.fill();
    return [cx2, cy2];
  }
  let tayChinh;
  if (o.tuThe === "vay") {
    tay(-huong, -huong * 0.35, -huong * 0.25);
    tayChinh = tay(huong, huong * (2.55 + Math.sin(lt * 6) * 0.28), huong * 0.35);
  } else if (o.tuThe === "chi") {
    tay(-huong, -huong * 0.3, -huong * 0.5);
    tayChinh = tay(huong, huong * (1.85 + Math.sin(lt * 2.4) * 0.07), huong * 0.12);
  } else if (o.tuThe === "cam") {
    tay(-huong, -huong * 0.85, -huong * 1.15);
    tayChinh = tay(huong, huong * 0.85, huong * 1.15);
  } else {
    tay(-1, -0.32 + Math.sin(lt * 2.2) * 0.05, -0.3);
    tayChinh = tay(1, 0.32 - Math.sin(lt * 2.2) * 0.05, 0.3);
  }
  // đầu + tóc + mặt
  c.fillStyle = da;
  c.beginPath(); c.arc(x, yDau, rDau, 0, Math.PI * 2); c.fill();
  c.fillStyle = toc; c.beginPath();
  c.arc(x, yDau - rDau * 0.18, rDau * 1.02, Math.PI * 1.02, Math.PI * 1.98);
  c.quadraticCurveTo(x, yDau - rDau * 0.62, x - rDau, yDau - rDau * 0.1);
  c.closePath(); c.fill();
  const chop = (lt % 3.4) > 3.28 ? 0.12 : 1;
  c.fillStyle = "#263238";
  [-1, 1].forEach(function (s) {
    c.beginPath();
    c.ellipse(x + s * rDau * 0.36 + huong * rDau * 0.08, yDau + rDau * 0.05,
      rDau * 0.09, rDau * 0.13 * chop, 0, 0, Math.PI * 2); c.fill();
  });
  const moMieng = o.noi ? (0.25 + Math.abs(Math.sin(lt * 7)) * 0.75) : 0.35;
  c.beginPath();
  c.ellipse(x + huong * rDau * 0.06, yDau + rDau * 0.48,
    rDau * 0.20, rDau * 0.16 * moMieng, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = "rgba(244,114,182,0.4)";
  [-1, 1].forEach(function (s) {
    c.beginPath(); c.arc(x + s * rDau * 0.62, yDau + rDau * 0.38, rDau * 0.17, 0, Math.PI * 2); c.fill();
  });
  c.restore();
  return tayChinh;
}
// Khung máy quay trôi nhẹ (camera drift) quanh tâm khung; gọi restore sau.
function mayQuayTroi(lt, alpha, bienDo) {
  const b = bienDo == null ? 1 : bienDo;
  c.save();
  const s = 1.015 + Math.sin(lt * 0.35) * 0.008 * b;
  c.translate(st.W / 2 + Math.sin(lt * 0.22) * 10 * b, st.H / 2 + Math.cos(lt * 0.18) * 8 * b);
  c.scale(s, s); c.translate(-st.W / 2, -st.H / 2);
}
// Tối góc khung (vignette) cho chiều sâu điện ảnh.
function toiGoc(alpha) {
  const g = c.createRadialGradient(st.W / 2, st.H / 2, st.H * 0.32, st.W / 2, st.H / 2, st.H * 0.78);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.34)");
  c.save(); c.globalAlpha *= alpha; c.fillStyle = g;
  c.fillRect(0, 0, st.W, st.H); c.restore();
}

// ===== Ảnh minh họa AI theo cảnh (chuẩn hình-trước, chữ hỗ trợ) =====
// canh.anhData: data URI ảnh đã nhúng lúc chuẩn bị (tự chứa, không phụ thuộc mạng).
const ANH_DA_TAI = {};
const POPUP_DA_TAI = {};
async function taiAnhCanh() {
  const ds = [];
  CANH.forEach(function (canh, i) {
    if (canh.anhData) {
      const img = new Image();
      img.src = canh.anhData;
      ANH_DA_TAI[i] = img;
      ds.push(img.decode ? img.decode().catch(function () {}) : Promise.resolve());
    }
    if (canh.popupData) {
      const img2 = new Image();
      img2.src = canh.popupData;
      POPUP_DA_TAI[i] = img2;
      ds.push(img2.decode ? img2.decode().catch(function () {}) : Promise.resolve());
    }
  });
  await Promise.all(ds);
}
// Vẽ ảnh phủ kín khung (cover) + Ken Burns theo canh.chuyenDongAnh.
// Mặc định zoom-in chậm, hướng lia luân phiên theo chỉ số cảnh.
function veAnhPhuKin(canh, idx, lt, alpha) {
  const img = ANH_DA_TAI[idx];
  if (!img || !img.naturalWidth) return false;
  const u = ease(clamp(lt / Math.max(0.1, canh.thoiLuong || 4), 0, 1));
  const cd = String(canh.chuyenDongAnh || "");
  let zoom = 1.08 + 0.20 * u, dx = 0, dy = 0;
  if (cd === "zoom-out" || cd === "thu-nho") zoom = 1.30 - 0.20 * u;
  else if (cd === "tinh") zoom = 1.0; // tĩnh thật: không cắt mép bản đồ/nhãn
  else if (cd.indexOf("pan") === 0 || cd.indexOf("lia") === 0) {
    zoom = 1.22;
    const huong = cd.indexOf("phai") >= 0 ? 1 : cd.indexOf("trai") >= 0 ? -1 : (idx % 2 ? 1 : -1);
    if (cd.indexOf("len") >= 0) dy = -0.05 * st.H * (u - 0.5);
    else if (cd.indexOf("xuong") >= 0) dy = 0.05 * st.H * (u - 0.5);
    else dx = huong * 0.10 * st.W * (u - 0.5);
  } else { dx = (idx % 2 ? 1 : -1) * 0.02 * st.W * (u - 0.5); }
  const tiLe = Math.max(st.W / img.naturalWidth, st.H / img.naturalHeight) * zoom;
  const w = img.naturalWidth * tiLe, h = img.naturalHeight * tiLe;
  c.save();
  c.globalAlpha *= clamp(alpha, 0, 1);
  c.drawImage(img, (st.W - w) / 2 + dx, (st.H - h) / 2 + dy, w, h);
  c.restore();
  return true;
}
// Lớp phủ tối dần: đậm ở đáy (vùng chữ), nhẹ ở đỉnh, giữa trong để ảnh là chính.
function vePhuToi(alpha, damDay) {
  const g = c.createLinearGradient(0, 0, 0, st.H);
  g.addColorStop(0, "rgba(6,10,20,0.38)");
  g.addColorStop(0.32, "rgba(6,10,20,0.05)");
  g.addColorStop(0.62, "rgba(6,10,20,0.28)");
  g.addColorStop(1, "rgba(6,10,20," + (damDay == null ? 0.82 : damDay) + ")");
  c.save(); c.globalAlpha *= clamp(alpha, 0, 1);
  c.fillStyle = g; c.fillRect(0, 0, st.W, st.H); c.restore();
}
function bongChu() { c.save(); c.shadowColor = "rgba(0,0,0,0.55)"; c.shadowBlur = 18; c.shadowOffsetY = 4; }
function hetBong() { c.restore(); }
// ===== Ngôn ngữ hình theo phân đoạn (sửa tận gốc 2026-12-30) =====
// Trước đây cảnh có ảnh luôn vẽ chung một bố cục (ảnh phủ khung + chữ đáy),
// phong cách chỉ đổi màu nhấn + nhãn. Nay mỗi phân đoạn chọn một ngôn ngữ
// hình nhìn khác thật qua HÌNH: dien-anh | ho-so | ap-phich | ban-do-that |
// tranh | chia-doi | zoom-chi-tiet | ket | dong-thoi-gian | cat-lop |
// bieu-do-cot | so-lon-do-hoa | trich-do-hoa | the-do-hoa.
// Không ghi HÌNH riêng: tự suy từ phong cách cảnh để kịch bản cũ cũng khác nhau.
function ngonNguHinh(canh) {
  const h = String(canh.hinh || "");
  const ds = ["dien-anh", "ho-so", "ap-phich", "ban-do-that", "tranh",
    "chia-doi", "zoom-chi-tiet", "dong-thoi-gian", "cat-lop", "bieu-do-cot",
    "so-lon-do-hoa", "trich-do-hoa", "the-do-hoa", "muc-diem-do",
    "ho-so-nghien-cuu", "poster-lop-dat", "vi-mo", "dia-y-khoa",
    "vat-ly-giot", "dien-anh-toi", "doodle", "vu-tru-vector", "poster-du-lieu"];
  if (ds.indexOf(h) >= 0) return h;
  if (h === "ket") return "ket";
  if (h === "trich") return canh.anhData ? "dien-anh" : "trich-do-hoa";
  if (h === "cot") return canh.anhData ? "dien-anh" : "bieu-do-cot";
  if (h === "so-lon") return canh.anhData ? "dien-anh" : "so-lon-do-hoa";
  if (h === "the") return canh.anhData ? "dien-anh" : "the-do-hoa";
  const pc = String(canh.phongCachGoc || canh.phongCachMau || "");
  if (/lemmino|ho-so|dossier|noir/.test(pc)) return "ho-so";
  if (/kinetic|ap-phich|poster|infographic/.test(pc)) return "ap-phich";
  if (/exploded|cat-lop|engineering|dang-cu/.test(pc)) return "zoom-chi-tiet";
  if (/heritage|tranh|architecture/.test(pc)) return "tranh";
  if (/ban-do|map|ancient/.test(pc) && canh.banDoThat) return "ban-do-that";
  return "dien-anh";
}
function veAnhVung(canh, idx, x, y, w, h, alpha, zoomThem, lt) {
  const img = ANH_DA_TAI[idx];
  if (!img || !img.naturalWidth) return false;
  const u = ease(clamp(lt / Math.max(0.1, canh.thoiLuong || 4), 0, 1));
  const zoom = (zoomThem || 1.06) + 0.10 * u;
  const tiLe = Math.max(w / img.naturalWidth, h / img.naturalHeight) * zoom;
  const iw = img.naturalWidth * tiLe, ih = img.naturalHeight * tiLe;
  c.save(); c.globalAlpha *= clamp(alpha, 0, 1);
  c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
  c.restore();
  return true;
}
function veChuLon(chu, x, y, rong, alpha, mau, coMax, can) {
  if (!chu) return y;
  const co = chonCo(chu, coMax || 72, 36, 800, rong, 3);
  return veChuDong(chu, x, y, { co: co, dam: 800, mau: mau || "#FFFFFF",
    rong: rong, maxDong: 3, alpha: alpha, caoDong: co * 1.16, can: can || "left" });
}
// Hồ sơ/tài liệu: nền giấy tối, ảnh đóng khung nghiêng nhẹ, dấu đỏ, chữ dưới.
function veHoSo(canh, idx, lt, alpha) {
  nenMau("#17130E", "#0D0B08", "rgba(255,220,170,0.05)");
  const safe = st.safe, nhan = "#C8402A";
  st.drawText("HỒ SƠ", safe.x, safe.y, { size: 30, weight: 800, family: FONT,
    color: "#D8C9A3", align: "left", baseline: "top", alpha: alpha, letterSpacing: 8 });
  const p = clamp(vao(lt, 0.1, 0.6), 0, 1);
  const fw = safe.w * 0.94, fh = st.H * 0.52;
  c.save();
  c.translate(st.W / 2, safe.y + 70 + fh / 2);
  c.rotate(-0.018 * p);
  c.globalAlpha *= alpha;
  c.fillStyle = "#EDE4CF"; c.fillRect(-fw / 2 - 18, -fh / 2 - 18, fw + 36, fh + 72);
  c.restore();
  veAnhVung(canh, idx, st.W / 2 - fw / 2, safe.y + 70, fw, fh, alpha, 1.05, lt);
  // Dấu tròn đỏ đóng chéo góc ảnh.
  c.save(); c.globalAlpha *= alpha * p;
  c.strokeStyle = nhan; c.lineWidth = 7;
  c.beginPath(); c.arc(safe.x + safe.w - 92, safe.y + 150, 74, 0, Math.PI * 2); c.stroke();
  st.drawText("1288", safe.x + safe.w - 92, safe.y + 150, { size: 44, weight: 800,
    family: FONT, color: nhan, align: "center", baseline: "middle", alpha: alpha * p });
  c.restore();
  veChuLon(String(canh.chu || ""), safe.x, safe.y + 110 + fh + 40, safe.w, alpha, "#F3EAD2", 68);
  veNguon(canh, alpha, "#D8C9A3", "left");
}
// Áp phích dữ liệu: khối màu lớn trên, chữ cực lớn, ảnh dải dưới.
function veApPhich(canh, idx, lt, alpha) {
  const nhan = MAU_NHAN || "#FFB340";
  c.save(); c.globalAlpha *= alpha; c.fillStyle = nhan;
  c.fillRect(0, 0, st.W, st.H * 0.42);
  // Họa tiết vòng đồng tâm + sọc chéo lấp khối màu (Wally: không khung trống).
  c.strokeStyle = "rgba(20,16,10,0.20)"; c.lineWidth = 10;
  for (let r = 90; r <= 560; r += 92) {
    c.beginPath(); c.arc(st.W * 0.94, st.H * 0.02, r, 0, Math.PI * 2); c.stroke();
  }
  c.strokeStyle = "rgba(255,255,255,0.28)"; c.lineWidth = 16;
  for (let i = -3; i < 9; i++) {
    c.beginPath(); c.moveTo(i * 190, st.H * 0.42); c.lineTo(i * 190 + 260, 0); c.stroke();
  }
  c.restore();
  veAnhVung(canh, idx, 0, st.H * 0.42, st.W, st.H * 0.58, alpha, 1.08, lt);
  const safe = st.safe;
  const chu = String(canh.chu || "");
  const co = chonCo(chu, 104, 48, 800, safe.w, 3);
  veChuDong(chu, safe.x, safe.y + 24, { co: co, dam: 800, mau: "#14100A",
    rong: safe.w, maxDong: 3, alpha: alpha, caoDong: co * 1.08 });
  if (canh.so) {
    const p = clamp(vao(lt, 0.25, 0.8), 0, 1);
    const chuSo = dinhDangSo(canh.so.giaTri * p) + (canh.so.donVi ? " " + canh.so.donVi : "");
    st.drawText(chuSo, safe.x, st.H * 0.42 - 196, { size: 168, weight: 800,
      family: FONT, color: "#14100A", align: "left", baseline: "top", alpha: alpha });
    if (canh.so.nhan) st.drawText(canh.so.nhan, safe.x + 6, st.H * 0.42 - 52,
      { size: 40, weight: 700, family: FONT, color: "rgba(20,16,10,0.85)",
        align: "left", baseline: "top", alpha: alpha, maxWidth: safe.w });
  }
  veNguon(canh, alpha, "#FFFFFF", "left");
}
// Bản đồ thật: ảnh dữ liệu thật hiện nguyên khung (contain), không zoom/cắt,
// không hạt sáng phủ lên; thanh tiêu đề trên, nguồn dưới. Phóng to địa phương
// thì bản đồ chiếm trọn vùng hình — KHÔNG gắn bản đồ nhỏ/inset phía dưới
// (Bom 2026-12-30). Bản đồ Việt Nam mặc định một màu thống nhất, đủ Hoàng Sa/
// Trường Sa/Phú Quốc nhãn; hai miền chỉ khi kịch bản khai BẢN-ĐỒ-CHIA-CẮT: co.
function veBanDoThat(canh, idx, lt, alpha) {
  nenMau("#0E2233", "#081826", "rgba(255,255,255,0.04)");
  const img = ANH_DA_TAI[idx], safe = st.safe;
  const y0 = st.H * 0.115, hMax = st.H * 0.775;
  if (img && img.naturalWidth) {
    const tiLe = Math.min(st.W / img.naturalWidth, hMax / img.naturalHeight);
    const w = img.naturalWidth * tiLe, h = img.naturalHeight * tiLe;
    const p = clamp(vao(lt, 0.05, 0.5), 0, 1);
    c.save(); c.globalAlpha *= alpha * p;
    c.drawImage(img, (st.W - w) / 2, y0 + (hMax - h) / 2, w, h);
    c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 4;
    c.strokeRect((st.W - w) / 2, y0 + (hMax - h) / 2, w, h);
    c.restore();
  }
  veChuLon(String(canh.chu || ""), safe.x, safe.y, safe.w, alpha, "#FFFFFF", 62);
  const nguonBd = String(canh.banDoThat || "");
  if (nguonBd) st.drawText("Bản đồ dữ liệu thật: " + nguonBd, safe.x, st.H * 0.902,
    { size: 31, weight: 700, family: FONT, color: "#BFE3FF", align: "left",
      baseline: "top", alpha: alpha * 0.97, maxWidth: safe.w });
  veNguon(canh, alpha, "#FFFFFF", "left");
}
// Tranh đóng khung bảo tàng: lề mat rộng, biển tên dưới giữa.
function veTranh(canh, idx, lt, alpha) {
  nenMau("#241A12", "#140E08", "rgba(255,215,160,0.05)");
  const safe = st.safe;
  const fw = safe.w * 0.92, fh = st.H * 0.66, fx = (st.W - fw) / 2, fy = safe.y + 30;
  c.save(); c.globalAlpha *= alpha;
  c.fillStyle = "#8A6A34"; c.fillRect(fx - 22, fy - 22, fw + 44, fh + 44);
  c.fillStyle = "#F1E7D0"; c.fillRect(fx - 10, fy - 10, fw + 20, fh + 20);
  c.restore();
  veAnhVung(canh, idx, fx, fy, fw, fh, alpha, 1.04, lt);
  const by = fy + fh + 64;
  c.save(); c.globalAlpha *= alpha; c.fillStyle = "#C9A227";
  const bw = safe.w * 0.8; c.fillRect((st.W - bw) / 2, by, bw, 108); c.restore();
  const chu = String(canh.chu || "");
  const co = chonCo(chu, 46, 30, 800, safe.w * 0.72, 2);
  veChuDong(chu, st.W / 2, by + 16, { co: co, dam: 800, mau: "#241A08",
    rong: safe.w * 0.72, maxDong: 2, alpha: alpha, caoDong: co * 1.14, can: "center" });
  veNguon(canh, alpha, "#E8DCC0", "center");
}
// Chia đôi: ảnh nửa trái toàn chiều cao, panel chữ phải.
function veChiaDoi(canh, idx, lt, alpha) {
  veAnhVung(canh, idx, 0, 0, st.W * 0.56, st.H, alpha, 1.10, lt);
  c.save(); c.globalAlpha *= alpha; c.fillStyle = "#12233F";
  c.fillRect(st.W * 0.56, 0, st.W * 0.44, st.H); c.restore();
  const x = st.W * 0.56 + 44, rong = st.W * 0.44 - 80;
  hop(x, st.H * 0.30, 64, 9, 4, MAU_NHAN || "#FFB340", alpha);
  veChuLon(String(canh.chu || ""), x, st.H * 0.30 + 36, rong, alpha, "#FFFFFF", 58);
  if (canh.the && canh.the.length) {
    let y = st.H * 0.58;
    canh.the.slice(0, 4).forEach(function (t) {
      const p2 = tachHai(t);
      veChuDong(p2[0], x, y, { co: 34, dam: 800, mau: MAU_NHAN || "#FFB340",
        rong: rong, maxDong: 2, alpha: alpha, caoDong: 40 });
      y += 86;
      if (p2[1]) { veChuDong(p2[1], x, y - 44, { co: 30, dam: 600,
        mau: "rgba(255,255,255,0.9)", rong: rong, maxDong: 2, alpha: alpha, caoDong: 36 }); y += 40; }
    });
  }
  veNguon(canh, alpha, "#FFFFFF", "left");
}
// Zoom chi tiết: phóng sâu vào ảnh + vòng kính lúp khoanh điểm nóng.
function veZoomChiTiet(canh, idx, lt, alpha) {
  veAnhVung(canh, idx, 0, 0, st.W, st.H, alpha, 1.85, lt);
  vePhuToi(alpha, 0.80);
  const safe = st.safe, nhan = MAU_NHAN || "#FFB340";
  const p = clamp(vao(lt, 0.2, 0.7), 0, 1);
  c.save(); c.globalAlpha *= alpha * p; c.strokeStyle = nhan; c.lineWidth = 8;
  c.setLineDash([26, 18]);
  c.beginPath(); c.arc(st.W * 0.62, st.H * 0.36, 190 * p, 0, Math.PI * 2); c.stroke();
  c.setLineDash([]);
  c.beginPath(); c.moveTo(st.W * 0.62 + 140, st.H * 0.36 + 140);
  c.lineTo(st.W * 0.62 + 250, st.H * 0.36 + 280); c.stroke();
  c.restore();
  veChuLon(String(canh.chu || ""), safe.x, safe.y + safe.h - 300, safe.w, alpha, "#FFFFFF", 72);
  veNguon(canh, alpha, "#FFFFFF", "left");
}
// Đồ họa không ảnh: dòng thời gian dọc từ THẺ (mốc | việc).
function veDongThoiGian(canh, idx, lt, alpha) {
  nenMau("#101E33", "#0A1424", "rgba(255,255,255,0.05)");
  halftone("rgba(255,255,255,0.12)", alpha * 0.5, 54, 6);
  const safe = st.safe, nhan = MAU_NHAN || "#FFB340";
  veChuLon(String(canh.chu || ""), safe.x, safe.y, safe.w, alpha, "#FFFFFF", 64);
  const moc = (canh.the && canh.the.length ? canh.the : []).slice(0, 5);
  const x = safe.x + 250, y0 = st.H * 0.27;
  const buoc = moc.length > 1 ? (st.H * 0.60) / (moc.length - 1) : 0;
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = "rgba(255,255,255,0.35)";
  c.lineWidth = 7; c.beginPath(); c.moveTo(x, y0 - 40);
  c.lineTo(x, y0 + buoc * Math.max(0, moc.length - 1) + 40); c.stroke(); c.restore();
  moc.forEach(function (t, i) {
    const p2 = tachHai(t), y = y0 + i * buoc;
    const p = clamp(vao(lt, 0.2 + i * 0.3, 0.5), 0, 1);
    hop(x + 34, y - 74, safe.w - 284, 148, 24, "rgba(255,255,255,0.09)", alpha * p);
    vienHop(x + 34, y - 74, safe.w - 284, 148, 24, mauMo(nhan, 0.65), 3, alpha * p);
    c.save(); c.globalAlpha *= alpha * p; c.fillStyle = nhan;
    c.beginPath(); c.arc(x, y, 20, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#101E33";
    st.drawText(String(i + 1), x, y, { size: 30, weight: 800, family: FONT,
      color: "#101E33", align: "center", baseline: "middle", alpha: alpha * p });
    c.restore();
    veChuDong(p2[0], safe.x, y - 58, { co: 36, dam: 800, mau: nhan,
      rong: 196, maxDong: 3, alpha: alpha * p, caoDong: 43, can: "right" });
    veChuDong(p2[1] || p2[0], x + 66, y - 52, { co: 42, dam: 700,
      mau: "#FFFFFF", rong: safe.w - 350, maxDong: 3, alpha: alpha * p, caoDong: 50 });
  });
  veNguon(canh, alpha, "#FFFFFF", "left");
}
// Mặt cắt kỹ thuật vẽ code: nước rút, cọc, thuyền mắc cạn (sơ đồ minh họa).
function veCatLop(canh, idx, lt, alpha) {
  nenMau("#DCE9E4", "#B9D2C8", "rgba(20,60,50,0.06)");
  const safe = st.safe;
  veChuLon(String(canh.chu || ""), safe.x, safe.y, safe.w, alpha, "#123B30", 62);
  const day = st.H * 0.78, matNuoc = st.H * (0.52 + 0.10 * clamp(vao(lt, 0.4, 2.2), 0, 1));
  c.save(); c.globalAlpha *= alpha;
  // Nắng + mây + chim xa cho lớp trời không trống.
  const gNang = c.createRadialGradient(st.W * 0.84, st.H * 0.20, 10, st.W * 0.84, st.H * 0.20, 240);
  gNang.addColorStop(0, "rgba(255,214,120,0.95)"); gNang.addColorStop(1, "rgba(255,214,120,0)");
  c.fillStyle = gNang; c.fillRect(0, 0, st.W, st.H * 0.5);
  c.fillStyle = "rgba(255,255,255,0.75)";
  [[0.18, 0.20, 150], [0.30, 0.17, 105], [0.62, 0.24, 120]].forEach(function (m) {
    c.beginPath(); c.ellipse(st.W * m[0], st.H * m[1], m[2], m[2] * 0.34, 0, 0, Math.PI * 2); c.fill();
  });
  c.strokeStyle = "rgba(18,59,48,0.55)"; c.lineWidth = 5; c.lineCap = "round";
  [[0.24, 0.30], [0.34, 0.27], [0.70, 0.31]].forEach(function (b) {
    c.beginPath();
    c.moveTo(st.W * b[0] - 34, st.H * b[1]);
    c.quadraticCurveTo(st.W * b[0] - 10, st.H * b[1] - 22, st.W * b[0], st.H * b[1]);
    c.quadraticCurveTo(st.W * b[0] + 10, st.H * b[1] - 22, st.W * b[0] + 34, st.H * b[1]);
    c.stroke();
  });
  // Bờ xa hai phía (núi/bãi bồi) cho sông có chiều sâu.
  c.fillStyle = "rgba(74,110,92,0.55)";
  c.beginPath(); c.moveTo(0, matNuoc + 6);
  c.quadraticCurveTo(st.W * 0.16, matNuoc - 130, st.W * 0.34, matNuoc + 6);
  c.closePath(); c.fill();
  c.beginPath(); c.moveTo(st.W, matNuoc + 6);
  c.quadraticCurveTo(st.W * 0.86, matNuoc - 100, st.W * 0.70, matNuoc + 6);
  c.closePath(); c.fill();
  // Đáy sông bùn có vân lớp đất.
  c.fillStyle = "#6B5636";
  c.beginPath(); c.moveTo(0, day);
  for (let x = 0; x <= st.W; x += 60) c.lineTo(x, day + Math.sin(x / 140) * 26);
  c.lineTo(st.W, st.H); c.lineTo(0, st.H); c.closePath(); c.fill();
  c.strokeStyle = "rgba(46,34,18,0.5)"; c.lineWidth = 5;
  [0.845, 0.895, 0.945].forEach(function (yy) {
    c.beginPath();
    for (let x = 0; x <= st.W; x += 60) {
      const y = st.H * yy + Math.sin(x / 150 + yy * 9) * 12;
      if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.stroke();
  });
  // Nước: thân nước chuyển sắc + sóng mặt + bọt quanh cọc.
  const gNuoc = c.createLinearGradient(0, matNuoc, 0, day);
  gNuoc.addColorStop(0, "rgba(64,150,190,0.62)");
  gNuoc.addColorStop(1, "rgba(24,86,128,0.78)");
  c.fillStyle = gNuoc; c.fillRect(0, matNuoc, st.W, day - matNuoc + 20);
  c.strokeStyle = "#1D6E96"; c.lineWidth = 7;
  c.beginPath();
  for (let x = 0; x <= st.W; x += 36) {
    const y = matNuoc + Math.sin(x / 64 + lt * 2.2) * 7;
    if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
  }
  c.stroke();
  c.strokeStyle = "rgba(255,255,255,0.5)"; c.lineWidth = 4;
  for (let i = 0; i < 7; i++) {
    const y = matNuoc + 46 + i * 44, x0 = (i * 173) % st.W;
    c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + 130, y); c.stroke();
  }
  // Cọc gỗ nghiêng đầu nhọn, chóp sắt sáng, bóng dưới nước.
  for (let i = 0; i < 9; i++) {
    const x = st.W * 0.12 + i * st.W * 0.095;
    const dinhY = day - 310 - (i % 3) * 48, dinhX = x + 78;
    c.strokeStyle = "rgba(30,20,10,0.35)"; c.lineWidth = 21; c.lineCap = "round";
    c.beginPath(); c.moveTo(x + 14, day + 66); c.lineTo(dinhX + 14, dinhY + 16); c.stroke();
    c.strokeStyle = "#3A2A18"; c.lineWidth = 18;
    c.beginPath(); c.moveTo(x, day + 62); c.lineTo(dinhX, dinhY + 26); c.stroke();
    c.fillStyle = "#241708";
    c.beginPath(); c.moveTo(dinhX - 13, dinhY + 34); c.lineTo(dinhX + 15, dinhY + 30);
    c.lineTo(dinhX + 7, dinhY - 26); c.closePath(); c.fill();
    c.fillStyle = "rgba(210,220,228,0.9)";
    c.beginPath(); c.moveTo(dinhX - 4, dinhY + 12); c.lineTo(dinhX + 11, dinhY + 10);
    c.lineTo(dinhX + 7, dinhY - 26); c.closePath(); c.fill();
    c.strokeStyle = "rgba(255,255,255,0.65)"; c.lineWidth = 4;
    c.beginPath(); c.ellipse(dinhX - 26, matNuoc + 12, 44, 10, 0, 0, Math.PI * 2); c.stroke();
  }
  // Thuyền mắc cạn: thân ván, mớn nước đứt nét, cột buồm, buồm, dây, người.
  c.save(); c.translate(st.W * 0.58, matNuoc - 58); c.rotate(0.10);
  c.fillStyle = "#4A3421";
  c.beginPath(); c.moveTo(-320, 0); c.quadraticCurveTo(0, 44, 320, 0);
  c.lineTo(226, 104); c.quadraticCurveTo(0, 140, -226, 104); c.closePath(); c.fill();
  c.strokeStyle = "rgba(20,12,6,0.65)"; c.lineWidth = 5;
  [-58, -18, 24, 64].forEach(function (yy) {
    c.beginPath(); c.moveTo(-300 + Math.abs(yy), yy + 62);
    c.quadraticCurveTo(0, yy + 96, 300 - Math.abs(yy), yy + 62); c.stroke();
  });
  c.fillStyle = "#6B4A2A"; c.fillRect(-320, -26, 640, 30);
  c.fillStyle = "#3A2A18"; c.fillRect(-14, -330, 26, 330);
  c.fillStyle = "#8A6A45";
  c.beginPath(); c.moveTo(14, -318); c.lineTo(228, -286); c.lineTo(196, -84); c.lineTo(14, -96);
  c.closePath(); c.fill();
  c.strokeStyle = "rgba(58,42,24,0.8)"; c.lineWidth = 4;
  [-250, -120, 40, 160].forEach(function (yy) {
    c.beginPath(); c.moveTo(14, yy); c.lineTo(210, yy + 26); c.stroke();
  });
  c.beginPath(); c.moveTo(0, -330); c.lineTo(-300, -20); c.stroke();
  c.beginPath(); c.moveTo(0, -330); c.lineTo(306, -16); c.stroke();
  c.fillStyle = "#241708";
  [[-190, -64], [-120, -70], [120, -66]].forEach(function (ng) {
    c.beginPath(); c.arc(ng[0], ng[1], 17, 0, Math.PI * 2); c.fill();
    c.fillRect(ng[0] - 11, ng[1] + 14, 22, 46);
  });
  c.restore();
  // Đường mớn nước + nhãn.
  c.strokeStyle = "#B42318"; c.lineWidth = 5; c.setLineDash([22, 16]);
  c.beginPath(); c.moveTo(0, matNuoc + 66); c.lineTo(st.W, matNuoc + 66); c.stroke();
  c.setLineDash([]);
  st.drawText("mớn nước", st.W - 44, matNuoc + 84, { size: 34, weight: 800,
    family: FONT, color: "#B42318", align: "right", baseline: "top", alpha: alpha });
  c.restore();
  const nhanDs = (canh.the || []).slice(0, 3);
  hop(safe.x - 14, st.H * 0.825, safe.w + 28, 52 * nhanDs.length + 36, 22, "rgba(255,255,255,0.92)", alpha);
  nhanDs.forEach(function (t, i) {
    const p2 = tachHai(t);
    st.drawText(p2[0] + (p2[1] ? ": " + p2[1] : ""), safe.x, st.H * 0.84 + i * 52,
      { size: 36, weight: 800, family: FONT, color: "#123B30", align: "left",
        baseline: "top", alpha: alpha, maxWidth: safe.w });
  });
  veNguon(canh, alpha, "#123B30", "left");
}
// Biểu đồ cột lớn trên nền màu (đồ họa dữ liệu, không ảnh).
function veBieuDoCot(canh, idx, lt, alpha) {
  nenMau(MAU_NEN || "#1B2A4A", "#0D1626", "rgba(255,255,255,0.05)");
  halftone("rgba(255,255,255,0.16)", alpha * 0.5, 52, 6);
  const safe = st.safe, nhan = MAU_NHAN || "#FFB340";
  veChuLon(String(canh.chu || ""), safe.x, safe.y, safe.w, alpha, "#FFFFFF", 64);
  const cot = (canh.cot || []).slice(0, 5);
  const max = Math.max.apply(null, cot.map(function (m) { return Math.abs(m.giaTri) || 0; }).concat([1]));
  const day = st.H * 0.82, caoMax = st.H * 0.42;
  const rongCot = Math.min(150, (safe.w - 40 * (cot.length - 1)) / Math.max(1, cot.length));
  cot.forEach(function (m, i) {
    const p = clamp(vao(lt, 0.3 + i * 0.3, 0.7), 0, 1);
    const h = caoMax * (Math.abs(m.giaTri) / max) * p;
    const x = safe.x + i * (rongCot + 40);
    hop(x, day - h, rongCot, h, 14, i === cot.length - 1 ? nhan : "rgba(255,255,255,0.75)", alpha);
    st.drawText(dinhDangSo(m.giaTri * p), x + rongCot / 2, day - h - 58,
      { size: 42, weight: 800, family: FONT, color: "#FFFFFF", align: "center",
        baseline: "top", alpha: alpha });
    veChuDong(m.ten, x - 10, day + 18, { co: 31, dam: 700, mau: "rgba(255,255,255,0.92)",
      rong: rongCot + 20, maxDong: 2, alpha: alpha, caoDong: 37, can: "center" });
  });
  veNguon(canh, alpha, "#FFFFFF", "left");
}
function veDoHoaKhac(canh, idx, lt, alpha, ngonNgu) {
  const safe = st.safe, nhan = MAU_NHAN || "#FFB340";
  if (ngonNgu === "so-lon-do-hoa") {
    nenMau("#3B2E5A", "#1D1733", "rgba(255,255,255,0.06)");
    halftone("rgba(255,255,255,0.14)", alpha * 0.5, 52, 6);
    c.save(); c.globalAlpha *= alpha;
    c.strokeStyle = mauMo(nhan, 0.45); c.lineWidth = 8;
    for (let r = 150; r <= 560; r += 102) {
      c.beginPath(); c.arc(st.W / 2, st.H * 0.55, r, 0, Math.PI * 2); c.stroke();
    }
    c.fillStyle = mauMo(nhan, 0.8);
    for (let i = 0; i < 9; i++) {
      const hCot = 60 + ((i * 67) % 190);
      c.fillRect(safe.x + i * (safe.w / 9) + 8, st.H * 0.90 - hCot, safe.w / 9 - 26, hCot);
    }
    c.restore();
    veChuLon(String(canh.chu || ""), safe.x, safe.y + 40, safe.w, alpha, "#FFFFFF", 66);
    if (canh.so) {
      const p = clamp(vao(lt, 0.25, 0.8), 0, 1);
      const laNam = /năm/i.test(canh.so.donVi || "") || (canh.so.giaTri >= 1000 && canh.so.giaTri <= 2100 && !canh.so.donVi);
      const chuSo = (laNam ? String(Math.round(canh.so.giaTri)) : dinhDangSo(canh.so.giaTri * p)) + (canh.so.donVi ? " " + canh.so.donVi : "");
      st.drawText(chuSo, st.W / 2, st.H * 0.42, { size: chonCo(chuSo, 210, 80, 800, safe.w, 1),
        weight: 800, family: FONT, color: nhan, align: "center", baseline: "top", alpha: alpha });
      if (canh.so.nhan) veChuDong(canh.so.nhan, st.W / 2, st.H * 0.42 + 250,
        { co: 42, dam: 700, mau: "#FFFFFF", rong: safe.w, maxDong: 2, alpha: alpha,
          caoDong: 50, can: "center" });
    }
  } else if (ngonNgu === "the-do-hoa") {
    nenMau("#0F2E2A", "#081B18", "rgba(255,255,255,0.05)");
    halftone("rgba(255,255,255,0.12)", alpha * 0.5, 54, 6);
    veChuLon(String(canh.chu || ""), safe.x, safe.y, safe.w, alpha, "#FFFFFF", 64);
    const the = (canh.the || []).slice(0, 4);
    const caoThe = the.length ? (st.H * 0.66) / the.length - 26 : 200;
    the.forEach(function (t, i) {
      const p2 = tachHai(t), y = st.H * 0.24 + i * (caoThe + 26);
      const p = clamp(vao(lt, 0.2 + i * 0.28, 0.5), 0, 1);
      hop(safe.x, y, safe.w, caoThe, 28, "rgba(255,255,255,0.10)", alpha * p);
      vienHop(safe.x, y, safe.w, caoThe, 28, mauMo(nhan, 0.8), 3, alpha * p);
      c.save(); c.globalAlpha *= alpha * p; c.fillStyle = nhan;
      c.beginPath(); c.arc(safe.x + 64, y + 72, 38, 0, Math.PI * 2); c.fill(); c.restore();
      st.drawText(String(i + 1), safe.x + 64, y + 72, { size: 44, weight: 800,
        family: FONT, color: "#0F2E2A", align: "center", baseline: "middle", alpha: alpha * p });
      veChuDong(p2[0], safe.x + 132, y + 34, { co: 48, dam: 800, mau: "#FFFFFF",
        rong: safe.w - 170, maxDong: 2, alpha: alpha * p, caoDong: 56 });
      if (p2[1]) veChuDong(p2[1], safe.x + 132, y + 34 + 62, { co: 40, dam: 600,
        mau: "rgba(255,255,255,0.92)", rong: safe.w - 170, maxDong: 3, alpha: alpha * p, caoDong: 48 });
    });
  } else { // trich-do-hoa
    nenMau("#1B2436", "#0D1322", "rgba(255,255,255,0.05)");
    halftone("rgba(255,255,255,0.13)", alpha * 0.55, 54, 6);
    c.save(); c.globalAlpha *= alpha;
    c.strokeStyle = mauMo(nhan, 0.4); c.lineWidth = 9;
    for (let r = 120; r <= 520; r += 100) {
      c.beginPath(); c.arc(st.W * 1.02, st.H * 0.94, r, 0, Math.PI * 2); c.stroke();
    }
    st.drawText("\u201C", safe.x - 8, st.H * 0.10, { size: 340, weight: 800,
      family: FONT, color: mauMo(nhan, 0.55), align: "left", baseline: "top", alpha: alpha });
    c.restore();
    hop(safe.x, st.H * 0.34, 12, st.H * 0.30, 6, nhan, alpha);
    const chu = String(canh.chu || "");
    const co = chonCo(chu, 84, 44, 800, safe.w - 70, 4);
    veChuDong(chu, safe.x + 52, st.H * 0.36, { co: co, dam: 800, mau: "#FFFFFF",
      rong: safe.w - 70, maxDong: 4, alpha: alpha, caoDong: co * 1.2 });
  }
  veNguon(canh, alpha, "#FFFFFF", "left");
}
// Ảnh thật popup góc nhỏ (Bom 2026-12-30 12:58): thẻ ảnh hiện đại trượt/nảy
// vào theo nhịp lời dẫn, viền trắng, credit nhỏ dưới thẻ, không full-frame,
// không che bản đồ/nhãn (cảnh bản đồ không dùng popup).
function vePopup(canh, idx, lt, alpha) {
  const img = POPUP_DA_TAI[idx];
  if (!img || !img.naturalWidth || canh.hinh === "ban-do-that") return;
  const p = clamp(vao(lt, 0.55, 0.55), 0, 1);
  if (p <= 0) return;
  const w = st.W * 0.42, h = w * img.naturalHeight / img.naturalWidth;
  const x = st.safe.x, y = st.safe.y + 96 - 46 * (1 - p);
  c.save();
  c.globalAlpha *= alpha * p;
  c.translate(x + w / 2, y + h / 2);
  c.rotate(-0.03 + 0.03 * p);
  const sc = 0.86 + 0.14 * p; c.scale(sc, sc);
  c.shadowColor = "rgba(0,0,0,0.5)"; c.shadowBlur = 28; c.shadowOffsetY = 10;
  c.fillStyle = "#FFFFFF"; c.fillRect(-w / 2 - 12, -h / 2 - 12, w + 24, h + 92);
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  c.drawImage(img, -w / 2, -h / 2, w, h);
  c.restore();
  const credit = String(canh.nguonPopup || "");
  if (credit) st.drawText(credit, x + 2, y + h + 20, { size: 30, weight: 700,
    family: FONT, color: "#222222", align: "left", baseline: "top",
    alpha: alpha * p, maxWidth: w + 8 });
}

// ===== Ngôn ngữ hình khoa học cảm giác (mẫu mùi đất sau mưa, cổng 4 Milo) =====
// Mỗi ngôn ngữ một bố cục/màu/chuyển động riêng, không dùng lại chuỗi Bạch Đằng
// (cat-lop cọc thuyền và ho-so dấu 1288 là của trận đánh, không dùng ở đây).
function veMucDiemDo(canh, idx, lt, alpha) { // dayone-docu-essay
  veAnhVung(canh, idx, 0, 0, st.W, st.H, alpha, 1.04, lt);
  const g = c.createLinearGradient(0, 0, st.W, st.H);
  g.addColorStop(0, "rgba(8,8,10,0.55)"); g.addColorStop(0.55, "rgba(8,8,10,0.12)");
  g.addColorStop(1, "rgba(8,8,10,0.88)");
  c.save(); c.globalAlpha *= alpha; c.fillStyle = g; c.fillRect(0, 0, st.W, st.H); c.restore();
  hatGiay(alpha * 0.5, lt);
  // Vệt mùi đỏ mảnh duy nhất cuộn lên theo nhịp.
  const p = clamp(vao(lt, 0.3, 1.4), 0, 1);
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#CF2D32"; c.lineWidth = 7;
  c.lineCap = "round"; c.shadowColor = "#CF2D32"; c.shadowBlur = 18;
  c.beginPath();
  for (let i = 0; i <= 60; i++) {
    const u = i / 60 * p;
    const x = st.W * 0.30 + Math.sin(u * 9 + lt * 1.4) * 90 * u;
    const y = st.H * 0.86 - u * st.H * 0.52;
    if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
  }
  c.stroke(); c.restore();
  hinhTron(st.W * 0.30, st.H * 0.86, 13, "#CF2D32", alpha);
  const safe = st.safe;
  veChuLon(String(canh.chu || ""), safe.x, safe.y + safe.h - 300, safe.w, alpha, "#DFDECD", 66);
  veNguon(canh, alpha, "#DFDECD", "left");
}
function veHoSoNghienCuu(canh, idx, lt, alpha) { // lemmino-noir-dossier
  nenMau("#1C1712", "#100D0A", "rgba(255,220,170,0.05)");
  const safe = st.safe, p = clamp(vao(lt, 0.15, 0.7), 0, 1);
  // Thẻ ảnh hồ sơ lệch phải, nghiêng nhẹ, trượt vào.
  const fw = safe.w * 0.86, fh = st.H * 0.50;
  const fx = st.W - fw - safe.x * 0.6 + (1 - p) * 160, fy = safe.y + 60;
  c.save(); c.globalAlpha *= alpha;
  c.translate(fx + fw / 2, fy + fh / 2); c.rotate(0.022);
  c.fillStyle = "#EDE4CF"; c.fillRect(-fw / 2 - 16, -fh / 2 - 16, fw + 32, fh + 96);
  c.restore();
  veAnhVung(canh, idx, fx, fy, fw, fh, alpha, 1.05, lt);
  // Ghim đỏ + sợi chỉ đỏ nối xuống thẻ ghi chú.
  hinhTron(fx + 60, fy + 54, 17, "#C8402A", alpha);
  c.save(); c.globalAlpha *= alpha * p; c.strokeStyle = "#C8402A"; c.lineWidth = 5;
  c.beginPath(); c.moveTo(fx + 60, fy + 54);
  c.quadraticCurveTo(safe.x + 120, fy + fh + 190, safe.x + 70, fy + fh + 300);
  c.stroke(); c.restore();
  hinhTron(safe.x + 70, fy + fh + 300, 13, "#C8402A", alpha);
  // Thẻ ghi chú giấy dưới trái.
  const ny = fy + fh + 330;
  hop(safe.x, ny, safe.w * 0.92, 300, 10, "#EDE4CF", alpha);
  veChuLon(String(canh.chu || ""), safe.x + 40, ny + 36, safe.w * 0.92 - 80, alpha, "#241A08", 58);
  if (canh.the && canh.the.length) {
    let y = ny + 190;
    canh.the.slice(0, 2).forEach(function (t) {
      const p2 = tachHai(t);
      veChuDong(p2[0] + (p2[1] ? ": " + p2[1] : ""), safe.x + 40, y,
        { co: 36, dam: 700, mau: "#5A4632", rong: safe.w * 0.92 - 80, maxDong: 1, alpha: alpha });
      y += 52;
    });
  }
  veNguon(canh, alpha, "#D8C9A3", "left");
}
function vePosterLopDat(canh, idx, lt, alpha) { // domain-knowledge-poster
  nenMau("#F3EAD2", "#EADFC2", "rgba(90,70,40,0.07)");
  const safe = st.safe;
  veChuLon(String(canh.chu || ""), safe.x, safe.y, safe.w, alpha, "#243014", 60);
  const iy = safe.y + 190, ih = st.H * 0.46;
  c.save(); c.globalAlpha *= alpha; c.fillStyle = "#FFFFFF";
  c.fillRect(safe.x - 14, iy - 14, safe.w + 28, ih + 28); c.restore();
  veAnhVung(canh, idx, safe.x, iy, safe.w, ih, alpha, 1.05, lt);
  // Vòng bút đỏ khoanh điểm nhấn trên poster.
  const p = clamp(vao(lt, 0.4, 0.8), 0, 1);
  c.save(); c.globalAlpha *= alpha * p; c.strokeStyle = "#E63B2E"; c.lineWidth = 8;
  c.beginPath(); c.ellipse(st.W * 0.62, iy + ih * 0.62, 170 * p, 120 * p, -0.25, 0, Math.PI * 2);
  c.stroke(); c.restore();
  // Ba dải lớp đất màu dưới, nhãn THẺ từng lớp mở dần.
  const mauLop = ["#7FB069", "#C98B4B", "#6B4A2A"];
  const the = (canh.the && canh.the.length ? canh.the : ["Lớp trên", "Lớp giữa", "Lớp sâu"]).slice(0, 3);
  let y = iy + ih + 70;
  the.forEach(function (t, i) {
    const p2 = clamp(vao(lt, 0.3 + i * 0.3, 0.6), 0, 1);
    hop(safe.x, y, safe.w * p2, 118, 16, mauLop[i], alpha);
    const ph = tachHai(t);
    veChuDong(ph[0] + (ph[1] ? " — " + ph[1] : ""), safe.x + 36, y + 32,
      { co: 42, dam: 800, mau: "#FFFFFF", rong: safe.w - 72, maxDong: 1, alpha: alpha * p2 });
    y += 138;
  });
  veNguon(canh, alpha, "#5A4632", "left");
}
function veViMo(canh, idx, lt, alpha) { // bio-cellular-micro
  nenMau("#06222B", "#04141B", "rgba(120,255,220,0.05)");
  const safe = st.safe, cx = st.W / 2, cy = st.H * 0.40, r = st.W * 0.44;
  quangSang(cx, cy, r * 1.5, "#1E7A6B", alpha);
  // Ảnh trong ống kính hiển vi tròn.
  const img = ANH_DA_TAI[idx];
  if (img && img.naturalWidth) {
    const u = ease(clamp(lt / Math.max(0.1, canh.thoiLuong || 4), 0, 1));
    const tiLe = Math.max((r * 2) / img.naturalWidth, (r * 2) / img.naturalHeight) * (1.08 + 0.12 * u);
    c.save(); c.globalAlpha *= alpha;
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.clip();
    c.drawImage(img, cx - img.naturalWidth * tiLe / 2, cy - img.naturalHeight * tiLe / 2,
      img.naturalWidth * tiLe, img.naturalHeight * tiLe);
    c.restore();
  }
  c.save(); c.globalAlpha *= alpha;
  c.strokeStyle = "rgba(190,255,235,0.9)"; c.lineWidth = 10;
  c.beginPath(); c.arc(cx, cy, r + 8, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = "rgba(120,220,200,0.35)"; c.lineWidth = 4;
  c.beginPath(); c.arc(cx, cy, r + 34, 0, Math.PI * 2); c.stroke();
  c.restore();
  hatBay(lt, 34, "#FFE9A8", alpha * 0.8, 4.5);
  // Đường dẫn nhãn từ ống kính xuống chữ.
  duongKe(cx + r * 0.55, cy + r * 0.78, safe.x + 90, st.H * 0.80, "rgba(190,255,235,0.8)", 4, alpha);
  hinhTron(cx + r * 0.55, cy + r * 0.78, 11, "#FFE9A8", alpha);
  veChuLon(String(canh.chu || ""), safe.x, st.H * 0.815, safe.w, alpha, "#E8FFF6", 62);
  veNguon(canh, alpha, "#BFE8DA", "left");
}
function veDiaYKhoa(canh, idx, lt, alpha) { // organ-physiology-anim
  nenMau("#213EB2", "#16296E", "rgba(255,255,255,0.05)");
  const safe = st.safe, cx = st.W / 2, cy = st.H * 0.34, r = st.W * 0.40;
  // Đĩa trắng mẫu vật.
  c.save(); c.globalAlpha *= alpha;
  c.shadowColor = "rgba(0,0,0,0.45)"; c.shadowBlur = 36; c.shadowOffsetY = 14;
  c.fillStyle = "#FFFFFF"; c.beginPath(); c.arc(cx, cy, r + 26, 0, Math.PI * 2); c.fill();
  c.restore();
  const img = ANH_DA_TAI[idx];
  if (img && img.naturalWidth) {
    const tiLe = Math.max((r * 2) / img.naturalWidth, (r * 2) / img.naturalHeight) * 1.06;
    c.save(); c.globalAlpha *= alpha;
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.clip();
    c.drawImage(img, cx - img.naturalWidth * tiLe / 2, cy - img.naturalHeight * tiLe / 2,
      img.naturalWidth * tiLe, img.naturalHeight * tiLe);
    c.restore();
  }
  // Đường tín hiệu khứu giác chạy quanh đĩa.
  const p = clamp(vao(lt, 0.3, 1.2), 0, 1);
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#FFD349"; c.lineWidth = 7;
  c.lineCap = "round"; c.setLineDash([4, 26]); c.lineDashOffset = -lt * 160;
  c.beginPath(); c.arc(cx, cy, r + 58, Math.PI * 0.75, Math.PI * (0.75 + 1.1 * p)); c.stroke();
  c.restore();
  veChuLon(String(canh.chu || ""), safe.x, st.H * 0.70, safe.w, alpha, "#FFFFFF", 62);
  if (canh.so) {
    const p2 = clamp(vao(lt, 0.25, 0.8), 0, 1);
    const chuSo = dinhDangSo(canh.so.giaTri * p2) + (canh.so.donVi ? " " + canh.so.donVi : "");
    st.drawText(chuSo, safe.x, st.H * 0.815, { size: 120, weight: 800, family: FONT,
      color: "#FFD349", align: "left", baseline: "top", alpha: alpha, maxWidth: safe.w });
    if (canh.so.nhan) veChuDong(canh.so.nhan, safe.x, st.H * 0.815 + 140,
      { co: 38, dam: 700, mau: "#FFFFFF", rong: safe.w, maxDong: 1, alpha: alpha });
  } else if (canh.the && canh.the.length) {
    let y = st.H * 0.815;
    canh.the.slice(0, 2).forEach(function (t) {
      const ph = tachHai(t);
      veChuDong(ph[0] + (ph[1] ? ": " + ph[1] : ""), safe.x, y,
        { co: 40, dam: 800, mau: "#FFD349", rong: safe.w, maxDong: 1, alpha: alpha });
      y += 58;
    });
  }
  veNguon(canh, alpha, "#FFFFFF", "left");
}
function veVatLyGiot(canh, idx, lt, alpha) { // intuitive-3d-physics, vẽ code
  nenMau("#05070D", "#05070D", null);
  const safe = st.safe, chu = String(canh.chu || "");
  const pha = /AEROSOL|PHUN/.test(chu) ? 3 : /BONG BÓNG/.test(chu) ? 2
    : /CHẠM|DẸT/.test(chu) ? 1 : 0;
  const matDat = st.H * 0.78;
  // Đất xốp mặt cắt dưới.
  c.save(); c.globalAlpha *= alpha;
  const gDat = c.createLinearGradient(0, matDat, 0, st.H);
  gDat.addColorStop(0, "#5A4230"); gDat.addColorStop(1, "#2E2015");
  c.fillStyle = gDat; c.fillRect(0, matDat, st.W, st.H - matDat);
  for (let i = 0; i < 90; i++) {
    const x = bam(i * 7 + 2) * st.W, y = matDat + 24 + bam(i * 11 + 5) * (st.H - matDat - 50);
    c.fillStyle = i % 3 ? "rgba(0,0,0,0.35)" : "rgba(255,214,150,0.28)";
    c.beginPath(); c.arc(x, y, 5 + bam(i * 13) * 15, 0, Math.PI * 2); c.fill();
  }
  c.restore();
  const cx = st.W / 2, u = clamp(lt / Math.max(0.1, canh.thoiLuong || 4), 0, 1);
  // Giọt nước theo pha: rơi -> dẹt -> bong bóng -> vỡ phun.
  let gy, rx, ry;
  if (pha === 0) { gy = st.H * (0.22 + 0.34 * ease(u)); rx = 260; ry = 370; }
  else if (pha === 1) { gy = matDat - 190 + 60 * ease(u); rx = 330 + 80 * ease(u); ry = 270 - 90 * ease(u); }
  else { gy = matDat - 260; rx = 390; ry = 280; }
  quangSang(cx, gy, 560, "#2563EB", alpha * 0.8);
  c.save(); c.globalAlpha *= alpha;
  const gGiot = c.createRadialGradient(cx - rx * 0.35, gy - ry * 0.4, 30, cx, gy, rx * 1.25);
  gGiot.addColorStop(0, "rgba(220,245,255,0.95)");
  gGiot.addColorStop(0.55, "rgba(110,190,255,0.55)");
  gGiot.addColorStop(1, "rgba(37,99,235,0.75)");
  c.fillStyle = gGiot;
  c.beginPath();
  if (pha === 0) { // hình giọt lệ
    c.moveTo(cx, gy - ry);
    c.bezierCurveTo(cx + rx, gy - ry * 0.1, cx + rx * 0.92, gy + ry * 0.75, cx, gy + ry * 0.82);
    c.bezierCurveTo(cx - rx * 0.92, gy + ry * 0.75, cx - rx, gy - ry * 0.1, cx, gy - ry);
  } else c.ellipse(cx, gy, rx, ry, 0, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 5; c.stroke();
  c.restore();
  // Bong bóng lao lên trong giọt (pha 2, 3).
  if (pha >= 2) {
    c.save(); c.globalAlpha *= alpha;
    for (let i = 0; i < 42; i++) {
      const toc = 0.25 + bam(i * 17) * 0.75;
      const bu = (bam(i * 23) + u * toc * 1.6) % 1;
      const x = cx + (bam(i * 29) - 0.5) * rx * 1.35;
      const y = gy + ry * 0.85 - bu * ry * 1.8;
      const r = 7 + bam(i * 31) * 20;
      c.strokeStyle = "rgba(255,255,255,0.9)"; c.lineWidth = 3.5;
      c.fillStyle = "rgba(255,255,255,0.22)";
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.stroke();
    }
    c.restore();
  }
  // Aerosol phun ở đỉnh + mũi tên vectơ (pha 3).
  if (pha === 3) {
    c.save(); c.globalAlpha *= alpha;
    for (let i = 0; i < 70; i++) {
      const goc = -Math.PI / 2 + (bam(i * 37) - 0.5) * 1.9;
      const dai = (120 + bam(i * 41) * 460) * ease(u);
      const x = cx + Math.cos(goc) * dai, y = gy - ry + Math.sin(goc) * dai;
      c.fillStyle = i % 3 ? "#FFD349" : "#7CFFB2";
      c.shadowColor = c.fillStyle; c.shadowBlur = 14;
      c.beginPath(); c.arc(x, y, 4 + bam(i * 43) * 8, 0, Math.PI * 2); c.fill();
    }
    c.shadowBlur = 0; c.strokeStyle = "#7CFFB2"; c.lineWidth = 8; c.lineCap = "round";
    [[-0.75, -1], [0, -1.25], [0.75, -1]].forEach(function (v) {
      const x2 = cx + v[0] * 330 * ease(u), y2 = gy - ry + v[1] * 300 * ease(u);
      c.beginPath(); c.moveTo(cx, gy - ry + 30); c.lineTo(x2, y2); c.stroke();
      c.beginPath(); c.moveTo(x2, y2);
      c.lineTo(x2 - 26, y2 + 40); c.lineTo(x2 + 26, y2 + 40); c.closePath();
      c.fillStyle = "#7CFFB2"; c.fill();
    });
    c.restore();
  }
  // Mũi tên trọng lực khi giọt rơi.
  if (pha === 0) {
    c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#EF4444"; c.lineWidth = 9;
    c.lineCap = "round";
    c.beginPath(); c.moveTo(cx + 300, gy - 260); c.lineTo(cx + 300, gy - 60); c.stroke();
    c.fillStyle = "#EF4444";
    c.beginPath(); c.moveTo(cx + 300, gy - 20); c.lineTo(cx + 268, gy - 76);
    c.lineTo(cx + 332, gy - 76); c.closePath(); c.fill();
    c.restore();
  }
  veChuLon(chu, safe.x, safe.y, safe.w, alpha, "#FFFFFF", 62);
  veNguon(canh, alpha, "#BFD8FF", "left");
}
function veDienAnhToi(canh, idx, lt, alpha) { // billion-dark-cinema
  veAnhVung(canh, idx, 0, 0, st.W, st.H, alpha, 1.03, lt);
  const g = c.createLinearGradient(0, 0, st.W, 0);
  g.addColorStop(0, "rgba(10,10,14,0.88)"); g.addColorStop(0.5, "rgba(10,10,14,0.25)");
  g.addColorStop(1, "rgba(10,10,14,0.65)");
  c.save(); c.globalAlpha *= alpha; c.fillStyle = g; c.fillRect(0, 0, st.W, st.H);
  const g2 = c.createLinearGradient(0, st.H * 0.55, 0, st.H);
  g2.addColorStop(0, "rgba(10,10,14,0)"); g2.addColorStop(1, "rgba(10,10,14,0.92)");
  c.fillStyle = g2; c.fillRect(0, 0, st.W, st.H); c.restore();
  hatGiay(alpha * 0.45, lt);
  const safe = st.safe;
  hop(safe.x, safe.y + safe.h - 330, 84, 7, 3, "#C9A227", alpha);
  veChuLon(String(canh.chu || ""), safe.x, safe.y + safe.h - 300, safe.w, alpha, "#F5EFE0", 70);
  veNguon(canh, alpha, "#E8DCC0", "left");
}
function veDoodle(canh, idx, lt, alpha) { // casually-minimal-doodle
  nenMau("#FFFDF6", "#FFF6E6", null);
  const safe = st.safe;
  const fw = safe.w * 0.94, fh = st.H * 0.62, fx = (st.W - fw) / 2, fy = safe.y + 40;
  veAnhVung(canh, idx, fx, fy, fw, fh, alpha, 1.02, lt);
  // Khung vẽ tay lượn sóng quanh ảnh.
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#141414"; c.lineWidth = 7;
  c.lineCap = "round"; c.beginPath();
  const buoc = 46;
  for (let x = fx; x <= fx + fw; x += buoc) {
    const y = fy + Math.sin(x / 57 + idx) * 5;
    if (x === fx) c.moveTo(x, y); else c.lineTo(x, y);
  }
  for (let y = fy; y <= fy + fh; y += buoc) c.lineTo(fx + fw + Math.sin(y / 61) * 5, y);
  for (let x = fx + fw; x >= fx; x -= buoc) c.lineTo(x, fy + fh + Math.sin(x / 53) * 5);
  for (let y = fy + fh; y >= fy; y -= buoc) c.lineTo(fx + Math.sin(y / 59) * 5, y);
  c.closePath(); c.stroke(); c.restore();
  hinhTron(fx + fw - 40, fy + 44, 15, "#F40000", alpha);
  veChuLon(String(canh.chu || ""), safe.x, fy + fh + 90, safe.w, alpha, "#141414", 64);
  veNguon(canh, alpha, "#555555", "left");
}
function veVuTruVector(canh, idx, lt, alpha) { // kurzgesagt-cosmos
  veAnhVung(canh, idx, 0, 0, st.W, st.H, alpha, 1.05, lt);
  quangSang(st.W / 2, st.H * 0.42, st.W * 0.75, "#78EBF9", alpha * 0.55);
  hatBay(lt, 40, "#FFFFFF", alpha * 0.75, 4);
  const safe = st.safe, chu = String(canh.chu || "");
  if (chu) {
    const p = clamp(vao(lt, 0.25, 0.7), 0, 1);
    const co = chonCo(chu, 58, 36, 800, safe.w - 110, 2);
    const dong = ngatDong(chu, co, 800, safe.w - 110, 2);
    const cao = dong.length * co * 1.18 + 56;
    const y = safe.y + safe.h - cao - 70 + (1 - p) * 90;
    hop(safe.x + 20, y, safe.w - 40, cao, cao / 2, "rgba(10,34,54,0.88)", alpha * p);
    vienHop(safe.x + 20, y, safe.w - 40, cao, cao / 2, "#78EBF9", 4, alpha * p);
    veChuDong(chu, st.W / 2, y + 28, { co: co, dam: 800, mau: "#FFFFFF",
      rong: safe.w - 110, maxDong: 2, alpha: alpha * p, caoDong: co * 1.18, can: "center" });
  }
  veNguon(canh, alpha, "#FFFFFF", "left");
}

function vePosterDuLieu(canh, idx, lt, alpha) { // kinetic-data-poster
  nenMau("#3B2E5A", "#241A3E", "rgba(245,197,24,0.06)");
  const safe = st.safe;
  const iy = safe.y + 30, ih = st.H * 0.58;
  veAnhVung(canh, idx, safe.x, iy, safe.w, ih, alpha, 1.06, lt);
  vienHop(safe.x, iy, safe.w, ih, 18, "#F5C518", 6, alpha);
  // Vạch dữ liệu chạy dưới ảnh như ticker poster động.
  const p = clamp(vao(lt, 0.2, 0.9), 0, 1);
  hop(safe.x, iy + ih + 34, safe.w * p, 14, 7, "#F5C518", alpha);
  hop(safe.x, iy + ih + 62, safe.w * 0.62 * p, 14, 7, "#DC2626", alpha);
  veChuLon(String(canh.chu || ""), safe.x, iy + ih + 110, safe.w, alpha, "#FFFFFF", 66);
  if (canh.so) {
    const p2 = clamp(vao(lt, 0.3, 0.9), 0, 1);
    st.drawText(dinhDangSo(canh.so.giaTri * p2) + (canh.so.donVi ? " " + canh.so.donVi : ""),
      safe.x, iy + ih + 240, { size: 104, weight: 800, family: FONT, color: "#F5C518",
      align: "left", baseline: "top", alpha: alpha, maxWidth: safe.w });
    if (canh.so.nhan) veChuDong(canh.so.nhan, safe.x, iy + ih + 362,
      { co: 38, dam: 700, mau: "#FFFFFF", rong: safe.w, maxDong: 1, alpha: alpha });
  }
  veNguon(canh, alpha, "#E8E0FF", "left");
}
function veTheoNgonNgu(canh, idx, lt, alpha) {
  const nn = ngonNguHinh(canh);
  if (nn === "dong-thoi-gian") return veDongThoiGian(canh, idx, lt, alpha);
  if (nn === "cat-lop") return veCatLop(canh, idx, lt, alpha);
  if (nn === "bieu-do-cot") return veBieuDoCot(canh, idx, lt, alpha);
  if (nn === "so-lon-do-hoa" || nn === "the-do-hoa" || nn === "trich-do-hoa")
    return veDoHoaKhac(canh, idx, lt, alpha, nn);
  if (nn === "vat-ly-giot") return veVatLyGiot(canh, idx, lt, alpha);
  if (!canh.anhData) return veDoHoaKhac(canh, idx, lt, alpha, "trich-do-hoa");
  if (nn === "ho-so") return veHoSo(canh, idx, lt, alpha);
  if (nn === "ap-phich") return veApPhich(canh, idx, lt, alpha);
  if (nn === "ban-do-that") return veBanDoThat(canh, idx, lt, alpha);
  if (nn === "tranh") return veTranh(canh, idx, lt, alpha);
  if (nn === "chia-doi") return veChiaDoi(canh, idx, lt, alpha);
  if (nn === "zoom-chi-tiet") return veZoomChiTiet(canh, idx, lt, alpha);
  if (nn === "muc-diem-do") return veMucDiemDo(canh, idx, lt, alpha);
  if (nn === "ho-so-nghien-cuu") return veHoSoNghienCuu(canh, idx, lt, alpha);
  if (nn === "poster-lop-dat") return vePosterLopDat(canh, idx, lt, alpha);
  if (nn === "vi-mo") return veViMo(canh, idx, lt, alpha);
  if (nn === "dia-y-khoa") return veDiaYKhoa(canh, idx, lt, alpha);
  if (nn === "dien-anh-toi") return veDienAnhToi(canh, idx, lt, alpha);
  if (nn === "doodle") return veDoodle(canh, idx, lt, alpha);
  if (nn === "vu-tru-vector") return veVuTruVector(canh, idx, lt, alpha);
  if (nn === "poster-du-lieu") return vePosterDuLieu(canh, idx, lt, alpha);
  return veCanhAnh(canh, idx, lt, alpha); // dien-anh / ket: điện ảnh phủ khung
}

// Cảnh có ảnh: ảnh chiếm toàn khung, chữ/số/thẻ/cột chỉ là lớp hỗ trợ ở đáy.
// Biến thể theo canh.hinh: toan-canh | so-lon | the | trich | cot | ket;
// không ghi thì tự chọn theo dữ liệu cảnh (SỐ -> so-lon, CỘT -> cot, THẺ -> the).
function veCanhAnh(canh, idx, lt, alpha) {
  if (!veAnhPhuKin(canh, idx, lt, alpha)) {
    nenMau(MAU_NEN || "#101828", "#0B1220", "rgba(255,255,255,0.05)");
  }
  const bienThe = canh.hinh && ["toan-canh", "so-lon", "the", "trich", "cot", "ket", "lang-kinh"].indexOf(canh.hinh) >= 0
    ? canh.hinh
    : (canh.cot && canh.cot.length ? "cot" : canh.so ? "so-lon"
      : (canh.the && canh.the.length ? "the" : "toan-canh"));
  vePhuToi(alpha, bienThe === "trich" ? 0.55 : 0.84);
  veQuetSang(lt, alpha);
  veHatSang(idx, lt, alpha, MAU_NHAN || "#FFE9B8");
  if (bienThe === "lang-kinh")
    veLangKinh(st.W * 0.42, st.H * 0.34, st.isPortrait ? 190 : 150, lt, alpha);
  const safe = st.safe;
  const nhan = MAU_NHAN || "#FFB340";
  const pVao = vao(lt, 0.15, 0.6);
  const dich = 34 * (1 - clamp(pVao, 0, 1));
  const aChu = alpha * clamp(pVao, 0, 1);
  // Nhãn phong cách nhỏ ở đỉnh (nếu preset có tên).
  if (TEN_PHONG_CACH) veNhanPhongCach(safe.x, safe.y, alpha, "#FFFFFF", "left");
  const chu = String(canh.chu || "").trim();
  const yDay = safe.y + safe.h - 64; // chừa dòng nguồn ở đáy
  if (bienThe === "trich") {
    const co = chonCo(chu, st.isPortrait ? 76 : 64, 40, 800, safe.w, 4);
    const dong = ngatDong(chu, co, 800, safe.w, 4);
    const cao = dong.length * co * 1.22;
    hop(safe.x, st.H / 2 - cao / 2 - 46, 10, cao + 92, 5, nhan, aChu);
    bongChu();
    veChuDong(chu, safe.x + 44, st.H / 2 - cao / 2 + dich, {
      co: co, dam: 800, mau: "#FFFFFF", rong: safe.w - 44, maxDong: 4,
      alpha: aChu, caoDong: co * 1.22,
    });
    hetBong();
    veNguon(canh, alpha, "#FFFFFF", "left");
    return;
  }
  let y = yDay;
  // Thẻ / cột / số nằm trên tiêu đề, neo đáy.
  if (bienThe === "the" && canh.the && canh.the.length) {
    const the = canh.the.slice(0, 6).map(function (t) { return tachHai(t); });
    const soCot = st.isPortrait ? 2 : 3;
    const soHang = Math.ceil(the.length / soCot);
    const khe = 20, caoThe = 132;
    const rongThe = (safe.w - khe * (soCot - 1)) / soCot;
    const yTren = y - soHang * caoThe - (soHang - 1) * khe;
    the.forEach(function (t, i) {
      const x = safe.x + (i % soCot) * (rongThe + khe);
      const yy = yTren + Math.floor(i / soCot) * (caoThe + khe) + dich;
      const p = vao(lt, 0.3 + i * 0.13, 0.5);
      apDungVao(p, x + rongThe / 2, yy + caoThe / 2, i % 2 ? 1 : -1, 60);
      hop(x, yy, rongThe, caoThe, 24, "rgba(8,14,26,0.62)", alpha);
      vienHop(x, yy, rongThe, caoThe, 24, mauMo(nhan, 0.85), 3, alpha);
      const coT = chonCo(t[0], 40, 28, 800, rongThe - 44, 2);
      veChuDong(t[0], x + 22, yy + 20, { co: coT, dam: 800, mau: "#FFFFFF",
        rong: rongThe - 44, maxDong: 2, alpha: alpha, caoDong: coT * 1.14 });
      if (t[1]) veChuDong(t[1], x + 22, yy + caoThe - 52, { co: 29, dam: 600,
        mau: "rgba(255,255,255,0.88)", rong: rongThe - 44, maxDong: 1, alpha: alpha });
      c.restore();
    });
    y = yTren - 34;
  } else if (bienThe === "cot" && canh.cot && canh.cot.length) {
    const cot = canh.cot.slice(0, 6);
    const max = Math.max.apply(null, cot.map(function (m) { return Math.abs(m.giaTri) || 0; }).concat([1]));
    const caoHang = 74;
    const yTren = y - cot.length * caoHang;
    cot.forEach(function (m, i) {
      const yy = yTren + i * caoHang + dich;
      const p = clamp(vao(lt, 0.3 + i * 0.14, 0.7), 0, 1);
      st.drawText(m.ten, safe.x, yy, { size: 34, weight: 800, family: FONT,
        color: "#FFFFFF", align: "left", baseline: "top", alpha: alpha, maxWidth: safe.w * 0.62 });
      const chuSo = dinhDangSo(m.giaTri * p) + (canh.donVi ? " " + canh.donVi : "");
      st.drawText(chuSo, safe.x + safe.w, yy, { size: 34, weight: 800, family: FONT,
        color: nhan, align: "right", baseline: "top", alpha: alpha });
      hop(safe.x, yy + 46, safe.w, 16, 8, "rgba(255,255,255,0.22)", alpha);
      hop(safe.x, yy + 46, Math.max(16, safe.w * (Math.abs(m.giaTri) / max) * p), 16, 8, nhan, alpha);
    });
    y = yTren - 30;
  } else if (bienThe === "so-lon" && canh.so) {
    const p = clamp(vao(lt, 0.2, 0.8), 0, 1);
    const chuSo = dinhDangSo(canh.so.giaTri * p) + (canh.so.donVi ? " " + canh.so.donVi : "");
    const co = chonCo(chuSo, st.isPortrait ? 168 : 140, 64, 800, safe.w, 1);
    bongChu();
    st.drawText(chuSo, safe.x, y - co + dich, { size: co, weight: 800, family: FONT,
      color: nhan, align: "left", baseline: "top", alpha: aChu, maxWidth: safe.w });
    hetBong();
    y = y - co - 16;
    if (canh.so.nhan) {
      veChuDong(canh.so.nhan, safe.x, y - 44 + dich, { co: 38, dam: 800,
        mau: "#FFFFFF", rong: safe.w, maxDong: 1, alpha: aChu });
      y = y - 62;
    }
  }
  if (chu) {
    const co = chonCo(chu, st.isPortrait ? 72 : 60, 38, 800, safe.w, 3);
    const dong = ngatDong(chu, co, 800, safe.w, 3);
    const cao = dong.length * co * 1.16;
    hop(safe.x, y - cao - 30 + dich, 72 * clamp(pVao, 0, 1), 9, 4, nhan, aChu);
    bongChu();
    veChuDong(chu, safe.x, y - cao + dich, { co: co, dam: 800, mau: "#FFFFFF",
      rong: safe.w, maxDong: 3, alpha: aChu, caoDong: co * 1.16 });
    hetBong();
  }
  veNguon(canh, alpha, "#FFFFFF", "left");
}

// Hạt sáng trôi xác định (không random): lớp hình sống trên ảnh tĩnh.
function veHatSang(idx, lt, alpha, mau) {
  c.save();
  for (let i = 0; i < 42; i++) {
    const hat = Math.sin(i * 127.1 + idx * 311.7) * 43758.5453;
    const rx = hat - Math.floor(hat);
    const hat2 = Math.sin(i * 269.5 + idx * 183.3) * 28001.8384;
    const ry = hat2 - Math.floor(hat2);
    const toc = 14 + rx * 30;
    const x = rx * st.W + Math.sin(lt * 0.7 + i) * 18;
    const y = ((ry * st.H - lt * toc) % st.H + st.H) % st.H;
    const r = 1.6 + rx * 3.4;
    const nhap = 0.35 + 0.65 * Math.abs(Math.sin(lt * 1.6 + i * 1.7));
    c.globalAlpha = clamp(alpha, 0, 1) * 0.5 * nhap;
    c.fillStyle = mau || "#FFE9B8";
    c.shadowColor = mau || "#FFE9B8"; c.shadowBlur = 12;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}
// Vệt sáng quét chéo chậm qua khung (ánh nắng/cinema), rất nhẹ.
function veQuetSang(lt, alpha) {
  const u = (lt % 6) / 6;
  const x = -st.W * 0.6 + u * st.W * 2.2;
  const g = c.createLinearGradient(x, 0, x + st.W * 0.55, st.H);
  g.addColorStop(0, "rgba(255,255,255,0)");
  g.addColorStop(0.5, "rgba(255,240,200,0.10)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  c.save(); c.globalAlpha *= clamp(alpha, 0, 1);
  c.fillStyle = g; c.fillRect(0, 0, st.W, st.H); c.restore();
}
// Lăng kính tách ánh sáng trắng thành 7 dải màu (ngữ pháp Kurzgesagt:
// vật neo + thí nghiệm, tia sáng là điểm dẫn mắt, rất ít chữ).
function veLangKinh(cx, cy, kich, lt, alpha) {
  const mauCauVong = ["#FF5770", "#FF8A3D", "#FFD349", "#56FFE8", "#3DA9FC", "#4361EE", "#ED278F"];
  const pBeam = clamp(vao(lt, 0.2, 0.7), 0, 1);
  const pFan = clamp(vao(lt, 0.75, 0.9), 0, 1);
  c.save(); c.globalAlpha *= clamp(alpha, 0, 1); c.lineCap = "round";
  // Tia trắng vào từ trái trên.
  const xVao = cx - kich * 2.6, yVao = cy - kich * 0.95;
  const xDiem = cx - kich * 0.18, yDiem = cy - kich * 0.12;
  const gTrang = c.createLinearGradient(xVao, yVao, xDiem, yDiem);
  gTrang.addColorStop(0, "rgba(255,255,255,0)");
  gTrang.addColorStop(1, "rgba(255,255,255,0.95)");
  c.strokeStyle = gTrang; c.lineWidth = kich * 0.13;
  c.shadowColor = "#FFFFFF"; c.shadowBlur = 34;
  c.beginPath(); c.moveTo(xVao, yVao);
  c.lineTo(xVao + (xDiem - xVao) * pBeam, yVao + (yDiem - yVao) * pBeam); c.stroke();
  // 7 dải màu tỏa ra phải, mở dần như quạt.
  mauCauVong.forEach(function (mau, i) {
    const goc = (-0.52 + i * 0.17) * pFan;
    const dai = kich * 3.1 * pFan;
    const xRa = cx + kich * 0.22, yRa = cy + kich * 0.05;
    c.strokeStyle = mau; c.lineWidth = kich * 0.085;
    c.shadowColor = mau; c.shadowBlur = 26;
    c.globalAlpha = clamp(alpha, 0, 1) * (0.55 + 0.45 * pFan);
    c.beginPath(); c.moveTo(xRa, yRa);
    c.lineTo(xRa + Math.cos(goc) * dai, yRa + Math.sin(goc) * dai + kich * 0.35 * pFan);
    c.stroke();
  });
  // Thân lăng kính tím nhạt, mặt sáng/tối không viền đen.
  c.globalAlpha = clamp(alpha, 0, 1); c.shadowBlur = 0;
  const pPrism = clamp(vao(lt, 0.05, 0.6), 0, 1);
  const nhapNho = Math.sin(lt * 2.2) * kich * 0.02;
  c.save();
  c.translate(cx, cy + nhapNho); c.scale(pPrism, pPrism);
  const gPrism = c.createLinearGradient(-kich, -kich, kich, kich);
  gPrism.addColorStop(0, "rgba(216,199,255,0.92)");
  gPrism.addColorStop(0.55, "rgba(150,130,230,0.78)");
  gPrism.addColorStop(1, "rgba(90,70,180,0.88)");
  c.fillStyle = gPrism;
  c.beginPath();
  c.moveTo(0, -kich); c.lineTo(kich * 0.92, kich * 0.78); c.lineTo(-kich * 0.92, kich * 0.78);
  c.closePath(); c.fill();
  c.fillStyle = "rgba(255,255,255,0.35)";
  c.beginPath();
  c.moveTo(0, -kich); c.lineTo(kich * 0.3, kich * 0.78); c.lineTo(-kich * 0.92, kich * 0.78);
  c.closePath(); c.fill();
  c.strokeStyle = "rgba(255,255,255,0.75)"; c.lineWidth = 4; c.stroke();
  c.restore();
  // Điểm sáng tại chỗ tia chạm lăng kính.
  c.globalAlpha = clamp(alpha, 0, 1) * pBeam;
  c.fillStyle = "#FFFFFF"; c.shadowColor = "#FFFFFF"; c.shadowBlur = 40;
  c.beginPath(); c.arc(xDiem, yDiem, kich * 0.09, 0, Math.PI * 2); c.fill();
  c.restore();
}

`;

export function taoTrangChung(data, { slug, tenMacDinh, nen, maVe, maVeTheoMau }) {
  const duLieu = JSON.stringify(data ?? {})
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  const tieuDe = thoatHtml(data?.ten || tenMacDinh);
  // Màu nền preset (nếu có) áp ngay cho khung trang, trước cả khi vẽ cảnh.
  const nenThuc = mauHopLe(data?.preset?.bangMau?.[0]) || nen;
  const cacMau = maVeTheoMau && Object.keys(maVeTheoMau).length
    ? maVeTheoMau : { [slug]: maVe };
  const maNhaMay = Object.entries(cacMau).map(([tenMau, ma]) =>
    `${JSON.stringify(tenMau)}: function () {\n${ma}\nreturn veCanh; }`).join(",\n");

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
  events: [], // không whoosh chuyển cảnh mặc định
});
st.meta.bgm = DATA.nhac;
st.meta.lang = "vi";
st.meta.voice = DATA.giong || "nam";
st.meta.narration = CANH.filter((canh) => String(canh.loiDan || "").trim())
  .map((canh) => ({ at: (canh.batDau || 0) + 0.35, text: canh.loiDan }));
${MA_PHU}
// Nhà máy hàm vẽ theo họ mẫu: tạo lại khi preset cảnh đổi để hằng màu
// trong mẫu đọc đúng preset của cảnh (trộn phong cách theo cảnh).
const NHA_MAY_VE = {
${maNhaMay}
};
const VE_CACHE = {};
function layHamVe(tenMau, preset) {
  const khoa = tenMau + "|" + JSON.stringify(preset || null);
  if (!VE_CACHE[khoa]) {
    apPreset(preset);
    VE_CACHE[khoa] = (NHA_MAY_VE[tenMau] || NHA_MAY_VE[${JSON.stringify(slug)}])();
  }
  return VE_CACHE[khoa];
}

await Promise.all([
  document.fonts.load('800 80px "Be Vietnam Pro"'),
  document.fonts.load('600 40px "Be Vietnam Pro"'),
]).catch(function () {});
await taiAnhCanh();

st.start(function (t) {
  if (!CANH.length) { nenMau(${JSON.stringify(nenThuc)}, ${JSON.stringify(nenThuc)}); return; }
  let idx = 0;
  for (let i = 0; i < CANH.length; i++) if (t >= (CANH[i].batDau || 0)) idx = i;
  const canh = CANH[idx];
  const lt = clamp(t - (canh.batDau || 0), 0, canh.thoiLuong || 0);
  // Chuyển cảnh đa dạng theo cảnh (Bom 2026-12-30), không dập khuôn mờ 0,3s:
  // cat-thang = cắt cứng, mo = mờ dần, lia-* = trượt ngang, zoom = phóng vào.
  // Độ dài chuyển cảnh cũng khác nhau theo kiểu.
  const kieu = String(canh.chuyenCanh || (idx === 0 ? "mo" : "cat-thang"));
  const daiChuyen = kieu === "mo" ? 0.5 : kieu === "zoom" || kieu === "phong" ? 0.45
    : kieu.indexOf("lia") === 0 ? 0.38 : 0;
  const u = daiChuyen ? ease(clamp(lt / daiChuyen, 0, 1)) : 1;
  let alpha = kieu === "mo" || kieu === "mo-dan" ? u : 1;
  apPreset(canh.preset || null);
  const ve = () => {
    // Ngôn ngữ hình theo phân đoạn: cảnh có ảnh KHÔNG còn chung một bố cục;
    // nhịp đồ họa (dòng thời gian/mặt cắt/biểu đồ) vẽ code, không cần ảnh.
    const nn = ngonNguHinh(canh);
    if (canh.anhData || ["dong-thoi-gian","cat-lop","bieu-do-cot","so-lon-do-hoa","the-do-hoa","trich-do-hoa","vat-ly-giot"].indexOf(nn) >= 0) {
      veTheoNgonNgu(canh, idx, lt, alpha); vePopup(canh, idx, lt, alpha); return;
    }
    const tenMau = canh.phongCachMau && NHA_MAY_VE[canh.phongCachMau]
      ? canh.phongCachMau : ${JSON.stringify(slug)};
    layHamVe(tenMau, canh.preset || null)(canh, idx, lt, alpha);
  };
  if (u < 1 && (kieu.indexOf("lia") === 0 || kieu === "zoom" || kieu === "phong")) {
    c.save();
    if (kieu === "zoom" || kieu === "phong") {
      const s = 1.14 - 0.14 * u;
      c.translate(st.W / 2, st.H / 2); c.scale(s, s); c.translate(-st.W / 2, -st.H / 2);
    } else {
      const huong = kieu === "lia-trai" ? -1 : 1;
      c.translate(huong * (1 - u) * st.W * 0.16, 0);
    }
    ve(); c.restore();
  } else ve();
});
</script>
</body>
</html>`;
}
