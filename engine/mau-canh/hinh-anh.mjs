// Mẫu cảnh "hinh-anh": chuẩn hình-trước — ảnh minh họa AI phủ kín khung
// (Ken Burns zoom/pan), chữ/số/thẻ/cột chỉ là lớp hỗ trợ ở đáy khung.
// Dùng: mỗi cảnh ghi ẢNH: <url hoặc đường dẫn ảnh trong kho> (+ ẢNH-MÔ-TẢ:
// mô tả để AI sinh ảnh, CHUYỂN ĐỘNG: zoom-in|zoom-out|pan-trai|pan-phai|tinh).
// HÌNH: toan-canh | so-lon | the | trich | cot | ket (không ghi: tự chọn
// theo SỐ/CỘT/THẺ của cảnh). Cảnh không có ảnh: nền chuyển sắc + chữ lớn
// (vẫn dùng được, nhưng chuẩn mới yêu cầu mỗi cảnh có hình minh họa).
// Ảnh AI không chứa chữ để tránh sai dấu; engine phủ chữ tiếng Việt lên trên.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
function veCanh(canh, idx, lt, alpha) {
  if (canh.anhData) { veCanhAnh(canh, idx, lt, alpha); return; }
  if (canh.hinh === "lang-kinh") {
    nenMau("#153E32", "#0B1220", "rgba(120,235,249,0.10)");
    veQuetSang(lt, alpha);
    veHatSang(idx, lt, alpha, "#78EBF9");
    veLangKinh(st.W * 0.42, st.H * 0.34, st.isPortrait ? 200 : 160, lt, alpha);
    const safe2 = st.safe;
    const chu2 = String(canh.chu || "").trim();
    if (chu2) {
      const co2 = chonCo(chu2, st.isPortrait ? 72 : 60, 38, 800, safe2.w, 3);
      const dong2 = ngatDong(chu2, co2, 800, safe2.w, 3);
      const y2 = safe2.y + safe2.h - 64 - dong2.length * co2 * 1.16;
      hop(safe2.x, y2 - 34, 72, 9, 4, "#FF5770", alpha);
      veChuDong(chu2, safe2.x, y2, { co: co2, dam: 800, mau: "#FFFFFF",
        rong: safe2.w, maxDong: 3, alpha: alpha, caoDong: co2 * 1.16 });
    }
    veNguon(canh, alpha, "#FFFFFF", "left");
    return;
  }
  nenMau(MAU_NEN || "#12233F", "#0B1220", "rgba(255,255,255,0.06)");
  const safe = st.safe;
  const nhan = MAU_NHAN || "#FFB340";
  const p = vao(lt, 0.1, 0.6);
  const chu = String(canh.chu || DATA.ten || "").trim();
  const co = chonCo(chu, st.isPortrait ? 84 : 68, 40, 800, safe.w, 4);
  const dong = ngatDong(chu, co, 800, safe.w, 4);
  const cao = dong.length * co * 1.18;
  const y = st.H / 2 - cao / 2 + 30 * (1 - clamp(p, 0, 1));
  hop(safe.x, y - 44, 84 * clamp(p, 0, 1), 10, 5, nhan, alpha * clamp(p, 0, 1));
  veChuDong(chu, safe.x, y, { co: co, dam: 800, mau: "#FFFFFF",
    rong: safe.w, maxDong: 4, alpha: alpha * clamp(p, 0, 1), caoDong: co * 1.18 });
  if (canh.so) {
    const chuSo = dinhDangSo(canh.so.giaTri * clamp(vao(lt, 0.35, 0.8), 0, 1)) +
      (canh.so.donVi ? " " + canh.so.donVi : "");
    st.drawText(chuSo, safe.x, y + cao + 36, {
      size: chonCo(chuSo, 110, 56, 800, safe.w, 1), weight: 800, family: FONT,
      color: nhan, align: "left", baseline: "top", alpha: alpha, maxWidth: safe.w,
    });
  }
  veNguon(canh, alpha, "#FFFFFF", "left");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "hinh-anh",
    tenMacDinh: "Hình ảnh minh họa",
    nen: "#12233F",
    maVe: MA_VE,
  });
}
