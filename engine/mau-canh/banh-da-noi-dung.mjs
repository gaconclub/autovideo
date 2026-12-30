// Mẫu cảnh "banh-da-noi-dung": một ý tưởng ở tâm tỏa ra 4-5 định dạng,
// thẻ quay chậm quanh tâm, mũi tên quay về nuôi ý tưởng mới.
// THẺ: "Kênh | định dạng | kết quả" tối đa 5 mục. CHỮ = tiêu đề;
// ý tưởng tâm lấy từ nhãn của SỐ (vd SỐ: 1 | Một ý tưởng gốc), thiếu SỐ thì lấy CHỮ.
// HÌNH: toa (thẻ tỏa ra) | ket-qua (thẻ kết quả dưới nổi bật).
// Preset: bangMau [nền kem, chính, nhấn (tâm)]; thẻ xanh/tím/hồng xoay vòng.
// boCuc 1 = bánh đà giữa + kết quả dưới · 2 = bánh đà nhỏ trên, danh sách lớn dưới
// · 3 = bánh đà lớn, kết quả dạng dải chip đáy.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#FFF6E9";
const CHINH = MAU_CHINH || "#2B2118";
const NHAN = MAU_NHAN || "#F97316";
const MO = phaMau(CHINH, NEN, 0.42);
const BANG_THE = ["#2A9D8F", "#7B2CBF", "#EF476F", "#4361EE", "#118AB2"];

