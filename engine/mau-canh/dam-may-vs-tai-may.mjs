// Mẫu cảnh "dam-may-vs-tai-may": một câu lệnh đi hai đường — đám mây xếp hàng
// đối đầu GPU tại máy trong vùng bảo vệ riêng tư.
// THẺ: "Tên làn | thời gian | riêng tư | chi phí" đúng 2 mục (làn 1 đám mây, làn 2 tại máy),
// CHỮ = câu lệnh, NGUỒN ghi điều kiện phần cứng/mạng + số minh họa.
// HÌNH: dua (hai thanh thời gian chạy) | bang-so (bảng so sánh nổi bật).
// Preset: bangMau [nền tối, chính, nhấn (đám mây)]; tại chỗ xanh lá, cảnh báo riêng tư cam.
// boCuc 1 = hai làn dọc + bảng dưới · 2 = hai cột cạnh nhau · 3 = bảng lớn, làn nhỏ trên.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#0D1526";
const CHINH = MAU_CHINH || "#EDF3FF";
const MAU_MAY = MAU_NHAN || "#4EA8FF";
const MAU_TAI = "#2FBF71";
const MAU_CANH_BAO = "#F97316";
const MO = phaMau(CHINH, NEN, 0.42);

function veLan(x, y, w, h, lan, mau, laTaiMay, lt, alpha, huong, gon) {
  const p = vao(lt, laTaiMay ? 0.35 : 0.12, 0.55);
  apDungVao(p, x + w / 2, y + h / 2, huong, 100);
  hop(x, y, w, h, 28, phaMau(NEN, mau, 0.13), alpha);
  vienHop(x, y, w, h, 28, mau, 4, alpha);
  if (laTaiMay) {
    // Vùng bảo vệ: viền đứt nét bao trong + ổ khóa vẽ code.
    c.save(); c.globalAlpha = alpha * 0.85; c.strokeStyle = MAU_TAI;
    c.lineWidth = 3; c.setLineDash([12, 10]);
    c.beginPath(); c.roundRect(x + 16, y + 16, w - 32, h - 32, 22); c.stroke();
    c.restore();
    const kx = x + w - 64, ky = y + 58;
    hop(kx - 20, ky - 6, 40, 34, 8, MAU_TAI, alpha);
    c.save(); c.globalAlpha = alpha; c.strokeStyle = MAU_TAI; c.lineWidth = 7;
    c.beginPath(); c.arc(kx, ky - 6, 15, Math.PI, 0); c.stroke(); c.restore();
    hinhTron(kx, ky + 10, 6, NEN, alpha);
  } else {
    // Đám mây vẽ code + hàng đợi chấm.
    const cx = x + w - 84, cy = y + 58;
    hinhTron(cx - 26, cy + 8, 24, mau, alpha);
    hinhTron(cx + 4, cy - 8, 32, mau, alpha);
    hinhTron(cx + 32, cy + 10, 22, mau, alpha);
    hop(cx - 48, cy + 4, 104, 26, 13, mau, alpha);
    for (let k = 0; k < 4; k++)
      hinhTron(cx - 36 + k * 26, cy + 52, 7, mauMo(mau, 0.65), alpha);
  }
  const pad = 40;
  st.drawText(lan[0] || "", x + pad, y + 32, {
    size: chonCo(lan[0] || "", 42, 28, 800, w - pad * 2 - 130, 1), weight: 800, family: FONT,
    color: CHINH, align: "left", baseline: "top", alpha: alpha, maxWidth: w - pad * 2 - 130,
  });
  // Thanh thời gian chạy: đám mây chậm (xếp hàng), tại máy nhanh.
  const thoiLuong = Math.max(1, 5);
  const tocDo = laTaiMay ? 0.34 : 0.85;
  const u = clamp(lt / (thoiLuong * tocDo), 0, 1);
  const yThanh = y + h - (gon ? 96 : 116);
  hop(x + pad, yThanh, w - pad * 2, 24, 12, mauMo(CHINH, 0.14), alpha);
  hop(x + pad, yThanh, Math.max(24, (w - pad * 2) * ease(u)), 24, 12, mau, alpha);
  st.drawText(lan[1] || "", x + pad, y + h - (gon ? 58 : 74), {
    size: gon ? 40 : 52, weight: 800, family: FONT, color: mau,
    align: "left", baseline: "top", alpha: alpha, maxWidth: w - pad * 2,
  });
  c.restore();
}

