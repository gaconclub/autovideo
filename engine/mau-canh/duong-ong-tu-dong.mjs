// Mẫu cảnh "duong-ong-tu-dong": hạt chạy qua 3-4 cổng tự động hóa dọc.
// THẺ: "Tên cổng | chức năng | số lượng" 3-4 mục, CHỮ = đầu vào,
// SỐ (nếu có) = đầu ra lớn ở dưới, thiếu thì lấy số lượng cổng cuối.
// Cổng sáng + gắn nhãn khi hạt qua; hạt chạy đồng bộ theo tiến trình cảnh.
// HÌNH: chay | dau-ra (đầu ra phóng lớn). Preset: bangMau [nền xanh đen, chính, nhấn (cổng)],
// hạt vàng cố định. boCuc 1 = ống giữa nhãn so le · 2 = ống trái nhãn phải · 3 = ống ngang.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#0A1622";
const CHINH = MAU_CHINH || "#EAF6FF";
const NHAN = MAU_NHAN || "#2DD4BF";
const HAT = "#FFC531";
const MO = phaMau(CHINH, NEN, 0.42);
const ONG = phaMau(NEN, CHINH, 0.18);

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#000000", 0.4), mauMo(CHINH, 0.04));
  halftone(NHAN, alpha * 0.08, 52, 6);
  lopSau(lt, phaMau(NEN, NHAN, 0.05), phaMau(NEN, NHAN, 0.09),
    phaMau(NEN, NHAN, 0.14), alpha, st.H * 0.92);
  quangSang(st.W / 2, st.H * 0.4, st.W * 0.78, NHAN, alpha * 0.42);
  hatBay(lt, 28, HAT, alpha * 0.4, 3.5);
  const safe = st.safe;
  const ySau = veTieuDe(canh.chu || "Đường ống tự động", lt, alpha,
    { mau: CHINH, mauGach: NHAN, mauNhan: NHAN, can: "center" });
  const cong = (canh.the || []).slice(0, 4).map(function (t) { return tachNhieu(t); });
  const dauRa = canh.hinh === "dau-ra";
  const yDay = safe.y + safe.h - ((canh.nguon || DATA.nguon) ? 52 : 0);
  const caoDauRa = dauRa ? 250 : 200;
  const yDauRa = yDay - caoDauRa;
  const thoiLuong = Math.max(1, canh.thoiLuong || 5);
  const tien = clamp(lt / (thoiLuong * 0.85), 0, 1); // hạt chạy hết ống trong cảnh

  function veDauRa() {
    const chuSo = canh.so
      ? dinhDangSo(Math.round(canh.so.giaTri * ease(clamp(tien * 1.15, 0, 1)))) +
        (canh.so.donVi ? " " + canh.so.donVi : "")
      : (cong.length ? cong[cong.length - 1][2] || "" : "");
    const nhan = (canh.so && canh.so.nhan) || "ĐẦU RA";
    const p = vao(lt, dauRa ? 0.15 : 0.55, 0.55);
    apDungVao(p, safe.x + safe.w / 2, yDauRa + caoDauRa / 2, 0, 70);
    hop(safe.x + 8, yDauRa + 13, safe.w, caoDauRa, 28, mauMo("#000000", 0.35), alpha);
    hop(safe.x, yDauRa, safe.w, caoDauRa, 28, phaMau(NEN, NHAN, 0.16), alpha);
    vienHop(safe.x, yDauRa, safe.w, caoDauRa, 28, NHAN, dauRa ? 6 : 4, alpha);
    vetSang(safe.x, yDauRa, safe.w, caoDauRa, 28, clamp((lt - 0.55) / 1.15, 0, 1), alpha);
    bieuTuong("tia", safe.x + 58, yDauRa + caoDauRa / 2, 28, HAT, alpha, lt);
    bieuTuong("dong-xu", safe.x + safe.w - 58, yDauRa + caoDauRa / 2, 28, HAT, alpha, lt);
    if (dauRa) vongXung(safe.x + safe.w / 2, yDauRa + caoDauRa / 2, lt, NHAN, alpha * 0.45, 170);
    st.drawText(nhan.toUpperCase(), safe.x + safe.w / 2, yDauRa + 32, {
      size: 30, weight: 800, family: FONT, color: NHAN,
      align: "center", baseline: "top", alpha: alpha, letterSpacing: 3,
      maxWidth: safe.w - 80,
    });
    st.drawText(chuSo, safe.x + safe.w / 2, yDauRa + caoDauRa - 36, {
      size: chonCo(chuSo, dauRa ? 96 : 78, 38, 800, safe.w - 90, 1),
      weight: 800, family: FONT, color: CHINH,
      align: "center", baseline: "bottom", alpha: alpha, maxWidth: safe.w - 90,
    });
    c.restore();
    if (dauRa)
      phaoGiay(safe.x + safe.w / 2, yDauRa + 24, clamp((lt - 0.6) / 1.35, 0, 1), alpha,
        [HAT, NHAN, "#F15BB5", "#FFFFFF"]);
  }

  if (BO_CUC === 3) {
    // Ống ngang: cổng xếp hàng ngang, hạt chạy trái -> phải.
    const yOng = ySau + (yDauRa - ySau) * 0.42;
    const xDau = safe.x + 30, xCuoi = safe.x + safe.w - 30;
    hop(xDau, yOng - 34, xCuoi - xDau, 68, 34, ONG, alpha);
    hop(xDau + 14, yOng - 26, xCuoi - xDau - 28, 12, 6, mauMo("#FFFFFF", 0.2), alpha);
    vienHop(xDau, yOng - 34, xCuoi - xDau, 68, 34, mauMo(CHINH, 0.22), 3, alpha);
    // Mũi tên dòng chảy chạy trong ống ngang.
    for (let k = 0; k < 7; k++) {
      const u = (lt * 0.22 + k / 7) % 1;
      const ax = xDau + (xCuoi - xDau) * u;
      duongKe(ax - 14, yOng - 17, ax + 10, yOng, mauMo(NHAN, 0.55), 7, alpha);
      duongKe(ax + 10, yOng, ax - 14, yOng + 17, mauMo(NHAN, 0.55), 7, alpha);
    }
    cong.forEach(function (g, i) {
      const uCong = cong.length > 1 ? i / (cong.length - 1) : 0.5;
      const cx = xDau + (xCuoi - xDau) * (0.08 + uCong * 0.84);
      const daQua = tien >= 0.08 + uCong * 0.84;
      const p = vao(lt, 0.15 + i * 0.15, 0.5);
      apDungVao(p, cx, yOng, 0, 60);
      if (daQua) quangSang(cx, yOng, 130, NHAN, alpha * 0.6);
      hop(cx - 52, yOng - 60, 116, 144, 22, mauMo("#000000", 0.32), alpha);
      hop(cx - 58, yOng - 72, 116, 144, 22, daQua ? phaMau(NEN, NHAN, 0.4) : phaMau(NEN, CHINH, 0.12), alpha);
      vienHop(cx - 58, yOng - 72, 116, 144, 22, daQua ? NHAN : MO, daQua ? 5 : 3, alpha);
      let loaiN = bieuTuongTheoChu((g[0] || "") + " " + (g[1] || ""));
      if (loaiN === "banh-rang") loaiN = "tia";
      bieuTuong(loaiN, cx, yOng - 34, 22, daQua ? HAT : MO, alpha, lt);
      hinhTron(cx, yOng + 30, 24, daQua ? NHAN : MO, alpha);
      st.drawText(String(i + 1), cx, yOng + 32, {
        size: 30, weight: 800, family: FONT, color: NEN,
        align: "center", baseline: "middle", alpha: alpha,
      });
      c.restore();
      veChuDong((g[0] || "").toUpperCase(), cx, yOng + 96, {
        co: 29, dam: 800, mau: daQua ? NHAN : CHINH, can: "center",
        rong: safe.w / Math.max(1, cong.length) - 16, maxDong: 2, alpha: alpha, caoDong: 36,
      });
      if (g[2]) st.drawText(g[2], cx, yOng - 118, {
        size: 32, weight: 800, family: FONT, color: HAT,
        align: "center", baseline: "bottom", alpha: alpha,
        maxWidth: safe.w / Math.max(1, cong.length) - 16,
      });
    });
    for (let k = 0; k < 14; k++) {
      const uHat = (tien * 1.15 - k * 0.045 + 1) % 1;
      if (uHat > tien + 0.02) continue;
      hinhTron(xDau + (xCuoi - xDau) * uHat, yOng + Math.sin(k * 2.7) * 16,
        13, HAT, alpha * (1 - k * 0.05));
    }
    veDauRa();
    veNguon(canh, alpha, MO, "center");
    toiGoc(alpha * 0.55);
    return;
  }

  // Ống dọc.
  const xOng = BO_CUC === 2 ? safe.x + 120 : safe.x + safe.w / 2;
  const yOngDau = ySau + 56, yOngCuoi = yDauRa - 44;
  hop(xOng - 36, yOngDau, 72, yOngCuoi - yOngDau, 36, ONG, alpha);
  hop(xOng - 27, yOngDau + 14, 13, yOngCuoi - yOngDau - 28, 7, mauMo("#FFFFFF", 0.2), alpha);
  vienHop(xOng - 36, yOngDau, 72, yOngCuoi - yOngDau, 36, mauMo(CHINH, 0.22), 3, alpha);
  // Mũi tên dòng chảy chạy dọc ống.
  for (let k = 0; k < 8; k++) {
    const u = (lt * 0.2 + k / 8) % 1;
    const ay = yOngDau + (yOngCuoi - yOngDau) * u;
    duongKe(xOng - 17, ay - 14, xOng, ay + 10, mauMo(NHAN, 0.5), 7, alpha);
    duongKe(xOng, ay + 10, xOng + 17, ay - 14, mauMo(NHAN, 0.5), 7, alpha);
  }
  cong.forEach(function (g, i) {
    const uCong = cong.length > 1 ? i / (cong.length - 1) : 0.5;
    const cy = yOngDau + (yOngCuoi - yOngDau) * (0.1 + uCong * 0.8);
    const daQua = tien >= 0.1 + uCong * 0.8;
    const p = vao(lt, 0.15 + i * 0.15, 0.5);
    apDungVao(p, xOng, cy, 0, 60);
    if (daQua) {
      quangSang(xOng, cy, 145, NHAN, alpha * 0.65);
      vongXung(xOng, cy, lt, NHAN, alpha * 0.5, 118);
    }
    hop(xOng - 71, cy - 41, 156, 104, 22, mauMo("#000000", 0.32), alpha);
    hop(xOng - 78, cy - 52, 156, 104, 22,
      daQua ? phaMau(NEN, NHAN, 0.42) : phaMau(NEN, CHINH, 0.12), alpha);
    vienHop(xOng - 78, cy - 52, 156, 104, 22, daQua ? NHAN : MO, daQua ? 5 : 3, alpha);
    let loai = bieuTuongTheoChu((g[0] || "") + " " + (g[1] || ""));
    if (loai === "banh-rang") loai = "tia";
    bieuTuong(loai, xOng - 52, cy - 26, 17, daQua ? HAT : MO, alpha, lt);
    bieuTuong(loai, xOng + 52, cy - 26, 17, daQua ? HAT : MO, alpha, lt);
    hinhTron(xOng, cy, 26, daQua ? NHAN : MO, alpha);
    st.drawText(String(i + 1), xOng, cy + 2, {
      size: 32, weight: 800, family: FONT, color: NEN,
      align: "center", baseline: "middle", alpha: alpha,
    });
    c.restore();
    // Nhãn cổng + chức năng + số lượng.
    const benPhai = BO_CUC === 2 ? true : i % 2 === 0;
    const xNhan = benPhai ? xOng + 112 : xOng - 112;
    const rongNhan = benPhai ? safe.x + safe.w - xNhan : xNhan - safe.x;
    const can = benPhai ? "left" : "right";
    const pNhan = vao(lt, 0.25 + i * 0.15, 0.5);
    apDungVao(pNhan, xNhan + (benPhai ? rongNhan / 2 : -rongNhan / 2), cy, benPhai ? 1 : -1, 70);
    let yNhan = veChuDong((g[0] || "").toUpperCase(), xNhan, cy - 58, {
      co: 34, dam: 800, mau: daQua ? NHAN : CHINH, can: can, rong: rongNhan,
      maxDong: 2, alpha: alpha, caoDong: 41,
    });
    if (g[1]) yNhan = veChuDong(g[1], xNhan, yNhan + 4, {
      co: 29, dam: 600, mau: MO, can: can, rong: rongNhan, maxDong: 2,
      alpha: alpha, caoDong: 36,
    });
    if (g[2]) st.drawText(g[2], xNhan, yNhan + 6, {
      size: 34, weight: 800, family: FONT, color: HAT,
      align: can, baseline: "top", alpha: alpha, maxWidth: rongNhan,
    });
    c.restore();
  });
  // Hạt vàng chạy dọc ống, đồng bộ tiến trình, hạt đầu có lõi sáng.
  for (let k = 15; k >= 0; k--) {
    const uHat = tien - k * 0.035;
    if (uHat < 0) continue;
    const hx = xOng + Math.sin(k * 2.3) * 15;
    const hy = yOngDau + (yOngCuoi - yOngDau) * clamp(uHat, 0, 1);
    if (k === 0) quangSang(hx, hy, 95, HAT, alpha * 0.8);
    hinhTron(hx, hy, 13 - k * 0.35, HAT, alpha * (1 - k * 0.045));
    if (k < 4) hinhTron(hx, hy, 5, "#FFFFFF", alpha * 0.9);
  }
  veDauRa();
  veNguon(canh, alpha, MO, "center");
  toiGoc(alpha * 0.55);
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "duong-ong-tu-dong",
    tenMacDinh: "Đường ống tự động",
    nen: "#0A1622",
    maVe: MA_VE,
  });
}
