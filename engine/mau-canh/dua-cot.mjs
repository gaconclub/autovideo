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
    return { ten: ten, v: v, hang: hTruoc + (hNay - hTruoc) * u, hangNay: hNay };
  });
  const lonNhat = Math.max(1, Math.max.apply(null, muc.map(function (m) { return m.v; }).concat([1])));
  const yTren = ySau + 40;
  const caoBieuDo = Math.min(safe.h * 0.65, safe.y + safe.h - yTren - 300);
  const caoHang = caoBieuDo / Math.max(1, muc.length);
  const caoThanh = Math.min(caoHang * (BO_CUC === 3 ? 0.42 : 0.62), 92);
  const rongNhan = BO_CUC === 1 ? (st.isPortrait ? 250 : 300) : 0;
  const xThanh = safe.x + rongNhan;
  const rongThanhToiDa = safe.x + safe.w - xThanh - (st.isPortrait ? 190 : 220);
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
    if (canh.hinh === "ket" && danDau)
      vienHop(xThanh - 8, y - 8, rong + 16, caoThanh + 16, 18, NHAN, 5, alpha);
    hop(xThanh, y, rong, caoThanh, 14, mau, alpha);
    if (BO_CUC === 2) {
      st.drawText(nhan, xThanh + 24, yTam, {
        size: 34, weight: 800, family: FONT, color: "#FFFFFF",
        align: "left", baseline: "middle", alpha: alpha,
        maxWidth: Math.max(60, rong - 40),
      });
    }
    const chuSo = dinhDangSo(Math.round(m.v)) + (canh.donVi ? " " + canh.donVi : "");
    st.drawText(chuSo, xThanh + rong + 22, BO_CUC === 3 ? y - 14 : yTam, {
      size: 38, weight: 800, family: FONT, color: danDau ? NHAN : CHINH,
      align: "left", baseline: BO_CUC === 3 ? "bottom" : "middle",
      alpha: alpha, maxWidth: safe.x + safe.w - xThanh - rong - 22,
    });
  });
  // Mốc thời gian lớn dưới biểu đồ.
  const yMoc = yTren + caoBieuDo + 36;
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
