// Mẫu cảnh "ban-do-vox": bản đồ biên tập kiểu Vox (giấy kem, đất cát vàng,
// biển xanh nhạt, điểm nhấn đỏ/teal) cho phim giải thích dựng bằng code.
//
// taoTrang(data) chạy ở Node lúc sinh phim và trả về chuỗi index.html hoàn chỉnh.
// Dữ liệu đường biên được nhúng thẳng vào HTML dưới dạng JSON.
// Nguồn đường biên: geoBoundaries gbOpen VNM ADM0 CC BY 4.0, đã rút gọn.
import { VIET_NAM_RINGS, HOANG_SA, TRUONG_SA } from "./du-lieu-viet-nam.mjs";

// Nhúng JSON an toàn vào <script>: escape "<" để không vỡ thẻ đóng script.
function jsonAnToan(value) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ---- preset phong cách: data.preset {bangMau:[nen,chinh,nhan], chuyenDong, boCuc, tenPhongCach}
// Không có preset (hoặc trường thiếu/sai) thì giữ nguyên diện mạo mặc định.
function chuanHoaTen(v) {
  return String(v || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();
}
function mauHopLe(v) {
  return /^#[0-9a-fA-F]{6}$/.test(String(v || "")) ? String(v).toUpperCase() : null;
}
function doSang(hex) {
  const k = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)));
  return 0.2126 * k[0] + 0.7152 * k[1] + 0.0722 * k[2];
}
// Chữ trên nền nen: ưu tiên màu chinh, tương phản yếu thì chuyển đen/trắng theo nền.
function mauChuTren(nen, chinh) {
  const l1 = doSang(nen), l2 = doSang(chinh);
  const tuongPhan = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  if (tuongPhan >= 3) return chinh;
  return l1 > 0.35 ? "#211A12" : "#F7F3EA";
}
function docPreset(data, macDinh, boCucHopLe) {
  const pr = (data && typeof data.preset === "object" && data.preset) || {};
  const bm = Array.isArray(pr.bangMau) ? pr.bangMau : [];
  const nen = mauHopLe(bm[0]), chinh = mauHopLe(bm[1]), nhan = mauHopLe(bm[2]);
  const cd = chuanHoaTen(pr.chuyenDong);
  const bc = chuanHoaTen(pr.boCuc);
  return {
    coBangMau: Boolean(nen || chinh || nhan),
    nen: nen || macDinh[0], chinh: chinh || macDinh[1], nhan: nhan || macDinh[2],
    chuyenDong: ["nay", "bat", "nhay"].includes(cd) ? "nay"
      : ["truot", "truot-ngang", "slide"].includes(cd) ? "truot" : "mem",
    boCuc: boCucHopLe[bc] || "mac-dinh",
    tenPhongCach: String(pr.tenPhongCach || ""),
  };
}