function veBieuTuong(i, tamX, tamY, mau, alpha) {
  c.save(); c.globalAlpha = alpha; c.strokeStyle = mau; c.fillStyle = mau;
  c.lineWidth = 6; c.lineCap = "round"; c.lineJoin = "round";
  const k = i % 5;
  if (k === 0) { // nút phát
    c.beginPath();
    c.moveTo(tamX - 14, tamY - 20); c.lineTo(tamX + 22, tamY); c.lineTo(tamX - 14, tamY + 20);
    c.closePath(); c.fill();
  } else if (k === 1) { // tài liệu
    c.strokeRect(tamX - 17, tamY - 22, 34, 44);
    [-10, 0, 10].forEach(function (dy) {
      c.beginPath(); c.moveTo(tamX - 9, tamY + dy); c.lineTo(tamX + 9, tamY + dy); c.stroke();
    });
  } else if (k === 2) { // micro / sóng âm
    [-18, -6, 6, 18].forEach(function (dx, j) {
      const cao = [22, 40, 40, 22][j];
      c.beginPath(); c.moveTo(tamX + dx, tamY - cao / 2); c.lineTo(tamX + dx, tamY + cao / 2); c.stroke();
    });
  } else if (k === 3) { // hình ảnh núi
    c.strokeRect(tamX - 24, tamY - 19, 48, 38);
    c.beginPath();
    c.moveTo(tamX - 24, tamY + 19); c.lineTo(tamX - 6, tamY - 4);
    c.lineTo(tamX + 6, tamY + 8); c.lineTo(tamX + 14, tamY - 2); c.lineTo(tamX + 24, tamY + 19);
    c.stroke();
  } else { // biểu đồ cột
    [-20, 0, 20].forEach(function (dx, j) {
      const cao = [20, 34, 46][j];
      c.fillRect(tamX + dx - 7, tamY + 22 - cao, 14, cao);
    });
  }
  c.restore();
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, NHAN, 0.07), mauMo(CHINH, 0.05));
  const safe = st.safe;
  const yTieuDe = veTieuDe(canh.chu || "Bánh đà nội dung", lt, alpha,
    { mau: CHINH, mauGach: NHAN, mauNhan: NHAN, can: "center" });
  const yTuong = (canh.so && canh.so.nhan) || canh.chu || "Ý tưởng";
  const the = (canh.the || []).slice(0, 5).map(function (t) { return tachNhieu(t); });
  const ketQua = canh.hinh === "ket-qua";
  const yDay = safe.y + safe.h - ((canh.nguon || DATA.nguon) ? 52 : 0);
  const caoKetQua = BO_CUC === 3 ? 150 : BO_CUC === 2 ? (yDay - yTieuDe) * 0.42 : 330;
  const yKetQua = yDay - caoKetQua;
  const tamX = safe.x + safe.w / 2;
  const tamY = yTieuDe + (yKetQua - yTieuDe) / 2 + 20;
  const banKinh = Math.max(150, Math.min(safe.w / 2 - 130, (yKetQua - yTieuDe) / 2 - 110));
  const gocXoay = lt * 0.07; // quay chậm, hàm thuần của t
  // Vòng quỹ đạo + mũi tên quay về.
  c.save(); c.globalAlpha = alpha * 0.5;
  c.strokeStyle = mauMo(CHINH, 0.3); c.lineWidth = 4; c.setLineDash([4, 14]);
  c.beginPath(); c.arc(tamX, tamY, banKinh, 0, Math.PI * 2); c.stroke();
  c.setLineDash([]); c.restore();
  // Thẻ quanh tâm.
  the.forEach(function (t, i) {
    const goc = -Math.PI / 2 + (i / Math.max(1, the.length)) * Math.PI * 2 + gocXoay;
    const cx = tamX + Math.cos(goc) * banKinh;
    const cy = tamY + Math.sin(goc) * banKinh;
    const p = vao(lt, 0.25 + i * 0.18, 0.55);
    // Mũi tên từ tâm ra thẻ.
    const x1 = tamX + Math.cos(goc) * 108, y1 = tamY + Math.sin(goc) * 108;
    const x2 = cx - Math.cos(goc) * 86, y2 = cy - Math.sin(goc) * 86;
    duongKe(x1, y1, x2, y2, BANG_THE[i % BANG_THE.length], 6, alpha * clamp(p, 0, 1));
    const gocMui = Math.atan2(y2 - y1, x2 - x1);
    duongKe(x2, y2, x2 - Math.cos(gocMui - 0.45) * 26, y2 - Math.sin(gocMui - 0.45) * 26,
      BANG_THE[i % BANG_THE.length], 6, alpha * clamp(p, 0, 1));
    duongKe(x2, y2, x2 - Math.cos(gocMui + 0.45) * 26, y2 - Math.sin(gocMui + 0.45) * 26,
      BANG_THE[i % BANG_THE.length], 6, alpha * clamp(p, 0, 1));
    const rongThe = st.isPortrait ? 252 : 280, caoThe = 158;
    apDungVao(p, cx, cy, Math.cos(goc) < 0 ? -1 : 1, 70);
    hop(cx - rongThe / 2 + 6, cy - caoThe / 2 + 8, rongThe, caoThe, 24, mauMo(CHINH, 0.18), alpha);
    hop(cx - rongThe / 2, cy - caoThe / 2, rongThe, caoThe, 24,
      phaMau(NEN, "#FFFFFF", 0.88), alpha);
    vienHop(cx - rongThe / 2, cy - caoThe / 2, rongThe, caoThe, 24,
      BANG_THE[i % BANG_THE.length], 5, alpha);
    veBieuTuong(i, cx, cy - 38, BANG_THE[i % BANG_THE.length], alpha);
    st.drawText(t[0] || "", cx, cy + 8, {
      size: chonCo(t[0] || "", 34, 24, 800, rongThe - 36, 1), weight: 800, family: FONT,
      color: "#26221C", align: "center", baseline: "top", alpha: alpha, maxWidth: rongThe - 36,
    });
    st.drawText(t[1] || "", cx, cy + 50, {
      size: 28, weight: 600, family: FONT, color: "#6B6257",
      align: "center", baseline: "top", alpha: alpha, maxWidth: rongThe - 36,
    });
    c.restore();
  });
  // Tâm ý tưởng.
  const pTam = vao(lt, 0, 0.55);
  const nhip = 1 + 0.03 * Math.sin(lt * Math.PI * 1.4);
  apDungVao(pTam, tamX, tamY, 0, 60);
  hinhTron(tamX, tamY, 104 * nhip, NHAN, alpha);
  hinhTron(tamX, tamY, 104 * nhip, mauMo("#FFFFFF", 0.0), alpha);
  vienHop(tamX - 104 * nhip, tamY - 104 * nhip, 208 * nhip, 208 * nhip, 104 * nhip,
    phaMau(NHAN, CHINH, 0.25), 5, alpha);
  veChuDong(yTuong, tamX, tamY - 44, {
    co: chonCo(yTuong, 36, 24, 800, 168, 3), dam: 800, mau: "#FFFFFF",
    can: "center", rong: 168, maxDong: 3, alpha: alpha, caoDong: 42,
  });
  c.restore();
  // Thẻ kết quả dưới, hiện lần lượt theo lời dẫn.
  if (BO_CUC === 3) {
    const chu = the.map(function (t) { return t[2]; }).filter(Boolean).join("  ·  ");
    if (chu) {
      const p = vao(lt, 0.6, 0.55);
      apDungVao(p, safe.x + safe.w / 2, yKetQua + 70, 0, 60);
      hop(safe.x, yKetQua + 16, safe.w, 118, 28, CHINH, alpha);
      veChuDong(chu, safe.x + safe.w / 2, yKetQua + 38, {
        co: 33, dam: 800, mau: NEN, can: "center", rong: safe.w - 72,
        maxDong: 2, alpha: alpha, caoDong: 42,
      });
      c.restore();
    }
  } else {
    const soCot = st.isPortrait ? 1 : 2;
    const soHang = Math.ceil(the.length / soCot);
    const khe = 18;
    const rongThe = (safe.w - khe * (soCot - 1)) / soCot;
    const caoThe = Math.min(120, (caoKetQua - khe * (soHang - 1)) / Math.max(1, soHang));
    the.forEach(function (t, i) {
      if (!t[2]) return;
      const x = safe.x + (i % soCot) * (rongThe + khe);
      const y = yKetQua + Math.floor(i / soCot) * (caoThe + khe);
      const p = vao(lt, (ketQua ? 0.2 : 0.7) + i * 0.2, 0.5);
      apDungVao(p, x + rongThe / 2, y + caoThe / 2, -1, 80);
      hop(x, y, rongThe, caoThe, 20, phaMau(NEN, BANG_THE[i % BANG_THE.length], ketQua ? 0.22 : 0.12), alpha);
      hinhTron(x + 42, y + caoThe / 2, 17, BANG_THE[i % BANG_THE.length], alpha);
      st.drawText(t[2], x + 78, y + caoThe / 2, {
        size: chonCo(t[2], 36, 26, 800, rongThe - 110, 1), weight: 800, family: FONT,
        color: CHINH, align: "left", baseline: "middle", alpha: alpha,
        maxWidth: rongThe - 110,
      });
      c.restore();
    });
  }
  veNguon(canh, alpha, MO, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "banh-da-noi-dung",
    tenMacDinh: "Bánh đà nội dung",
    nen: "#FFF6E9",
    maVe: MA_VE,
  });
}
