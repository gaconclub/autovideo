// Mẫu cảnh "hoa-don": hóa đơn giấy in dần từng dòng, tổng chạy theo.
// CỘT: "Tên món = giá" (giá trị số), ĐƠN VỊ: đơn vị tiền, CHỮ = tiêu đề hóa đơn.
// HÌNH: in-hoa-don (dòng hiện lần lượt, tổng cộng dồn) | tong-ket (tổng lớn + dấu đóng).
// Preset: bangMau [nền, chính, nhấn] — nền là mặt bàn, chính là giấy hóa đơn
// (chữ trên giấy lấy màu nền), nhấn là tổng tiền / dấu.
// boCuc 1 = hóa đơn giữa · 2 = hóa đơn lệch trái, bảng tổng bên phải (dọc: dưới)
// · 3 = hóa đơn rộng hết vùng an toàn, dòng lớn.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#264653";
const GIAY = MAU_CHINH || "#FFF9EC";
const NHAN = MAU_NHAN || "#E76F51";
const MUC = phaMau(NEN, "#000000", 0.25);
const MO = phaMau(MUC, GIAY, 0.45);

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#000000", 0.35), mauMo(GIAY, 0.06));
  const safe = st.safe;
  let yTren = safe.y;
  if (TEN_PHONG_CACH)
    yTren = veNhanPhongCach(safe.x + safe.w / 2, safe.y, alpha, NHAN, "center") + 14;
  const muc = (canh.cot || []).slice(0, 9);
  const donVi = canh.donVi || "";
  const tongKet = canh.hinh === "tong-ket";
  const rongGiay = BO_CUC === 3 ? safe.w
    : BO_CUC === 2 && !st.isPortrait ? safe.w * 0.58
    : Math.min(safe.w * 0.92, st.isPortrait ? 860 : 780);
  const xGiay = BO_CUC === 2 && !st.isPortrait ? safe.x : safe.x + (safe.w - rongGiay) / 2;
  const coDong = BO_CUC === 3 ? 40 : 36;
  const caoDong = coDong * 1.65;
  const caoDau = 150, caoTong = 170;
  const caoGiay = Math.min(safe.y + safe.h - yTren,
    caoDau + Math.max(1, muc.length) * caoDong + caoTong + 70);
  const yGiay = yTren + Math.max(0, (safe.y + safe.h - yTren - caoGiay) / 2)
    - (BO_CUC === 2 && st.isPortrait ? 90 : 0);
  const pGiay = vao(lt, 0, 0.6);
  apDungVao(pGiay, xGiay + rongGiay / 2, yGiay + caoGiay / 2, 0, 80);
  // Bóng + giấy + mép răng cưa trên/dưới.
  hop(xGiay + 14, yGiay + 18, rongGiay, caoGiay, 10, mauMo("#000000", 0.3), alpha);
  hop(xGiay, yGiay, rongGiay, caoGiay, 10, GIAY, alpha);
  c.save(); c.globalAlpha = alpha; c.fillStyle = GIAY;
  const rang = 26;
  [yGiay, yGiay + caoGiay].forEach(function (yy, trenDuoi) {
    c.beginPath();
    for (let x = xGiay; x < xGiay + rongGiay; x += rang) {
      c.moveTo(x, yy);
      c.lineTo(x + rang / 2, yy + (trenDuoi ? 14 : -14));
      c.lineTo(x + rang, yy);
    }
    c.fill();
  });
  c.restore();
  const pad = 48;
  const xChu = xGiay + pad, rongChu = rongGiay - pad * 2;
  st.drawText(canh.chu || "HÓA ĐƠN", xGiay + rongGiay / 2, yGiay + 42, {
    size: chonCo(canh.chu || "HÓA ĐƠN", 46, 30, 800, rongChu, 1),
    weight: 800, family: FONT, color: MUC,
    align: "center", baseline: "top", alpha: alpha, maxWidth: rongChu,
  });
  if (donVi) {
    st.drawText("Đơn vị: " + donVi, xGiay + rongGiay / 2, yGiay + 102, {
      size: 28, weight: 600, family: FONT, color: MO,
      align: "center", baseline: "top", alpha: alpha, maxWidth: rongChu,
    });
  }
  duongKe(xChu, yGiay + caoDau - 14, xChu + rongChu, yGiay + caoDau - 14, MO, 3, alpha, [10, 8]);
  // Từng dòng món + tổng chạy.
  let tongChay = 0;
  muc.forEach(function (m, i) {
    const p = tongKet ? 1 : vao(lt, 0.35 + i * 0.4, 0.45);
    tongChay += (isFinite(m.giaTri) ? m.giaTri : 0) * clamp(p, 0, 1);
    const y = yGiay + caoDau + i * caoDong;
    const a = alpha * clamp(p, 0, 1);
    st.drawText(m.ten || "", xChu, y + (1 - clamp(p, 0, 1)) * 12, {
      size: coDong, weight: 600, family: FONT, color: MUC,
      align: "left", baseline: "top", alpha: a, maxWidth: rongChu * 0.62,
    });
    st.drawText(dinhDangSo(m.giaTri), xChu + rongChu, y + (1 - clamp(p, 0, 1)) * 12, {
      size: coDong, weight: 800, family: FONT, color: MUC,
      align: "right", baseline: "top", alpha: a, maxWidth: rongChu * 0.34,
    });
    // Chấm dẫn giữa tên và giá.
    const rongTen = Math.min(doRong(m.ten || "", coDong, 600), rongChu * 0.62);
    const rongGia = doRong(dinhDangSo(m.giaTri), coDong, 800);
    if (rongChu - rongTen - rongGia > 60)
      duongKe(xChu + rongTen + 16, y + coDong * 0.85,
        xChu + rongChu - rongGia - 16, y + coDong * 0.85, MO, 3, a * 0.7, [2, 10]);
  });
  const tong = muc.reduce(function (s, m) { return s + (isFinite(m.giaTri) ? m.giaTri : 0); }, 0);
  const yTong = yGiay + caoDau + Math.max(1, muc.length) * caoDong + 22;
  duongKe(xChu, yTong, xChu + rongChu, yTong, MO, 3, alpha, [10, 8]);
  const hienTong = tongKet ? tong : tongChay;
  st.drawText("TỔNG CỘNG", xChu, yTong + 30, {
    size: 36, weight: 800, family: FONT, color: MUC,
    align: "left", baseline: "top", alpha: alpha, maxWidth: rongChu * 0.5,
  });
  const chuTong = dinhDangSo(Math.round(hienTong)) + (donVi ? " " + donVi : "");
  st.drawText(chuTong, xChu + rongChu, yTong + 16, {
    size: chonCo(chuTong, tongKet ? 58 : 50, 30, 800, rongChu * 0.62, 1),
    weight: 800, family: FONT, color: NHAN,
    align: "right", baseline: "top", alpha: alpha, maxWidth: rongChu * 0.62,
  });
  if (tongKet) {
    // Dấu đóng tròn xoay nhẹ góc phải hóa đơn.
    const pDau = easeBack(clamp((lt - 0.4) / 0.45, 0, 1));
    if (pDau > 0) {
      c.save();
      c.globalAlpha = alpha * 0.9;
      c.translate(xGiay + rongGiay - 130, yTong + 78);
      c.rotate(-0.22); c.scale(pDau, pDau);
      c.strokeStyle = NHAN; c.lineWidth = 6;
      c.beginPath(); c.arc(0, 0, 74, 0, Math.PI * 2); c.stroke();
      c.lineWidth = 3;
      c.beginPath(); c.arc(0, 0, 60, 0, Math.PI * 2); c.stroke();
      c.restore();
      st.drawText("ĐÃ TÍNH", xGiay + rongGiay - 130, yTong + 78, {
        size: 30, weight: 800, family: FONT, color: NHAN,
        align: "center", baseline: "middle", alpha: alpha * clamp(pDau, 0, 1),
      });
    }
  }
  c.restore();
  // boCuc 2: bảng tổng riêng ngoài hóa đơn.
  if (BO_CUC === 2) {
    const pBang = vao(lt, 0.5, 0.55);
    let bx, by, bw, bh;
    if (st.isPortrait) {
      bw = safe.w; bh = 170; bx = safe.x; by = safe.y + safe.h - bh;
    } else {
      bw = safe.w - rongGiay - 36; bh = 300;
      bx = safe.x + rongGiay + 36; by = yGiay + (caoGiay - bh) / 2;
    }
    apDungVao(pBang, bx + bw / 2, by + bh / 2, 1, 90);
    hop(bx, by, bw, bh, 26, phaMau(NEN, GIAY, 0.12), alpha);
    vienHop(bx, by, bw, bh, 26, NHAN, 4, alpha);
    st.drawText("TỔNG CỘNG", bx + bw / 2, by + 34, {
      size: 32, weight: 800, family: FONT, color: phaMau(GIAY, NEN, 0.3),
      align: "center", baseline: "top", alpha: alpha, maxWidth: bw - 40,
    });
    const chuBang = dinhDangSo(Math.round(hienTong)) + (donVi ? " " + donVi : "");
    st.drawText(chuBang, bx + bw / 2, by + bh / 2 + 16, {
      size: chonCo(chuBang, 64, 32, 800, bw - 48, 1), weight: 800, family: FONT,
      color: NHAN, align: "center", baseline: "middle", alpha: alpha, maxWidth: bw - 48,
    });
    c.restore();
  }
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "hoa-don",
    tenMacDinh: "Hóa đơn",
    nen: "#264653",
    maVe: MA_VE,
  });
}
