// Mẫu cảnh "huong-dan-dong-lenh": terminal kính mờ, lệnh gõ từng ký tự,
// kết quả hiện dần, xem trước cập nhật sau mỗi lệnh. Mỗi cảnh một lệnh.
// THẺ[0]: "lệnh | kết quả | xem trước" (kết quả chứa "lỗi"/"error" tô đỏ,
// chứa "xong"/"thành công"/"ok" tô xanh ngọc). CHỮ = tiêu đề,
// THẺ[1] (nếu có) = kết luận đáy. Lệnh dài tự xuống dòng (≤32 ký tự/dòng ở 9:16).
// HÌNH: go-lenh (gõ lệnh) | ket-qua (kết quả + xem trước nổi bật).
// Preset: bangMau [nền chuyển sắc xanh-tím, chính, nhấn]; terminal đen mờ, mono trắng,
// lệnh xanh lá. boCuc 1 = terminal trên xem trước dưới · 2 = xem trước trên (ngang: cạnh nhau)
// · 3 = terminal lớn, xem trước thẻ nhỏ góc dưới phải.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#2B2A6B";
const CHINH = MAU_CHINH || "#F5F3FF";
const NHAN = MAU_NHAN || "#2DD4BF";
const LENH_MAU = "#4ADE80";
const LOI_MAU = "#F87171";
const MO = phaMau(CHINH, NEN, 0.4);
const MONO = "ui-monospace, Menlo, Consolas, monospace";

function veTerminal(x, y, w, h, lenh, ketQua, lt, thoiLuong, alpha, noiBat) {
  hop(x + 10, y + 16, w, h, 28, mauMo("#000000", 0.35), alpha);
  hop(x, y, w, h, 28, mauMo("#0B0E1A", 0.88), alpha);
  vienHop(x, y, w, h, 28, mauMo(CHINH, noiBat ? 0.45 : 0.25), noiBat ? 4 : 3, alpha);
  // Thanh tiêu đề terminal + ba chấm cửa sổ.
  ["#F87171", "#FFC531", "#4ADE80"].forEach(function (mau, i) {
    hinhTron(x + 44 + i * 42, y + 42, 13, mau, alpha);
  });
  st.drawText("terminal", x + w / 2, y + 42, {
    size: 29, weight: 700, family: MONO, color: MO,
    align: "center", baseline: "middle", alpha: alpha,
  });
  duongKe(x + 28, y + 78, x + w - 28, y + 78, mauMo(CHINH, 0.18), 2, alpha);
  // Lệnh gõ từng ký tự trong ~55% cảnh.
  const soKyTu = Math.floor(clamp(lt / (thoiLuong * 0.55), 0, 1) * lenh.length);
  const daGo = lenh.slice(0, soKyTu);
  const coChu = st.isPortrait ? 37 : 35;
  const rongChu = w - 120;
  const dongLenh = ngatDong(daGo || " ", coChu, 700, rongChu, 4);
  let yChu = y + 112;
  st.drawText("$", x + 40, yChu, {
    size: coChu, weight: 800, family: MONO, color: NHAN,
    align: "left", baseline: "top", alpha: alpha,
  });
  dongLenh.forEach(function (d, i) {
    st.drawText(d, x + 92, yChu + i * coChu * 1.35, {
      size: coChu, weight: 700, family: MONO, color: LENH_MAU,
      align: "left", baseline: "top", alpha: alpha, maxWidth: rongChu,
    });
  });
  yChu += Math.max(1, dongLenh.length) * coChu * 1.35 + 22;
  // Con trỏ nhấp nháy xác định theo t.
  if (soKyTu < lenh.length || Math.floor(lt * 2) % 2 === 0) {
    const dongCuoi = dongLenh[dongLenh.length - 1] || "";
    // Đo bằng chính font mono của lệnh (doRong đo font chính, hẹp hơn -> con trỏ đè chữ).
    c.save(); c.font = "700 " + coChu + "px " + MONO;
    const rongDongCuoi = c.measureText(dongCuoi).width; c.restore();
    const xTro = x + 92 + Math.min(rongChu, rongDongCuoi) + 8;
    hop(xTro, yChu - coChu * 1.35 - 22 + 4, 20, coChu, 3, LENH_MAU, alpha * 0.9);
  }
  // Kết quả hiện dần sau khi gõ xong.
  if (ketQua && soKyTu >= lenh.length) {
    const pKq = clamp((lt - thoiLuong * 0.58) / (thoiLuong * 0.3), 0, 1);
    const laLoi = /lỗi|error|fail|không tìm thấy/i.test(ketQua);
    const laXong = /xong|thành công|\\bok\\b|hoàn tất/i.test(ketQua);
    const mauKq = laLoi ? LOI_MAU : laXong ? NHAN : CHINH;
    const dongKq = ngatDong(ketQua, coChu - 3, 600, w - 92, 4);
    const soDongHien = Math.ceil(dongKq.length * pKq);
    dongKq.slice(0, soDongHien).forEach(function (d, i) {
      if (yChu + i * (coChu - 3) * 1.35 > y + h - 52) return;
      st.drawText(d, x + 40, yChu + i * (coChu - 3) * 1.35, {
        size: coChu - 3, weight: 600, family: MONO, color: mauKq,
        align: "left", baseline: "top", alpha: alpha, maxWidth: w - 92,
      });
    });
  }
}

