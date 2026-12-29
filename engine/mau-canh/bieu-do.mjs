// Mẫu cảnh "bieu-do": biểu đồ cột / số lớn đếm tăng, phong cách biên tập tối.
// taoTrang(data) trả về chuỗi index.html hoàn chỉnh cho một phim.

function thoatHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function taoTrang(data) {
  const duLieuJson = JSON.stringify(data ?? {})
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${thoatHtml(data?.ten || "Biểu đồ")}</title>
<style>
@font-face { font-family: "Be Vietnam Pro"; font-weight: 600; src: url("/assets/fonts/BeVietnamPro-SemiBold.ttf") format("truetype"); }
@font-face { font-family: "Be Vietnam Pro"; font-weight: 800; src: url("/assets/fonts/BeVietnamPro-ExtraBold.ttf") format("truetype"); }
html, body { margin: 0; padding: 0; background: #101820; }
</style>
<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script>
</head>
<body>
<script type="module">
import { ExplainerStage } from "/core/runtime/stage.js";
import { clamp, Easing, lerp } from "/core/runtime/motion.js";

const DATA = ${duLieuJson};
const CANH = Array.isArray(DATA.canh) ? DATA.canh : [];

const st = new ExplainerStage({
  id: "bieu-do",
  title: DATA.ten || "Biểu đồ",
  bg: "#101820",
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
st.meta.lang = "vi";
st.meta.voice = DATA.giong;
st.meta.narration = CANH
  .filter(function (canh) { return canh.loiDan; })
  .map(function (canh) { return { at: (canh.batDau || 0) + 0.35, text: canh.loiDan }; });

const c = st.ctx;
const FONT = '"Be Vietnam Pro", "Noto Sans", sans-serif';
const NEN = "#101820";
const MUC = "#F4F1E8";       // chữ chính
const MO = "#9FB0BE";        // chữ phụ
const NHAN = "#FFB340";      // cột lớn nhất / điểm nhấn
const COT = "#5B7285";       // cột thường
const COT_AM = "#7A5F66";    // cột âm
const DUONG = "rgba(244,241,232,0.14)";

function ease(u) { return Easing.easeOutCubic(clamp(u, 0, 1)); }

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
  g.addColorStop(0, "rgba(255,179,64,0.10)");
  g.addColorStop(1, "rgba(255,179,64,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, st.W, st.H);
  // Chấm lưới mờ kiểu giấy đồ thị.
  c.fillStyle = "rgba(244,241,232,0.045)";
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
  // Gạch nhấn nhỏ phía trên tiêu đề.
  c.save();
  c.globalAlpha = alpha * p;
  c.fillStyle = NHAN;
  c.beginPath();
  c.roundRect(safe.x, safe.y + dich, 64 * p, 8, 4);
  c.fill();
  c.restore();
  dong.forEach(function (d, i) {
    st.drawText(d, safe.x, safe.y + 26 + dich + i * caoDong, {
      size: co, weight: 800, family: FONT, color: MUC,
      align: "left", baseline: "top", alpha: alpha * p,
      maxWidth: safe.w, role: "headline",
    });
  });
  return safe.y + 26 + dong.length * caoDong;
}

// Dòng đơn vị hiện một lần dưới tiêu đề. Trả về y đáy.
function veDonVi(donVi, y, u, alpha) {
  if (!donVi) return y + 28;
  const p = ease((u - 0.15) / 0.5);
  st.drawText("Đơn vị: " + donVi, st.safe.x, y + 14, {
    size: st.isPortrait ? 32 : 30, weight: 600, family: FONT, color: MO,
    align: "left", baseline: "top", alpha: alpha * p,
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
  c.fillStyle = "rgba(244,241,232,0.03)";
  c.strokeStyle = "rgba(244,241,232,0.08)";
  c.lineWidth = 2;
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
    const xTam = safe.x + o * i + o / 2;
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
    const aNhan = alpha * ease((u - 0.35 - i * 0.05) / 0.4);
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
        alpha: alpha * ease((u - 0.2 - i * 0.05) / 0.5),
        maxWidth: o - 10, role: "category",
      });
    });
  });

  // Trục gốc (mức 0) vẽ sau cùng cho rõ.
  c.save();
  c.globalAlpha = alpha;
  c.strokeStyle = "rgba(244,241,232,0.55)";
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
  c.fillStyle = "rgba(244,241,232,0.03)";
  c.strokeStyle = "rgba(244,241,232,0.08)";
  c.lineWidth = 2;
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
      c.roundRect(xTraiCot, y, rong, caoCot, Math.min(14, caoCot / 2, rong / 2));
      c.fill();
      c.restore();
      if (laLonNhat && canh.hinh === "nhan-manh") {
        veXung(xTraiCot, y, rong, caoCot, u, tg.xongLuc, alpha);
      }
    }

    // Tên hạng mục bên trái, tối đa 2 dòng, căn phải.
    const dongTen = ngatDong(muc.ten || "", coTen, 600, rongTen - 28, 2);
    const yTen = yTam - ((dongTen.length - 1) * coTen * 1.2) / 2;
    dongTen.forEach(function (d, j) {
      st.drawText(d, trai - 24, yTen + j * coTen * 1.2, {
        size: coTen, weight: 600, family: FONT, color: laLonNhat ? MUC : MO,
        align: "right", baseline: "middle",
        alpha: alpha * ease((u - 0.2 - i * 0.05) / 0.5),
        maxWidth: rongTen - 28, role: "category",
      });
    });

    // Giá trị đếm tăng ở đầu cột.
    const am = giaTri[i] < 0;
    st.drawText(dinhDangSo(hienTai, soThapPhan(giaTri[i])), am ? xDinh - 16 : xDinh + 16, yTam, {
      size: coGiaTri, weight: 800, family: FONT,
      color: laLonNhat ? NHAN : MUC,
      align: am ? "right" : "left", baseline: "middle",
      alpha: alpha * ease((u - 0.35 - i * 0.05) / 0.4),
      maxWidth: choGiaTri + rongTen, role: "value",
    });
  });

  // Trục gốc đứng (mức 0).
  c.save();
  c.globalAlpha = alpha;
  c.strokeStyle = "rgba(244,241,232,0.55)";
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
  c.lineWidth = 10;
  c.lineCap = "round";
  c.strokeStyle = "rgba(244,241,232,0.10)";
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
  st.drawText(chuSo, tamX, tamY + dich, {
    size: coSo, weight: 800, family: FONT, color: MUC,
    align: "center", baseline: "middle", alpha: alpha,
    maxWidth: safe.w * 0.9, role: "bignumber",
  });

  let y = tamY + coSo * 0.62 + dich;
  if (so.donVi) {
    st.drawText(so.donVi, tamX, y, {
      size: st.isPortrait ? 46 : 42, weight: 800, family: FONT, color: NHAN,
      align: "center", baseline: "top",
      alpha: alpha * ease((u - 0.5) / 0.5), maxWidth: safe.w, role: "unit",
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
        alpha: alpha * ease((u - 0.7) / 0.6), maxWidth: safe.w * 0.88, role: "label",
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
  const tamX = safe.x + safe.w / 2;
  const yChu = safe.y + safe.h * (the.length ? 0.34 : 0.44) - (dong.length * caoDong) / 2 + dich;

  // Gạch nhấn căn giữa trên tiêu đề.
  c.save();
  c.globalAlpha = alpha * p;
  c.fillStyle = NHAN;
  c.beginPath();
  c.roundRect(tamX - 36 * p, yChu - 44, 72 * p, 8, 4);
  c.fill();
  c.restore();

  dong.forEach(function (d, i) {
    st.drawText(d, tamX, yChu + i * caoDong, {
      size: co, weight: 800, family: FONT, color: MUC,
      align: "center", baseline: "top", alpha: alpha * p,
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
      st.drawChip(String(the[i]), x, y + lerp(22, 0, pt), {
        size: coThe, weight: 600, family: FONT, padX: padX, padY: padY,
        bg: "rgba(244,241,232,0.07)", border: "rgba(244,241,232,0.22)",
        color: MUC, dotColor: NHAN, alpha: alpha * pt,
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
  let alpha = ease(u / 0.3);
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
