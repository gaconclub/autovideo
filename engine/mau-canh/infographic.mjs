// Mẫu cảnh "infographic": khối màu phẳng, đậm — thẻ số liệu bật lần lượt.
// THẺ: "Tiêu đề | mô tả" hoặc chữ thường; CHỮ = tiêu đề; SỐ = số lớn tùy chọn.
// HÌNH: khoi (lưới thẻ màu) | so-lon (số lớn nổi bật, thẻ nhỏ phía dưới).
// Preset: bangMau [nền, chính, nhấn] — nền + chữ tiêu đề + thẻ đầu tiên;
// các thẻ còn lại dùng bảng màu phẳng suy từ nhấn/chính để giữ chất infographic.
// boCuc 1 = lưới 2 cột (ngang 3) · 2 = danh sách 1 cột hàng ngang · 3 = lưới 3 cột thẻ vuông.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#FFC531";
const CHINH = MAU_CHINH || "#1D2433";
const NHAN = MAU_NHAN || "#E4572E";
const BANG_THE = [NHAN, "#2A9D8F", "#4361EE", "#7B2CBF", "#F15BB5", "#118AB2"];
const CHU_TREN_THE = "#FFFFFF";

function mauThe(i) {
  // Thẻ đầu lấy nhấn preset; thẻ sau xoay bảng màu, pha nhẹ về phía nền khi có preset
  // để cả lưới ăn theo bảng màu phong cách.
  const goc = BANG_THE[i % BANG_THE.length];
  return MAU_NEN ? phaMau(goc, NEN, 0.12) : goc;
}

function veThe(x, y, w, h, i, tieuDe, moTa, p, alpha, ngang) {
  apDungVao(p, x + w / 2, y + h / 2, i % 2 ? 1 : -1, 80);
  hop(x + 8, y + 10, w, h, 26, mauMo(CHINH, 0.22), alpha);
  hop(x, y, w, h, 26, mauThe(i), alpha);
  const pad = 30;
  // Số thứ tự trong vòng tròn.
  const r = 30;
  hinhTron(x + pad + r, y + pad + r, r, mauMo("#FFFFFF", 0.25), alpha);
  st.drawText(String(i + 1), x + pad + r, y + pad + r + 2, {
    size: 34, weight: 800, family: FONT, color: CHU_TREN_THE,
    align: "center", baseline: "middle", alpha: alpha,
  });
  const xChu = ngang ? x + pad + r * 2 + 24 : x + pad;
  const rongChu = ngang ? w - (pad + r * 2 + 24) - pad : w - pad * 2;
  let yChu = ngang ? y + pad + 4 : y + pad + r * 2 + 22;
  const coTieuDe = chonCo(tieuDe, ngang ? 42 : 44, 28, 800, rongChu, 2);
  yChu = veChuDong(tieuDe, xChu, yChu, {
    co: coTieuDe, dam: 800, mau: CHU_TREN_THE, rong: rongChu,
    maxDong: 2, alpha: alpha, caoDong: coTieuDe * 1.16,
  });
  if (moTa && yChu < y + h - 44) {
    veChuDong(moTa, xChu, yChu + 10, {
      co: 31, dam: 600, mau: mauMo("#FFFFFF", 0.92), rong: rongChu,
      maxDong: ngang ? 2 : 3, alpha: alpha, caoDong: 38,
    });
  }
  c.restore();
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, CHINH, 0.08), mauMo(CHINH, 0.07));
  const safe = st.safe;
  const ySau = veTieuDe(canh.chu || DATA.ten || "", lt, alpha,
    { mau: CHINH, mauGach: NHAN, mauNhan: phaMau(NHAN, CHINH, 0.3), coLon: st.isPortrait ? 70 : 62 });
  const the = (canh.the || []).slice(0, 9).map(function (t) { return tachHai(t); });
  const soLon = canh.hinh === "so-lon" && canh.so;
  let yTren = ySau + 44;
  if (soLon) {
    const giaTri = isFinite(canh.so.giaTri) ? canh.so.giaTri : 0;
    const p = vao(lt, 0.15, 0.7);
    const hien = giaTri * clamp(p, 0, 1);
    const chuSo = dinhDangSo(hien) + (canh.so.donVi ? " " + canh.so.donVi : "");
    const caoKhoi = st.isPortrait ? 330 : 270;
    apDungVao(p, safe.x + safe.w / 2, yTren + caoKhoi / 2, 0, 70);
    hop(safe.x, yTren, safe.w, caoKhoi, 32, CHINH, alpha);
    st.drawText(chuSo, safe.x + safe.w / 2, yTren + caoKhoi / 2 - 26, {
      size: chonCo(chuSo, st.isPortrait ? 150 : 130, 56, 800, safe.w - 90, 1),
      weight: 800, family: FONT, color: NEN,
      align: "center", baseline: "middle", alpha: alpha, maxWidth: safe.w - 90,
    });
    if (canh.so.nhan) {
      st.drawText(canh.so.nhan, safe.x + safe.w / 2, yTren + caoKhoi - 52, {
        size: 38, weight: 800, family: FONT, color: NHAN,
        align: "center", baseline: "middle", alpha: alpha, maxWidth: safe.w - 90,
      });
    }
    c.restore();
    yTren += caoKhoi + 36;
  } else if (canh.so && canh.hinh !== "so-lon") {
    // SỐ phụ: huy hiệu nhỏ dưới tiêu đề.
    const chu = dinhDangSo(canh.so.giaTri) + (canh.so.donVi ? " " + canh.so.donVi : "") +
      (canh.so.nhan ? " · " + canh.so.nhan : "");
    const p = vao(lt, 0.2, 0.5);
    apDungVao(p, safe.x + safe.w / 2, yTren + 34, 0, 60);
    st.drawChip(chu, safe.x + safe.w / 2, yTren, {
      size: 34, weight: 800, family: FONT, padX: 30, padY: 16,
      bg: mauMo(CHINH, 0.92), border: null, color: NEN, align: "center", alpha: alpha,
    });
    c.restore();
    yTren += 104;
  }
  if (!the.length) return;
  const yDuoi = safe.y + safe.h;
  const soCot = BO_CUC === 2 ? 1 : BO_CUC === 3 ? 3 : (st.isPortrait ? 2 : 3);
  const soHang = Math.ceil(the.length / soCot);
  const khe = 24;
  const rongThe = (safe.w - khe * (soCot - 1)) / soCot;
  const caoThe = Math.min(BO_CUC === 2 ? 190 : 380,
    (yDuoi - yTren - khe * (soHang - 1)) / soHang);
  the.forEach(function (t, i) {
    const cot = i % soCot, hang = Math.floor(i / soCot);
    const x = safe.x + cot * (rongThe + khe);
    const y = yTren + hang * (caoThe + khe);
    const p = vao(lt, 0.25 + i * 0.14, 0.5);
    veThe(x, y, rongThe, caoThe, i, t[0], t[1], p, alpha, BO_CUC === 2);
  });
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "infographic",
    tenMacDinh: "Infographic",
    nen: "#FFC531",
    maVe: MA_VE,
  });
}
