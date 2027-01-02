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
// Bom 2026-12-30 15:13: bỏ dòng chữ nguồn dưới video (mất thẩm mỹ).
// Bom 2026-12-30 16:03: xóa luôn chữ "Ảnh AI minh họa" khỏi video,
// không ghi ở bất kỳ góc nào; khai báo AI chỉ trong metadata/mô tả.
function veNguon(canh, alpha, mau, can) {
  return;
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
    "vat-ly-giot", "dien-anh-toi", "doodle", "vu-tru-vector", "poster-du-lieu",
    "dien-anh-song"];
  if (h === "minh-hoa-day-khung" || h === "nguyen-khung") return h;
  // ĐỘNG điện ảnh trên cảnh ảnh tự nâng lên dien-anh-song (kịch bản cũ).
  if (canh.anhData && (!h || h === "toan-canh" || h === "dien-anh") &&
      Array.isArray(canh.dong) && canh.dong.some(function (d) {
        return ["parallax-song", "tho-nhan-vat", "tien-canh-che", "canh-hoa",
          "quet-sang", "thanh-sang-thang-may", "nhap-nhay-den", "bui-sang",
          "cua-mo", "cua-dong", "den-bat", "den-tat"].indexOf(d) >= 0;
      })) return "dien-anh-song";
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
  const cd = String(canh.chuyenDongAnh || "");
  let zoom = (zoomThem || 1.06) + 0.17 * u, dx = 0, dy = 0;
  if (cd === "zoom-out" || cd === "thu-nho") zoom = (zoomThem || 1.06) + 0.20 - 0.17 * u;
  else if (cd.indexOf("pan") === 0 || cd.indexOf("lia") === 0) {
    zoom = (zoomThem || 1.06) + 0.16;
    const huong = cd.indexOf("phai") >= 0 ? 1 : cd.indexOf("trai") >= 0 ? -1 : (idx % 2 ? 1 : -1);
    dx = huong * w * 0.075 * (u - 0.5) * 2;
    dy = -h * 0.03 * (u - 0.5) * 2;
  } else dx = (idx % 2 ? 1 : -1) * w * 0.03 * (u - 0.5) * 2;
  const tiLe = Math.max(w / img.naturalWidth, h / img.naturalHeight) * zoom;
  const iw = img.naturalWidth * tiLe, ih = img.naturalHeight * tiLe;
  c.save(); c.globalAlpha *= clamp(alpha, 0, 1);
  c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.drawImage(img, x + (w - iw) / 2 + dx, y + (h - ih) / 2 + dy, iw, ih);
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
  // Chữ trên khối màu: khối tối (vd preset system-arch-iso #050505) phải chữ
  // sáng, không đen trên đen (lỗi nhịp 3 chip AI v2, 2026-12-30).
  const rgbNhan = hexRgb(nhan);
  const doSang = (0.299 * rgbNhan[0] + 0.587 * rgbNhan[1] + 0.114 * rgbNhan[2]) / 255;
  const mauChu = doSang < 0.45 ? "#FFFFFF" : "#14100A";
  const mauChuMo = doSang < 0.45 ? "rgba(255,255,255,0.85)" : "rgba(20,16,10,0.85)";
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
  veChuDong(chu, safe.x, safe.y + 24, { co: co, dam: 800, mau: mauChu,
    rong: safe.w, maxDong: 3, alpha: alpha, caoDong: co * 1.08 });
  if (canh.so) {
    const p = clamp(vao(lt, 0.25, 0.8), 0, 1);
    const chuSo = dinhDangSo(canh.so.giaTri * p) + (canh.so.donVi ? " " + canh.so.donVi : "");
    st.drawText(chuSo, safe.x, st.H * 0.42 - 196, { size: 168, weight: 800,
      family: FONT, color: mauChu, align: "left", baseline: "top", alpha: alpha });
    if (canh.so.nhan) st.drawText(canh.so.nhan, safe.x + 6, st.H * 0.42 - 52,
      { size: 40, weight: 700, family: FONT, color: mauChuMo,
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
  // Nguồn dữ liệu bản đồ ghi ở metadata, không vẽ lên khung (Bom 15:13).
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
    const nay = p >= 1 ? 1 + Math.sin(lt * 3.2 + i * 1.4) * 0.035 : easeBack(p);
    const h = caoMax * (Math.abs(m.giaTri) / max) * nay;
    const x = safe.x + i * (rongCot + 40);
    hop(x, day - h, rongCot, h, 14, i === cot.length - 1 ? nhan : "rgba(255,255,255,0.75)", alpha);
    st.drawText(dinhDangSo(m.giaTri * p), x + rongCot / 2, day - h - 58,
      { size: 42, weight: 800, family: FONT, color: "#FFFFFF", align: "center",
        baseline: "top", alpha: alpha });
    veChuDong(m.ten, x - 10, day + 18, { co: 40, dam: 700, mau: "rgba(255,255,255,0.92)",
      rong: rongCot + 20, maxDong: 2, alpha: alpha, caoDong: 37, can: "center" });
    // Mưa rơi trên từng cột: cột mưa nặng mưa dày, cột mưa nhẹ mưa thưa;
    // aerosol bốc lên từ đỉnh cột tỉ lệ chiều cao cột (dữ liệu sống).
    const mucMua = [0.35, 0.65, 1][i] || 0.6;
    c.save(); c.lineCap = "round";
    const soHat = Math.round(16 + mucMua * 42);
    for (let j = 0; j < soHat; j++) {
      const hx = x + bam(i * 307 + j * 13) * rongCot;
      const hy = st.H * 0.24 + ((bam(i * 311 + j * 17) * (day - h - st.H * 0.24)
        + lt * (900 + mucMua * 900)) % Math.max(60, day - h - st.H * 0.24));
      c.globalAlpha = alpha * 0.75; c.strokeStyle = "#BDEBFF"; c.lineWidth = 3.4;
      c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx - 7, hy + 40); c.stroke();
    }
    const soAero = Math.round(6 + (Math.abs(m.giaTri) / max) * 30);
    for (let j = 0; j < soAero; j++) {
      const chuKy = 1.1 + bam(i * 313 + j * 19) * 0.9;
      const bu = ((lt / chuKy) + bam(i * 317 + j * 23)) % 1;
      const hx = x + rongCot / 2 + Math.sin(bu * 9 + j) * rongCot * 0.42;
      const hy = day - h - 70 - bu * 330;
      c.globalAlpha = alpha * (1 - bu);
      c.fillStyle = "#FFD349"; c.shadowColor = "#FFD349"; c.shadowBlur = 12;
      c.beginPath(); c.arc(hx, hy, 4.5 + bam(j * 29 + i) * 6, 0, Math.PI * 2); c.fill();
    }
    c.restore();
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
  c.fillStyle = "#FFFFFF"; c.fillRect(-w / 2 - 12, -h / 2 - 12, w + 24, h + 24);
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  c.drawImage(img, -w / 2, -h / 2, w, h);
  c.restore();
  // Credit ảnh thật popup ghi ở metadata, không vẽ lên khung (Bom 15:13).
}

// ===== Ngôn ngữ hình khoa học cảm giác (mẫu mùi đất sau mưa, cổng 4 Milo) =====
// Mỗi ngôn ngữ một bố cục/màu/chuyển động riêng, không dùng lại chuỗi Bạch Đằng
// (cat-lop cọc thuyền và ho-so dấu 1288 là của trận đánh, không dùng ở đây).
function veMucDiemDo(canh, idx, lt, alpha) { // dayone-docu-essay
  // Milo: tránh lặp vệt đỏ/nền tối/chữ dưới; mỗi nhịp đổi vị trí chữ, màu
  // vệt mùi, làm rõ sân đất bằng vòng sóng giọt chạm + vệt ướt quét qua đất.
  const bien = idx % 4;
  veAnhVung(canh, idx, 0, 0, st.W, st.H, alpha, 1.04, lt);
  const g = c.createLinearGradient(0, 0, st.W, st.H);
  g.addColorStop(0, "rgba(8,8,10,0.42)"); g.addColorStop(0.55, "rgba(8,8,10,0.04)");
  g.addColorStop(1, "rgba(8,8,10,0.62)");
  c.save(); c.globalAlpha *= alpha; c.fillStyle = g; c.fillRect(0, 0, st.W, st.H); c.restore();
  hatGiay(alpha * 0.4, lt);
  // Vệt ướt lan trên sân đất theo nhịp lời dẫn.
  const u = clamp(lt / Math.max(0.1, canh.thoiLuong || 4), 0, 1);
  c.save(); c.globalAlpha *= alpha * 0.35;
  const gUot = c.createLinearGradient(0, st.H * 0.62, 0, st.H);
  gUot.addColorStop(0, "rgba(90,160,220,0)");
  gUot.addColorStop(1, "rgba(90,160,220,0.55)");
  c.fillStyle = gUot;
  c.fillRect(0, st.H * (0.94 - 0.32 * u), st.W, st.H * 0.4);
  c.restore();
  // Vòng sóng lớn giọt chạm sân ở tiền cảnh.
  c.save();
  for (let i = 0; i < 12; i++) {
    const chuKy = 0.8 + bam(i * 241) * 0.7;
    const bu = ((lt / chuKy) + bam(i * 251 + 3)) % 1;
    const x = bam(i * 257 + 5) * st.W, y = st.H * (0.80 + bam(i * 263) * 0.15);
    c.globalAlpha = alpha * (1 - bu) * 0.9;
    c.strokeStyle = "#CFEFFF"; c.lineWidth = 4;
    c.beginPath(); c.ellipse(x, y, 16 + bu * 110, 4 + bu * 26, 0, 0, Math.PI * 2); c.stroke();
  }
  c.restore();
  // Vệt mùi mảnh, đổi màu/vị trí từng nhịp, không đóng đinh vệt đỏ.
  const mauVet = ["#FFD349", "#7CFFB2", "#FF9E7A", "#CF2D32"][bien];
  const xVet = st.W * [0.30, 0.68, 0.42, 0.58][bien];
  const p = clamp(vao(lt, 0.3, 1.4), 0, 1);
  c.save(); c.globalAlpha *= alpha * 0.9; c.strokeStyle = mauVet; c.lineWidth = 6;
  c.lineCap = "round"; c.shadowColor = mauVet; c.shadowBlur = 16;
  c.setLineDash([30, 26]); c.lineDashOffset = -lt * 240;
  c.beginPath();
  for (let i = 0; i <= 60; i++) {
    const uu = i / 60 * p;
    const x = xVet + Math.sin(uu * 9 + lt * 1.6) * 92 * uu;
    const y = st.H * 0.86 - uu * st.H * 0.54;
    if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
  }
  c.stroke(); c.setLineDash([]); c.restore();
  hinhTron(xVet, st.H * 0.86, 13, mauVet, alpha);
  const safe = st.safe;
  const viTriChu = [
    [safe.x, safe.y + safe.h - 300, "left"],
    [safe.x, safe.y + 30, "left"],
    [safe.x, safe.y + safe.h - 300, "right"],
    [safe.x, safe.y + safe.h * 0.42, "left"],
  ][bien];
  veChuLon(String(canh.chu || ""), viTriChu[2] === "right" ? safe.x + safe.w : viTriChu[0],
    viTriChu[1], safe.w, alpha, "#DFDECD", 66, viTriChu[2]);
  veNguon(canh, alpha, "#DFDECD", "left");
}
function veHoSoNghienCuu(canh, idx, lt, alpha) { // lemmino-noir-dossier
  // Milo: hồ sơ phải ra chất tài liệu, không thành tranh thẻ; thêm dấu lưu
  // trữ, dòng kẻ giấy, kính lúp chạy, mốc thời gian, đổi phía thẻ từng nhịp.
  // Không popup ảnh Bear/Thomas: ảnh CSIRO chưa rõ quyền dùng lại.
  nenMau("#1C1712", "#100D0A", "rgba(255,220,170,0.05)");
  const safe = st.safe, p = clamp(vao(lt, 0.15, 0.7), 0, 1);
  const bien = idx % 4, benPhai = bien % 2 === 0;
  // Dòng kẻ giấy lưu trữ mờ phía sau.
  c.save(); c.globalAlpha *= alpha * 0.16; c.strokeStyle = "#EDE4CF"; c.lineWidth = 2;
  for (let y = 140; y < st.H - 120; y += 72) {
    c.beginPath(); c.moveTo(48, y); c.lineTo(st.W - 48, y); c.stroke();
  }
  c.restore();
  const fw = safe.w * 0.84, fh = st.H * 0.48;
  const fx = benPhai ? st.W - fw - safe.x * 0.6 + (1 - p) * 160
    : safe.x * 0.6 - (1 - p) * 160;
  const fy = safe.y + 70;
  c.save(); c.globalAlpha *= alpha;
  c.translate(fx + fw / 2, fy + fh / 2); c.rotate(benPhai ? 0.022 : -0.022);
  c.fillStyle = "#EDE4CF"; c.fillRect(-fw / 2 - 16, -fh / 2 - 16, fw + 32, fh + 96);
  // Băng dính góc ảnh.
  c.fillStyle = "rgba(230,214,170,0.85)";
  c.save(); c.translate(-fw / 2 + 60, -fh / 2 - 10); c.rotate(-0.6);
  c.fillRect(-90, -24, 180, 48); c.restore();
  c.save(); c.translate(fw / 2 - 60, -fh / 2 - 10); c.rotate(0.6);
  c.fillRect(-90, -24, 180, 48); c.restore();
  c.restore();
  veAnhVung(canh, idx, fx, fy, fw, fh, alpha, 1.05, lt);
  // Kính lúp chạy rà soát hồ sơ theo lời dẫn.
  const lx = fx + fw * (0.28 + 0.44 * (0.5 + 0.5 * Math.sin(lt * 0.9 + bien)));
  const ly = fy + fh * (0.34 + 0.30 * (0.5 + 0.5 * Math.cos(lt * 0.7 + bien * 2)));
  c.save(); c.globalAlpha *= alpha;
  c.strokeStyle = "#EDE4CF"; c.lineWidth = 10;
  c.beginPath(); c.arc(lx, ly, 118, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 4;
  c.beginPath(); c.arc(lx, ly, 104, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = "#8A6A45"; c.lineWidth = 22; c.lineCap = "round";
  c.beginPath(); c.moveTo(lx + 84, ly + 84); c.lineTo(lx + 190, ly + 200); c.stroke();
  c.restore();
  // Ghim + chỉ đỏ nối thẻ ghi chú phía đối diện.
  const ghimX = benPhai ? fx + 60 : fx + fw - 60;
  hinhTron(ghimX, fy + 54, 17, "#C8402A", alpha);
  const noteX = benPhai ? safe.x : safe.x + safe.w * 0.08;
  c.save(); c.globalAlpha *= alpha * p; c.strokeStyle = "#C8402A"; c.lineWidth = 5;
  c.beginPath(); c.moveTo(ghimX, fy + 54);
  c.quadraticCurveTo(st.W / 2, fy + fh + 180, noteX + 70, fy + fh + 300);
  c.stroke(); c.restore();
  hinhTron(noteX + 70, fy + fh + 300, 13, "#C8402A", alpha);
  const ny = fy + fh + 330;
  hop(noteX, ny, safe.w * 0.92, 300, 10, "#EDE4CF", alpha);
  veChuLon(String(canh.chu || ""), noteX + 40, ny + 36, safe.w * 0.92 - 80, alpha, "#241A08", 58);
  if (canh.the && canh.the.length) {
    let y = ny + 190;
    canh.the.slice(0, 2).forEach(function (t) {
      const p2 = tachHai(t);
      veChuDong(p2[0] + (p2[1] ? ": " + p2[1] : ""), noteX + 40, y,
        { co: 36, dam: 700, mau: "#5A4632", rong: safe.w * 0.92 - 80, maxDong: 1, alpha: alpha });
      y += 52;
    });
  }
  // Dấu lưu trữ tròn đóng chéo góc thẻ, nảy vào đầu nhịp.
  const ds = clamp(vao(lt, 0.5, 0.45), 0, 1);
  if (ds > 0) {
    c.save(); c.globalAlpha *= alpha * ds * 0.92;
    c.translate(benPhai ? safe.x + 128 : st.W - safe.x - 128, fy + 150);
    c.rotate(-0.28); const sc = 1.5 - 0.5 * easeBack(ds); c.scale(sc, sc);
    c.strokeStyle = "#C8402A"; c.lineWidth = 7;
    c.beginPath(); c.arc(0, 0, 104, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 3;
    c.beginPath(); c.arc(0, 0, 88, 0, Math.PI * 2); c.stroke();
    c.restore();
    st.drawText("1964", benPhai ? safe.x + 128 : st.W - safe.x - 128, fy + 118,
      { size: 52, weight: 800, family: FONT, color: "#C8402A", align: "center",
        baseline: "top", alpha: alpha * ds });
    st.drawText("NATURE", benPhai ? safe.x + 128 : st.W - safe.x - 128, fy + 178,
      { size: 34, weight: 800, family: FONT, color: "#C8402A", align: "center",
        baseline: "top", alpha: alpha * ds });
  }
  veNguon(canh, alpha, "#D8C9A3", "left");
}
function vePosterLopDat(canh, idx, lt, alpha) { // domain-knowledge-poster
  // Milo: tránh trang giáo khoa phẳng lặp bố cục; bốn nhịp bốn bố cục:
  // poster dọc, ảnh trái dải phải, ảnh dưới dải trên, ảnh chéo dải đáy.
  nenMau("#F3EAD2", "#EADFC2", "rgba(90,70,40,0.07)");
  const safe = st.safe, bien = idx % 4;
  const mauLop = ["#7FB069", "#C98B4B", "#6B4A2A"];
  const the = (canh.the && canh.the.length ? canh.the : ["Lớp trên", "Lớp giữa", "Lớp sâu"]).slice(0, 3);
  function daiLop(x, y, w, i, doc) {
    const p2 = clamp(vao(lt, 0.3 + i * 0.3, 0.6), 0, 1);
    if (doc) hop(x, y, w, 300 * p2, 16, mauLop[i], alpha);
    else hop(x, y, w * p2, 118, 16, mauLop[i], alpha);
    const ph = tachHai(the[i]);
    veChuDong(ph[0] + (ph[1] ? " — " + ph[1] : ""), x + 30, y + (doc ? 26 : 32),
      { co: 40, dam: 800, mau: "#FFFFFF", rong: w - 56, maxDong: doc ? 4 : 1,
        alpha: alpha * p2, caoDong: 48 });
  }
  let iy, ih;
  if (bien === 1) {
    // Ảnh cao bên trái, ba dải lớp xếp dọc bên phải.
    veChuLon(String(canh.chu || ""), safe.x, safe.y, safe.w, alpha, "#243014", 60);
    iy = safe.y + 200; ih = st.H * 0.62;
    c.save(); c.globalAlpha *= alpha; c.fillStyle = "#FFFFFF";
    c.fillRect(safe.x - 14, iy - 14, safe.w * 0.56 + 28, ih + 28); c.restore();
    veAnhVung(canh, idx, safe.x, iy, safe.w * 0.56, ih, alpha, 1.05, lt);
    the.forEach(function (t, i) {
      daiLop(safe.x + safe.w * 0.60, iy + i * (ih / 3 + 8), safe.w * 0.40, i, true);
    });
  } else if (bien === 2) {
    // Dải lớp trên, ảnh lớn dưới, chữ đáy.
    the.forEach(function (t, i) { daiLop(safe.x, safe.y + i * 138, safe.w, i, false); });
    iy = safe.y + 450; ih = st.H * 0.42;
    c.save(); c.globalAlpha *= alpha; c.fillStyle = "#FFFFFF";
    c.fillRect(safe.x - 14, iy - 14, safe.w + 28, ih + 28); c.restore();
    veAnhVung(canh, idx, safe.x, iy, safe.w, ih, alpha, 1.05, lt);
    veChuLon(String(canh.chu || ""), safe.x, iy + ih + 60, safe.w, alpha, "#243014", 60);
  } else if (bien === 3) {
    // Ảnh nghiêng như trang sách mở, dải lớp đáy lệch bậc thang.
    veChuLon(String(canh.chu || ""), safe.x, safe.y, safe.w, alpha, "#243014", 60);
    iy = safe.y + 210; ih = st.H * 0.44;
    c.save(); c.translate(st.W / 2, iy + ih / 2); c.rotate(-0.018);
    c.globalAlpha *= alpha; c.fillStyle = "#FFFFFF";
    c.fillRect(-safe.w / 2 - 14, -ih / 2 - 14, safe.w + 28, ih + 28); c.restore();
    veAnhVung(canh, idx, safe.x, iy, safe.w, ih, alpha, 1.05, lt);
    the.forEach(function (t, i) {
      daiLop(safe.x + i * 46, iy + ih + 64 + i * 138, safe.w - i * 92, i, false);
    });
  } else {
    veChuLon(String(canh.chu || ""), safe.x, safe.y, safe.w, alpha, "#243014", 60);
    iy = safe.y + 190; ih = st.H * 0.46;
    c.save(); c.globalAlpha *= alpha; c.fillStyle = "#FFFFFF";
    c.fillRect(safe.x - 14, iy - 14, safe.w + 28, ih + 28); c.restore();
    veAnhVung(canh, idx, safe.x, iy, safe.w, ih, alpha, 1.05, lt);
    the.forEach(function (t, i) { daiLop(safe.x, iy + ih + 70 + i * 138, safe.w, i, false); });
  }
  // Vòng bút đỏ khoanh điểm nhấn, vị trí đổi theo nhịp.
  const p = clamp(vao(lt, 0.4, 0.8), 0, 1);
  c.save(); c.globalAlpha *= alpha * p; c.strokeStyle = "#E63B2E"; c.lineWidth = 8;
  c.beginPath();
  c.ellipse(st.W * [0.62, 0.34, 0.66, 0.40][bien], iy + ih * 0.58,
    170 * p, 118 * p, -0.25, 0, Math.PI * 2);
  c.stroke(); c.restore();
  veNguon(canh, alpha, "#5A4632", "left");
}
function veViMo(canh, idx, lt, alpha) { // bio-cellular-micro
  // Giữ màu vi mô teal (Milo khen), đổi vị trí/kích thước ống kính từng nhịp
  // để khác khuôn vòng tròn đoạn 5.
  nenMau("#06222B", "#04141B", "rgba(120,255,220,0.05)");
  const safe = st.safe, bien = idx % 4;
  const cx = st.W * [0.5, 0.42, 0.58, 0.5][bien];
  const cy = st.H * [0.38, 0.34, 0.36, 0.42][bien];
  const r = st.W * [0.44, 0.40, 0.46, 0.48][bien];
  quangSang(cx, cy, r * 1.5, "#1E7A6B", alpha);
  const img = ANH_DA_TAI[idx];
  if (img && img.naturalWidth) {
    const u = ease(clamp(lt / Math.max(0.1, canh.thoiLuong || 4), 0, 1));
    const tiLe = Math.max((r * 2) / img.naturalWidth, (r * 2) / img.naturalHeight) * (1.08 + 0.14 * u);
    c.save(); c.globalAlpha *= alpha;
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.clip();
    c.drawImage(img, cx - img.naturalWidth * tiLe / 2 + Math.sin(lt * 0.6) * 18,
      cy - img.naturalHeight * tiLe / 2, img.naturalWidth * tiLe, img.naturalHeight * tiLe);
    c.restore();
  }
  c.save(); c.globalAlpha *= alpha;
  c.strokeStyle = "rgba(190,255,235,0.9)"; c.lineWidth = 10;
  c.beginPath(); c.arc(cx, cy, r + 8, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = "rgba(120,220,200,0.35)"; c.lineWidth = 4;
  c.beginPath(); c.arc(cx, cy, r + 34, 0, Math.PI * 2); c.stroke();
  // Vạch thước hiển vi dưới ống kính.
  c.strokeStyle = "rgba(190,255,235,0.75)"; c.lineWidth = 4;
  const yThuoc = cy + r + 74;
  c.beginPath(); c.moveTo(cx - 150, yThuoc); c.lineTo(cx + 150, yThuoc); c.stroke();
  for (let i = 0; i <= 6; i++) {
    c.beginPath();
    c.moveTo(cx - 150 + i * 50, yThuoc);
    c.lineTo(cx - 150 + i * 50, yThuoc - (i % 3 === 0 ? 26 : 15));
    c.stroke();
  }
  c.restore();
  hatBay(lt, 34, "#FFE9A8", alpha * 0.8, 4.5);
  duongKe(cx + r * 0.55, cy + r * 0.78, safe.x + 90, st.H * 0.80, "rgba(190,255,235,0.8)", 4, alpha);
  hinhTron(cx + r * 0.55, cy + r * 0.78, 11, "#FFE9A8", alpha);
  veChuLon(String(canh.chu || ""), safe.x, st.H * 0.815, safe.w, alpha, "#E8FFF6", 62);
  veNguon(canh, alpha, "#BFE8DA", "left");
}
function veDiaYKhoa(canh, idx, lt, alpha) { // organ-physiology-anim
  // Milo: đoạn 5 phải khác khuôn vòng tròn nền xanh của đoạn 4; đổi nền
  // từng nhịp (cobalt/tím mận/xanh ngọc đậm/kem ấm) và hình đĩa mẫu vật
  // (tròn/thẻ bo góc/vòm/cặp đĩa lệch).
  const bien = idx % 4;
  const nen = [["#213EB2", "#16296E"], ["#5B2A6E", "#38173F"],
    ["#0E5A5A", "#073B3B"], ["#F3E3C2", "#E4C892"]][bien];
  nenMau(nen[0], nen[1], "rgba(255,255,255,0.05)");
  const mauChu = bien === 3 ? "#3A2A10" : "#FFFFFF";
  const safe = st.safe, cx = st.W / 2, cy = st.H * 0.34, r = st.W * 0.40;
  const img = ANH_DA_TAI[idx];
  function veAnhTrongClip(duongClip) {
    if (!img || !img.naturalWidth) return;
    const tiLe = Math.max((r * 2.2) / img.naturalWidth, (r * 2.2) / img.naturalHeight) * 1.08;
    c.save(); c.globalAlpha *= alpha;
    duongClip(); c.clip();
    const u = ease(clamp(lt / Math.max(0.1, canh.thoiLuong || 4), 0, 1));
    c.drawImage(img, cx - img.naturalWidth * tiLe / 2 + (u - 0.5) * 60,
      cy - img.naturalHeight * tiLe / 2, img.naturalWidth * tiLe, img.naturalHeight * tiLe);
    c.restore();
  }
  c.save(); c.globalAlpha *= alpha;
  c.shadowColor = "rgba(0,0,0,0.45)"; c.shadowBlur = 36; c.shadowOffsetY = 14;
  c.fillStyle = "#FFFFFF";
  if (bien === 0) { c.beginPath(); c.arc(cx, cy, r + 26, 0, Math.PI * 2); c.fill(); }
  else if (bien === 1) { c.beginPath(); c.roundRect(cx - r - 24, cy - r - 24, (r + 24) * 2, (r + 24) * 2, 90); c.fill(); }
  else if (bien === 2) {
    c.beginPath();
    c.moveTo(cx - r - 24, cy + r + 24); c.lineTo(cx - r - 24, cy);
    c.arc(cx, cy, r + 24, Math.PI, 0); c.lineTo(cx + r + 24, cy + r + 24);
    c.closePath(); c.fill();
  } else {
    c.beginPath(); c.arc(cx - 90, cy + 40, r * 0.82, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(cx + 150, cy - 90, r * 0.62, 0, Math.PI * 2); c.fill();
  }
  c.restore();
  if (bien === 0) veAnhTrongClip(function () { c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); });
  else if (bien === 1) veAnhTrongClip(function () { c.beginPath(); c.roundRect(cx - r, cy - r, r * 2, r * 2, 72); });
  else if (bien === 2) veAnhTrongClip(function () {
    c.beginPath();
    c.moveTo(cx - r, cy + r); c.lineTo(cx - r, cy);
    c.arc(cx, cy, r, Math.PI, 0); c.lineTo(cx + r, cy + r); c.closePath();
  });
  else veAnhTrongClip(function () { c.beginPath(); c.arc(cx - 90, cy + 40, r * 0.74, 0, Math.PI * 2); });
  // Đường tín hiệu khứu giác chạy quanh mẫu vật.
  const p = clamp(vao(lt, 0.3, 1.2), 0, 1);
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#FFD349"; c.lineWidth = 7;
  c.lineCap = "round"; c.setLineDash([4, 26]); c.lineDashOffset = -lt * 190;
  c.beginPath(); c.arc(cx, cy, r + 62, Math.PI * 0.75, Math.PI * (0.75 + 1.1 * p)); c.stroke();
  c.restore();
  veChuLon(String(canh.chu || ""), safe.x, st.H * 0.70, safe.w, alpha, mauChu, 62);
  if (canh.so) {
    const p2 = clamp(vao(lt, 0.25, 0.8), 0, 1);
    const chuSo = dinhDangSo(canh.so.giaTri * p2) + (canh.so.donVi ? " " + canh.so.donVi : "");
    st.drawText(chuSo, safe.x, st.H * 0.815, { size: 120, weight: 800, family: FONT,
      color: bien === 3 ? "#B45309" : "#FFD349", align: "left", baseline: "top",
      alpha: alpha, maxWidth: safe.w });
    if (canh.so.nhan) veChuDong(canh.so.nhan, safe.x, st.H * 0.815 + 140,
      { co: 38, dam: 700, mau: mauChu, rong: safe.w, maxDong: 1, alpha: alpha });
  } else if (canh.the && canh.the.length) {
    let y = st.H * 0.815;
    canh.the.slice(0, 2).forEach(function (t) {
      const ph = tachHai(t);
      veChuDong(ph[0] + (ph[1] ? ": " + ph[1] : ""), safe.x, y,
        { co: 40, dam: 800, mau: bien === 3 ? "#B45309" : "#FFD349",
          rong: safe.w, maxDong: 1, alpha: alpha });
      y += 58;
    });
  }
  veNguon(canh, alpha, mauChu, "left");
}
function veVatLyGiot(canh, idx, lt, alpha) { // intuitive-3d-physics, vẽ code
  // Milo: đoạn 6 trượt rõ nhất, giọt phẳng nền đen trống. Nền nay là
  // phòng thí nghiệm quay chậm: gradient sâu, lưới đo, hạt lơ lửng, quầng
  // sáng sau giọt, mặt cắt đất xốp nhiều lớp có rễ và lỗ khí.
  nenMau("#0A1E3C", "#04101F", "rgba(120,200,255,0.06)");
  c.save(); c.globalAlpha *= alpha * 0.20; c.strokeStyle = "#7CC4FF"; c.lineWidth = 2;
  for (let x = 90; x < st.W; x += 90) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, st.H * 0.80); c.stroke(); }
  for (let y = 90; y < st.H * 0.80; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(st.W, y); c.stroke(); }
  c.restore();
  hatBay(lt, 40, "#BDEBFF", alpha * 0.55, 3.5);
  quangSang(st.W / 2, st.H * 0.44, 640, "#2563EB", alpha);
  const safe = st.safe, chu = String(canh.chu || "");
  const pha = /AEROSOL|PHUN/.test(chu) ? 3 : /BONG BÓNG/.test(chu) ? 2
    : /CHẠM|DẸT/.test(chu) ? 1 : 0;
  const matDat = st.H * 0.78;
  // Đất xốp mặt cắt dưới.
  c.save(); c.globalAlpha *= alpha;
  const gDat = c.createLinearGradient(0, matDat, 0, st.H);
  gDat.addColorStop(0, "#5A4230"); gDat.addColorStop(1, "#2E2015");
  c.fillStyle = gDat; c.fillRect(0, matDat, st.W, st.H - matDat);
  for (let i = 0; i < 150; i++) {
    const x = bam(i * 7 + 2) * st.W, y = matDat + 24 + bam(i * 11 + 5) * (st.H - matDat - 50);
    c.fillStyle = i % 3 ? "rgba(0,0,0,0.40)" : "rgba(255,214,150,0.34)";
    c.beginPath(); c.arc(x, y, 5 + bam(i * 13) * 17, 0, Math.PI * 2); c.fill();
  }
  // Lỗ khí trong đất xốp phát sáng nhẹ, bong bóng khí chờ thoát.
  for (let i = 0; i < 26; i++) {
    const x = bam(i * 271 + 9) * st.W, y = matDat + 40 + bam(i * 277) * (st.H - matDat - 90);
    const nhap = 0.5 + 0.5 * Math.sin(lt * 2.6 + i * 1.9);
    c.globalAlpha = alpha * (0.35 + nhap * 0.5);
    c.strokeStyle = "#BDEBFF"; c.lineWidth = 3;
    c.beginPath(); c.arc(x, y, 9 + bam(i * 281) * 16, 0, Math.PI * 2); c.stroke();
  }
  c.globalAlpha = alpha;
  // Rễ cây len trong mặt cắt đất.
  c.strokeStyle = "rgba(214,178,128,0.85)"; c.lineWidth = 7; c.lineCap = "round";
  for (let i = 0; i < 7; i++) {
    const x0 = st.W * (0.10 + i * 0.135);
    c.beginPath(); c.moveTo(x0, matDat + 6);
    c.quadraticCurveTo(x0 + Math.sin(lt * 1.2 + i) * 26, matDat + 150,
      x0 + (bam(i * 283) - 0.5) * 190, st.H - 40);
    c.stroke();
    c.lineWidth = 4;
    c.beginPath(); c.moveTo(x0, matDat + 110);
    c.quadraticCurveTo(x0 + 70, matDat + 190, x0 + 150, matDat + 250); c.stroke();
    c.lineWidth = 7;
  }
  c.restore();
  const cx = st.W / 2, u = clamp(lt / Math.max(0.1, canh.thoiLuong || 4), 0, 1);
  // Giọt nước theo pha: rơi -> dẹt -> bong bóng -> vỡ phun.
  let gy, rx, ry;
  const rung = Math.sin(lt * 9) * 9;
  if (pha === 0) { gy = st.H * (0.20 + 0.36 * ease(u)); rx = 300 + rung; ry = 420 - rung; }
  else if (pha === 1) { gy = matDat - 210 + 70 * ease(u); rx = 370 + 90 * ease(u); ry = 300 - 100 * ease(u); }
  else { gy = matDat - 290 + Math.sin(lt * 3.2) * 12; rx = 430 + rung; ry = 310 - rung * 0.6; }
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
  c.strokeStyle = "rgba(255,255,255,0.9)"; c.lineWidth = 6; c.stroke();
  // Điểm sáng khúc xạ + vệt sáng cong trên bề mặt giọt.
  c.fillStyle = "rgba(255,255,255,0.95)";
  c.beginPath(); c.ellipse(cx - rx * 0.42, gy - ry * 0.48, 34, 58, -0.5, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "rgba(255,255,255,0.55)"; c.lineWidth = 9; c.lineCap = "round";
  c.beginPath(); c.arc(cx, gy, rx * 0.78, Math.PI * 1.08, Math.PI * 1.52); c.stroke();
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
    for (let i = 0; i < 110; i++) {
      const chuKy = 0.85 + bam(i * 37) * 0.85;
      const bu = ((lt / chuKy) + bam(i * 41 + 3)) % 1;
      const goc = -Math.PI / 2 + (bam(i * 37) - 0.5) * 1.9;
      const dai = (140 + bam(i * 41) * 560) * (1 - Math.pow(1 - bu, 2.2));
      const x = cx + Math.cos(goc) * dai + Math.sin(bu * 11 + i) * 24 * bu;
      const y = gy - ry + Math.sin(goc) * dai + bu * bu * 230;
      c.globalAlpha = alpha * (1 - bu);
      c.fillStyle = i % 3 ? "#FFD349" : "#7CFFB2";
      c.shadowColor = c.fillStyle; c.shadowBlur = 14;
      c.beginPath(); c.arc(x, y, 4 + bam(i * 43) * 8, 0, Math.PI * 2); c.fill();
    }
    c.globalAlpha = alpha;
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
  // Vương miện bắn nước + vòng sóng khi giọt chạm đất (pha 1, 2).
  if (pha === 1 || pha === 2) {
    c.save();
    for (let i = 0; i < 30; i++) {
      const chuKy = 0.7 + bam(i * 227) * 0.6;
      const bu = ((lt / chuKy) + bam(i * 229 + 3)) % 1;
      const huong = i % 2 ? 1 : -1;
      const x = cx + huong * (rx * 0.55 + bu * 330);
      const y = matDat - Math.sin(bu * Math.PI) * (120 + bam(i * 233) * 190);
      c.globalAlpha = alpha * (1 - bu) * 0.95;
      c.fillStyle = "#BDEBFF"; c.shadowColor = "#5EC8F2"; c.shadowBlur = 12;
      c.beginPath(); c.arc(x, y, 5 + bam(i * 239) * 8, 0, Math.PI * 2); c.fill();
    }
    for (let i = 0; i < 3; i++) {
      const bu = ((lt * 0.8) + i / 3) % 1;
      c.globalAlpha = alpha * (1 - bu) * 0.8;
      c.strokeStyle = "#BDEBFF"; c.lineWidth = 5; c.shadowBlur = 0;
      c.beginPath();
      c.ellipse(cx, matDat + 26, 120 + bu * 420, 14 + bu * 46, 0, 0, Math.PI * 2);
      c.stroke();
    }
    c.restore();
  }
  // Mưa rơi nhanh quanh giọt đang rơi (pha 0).
  if (pha === 0) dongMuaRoi(lt, alpha * 0.8, { so: 90, toc: 1900, matDat: 0.80 });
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
  const safe = st.safe, benPhai = idx % 2 === 1;
  hop(benPhai ? safe.x + safe.w - 84 : safe.x, safe.y + safe.h - 330, 84, 7, 3, "#C9A227", alpha);
  veChuLon(String(canh.chu || ""), benPhai ? safe.x + safe.w : safe.x,
    safe.y + safe.h - 300, safe.w, alpha, "#F5EFE0", 70, benPhai ? "right" : "left");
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
  // Vòng quỹ đạo các lớp mùi quay quanh tâm, hạt lớp chạy trên vòng.
  c.save();
  const mauLop = ["#FFD349", "#7CFFB2", "#5EC8F2"];
  for (let v = 0; v < 3; v++) {
    const rx = st.W * (0.34 + v * 0.11), ry = rx * 0.42;
    c.globalAlpha = alpha * 0.55; c.strokeStyle = mauLop[v]; c.lineWidth = 4;
    c.setLineDash([16, 22]); c.lineDashOffset = -lt * (90 + v * 50) * (v % 2 ? -1 : 1);
    c.beginPath();
    c.ellipse(st.W / 2, st.H * 0.44, rx, ry, -0.18 + v * 0.14, 0, Math.PI * 2);
    c.stroke(); c.setLineDash([]);
    for (let j = 0; j < 5; j++) {
      const a = lt * (0.5 + v * 0.22) * (v % 2 ? -1 : 1) + j * Math.PI * 2 / 5 + v;
      c.globalAlpha = alpha; c.fillStyle = mauLop[v];
      c.shadowColor = mauLop[v]; c.shadowBlur = 14;
      c.beginPath();
      c.arc(st.W / 2 + Math.cos(a) * rx, st.H * 0.44 + Math.sin(a) * ry, 8, 0, Math.PI * 2);
      c.fill();
    }
    c.shadowBlur = 0;
  }
  c.restore();
  const safe = st.safe, chu = String(canh.chu || "");
  if (chu) {
    const p = clamp(vao(lt, 0.25, 0.7), 0, 1);
    const co = chonCo(chu, 58, 36, 800, safe.w - 110, 2);
    const dong = ngatDong(chu, co, 800, safe.w - 110, 2);
    const cao = dong.length * co * 1.18 + 56;
    const y = (idx % 4 === 1 ? safe.y + 40 : safe.y + safe.h - cao - 70) + (1 - p) * 90;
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
// ===== Hệ chuyển động thật trong cảnh (cổng chuyển động 2026-12-30) =====
// Bom phê bình: "tao thấy mày tạo video toàn video tĩnh, ko thấy có chút
// cảnh động nào nhỉ". Ảnh tĩnh + Ken Burns nhẹ không đạt. Mỗi cảnh ghi
// trường ĐỘNG: <loại, loại...> trong kịch bản; engine vẽ lớp chuyển động
// hợp nội dung chồng lên bố cục phong cách: mưa rơi/giọt chạm đất, vệt mùi
// cuộn, hơi bốc, hạt dầu sáng lan, nước thấm, bào tử tách, tín hiệu thần
// kinh, sét lóe, phân tử tách/ghép, nét vẽ tay tự hiện, mầm mọc, gió quét,
// lá bay, tia nắng, lớp tiền cảnh parallax. Mọi hiệu ứng xác định theo lt
// (giây trong cảnh) nên render khúc nào cũng khớp khung.
function dongMuaRoi(lt, alpha, o) {
  o = o || {};
  const so = o.so || 130, toc = o.toc || 1500, mau = o.mau || "rgba(205,232,255,";
  const nghieng = o.nghieng == null ? -0.16 : o.nghieng;
  c.save(); c.lineCap = "round";
  for (let i = 0; i < so; i++) {
    const x0 = bam(i * 19 + 7) * (st.W + 240) - 120;
    const v = toc * (0.72 + bam(i * 23 + 3) * 0.65);
    const y = ((bam(i * 31 + 11) * (st.H + 320) + lt * v) % (st.H + 320)) - 160;
    const dai = 34 + bam(i * 37) * 58;
    c.strokeStyle = mau + (0.34 + bam(i * 41) * 0.5) + ")";
    c.globalAlpha = alpha; c.lineWidth = 2.2 + bam(i * 43) * 2.6;
    c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + nghieng * dai, y + dai); c.stroke();
  }
  // Giọt chạm đất: vòng sóng lan + tia bắn nhỏ ở vùng đáy cảnh.
  const matDat = (o.matDat || 0.84) * st.H;
  for (let i = 0; i < 26; i++) {
    const chuKy = 0.55 + bam(i * 47) * 0.5;
    const u = ((lt / chuKy) + bam(i * 53)) % 1;
    const x = bam(i * 59 + 5) * st.W, y = matDat + bam(i * 61) * st.H * 0.09;
    c.globalAlpha = alpha * (1 - u) * 0.85;
    c.strokeStyle = mau + "0.9)"; c.lineWidth = 3;
    c.beginPath(); c.ellipse(x, y, 10 + u * 62, 3 + u * 15, 0, 0, Math.PI * 2); c.stroke();
    if (u < 0.4) {
      c.fillStyle = mau + "0.95)";
      for (let j = 0; j < 4; j++) {
        const goc = -Math.PI / 2 + (j - 1.5) * 0.55;
        const d = u * 130;
        c.beginPath();
        c.arc(x + Math.cos(goc) * d, y + Math.sin(goc) * d + u * u * 90, 3.4, 0, Math.PI * 2);
        c.fill();
      }
    }
  }
  c.restore();
}
function dongVetMui(lt, alpha, o) {
  o = o || {};
  const bangMau = o.mau || ["#FFD349", "#7CFFB2", "#FF9E7A"];
  const soVet = o.so || 3;
  c.save(); c.lineCap = "round";
  for (let v = 0; v < soVet; v++) {
    const mau = bangMau[v % bangMau.length];
    const xGoc = st.W * (0.24 + v * 0.26), yDay = st.H * (o.yDay || 0.88);
    const cao = st.H * (o.cao || 0.58);
    c.globalAlpha = alpha * 0.75; c.strokeStyle = mau; c.lineWidth = 6;
    c.shadowColor = mau; c.shadowBlur = 16;
    c.setLineDash([26, 34]); c.lineDashOffset = -lt * 220 - v * 60;
    c.beginPath();
    for (let i = 0; i <= 56; i++) {
      const u = i / 56;
      const x = xGoc + Math.sin(u * 8.5 - lt * 2.6 + v * 2.1) * 86 * u;
      const y = yDay - u * cao;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.stroke(); c.setLineDash([]);
    // Hạt hương chạy dọc vệt mùi lên trên.
    c.shadowBlur = 12; c.fillStyle = mau;
    for (let j = 0; j < 7; j++) {
      const u = (bam(v * 71 + j * 13) + lt * (0.16 + bam(j * 7) * 0.12)) % 1;
      const x = xGoc + Math.sin(u * 8.5 - lt * 2.6 + v * 2.1) * 86 * u;
      const y = yDay - u * cao;
      c.globalAlpha = alpha * (1 - u * 0.55);
      c.beginPath(); c.arc(x, y, 5 + bam(j * 17 + v) * 7, 0, Math.PI * 2); c.fill();
    }
  }
  c.restore();
}
function dongHoiBoc(lt, alpha, o) {
  o = o || {};
  c.save();
  for (let i = 0; i < (o.so || 22); i++) {
    const chuKy = 2.6 + bam(i * 29) * 2.2;
    const u = ((lt / chuKy) + bam(i * 31 + 3)) % 1;
    const x = st.W * (0.18 + bam(i * 37) * 0.64) + Math.sin(u * 7 + i) * 60 * u;
    const y = st.H * (o.yDay || 0.82) - u * st.H * (o.cao || 0.55);
    const r = 34 + u * 150;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    const mau = o.mau || "255,240,214";
    g.addColorStop(0, "rgba(" + mau + "," + (0.30 * (1 - u)) + ")");
    g.addColorStop(1, "rgba(" + mau + ",0)");
    c.globalAlpha = alpha; c.fillStyle = g;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}
function dongHatDau(lt, alpha, o) {
  o = o || {};
  c.save();
  for (let i = 0; i < (o.so || 30); i++) {
    const x = st.W * (0.12 + bam(i * 41 + 5) * 0.76);
    const yGoc = st.H * (0.30 + bam(i * 43) * 0.42);
    const chuKy = 1.8 + bam(i * 47) * 1.6;
    const u = ((lt / chuKy) + bam(i * 53)) % 1;
    const y = yGoc + u * st.H * 0.16; // giọt dầu nhỏ xuống, thấm dần
    const r = 6 + bam(i * 59) * 13;
    const sang = 0.55 + 0.45 * Math.sin(lt * 3.4 + i * 1.7);
    c.globalAlpha = alpha * (1 - u * 0.6) * sang;
    c.fillStyle = "#F5A623"; c.shadowColor = "#F5A623"; c.shadowBlur = 18;
    c.beginPath(); c.ellipse(x, y, r * 0.82, r * 1.18, 0, 0, Math.PI * 2); c.fill();
    c.shadowBlur = 0; c.fillStyle = "rgba(255,255,255,0.85)";
    c.beginPath(); c.arc(x - r * 0.3, y - r * 0.4, r * 0.28, 0, Math.PI * 2); c.fill();
    // Vòng dầu lan trên bề mặt khi giọt chạm.
    if (u > 0.72) {
      const w = (u - 0.72) / 0.28;
      c.globalAlpha = alpha * (1 - w) * 0.8; c.strokeStyle = "#FFC65C"; c.lineWidth = 4;
      c.beginPath();
      c.ellipse(x, yGoc + st.H * 0.16, 14 + w * 74, 4 + w * 18, 0, 0, Math.PI * 2);
      c.stroke();
    }
  }
  c.restore();
}
function dongNuocTham(lt, alpha) {
  c.save(); c.lineCap = "round";
  for (let i = 0; i < 16; i++) {
    const xGoc = st.W * (0.08 + bam(i * 61 + 9) * 0.84);
    const yTren = st.H * 0.30, yDuoi = st.H * 0.86;
    c.globalAlpha = alpha * 0.55; c.strokeStyle = "#5EC8F2"; c.lineWidth = 5;
    c.setLineDash([30, 42]); c.lineDashOffset = -lt * 340 - i * 47;
    c.beginPath();
    for (let j = 0; j <= 40; j++) {
      const u = j / 40;
      const x = xGoc + Math.sin(u * 11 + i * 2.4) * 34;
      const y = yTren + u * (yDuoi - yTren);
      if (j === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.stroke(); c.setLineDash([]);
    // Giọt nước chạy xuống theo mạch thấm.
    const u2 = (bam(i * 67) + lt * 0.30) % 1;
    c.globalAlpha = alpha; c.fillStyle = "#BDEBFF";
    c.shadowColor = "#5EC8F2"; c.shadowBlur = 14;
    c.beginPath();
    c.arc(xGoc + Math.sin(u2 * 11 + i * 2.4) * 34, yTren + u2 * (yDuoi - yTren), 8, 0, Math.PI * 2);
    c.fill(); c.shadowBlur = 0;
  }
  c.restore();
}
function dongBaoTu(lt, alpha, o) {
  o = o || {};
  c.save();
  const cx = st.W / 2, cy = st.H * (o.cy || 0.40), r = st.W * 0.40;
  // Bào tử tách khỏi khuẩn lạc: cụm hạt nảy mầm, tách ra, bay lên.
  for (let i = 0; i < 34; i++) {
    const chuKy = 2.2 + bam(i * 71) * 2.0;
    const u = ((lt / chuKy) + bam(i * 73 + 3)) % 1;
    const goc = bam(i * 79) * Math.PI * 2;
    const x0 = cx + Math.cos(goc) * r * (0.25 + bam(i * 83) * 0.5);
    const y0 = cy + Math.sin(goc) * r * (0.25 + bam(i * 89) * 0.5);
    const x = x0 + Math.sin(u * 9 + i) * 46 * u + u * u * (bam(i * 97) - 0.5) * 320;
    const y = y0 - u * st.H * 0.34;
    const rr = (5 + bam(i * 101) * 11) * (u < 0.25 ? 0.5 + u * 2 : 1);
    c.globalAlpha = alpha * (u < 0.12 ? u / 0.12 : 1 - Math.max(0, u - 0.8) / 0.2);
    c.fillStyle = i % 3 ? "#FFE9A8" : "#9DFFC9";
    c.shadowColor = c.fillStyle; c.shadowBlur = 16;
    c.beginPath(); c.arc(x, y, rr, 0, Math.PI * 2); c.fill();
    // Sợi nối bào tử con với cụm mẹ lúc mới tách.
    if (u < 0.3) {
      c.shadowBlur = 0; c.globalAlpha = alpha * (1 - u / 0.3) * 0.8;
      c.strokeStyle = "#9DFFC9"; c.lineWidth = 3.5;
      c.beginPath(); c.moveTo(x0, y0); c.lineTo(x, y); c.stroke();
    }
  }
  c.restore();
}
function dongTinHieu(lt, alpha, o) {
  o = o || {};
  c.save(); c.lineCap = "round";
  const soDuong = o.so || 3;
  for (let v = 0; v < soDuong; v++) {
    const x0 = st.W * (0.16 + v * 0.10), y0 = st.H * 0.78;
    const x1 = st.W * (0.44 + v * 0.14), y1 = st.H * 0.34;
    const x2 = st.W * (0.72 + v * 0.08), y2 = st.H * 0.16;
    const mau = ["#FFD349", "#7CFFB2", "#FF9E7A"][v % 3];
    c.globalAlpha = alpha * 0.5; c.strokeStyle = mau; c.lineWidth = 4;
    c.setLineDash([3, 22]); c.lineDashOffset = -lt * 260;
    c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x1, y1, x2, y2); c.stroke();
    c.setLineDash([]);
    // Xung tín hiệu chạy dọc đường thần kinh.
    for (let j = 0; j < 4; j++) {
      const u = (bam(v * 103 + j * 17) + lt * 0.42) % 1;
      const a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, d = u * u;
      const x = a * x0 + b * x1 + d * x2, y = a * y0 + b * y1 + d * y2;
      c.globalAlpha = alpha; c.fillStyle = mau;
      c.shadowColor = mau; c.shadowBlur = 22;
      c.beginPath(); c.arc(x, y, 9 + 5 * Math.sin(lt * 6 + j), 0, Math.PI * 2); c.fill();
    }
    c.shadowBlur = 0;
  }
  c.restore();
}
function dongSet(lt, alpha, o) {
  o = o || {};
  // Sét lóe theo nhịp: hai chớp mỗi chu kỳ, kèm quầng sáng toàn khung.
  const chuKy = o.chuKy || 2.4;
  const pha = (lt % chuKy) / chuKy;
  const cuong = Math.max(0, 1 - Math.abs(pha - 0.06) / 0.05)
    + 0.7 * Math.max(0, 1 - Math.abs(pha - 0.17) / 0.04);
  if (cuong <= 0.02) return;
  const seed = Math.floor(lt / chuKy);
  c.save();
  c.globalAlpha = alpha * cuong * 0.30; c.fillStyle = "#CFE4FF";
  c.fillRect(0, 0, st.W, st.H);
  const x0 = st.W * (0.30 + bam(seed * 13 + 7) * 0.42);
  let x = x0, y = -30;
  c.globalAlpha = alpha * Math.min(1, cuong + 0.25);
  c.strokeStyle = "#FFFFFF"; c.lineWidth = 11; c.lineCap = "round"; c.lineJoin = "round";
  c.shadowColor = "#9CC8FF"; c.shadowBlur = 42;
  c.beginPath(); c.moveTo(x, y);
  const diem = [[x, y]];
  while (y < st.H * 0.72) {
    y += 92 + bam(seed * 31 + y) * 90;
    x += (bam(seed * 37 + y * 0.1) - 0.5) * 230;
    x = clamp(x, 60, st.W - 60);
    c.lineTo(x, y); diem.push([x, y]);
  }
  c.stroke();
  // Nhánh sét phụ.
  c.lineWidth = 6;
  for (let i = 2; i < diem.length - 1; i += 2) {
    const huong = i % 4 === 0 ? 1 : -1;
    c.beginPath(); c.moveTo(diem[i][0], diem[i][1]);
    c.lineTo(diem[i][0] + huong * (120 + bam(i * 7 + seed) * 150), diem[i][1] + 150);
    c.stroke();
  }
  c.restore();
}
function dongPhanTu(lt, alpha, o) {
  o = o || {};
  // Phân tử ozone ba nguyên tử: tách ra khi sét đánh, ghép lại quay tròn.
  const cx = st.W * (o.cx || 0.5), cy = st.H * (o.cy || 0.36);
  const tach = 0.5 + 0.5 * Math.sin(lt * 1.9); // 0 ghép chặt, 1 tách xa
  const banKinh = 120 + tach * 190;
  const goc0 = lt * 0.9;
  const diem = [];
  c.save();
  for (let i = 0; i < 3; i++) {
    const a = goc0 + i * Math.PI * 2 / 3;
    diem.push([cx + Math.cos(a) * banKinh, cy + Math.sin(a) * banKinh * 0.82]);
  }
  c.globalAlpha = alpha * (1 - tach * 0.75);
  c.strokeStyle = "#BDEBFF"; c.lineWidth = 9; c.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    c.beginPath(); c.moveTo(diem[i][0], diem[i][1]);
    c.lineTo(diem[(i + 1) % 3][0], diem[(i + 1) % 3][1]); c.stroke();
  }
  diem.forEach(function (d, i) {
    const r = 54 + 8 * Math.sin(lt * 4 + i * 2);
    const g = c.createRadialGradient(d[0] - 16, d[1] - 18, 6, d[0], d[1], r);
    g.addColorStop(0, "#EAF7FF"); g.addColorStop(0.55, "#5EC8F2"); g.addColorStop(1, "#1D6FB8");
    c.globalAlpha = alpha; c.fillStyle = g;
    c.shadowColor = "#5EC8F2"; c.shadowBlur = 30;
    c.beginPath(); c.arc(d[0], d[1], r, 0, Math.PI * 2); c.fill();
  });
  c.restore();
}
function dongNetVe(lt, alpha, canh) {
  // Nét vẽ tay tự hiện: đường viền lượn sóng chạy quanh khung + mưa vẽ tay.
  const u = clamp(lt / Math.max(0.1, (canh && canh.thoiLuong) || 4), 0, 1);
  c.save(); c.strokeStyle = "#141414"; c.lineCap = "round";
  const x0 = 54, y0 = 120, x1 = st.W - 54, y1 = st.H * 0.74;
  const chuVi = 2 * ((x1 - x0) + (y1 - y0));
  c.globalAlpha = alpha * 0.9; c.lineWidth = 7;
  c.setLineDash([chuVi * Math.min(1, u * 1.25), chuVi]);
  c.beginPath();
  c.moveTo(x0, y0 + Math.sin(lt * 2) * 4);
  c.lineTo(x1, y0); c.lineTo(x1, y1); c.lineTo(x0, y1); c.closePath();
  c.stroke(); c.setLineDash([]);
  // Mưa vẽ tay: vạch chéo ngắn rơi trong khung.
  c.lineWidth = 5;
  for (let i = 0; i < 42; i++) {
    const x = 90 + bam(i * 107 + 3) * (st.W - 180);
    const y = 150 + ((bam(i * 109) * (y1 - 220) + lt * (520 + bam(i) * 380)) % (y1 - 220));
    c.globalAlpha = alpha * 0.75;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 14, y + 44); c.stroke();
  }
  c.restore();
}
function dongMamMoc(lt, alpha, canh, o) {
  o = o || {};
  const u = ease(clamp(lt / Math.max(0.1, (canh && canh.thoiLuong) || 4), 0, 1));
  const cx = st.W * (o.cx || 0.5), yDay = st.H * (o.yDay || 0.80);
  const cao = st.H * (o.cao || 0.30) * u;
  c.save(); c.lineCap = "round";
  // Thân mầm cong vươn lên theo lời dẫn.
  c.globalAlpha = alpha; c.strokeStyle = o.mauThan || "#2E7D32"; c.lineWidth = 13;
  c.beginPath(); c.moveTo(cx, yDay);
  c.quadraticCurveTo(cx + 34 * u, yDay - cao * 0.55, cx + 10 * u, yDay - cao);
  c.stroke();
  // Hai lá mở dần, đung đưa nhẹ.
  const la = clamp((u - 0.35) / 0.65, 0, 1);
  if (la > 0) {
    [-1, 1].forEach(function (huong) {
      const lx = cx + 10 * u, ly = yDay - cao;
      const rung = Math.sin(lt * 2.4 + huong) * 0.06;
      c.save(); c.translate(lx, ly); c.rotate(huong * (0.9 - la * 0.45) + rung);
      c.globalAlpha = alpha; c.fillStyle = huong < 0 ? "#43A047" : "#66BB6A";
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(huong * 130 * la, -70 * la, huong * 210 * la, -30 * la, huong * 240 * la, 26 * la);
      c.bezierCurveTo(huong * 140 * la, 60 * la, huong * 60 * la, 44 * la, 0, 0);
      c.fill(); c.restore();
    });
  }
  // Hạt đất/hương quanh gốc mầm bay lên.
  hatBay(lt, 22, "#FFE9A8", alpha * 0.8, 4);
  c.restore();
}
function dongGioQuet(lt, alpha, o) {
  o = o || {};
  c.save(); c.lineCap = "round";
  for (let i = 0; i < 26; i++) {
    const y = st.H * (0.12 + bam(i * 113 + 5) * 0.62);
    const toc = 900 + bam(i * 127) * 900;
    const x = ((bam(i * 131) * (st.W + 700) + lt * toc) % (st.W + 700)) - 350;
    const dai = 130 + bam(i * 137) * 240;
    c.globalAlpha = alpha * (0.25 + bam(i) * 0.5);
    c.strokeStyle = o.mau || "#CFE4FF"; c.lineWidth = 4 + bam(i * 139) * 4;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + dai * 0.5, y + Math.sin(lt * 3 + i) * 26, x + dai, y);
    c.stroke();
  }
  c.restore();
}
function dongLaBay(lt, alpha) {
  c.save();
  for (let i = 0; i < 20; i++) {
    const chuKy = 3.4 + bam(i * 149) * 2.6;
    const u = ((lt / chuKy) + bam(i * 151 + 7)) % 1;
    const x = st.W * bam(i * 157) + Math.sin(u * 12 + i * 2) * 120;
    const y = -60 + u * (st.H * 0.92);
    const r = 17 + bam(i * 163) * 22;
    c.save(); c.translate(x, y);
    c.rotate(Math.sin(lt * 2.2 + i * 1.9) * 0.9 + u * 3);
    c.globalAlpha = alpha * (u > 0.9 ? (1 - u) / 0.1 : 1);
    c.fillStyle = ["#7FB069", "#A7C957", "#DDA448"][i % 3];
    c.beginPath();
    c.moveTo(0, -r);
    c.bezierCurveTo(r, -r * 0.3, r * 0.7, r * 0.8, 0, r);
    c.bezierCurveTo(-r * 0.7, r * 0.8, -r, -r * 0.3, 0, -r);
    c.fill(); c.restore();
  }
  c.restore();
}
function dongTiaNang(lt, alpha) {
  c.save();
  const cx = st.W * 0.82, cy = st.H * 0.10;
  quangSang(cx, cy, 520, "#FFD98A", alpha);
  c.globalAlpha = alpha * 0.30; c.fillStyle = "#FFE9B8";
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.55 + i * 0.13) + Math.sin(lt * 0.7) * 0.05;
    c.beginPath(); c.moveTo(cx, cy);
    c.lineTo(cx + Math.cos(a - 0.035) * 1500, cy + Math.sin(a - 0.035) * 1500);
    c.lineTo(cx + Math.cos(a + 0.035) * 1500, cy + Math.sin(a + 0.035) * 1500);
    c.closePath(); c.fill();
  }
  c.restore();
}
function dongTienCanh(lt, alpha, idx) {
  // Lớp tiền cảnh parallax: bokeh mờ lớn trôi ngược hướng máy + cỏ/lá đáy
  // khung đung đưa, tạo chiều sâu thật thay vì ảnh phẳng.
  c.save();
  for (let i = 0; i < 9; i++) {
    const x = ((bam(i * 167 + 3) * (st.W + 420) + lt * (26 + i * 7) * (idx % 2 ? 1 : -1))
      % (st.W + 420) + st.W + 420) % (st.W + 420) - 210;
    const y = st.H * (0.10 + bam(i * 173) * 0.72) + Math.sin(lt * 0.8 + i * 2) * 30;
    const r = 60 + bam(i * 179) * 130;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(255,244,214,0.20)");
    g.addColorStop(1, "rgba(255,244,214,0)");
    c.globalAlpha = alpha; c.fillStyle = g;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  }
  // Ngọn cỏ/lá silhouette đáy khung đung đưa theo gió.
  c.fillStyle = "rgba(8,18,10,0.88)";
  for (let i = 0; i < 34; i++) {
    const x = (i / 33) * st.W + (bam(i * 181) - 0.5) * 36;
    const cao = 90 + bam(i * 191) * 190;
    const nghieng = Math.sin(lt * 1.9 + i * 0.7) * 34;
    c.globalAlpha = alpha;
    c.beginPath();
    c.moveTo(x - 13, st.H);
    c.quadraticCurveTo(x + nghieng * 0.4, st.H - cao * 0.6, x + nghieng, st.H - cao);
    c.quadraticCurveTo(x + nghieng * 0.4 + 16, st.H - cao * 0.55, x + 13, st.H);
    c.closePath(); c.fill();
  }
  c.restore();
}
function dongAerosolPhun(lt, alpha, o) {
  o = o || {};
  const cx = st.W * (o.cx || 0.5), cy = st.H * (o.cy || 0.72);
  c.save();
  for (let i = 0; i < 90; i++) {
    const chuKy = 0.9 + bam(i * 193) * 0.9;
    const u = ((lt / chuKy) + bam(i * 197 + 3)) % 1;
    const goc = -Math.PI / 2 + (bam(i * 199) - 0.5) * 1.75;
    const dai = (140 + bam(i * 211) * 560) * (1 - Math.pow(1 - u, 2.2));
    const x = cx + Math.cos(goc) * dai + Math.sin(u * 10 + i) * 22 * u;
    const y = cy + Math.sin(goc) * dai + u * u * 210; // phun lên rồi lắng xuống
    c.globalAlpha = alpha * (1 - u) * 0.95;
    c.fillStyle = i % 3 ? "#FFD349" : "#7CFFB2";
    c.shadowColor = c.fillStyle; c.shadowBlur = 13;
    c.beginPath(); c.arc(x, y, 3.5 + bam(i * 223) * 7.5, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}
// Điều phối lớp động theo trường ĐỘNG: của cảnh. Không ghi ĐỘNG thì
// KHÔNG phủ hiệu ứng trang trí (Bom 2026-12-30: cấm bọt khí/hạt/sương
// phủ toàn video; chuyển động chỉ khi nội dung cảnh thật sự cần).
function veDongCanh(canh, idx, lt, alpha) {
  const ds = Array.isArray(canh.dong) ? canh.dong.slice() : [];
  if (!ds.length) return;
  ds.forEach(function (loai) {
    if (loai === "mua-roi") dongMuaRoi(lt, alpha);
    else if (loai === "mua-nang") dongMuaRoi(lt, alpha, { so: 230, toc: 2100, nghieng: -0.24 });
    else if (loai === "mua-lat-phat") dongMuaRoi(lt, alpha, { so: 80, toc: 1050, nghieng: -0.10 });
    else if (loai === "vet-mui") dongVetMui(lt, alpha);
    else if (loai === "hoi-boc") dongHoiBoc(lt, alpha);
    else if (loai === "hat-dau") dongHatDau(lt, alpha);
    else if (loai === "nuoc-tham") dongNuocTham(lt, alpha);
    else if (loai === "bao-tu") dongBaoTu(lt, alpha);
    else if (loai === "tin-hieu") dongTinHieu(lt, alpha);
    else if (loai === "set") dongSet(lt, alpha);
    else if (loai === "phan-tu") dongPhanTu(lt, alpha,
      { cx: idx % 2 ? 0.30 : 0.70, cy: idx % 2 ? 0.30 : 0.24 });
    else if (loai === "net-ve") dongNetVe(lt, alpha, canh);
    else if (loai === "mam-moc") dongMamMoc(lt, alpha, canh);
    else if (loai === "gio-quet") dongGioQuet(lt, alpha);
    else if (loai === "la-bay") dongLaBay(lt, alpha);
    else if (loai === "tia-nang") dongTiaNang(lt, alpha);
    else if (loai === "tien-canh") dongTienCanh(lt, alpha, idx);
    else if (loai === "aerosol") dongAerosolPhun(lt, alpha);
    else if (loai === "hat-sang") hatBay(lt, 46, "#FFE9A8", alpha * 0.9, 5);
    else if (loai === "canh-hoa") dongCanhHoa(lt, alpha);
    else if (loai === "bui-sang") dongBuiSang(lt, alpha);
    else if (loai === "nhap-nhay-den") dongNhapNhayDen(lt, alpha);
    else if (loai === "thanh-sang-thang-may") dongThanhSangThangMay(lt, alpha, idx);
    else if (loai === "quet-sang") dongQuetSangManh(lt, alpha, idx);
    else if (loai === "tien-canh-che") veTienCanhChe(lt, alpha, idx % 2 ? 1 : -1,
      ease(clamp(lt / Math.max(0.1, canh.thoiLuong || 4), 0, 1)));
    else if (loai === "cua-mo") dongCua(lt, alpha, canh, true);
    else if (loai === "cua-dong") dongCua(lt, alpha, canh, false);
    else if (loai === "den-bat") dongDenBatTat(lt, alpha, canh, true);
    else if (loai === "den-tat") dongDenBatTat(lt, alpha, canh, false);
    else if (loai === "bong-bong-suy-nghi") veBongBongSuyNghi(canh, lt, alpha, idx);
    else if (loai === "den-thang-may") dongThanhSangThangMay(lt, alpha, idx);
    // parallax-song/tho-nhan-vat/anime-sach chỉ sống trong veDienAnhSong.
  });
}

function veTheoNgonNgu(canh, idx, lt, alpha) {
  const nn = ngonNguHinh(canh);
  if (nn === "dong-thoi-gian") veDongThoiGian(canh, idx, lt, alpha);
  else if (nn === "cat-lop") veCatLop(canh, idx, lt, alpha);
  else if (nn === "bieu-do-cot") veBieuDoCot(canh, idx, lt, alpha);
  else if (nn === "so-lon-do-hoa" || nn === "the-do-hoa" || nn === "trich-do-hoa")
    veDoHoaKhac(canh, idx, lt, alpha, nn);
  else if (nn === "vat-ly-giot") veVatLyGiot(canh, idx, lt, alpha);
  else if (!canh.anhData) veDoHoaKhac(canh, idx, lt, alpha, "trich-do-hoa");
  else if (nn === "ho-so") veHoSo(canh, idx, lt, alpha);
  else if (nn === "ap-phich") veApPhich(canh, idx, lt, alpha);
  else if (nn === "ban-do-that") veBanDoThat(canh, idx, lt, alpha);
  else if (nn === "tranh") veTranh(canh, idx, lt, alpha);
  else if (nn === "chia-doi") veChiaDoi(canh, idx, lt, alpha);
  else if (nn === "zoom-chi-tiet") veZoomChiTiet(canh, idx, lt, alpha);
  else if (nn === "muc-diem-do") veMucDiemDo(canh, idx, lt, alpha);
  else if (nn === "ho-so-nghien-cuu") veHoSoNghienCuu(canh, idx, lt, alpha);
  else if (nn === "poster-lop-dat") vePosterLopDat(canh, idx, lt, alpha);
  else if (nn === "vi-mo") veViMo(canh, idx, lt, alpha);
  else if (nn === "dia-y-khoa") veDiaYKhoa(canh, idx, lt, alpha);
  else if (nn === "dien-anh-toi") veDienAnhToi(canh, idx, lt, alpha);
  else if (nn === "doodle") veDoodle(canh, idx, lt, alpha);
  else if (nn === "vu-tru-vector") veVuTruVector(canh, idx, lt, alpha);
  else if (nn === "poster-du-lieu") vePosterDuLieu(canh, idx, lt, alpha);
  else if (nn === "minh-hoa-day-khung") veMinhHoaDayKhung(canh, idx, lt, alpha);
  else if (nn === "nguyen-khung") veNguyenKhung(canh, idx, lt, alpha);
  else if (nn === "dien-anh-song") veDienAnhSong(canh, idx, lt, alpha);
  else veCanhAnh(canh, idx, lt, alpha); // dien-anh / ket: điện ảnh phủ khung
  // Cổng chuyển động: lớp động thật trong cảnh chồng lên mọi bố cục
  // (trừ bản đồ thật để không che nhãn/đảo, trừ nguyên khung đã thiết kế sẵn).
  // dien-anh-song tự vẽ lớp động trong khung (dưới chữ cố định), không phủ trùng.
  if (nn !== "ban-do-that" && nn !== "nguyen-khung" && nn !== "dien-anh-song")
    veDongCanh(canh, idx, lt, alpha);
}

// Nguyên khung: ảnh đính kèm đã là khung thiết kế hoàn chỉnh có chữ/nhãn.
// Hiển thị nguyên trạng phủ đúng khung, không phủ tối/hạt sáng/chữ trùng.
function veNguyenKhung(canh, idx, lt, alpha) {
  if (!veAnhPhuKin(canh, idx, lt, alpha)) veCanhAnh(canh, idx, lt, alpha);
}

// Minh họa đầy khung (truyện ảnh, Bom 2027-01-02): nền mờ phủ kín khung,
// ảnh minh họa nguyên vẹn (không cắt mặt/nhân vật) ở phần trên, zoom nhẹ
// chỉ lớp hình; tiêu đề + phụ đề cố định tuyệt đối ở đáy, không trôi theo hình.
function veMinhHoaDayKhung(canh, idx, lt, alpha) {
  const img = ANH_DA_TAI[idx];
  if (!img || !img.naturalWidth) { veCanhAnh(canh, idx, lt, alpha); return; }
  const u = ease(clamp(lt / Math.max(0.1, canh.thoiLuong || 4), 0, 1));
  c.save(); c.globalAlpha *= clamp(alpha, 0, 1);
  // Nền: chính ảnh phóng phủ kín + mờ + tối, không còn dải trống.
  const tiLeNen = Math.max(st.W / img.naturalWidth, st.H / img.naturalHeight) * 1.15;
  const nw = img.naturalWidth * tiLeNen, nh = img.naturalHeight * tiLeNen;
  try { c.filter = "blur(42px) brightness(0.55) saturate(1.15)"; } catch (e) {}
  c.drawImage(img, (st.W - nw) / 2, (st.H - nh) / 2, nw, nh);
  try { c.filter = "none"; } catch (e) {}
  c.restore();
  // Ảnh chính: nguyên vẹn theo chiều ngang, neo phần trên, zoom-in rất nhẹ.
  const zoom = 1 + 0.045 * u;
  const w = st.W * zoom, h = w * img.naturalHeight / img.naturalWidth;
  const yAnh = Math.max(0, st.H * 0.06 - (h - st.W * img.naturalHeight / img.naturalWidth) / 2);
  c.save(); c.globalAlpha *= clamp(alpha, 0, 1);
  c.shadowColor = "rgba(0,0,0,0.45)"; c.shadowBlur = 36; c.shadowOffsetY = 10;
  c.drawImage(img, (st.W - w) / 2, yAnh, w, h);
  c.restore();
  vePhuToi(alpha, 0.88);
  const safe = st.safe;
  const nhan = MAU_NHAN || "#FFB340";
  const yDay = safe.y + safe.h - 56;
  const phuDe = String(canh.loiDan || "").trim();
  let y = yDay;
  if (phuDe) {
    const coP = 40;
    const dongP = ngatDong(phuDe, coP, 600, safe.w, 3);
    const caoP = dongP.length * coP * 1.22;
    bongChu();
    veChuDong(phuDe, safe.x, y - caoP, { co: coP, dam: 600,
      mau: "rgba(255,255,255,0.94)", rong: safe.w, maxDong: 3,
      alpha: alpha, caoDong: coP * 1.22 });
    hetBong();
    y = y - caoP - 30;
  }
  const chu = String(canh.chu || "").trim();
  if (chu) {
    const co = chonCo(chu, st.isPortrait ? 68 : 56, 36, 800, safe.w, 2);
    const dong = ngatDong(chu, co, 800, safe.w, 2);
    const cao = dong.length * co * 1.16;
    hop(safe.x, y - cao - 28, 72, 9, 4, nhan, alpha);
    bongChu();
    veChuDong(chu, safe.x, y - cao, { co: co, dam: 800, mau: "#FFFFFF",
      rong: safe.w, maxDong: 2, alpha: alpha, caoDong: co * 1.16 });
    hetBong();
  }
  veNguon(canh, alpha, "#FFFFFF", "left");
}


// ===== Điện ảnh sống (cinematic real-motion, 2027-01-02) =====
// HÌNH: dien-anh-song — ảnh cảnh dựng 3 lớp parallax thật, KHÔNG pan/zoom
// toàn ảnh: (1) nền chính ảnh mờ + tối trôi rất chậm, (2) lớp giữa sắc nét
// cắt 56 dải ngang, mỗi dải lệch sine theo chiều sâu — chỉ vùng dưới/vùng
// nhân vật thở và đung đưa, vùng trên giữ yên, (3) tiền cảnh che mờ trôi
// ngược hướng máy. Hiệu ứng theo nội dung: mưa khi lời dẫn nhắc mưa, cánh
// hoa, bụi sáng, đèn nhấp nháy, thanh sáng thang máy, quét sáng, cửa mở/
// đóng, đèn bật/tắt. Chữ tiêu đề + phụ đề cố định tuyệt đối ở đáy.
function dongCanhHoa(lt, alpha) {
  c.save();
  for (let i = 0; i < 26; i++) {
    const chuKy = 4.2 + bam(i * 229) * 3.2;
    const u = ((lt / chuKy) + bam(i * 233 + 5)) % 1;
    const x = st.W * bam(i * 239) + Math.sin(u * 9 + i * 2.3) * 130 - u * 90;
    const y = -50 + u * (st.H * 0.96);
    const r = 13 + bam(i * 241) * 19;
    c.save(); c.translate(x, y);
    c.rotate(Math.sin(lt * 1.8 + i * 1.7) * 1.1 + u * 2.4);
    c.globalAlpha = alpha * (u > 0.92 ? (1 - u) / 0.08 : 0.92);
    c.fillStyle = ["#F6C6D8", "#EFA8C0", "#F9DCE6", "#E88CA8"][i % 4];
    c.beginPath();
    c.moveTo(0, -r);
    c.bezierCurveTo(r * 0.9, -r * 0.35, r * 0.62, r * 0.75, 0, r);
    c.bezierCurveTo(-r * 0.62, r * 0.75, -r * 0.9, -r * 0.35, 0, -r);
    c.fill(); c.restore();
  }
  c.restore();
}
function dongBuiSang(lt, alpha) {
  // Bụi sáng trong vệt nắng: hạt nhỏ trôi ngang chậm + quầng mờ lớn.
  hatBay(lt, 52, "#FFE9C4", alpha * 0.75, 3.2);
  c.save();
  for (let i = 0; i < 10; i++) {
    const x = ((bam(i * 251) * (st.W + 300) + lt * (12 + i * 3)) % (st.W + 300)) - 150;
    const y = st.H * (0.14 + bam(i * 257) * 0.6) + Math.sin(lt * 0.6 + i * 2) * 34;
    const r = 42 + bam(i * 263) * 88;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(255,238,200,0.13)");
    g.addColorStop(1, "rgba(255,238,200,0)");
    c.globalAlpha = alpha; c.fillStyle = g;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}
function dongNhapNhayDen(lt, alpha) {
  // Đèn huỳnh quang nhấp nháy xác định: phần lớn ổn định, thỉnh thoảng
  // sụt sáng ngắn + quầng đèn trên đỉnh khung phập phồng.
  const buoc = Math.floor(lt * 16);
  const r = bam(buoc * 7 + 3);
  const sut = r > 0.86 ? (r - 0.86) / 0.14 : 0;
  const phapPhong = 0.5 + 0.5 * Math.sin(lt * 7.3) * Math.sin(lt * 2.1);
  c.save();
  const g = c.createLinearGradient(0, 0, 0, st.H * 0.55);
  g.addColorStop(0, "rgba(220,238,255," + (0.10 + 0.07 * phapPhong) + ")");
  g.addColorStop(1, "rgba(220,238,255,0)");
  c.globalAlpha = alpha * (1 - sut * 0.8); c.fillStyle = g;
  c.fillRect(0, 0, st.W, st.H * 0.55);
  if (sut > 0.02) {
    c.globalAlpha = alpha * sut * 0.34; c.fillStyle = "#04070C";
    c.fillRect(0, 0, st.W, st.H);
  }
  c.restore();
}
function dongThanhSangThangMay(lt, alpha, idx) {
  // Thanh sáng tầng lướt qua khi thang chạy: dải sáng ngang + quầng,
  // chạy dọc khung ngược chiều chuyển động của cabin.
  const huong = idx % 2 ? 1 : -1;
  const khoang = st.H / 2.6;
  c.save();
  for (let i = 0; i < 4; i++) {
    const y = ((i * khoang + huong * lt * 330) % (st.H + khoang) + st.H + khoang) % (st.H + khoang) - khoang / 2;
    const g = c.createLinearGradient(0, y - 90, 0, y + 90);
    g.addColorStop(0, "rgba(255,214,150,0)");
    g.addColorStop(0.5, "rgba(255,214,150,0.20)");
    g.addColorStop(1, "rgba(255,214,150,0)");
    c.globalAlpha = alpha; c.fillStyle = g;
    c.fillRect(0, y - 90, st.W, 180);
    c.globalAlpha = alpha * 0.85; c.fillStyle = "rgba(255,232,190,0.9)";
    c.shadowColor = "#FFD696"; c.shadowBlur = 26;
    c.fillRect(0, y - 3, st.W, 6);
    c.shadowBlur = 0;
  }
  c.restore();
}
function dongQuetSangManh(lt, alpha, idx) {
  const chuKy = 5.2;
  const u = ((lt + (idx % 3) * 1.7) % chuKy) / chuKy;
  const x = -st.W * 0.7 + u * st.W * 2.4;
  const g = c.createLinearGradient(x, 0, x + st.W * 0.5, st.H * 0.8);
  g.addColorStop(0, "rgba(255,244,214,0)");
  g.addColorStop(0.5, "rgba(255,244,214,0.17)");
  g.addColorStop(1, "rgba(255,244,214,0)");
  c.save(); c.globalAlpha *= clamp(alpha, 0, 1);
  c.fillStyle = g; c.fillRect(0, 0, st.W, st.H); c.restore();
}
function dongCua(lt, alpha, canh, mo) {
  // Hai cánh cửa kim loại: mở ra đầu cảnh (mo) hoặc khép lại cuối cảnh.
  const dur = Math.max(0.1, canh.thoiLuong || 4);
  const p = mo ? ease(clamp(lt / 0.95, 0, 1))
    : 1 - ease(clamp((lt - (dur - 0.95)) / 0.95, 0, 1));
  if (p >= 0.999) return;
  const rongCanh = (1 - p) * st.W / 2;
  c.save(); c.globalAlpha *= clamp(alpha, 0, 1);
  [-1, 1].forEach(function (ben) {
    const x = ben < 0 ? 0 : st.W - rongCanh;
    const g = c.createLinearGradient(x, 0, x + rongCanh, 0);
    g.addColorStop(0, "#141A22"); g.addColorStop(0.75, "#2A3442");
    g.addColorStop(1, "#0C1016");
    c.fillStyle = g; c.fillRect(x, 0, rongCanh, st.H);
    // Gân dọc + vệt sáng khe cửa giữa.
    c.fillStyle = "rgba(255,255,255,0.07)";
    for (let i = 1; i < 4; i++) c.fillRect(x + rongCanh * i / 4, 0, 3, st.H);
    c.fillStyle = "rgba(255,226,170,0.85)";
    c.shadowColor = "#FFE2AA"; c.shadowBlur = 22;
    c.fillRect(ben < 0 ? rongCanh - 3 : st.W - rongCanh, 0, 3, st.H);
    c.shadowBlur = 0;
  });
  c.restore();
}
function dongDenBatTat(lt, alpha, canh, bat) {
  const dur = Math.max(0.1, canh.thoiLuong || 4);
  const toi = bat ? (1 - ease(clamp(lt / 0.85, 0, 1)))
    : ease(clamp((lt - (dur - 0.85)) / 0.85, 0, 1));
  if (toi <= 0.01) return;
  c.save(); c.globalAlpha = clamp(alpha, 0, 1) * toi * 0.94;
  c.fillStyle = "#02040A"; c.fillRect(0, 0, st.W, st.H); c.restore();
}
function veTienCanhChe(lt, alpha, huong, u) {
  // Tiền cảnh che mờ (occluder): khối tối mềm hai mép + góc dưới trôi
  // NGƯỢC hướng máy, đung đưa nhẹ — lớp gần nhất của parallax.
  const dich = -huong * 46 * (u - 0.5) + Math.sin(lt * 0.55) * 9;
  c.save(); c.globalAlpha *= clamp(alpha, 0, 1);
  const gTrai = c.createLinearGradient(0, 0, st.W * 0.30, 0);
  gTrai.addColorStop(0, "rgba(4,6,12,0.62)");
  gTrai.addColorStop(1, "rgba(4,6,12,0)");
  c.fillStyle = gTrai; c.fillRect(dich - 60, 0, st.W * 0.30 + 60, st.H);
  const gPhai = c.createLinearGradient(st.W, 0, st.W * 0.70, 0);
  gPhai.addColorStop(0, "rgba(4,6,12,0.58)");
  gPhai.addColorStop(1, "rgba(4,6,12,0)");
  c.fillStyle = gPhai; c.fillRect(st.W * 0.70 + dich, 0, st.W * 0.30 + 60, st.H);
  // Bóng mờ ngoài tiêu điểm ở góc dưới (vai/người qua tiền cảnh).
  [[0.02, 0.99, 0.34], [0.99, 1.02, 0.30], [0.06, 0.06, 0.20]].forEach(function (b, i) {
    const bx = st.W * b[0] + dich * (1.4 + i * 0.4);
    const by = st.H * b[1] + Math.sin(lt * 0.7 + i * 2.2) * 12;
    const r = st.W * b[2];
    const g = c.createRadialGradient(bx, by, 0, bx, by, r);
    g.addColorStop(0, "rgba(3,5,10,0.55)");
    g.addColorStop(1, "rgba(3,5,10,0)");
    c.fillStyle = g;
    c.beginPath(); c.arc(bx, by, r, 0, Math.PI * 2); c.fill();
  });
  c.restore();
}
function suyDongTuLoiDan(canh) {
  const s = boDau([canh.loiDan, canh.chu, canh.anhMoTa].filter(Boolean).join(" "));
  const ra = [];
  if (/\\bmua\\b|con mua|troi mua/.test(s)) ra.push("mua-roi");
  if (/thang may/.test(s)) ra.push("thanh-sang-thang-may");
  if (/\\bcua\\b.*\\b(mo|khep|dong)\\b|\\bmo cua\\b|\\bcua thang\\b/.test(s)) ra.push("cua-mo");
  if (/canh hoa|hoa roi|hoa nhai|hoa phuong|hoa dao/.test(s)) ra.push("canh-hoa");
  if (/nhap nhay|chop tat|den chop|mat dien/.test(s)) ra.push("nhap-nhay-den");
  if (/\\bbui\\b|hat bui/.test(s)) ra.push("bui-sang");
  if (/anh sang|vet sang|nang xien|tia nang|hoang hon|binh minh/.test(s)) ra.push("quet-sang");
  const goc = [canh.loiDan, canh.chu].filter(Boolean).join(" ");
  if (goc.indexOf("?") >= 0 || /suy nghi|nghi tham|tu hoi|trong dau|phan van/.test(s))
    ra.push("bong-bong-suy-nghi");
  if (/anime/.test(s)) ra.push("anime-sach");
  return ra;
}
function veBongBongSuyNghi(canh, lt, alpha, idx) {
  // Bong bóng suy nghĩ anime: mây trắng viền sạch nảy vào (easeBack) khi
  // cảnh có câu hỏi, bob nhẹ, đuôi bóng tròn dẫn về phía nhân vật.
  // Nội dung = câu chứa dấu ? trong lời dẫn (cắt gọn), không bịa thêm.
  const loi = String(canh.loiDan || "");
  const cau = (loi.match(/[^.!?…]*\\?/) || [""])[0]
    .replace(/^[“"'\s]+|[”"'\s]+$/g, "").trim();
  let chu = cau || String(canh.chu || "").trim() || "…?";
  if (chu.length > 72) chu = chu.slice(0, 69).trim() + "…?";
  const p = easeBack(clamp((lt - 0.35) / 0.55, 0, 1));
  if (p <= 0.01) return;
  const bob = Math.sin(lt * 2.1 + idx * 1.4) * 9;
  const nghieng = Math.sin(lt * 1.6 + idx) * 0.022;
  const bw = st.W * 0.52, bh = st.H * 0.135;
  const cx = st.W * 0.70, cy = st.H * 0.155 + bob;
  c.save(); c.globalAlpha *= clamp(alpha, 0, 1);
  c.translate(cx, cy); c.rotate(nghieng); c.scale(p, p);
  c.fillStyle = "rgba(255,255,255,0.97)";
  c.strokeStyle = "rgba(28,34,48,0.85)"; c.lineWidth = 4;
  [[-bw * 0.34, bh * 0.62, 17], [-bw * 0.46, bh * 0.92, 11]].forEach(function (b) {
    c.beginPath(); c.arc(b[0], b[1], b[2], 0, Math.PI * 2); c.fill(); c.stroke();
  });
  c.shadowColor = "rgba(10,16,30,0.30)"; c.shadowBlur = 22; c.shadowOffsetY = 8;
  c.beginPath();
  const soBong = 14;
  for (let i = 0; i < soBong; i++) {
    const a = i / soBong * Math.PI * 2;
    const bx = Math.cos(a) * bw * 0.46, by = Math.sin(a) * bh * 0.42;
    const r = 34 + bam(i * 7 + idx * 31) * 22;
    c.moveTo(bx + r, by);
    c.arc(bx, by, r, 0, Math.PI * 2);
  }
  c.fill();
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  c.beginPath(); c.ellipse(0, 0, bw * 0.50, bh * 0.50, 0, 0, Math.PI * 2);
  c.fillStyle = "rgba(255,255,255,0.97)"; c.fill();
  c.strokeStyle = "rgba(28,34,48,0.55)"; c.lineWidth = 3.5; c.stroke();
  const co = chonCo(chu, 40, 27, 800, bw * 0.82, 3);
  const dongChu = ngatDong(chu, co, 800, bw * 0.82, 3);
  veChuDong(chu, 0, -dongChu.length * co * 1.16 / 2,
    { co: co, dam: 800, mau: "#1C2230", rong: bw * 0.82, maxDong: 3,
      alpha: alpha, caoDong: co * 1.16, can: "center" });
  c.restore();
}

function veDienAnhSong(canh, idx, lt, alpha) {
  const img = ANH_DA_TAI[idx];
  if (!img || !img.naturalWidth) { veCanhAnh(canh, idx, lt, alpha); return; }
  const dur = Math.max(0.1, canh.thoiLuong || 4);
  const u = ease(clamp(lt / dur, 0, 1));
  const cd = String(canh.chuyenDongAnh || "");
  const huong = (cd.indexOf("trai") >= 0 || cd.indexOf("nguoc") >= 0) ? -1
    : cd.indexOf("phai") >= 0 ? 1 : (idx % 2 ? 1 : -1);
  const dong = Array.isArray(canh.dong) ? canh.dong.slice() : [];
  suyDongTuLoiDan(canh).forEach(function (d) { if (dong.indexOf(d) < 0) dong.push(d); });
  const co = function (d) { return dong.indexOf(d) >= 0; };
  // Anime nét sạch: nền sáng hơn, tiền cảnh nhẹ tay, sway vùng nhân vật
  // rõ hơn một chút (cử chỉ/thở), bong bóng suy nghĩ khi có câu hỏi.
  const anime = co("anime-sach") || /anime/.test(boDau(canh.anhMoTa || ""));
  // Lớp 1 — nền: chính ảnh phóng phủ kín, mờ + tối, trôi rất chậm.
  const tiLeNen = Math.max(st.W / img.naturalWidth, st.H / img.naturalHeight) * 1.24;
  const nw = img.naturalWidth * tiLeNen, nh = img.naturalHeight * tiLeNen;
  const dxNen = -huong * 30 * (u - 0.5) + Math.sin(lt * 0.35 + idx) * 7;
  const dyNen = Math.cos(lt * 0.28 + idx * 2) * 9;
  c.save(); c.globalAlpha *= clamp(alpha, 0, 1);
  try { c.filter = anime ? "blur(14px) brightness(0.70) saturate(1.06)"
    : "blur(20px) brightness(0.52) saturate(1.14)"; } catch (e) {}
  c.drawImage(img, (st.W - nw) / 2 + dxNen, (st.H - nh) / 2 + dyNen, nw, nh);
  try { c.filter = "none"; } catch (e) {}
  c.restore();
  // Lớp 2 — giữa sắc nét, lùi vào trong khung để lộ nền parallax; cắt
  // dải ngang, lệch sine chỉ vùng dưới/vùng nhân vật (thở + đung đưa),
  // vùng trên giữ yên. Không pan/zoom toàn ảnh.
  const mx = st.W * 0.035, my = st.H * 0.042;
  const mw = st.W - mx * 2, mh = st.H * 0.755;
  const zoomGiua = 1.075 + 0.010 * Math.sin(lt * 0.85 + idx * 1.3) + 0.028 * u;
  const tiLe = Math.max(mw / img.naturalWidth, mh / img.naturalHeight) * zoomGiua;
  const w = img.naturalWidth * tiLe, h = img.naturalHeight * tiLe;
  const dxGiua = huong * 13 * (u - 0.5);
  const x0 = mx + (mw - w) / 2 + dxGiua;
  const y0 = my - (h - mh) * 0.16 + Math.sin(lt * 0.6 + idx) * 4;
  c.save(); c.globalAlpha *= clamp(alpha, 0, 1);
  c.shadowColor = "rgba(0,0,0,0.55)"; c.shadowBlur = 42; c.shadowOffsetY = 14;
  c.fillStyle = "#000";
  c.beginPath(); c.roundRect(mx, my, mw, mh, 30); c.fill();
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  c.beginPath(); c.roundRect(mx, my, mw, mh, 30); c.clip();
  const soDai = 56, caoDai = mh / soDai;
  for (let i = 0; i < soDai; i++) {
    const yDai = my + i * caoDai;
    const rel = (i + 0.5) / soDai;
    // Trọng số vùng nhân vật: 0 ở 36% trên, tăng dần xuống đáy.
    const tt = clamp((rel - 0.36) / 0.52, 0, 1);
    const trongSo = tt * tt * (3 - 2 * tt);
    const bienDo = anime ? 11 : 8.5;
    const sway = (Math.sin(lt * 1.35 + rel * 4.4 + idx * 1.7) * bienDo
      + Math.sin(lt * 2.3 + rel * 7.0 + idx) * bienDo * 0.28
      + Math.sin(lt * 0.9 + idx) * 3.2) * trongSo;
    const tho = Math.sin(lt * 0.85 + rel * 2.1 + idx) * 2.4 * trongSo;
    const sy = (yDai - y0 - tho) / h * img.naturalHeight;
    const sh = (caoDai + 1.6) / h * img.naturalHeight;
    c.drawImage(img, 0, sy, img.naturalWidth, sh,
      x0 + sway, yDai, w, caoDai + 1.6);
  }
  // Ánh sáng sống trên lớp giữa.
  if (co("thanh-sang-thang-may")) dongThanhSangThangMay(lt, alpha, idx);
  if (co("nhap-nhay-den")) dongNhapNhayDen(lt, alpha);
  if (co("quet-sang")) dongQuetSangManh(lt, alpha, idx);
  c.restore();
  // Hiệu ứng khí quyển + lớp 3 tiền cảnh che trôi ngược.
  if (co("mua-nang")) dongMuaRoi(lt, alpha, { so: 230, toc: 2100, nghieng: -0.24 });
  else if (co("mua-lat-phat")) dongMuaRoi(lt, alpha, { so: 80, toc: 1050, nghieng: -0.10 });
  else if (co("mua-roi")) dongMuaRoi(lt, alpha);
  if (co("canh-hoa")) dongCanhHoa(lt, alpha);
  if (co("la-bay")) dongLaBay(lt, alpha);
  if (co("bui-sang") || co("hat-sang")) dongBuiSang(lt, alpha);
  if (co("tia-nang")) dongTiaNang(lt, alpha);
  if (co("vet-mui")) dongVetMui(lt, alpha);
  if (co("tin-hieu")) dongTinHieu(lt, alpha);
  veTienCanhChe(lt, alpha * (anime ? 0.55 : 1), huong, u);
  if (co("bong-bong-suy-nghi")) veBongBongSuyNghi(canh, lt, alpha, idx);
  // Chữ cố định tuyệt đối ở đáy (không trôi theo bất kỳ lớp hình nào).
  vePhuToi(alpha, 0.90);
  const safe = st.safe;
  const nhan = MAU_NHAN || "#FFB340";
  const aChu = alpha * clamp(vao(lt, 0.12, 0.55), 0, 1);
  let y = safe.y + safe.h - 40;
  const phuDe = String(canh.loiDan || "").trim().split(/\s+/).slice(0, 44).join(" ");
  if (phuDe) {
    const coP = st.isPortrait ? 39 : 34;
    const dongP = ngatDong(phuDe, coP, 600, safe.w, 3);
    const caoP = dongP.length * coP * 1.24;
    bongChu();
    veChuDong(phuDe, safe.x, y - caoP, { co: coP, dam: 600,
      mau: "rgba(255,255,255,0.95)", rong: safe.w, maxDong: 3,
      alpha: aChu, caoDong: coP * 1.24 });
    hetBong();
    y = y - caoP - 26;
  }
  const chu = String(canh.chu || "").trim();
  if (chu) {
    const co = chonCo(chu, st.isPortrait ? 64 : 54, 34, 800, safe.w, 2);
    const dongChu = ngatDong(chu, co, 800, safe.w, 2);
    const cao = dongChu.length * co * 1.16;
    hop(safe.x, y - cao - 26, 72, 9, 4, nhan, aChu);
    bongChu();
    veChuDong(chu, safe.x, y - cao, { co: co, dam: 800, mau: "#FFFFFF",
      rong: safe.w, maxDong: 2, alpha: aChu, caoDong: co * 1.16 });
    hetBong();
  }
  if (co("cua-mo")) dongCua(lt, alpha, canh, true);
  if (co("cua-dong")) dongCua(lt, alpha, canh, false);
  if (co("den-bat")) dongDenBatTat(lt, alpha, canh, true);
  if (co("den-tat")) dongDenBatTat(lt, alpha, canh, false);
  veNguon(canh, alpha, "#FFFFFF", "left");
}
// Chuyển cảnh theo nội dung: phủ lên đầu cảnh mới theo tiến trình u 0..1.
function veChuyenCanhNoiDung(kieu, u) {
  if (u >= 1) return;
  if (kieu === "cua-mo") {
    const rongCanh = (1 - u) * st.W / 2;
    c.save();
    [-1, 1].forEach(function (ben) {
      const x = ben < 0 ? 0 : st.W - rongCanh;
      const g = c.createLinearGradient(x, 0, x + rongCanh, 0);
      g.addColorStop(0, "#11161F"); g.addColorStop(0.8, "#283242");
      g.addColorStop(1, "#0B0F16");
      c.fillStyle = g; c.fillRect(x, 0, rongCanh, st.H);
      c.fillStyle = "rgba(255,226,170,0.9)";
      c.shadowColor = "#FFE2AA"; c.shadowBlur = 24;
      c.fillRect(ben < 0 ? rongCanh - 3 : st.W - rongCanh, 0, 3, st.H);
      c.shadowBlur = 0;
    });
    c.restore();
  } else if (kieu === "quet-sang") {
    const x = -st.W * 0.6 + u * st.W * 2.2;
    const g = c.createLinearGradient(x, 0, x + st.W * 0.55, st.H * 0.7);
    g.addColorStop(0, "rgba(255,244,214,0)");
    g.addColorStop(0.5, "rgba(255,244,214,0.42)");
    g.addColorStop(1, "rgba(255,244,214,0)");
    c.save(); c.fillStyle = g; c.fillRect(0, 0, st.W, st.H); c.restore();
  } else if (kieu === "den-tat" || kieu === "den-bat") {
    c.save(); c.globalAlpha = (1 - u) * 0.96;
    c.fillStyle = "#02040A"; c.fillRect(0, 0, st.W, st.H); c.restore();
  } else if (kieu === "mua-tran") {
    c.save();
    const xRanh = u * (st.W + 320) - 160;
    const g = c.createLinearGradient(xRanh - 320, 0, xRanh, 0);
    g.addColorStop(0, "rgba(10,18,30,0)");
    g.addColorStop(1, "rgba(10,18,30,0.88)");
    c.fillStyle = g; c.fillRect(0, 0, Math.max(0, xRanh), st.H);
    c.restore();
    dongMuaRoi(u * 2.2, 0.9);
  }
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
  const daiChuyen = kieu === "mo" || kieu === "mo-dan" ? 0.5
    : kieu === "zoom" || kieu === "phong" ? 0.45
    : kieu.indexOf("lia") === 0 ? 0.38
    : kieu === "cua-mo" ? 0.8
    : kieu === "quet-sang" || kieu === "mua-tran" ? 0.65
    : kieu === "den-tat" || kieu === "den-bat" ? 0.75 : 0;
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
  // Chuyển cảnh theo nội dung phủ trên cảnh mới (cửa mở/quét sáng/đèn/mưa).
  if (u < 1) veChuyenCanhNoiDung(kieu, u);
});
</script>
</body>
</html>`;
}