function veBang(x, y, w, h, lanDs, lt, alpha, lon) {
  const p = vao(lt, 0.55, 0.55);
  apDungVao(p, x + w / 2, y + h / 2, 0, 80);
  hop(x, y, w, h, 26, phaMau(NEN, CHINH, 0.07), alpha);
  vienHop(x, y, w, h, 26, mauMo(CHINH, 0.22), 3, alpha);
  const hang = [
    ["Tốc độ", lanDs[0][1] || "", lanDs[1][1] || ""],
    ["Riêng tư", lanDs[0][2] || "", lanDs[1][2] || ""],
    ["Chi phí", lanDs[0][3] || "", lanDs[1][3] || ""],
  ];
  const cotX = [x + 36, x + w * 0.34, x + w * 0.67];
  const coChu = lon ? 38 : 33;
  // Đầu cột tên làn.
  st.drawText("", cotX[0], y + 24, { size: coChu, weight: 800, family: FONT, color: CHINH });
  st.drawText(lanDs[0][0] || "Đám mây", cotX[1], y + 24, {
    size: coChu, weight: 800, family: FONT, color: MAU_MAY,
    align: "left", baseline: "top", alpha: alpha, maxWidth: w * 0.3,
  });
  st.drawText(lanDs[1][0] || "Tại máy", cotX[2], y + 24, {
    size: coChu, weight: 800, family: FONT, color: MAU_TAI,
    align: "left", baseline: "top", alpha: alpha, maxWidth: w * 0.3,
  });
  const yHang0 = y + 24 + coChu * 1.5;
  const caoHang = (h - (yHang0 - y) - 20) / 3;
  hang.forEach(function (r, i) {
    const yHang = yHang0 + i * caoHang;
    if (i > 0) duongKe(x + 36, yHang - 8, x + w - 36, yHang - 8, mauMo(CHINH, 0.14), 2, alpha);
    st.drawText(r[0], cotX[0], yHang, {
      size: coChu, weight: 800, family: FONT, color: MO,
      align: "left", baseline: "top", alpha: alpha, maxWidth: w * 0.3,
    });
    [1, 2].forEach(function (j) {
      const laCanhBao = i === 1 && j === 1;
      veChuDong(r[j], cotX[j], yHang, {
        co: coChu, dam: 700, mau: laCanhBao ? MAU_CANH_BAO : CHINH,
        rong: w * 0.3, maxDong: 2, alpha: alpha, caoDong: coChu * 1.18,
      });
    });
  });
  c.restore();
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#000000", 0.4), mauMo(CHINH, 0.04));
  const safe = st.safe;
  // Câu lệnh trên cùng trong khung lệnh.
  let y = safe.y;
  if (TEN_PHONG_CACH)
    y = veNhanPhongCach(safe.x, y, alpha, MAU_MAY, "left") + 14;
  const pLenh = vao(lt, 0, 0.5);
  apDungVao(pLenh, safe.x + safe.w / 2, y + 56, -1, 80);
  hop(safe.x, y, safe.w, 112, 22, phaMau(NEN, CHINH, 0.09), alpha);
  vienHop(safe.x, y, safe.w, 112, 22, mauMo(CHINH, 0.25), 3, alpha);
  st.drawText(">", safe.x + 36, y + 56, {
    size: 48, weight: 800, family: FONT, color: MAU_TAI,
    align: "left", baseline: "middle", alpha: alpha,
  });
  st.drawText(canh.chu || "Một câu lệnh", safe.x + 92, y + 56, {
    size: chonCo(canh.chu || "", 42, 28, 800, safe.w - 140, 1), weight: 800, family: FONT,
    color: CHINH, align: "left", baseline: "middle", alpha: alpha, maxWidth: safe.w - 140,
  });
  c.restore();
  y += 112 + 36;
  const lanDs = (canh.the || []).slice(0, 2).map(function (t) { return tachNhieu(t); });
  while (lanDs.length < 2) lanDs.push(lanDs.length ? ["Tại máy", "", "", ""] : ["Đám mây", "", "", ""]);
  const yDay = safe.y + safe.h - ((canh.nguon || DATA.nguon) ? 56 : 0);
  const bangLon = canh.hinh === "bang-so" || BO_CUC === 3;
  if (BO_CUC === 2) {
    const khe = 28, rongCot = (safe.w - khe) / 2;
    const caoLan = (yDay - y) * 0.52;
    veLan(safe.x, y, rongCot, caoLan, lanDs[0], MAU_MAY, false, lt, alpha, -1, true);
    veLan(safe.x + rongCot + khe, y, rongCot, caoLan, lanDs[1], MAU_TAI, true, lt, alpha, 1, true);
    veBang(safe.x, y + caoLan + 32, safe.w, yDay - y - caoLan - 32, lanDs, lt, alpha, bangLon);
  } else {
    const caoBang = bangLon ? (yDay - y) * 0.46 : (yDay - y) * 0.36;
    const caoLan = ((yDay - y) - caoBang - 64) / 2;
    veLan(safe.x, y, safe.w, caoLan, lanDs[0], MAU_MAY, false, lt, alpha, -1, false);
    veLan(safe.x, y + caoLan + 28, safe.w, caoLan, lanDs[1], MAU_TAI, true, lt, alpha, 1, false);
    veBang(safe.x, yDay - caoBang, safe.w, caoBang, lanDs, lt, alpha, bangLon);
  }
  veNguon(canh, alpha, MO, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "dam-may-vs-tai-may",
    tenMacDinh: "Đám mây và tại máy",
    nen: "#0D1526",
    maVe: MA_VE,
  });
}
