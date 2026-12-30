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
  halftone(GIAY, alpha * 0.07, 54, 6);
  lopSau(lt, phaMau(NEN, GIAY, 0.05), phaMau(NEN, GIAY, 0.09),
    phaMau(NEN, GIAY, 0.14), alpha, st.H * 0.92);
  quangSang(st.W / 2, st.H * 0.42, st.W * 0.8, NHAN, alpha * 0.42);
  hatBay(lt, 24, NHAN, alpha * 0.4, 3.5);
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
  // Tờ giấy thứ hai lệch góc phía sau + bóng + giấy + mép răng cưa.
  c.save(); c.translate(xGiay + rongGiay / 2, yGiay + caoGiay / 2); c.rotate(-0.022);
  hop(-rongGiay / 2 - 16, -caoGiay / 2 + 10, rongGiay, caoGiay, 10,
    phaMau(GIAY, NEN, 0.3), alpha); c.restore();
  c.save(); c.translate(xGiay + rongGiay / 2, yGiay + caoGiay / 2); c.rotate(0.016);
  hop(-rongGiay / 2 + 18, -caoGiay / 2 + 16, rongGiay, caoGiay, 10,
    phaMau(GIAY, NHAN, 0.18), alpha); c.restore();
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
    // Biểu tượng khoản mục + tên món.
    let loai = bieuTuongTheoChu(m.ten || "");
    if (loai === "banh-rang") loai = "tia";
    hinhTron(xChu + 20, y + coDong * 0.55, 24, mauMo(NHAN, 0.16), a);
    bieuTuong(loai, xChu + 20, y + coDong * 0.55, 15, NHAN, a, lt);
    st.drawText(m.ten || "", xChu + 56, y + (1 - clamp(p, 0, 1)) * 12, {
      size: coDong, weight: 600, family: FONT, color: MUC,
      align: "left", baseline: "top", alpha: a, maxWidth: rongChu * 0.62 - 56,
    });
    st.drawText(dinhDangSo(m.giaTri), xChu + rongChu, y + (1 - clamp(p, 0, 1)) * 12, {
      size: coDong, weight: 800, family: FONT, color: MUC,
      align: "right", baseline: "top", alpha: a, maxWidth: rongChu * 0.34,
    });
    // Chấm dẫn giữa tên và giá.
    const rongTen = 56 + Math.min(doRong(m.ten || "", coDong, 600), rongChu * 0.62 - 56);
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
  // Mã vạch xác định ở chân hóa đơn.
  {
    let bx = xChu; const by = yGiay + caoGiay - 58;
    for (let i = 0; i < 34 && bx < xChu + 250; i++) {
      const bw = 2 + bam(i * 7 + 3) * 7;
      if (i % 2 === 0) hop(bx, by, bw, 40, 1, mauMo(MUC, 0.75), alpha);
      bx += bw + 3;
    }
  }
  vetSang(xGiay, yGiay, rongGiay, caoGiay, 10, clamp((lt - 0.55) / 1.15, 0, 1), alpha);
  if (tongKet) {
    // Vòng marker đỏ khoanh tổng, vẽ dần như bút dạ thật.
    const pKhoanh = ease(clamp((lt - 0.35) / 0.9, 0, 1));
    if (pKhoanh > 0) {
      c.save(); c.globalAlpha *= alpha * 0.92;
      c.strokeStyle = NHAN; c.lineWidth = 7; c.lineCap = "round";
      c.beginPath();
      c.ellipse(xChu + rongChu * 0.58, yTong + 52, rongChu * 0.25, 46, -0.03,
        -Math.PI / 2, -Math.PI / 2 + pKhoanh * Math.PI * 2.06);
      c.stroke(); c.restore();
      vongXung(xChu + rongChu * 0.58, yTong + 52, lt, NHAN, alpha * 0.5, 150);
    }
    // Dấu đóng tròn xoay nhẹ góc phải hóa đơn.
    const pDau = easeBack(clamp((lt - 0.4) / 0.45, 0, 1));
    if (pDau > 0) {
      c.save();
      c.globalAlpha = alpha * 0.9;
      c.translate(xGiay + rongGiay - 92, yTong + 84);
      c.rotate(-0.22); c.scale(pDau, pDau);
      c.strokeStyle = NHAN; c.lineWidth = 6;
      c.beginPath(); c.arc(0, 0, 56, 0, Math.PI * 2); c.stroke();
      c.lineWidth = 3;
      c.beginPath(); c.arc(0, 0, 44, 0, Math.PI * 2); c.stroke();
      c.restore();
      st.drawText("ĐÃ TÍNH", xGiay + rongGiay - 92, yTong + 84, {
        size: 24, weight: 800, family: FONT, color: NHAN,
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
    hop(bx + 7, by + 12, bw, bh, 26, mauMo("#000000", 0.32), alpha);
    hop(bx, by, bw, bh, 26, phaMau(NEN, GIAY, 0.12), alpha);
    vienHop(bx, by, bw, bh, 26, NHAN, 4, alpha);
    vetSang(bx, by, bw, bh, 26, clamp((lt - 0.7) / 1.1, 0, 1), alpha);
    bieuTuong("dong-xu", bx + 52, by + 52, 26, NHAN, alpha, lt);
    bieuTuong("dong-xu", bx + bw - 52, by + 52, 26, NHAN, alpha, lt);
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
  toiGoc(alpha * 0.5);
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
