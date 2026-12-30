// Mẫu cảnh "trich-dan": trích dẫn tô sáng từng từ như bút dạ quang.
// CHỮ = câu trích dẫn, THẺ mục đầu = tác giả / nguồn.
// HÌNH: to-sang (vệt sáng quét theo từ) | tac-gia (tác giả hiện lớn, trích dẫn dịu lại).
// Preset: bangMau [nền, chính, nhấn] — nhấn là màu vệt tô sáng.
// boCuc 1 = căn trái · 2 = căn giữa · 3 = trích dẫn trong thẻ giấy, dấu ngoặc kép lớn bên trái.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#F7F0E1";
const CHINH = MAU_CHINH || "#2B2118";
const NHAN = MAU_NHAN || "#FFD23F";
const MO = phaMau(CHINH, NEN, 0.42);

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, CHINH, 0.07), mauMo(CHINH, 0.05));
  const safe = st.safe;
  const tacGia = (canh.the || [])[0] || "";
  const laTacGia = canh.hinh === "tac-gia";
  let yTren = safe.y;
  if (TEN_PHONG_CACH)
    yTren = veNhanPhongCach(BO_CUC === 2 ? safe.x + safe.w / 2 : safe.x,
      safe.y, alpha, phaMau(NHAN, CHINH, 0.35), BO_CUC === 2 ? "center" : "left") + 20;
  const chu = String(canh.chu || "").trim();
  const tu = chu.split(/\\s+/).filter(Boolean);
  const leTrai = BO_CUC === 3 ? 120 : 0;
  const rongChu = safe.w - leTrai - (BO_CUC === 3 ? 72 : 0);
  const co = chonCo(chu, st.isPortrait ? 66 : 60, 36, 800, rongChu, st.isPortrait ? 6 : 4);
  const caoDong = co * 1.32;
  // Bố cục từng từ để tô sáng đúng vị trí.
  const dong = [];
  let dongHien = [], rongHien = 0;
  const rongCach = doRong(" ", co, 800);
  tu.forEach(function (w) {
    const rw = doRong(w, co, 800);
    if (dongHien.length && rongHien + rongCach + rw > rongChu) {
      dong.push({ tu: dongHien, rong: rongHien });
      dongHien = []; rongHien = 0;
    }
    if (dongHien.length) rongHien += rongCach;
    dongHien.push({ w: w, rw: rw, x: rongHien });
    rongHien += rw;
  });
  if (dongHien.length) dong.push({ tu: dongHien, rong: rongHien });
  const caoChu = dong.length * caoDong;
  const vungH = safe.y + safe.h - yTren;
  let yChu = yTren + Math.max(0, (vungH - caoChu) * (laTacGia ? 0.3 : 0.42));
  if (BO_CUC === 3) {
    const pThe = vao(lt, 0, 0.55);
    apDungVao(pThe, safe.x + safe.w / 2, yChu + caoChu / 2, -1, 80);
    hop(safe.x, yChu - 56, safe.w, caoChu + 112, 30, phaMau(NEN, "#FFFFFF", 0.55), alpha);
    vienHop(safe.x, yChu - 56, safe.w, caoChu + 112, 30, mauMo(CHINH, 0.18), 3, alpha);
    c.restore();
  }
  // Dấu ngoặc kép trang trí.
  const pNgoac = vao(lt, 0, 0.5);
  st.drawText("\\u201C", BO_CUC === 2 ? safe.x + safe.w / 2 : safe.x + (BO_CUC === 3 ? 36 : 0),
    yChu - co * 1.28, {
      size: co * 2.1, weight: 800, family: FONT, color: phaMau(NHAN, CHINH, 0.25),
      align: BO_CUC === 2 ? "center" : "left", baseline: "top",
      alpha: alpha * clamp(pNgoac, 0, 1), decorative: true,
    });
  // Tiến trình tô sáng: quét hết trong ~70% cảnh (cảnh tac-gia đã tô xong).
  const thoiLuong = Math.max(1, canh.thoiLuong || 5);
  const tien = laTacGia ? tu.length
    : clamp((lt - 0.4) / (thoiLuong * 0.68), 0, 1) * tu.length;
  let thuTu = 0;
  dong.forEach(function (d, li) {
    const xDong = BO_CUC === 2 ? safe.x + (safe.w - d.rong) / 2
      : safe.x + leTrai + (BO_CUC === 3 ? 36 : 0);
    const yDong = yChu + li * caoDong;
    d.tu.forEach(function (t) {
      const phan = clamp(tien - thuTu, 0, 1);
      if (phan > 0) {
        // Vệt dạ quang sau chữ, hơi nghiêng cảm giác bằng bo góc lớn.
        hop(xDong + t.x - 7, yDong + co * 0.08, (t.rw + 14) * phan, co * 1.02,
          10, mauMo(NHAN, 0.75), alpha * (laTacGia ? 0.55 : 1));
      }
      st.drawText(t.w, xDong + t.x, yDong, {
        size: co, weight: 800, family: FONT,
        color: phan > 0.5 || laTacGia ? CHINH : MO,
        align: "left", baseline: "top", alpha: alpha,
      });
      thuTu++;
    });
  });
  // Tác giả / nguồn.
  if (tacGia) {
    const yTacGia = yChu + caoChu + 56;
    if (laTacGia) {
      const p = vao(lt, 0.25, 0.6);
      const coTG = chonCo(tacGia, 54, 32, 800, safe.w - 160, 2);
      const dongTG = ngatDong(tacGia, coTG, 800, safe.w - 160, 2);
      const caoTG = dongTG.length * coTG * 1.2 + 64;
      const rongTG = Math.min(safe.w,
        Math.max.apply(null, dongTG.map(function (d) { return doRong(d, coTG, 800); })) + 120);
      const xTG = BO_CUC === 2 ? safe.x + (safe.w - rongTG) / 2 : safe.x;
      apDungVao(p, xTG + rongTG / 2, yTacGia + caoTG / 2, -1, 90);
      hop(xTG, yTacGia, rongTG, caoTG, 24, CHINH, alpha);
      duongKe(xTG + 36, yTacGia + 34, xTG + 92, yTacGia + 34, NHAN, 7, alpha);
      veChuDong(tacGia, BO_CUC === 2 ? xTG + rongTG / 2 : xTG + 36, yTacGia + 52, {
        co: coTG, dam: 800, mau: NEN, can: BO_CUC === 2 ? "center" : "left",
        rong: rongTG - 72, maxDong: 2, alpha: alpha, caoDong: coTG * 1.2,
      });
      c.restore();
    } else {
      const p = vao(lt, Math.min(thoiLuong * 0.72, thoiLuong - 0.6), 0.55);
      apDungVao(p, safe.x + safe.w / 2, yTacGia + 30, 0, 60);
      duongKe(BO_CUC === 2 ? safe.x + safe.w / 2 - 36 : safe.x,
        yTacGia, BO_CUC === 2 ? safe.x + safe.w / 2 + 36 : safe.x + 72,
        yTacGia, phaMau(NHAN, CHINH, 0.25), 7, alpha);
      veChuDong(tacGia, BO_CUC === 2 ? safe.x + safe.w / 2 : safe.x, yTacGia + 24, {
        co: 40, dam: 800, mau: phaMau(CHINH, NEN, 0.2),
        can: BO_CUC === 2 ? "center" : "left",
        rong: safe.w, maxDong: 2, alpha: alpha, caoDong: 48,
      });
      c.restore();
    }
  }
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "trich-dan",
    tenMacDinh: "Trích dẫn",
    nen: "#F7F0E1",
    maVe: MA_VE,
  });
}