export function taoTrang(data) {
  const title = escapeHtml(data?.ten || "Bản đồ Việt Nam");
  const preset = docPreset(data, ["#F3EAD8", "#2B2118", "#C0392B"], {
    "tieu-de-duoi": "tieu-de-duoi", "duoi": "tieu-de-duoi",
    "can-trai": "can-trai", "trai": "can-trai",
    "can-giua": "can-giua", "giua": "can-giua", "trung-tam": "can-giua",
  });
  const P = preset.coBangMau;
  // nen = giấy nền, chinh = đất/màu chính, nhan = điểm nhấn (đường biên, ghim, gạch tiêu đề).
  const mau = {
    nen: preset.nen, chinh: preset.chinh, nhan: preset.nhan,
    giay: preset.nen,
    bien: P ? preset.chinh + "30" : "#DCEEF5",
    dat: P ? preset.chinh : "#E9C87E",
    vienDat: P ? preset.nhan : "#8A6D3B",
    muc: P ? mauChuTren(preset.nen, preset.chinh) : "#2B2118",
    do: preset.nhan,
    teal: P ? preset.nhan : "#1F8A7A",
    amber: P ? preset.nhan : "#E08A1E",
    chip: P ? preset.nen + "F2" : "rgba(255,250,238,0.95)",
    tamCham: P ? preset.nen : "#FFF7E8",
    chamGiay: P ? preset.chinh + "29" : "rgba(170,145,105,0.16)",
    chamBien: P ? preset.chinh + "24" : "rgba(90,140,170,0.14)",
    luoiBien: P ? preset.chinh + "33" : "rgba(90,140,170,0.20)",
    vienPanel: P ? preset.chinh + "59" : "rgba(138,109,59,0.35)",
    bongDat: P ? preset.chinh + "2E" : "rgba(120,90,50,0.18)",
    vongDao: P ? preset.nhan + "A6" : "rgba(138,109,59,0.65)",
    vienChip: P ? preset.chinh + "73" : "rgba(138,109,59,0.45)",
    bongChip: P ? preset.chinh + "33" : "rgba(43,33,24,0.20)",
    bongSo: P ? preset.chinh + "38" : "rgba(43,33,24,0.22)",
    quangBien: P ? preset.nhan + "8C" : "rgba(192,57,43,0.55)",
    nhanDao: P ? mauChuTren(preset.nen, preset.chinh) : "#6B5320",
  };
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>
@font-face { font-family: "Be Vietnam Pro"; font-weight: 600; src: url("/assets/fonts/BeVietnamPro-SemiBold.ttf") format("truetype"); }
@font-face { font-family: "Be Vietnam Pro"; font-weight: 800; src: url("/assets/fonts/BeVietnamPro-ExtraBold.ttf") format("truetype"); }
</style>
<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script>
</head>
<body>
<script type="module">
import { ExplainerStage } from "/core/runtime/stage.js";
import { clamp, Easing, lerp } from "/core/runtime/motion.js";

// Đường biên Việt Nam: geoBoundaries gbOpen VNM ADM0 CC BY 4.0, đã rút gọn.
// Hoàng Sa / Trường Sa: cụm đảo sơ đồ phía đông bờ biển, [kinh độ, vĩ độ, bán kính độ].
const DATA = ${jsonAnToan(data)};
const RINGS = ${jsonAnToan(VIET_NAM_RINGS)};
const HOANG_SA = ${jsonAnToan(HOANG_SA)};
const TRUONG_SA = ${jsonAnToan(TRUONG_SA)};
const PRESET = ${jsonAnToan(preset)};
const MAU = ${jsonAnToan(mau)};
const MAIN = RINGS[0] || [];
const ISLAND_RINGS = RINGS.slice(1);
const CANH = (DATA.canh && DATA.canh.length) ? DATA.canh : [{ loiDan: "", chu: DATA.ten || "", hinh: "", nhan: [], vung: null, so: null, batDau: 0, thoiLuong: DATA.tongThoiLuong || 5 }];

const st = new ExplainerStage({
  id: "ban-do-vox",
  title: DATA.ten,
  bg: MAU.nen,
  fps: 30,
  aspect: DATA.kho,
  duration: DATA.tongThoiLuong,
  chapters: CANH.map(function (c, i) {
    return { start: c.batDau, title: c.chu || ("Cảnh " + (i + 1)), end: c.batDau + c.thoiLuong };
  }),
  events: CANH.map(function (c, i) {
    return { t: c.batDau, sfx: i === 0 ? "pop" : "whoosh", gain: 0.5 };
  }),
});
st.meta.bgm = DATA.nhac;
st.meta.preset = PRESET;
st.meta.tenPhongCach = PRESET.tenPhongCach;
st.meta.lang = "vi";
st.meta.narration = DATA.canh
  .map(function (c) { return { at: c.batDau + 0.35, text: c.loiDan }; })
  .filter(function (l) { return l.text; });

const c = st.ctx;
const FONT = '"Be Vietnam Pro", "Noto Sans", sans-serif';
const PAPER = MAU.giay, SEA = MAU.bien, LAND = MAU.dat, LAND_EDGE = MAU.vienDat;
const INK = MAU.muc, RED = MAU.do, TEAL = MAU.teal, AMBER = MAU.amber;
const COS_LAT = 0.96; // nén kinh độ theo vĩ độ trung bình của Việt Nam
// Khung nhìn mặc định: trọn đất liền + Hoàng Sa, Trường Sa ở phía đông.
const VIEW_MAC_DINH = { lonMin: 101.7, lonMax: 115.4, latMin: 7.7, latMax: 24.1 };
// chuyenDong: "mem" easeOutCubic, "nay" easeOutBack (vượt đích rồi lắng),
// "truot" easeOutQuart + trượt ngang vào (xem truotX và lệch kinh độ ở camera).
const CHUYEN_DONG = PRESET.chuyenDong;
const ease = function (u) {
  return CHUYEN_DONG === "nay" ? Easing.easeOutBack(clamp(u))
    : CHUYEN_DONG === "truot" ? Easing.easeOutQuart(clamp(u))
    : Easing.easeOutCubic(clamp(u));
};
const easeMo = function (u) { return clamp(ease(u)); }; // cho alpha: không vượt 0..1
const truotX = function (p, xa) { return CHUYEN_DONG === "truot" ? (1 - clamp(p)) * xa : 0; };

// ---------- bố cục theo khổ hình ----------
// boCuc: "mac-dinh" tiêu đề trên, bản đồ dưới; "tieu-de-duoi" bản đồ trên,
// tiêu đề dưới; "can-trai" tiêu đề căn trái + thẻ số bên phải;
// "can-giua" tiêu đề căn giữa + thẻ số căn giữa.
function boCuc() {
  const safe = st.safe;
  const duTruTieuDe = st.isPortrait ? 230 : 185; // chừa chỗ cố định cho tiêu đề 2 dòng
  const bienThe = PRESET.boCuc;
  const tieuDeDuoi = bienThe === "tieu-de-duoi";
  return {
    safe: safe,
    bienThe: bienThe,
    tieuDeY: tieuDeDuoi ? safe.y + safe.h - duTruTieuDe : safe.y,
    canTieuDe: bienThe === "can-trai" ? "left"
      : bienThe === "can-giua" ? "center"
      : (st.isPortrait ? "center" : "left"),
    map: {
      x: safe.x,
      y: tieuDeDuoi ? safe.y : safe.y + duTruTieuDe,
      w: safe.w,
      h: safe.h - duTruTieuDe,
    },
  };
}

// ---------- camera: khung nhìn kinh/vĩ độ của từng cảnh ----------
function viewCuaCanh(canh) {
  // Cảnh kết luôn về toàn cảnh; cảnh không có vùng cũng vậy.
  if (!canh || canh.hinh === "ket" || !canh.vung) return VIEW_MAC_DINH;
  const v = canh.vung;
  const padLon = Math.max(0.45, (v.lonMax - v.lonMin) * 0.14);
  const padLat = Math.max(0.55, (v.latMax - v.latMin) * 0.14);
  let lonMin = v.lonMin - padLon, lonMax = v.lonMax + padLon;
  let latMin = v.latMin - padLat, latMax = v.latMax + padLat;
  // Tránh zoom quá sâu khi vùng khai báo quá nhỏ.
  if (lonMax - lonMin < 2.4) { const m = (lonMin + lonMax) / 2; lonMin = m - 1.2; lonMax = m + 1.2; }
  if (latMax - latMin < 3.0) { const m = (latMin + latMax) / 2; latMin = m - 1.5; latMax = m + 1.5; }
  return { lonMin: lonMin, lonMax: lonMax, latMin: latMin, latMax: latMax };
}

// Nội suy khung nhìn trong 0.8 giây đầu cảnh (ease-out, không nảy).
function viewTaiThoiDiem(idx, local) {
  const dich = viewCuaCanh(CANH[idx]);
  const nguon = idx > 0 ? viewCuaCanh(CANH[idx - 1]) : VIEW_MAC_DINH;
  const u = ease(local / 0.8);
  const lechLon = CHUYEN_DONG === "truot" ? (1 - clamp(u)) * 1.5 : 0; // bản đồ trượt ngang vào
  return {
    lonMin: lerp(nguon.lonMin, dich.lonMin, u) + lechLon,
    lonMax: lerp(nguon.lonMax, dich.lonMax, u) + lechLon,
    latMin: lerp(nguon.latMin, dich.latMin, u),
    latMax: lerp(nguon.latMax, dich.latMax, u),
  };
}

// Phép chiếu: khớp khung nhìn vào khung bản đồ, giữ đúng tỉ lệ, căn giữa.
function taoPhepChieu(view, rect) {
  const lonSpan = Math.max(0.1, view.lonMax - view.lonMin);
  const latSpan = Math.max(0.1, view.latMax - view.latMin);
  const scale = Math.min(rect.w / (lonSpan * COS_LAT), rect.h / latSpan);
  const ox = rect.x + (rect.w - lonSpan * COS_LAT * scale) / 2;
  const oy = rect.y + (rect.h - latSpan * scale) / 2;
  return {
    scale: scale,
    P: function (lon, lat) {
      return [ox + (lon - view.lonMin) * COS_LAT * scale, oy + (view.latMax - lat) * scale];
    },
  };
}

function duongPath(proj, pts, close) {
  c.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const p = proj.P(pts[i][0], pts[i][1]);
    if (i === 0) c.moveTo(p[0], p[1]); else c.lineTo(p[0], p[1]);
  }
  if (close) c.closePath();
}

