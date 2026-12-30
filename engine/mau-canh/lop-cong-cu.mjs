// Mẫu cảnh "lop-cong-cu": 4 lớp kính xếp chồng, ý tưởng chạy xuyên lớp.
// THẺ: "Tên lớp | công cụ | nhiệm vụ" 4 mục, CHỮ = tiêu đề.
// HÌNH: lop-1..lop-4 nhấn một lớp (thiếu thì tự quay theo thứ tự cảnh).
// Chú thích lớp đang sáng ở dưới. Preset: bangMau [nền sáng, chính, nhấn];
// lớp xanh/tím/cam/xanh lá trong suốt nhẹ, chữ giữ tương phản.
// boCuc 1 = chồng lệch isometric nhẹ · 2 = tách dọc phẳng · 3 = xòe chéo mạnh.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#F4F6FB";
const CHINH = MAU_CHINH || "#1B2432";
const NHAN = MAU_NHAN || "#4361EE";
const MO = phaMau(CHINH, NEN, 0.42);
const BANG_LOP = ["#4361EE", "#7B2CBF", "#F97316", "#16A34A"];

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, NHAN, 0.06), mauMo(CHINH, 0.05));
  const safe = st.safe;
  const ySau = veTieuDe(canh.chu || "Bốn lớp công cụ", lt, alpha,
    { mau: CHINH, mauGach: NHAN, mauNhan: NHAN, can: "center" });
  const lop = (canh.the || []).slice(0, 4).map(function (t) { return tachNhieu(t); });
  const m = String(canh.hinh || "").match(/lop-(\\d)/);
  const dangSang = m ? clamp(Number(m[1]) - 1, 0, Math.max(0, lop.length - 1))
    : (lop.length ? idx % lop.length : 0);
  const yDay = safe.y + safe.h - ((canh.nguon || DATA.nguon) ? 52 : 0);
  const caoChuThich = st.isPortrait ? 210 : 154;
  const yChuThich = yDay - caoChuThich;
  const vungTren = ySau + 50, vungDuoi = yChuThich - 40;
  const n = Math.max(1, lop.length);
  const lechX = BO_CUC === 2 ? 0 : BO_CUC === 3 ? 64 : 40;
  const rongLop = safe.w - lechX * (n - 1) - 30;
  const vungH = vungDuoi - vungTren;
  const caoLop = BO_CUC === 2
    ? Math.min(220, vungH / n - 26)
    : Math.min(300, vungH * 0.52, Math.max(176, vungH - 132 * (n - 1)));
  const buocY = n > 1 ? (vungDuoi - vungTren - caoLop) / (n - 1) : 0;
  // Ý tưởng chạy xuyên lớp: chấm sáng di chuyển dọc theo các lớp.
  const thoiLuong = Math.max(1, canh.thoiLuong || 5);
  const uChay = clamp(lt / (thoiLuong * 0.8), 0, 1);
  // Vẽ lớp dưới trước (lớp 4) để lớp trên chồng lên.
  for (let i = n - 1; i >= 0; i--) {
    const t = lop[i] || [];
    const sang = i === dangSang;
    const x = safe.x + 15 + i * lechX;
    const y = vungTren + i * buocY - (sang ? 16 : 0);
    const p = vao(lt, 0.15 + i * 0.14, 0.55);
    const mau = i === 0 && MAU_NHAN ? NHAN : BANG_LOP[i % BANG_LOP.length];
    apDungVao(p, x + rongLop / 2, y + caoLop / 2, i % 2 ? 1 : -1, 80);
    hop(x + 10, y + 14, rongLop, caoLop, 28, mauMo(CHINH, 0.16), alpha);
    hop(x, y, rongLop, caoLop, 28,
      sang ? phaMau(NEN, mau, 0.34) : phaMau(NEN, mau, 0.16), alpha * (sang ? 1 : 0.82));
    vienHop(x, y, rongLop, caoLop, 28, mau, sang ? 6 : 3, alpha);
    // Dải màu cạnh trái + số lớp.
    hop(x, y, 18, caoLop, 9, mau, alpha);
    hinhTron(x + 72, y + 62, 34, mau, alpha);
    st.drawText(String(i + 1), x + 72, y + 64, {
      size: 38, weight: 800, family: FONT, color: "#FFFFFF",
      align: "center", baseline: "middle", alpha: alpha,
    });
    st.drawText(t[0] || "", x + 128, y + 30, {
      size: chonCo(t[0] || "", 44, 28, 800, rongLop - 170, 1), weight: 800, family: FONT,
      color: CHINH, align: "left", baseline: "top", alpha: alpha, maxWidth: rongLop - 170,
    });
    if (t[1]) st.drawText(t[1], x + 128, y + 86, {
      size: 33, weight: 700, family: FONT, color: phaMau(mau, CHINH, 0.25),
      align: "left", baseline: "top", alpha: alpha, maxWidth: rongLop - 170,
    });
    c.restore();
  }
  // Chấm ý tưởng xuyên qua tâm các lớp.
  if (n > 1) {
    const xCham = safe.x + 15 + rongLop - 60 + lechX * (n - 1) * uChay * 0.4;
    const yCham = vungTren + caoLop * 0.5 + (vungDuoi - vungTren - caoLop) * uChay;
    hinhTron(xCham, yCham, 30, mauMo(NHAN, 0.3), alpha);
    hinhTron(xCham, yCham, 17, NHAN, alpha);
    hinhTron(xCham, yCham, 7, "#FFFFFF", alpha);
  }
  // Chú thích lớp đang sáng.
  const tSang = lop[dangSang] || [];
  const mauSang = dangSang === 0 && MAU_NHAN ? NHAN : BANG_LOP[dangSang % BANG_LOP.length];
  const pCt = vao(lt, 0.45, 0.55);
  apDungVao(pCt, safe.x + safe.w / 2, yChuThich + caoChuThich / 2, 0, 70);
  hop(safe.x, yChuThich, safe.w, caoChuThich, 26, phaMau(NEN, mauSang, 0.14), alpha);
  vienHop(safe.x, yChuThich, safe.w, caoChuThich, 26, mauSang, 4, alpha);
  st.drawText("LỚP " + (dangSang + 1) + " · " + (tSang[0] || "").toUpperCase(),
    safe.x + 40, yChuThich + 30, {
      size: 31, weight: 800, family: FONT, color: phaMau(mauSang, CHINH, 0.2),
      align: "left", baseline: "top", alpha: alpha, letterSpacing: 2,
      maxWidth: safe.w - 80,
    });
  veChuDong(tSang[2] || tSang[1] || "", safe.x + 40, yChuThich + 82, {
    co: 40, dam: 800, mau: CHINH, rong: safe.w - 80, maxDong: 2,
    alpha: alpha, caoDong: 50,
  });
  c.restore();
  veNguon(canh, alpha, MO, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "lop-cong-cu",
    tenMacDinh: "Lớp công cụ",
    nen: "#F4F6FB",
    maVe: MA_VE,
  });
}
