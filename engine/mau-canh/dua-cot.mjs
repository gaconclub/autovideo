// Mẫu cảnh "dua-cot" (Animated Bar Chart Race): 5-8 thanh ngang đua đổi hạng.
// Mỗi CẢNH là một MỐC: CHỮ = mốc (vd "2020"), CỘT = "Tên = giá trị" của mốc đó,
// ĐƠN VỊ, NGUỒN ở đầu kịch bản. Thanh nội suy giá trị + vị trí hạng giữa hai mốc,
// số cuối thanh đếm tăng, mốc lớn dưới biểu đồ. HÌNH: dua | ket (dẫn đầu phát sáng).
// Preset: bangMau [nền trắng ngà/đen than, chính, nhấn]; mỗi thực thể một màu cố định.
// boCuc 1 = nhãn cột trái · 2 = nhãn trong thanh · 3 = nhãn + số trên thanh.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#FAF6EE";
const CHINH = MAU_CHINH || "#1D2433";
const NHAN = MAU_NHAN || "#E4572E";
const MO = phaMau(CHINH, NEN, 0.45);
const BANG_MAU_THUC_THE = ["#E4572E", "#2A9D8F", "#4361EE", "#F2B705",
  "#7B2CBF", "#118AB2", "#EF476F", "#5A9367"];