function doDaiDuong(proj, pts) {
  let L = 0, prev = null;
  for (let i = 0; i < pts.length; i++) {
    const p = proj.P(pts[i][0], pts[i][1]);
    if (prev) L += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
    prev = p;
  }
  return L;
}

// Điểm tại tỉ lệ prog dọc theo đường viền đất liền (đầu bút vẽ).
function diemTrenDuong(proj, pts, prog) {
  const tong = doDaiDuong(proj, pts);
  let conLai = tong * clamp(prog);
  for (let i = 1; i < pts.length; i++) {
    const a = proj.P(pts[i - 1][0], pts[i - 1][1]);
    const b = proj.P(pts[i][0], pts[i][1]);
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (conLai <= d && d > 0) {
      const u = conLai / d;
      return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
    }
    conLai -= d;
  }
  return proj.P(pts[pts.length - 1][0], pts[pts.length - 1][1]);
}

// ---------- nền giấy + biển + đất ----------
function veNen(layout, view, proj) {
  const rect = layout.map;
  c.fillStyle = PAPER;
  c.fillRect(0, 0, st.W, st.H);
  // Chấm halftone mờ trên giấy.
  c.fillStyle = MAU.chamGiay;
  for (let gx = 30; gx < st.W; gx += 46) {
    for (let gy = 30; gy < st.H; gy += 46) {
      c.beginPath();
      c.arc(gx + ((gy / 46) % 2 < 1 ? 0 : 23), gy, 3.1, 0, Math.PI * 2);
      c.fill();
    }
  }
  // Mặt biển: panel bo góc trong vùng an toàn, dưới tiêu đề.
  c.save();
  c.beginPath();
  c.roundRect(rect.x, rect.y, rect.w, rect.h, 28);
  c.fillStyle = SEA;
  c.fill();
  c.clip();
  c.fillStyle = MAU.chamBien;
  for (let gx = rect.x + 24; gx < rect.x + rect.w; gx += 46) {
    for (let gy = rect.y + 24; gy < rect.y + rect.h; gy += 46) {
      c.beginPath();
      c.arc(gx, gy, 3.1, 0, Math.PI * 2);
      c.fill();
    }
  }
  // Lưới kinh/vĩ độ mảnh mỗi 2 độ.
  c.strokeStyle = MAU.luoiBien;
  c.lineWidth = 1.5;
  for (let lon = Math.ceil(view.lonMin / 2) * 2; lon <= view.lonMax; lon += 2) {
    const a = proj.P(lon, view.latMin), b = proj.P(lon, view.latMax);
    c.beginPath(); c.moveTo(a[0], rect.y); c.lineTo(b[0], rect.y + rect.h); c.stroke();
  }
  for (let lat = Math.ceil(view.latMin / 2) * 2; lat <= view.latMax; lat += 2) {
    const a = proj.P(view.lonMin, lat), b = proj.P(view.lonMax, lat);
    c.beginPath(); c.moveTo(rect.x, a[1]); c.lineTo(rect.x + rect.w, b[1]); c.stroke();
  }
  c.restore();
  c.save();
  c.beginPath();
  c.roundRect(rect.x, rect.y, rect.w, rect.h, 28);
  c.strokeStyle = MAU.vienPanel;
  c.lineWidth = 2;
  c.stroke();
  c.restore();
}

