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
// ===== Ảnh minh họa AI theo cảnh (chuẩn hình-trước, chữ hỗ trợ) =====
// canh.anhData: data URI ảnh đã nhúng lúc chuẩn bị (tự chứa, không phụ thuộc mạng).
const ANH_DA_TAI = {};
async function taiAnhCanh() {
  const ds = [];
  CANH.forEach(function (canh, i) {
    if (!canh.anhData) return;
    const img = new Image();
    img.src = canh.anhData;
    ANH_DA_TAI[i] = img;
    ds.push(img.decode ? img.decode().catch(function () {}) : Promise.resolve());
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
  let zoom = 1.10 + 0.12 * u, dx = 0, dy = 0;
  if (cd === "zoom-out" || cd === "thu-nho") zoom = 1.24 - 0.12 * u;
  else if (cd === "tinh") zoom = 1.06;
  else if (cd.indexOf("pan") === 0 || cd.indexOf("lia") === 0) {
    zoom = 1.18;
    const huong = cd.indexOf("phai") >= 0 ? 1 : cd.indexOf("trai") >= 0 ? -1 : (idx % 2 ? 1 : -1);
    if (cd.indexOf("len") >= 0) dy = -0.05 * st.H * (u - 0.5);
    else if (cd.indexOf("xuong") >= 0) dy = 0.05 * st.H * (u - 0.5);
    else dx = huong * 0.06 * st.W * (u - 0.5);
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
// Cảnh có ảnh: ảnh chiếm toàn khung, chữ/số/thẻ/cột chỉ là lớp hỗ trợ ở đáy.
// Biến thể theo canh.hinh: toan-canh | so-lon | the | trich | cot | ket;
// không ghi thì tự chọn theo dữ liệu cảnh (SỐ -> so-lon, CỘT -> cot, THẺ -> the).
function veCanhAnh(canh, idx, lt, alpha) {
  if (!veAnhPhuKin(canh, idx, lt, alpha)) {
    nenMau(MAU_NEN || "#101828", "#0B1220", "rgba(255,255,255,0.05)");
  }
  const bienThe = canh.hinh && ["toan-canh", "so-lon", "the", "trich", "cot", "ket"].indexOf(canh.hinh) >= 0
    ? canh.hinh
    : (canh.cot && canh.cot.length ? "cot" : canh.so ? "so-lon"
      : (canh.the && canh.the.length ? "the" : "toan-canh"));
  vePhuToi(alpha, bienThe === "trich" ? 0.55 : 0.84);
  const safe = st.safe;
  const nhan = MAU_NHAN || "#FFB340";
  const pVao = vao(lt, 0.15, 0.6);
  const dich = 34 * (1 - clamp(pVao, 0, 1));
  const aChu = alpha * clamp(pVao, 0, 1);
  // Nhãn phong cách nhỏ ở đỉnh (nếu preset có tên).
  if (TEN_PHONG_CACH) veNhanPhongCach(safe.x, safe.y, alpha, "#FFFFFF", "left");
  const chu = String(canh.chu || "").trim();
  const yDay = safe.y + safe.h - 18;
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
  events: CANH.slice(1).map((canh) => ({ t: canh.batDau || 0, sfx: "whoosh", gain: 0.4 })),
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
  let alpha = ease(lt / 0.3);
  if (idx < CANH.length - 1 && canh.thoiLuong)
    alpha *= clamp((canh.thoiLuong - lt) / 0.3, 0, 1);
  apPreset(canh.preset || null);
  if (canh.anhData) { veCanhAnh(canh, idx, lt, alpha); return; }
  const tenMau = canh.phongCachMau && NHA_MAY_VE[canh.phongCachMau]
    ? canh.phongCachMau : ${JSON.stringify(slug)};
  layHamVe(tenMau, canh.preset || null)(canh, idx, lt, alpha);
});
</script>
</body>
</html>`;
}
