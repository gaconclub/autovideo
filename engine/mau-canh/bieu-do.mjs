// Mẫu cảnh "bieu-do": biểu đồ cột / số lớn đếm tăng, phong cách biên tập tối.
// taoTrang(data) trả về chuỗi index.html hoàn chỉnh cho một phim.

function thoatHtml(s) {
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
function jsonAnToan(v) {
  return JSON.stringify(v).replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}

export function taoTrang(data) {
  const duLieuJson = JSON.stringify(data ?? {})
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  const preset = docPreset(data, ["#101820", "#F4F1E8", "#FFB340"], {
    "can-giua": "can-giua", "giua": "can-giua", "trung-tam": "can-giua",
    "the-noi": "the-noi", "the": "the-noi", "card": "the-noi",
    "can-trai": "mac-dinh", "trai": "mac-dinh",
  });
  const P = preset.coBangMau;
  // nen = nền, chinh = chữ/cột thường, nhan = cột lớn nhất/điểm nhấn.
  const muc = P ? mauChuTren(preset.nen, preset.chinh) : "#F4F1E8";
  const mau = {
    nen: preset.nen, chinh: preset.chinh, nhan: preset.nhan,
    muc: muc,
    mo: P ? muc + "B3" : "#9FB0BE",
    cot: P ? preset.chinh + "8C" : "#5B7285",
    cotAm: P ? preset.nhan + "8C" : "#7A5F66",
    duong: P ? preset.chinh + "24" : "rgba(244,241,232,0.14)",
    panel: P ? preset.chinh + "0D" : "rgba(244,241,232,0.03)",
    panelThe: P ? preset.chinh + "14" : "rgba(244,241,232,0.07)",
    vienPanel: P ? preset.chinh + "14" : "rgba(244,241,232,0.08)",
    truc: P ? preset.chinh + "8C" : "rgba(244,241,232,0.55)",
    quang: P ? preset.nhan + "1A" : "rgba(255,179,64,0.10)",
    quangMo: P ? preset.nhan + "00" : "rgba(255,179,64,0)",
    cham: P ? preset.chinh + "0F" : "rgba(244,241,232,0.045)",
    chip: P ? preset.chinh + "12" : "rgba(244,241,232,0.07)",
    vienChip: P ? preset.chinh + "38" : "rgba(244,241,232,0.22)",
    vongSo: P ? preset.chinh + "1A" : "rgba(244,241,232,0.10)",
    chuTrenNhan: mauChuTren(preset.nhan, "#141414"),
  };

  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${thoatHtml(data?.ten || "Biểu đồ")}</title>
<style>
@font-face { font-family: "Be Vietnam Pro"; font-weight: 600; src: url("/assets/fonts/BeVietnamPro-SemiBold.ttf") format("truetype"); }
@font-face { font-family: "Be Vietnam Pro"; font-weight: 800; src: url("/assets/fonts/BeVietnamPro-ExtraBold.ttf") format("truetype"); }
html, body { margin: 0; padding: 0; background: ${mau.nen}; }
</style>
<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script>
</head>
<body>
<script type="module">
import { ExplainerStage } from "/core/runtime/stage.js";
import { clamp, Easing, lerp } from "/core/runtime/motion.js";

const DATA = ${duLieuJson};
const PRESET = ${jsonAnToan(preset)};
const MAU = ${jsonAnToan(mau)};
const CANH = Array.isArray(DATA.canh) ? DATA.canh : [];

const st = new ExplainerStage({
  id: "bieu-do",
  title: DATA.ten || "Biểu đồ",
  bg: MAU.nen,
  aspect: DATA.kho === "9:16" ? "9:16" : "16:9",
  fps: 30,
  duration: DATA.tongThoiLuong || 15,
  chapters: CANH.map(function (canh, i) {
    return {
      start: canh.batDau || 0,
      end: (canh.batDau || 0) + (canh.thoiLuong || 0),
      title: canh.chu || ("Cảnh " + (i + 1)),
    };
  }),
  events: CANH.map(function (canh) {
    return { t: canh.batDau || 0, sfx: "pop", gain: 0.55 };
  }),
});
st.meta.bgm = DATA.nhac;
st.meta.preset = PRESET;
st.meta.tenPhongCach = PRESET.tenPhongCach;
st.meta.lang = "vi";
st.meta.voice = DATA.giong;
st.meta.narration = CANH
  .filter(function (canh) { return canh.loiDan; })
  .map(function (canh) { return { at: (canh.batDau || 0) + 0.35, text: canh.loiDan }; });

const c = st.ctx;
const FONT = '"Be Vietnam Pro", "Noto Sans", sans-serif';
const NEN = MAU.nen;
const MUC = MAU.muc;         // chữ chính
const MO = MAU.mo;           // chữ phụ
const NHAN = MAU.nhan;       // cột lớn nhất / điểm nhấn
const COT = MAU.cot;         // cột thường
const COT_AM = MAU.cotAm;    // cột âm
const DUONG = MAU.duong;
// boCuc: "mac-dinh" tiêu đề căn trái; "can-giua" tiêu đề/đơn vị căn giữa;
// "the-noi" tiêu đề trong thẻ, panel viền nhấn, chip đặc màu nhấn.
const CAN_GIUA = PRESET.boCuc === "can-giua";
const THE_NOI = PRESET.boCuc === "the-noi";

// chuyenDong: "mem" easeOutCubic, "nay" easeOutBack (cột/số vượt đích rồi lắng),
// "truot" easeOutQuart + khối trượt ngang vào.
const CHUYEN_DONG = PRESET.chuyenDong;
function ease(u) {
  return CHUYEN_DONG === "nay" ? Easing.easeOutBack(clamp(u, 0, 1))
    : CHUYEN_DONG === "truot" ? Easing.easeOutQuart(clamp(u, 0, 1))
    : Easing.easeOutCubic(clamp(u, 0, 1));
}
function easeMo(u) { return clamp(ease(u), 0, 1); } // cho alpha
function truotX(u, xa) { return CHUYEN_DONG === "truot" ? (1 - easeMo(u)) * (xa || 64) : 0; }

// Định dạng số kiểu Việt Nam: '.' ngăn nghìn, ',' thập phân.
function soThapPhan(v) {
  if (!isFinite(v) || Math.round(v) === v) return 0;
  const s = String(Math.abs(v));
  const i = s.indexOf(".");
  return i < 0 ? 0 : Math.min(2, s.length - i - 1);
}
function dinhDangSo(v, thapPhan) {
  const tp = thapPhan == null ? soThapPhan(v) : thapPhan;
  const phan = Math.abs(v).toFixed(tp).split(".");
  phan[0] = phan[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".");
  return (v < 0 ? "-" : "") + phan.join(",");
}

function doRong(chu, co, dam) {
  c.save();
  c.font = dam + " " + co + "px " + FONT;
  const w = c.measureText(chu).width;
  c.restore();
  return w;
}

// Ngắt dòng tối đa maxDong dòng; dòng cuối gom phần còn lại (drawText tự thu nhỏ).
function ngatDong(chu, co, dam, rongToiDa, maxDong) {
  const tu = String(chu || "").split(/\\s+/).filter(Boolean);
  if (!tu.length) return [];
  const dong = [];
  let hienTai = tu[0];
  for (let i = 1; i < tu.length; i++) {
    const thu = hienTai + " " + tu[i];
    if (doRong(thu, co, dam) <= rongToiDa || dong.length >= maxDong - 1) {
      hienTai = thu;
    } else {
      dong.push(hienTai);
      hienTai = tu[i];
    }
  }
  dong.push(hienTai);
  return dong;
}

// Chọn cỡ chữ lớn nhất mà tiêu đề vừa trong maxDong dòng.
function chonCoChu(chu, coLon, coNho, dam, rongToiDa, maxDong) {
  let co = coLon;
  while (co > coNho && ngatDong(chu, co, dam, rongToiDa, 99).length > maxDong) co -= 4;
  return co;
}

function veNen(t) {
  c.fillStyle = NEN;
  c.fillRect(0, 0, st.W, st.H);
  // Quầng sáng ấm góc trên phải, rất nhẹ.
  const gx = st.W * 0.92, gy = st.H * 0.04;
  const r = Math.max(st.W, st.H) * 0.75;
  const g = c.createRadialGradient(gx, gy, 0, gx, gy, r);
  g.addColorStop(0, MAU.quang);
  g.addColorStop(1, MAU.quangMo);
  c.fillStyle = g;
  c.fillRect(0, 0, st.W, st.H);
  // Chấm lưới mờ kiểu giấy đồ thị.
  c.fillStyle = MAU.cham;
  const buoc = st.isPortrait ? 54 : 60;
  for (let x = buoc; x < st.W; x += buoc) {
    for (let y = buoc; y < st.H; y += buoc) {
      c.beginPath();
      c.arc(x, y, 2.2, 0, Math.PI * 2);
      c.fill();
    }
  }
}

// Tiêu đề trên cùng trong vùng an toàn, tối đa 2 dòng. Trả về y đáy tiêu đề.
function veTieuDe(chu, u, alpha) {
  const safe = st.safe;
  if (!chu) return safe.y;
  const coLon = st.isPortrait ? 66 : 60;
  const co = chonCoChu(chu, coLon, 38, 800, safe.w, 2);
  const dong = ngatDong(chu, co, 800, safe.w, 2);
  const caoDong = co * 1.18;
  const p = ease(u / 0.55);
  const dich = lerp(26, 0, p);
  const dx = truotX(u / 0.55, 64);
  const xChu = CAN_GIUA ? safe.x + safe.w / 2 : safe.x + (THE_NOI ? 28 : 0);
  if (THE_NOI) { // thẻ chứa tiêu đề
    c.save();
    c.globalAlpha = alpha * easeMo(u / 0.55);
    c.fillStyle = MAU.panelThe;
    c.strokeStyle = NHAN;
    c.lineWidth = 3;
    c.beginPath();
    c.roundRect(safe.x, safe.y, safe.w, 26 + dong.length * caoDong + 24, 24);
    c.fill();
    c.stroke();
    c.restore();
  }
  // Gạch nhấn nhỏ phía trên tiêu đề.
  c.save();
  c.globalAlpha = alpha * easeMo(u / 0.55);
  c.fillStyle = NHAN;
  c.beginPath();
  c.roundRect((CAN_GIUA ? safe.x + safe.w / 2 - 32 * easeMo(u / 0.55) : xChu) + dx,
    safe.y + (THE_NOI ? 22 : 0) + dich, 64 * easeMo(u / 0.55), 8, 4);
  c.fill();
  c.restore();
  dong.forEach(function (d, i) {
    st.drawText(d, xChu + dx, safe.y + (THE_NOI ? 48 : 26) + dich + i * caoDong, {
      size: co, weight: 800, family: FONT, color: MUC,
      align: CAN_GIUA ? "center" : "left", baseline: "top", alpha: alpha * easeMo(u / 0.55),
      maxWidth: safe.w - (THE_NOI ? 56 : 0), role: "headline",
    });
  });
  return safe.y + (THE_NOI ? 72 : 26) + dong.length * caoDong;
}

// Dòng đơn vị hiện một lần dưới tiêu đề. Trả về y đáy.
function veDonVi(donVi, y, u, alpha) {
  if (!donVi) return y + 28;
  const p = easeMo((u - 0.15) / 0.5);
  st.drawText("Đơn vị: " + donVi,
    (CAN_GIUA ? st.safe.x + st.safe.w / 2 : st.safe.x) + truotX((u - 0.15) / 0.5, 48), y + 14, {
    size: st.isPortrait ? 32 : 30, weight: 600, family: FONT, color: MO,
    align: CAN_GIUA ? "center" : "left", baseline: "top", alpha: alpha * p,
    maxWidth: st.safe.w, role: "unit",
  });
  return y + 14 + 44;
}

function thoiGianCot(u, i, n, thoiLuong) {
  const tre = clamp((thoiLuong * 0.3) / Math.max(1, n), 0.05, 0.18);
  const moc = clamp(thoiLuong * 0.28, 0.7, 1.4);
  const batDau = 0.35 + i * tre;
  return { p: ease((u - batDau) / moc), xongLuc: batDau + moc };
}

// Viền nhấp nháy quanh cột lớn nhất (hiệu ứng "nhan-manh") sau khi mọc xong.
function veXung(x, y, w, h, u, xongLuc, alpha) {
  if (u <= xongLuc) return;
  const k = ((u - xongLuc) % 1.2) / 1.2;
  const mo = k * 20;
  c.save();
  c.globalAlpha = alpha * (1 - k) * 0.75;
  c.strokeStyle = NHAN;
  c.lineWidth = 4;
  c.beginPath();
  c.roundRect(x - mo, y - mo, w + mo * 2, h + mo * 2, 18 + mo);
  c.stroke();
  c.restore();
}

function veCotDoc(canh, u, alpha, yTren) {
  const safe = st.safe;
  const cot = canh.cot.slice(0, 8);
  const n = cot.length;
  const giaTri = cot.map(function (x) { return isFinite(x.giaTri) ? x.giaTri : 0; });
  const lonNhat = Math.max.apply(null, giaTri);
  const iLonNhat = giaTri.indexOf(lonNhat);
  let vMax = Math.max(0, lonNhat);
  let vMin = Math.min(0, Math.min.apply(null, giaTri));
  if (vMax > 0) vMax *= 1.1;
  if (vMin < 0) vMin *= 1.1;
  if (vMax - vMin <= 0) vMax = 1;

  const choTen = st.isPortrait ? 176 : 124;
  const tren = yTren + 64; // chừa chỗ nhãn giá trị trên cột cao nhất
  const duoi = safe.y + safe.h - choTen;
  const yCua = function (v) { return duoi - ((v - vMin) / (vMax - vMin)) * (duoi - tren); };
  const y0 = yCua(0);

  // Khung nền biểu đồ.
  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = THE_NOI ? MAU.panelThe : MAU.panel;
  c.strokeStyle = THE_NOI ? NHAN : MAU.vienPanel;
  c.lineWidth = THE_NOI ? 3 : 2;
  c.beginPath();
  c.roundRect(safe.x - 24, yTren - 8, safe.w + 48, safe.y + safe.h - yTren + 8, 28);
  c.fill();
  c.stroke();
  // Lưới ngang mờ.
  c.strokeStyle = DUONG;
  c.lineWidth = 1.5;
  for (let i = 0; i <= 4; i++) {
    const gy = tren + ((duoi - tren) * i) / 4;
    c.beginPath();
    c.moveTo(safe.x, gy);
    c.lineTo(safe.x + safe.w, gy);
    c.stroke();
  }
  c.restore();

  const o = safe.w / n;
  const rongCot = Math.min(o * 0.6, st.isPortrait ? 150 : 190);
  const coGiaTri = n <= 4 ? 44 : n <= 6 ? 37 : 31;
  const coTen = n <= 4 ? 36 : n <= 6 ? 32 : 28;

  cot.forEach(function (muc, i) {
    const tg = thoiGianCot(u, i, n, canh.thoiLuong || 5);
    const hienTai = giaTri[i] * tg.p;
    const xTam = safe.x + o * i + o / 2 + truotX((u - 0.35 - i * 0.05) / 0.5, 36);
    const x = xTam - rongCot / 2;
    const yDinh = yCua(hienTai);
    const yTrenCot = Math.min(y0, yDinh);
    const cao = Math.abs(yDinh - y0);
    const laLonNhat = i === iLonNhat && lonNhat !== 0;

    if (cao > 1) {
      c.save();
      c.globalAlpha = alpha;
      c.fillStyle = laLonNhat ? NHAN : giaTri[i] < 0 ? COT_AM : COT;
      c.beginPath();
      c.roundRect(x, yTrenCot, rongCot, cao, Math.min(14, rongCot / 2, cao / 2));
      c.fill();
      c.restore();
      if (laLonNhat && canh.hinh === "nhan-manh") {
        veXung(x, yTrenCot, rongCot, cao, u, tg.xongLuc, alpha);
      }
    }

    // Nhãn giá trị đếm tăng trên (hoặc dưới, nếu âm) đầu cột.
    const aNhan = alpha * easeMo((u - 0.35 - i * 0.05) / 0.4);
    const am = giaTri[i] < 0;
    st.drawText(dinhDangSo(hienTai, soThapPhan(giaTri[i])), xTam, am ? yDinh + 14 : yDinh - 14, {
      size: coGiaTri, weight: 800, family: FONT,
      color: laLonNhat ? NHAN : MUC,
      align: "center", baseline: am ? "top" : "bottom",
      alpha: aNhan, maxWidth: o - 10, role: "value",
    });

    // Tên hạng mục dưới trục, tối đa 2 dòng.
    const dongTen = ngatDong(muc.ten || "", coTen, 600, o - 14, 2);
    dongTen.forEach(function (d, j) {
      st.drawText(d, xTam, duoi + 22 + j * coTen * 1.2, {
        size: coTen, weight: 600, family: FONT, color: laLonNhat ? MUC : MO,
        align: "center", baseline: "top",
        alpha: alpha * easeMo((u - 0.2 - i * 0.05) / 0.5),
        maxWidth: o - 10, role: "category",
      });
    });
  });

  // Trục gốc (mức 0) vẽ sau cùng cho rõ.
  c.save();
  c.globalAlpha = alpha;
  c.strokeStyle = MAU.truc;
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(safe.x - 8, y0);
  c.lineTo(safe.x + safe.w + 8, y0);
  c.stroke();
  c.restore();
}

function veCotNgang(canh, u, alpha, yTren) {
  const safe = st.safe;
  const cot = canh.cot.slice(0, 8);
  const n = cot.length;
  const giaTri = cot.map(function (x) { return isFinite(x.giaTri) ? x.giaTri : 0; });
  const lonNhat = Math.max.apply(null, giaTri);
  const iLonNhat = giaTri.indexOf(lonNhat);
  let vMax = Math.max(0, lonNhat);
  let vMin = Math.min(0, Math.min.apply(null, giaTri));
  if (vMax > 0) vMax *= 1.08;
  if (vMin < 0) vMin *= 1.08;
  if (vMax - vMin <= 0) vMax = 1;

  const rongTen = st.isPortrait ? 248 : 330;
  const choGiaTri = st.isPortrait ? 170 : 210;
  const trai = safe.x + rongTen;
  const phai = safe.x + safe.w - choGiaTri;
  const xCua = function (v) { return trai + ((v - vMin) / (vMax - vMin)) * (phai - trai); };
  const x0 = xCua(0);
  const tren = yTren + 16;
  const duoi = safe.y + safe.h - 12;
  const caoHang = (duoi - tren) / n;
  const caoCot = Math.min(caoHang * 0.55, st.isPortrait ? 76 : 84);
  const coGiaTri = n <= 5 ? 40 : 34;
  const coTen = st.isPortrait ? 33 : 34;

  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = THE_NOI ? MAU.panelThe : MAU.panel;
  c.strokeStyle = THE_NOI ? NHAN : MAU.vienPanel;
  c.lineWidth = THE_NOI ? 3 : 2;
  c.beginPath();
  c.roundRect(safe.x - 24, yTren - 8, safe.w + 48, safe.y + safe.h - yTren + 8, 28);
  c.fill();
  c.stroke();
  // Lưới dọc mờ.
  c.strokeStyle = DUONG;
  c.lineWidth = 1.5;
  for (let i = 0; i <= 4; i++) {
    const gx = trai + ((phai - trai) * i) / 4;
    c.beginPath();
    c.moveTo(gx, tren);
    c.lineTo(gx, duoi);
    c.stroke();
  }
  c.restore();

  cot.forEach(function (muc, i) {
    const tg = thoiGianCot(u, i, n, canh.thoiLuong || 5);
    const hienTai = giaTri[i] * tg.p;
    const yTam = tren + caoHang * i + caoHang / 2;
    const dxHang = truotX((u - 0.2 - i * 0.05) / 0.5, 40);
    const y = yTam - caoCot / 2;
    const xDinh = xCua(hienTai);
    const xTraiCot = Math.min(x0, xDinh);
    const rong = Math.abs(xDinh - x0);
    const laLonNhat = i === iLonNhat && lonNhat !== 0;

    if (rong > 1) {
      c.save();
      c.globalAlpha = alpha;
      c.fillStyle = laLonNhat ? NHAN : giaTri[i] < 0 ? COT_AM : COT;
      c.beginPath();
      c.roundRect(xTraiCot + dxHang, y, rong, caoCot, Math.min(14, caoCot / 2, rong / 2));
      c.fill();
      c.restore();
      if (laLonNhat && canh.hinh === "nhan-manh") {
        veXung(xTraiCot + dxHang, y, rong, caoCot, u, tg.xongLuc, alpha);
      }
    }

    // Tên hạng mục bên trái, tối đa 2 dòng, căn phải.
    const dongTen = ngatDong(muc.ten || "", coTen, 600, rongTen - 28, 2);
    const yTen = yTam - ((dongTen.length - 1) * coTen * 1.2) / 2;
    dongTen.forEach(function (d, j) {
      st.drawText(d, trai - 24 + dxHang, yTen + j * coTen * 1.2, {
        size: coTen, weight: 600, family: FONT, color: laLonNhat ? MUC : MO,
        align: "right", baseline: "middle",
        alpha: alpha * easeMo((u - 0.2 - i * 0.05) / 0.5),
        maxWidth: rongTen - 28, role: "category",
      });
    });

    // Giá trị đếm tăng ở đầu cột.
    const am = giaTri[i] < 0;
    st.drawText(dinhDangSo(hienTai, soThapPhan(giaTri[i])), (am ? xDinh - 16 : xDinh + 16) + dxHang, yTam, {
      size: coGiaTri, weight: 800, family: FONT,
      color: laLonNhat ? NHAN : MUC,
      align: am ? "right" : "left", baseline: "middle",
      alpha: alpha * easeMo((u - 0.35 - i * 0.05) / 0.4),
      maxWidth: choGiaTri + rongTen, role: "value",
    });
  });

  // Trục gốc đứng (mức 0).
  c.save();
  c.globalAlpha = alpha;
  c.strokeStyle = MAU.truc;
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(x0, tren - 6);
  c.lineTo(x0, duoi + 6);
  c.stroke();
  c.restore();
}

function veSoLon(canh, u, alpha, yTren) {
  const safe = st.safe;
  const so = canh.so || {};
  const giaTri = isFinite(so.giaTri) ? so.giaTri : 0;
  const moc = clamp((canh.thoiLuong || 5) * 0.35, 0.9, 1.8);
  const p = ease((u - 0.35) / moc);
  const hienTai = giaTri * p;
  const chuSo = dinhDangSo(hienTai, soThapPhan(giaTri));
  const chuCuoi = dinhDangSo(giaTri, soThapPhan(giaTri));

  const tamX = safe.x + safe.w / 2;
  const vungTren = yTren + 24;
  const vungDuoi = safe.y + safe.h;
  const tamY = vungTren + (vungDuoi - vungTren) * 0.42;

  // Vòng cung tiến trình quanh con số.
  const banKinh = Math.min(safe.w, vungDuoi - vungTren) * 0.44;
  c.save();
  c.globalAlpha = alpha;
  c.lineWidth = THE_NOI ? 16 : 10;
  c.lineCap = "round";
  c.strokeStyle = MAU.vongSo;
  c.beginPath();
  c.arc(tamX, tamY, banKinh, 0, Math.PI * 2);
  c.stroke();
  if (p > 0) {
    c.strokeStyle = NHAN;
    c.beginPath();
    c.arc(tamX, tamY, banKinh, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2);
    c.stroke();
  }
  c.restore();

  const coSo = clamp((safe.w * 0.82) / Math.max(1, chuCuoi.length * 0.56), 76, st.isPortrait ? 236 : 214);
  const dich = lerp(30, 0, ease(u / 0.6));
  const coSoVe = CHUYEN_DONG === "nay" ? coSo * lerp(0.88, 1, ease(u / 0.6)) : coSo;
  st.drawText(chuSo, tamX + truotX(u / 0.6, 64), tamY + dich, {
    size: coSoVe, weight: 800, family: FONT, color: MUC,
    align: "center", baseline: "middle", alpha: alpha,
    maxWidth: safe.w * 0.9, role: "bignumber",
  });

  let y = tamY + coSo * 0.62 + dich;
  if (so.donVi) {
    st.drawText(so.donVi, tamX, y, {
      size: st.isPortrait ? 46 : 42, weight: 800, family: FONT, color: NHAN,
      align: "center", baseline: "top",
      alpha: alpha * easeMo((u - 0.5) / 0.5), maxWidth: safe.w, role: "unit",
    });
    y += (st.isPortrait ? 46 : 42) * 1.35;
  }
  if (so.nhan) {
    const coNhan = st.isPortrait ? 42 : 40;
    const dong = ngatDong(so.nhan, coNhan, 600, safe.w * 0.88, 3);
    dong.forEach(function (d, i) {
      st.drawText(d, tamX, y + i * coNhan * 1.25, {
        size: coNhan, weight: 600, family: FONT, color: MO,
        align: "center", baseline: "top",
        alpha: alpha * easeMo((u - 0.7) / 0.6), maxWidth: safe.w * 0.88, role: "label",
      });
    });
  }
}

function veChuVaThe(canh, u, alpha) {
  const safe = st.safe;
  const chu = canh.chu || DATA.ten || "";
  const the = (Array.isArray(canh.the) && canh.the.length ? canh.the : canh.nhan || [])
    .filter(Boolean).slice(0, 8);
  const coLon = st.isPortrait ? 88 : 80;
  const co = chonCoChu(chu, coLon, 44, 800, safe.w, 2);
  const dong = ngatDong(chu, co, 800, safe.w, 2);
  const caoDong = co * 1.18;
  const p = ease(u / 0.6);
  const dich = lerp(34, 0, p);
  const dxChu = truotX(u / 0.6, 64);
  const tamX = safe.x + safe.w / 2;
  const yChu = safe.y + safe.h * (the.length ? 0.34 : 0.44) - (dong.length * caoDong) / 2 + dich;

  // Gạch nhấn căn giữa trên tiêu đề.
  c.save();
  c.globalAlpha = alpha * easeMo(u / 0.6);
  c.fillStyle = NHAN;
  c.beginPath();
  c.roundRect(tamX - 36 * easeMo(u / 0.6) + dxChu, yChu - 44, 72 * easeMo(u / 0.6), 8, 4);
  c.fill();
  c.restore();

  dong.forEach(function (d, i) {
    st.drawText(d, tamX + dxChu, yChu + i * caoDong, {
      size: co, weight: 800, family: FONT, color: MUC,
      align: "center", baseline: "top", alpha: alpha * easeMo(u / 0.6),
      maxWidth: safe.w, role: "headline",
    });
  });

  if (!the.length) return;
  // Thẻ xếp hàng căn giữa, tự xuống hàng khi chật.
  const coThe = st.isPortrait ? 34 : 32;
  const padX = 26, padY = 14, cach = 18;
  const rongThe = the.map(function (t) { return doRong(String(t), coThe, 600) + padX * 2 + coThe * 0.95; });
  const hang = [];
  let hangHienTai = [], rongHang = 0;
  the.forEach(function (t, i) {
    const can = rongThe[i] + (hangHienTai.length ? cach : 0);
    if (hangHienTai.length && rongHang + can > safe.w) {
      hang.push(hangHienTai);
      hangHienTai = [];
      rongHang = 0;
    }
    hangHienTai.push(i);
    rongHang += rongThe[i] + (hangHienTai.length > 1 ? cach : 0);
  });
  if (hangHienTai.length) hang.push(hangHienTai);

  let y = yChu + dong.length * caoDong + 56;
  let thuTu = 0;
  hang.forEach(function (cacChiSo) {
    const tongRong = cacChiSo.reduce(function (s, i) { return s + rongThe[i]; }, 0) + cach * (cacChiSo.length - 1);
    let x = tamX - tongRong / 2;
    cacChiSo.forEach(function (i) {
      const pt = ease((u - 0.45 - thuTu * 0.12) / 0.5);
      st.drawChip(String(the[i]), x + truotX((u - 0.45 - thuTu * 0.12) / 0.5, 48), y + lerp(22, 0, pt), {
        size: coThe, weight: 600, family: FONT, padX: padX, padY: padY,
        bg: THE_NOI ? NHAN : MAU.chip, border: THE_NOI ? NHAN : MAU.vienChip,
        color: THE_NOI ? MAU.chuTrenNhan : MUC, dotColor: THE_NOI ? MAU.nen : NHAN,
        alpha: alpha * easeMo((u - 0.45 - thuTu * 0.12) / 0.5),
      });
      x += rongThe[i] + cach;
      thuTu++;
    });
    y += coThe + padY * 2 + cach;
  });
}

function veCanh(canh, u, alpha) {
  const coCot = Array.isArray(canh.cot) && canh.cot.length > 0;
  if (coCot) {
    const ySauTieuDe = veTieuDe(canh.chu || "", u, alpha);
    const yTren = veDonVi(canh.donVi || "", ySauTieuDe, u, alpha);
    if (canh.hinh === "cot-ngang") veCotNgang(canh, u, alpha, yTren);
    else veCotDoc(canh, u, alpha, yTren);
  } else if (canh.so) {
    const ySauTieuDe = veTieuDe(canh.chu || "", u, alpha);
    veSoLon(canh, u, alpha, ySauTieuDe + 12);
  } else {
    veChuVaThe(canh, u, alpha);
  }
}

function ve(t) {
  veNen(t);
  if (!CANH.length) return;
  let idx = 0;
  for (let i = 0; i < CANH.length; i++) {
    if (t >= (CANH[i].batDau || 0)) idx = i;
  }
  const canh = CANH[idx];
  const u = clamp(t - (canh.batDau || 0), 0, canh.thoiLuong || 0);
  let alpha = easeMo(u / 0.3);
  if (idx < CANH.length - 1 && canh.thoiLuong) {
    alpha *= clamp((canh.thoiLuong - u) / 0.3, 0, 1);
  }
  veCanh(canh, u, alpha);
}

await Promise.all([
  document.fonts.load('800 80px "Be Vietnam Pro"'),
  document.fonts.load('600 40px "Be Vietnam Pro"'),
]).catch(function () {});

st.start(function (t) { ve(t); });
</script>
</body>
</html>
`;
}