function veDat(proj) {
  // Bóng đổ nhẹ lệch xuống phải, rồi đất cát vàng viền nâu.
  c.save();
  c.translate(7, 9);
  duongPath(proj, MAIN, true);
  c.fillStyle = MAU.bongDat;
  c.fill();
  c.restore();
  duongPath(proj, MAIN, true);
  c.fillStyle = LAND;
  c.fill();
  c.strokeStyle = LAND_EDGE;
  c.lineWidth = clamp(proj.scale * 0.045, 2, 4);
  c.lineJoin = "round";
  c.stroke();
  for (let i = 0; i < ISLAND_RINGS.length; i++) {
    duongPath(proj, ISLAND_RINGS[i], true);
    c.fillStyle = LAND;
    c.fill();
    c.strokeStyle = LAND_EDGE;
    c.lineWidth = 2;
    c.stroke();
  }
}

// Cụm Hoàng Sa / Trường Sa: luôn vẽ khi nằm trong khung nhìn hiện tại;
// nhãn nhỏ chỉ hiện khi cụm nằm gọn trong khung bản đồ (bỏ khi zoom xa).
function veCumDao(layout, view, proj, cum, ten, alpha) {
  if (alpha <= 0 || !cum.length) return;
  let cx = 0, cy = 0;
  cum.forEach(function (d) { cx += d[0]; cy += d[1]; });
  cx /= cum.length; cy /= cum.length;
  if (cx < view.lonMin - 0.3 || cx > view.lonMax + 0.3 || cy < view.latMin - 0.3 || cy > view.latMax + 0.3) return;
  const rect = layout.map;
  c.save();
  c.beginPath();
  c.roundRect(rect.x, rect.y, rect.w, rect.h, 28);
  c.clip();
  c.globalAlpha = alpha;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  cum.forEach(function (d) {
    const p = proj.P(d[0], d[1]);
    const rx = Math.max(6, d[2] * COS_LAT * proj.scale);
    const ry = Math.max(4, d[2] * proj.scale * 0.65);
    x0 = Math.min(x0, p[0] - rx); x1 = Math.max(x1, p[0] + rx);
    y0 = Math.min(y0, p[1] - ry); y1 = Math.max(y1, p[1] + ry);
    c.beginPath();
    c.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = LAND;
    c.fill();
    c.strokeStyle = LAND_EDGE;
    c.lineWidth = 1.8;
    c.stroke();
  });
  // Vòng đứt nét bao cụm đảo.
  c.strokeStyle = MAU.vongDao;
  c.lineWidth = 2;
  c.setLineDash([7, 7]);
  c.beginPath();
  c.roundRect(x0 - 16, y0 - 14, (x1 - x0) + 32, (y1 - y0) + 28, 18);
  c.stroke();
  c.setLineDash([]);
  c.restore();
  const tamX = (x0 + x1) / 2;
  const gonTrongKhung = tamX > rect.x + 80 && tamX < rect.x + rect.w - 80 &&
    y1 + 44 < rect.y + rect.h && y0 > rect.y + 8;
  if (!gonTrongKhung) return;
  const safe = layout.safe;
  const lx = clamp(tamX, safe.x + 90, safe.right - 90);
  st.drawText(ten, lx, y1 + 40, {
    family: FONT, size: st.isPortrait ? 29 : 25, weight: 800, color: MAU.nhanDao,
    align: "center", baseline: "middle", alpha: alpha, maxWidth: 220, role: "label",
  });
}

