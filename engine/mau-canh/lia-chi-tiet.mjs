// Mẫu cảnh "lia-chi-tiet": lia máy chậm dọc chi tiết kiến trúc/thủ công
// (kỹ thuật học từ reel mẫu tham khảo: máy đi lên chậm, cận hoa văn, trần chạm,
// lời dẫn nhấn độ tinh xảo; hoa văn vẽ gốc bằng code).
// CHỮ = nhận định chính; THẺ = chú thích chi tiết "Chi tiết | ghi chú".
// HÌNH: lia-len | can-canh | tran | ket-luan
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#BFD9E2";
const CHINH = MAU_CHINH || "#2A2118";
const NHAN = MAU_NHAN || "#B45309";
const DA = "#C9AE8C", DA_DAM = "#8A6B48";

function veHoaVan(x, y, r, lt, alpha) {
  c.save(); c.globalAlpha = alpha; c.strokeStyle = DA_DAM; c.lineWidth = 5;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  for (let k = 0; k < 8; k++) {
    const goc = k / 8 * Math.PI * 2 + lt * 0.05;
    c.beginPath();
    c.ellipse(x + Math.cos(goc) * r * 0.58, y + Math.sin(goc) * r * 0.58,
      r * 0.34, r * 0.17, goc, 0, Math.PI * 2);
    c.stroke();
  }
  c.beginPath(); c.arc(x, y, r * 0.2, 0, Math.PI * 2); c.stroke();
  c.restore();
  hinhTron(x, y, r * 0.1, NHAN, alpha);
}
function veCot(x, w, yTren, yDuoi, dich, lt, alpha) {
  hop(x, yTren, w, yDuoi - yTren, 10, DA, alpha);
  vienHop(x, yTren, w, yDuoi - yTren, 10, mauMo(DA_DAM, 0.6), 4, alpha);
  // Dải hoa văn cuộn theo chiều lia máy.
  const buoc = 190;
  const batDau = yTren - ((dich % buoc) + buoc) % buoc;
  for (let y = batDau; y < yDuoi + buoc; y += buoc) {
    veHoaVan(x + w / 2, y + buoc / 2, Math.min(64, w * 0.3), lt, alpha);
    duongKe(x + 18, y, x + w - 18, y, mauMo(DA_DAM, 0.5), 4, alpha);
    // Lưới ô trám hai bên.
    for (let j = 0; j < 3; j++) {
      const oy = y + 34 + j * 52;
      [x + 44, x + w - 44].forEach(function (ox) {
        c.save(); c.globalAlpha = alpha * 0.75; c.strokeStyle = DA_DAM; c.lineWidth = 4;
        c.beginPath(); c.moveTo(ox, oy - 22); c.lineTo(ox + 22, oy);
        c.lineTo(ox, oy + 22); c.lineTo(ox - 22, oy); c.closePath(); c.stroke(); c.restore();
      });
    }
  }
  // Bóng đổ cạnh cột.
  hop(x + w - 34, yTren, 34, yDuoi - yTren, 8, mauMo("#000000", 0.16), alpha);
}
function veCanh(canh, idx, lt, alpha) {
  const beat = canh.hinh || "lia-len";
  const safe = st.safe;
  nenMau(NEN, phaMau(NEN, "#EAF3F6", 0.8));
  hinhTron(st.W * 0.86, st.H * 0.1, 48, "#FFE9A8", alpha);
  const matNuoc = st.H * (st.isPortrait ? 0.84 : 0.88);
  const dich = beat === "lia-len"
    ? ease(clamp(lt / Math.max(1, canh.thoiLuong), 0, 1)) * 560
    : beat === "can-canh" ? 560 + lt * 26 : 900;
  const rongCot = beat === "can-canh" ? safe.w * 0.78 : safe.w * 0.52;
  const xCot = st.W / 2 - rongCot / 2;
  if (beat === "tran") {
    // Trần chạm: dải ngang hoa văn lớn phía trên + cột dưới.
    hop(safe.x - 20, safe.y + 120, safe.w + 40, 330, 14, DA, alpha);
    vienHop(safe.x - 20, safe.y + 120, safe.w + 40, 330, 14, mauMo(DA_DAM, 0.6), 4, alpha);
    for (let i = 0; i < 3; i++)
      veHoaVan(safe.x + safe.w * (0.2 + i * 0.3), safe.y + 285, 104, lt, alpha);
    veCot(xCot, rongCot, safe.y + 450, matNuoc, dich, lt, alpha);
  } else {
    veCot(xCot, rongCot, safe.y + 150, matNuoc, dich, lt, alpha);
    // Đầu cột + mái che.
    hop(xCot - 44, safe.y + 96, rongCot + 88, 62, 10, DA_DAM, alpha);
    c.save(); c.globalAlpha = alpha; c.fillStyle = phaMau(DA_DAM, "#000000", 0.2);
    c.beginPath(); c.moveTo(xCot - 92, safe.y + 100);
    c.lineTo(st.W / 2, safe.y + 6); c.lineTo(xCot + rongCot + 92, safe.y + 100);
    c.closePath(); c.fill(); c.restore();
  }
  // Bệ đá + mặt nước gợn.
  hop(xCot - 70, matNuoc - 40, rongCot + 140, 44, 8, DA_DAM, alpha);
  hop(0, matNuoc, st.W, st.H - matNuoc, 0, "#5E93A8", alpha);
  for (let i = 0; i < 6; i++) {
    const wy = matNuoc + 30 + i * 34;
    c.save(); c.globalAlpha = alpha * 0.5; c.strokeStyle = "#DFF2F7"; c.lineWidth = 4;
    c.beginPath();
    for (let x = 0; x <= st.W; x += 26)
      c.lineTo(x, wy + Math.sin(x / 64 + lt * 1.8 + i) * 5);
    c.stroke(); c.restore();
  }
  let y = veTieuDe(beat === "ket-luan" ? "" : (canh.chu || ""), lt, alpha,
    { mau: CHINH, mauGach: NHAN, can: "center" });
  // Chú thích chi tiết với đường chỉ.
  const the = (canh.the || []).slice(0, 3);
  the.forEach(function (t, i) {
    const p = tachHai(t);
    const yy = Math.max(y + 30, st.H * 0.34) + i * 150;
    const benTrai = i % 2 === 0;
    const tien = vao(lt, 0.35 + i * 0.35, 0.5);
    const rongThe = Math.min(360, safe.w * 0.42);
    const xThe = benTrai ? safe.x : safe.x + safe.w - rongThe;
    apDungVao(tien, xThe + rongThe / 2, yy + 52, benTrai ? -1 : 1, 90);
    hop(xThe, yy, rongThe, 104, 20, mauMo("#FFFFFF", 0.94), alpha);
    vienHop(xThe, yy, rongThe, 104, 20, mauMo(DA_DAM, 0.5), 3, alpha);
    st.drawText(p[0], xThe + 24, yy + 14, {
      size: chonCo(p[0], 34, 26, 800, rongThe - 48, 1), weight: 800, family: FONT,
      color: CHINH, align: "left", baseline: "top", alpha: alpha, maxWidth: rongThe - 48,
    });
    if (p[1]) veChuDong(p[1], xThe + 24, yy + 56, {
      co: 27, dam: 600, mau: phaMau(CHINH, "#FFFFFF", 0.3), rong: rongThe - 48,
      maxDong: 1, alpha: alpha,
    });
    c.restore();
    const xChi = benTrai ? xThe + rongThe : xThe;
    duongKe(xChi, yy + 52, st.W / 2 + (benTrai ? -40 : 40), yy + 52,
      NHAN, 4, alpha * clamp(tien, 0, 1), [10, 8]);
    hinhTron(st.W / 2 + (benTrai ? -40 : 40), yy + 52, 9, NHAN, alpha * clamp(tien, 0, 1));
  });
  if (beat === "ket-luan") {
    const p = vao(lt, 0.3, 0.55);
    const yy = safe.y + safe.h - 250;
    apDungVao(p, safe.x + safe.w / 2, yy + 80, -1, 90);
    hop(safe.x, yy, safe.w, 160, 26, mauMo("#2A2118", 0.92), alpha);
    vienHop(safe.x, yy, safe.w, 160, 26, NHAN, 4, alpha);
    veChuDong(canh.chu || "", safe.x + safe.w / 2, yy + 26, {
      co: chonCo(canh.chu || "", 44, 32, 800, safe.w - 70, 2), dam: 800,
      mau: "#F7EFDC", can: "center", rong: safe.w - 70, maxDong: 2,
      alpha: alpha, caoDong: 54,
    });
    c.restore();
  }
  veNguon(canh, alpha, CHINH, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "lia-chi-tiet",
    tenMacDinh: "Lia chi tiết",
    nen: "#BFD9E2",
    maVe: MA_VE,
  });
}
