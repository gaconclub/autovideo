// Mẫu cảnh "bang-xep-hang": bảng xếp hạng, tự sắp giảm dần, huy chương 1-3.
// CỘT: "Tên = điểm" (thang điểm ghi trong NGUỒN, vd "Điểm /10 — S từ 9, A từ 8"),
// CHỮ = tiêu chí xếp hạng. THẺ (tùy chọn) chứa hạng + nhận xét tương ứng thứ hạng
// sau khi sắp giảm dần: "S | nhận xét; A | nhận xét; B | ..." (hạng S/A/B/C/D/F hoặc 1-5),
// hiện dạng dấu đóng stamp-in lần lượt. Tối đa 5 thẻ/cảnh ở boCuc 1.
// HÌNH: xep-hang (các hàng + thanh điểm chạy) | quan-quan (số 1 phóng lớn, tia sáng).
// Preset: bangMau [nền, chính, nhấn] — nhấn cho thanh điểm / quán quân,
// huy chương giữ vàng-bạc-đồng. boCuc 1 = danh sách hàng · 2 = bục vinh quang top 3 + hàng còn lại
// · 3 = thẻ lưới 2 cột theo thứ hạng.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#141A2E";
const CHINH = MAU_CHINH || "#F2F4FF";
const NHAN = MAU_NHAN || "#FFB340";
const MO = phaMau(CHINH, NEN, 0.42);
const HANG_NEN = phaMau(NEN, CHINH, 0.08);
const HUY_CHUONG = ["#FFC531", "#C0C8D8", "#E08A4C"];

// Hộp chuyển sắc ngang + bóng cứng (thay hop phẳng cho hàng/bục/thanh điểm).
function hopSac(x, y, w, h, r, mau1, mau2, alpha, bong) {
  c.save(); c.globalAlpha *= alpha == null ? 1 : alpha;
  if (bong) {
    c.fillStyle = "rgba(0,0,0,0.20)";
    c.beginPath(); c.roundRect(x + 7, y + 10, w, h, Math.min(r, w / 2, h / 2)); c.fill();
  }
  const g = c.createLinearGradient(x, y, x + w, y + h * 0.4);
  g.addColorStop(0, mau1); g.addColorStop(1, mau2);
  c.fillStyle = g;
  c.beginPath(); c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); c.fill();
  c.restore();
}
// Vương miện vàng cho hạng nhất, nảy nhẹ theo lt.
function veVuongMien(x, y, s, alpha, lt) {
  const nhun = Math.sin((lt || 0) * 3.2) * s * 0.06;
  c.save(); c.globalAlpha *= alpha;
  c.translate(x, y + nhun); c.rotate(Math.sin((lt || 0) * 2.1) * 0.07);
  c.fillStyle = "#FFC531"; c.strokeStyle = "#B97E0A"; c.lineWidth = 3;
  c.beginPath();
  c.moveTo(-s, s * 0.55); c.lineTo(-s, -s * 0.35); c.lineTo(-s * 0.45, s * 0.08);
  c.lineTo(0, -s * 0.75); c.lineTo(s * 0.45, s * 0.08); c.lineTo(s, -s * 0.35);
  c.lineTo(s, s * 0.55); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = "#FFF3C4";
  [-s, 0, s].forEach(function (dx, i) {
    c.beginPath(); c.arc(dx, i === 1 ? -s * 0.85 : -s * 0.45, s * 0.17, 0, Math.PI * 2); c.fill();
  });
  c.fillStyle = "#E4572E";
  c.beginPath(); c.arc(0, s * 0.28, s * 0.16, 0, Math.PI * 2); c.fill();
  c.restore();
}
// Huy chương thật: ruy-băng chữ V sau đĩa, đĩa chuyển sắc, vòng trong, sao nhỏ.
function veHuyChuong(x, y, r, hang, alpha, lt) {
  const mau = hang < 3 ? HUY_CHUONG[hang] : phaMau(NEN, CHINH, 0.22);
  c.save(); c.globalAlpha *= alpha;
  if (hang < 3) { // ruy-băng đỏ/xanh thò lên trên đĩa
    c.fillStyle = "#C1272D";
    c.beginPath();
    c.moveTo(x - r * 0.62, y - r * 0.5); c.lineTo(x - r * 0.08, y - r * 0.72);
    c.lineTo(x - r * 0.3, y - r * 1.45); c.lineTo(x - r * 0.85, y - r * 1.3);
    c.closePath(); c.fill();
    c.fillStyle = "#2456A6";
    c.beginPath();
    c.moveTo(x + r * 0.62, y - r * 0.5); c.lineTo(x + r * 0.08, y - r * 0.72);
    c.lineTo(x + r * 0.3, y - r * 1.45); c.lineTo(x + r * 0.85, y - r * 1.3);
    c.closePath(); c.fill();
  }
  c.restore();
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, hang < 3 ? phaMau(mau, "#FFFFFF", 0.55) : mau);
  g.addColorStop(1, hang < 3 ? phaMau(mau, "#000000", 0.22) : mau);
  c.save(); c.globalAlpha *= alpha; c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  c.strokeStyle = hang < 3 ? phaMau(mau, "#000000", 0.35) : mauMo(CHINH, 0.3);
  c.lineWidth = 3; c.stroke();
  c.strokeStyle = "rgba(255,255,255,0.65)"; c.lineWidth = 2.5;
  c.beginPath(); c.arc(x, y, r * 0.76, 0, Math.PI * 2); c.stroke();
  c.restore();
  if (hang === 0) bieuTuong("sao", x + r * 0.92, y - r * 0.92, r * 0.42, "#FFC531", alpha, lt || 0);
}