function veXemTruoc(x, y, w, h, chu, lt, thoiLuong, alpha, noiBat) {
  const p = vao(lt, thoiLuong * 0.6, 0.55);
  apDungVao(p, x + w / 2, y + h / 2, 1, 90);
  hop(x, y, w, h, 28, phaMau(NEN, "#FFFFFF", 0.92), alpha);
  vienHop(x, y, w, h, 28, noiBat ? NHAN : mauMo(CHINH, 0.3), noiBat ? 6 : 3, alpha);
  st.drawText("XEM TRƯỚC", x + 40, y + 34, {
    size: 29, weight: 800, family: FONT, color: phaMau(NHAN, "#000000", 0.25),
    align: "left", baseline: "top", alpha: alpha, letterSpacing: 3,
  });
  veChuDong(chu || "—", x + 40, y + 88, {
    co: chonCo(chu || "", 46, 30, 800, w - 80, 3), dam: 800,
    mau: phaMau(NEN, "#000000", 0.45), rong: w - 80, maxDong: 3,
    alpha: alpha, caoDong: 56,
  });
  c.restore();
}

function veCanh(canh, idx, lt, alpha) {
  // Nền chuyển sắc xanh -> tím (preset nền là màu bắt đầu).
  const g = c.createLinearGradient(0, 0, st.W, st.H);
  g.addColorStop(0, NEN);
  g.addColorStop(1, phaMau(NEN, "#7B2CBF", MAU_NEN ? 0.35 : 0.75));
  c.fillStyle = g; c.fillRect(0, 0, st.W, st.H);
  const safe = st.safe;
  const ySau = veTieuDe(canh.chu || "Hướng dẫn dòng lệnh", lt, alpha,
    { mau: CHINH, mauGach: NHAN, mauNhan: NHAN });
  const phan = tachNhieu((canh.the || [])[0] || "");
  const lenh = phan[0] || "", ketQua = phan[1] || "", xemTruoc = phan[2] || "";
  const ketLuan = (canh.the || [])[1] || "";
  const thoiLuong = Math.max(1, canh.thoiLuong || 5);
  const noiBatKq = canh.hinh === "ket-qua";
  const yTren = ySau + 40;
  const yDay = safe.y + safe.h - ((canh.nguon || DATA.nguon) ? 52 : 0)
    - (ketLuan ? 104 : 0);
  const vungH = yDay - yTren;
  if (BO_CUC === 2 && !st.isPortrait) {
    const khe = 32, rongCot = (safe.w - khe) / 2;
    veTerminal(safe.x, yTren, rongCot, vungH, lenh, ketQua, lt, thoiLuong, alpha, !noiBatKq);
    veXemTruoc(safe.x + rongCot + khe, yTren, rongCot, vungH, xemTruoc, lt, thoiLuong, alpha, noiBatKq);
  } else if (BO_CUC === 3) {
    veTerminal(safe.x, yTren, safe.w, vungH, lenh, ketQua, lt, thoiLuong, alpha, !noiBatKq);
    const rongXt = Math.min(480, safe.w * 0.58), caoXt = 250;
    veXemTruoc(safe.x + safe.w - rongXt, yDay - caoXt, rongXt, caoXt,
      xemTruoc, lt, thoiLuong, alpha, noiBatKq);
  } else if (BO_CUC === 2) {
    const caoXt = vungH * 0.34, caoTm = vungH - caoXt - 32;
    veXemTruoc(safe.x, yTren, safe.w, caoXt, xemTruoc, lt, thoiLuong, alpha, noiBatKq);
    veTerminal(safe.x, yTren + caoXt + 32, safe.w, caoTm, lenh, ketQua, lt, thoiLuong, alpha, !noiBatKq);
  } else {
    const caoTm = vungH * 0.58, caoXt = vungH - caoTm - 32;
    veTerminal(safe.x, yTren, safe.w, caoTm, lenh, ketQua, lt, thoiLuong, alpha, !noiBatKq);
    veXemTruoc(safe.x, yTren + caoTm + 32, safe.w, caoXt, xemTruoc, lt, thoiLuong, alpha, noiBatKq);
  }
  if (ketLuan) {
    const p = vao(lt, thoiLuong * 0.7, 0.5);
    apDungVao(p, safe.x + safe.w / 2, yDay + 50, 0, 60);
    veChuDong(ketLuan, safe.x + safe.w / 2, yDay + 22, {
      co: 40, dam: 800, mau: CHINH, can: "center", rong: safe.w,
      maxDong: 2, alpha: alpha, caoDong: 50,
    });
    c.restore();
  }
  veNguon(canh, alpha, MO, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "huong-dan-dong-lenh",
    tenMacDinh: "Hướng dẫn dòng lệnh",
    nen: "#2B2A6B",
    maVe: MA_VE,
  });
}