// ---------- tiêu đề ----------
function chiaDong(text, size, maxW) {
  c.save();
  c.font = "800 " + size + "px " + FONT;
  const words = String(text).split(/\\s+/).filter(Boolean);
  const lines = [];
  let cur = "";
  words.forEach(function (w) {
    const thu = cur ? cur + " " + w : w;
    if (c.measureText(thu).width <= maxW || !cur) cur = thu;
    else { lines.push(cur); cur = w; }
  });
  if (cur) lines.push(cur);
  c.restore();
  return lines;
}

function veTieuDe(layout, canh, alpha, dy, dx) {
  if (!canh || !canh.chu || alpha <= 0) return;
  const a = clamp(alpha);
  dx = dx || 0;
  const safe = layout.safe;
  let size = st.isPortrait ? 78 : 64;
  let lines = chiaDong(canh.chu, size, safe.w);
  while (lines.length > 2 && size > 42) {
    size -= 6;
    lines = chiaDong(canh.chu, size, safe.w);
  }
  if (lines.length > 2) lines = [lines[0], lines.slice(1).join(" ")];
  const align = layout.canTieuDe;
  const x = (align === "center" ? st.W / 2 : safe.x) + dx;
  const lineH = size * 1.14;
  lines.forEach(function (line, i) {
    st.drawText(line, x, layout.tieuDeY + size * 0.92 + i * lineH + dy, {
      family: FONT, size: size, weight: 800, color: INK, alpha: a,
      align: align, baseline: "middle", maxWidth: safe.w, role: "headline",
    });
  });
  // Gạch đỏ dưới tiêu đề.
  const barW = 150 * a;
  const barX = (align === "center" ? st.W / 2 - barW / 2 : safe.x) + dx;
  const barY = layout.tieuDeY + size * 0.92 + (lines.length - 1) * lineH + size * 0.72 + dy;
  c.save();
  c.globalAlpha = a;
  c.fillStyle = RED;
  c.beginPath();
  c.roundRect(barX, barY, barW, 9, 4);
  c.fill();
  c.restore();
}

