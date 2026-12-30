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
    hop(safe.x, yDauRa, safe.w, caoDauRa, 28, phaMau(NEN, NHAN, 0.16), alpha);
    vienHop(safe.x, yDauRa, safe.w, caoDauRa, 28, NHAN, dauRa ? 6 : 4, alpha);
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
  }

  if (BO_CUC === 3) {
    // Ống ngang: cổng xếp hàng ngang, hạt chạy trái -> phải.
    const yOng = ySau + (yDauRa - ySau) * 0.42;
    const xDau = safe.x + 30, xCuoi = safe.x + safe.w - 30;
    hop(xDau, yOng - 34, xCuoi - xDau, 68, 34, ONG, alpha);
    cong.forEach(function (g, i) {
      const uCong = cong.length > 1 ? i / (cong.length - 1) : 0.5;
      const cx = xDau + (xCuoi - xDau) * (0.08 + uCong * 0.84);
      const daQua = tien >= 0.08 + uCong * 0.84;
      const p = vao(lt, 0.15 + i * 0.15, 0.5);
      apDungVao(p, cx, yOng, 0, 60);
      hop(cx - 58, yOng - 72, 116, 144, 22, daQua ? phaMau(NEN, NHAN, 0.4) : phaMau(NEN, CHINH, 0.12), alpha);
      vienHop(cx - 58, yOng - 72, 116, 144, 22, daQua ? NHAN : MO, daQua ? 5 : 3, alpha);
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
    return;
  }

  // Ống dọc.
  const xOng = BO_CUC === 2 ? safe.x + 120 : safe.x + safe.w / 2;
  const yOngDau = ySau + 56, yOngCuoi = yDauRa - 44;
  hop(xOng - 36, yOngDau, 72, yOngCuoi - yOngDau, 36, ONG, alpha);
  vienHop(xOng - 36, yOngDau, 72, yOngCuoi - yOngDau, 36, mauMo(CHINH, 0.22), 3, alpha);
  cong.forEach(function (g, i) {
    const uCong = cong.length > 1 ? i / (cong.length - 1) : 0.5;
    const cy = yOngDau + (yOngCuoi - yOngDau) * (0.1 + uCong * 0.8);
    const daQua = tien >= 0.1 + uCong * 0.8;
    const p = vao(lt, 0.15 + i * 0.15, 0.5);
    apDungVao(p, xOng, cy, 0, 60);
    hop(xOng - 78, cy - 52, 156, 104, 22,
      daQua ? phaMau(NEN, NHAN, 0.42) : phaMau(NEN, CHINH, 0.12), alpha);
    vienHop(xOng - 78, cy - 52, 156, 104, 22, daQua ? NHAN : MO, daQua ? 5 : 3, alpha);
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
  // Hạt vàng chạy dọc ống, đồng bộ tiến trình.
  for (let k = 0; k < 16; k++) {
    const uHat = tien - k * 0.035;
    if (uHat < 0) continue;
    hinhTron(xOng + Math.sin(k * 2.3) * 15,
      yOngDau + (yOngCuoi - yOngDau) * clamp(uHat, 0, 1),
      13, HAT, alpha * (1 - k * 0.045));
  }
  veDauRa();
  veNguon(canh, alpha, MO, "center");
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
