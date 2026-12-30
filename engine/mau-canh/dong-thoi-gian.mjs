// Mẫu cảnh "dong-thoi-gian": dòng thời gian dọc, các mốc tích lũy qua từng cảnh.
// THẺ mỗi cảnh: "năm | sự kiện" (nhiều mốc cách nhau bằng ;), CHỮ = tiêu đề cảnh.
// HÌNH: mo-dau (mốc của cảnh hiện lần lượt) | them-moc (mốc mới nổi bật, mốc cũ mờ)
//       | ket (tất cả mốc, mốc cuối đóng dấu nhấn).
// Preset: bangMau [nền, chính, nhấn]; chuyenDong qua vao()/apDungVao();
// boCuc 1 = trục trái, 2 = trục phải (soi gương), 3 = trục giữa, thẻ so le hai bên.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#0E2A33";
const CHINH = MAU_CHINH || "#F4EFE3";
const NHAN = MAU_NHAN || "#FFB340";
const MO = phaMau(CHINH, NEN, 0.42);
const THE_NEN = phaMau(NEN, CHINH, 0.10);
const THE_MOI = phaMau(NEN, NHAN, 0.16);

function cacMocDen(idx) {
  const ds = [];
  for (let i = 0; i <= idx && i < CANH.length; i++) {
    (CANH[i].the || []).forEach(function (t) {
      const phan = tachHai(t);
      ds.push({ nam: phan[1] ? phan[0] : "", suKien: phan[1] || phan[0], canh: i });
    });
  }
  return ds;
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#000000", 0.35), mauMo(CHINH, 0.05));
  halftone(NHAN, alpha * 0.08, 52, 6);
  lopSau(lt, phaMau(NEN, CHINH, 0.05), phaMau(NEN, CHINH, 0.09),
    phaMau(NEN, CHINH, 0.15), alpha, st.H * 0.9);
  quangSang(st.W * 0.8, st.H * 0.14, st.W * 0.7, NHAN, alpha * 0.45);
  hatBay(lt, 26, NHAN, alpha * 0.4, 3.5);
  const safe = st.safe;
  const ySau = veTieuDe(canh.chu || DATA.ten || "", lt, alpha,
    { mau: CHINH, mauGach: NHAN, mauNhan: NHAN });
  const tatCa = cacMocDen(idx);
  const toiDa = st.isPortrait ? 7 : 6;
  const moc = tatCa.slice(-toiDa);
  const tren = ySau + 44;
  const duoi = safe.y + safe.h - 16;
  if (!moc.length) {
    veChuDong("Chưa có mốc nào — thêm THẺ dạng: năm | sự kiện",
      safe.x + safe.w / 2, (tren + duoi) / 2,
      { co: 36, dam: 600, mau: MO, can: "center", rong: safe.w, alpha: alpha });
    return;
  }
  const caoHang = Math.min((duoi - tren) / moc.length, st.isPortrait ? 300 : 220);
  const trenThat = tren + Math.max(0, ((duoi - tren) - caoHang * moc.length) / 2);
  const trucX = BO_CUC === 2 ? safe.x + safe.w - (st.isPortrait ? 120 : 170)
    : BO_CUC === 3 ? safe.x + safe.w / 2
    : safe.x + (st.isPortrait ? 120 : 170);
  // Trục dọc + tiến trình tô màu theo mốc đã hiện.
  const soMoi = moc.filter(function (m) { return m.canh === idx; }).length;
  const pMoi = soMoi ? vao(lt, 0.3 + (soMoi - 1) * 0.35, 0.6) : 1;
  const yDau = trenThat + caoHang * 0.5, yCuoi = trenThat + caoHang * (moc.length - 0.5);
  duongKe(trucX, yDau, trucX, yCuoi, mauMo(CHINH, 0.22), 5, alpha);
  // Vạch năm nhỏ dọc trục.
  moc.forEach(function (m, i) {
    const yy = trenThat + caoHang * (i + 0.5);
    duongKe(trucX - 22, yy, trucX + 22, yy, mauMo(CHINH, 0.3), 4, alpha);
  });
  const yTo = moc.length > 1
    ? trenThat + caoHang * (moc.length - soMoi - 0.5 + soMoi * clamp(pMoi, 0, 1))
    : yDau + (yCuoi - yDau) * clamp(pMoi, 0, 1);
  duongKe(trucX, yDau, trucX, Math.max(yDau, Math.min(yCuoi, yTo)), mauMo(NHAN, 0.3), 16, alpha);
  duongKe(trucX, yDau, trucX, Math.max(yDau, Math.min(yCuoi, yTo)), NHAN, 5, alpha);

  let thuTuMoi = 0;
  moc.forEach(function (m, i) {
    const laMoi = m.canh === idx;
    const laCuoi = i === moc.length - 1;
    const p = laMoi ? vao(lt, 0.3 + (thuTuMoi++) * 0.35, 0.55) : 1;
    const noiBat = (canh.hinh === "ket" && laCuoi) || (canh.hinh === "them-moc" && laMoi);
    const a = alpha * (laMoi || canh.hinh === "ket" || canh.hinh === "mo-dau" ? 1 : 0.55);
    const yTam = trenThat + caoHang * (i + 0.5);
    const caoThe = Math.min(caoHang - 22, st.isPortrait ? 190 : 150);
    // Vị trí thẻ theo boCuc: 1 thẻ phải trục, 2 thẻ trái trục, 3 so le.
    let xThe, rongThe, benTrai;
    if (BO_CUC === 3) {
      benTrai = i % 2 === 0;
      rongThe = safe.w / 2 - 64;
      xThe = benTrai ? safe.x : trucX + 64;
    } else if (BO_CUC === 2) {
      benTrai = true;
      rongThe = trucX - safe.x - 56;
      xThe = safe.x;
    } else {
      benTrai = false;
      rongThe = safe.x + safe.w - trucX - 56;
      xThe = trucX + 56;
    }
    const yThe = yTam - caoThe / 2;
    apDungVao(p, xThe + rongThe / 2, yTam, benTrai ? -1 : 1, 90);
    hop(xThe + 6, yThe + 11, rongThe, caoThe, 22, mauMo("#000000", 0.32), a);
    hop(xThe, yThe, rongThe, caoThe, 22, noiBat ? THE_MOI : THE_NEN, a);
    hop(xThe + 22, yThe + 6, rongThe - 44, 5, 3, mauMo("#FFFFFF", 0.22), a);
    // Gạch nhấn phía hướng về trục + biểu tượng sự kiện góc trên.
    hop(benTrai ? xThe + rongThe - 12 : xThe, yThe + 18, 12, caoThe - 36, 6,
      noiBat || laMoi ? NHAN : MO, a);
    let loai = bieuTuongTheoChu(m.suKien + " " + m.nam);
    if (loai === "banh-rang") loai = "tia";
    hinhTron(xThe + rongThe - 46, yThe + 46, 31, mauMo(NHAN, noiBat || laMoi ? 0.28 : 0.14), a);
    bieuTuong(loai, xThe + rongThe - 46, yThe + 46, 19,
      noiBat || laMoi ? NHAN : MO, a, lt);
    if (noiBat) {
      vienHop(xThe, yThe, rongThe, caoThe, 22, NHAN, 4, a);
      vetSang(xThe, yThe, rongThe, caoThe, 22, clamp((lt - 0.4) / 1.1, 0, 1), a);
    }
    const coNam = BO_CUC === 3 ? 34 : 40;
    const coSuKien = BO_CUC === 3 ? 30 : (st.isPortrait ? 36 : 34);
    let yChu = yThe + 22;
    if (m.nam) {
      st.drawText(m.nam, xThe + 28, yChu, {
        size: coNam, weight: 800, family: FONT,
        color: noiBat || laMoi ? NHAN : MO,
        align: "left", baseline: "top", alpha: a, maxWidth: rongThe - 56,
      });
      yChu += coNam * 1.25;
    }
    veChuDong(m.suKien, xThe + 28, yChu, {
      co: coSuKien, dam: 600, mau: CHINH, rong: rongThe - 56,
      maxDong: 2, alpha: a, caoDong: coSuKien * 1.2,
    });
    c.restore();
    // Chấm mốc trên trục (phình ra khi mốc mới xuất hiện).
    const r = (noiBat ? 17 : 13) * (0.4 + 0.6 * clamp(p, 0, 1));
    if (noiBat || (laMoi && laCuoi)) {
      quangSang(trucX, yTam, 130, NHAN, alpha * 0.7);
      vongXung(trucX, yTam, lt, NHAN, alpha * 0.65, 96);
    }
    hinhTron(trucX, yTam, r + 6, NEN, alpha);
    hinhTron(trucX, yTam, r, laMoi || noiBat ? NHAN : MO, alpha);
    hinhTron(trucX, yTam, r * 0.42, NEN, alpha);
    if (canh.hinh === "ket" && laCuoi) {
      const xung = ((lt % 1.4) / 1.4);
      c.save(); c.globalAlpha = alpha * (1 - xung) * 0.7;
      c.strokeStyle = NHAN; c.lineWidth = 4;
      c.beginPath(); c.arc(trucX, yTam, r + 8 + xung * 30, 0, Math.PI * 2); c.stroke();
      c.restore();
      phaoGiay(trucX, yTam, clamp((lt - 0.45) / 1.35, 0, 1), alpha,
        [NHAN, "#F15BB5", "#2A9D8F", "#FFFFFF"]);
    }
  });
  toiGoc(alpha * 0.55);
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "dong-thoi-gian",
    tenMacDinh: "Dòng thời gian",
    nen: "#0E2A33",
    maVe: MA_VE,
  });
}