// ---------- nhãn địa danh (chip + đường dẫn + chấm) ----------
function veNhan(layout, proj, canh, local, hieuUng) {
  const nhan = canh.nhan || [];
  const safe = layout.safe;
  const rect = layout.map;
  const size = st.isPortrait ? 34 : 30;
  nhan.forEach(function (n, i) {
    if (!n || !n.chu) return;
    const p = proj.P(n.lon, n.vi);
    // Điểm ngoài khung bản đồ (đang zoom vùng khác) thì bỏ qua.
    if (p[0] < rect.x - 20 || p[0] > rect.x + rect.w + 20 || p[1] < rect.y - 20 || p[1] > rect.y + rect.h + 20) return;
    const a = ease((local - 0.45 - i * 0.35) / 0.5);
    if (a <= 0) return;
    c.save();
    c.font = "800 " + size + "px " + FONT;
    const textW = Math.min(c.measureText(n.chu).width, safe.w - 90);
    c.restore();
    const chipW = textW + 40, chipH = size + 24;
    // Ưu tiên đặt chip phía đông (trên biển), hết chỗ thì sang phía tây.
    let chipX = p[0] + 34;
    if (chipX + chipW > safe.right) chipX = p[0] - 34 - chipW;
    chipX = clamp(chipX + truotX(a, 46), safe.x, safe.right - chipW);
    const chipY = clamp(p[1] - chipH / 2 + (1 - a) * 14, rect.y + 8, rect.y + rect.h - chipH);
    const neoX = chipX + chipW / 2 < p[0] ? chipX + chipW : chipX;
    const neoY = chipY + chipH / 2;
    c.save();
    c.globalAlpha = clamp(a);
    c.strokeStyle = INK;
    c.lineWidth = 2;
    c.setLineDash([6, 6]);
    c.beginPath(); c.moveTo(neoX, neoY); c.lineTo(p[0], p[1]); c.stroke();
    c.setLineDash([]);
    // Vòng lan tỏa ở hiệu ứng "nhan".
    if (hieuUng === "nhan") {
      c.strokeStyle = RED;
      c.lineWidth = 3;
      c.globalAlpha = clamp(a) * 0.55;
      c.beginPath(); c.arc(p[0], p[1], 12 + 20 * a, 0, Math.PI * 2); c.stroke();
      c.globalAlpha = clamp(a);
    }
    c.fillStyle = RED;
    c.beginPath(); c.arc(p[0], p[1], 7, 0, Math.PI * 2); c.fill();
    c.fillStyle = MAU.tamCham;
    c.beginPath(); c.arc(p[0], p[1], 3, 0, Math.PI * 2); c.fill();
    // Thân chip.
    c.shadowColor = MAU.bongChip;
    c.shadowBlur = 14;
    c.shadowOffsetY = 4;
    c.fillStyle = MAU.chip;
    c.beginPath(); c.roundRect(chipX, chipY, chipW, chipH, 14); c.fill();
    c.shadowBlur = 0;
    c.shadowOffsetY = 0;
    c.strokeStyle = MAU.vienChip;
    c.lineWidth = 1.5;
    c.stroke();
    c.restore();
    st.drawText(n.chu, chipX + 20, chipY + chipH / 2, {
      family: FONT, size: size, weight: 800, color: INK, alpha: clamp(a),
      align: "left", baseline: "middle", maxWidth: chipW - 36, role: "label",
    });
  });
}