const MAU_HANG_CHU = { S: "#FFC531", A: "#2FBF71", B: "#4EA8FF", C: "#FF9F45", D: "#E4572E", F: "#E4572E" };
function mauHangChu(hangChu, hang) {
  const k = String(hangChu || "").trim().toUpperCase();
  if (MAU_HANG_CHU[k]) return MAU_HANG_CHU[k];
  return hang < 3 ? HUY_CHUONG[hang] : "#7A8AA6";
}
function veHang(x, y, w, h, hang, muc, lonNhat, donVi, p, alpha, quanQuan, them) {
  them = them || {};
  apDungVao(p, x + w / 2, y + h / 2, hang % 2 ? 1 : -1, 90);
  if (quanQuan && hang === 0 && them.lt != null) {
    // Hạng nhất phóng nhẹ nhịp thở ở cảnh kết.
    const sPhong = 1 + 0.018 * Math.sin(them.lt * Math.PI * 1.25);
    c.translate(x + w / 2, y + h / 2); c.scale(sPhong, sPhong);
    c.translate(-(x + w / 2), -(y + h / 2));
  }
  const a = alpha * (quanQuan && hang > 0 ? 0.55 : 1);
  const lt = them.lt || 0;
  if (hang === 0) { // quầng sáng + vòng xung quanh huy chương dẫn đầu
    quangSang(x + 70, y + h / 2, Math.max(w, h) * 0.55, NHAN, a * 0.5);
    vongXung(x + 28 + Math.min(36, h / 2 - 12), y + h / 2, lt, NHAN, a * 0.7, 92);
  }
  hopSac(x, y, w, h, 22,
    hang === 0 ? phaMau(NEN, NHAN, 0.34) : phaMau(NEN, CHINH, hang < 3 ? 0.13 : 0.07),
    hang === 0 ? phaMau(NEN, NHAN, 0.12) : HANG_NEN, a, true);
  if (hang === 0) vienHop(x, y, w, h, 22, NHAN, 4, a);
  else if (hang < 3) vienHop(x, y, w, h, 22, mauMo(HUY_CHUONG[hang], 0.55), 3, a);
  // Vệt sáng quét qua hàng lần lượt (row shine).
  vetSang(x, y, w, h, 22, (lt * 0.3 + hang * 0.19) % 1, a * (hang === 0 ? 0.9 : 0.45));
  const r = Math.min(36, h / 2 - 12);
  veHuyChuong(x + 28 + r, y + h / 2, r, hang, a, lt);
  if (hang === 0) veVuongMien(x + 28 + r, y + 6, 26, a, lt);
  st.drawText(String(hang + 1), x + 28 + r, y + h / 2 + 2, {
    size: r * 1.05, weight: 800, family: FONT,
    color: hang < 3 ? "#241A05" : CHINH,
    align: "center", baseline: "middle", alpha: a,
  });
  const xChu = x + 28 + r * 2 + 26;
  const chuGiaTri = dinhDangSo(muc.giaTri * clamp(p, 0, 1)) + (donVi ? " " + donVi : "");
  const rongGiaTri = Math.min(w * 0.34, doRong(chuGiaTri, 40, 800) + 10);
  const rongTen = w - (xChu - x) - rongGiaTri - 36;
  const coTen = chonCo(muc.ten || "", quanQuan && hang === 0 ? 46 : 40, 27, 800, rongTen, 1);
  st.drawText(muc.ten || "", xChu, y + h * (them.nhanXet ? 0.26 : 0.30), {
    size: coTen, weight: 800, family: FONT, color: CHINH,
    align: "left", baseline: "middle", alpha: a, maxWidth: rongTen,
  });
  if (them.nhanXet) {
    st.drawText(them.nhanXet, xChu, y + h * 0.26 + coTen * 0.85, {
      size: 29, weight: 600, family: FONT, color: MO,
      align: "left", baseline: "top", alpha: a, maxWidth: rongTen,
    });
  }
  // Thanh điểm dưới tên.
  const rongThanh = Math.max(60, rongTen);
  const yThanh = y + h * (them.nhanXet ? 0.78 : 0.68);
  hop(xChu, yThanh - 9, rongThanh, 18, 9, mauMo(CHINH, 0.14), a);
  const phan = lonNhat > 0 ? clamp(muc.giaTri / lonNhat, 0, 1) : 0;
  if (phan > 0) {
    const mauThanh = hang < 3 ? HUY_CHUONG[hang] : NHAN;
    const rongDay = Math.max(18, rongThanh * phan * clamp(p, 0, 1));
    hopSac(xChu, yThanh - 9, rongDay, 18, 9,
      phaMau(mauThanh, "#000000", 0.18), phaMau(mauThanh, "#FFFFFF", 0.3), a, false);
    hop(xChu + 4, yThanh - 6, Math.max(10, rongDay - 8), 5, 3, "rgba(255,255,255,0.45)", a);
    hinhTron(xChu + rongDay, yThanh, hang === 0 ? 13 + Math.sin(lt * 4) * 2 : 10, mauThanh, a);
    hinhTron(xChu + rongDay, yThanh, 5, "#FFFFFF", a);
  }
  for (let k = 1; k < 4; k++) // vạch chia phần tư trên rãnh điểm
    hop(xChu + rongThanh * k / 4 - 1, yThanh - 12, 2, 24, 1, mauMo(CHINH, 0.22), a);
  st.drawText(chuGiaTri, x + w - 30 - (them.hangChu && h < 200 ? 88 : 0), y + h / 2 + 2, {
    size: chonCo(chuGiaTri, 42, 27, 800, rongGiaTri, 1), weight: 800, family: FONT,
    color: hang === 0 ? NHAN : CHINH,
    align: "right", baseline: "middle", alpha: a, maxWidth: rongGiaTri,
  });
  if (them.hangChu) {
    // Dấu hạng đóng stamp-in: xoay nhẹ, nảy overshoot, lần lượt theo thứ hạng.
    const pDau = easeBack(clamp(((them.lt || 0) - 0.35 - hang * 0.22) / 0.4, 0, 1));
    if (pDau > 0) {
      const mauDau = mauHangChu(them.hangChu, hang);
      const tamDauX = x + w - (h >= 200 ? 64 : 52);
      const tamDauY = h >= 200 ? y + 58 : y + h / 2;
      const rDau = h >= 200 ? 40 : 34;
      c.save();
      c.globalAlpha = a;
      c.translate(tamDauX, tamDauY); c.rotate(-0.21); c.scale(pDau, pDau);
      c.strokeStyle = mauDau; c.lineWidth = 6;
      c.beginPath(); c.arc(0, 0, rDau, 0, Math.PI * 2); c.stroke();
      c.lineWidth = 3;
      c.beginPath(); c.arc(0, 0, rDau - 9, 0, Math.PI * 2); c.stroke();
      c.restore();
      st.drawText(String(them.hangChu).trim().toUpperCase(), tamDauX, tamDauY + 2, {
        size: 40, weight: 800, family: FONT, color: mauDau,
        align: "center", baseline: "middle", alpha: a * clamp(pDau, 0, 1),
      });
    }
  }
  c.restore();
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#000000", 0.4), mauMo(CHINH, 0.045));
  halftone(CHINH, alpha * 0.05, 46, 6);
  lopSau(lt, mauMo(NHAN, 0.10), mauMo(CHINH, 0.07), mauMo(NHAN, 0.13), alpha, st.H * 0.86);
  hatBay(lt, 34, NHAN, alpha * 0.5, 3.6);
  quangSang(st.W / 2, st.H * 0.3, st.W * 0.72, NHAN, alpha * 0.35);
  const safe = st.safe;
  const ySau = veTieuDe(canh.chu || "Bảng xếp hạng", lt, alpha,
    { mau: CHINH, mauGach: NHAN, mauNhan: NHAN });
  const ds = (canh.cot || []).slice()
    .sort(function (a, b) { return (b.giaTri || 0) - (a.giaTri || 0); })
    .slice(0, BO_CUC === 1 ? 5 : 8);
  const hangChuDs = (canh.the || []).map(function (t) { return tachHai(t); });
  const themCho = function (i) {
    const hc = hangChuDs[i];
    return hc && hc[0] ? { hangChu: hc[0], nhanXet: hc[1], lt: lt } : { lt: lt };
  };
  const donVi = canh.donVi || "";
  const lonNhat = ds.length ? Math.max.apply(null, ds.map(function (m) { return m.giaTri || 0; })) : 0;
  const quanQuan = canh.hinh === "quan-quan";
  const yTren = ySau + 44;
  const yDuoi = safe.y + safe.h - ((canh.nguon || DATA.nguon) ? 52 : 0);
  if (!ds.length) {
    veChuDong("Chưa có dữ liệu — thêm CỘT dạng: Tên = điểm",
      safe.x + safe.w / 2, (yTren + yDuoi) / 2,
      { co: 36, dam: 600, mau: MO, can: "center", rong: safe.w, alpha: alpha });
    return;
  }
  if (BO_CUC === 2 && ds.length >= 3) {
    // Bục vinh quang: hạng 2 - 1 - 3, cột cao thấp khác nhau.
    const caoBuc = st.isPortrait ? 430 : 330;
    const yTrenBuc = yTren + (st.isPortrait ? 76 : 60); // chừa chỗ huy chương/vương miện trên bục 1
    const rongCot = safe.w / 3;
    const thuTuBuc = [1, 0, 2];
    const caoCot = [0.62, 1, 0.45];
    thuTuBuc.forEach(function (hang, viTri) {
      const muc = ds[hang];
      const p = vao(lt, 0.2 + hang * 0.18, 0.55);
      const x = safe.x + viTri * rongCot + 14;
      const w = rongCot - 28;
      const hCot = caoBuc * caoCot[viTri];
      const yCot = yTrenBuc + caoBuc - hCot;
      apDungVao(p, x + w / 2, yTrenBuc + caoBuc / 2, viTri - 1, 80);
      if (hang === 0) { // tia sáng + quầng sau bục quán quân
        quangSang(x + w / 2, yCot + hCot * 0.4, w * 1.5, NHAN, alpha * 0.55);
        c.save(); c.globalAlpha = alpha * 0.13; c.fillStyle = NHAN;
        for (let k = 0; k < 16; k++) {
          const goc = (k / 16) * Math.PI * 2 + lt * 0.18;
          c.beginPath(); c.moveTo(x + w / 2, yCot + 40);
          c.arc(x + w / 2, yCot + 40, w * 1.35, goc, goc + 0.14);
          c.closePath(); c.fill();
        }
        c.restore();
      }
      hopSac(x, yCot, w, hCot, 20,
        hang === 0 ? phaMau(NEN, NHAN, 0.4) : phaMau(NEN, CHINH, 0.14),
        hang === 0 ? phaMau(NEN, NHAN, 0.14) : HANG_NEN, alpha, true);
      vienHop(x, yCot, w, hCot, 20, HUY_CHUONG[hang], 4, alpha);
      vetSang(x, yCot, w, hCot, 20, (lt * 0.3 + hang * 0.22) % 1, alpha * 0.8);
      // Số hạng ma khổng lồ trên thân cột bục.
      st.drawText(String(hang + 1), x + w / 2, yCot + hCot * 0.52, {
        size: Math.min(190, hCot * 0.62), weight: 800, family: FONT,
        color: HUY_CHUONG[hang], align: "center", baseline: "middle",
        alpha: alpha * 0.2,
      });
      veHuyChuong(x + w / 2, yCot - 52, 42, hang, alpha, lt);
      if (hang === 0) veVuongMien(x + w / 2 + 74, yCot - 80, 27, alpha, lt);
      st.drawText(String(hang + 1), x + w / 2, yCot - 50, {
        size: 46, weight: 800, family: FONT, color: "#241A05",
        align: "center", baseline: "middle", alpha: alpha,
      });
      veChuDong(muc.ten || "", x + w / 2, yCot + 26, {
        co: chonCo(muc.ten || "", 38, 26, 800, w - 32, 2), dam: 800, mau: CHINH,
        can: "center", rong: w - 32, maxDong: 2, alpha: alpha, caoDong: 44,
      });
      const chuGT = dinhDangSo(muc.giaTri * clamp(p, 0, 1)) + (donVi ? " " + donVi : "");
      st.drawText(chuGT, x + w / 2, yTrenBuc + caoBuc - 40, {
        size: chonCo(chuGT, 42, 26, 800, w - 32, 1), weight: 800, family: FONT,
        color: hang === 0 ? NHAN : CHINH,
        align: "center", baseline: "bottom", alpha: alpha, maxWidth: w - 32,
      });
      c.restore();
    });
    const conLai = ds.slice(3);
    const yHang = yTrenBuc + caoBuc + 36;
    if (conLai.length) {
      const caoHang = Math.min(130, (yDuoi - yHang - (conLai.length - 1) * 18) / conLai.length);
      conLai.forEach(function (muc, i) {
        veHang(safe.x, yHang + i * (caoHang + 18), safe.w, caoHang, i + 3, muc,
          lonNhat, donVi, vao(lt, 0.5 + i * 0.12, 0.5), alpha, quanQuan, themCho(i + 3));
      });
    }
    phaoGiay(safe.x + safe.w / 2, yTrenBuc + 60, clamp((lt - 0.8) / 1.6, 0, 1), alpha,
      [NHAN, "#FFC531", "#2FBF71", "#4EA8FF", "#EF476F"]);
    veNguon(canh, alpha, MO, "center");
    return;
  }
  if (BO_CUC === 3) {
    const soCot = 2, khe = 24;
    const soHang = Math.ceil(ds.length / soCot);
    const rongThe = (safe.w - khe) / 2;
    const caoThe = Math.min(240, (yDuoi - yTren - khe * (soHang - 1)) / soHang);
    ds.forEach(function (muc, i) {
      const x = safe.x + (i % soCot) * (rongThe + khe);
      const y = yTren + Math.floor(i / soCot) * (caoThe + khe);
      veHang(x, y, rongThe, caoThe, i, muc, lonNhat, donVi,
        vao(lt, 0.2 + i * 0.13, 0.5), alpha, quanQuan, themCho(i));
    });
    if (quanQuan) phaoGiay(safe.x + safe.w / 4, yTren + 40,
      clamp((lt - 0.8) / 1.6, 0, 1), alpha, [NHAN, "#FFC531", "#2FBF71", "#4EA8FF", "#EF476F"]);
    veNguon(canh, alpha, MO, "center");
    return;
  }
  // boCuc 1: danh sách hàng; quán quân hàng đầu cao hơn + tia sáng.
  let y = yTren;
  const tongKhe = (ds.length - 1) * 20;
  const caoCoBan = (yDuoi - yTren - tongKhe) / (ds.length + (quanQuan ? 0.7 : 0));
  ds.forEach(function (muc, i) {
    const cao = caoCoBan * (quanQuan && i === 0 ? 1.7 : 1);
    if (quanQuan && i === 0) {
      const tamX = safe.x + safe.w / 2, tamY = y + cao / 2;
      c.save(); c.globalAlpha = alpha * 0.16; c.fillStyle = NHAN;
      for (let k = 0; k < 12; k++) {
        const goc = (k / 12) * Math.PI * 2 + lt * 0.25;
        c.beginPath();
        c.moveTo(tamX, tamY);
        c.arc(tamX, tamY, safe.w * 0.75, goc, goc + 0.16);
        c.closePath(); c.fill();
      }
      c.restore();
    }
    veHang(safe.x, y, safe.w, cao, i, muc, lonNhat, donVi,
      vao(lt, 0.2 + i * 0.14, 0.55), alpha, quanQuan, themCho(i));
    if (quanQuan && i === 0 && cao >= 250) {
      st.drawText("QUÁN QUÂN", safe.x + 150, y + 18, {
        size: 27, weight: 800, family: FONT, color: NHAN,
        align: "left", baseline: "top", alpha: alpha * clamp(vao(lt, 0.3, 0.5), 0, 1),
        letterSpacing: 3,
      });
    }
    y += cao + 20;
  });
  if (quanQuan) phaoGiay(safe.x + safe.w / 2, yTren + 60,
    clamp((lt - 0.8) / 1.6, 0, 1), alpha, [NHAN, "#FFC531", "#2FBF71", "#4EA8FF", "#EF476F"]);
  veNguon(canh, alpha, MO, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "bang-xep-hang",
    tenMacDinh: "Bảng xếp hạng",
    nen: "#141A2E",
    maVe: MA_VE,
  });
}