function mauThucThe(ten) {
  // Màu cố định theo thứ tự xuất hiện đầu tiên trong toàn phim.
  const ds = [];
  CANH.forEach(function (cn) {
    (cn.cot || []).forEach(function (m) { if (!ds.includes(m.ten)) ds.push(m.ten); });
  });
  const i = Math.max(0, ds.indexOf(ten));
  return i === 0 && MAU_NHAN ? NHAN : BANG_MAU_THUC_THE[i % BANG_MAU_THUC_THE.length];
}
// Thanh chuyển sắc ngang + bóng cứng.
function hopSac(x, y, w, h, r, mau1, mau2, alpha, bong) {
  c.save(); c.globalAlpha *= alpha == null ? 1 : alpha;
  if (bong) {
    c.fillStyle = "rgba(0,0,0,0.18)";
    c.beginPath(); c.roundRect(x + 6, y + 9, w, h, Math.min(r, w / 2, h / 2)); c.fill();
  }
  const g = c.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, mau1); g.addColorStop(0.72, mau2);
  g.addColorStop(1, phaMau(mau2, "#FFFFFF", 0.38));
  c.fillStyle = g;
  c.beginPath(); c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); c.fill();
  c.restore();
}
// Vương miện nhỏ trên đầu thanh dẫn đầu.
function veVuongMienNho(x, y, s, alpha, lt) {
  c.save(); c.globalAlpha *= alpha;
  c.translate(x, y + Math.sin((lt || 0) * 3.4) * 3);
  c.rotate(-0.12 + Math.sin((lt || 0) * 2.2) * 0.06);
  c.fillStyle = "#FFC531"; c.strokeStyle = "#B97E0A"; c.lineWidth = 2.5;
  c.beginPath();
  c.moveTo(-s, s * 0.55); c.lineTo(-s, -s * 0.35); c.lineTo(-s * 0.45, s * 0.08);
  c.lineTo(0, -s * 0.75); c.lineTo(s * 0.45, s * 0.08); c.lineTo(s, -s * 0.35);
  c.lineTo(s, s * 0.55); c.closePath(); c.fill(); c.stroke();
  c.restore();
}
function bangGiaTri(canh) {
  const bang = {};
  (canh && canh.cot || []).forEach(function (m) { bang[m.ten] = m.giaTri || 0; });
  return bang;
}
function hangCua(bang, ten) {
  const ds = Object.keys(bang).sort(function (a, b) { return bang[b] - bang[a]; });
  const i = ds.indexOf(ten);
  return i < 0 ? ds.length : i;
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, CHINH, 0.05), mauMo(CHINH, 0.05));
  halftone(CHINH, alpha * 0.045, 48, 6);
  lopSau(lt, mauMo(NHAN, 0.08), mauMo(CHINH, 0.06), mauMo(NHAN, 0.11), alpha, st.H * 0.88);
  hatBay(lt, 30, NHAN, alpha * 0.45, 3.4);
  const safe = st.safe;
  const ySau = veTieuDe(DATA.ten || "Cuộc đua số liệu", lt, alpha,
    { mau: CHINH, mauGach: NHAN, mauNhan: NHAN, coLon: st.isPortrait ? 58 : 52 });
  const truoc = idx > 0 ? CANH[idx - 1] : null;
  const bangTruoc = bangGiaTri(truoc);
  const bangNay = bangGiaTri(canh);
  const tenDs = Object.keys(bangNay).slice(0, 8);
  const thoiLuong = Math.max(1, canh.thoiLuong || 5);
  const u = ease(clamp(lt / (thoiLuong * 0.78), 0, 1));
  const muc = tenDs.map(function (ten) {
    const vTruoc = truoc && bangTruoc[ten] != null ? bangTruoc[ten] : (bangNay[ten] || 0) * 0.55;
    const v = vTruoc + ((bangNay[ten] || 0) - vTruoc) * u;
    const hTruoc = truoc ? hangCua(bangTruoc, ten) : hangCua(bangNay, ten);
    const hNay = hangCua(bangNay, ten);
    return { ten: ten, v: v, hang: hTruoc + (hNay - hTruoc) * u,
      hangNay: hNay, hangTruoc: hTruoc };
  });
  const lonNhat = Math.max(1, Math.max.apply(null, muc.map(function (m) { return m.v; }).concat([1])));
  const yTren = ySau + 40;
  const caoBieuDo = Math.min(safe.h * 0.65, safe.y + safe.h - yTren - 300);
  const caoHang = caoBieuDo / Math.max(1, muc.length);
  const caoThanh = Math.min(caoHang * (BO_CUC === 3 ? 0.42 : 0.62), 92);
  const rongNhan = BO_CUC === 1 ? (st.isPortrait ? 250 : 300) : 0;
  const xThanh = safe.x + rongNhan;
  const rongThanhToiDa = safe.x + safe.w - xThanh - (st.isPortrait ? 190 : 220);
  // Mốc ma khổng lồ sau biểu đồ + lưới dọc/trục giá trị (chất Data-Is-Beautiful).
  const chuMocMa = String(canh.chu || "").trim();
  if (chuMocMa) {
    st.drawText(chuMocMa, safe.x + safe.w, yTren + caoBieuDo * 0.46, {
      size: chonCo(chuMocMa, st.isPortrait ? 300 : 240, 90, 800, safe.w * 0.92, 1),
      weight: 800, family: FONT, color: CHINH, align: "right", baseline: "middle",
      alpha: alpha * 0.07, maxWidth: safe.w * 0.92,
    });
  }
  for (let k = 0; k <= 4; k++) {
    const gx = xThanh + rongThanhToiDa * k / 4;
    c.save(); c.globalAlpha = alpha * (k === 0 ? 0.5 : 0.16);
    c.strokeStyle = CHINH; c.lineWidth = k === 0 ? 4 : 2;
    if (k > 0) c.setLineDash([8, 10]);
    c.beginPath(); c.moveTo(gx, yTren - 8); c.lineTo(gx, yTren + caoBieuDo + 4); c.stroke();
    c.restore();
    st.drawText(dinhDangSo(Math.round(lonNhat * k / 4)), gx, yTren + caoBieuDo + 10, {
      size: 24, weight: 600, family: FONT, color: MO,
      align: k === 0 ? "left" : k === 4 ? "right" : "center", baseline: "top", alpha: alpha,
    });
  }
  // Vẽ thanh hạng thấp trước để thanh dẫn đầu nằm trên khi đổi hạng.
  muc.slice().sort(function (a, b) { return b.hang - a.hang; }).forEach(function (m) {
    const yTam = yTren + caoHang * (m.hang + 0.5);
    const y = yTam - caoThanh / 2;
    const rong = Math.max(26, rongThanhToiDa * clamp(m.v / lonNhat, 0, 1));
    const mau = mauThucThe(m.ten);
    const danDau = m.hangNay === 0;
    const nhan = String(m.ten || "").slice(0, 18);
    if (BO_CUC === 1) {
      st.drawText(nhan, xThanh - 24, yTam, {
        size: 34, weight: 800, family: FONT, color: CHINH,
        align: "right", baseline: "middle", alpha: alpha, maxWidth: rongNhan - 24,
      });
    } else if (BO_CUC === 3) {
      st.drawText(nhan, safe.x, y - 14, {
        size: 32, weight: 800, family: FONT, color: CHINH,
        align: "left", baseline: "bottom", alpha: alpha, maxWidth: safe.w * 0.6,
      });
    }
    const vuot = m.hangTruoc - m.hangNay; // >0 đang vượt hạng ở mốc này
    if (vuot > 0 && u > 0.04 && u < 0.98) {
      // Vệt tốc độ sau đuôi thanh đang vượt + mũi tên đi lên.
      c.save(); c.lineCap = "round"; c.strokeStyle = mau;
      for (let k = 0; k < 5; k++) {
        const yy = yTam + (k - 2) * caoThanh * 0.17;
        const dai = (70 + bam(k * 13 + m.hangNay * 7) * 130) * Math.sin(Math.PI * clamp(u, 0, 1));
        c.globalAlpha = alpha * (0.16 + k * 0.07);
        c.lineWidth = 4 + k;
        c.beginPath();
        c.moveTo(xThanh + rong * 0.55, yy); c.lineTo(xThanh + rong * 0.55 - dai, yy);
        c.stroke();
      }
      c.restore();
    }
    if (danDau) { // dẫn đầu: quầng + vòng xung ở đầu thanh, vương miện
      quangSang(xThanh + rong, yTam, caoThanh * 2.4, mau, alpha * 0.5);
      vongXung(xThanh + rong, yTam, lt, mau, alpha * 0.75, 86);
    }
    if (canh.hinh === "ket" && danDau)
      vienHop(xThanh - 8, y - 8, rong + 16, caoThanh + 16, 18, NHAN, 5, alpha);
    hopSac(xThanh, y, rong, caoThanh, 14, phaMau(mau, "#000000", 0.22), mau, alpha, true);
    hop(xThanh + 6, y + 5, Math.max(12, rong - 12), Math.max(5, caoThanh * 0.2), 6,
      "rgba(255,255,255,0.35)", alpha);
    if (danDau) vetSang(xThanh, y, rong, caoThanh, 14, (lt * 0.42) % 1, alpha);
    // Huy hiệu hạng tròn ở đầu thanh + biểu tượng thực thể ở cuối thanh.
    const rHuy = Math.min(26, caoThanh * 0.36);
    hinhTron(xThanh + rHuy + 10, yTam, rHuy, "#FFFFFF", alpha * 0.95);
    st.drawText(String(m.hangNay + 1), xThanh + rHuy + 10, yTam + 1, {
      size: rHuy * 1.05, weight: 800, family: FONT, color: mau,
      align: "center", baseline: "middle", alpha: alpha,
    });
    if (rong > 190)
      bieuTuong(bieuTuongTheoChu(m.ten), xThanh + rong - 34, yTam,
        Math.min(24, caoThanh * 0.3), "rgba(255,255,255,0.92)", alpha, lt);
    if (danDau) veVuongMienNho(xThanh + rong - 66, y - 16, 24, alpha, lt);
    if (BO_CUC === 2) {
      st.drawText(nhan, xThanh + rHuy * 2 + 28, yTam, {
        size: 34, weight: 800, family: FONT, color: "#FFFFFF",
        align: "left", baseline: "middle", alpha: alpha,
        maxWidth: Math.max(60, rong - rHuy * 2 - 110),
      });
    }
    const chuSo = dinhDangSo(Math.round(m.v)) + (canh.donVi ? " " + canh.donVi : "");
    const xSo = xThanh + rong + 22;
    const ySo = BO_CUC === 3 ? y - 14 : yTam;
    if (danDau && BO_CUC !== 3) { // số dẫn đầu trên pill nhấn, nhịp thở nhẹ
      const rongPill = Math.min(safe.x + safe.w - xSo + 10, doRong(chuSo, 38, 800) + 34);
      const nhip = 1 + Math.sin(lt * 4) * 0.03;
      c.save(); c.translate(xSo + rongPill / 2 - 8, ySo); c.scale(nhip, nhip);
      c.translate(-(xSo + rongPill / 2 - 8), -ySo);
      hopSac(xSo - 10, ySo - 32, rongPill, 64, 32, phaMau(NHAN, "#000000", 0.15), NHAN, alpha, true);
      c.restore();
    }
    st.drawText(chuSo, xSo, ySo, {
      size: 38, weight: 800, family: FONT,
      color: danDau && BO_CUC !== 3 ? mauChuTren(NHAN, "#141414") : danDau ? NHAN : CHINH,
      align: "left", baseline: BO_CUC === 3 ? "bottom" : "middle",
      alpha: alpha, maxWidth: safe.x + safe.w - xThanh - rong - 22,
    });
    if (vuot !== 0 && u > 0.15) { // chip đổi hạng cạnh số: ▲n / ▼n vẽ bằng tam giác
      const len = vuot > 0;
      const xChip = Math.min(safe.x + safe.w - 74, xSo + doRong(chuSo, 38, 800) + 38);
      const yChip = BO_CUC === 3 ? ySo - 16 : yTam;
      hop(xChip, yChip - 21, 66, 42, 21, len ? "#1E9E5A" : mauMo(CHINH, 0.18), alpha);
      c.save(); c.globalAlpha = alpha; c.fillStyle = "#FFFFFF";
      c.beginPath();
      if (len) { c.moveTo(xChip + 20, yChip - 9); c.lineTo(xChip + 30, yChip + 7); c.lineTo(xChip + 10, yChip + 7); }
      else { c.moveTo(xChip + 20, yChip + 9); c.lineTo(xChip + 30, yChip - 7); c.lineTo(xChip + 10, yChip - 7); }
      c.closePath(); c.fill(); c.restore();
      st.drawText(String(Math.abs(vuot)), xChip + 46, yChip + 1, {
        size: 27, weight: 800, family: FONT, color: len ? "#FFFFFF" : CHINH,
        align: "center", baseline: "middle", alpha: alpha,
      });
    }
  });
  // Mốc thời gian lớn dưới biểu đồ.
  const yMoc = yTren + caoBieuDo + 54;
  const chuMoc = String(canh.chu || "").trim();
  if (chuMoc) {
    const pMoc = vao(lt, 0, 0.5);
    apDungVao(pMoc, safe.x + safe.w / 2, yMoc + 70, 0, 60);
    st.drawText(chuMoc, safe.x + safe.w / 2, yMoc, {
      size: chonCo(chuMoc, st.isPortrait ? 130 : 104, 52, 800, safe.w, 1),
      weight: 800, family: FONT, color: phaMau(CHINH, NEN, 0.18),
      align: "center", baseline: "top", alpha: alpha, maxWidth: safe.w,
    });
    c.restore();
    // Thanh tiến trình mốc.
    const rongTien = safe.w * 0.7;
    const xTien = safe.x + (safe.w - rongTien) / 2;
    const yTien = Math.min(safe.y + safe.h - 64, yMoc + (st.isPortrait ? 168 : 138));
    hop(xTien, yTien, rongTien, 10, 5, mauMo(CHINH, 0.15), alpha);
    hop(xTien, yTien, rongTien * ((idx + u) / Math.max(1, CANH.length)), 10, 5, NHAN, alpha);
    CANH.forEach(function (_cn, i) { // chấm mốc trên thanh tiến trình
      const xd = xTien + rongTien * (CANH.length > 1 ? i / (CANH.length - 1) : 0);
      hinhTron(xd, yTien + 5, i === idx ? 13 : 8, i <= idx ? NHAN : mauMo(CHINH, 0.3), alpha);
      if (i === idx) hinhTron(xd, yTien + 5, 5, "#FFFFFF", alpha);
    });
  }
  veNguon(canh, alpha, MO, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "dua-cot",
    tenMacDinh: "Đua cột",
    nen: "#FAF6EE",
    maVe: MA_VE,
  });
}