// ---------- các hiệu ứng theo canh.hinh ----------
function veDuongBien(proj, prog) {
  if (prog <= 0) return;
  const L = doDaiDuong(proj, MAIN);
  c.save();
  c.strokeStyle = RED;
  c.lineWidth = st.isPortrait ? 6 : 5;
  c.lineJoin = "round";
  c.lineCap = "round";
  c.shadowColor = MAU.quangBien;
  c.shadowBlur = 16;
  c.setLineDash([L * clamp(prog), L]);
  duongPath(proj, MAIN, true);
  c.stroke();
  c.setLineDash([]);
  if (prog < 1) {
    const dau = diemTrenDuong(proj, MAIN, prog);
    c.fillStyle = RED;
    c.beginPath(); c.arc(dau[0], dau[1], 9, 0, Math.PI * 2); c.fill();
    c.fillStyle = MAU.tamCham;
    c.beginPath(); c.arc(dau[0], dau[1], 3.6, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}

function veToVung(layout, proj, canh, prog) {
  if (prog <= 0) return;
  const rect = layout.map;
  let x0 = rect.x, y0 = rect.y, x1 = rect.x + rect.w, y1 = rect.y + rect.h;
  if (canh.vung) {
    const a = proj.P(canh.vung.lonMin, canh.vung.latMax);
    const b = proj.P(canh.vung.lonMax, canh.vung.latMin);
    x0 = a[0]; y0 = a[1]; x1 = b[0]; y1 = b[1];
  }
  // Tô teal phần đất nằm trong vùng (clip theo đất liền).
  c.save();
  duongPath(proj, MAIN, true);
  c.clip();
  c.globalAlpha = 0.55 * prog;
  c.fillStyle = TEAL;
  c.fillRect(x0, y0, x1 - x0, y1 - y0);
  c.restore();
  if (canh.vung) {
    c.save();
    c.globalAlpha = prog;
    c.strokeStyle = RED;
    c.lineWidth = 3.5;
    c.setLineDash([12, 9]);
    c.beginPath();
    c.roundRect(x0, y0, x1 - x0, y1 - y0, 16);
    c.stroke();
    c.restore();
  }
}

function veLanMau(layout, proj, prog) {
  if (prog <= 0) return;
  const rect = layout.map;
  // Mặt sóng hổ phách quét từ bắc xuống nam theo ngưỡng vĩ độ.
  const latNguong = lerp(23.6, 8.3, prog);
  const yNguong = proj.P(105, latNguong)[1];
  c.save();
  duongPath(proj, MAIN, true);
  c.clip();
  c.globalAlpha = 0.55;
  c.fillStyle = AMBER;
  c.fillRect(rect.x, rect.y, rect.w, Math.max(0, yNguong - rect.y));
  // Mép sóng.
  c.globalAlpha = 0.9;
  c.strokeStyle = RED;
  c.lineWidth = 5;
  c.beginPath(); c.moveTo(rect.x, yNguong); c.lineTo(rect.x + rect.w, yNguong); c.stroke();
  c.restore();
}

function dinhDangSo(v) {
  const am = v < 0;
  const abs = Math.abs(v);
  let s;
  if (Number.isInteger(abs)) {
    s = String(Math.round(abs)).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".");
  } else {
    const phan = abs.toFixed(1).split(".");
    s = phan[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".") + "," + phan[1];
  }
  return (am ? "-" : "") + s;
}

function veKhoiSo(layout, so, prog) {
  if (!so || prog <= 0) return;
  const safe = layout.safe;
  const rect = layout.map;
  const cardW = st.isPortrait ? 440 : 460;
  const cardH = 196;
  const cardX = clamp((layout.bienThe === "can-trai" ? safe.right - cardW - 24
    : layout.bienThe === "can-giua" ? safe.x + (safe.w - cardW) / 2
    : safe.x + (st.isPortrait ? 24 : 28)) + truotX(prog / 0.35, 56), safe.x, safe.right - cardW);
  const cardY = layout.bienThe === "tieu-de-duoi" ? rect.y + 24
    : st.isPortrait ? safe.bottom - cardH - 24 : rect.y + 84;
  const a = ease(prog / 0.35);
  c.save();
  c.globalAlpha = clamp(a);
  c.translate(0, (1 - a) * 22);
  c.shadowColor = MAU.bongSo;
  c.shadowBlur = 22;
  c.shadowOffsetY = 8;
  c.fillStyle = MAU.chip;
  c.beginPath(); c.roundRect(cardX, cardY, cardW, cardH, 22); c.fill();
  c.shadowBlur = 0;
  c.shadowOffsetY = 0;
  c.fillStyle = RED;
  c.beginPath(); c.roundRect(cardX, cardY, cardW, 12, 6); c.fill();
  c.restore();
  const dy = (1 - a) * 22;
  if (so.nhan) {
    st.drawText(so.nhan, cardX + 32, cardY + 52 + dy, {
      family: FONT, size: 30, weight: 800, color: RED, alpha: clamp(a),
      align: "left", baseline: "middle", maxWidth: cardW - 56, role: "stat",
    });
  }
  const giaTri = Number.isInteger(so.giaTri)
    ? Math.round(so.giaTri * ease(prog))
    : so.giaTri * ease(prog);
  const chuSo = dinhDangSo(giaTri) + (so.donVi ? " " + so.donVi : "");
  st.drawText(chuSo, cardX + 32, cardY + 128 + dy, {
    family: FONT, size: st.isPortrait ? 78 : 74, weight: 800, color: INK, alpha: clamp(a),
    align: "left", baseline: "middle", maxWidth: cardW - 56, role: "stat",
  });
}

function veDoDuong(layout, view, proj, canh, prog) {
  if (prog <= 0) return;
  const rect = layout.map;
  const p = ease(prog);
  c.save();
  c.strokeStyle = RED;
  c.lineCap = "round";
  // Đường đo dọc: phía đông đất liền, chạy suốt chiều dài đất nước.
  const lonDoc = (110.1 > view.lonMin && 110.1 < view.lonMax) ? 110.1 : view.lonMax - (view.lonMax - view.lonMin) * 0.08;
  const dinh = proj.P(lonDoc, 23.39);
  const day = proj.P(lonDoc, 8.56);
  const y0 = clamp(dinh[1], rect.y + 18, rect.y + rect.h - 18);
  const y1 = clamp(day[1], rect.y + 18, rect.y + rect.h - 18);
  const xDoc = clamp(dinh[0], rect.x + 30, rect.x + rect.w - 30);
  c.lineWidth = 5;
  c.setLineDash([14, 10]);
  c.beginPath(); c.moveTo(xDoc, y0); c.lineTo(xDoc, lerp(y0, y1, p)); c.stroke();
  c.setLineDash([]);
  c.beginPath(); c.moveTo(xDoc - 26, y0); c.lineTo(xDoc + 26, y0); c.stroke();
  if (p >= 1) { c.beginPath(); c.moveTo(xDoc - 26, y1); c.lineTo(xDoc + 26, y1); c.stroke(); }
  // Đường đo ngang ngắn tại eo miền Trung (hoặc tâm vùng nếu có).
  const tamLat = canh.vung ? (canh.vung.latMin + canh.vung.latMax) / 2 : 17.45;
  const tamLon = canh.vung ? (canh.vung.lonMin + canh.vung.lonMax) / 2 : 106.65;
  const tam = proj.P(tamLon, tamLat);
  const nua = 58 * p;
  c.lineWidth = 6;
  c.beginPath(); c.moveTo(tam[0] - nua, tam[1]); c.lineTo(tam[0] + nua, tam[1]); c.stroke();
  c.beginPath(); c.moveTo(tam[0] - nua, tam[1] - 24); c.lineTo(tam[0] - nua, tam[1] + 24); c.stroke();
  c.beginPath(); c.moveTo(tam[0] + nua, tam[1] - 24); c.lineTo(tam[0] + nua, tam[1] + 24); c.stroke();
  c.restore();
}

// ---------- vẽ một khung hình: hàm thuần của t ----------
function draw(t) {
  let idx = 0;
  CANH.forEach(function (canh, i) { if (t >= canh.batDau) idx = i; });
  const canh = CANH[idx];
  const local = Math.max(0, t - canh.batDau);
  const layout = boCuc();
  const view = viewTaiThoiDiem(idx, local);
  const proj = taoPhepChieu(view, layout.map);
  // Tiến độ hiệu ứng: bắt đầu sau lời dẫn một nhịp, xong trước cuối cảnh.
  const prog = ease((local - 0.35) / Math.max(0.6, canh.thoiLuong - 0.95));

  veNen(layout, view, proj);
  // Mọi thứ thuộc bản đồ đều bị cắt trong panel biển.
  c.save();
  c.beginPath();
  c.roundRect(layout.map.x, layout.map.y, layout.map.w, layout.map.h, 28);
  c.clip();
  veDat(proj);
  if (canh.hinh === "to-vung") veToVung(layout, proj, canh, prog);
  else if (canh.hinh === "lan-mau") veLanMau(layout, proj, prog);
  c.restore();

  const alphaDao = idx === 0 ? easeMo((local - 0.5) / 0.8) : 1;
  veCumDao(layout, view, proj, HOANG_SA, "Hoàng Sa", alphaDao);
  veCumDao(layout, view, proj, TRUONG_SA, "Trường Sa", alphaDao);

  c.save();
  c.beginPath();
  c.roundRect(layout.map.x, layout.map.y, layout.map.w, layout.map.h, 28);
  c.clip();
  if (canh.hinh === "ve-duong-bien" || canh.hinh === "ket") veDuongBien(proj, prog);
  else if (canh.hinh === "do-duong") veDoDuong(layout, view, proj, canh, prog);
  c.restore();
  // Khối số vẽ ngoài clip để bóng thẻ không bị cắt ở mép panel.
  if (canh.hinh === "do-duong") veKhoiSo(layout, canh.so, prog);

  // Nhãn địa danh hiện ở mọi hiệu ứng khi có khai báo.
  veNhan(layout, proj, canh, local, canh.hinh);

  // Tiêu đề: cảnh trước mờ/trượt lên, cảnh này mờ/trượt vào.
  const trungTieuDe = idx > 0 && CANH[idx - 1].chu && CANH[idx - 1].chu === canh.chu;
  if (idx > 0 && local < 0.45 && !trungTieuDe) {
    const ra = ease(local / 0.45);
    veTieuDe(layout, CANH[idx - 1], 1 - clamp(ra), -22 * ra, -truotX(1 - clamp(ra), 56));
  }
  const vao = trungTieuDe ? 1 : ease(local / 0.55);
  veTieuDe(layout, canh, vao, (1 - vao) * 26, truotX(vao, 56));
}

await Promise.all([
  document.fonts.load('800 80px "Be Vietnam Pro"'),
  document.fonts.load('600 40px "Be Vietnam Pro"'),
]).catch(function () {});

st.start(function (t) { draw(t); });
</script>
</body>
</html>
`;
}
