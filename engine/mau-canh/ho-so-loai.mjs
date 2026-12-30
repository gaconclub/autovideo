// Mẫu cảnh "ho-so-loai": hồ sơ loài infographic kể chuyện (kỹ thuật học từ reel
// mẫu tham khảo: đặc điểm lạ -> nguy cơ tuyệt chủng -> cứu hộ -> hiện nay;
// hình loài vẽ gốc bằng code, nội dung do kịch bản cấp).
// CHỮ = tên loài/tiêu đề; THẺ = "Đặc điểm | mô tả" (tối đa 4); SỐ = số liệu lớn.
// HÌNH: gioi-thieu | dac-diem | nguy-co | hoi-phuc
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#F7EFDC";
const CHINH = MAU_CHINH || "#22301F";
const NHAN = MAU_NHAN || "#E4572E";
const XANH = "#2E7D5B";

function veLoai(x, y, s, lt, alpha, mauThan) {
  // Thú bốn chân cách điệu gốc: thân, đầu, tai, đuôi cong, chân bước nhẹ.
  const bob = Math.sin(lt * 2.4) * 5 * s;
  c.save(); c.globalAlpha = alpha; c.fillStyle = mauThan;
  c.beginPath(); c.ellipse(x, y - 96 * s + bob, 128 * s, 66 * s, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(x + 132 * s, y - 142 * s + bob, 52 * s, 44 * s, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(x + 104 * s, y - 178 * s + bob);
  c.lineTo(x + 92 * s, y - 224 * s + bob); c.lineTo(x + 128 * s, y - 188 * s + bob); c.fill();
  c.beginPath(); c.moveTo(x + 142 * s, y - 182 * s + bob);
  c.lineTo(x + 146 * s, y - 228 * s + bob); c.lineTo(x + 168 * s, y - 186 * s + bob); c.fill();
  c.strokeStyle = mauThan; c.lineWidth = 17 * s; c.lineCap = "round";
  c.beginPath(); c.moveTo(x - 122 * s, y - 118 * s + bob);
  c.quadraticCurveTo(x - 188 * s, y - 160 * s + bob, x - 176 * s, y - 226 * s + Math.sin(lt * 3) * 10 * s);
  c.stroke();
  for (let i = 0; i < 4; i++) {
    const lx = x + (i < 2 ? -82 : 78) * s + (i % 2) * 34 * s;
    c.beginPath(); c.moveTo(lx, y - 48 * s + bob);
    c.lineTo(lx + Math.sin(lt * 2.4 + i * 1.6) * 12 * s, y); c.stroke();
  }
  // Vệt lưng nhấn (đặc điểm nhận diện cách điệu).
  c.strokeStyle = NHAN; c.lineWidth = 10 * s;
  c.beginPath(); c.moveTo(x - 96 * s, y - 150 * s + bob);
  c.quadraticCurveTo(x, y - 172 * s + bob, x + 96 * s, y - 148 * s + bob); c.stroke();
  c.restore();
  hinhTron(x + 150 * s, y - 150 * s + bob, 7 * s, "#FFFFFF", alpha);
  hinhTron(x + 178 * s, y - 128 * s + bob, 8 * s, "#22301F", alpha);
}
function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#DCE8C8", 0.7), mauMo(CHINH, 0.05));
  const safe = st.safe;
  const beat = canh.hinh || "gioi-thieu";
  let y = veTieuDe(canh.chu || "", lt, alpha, { mau: CHINH, mauGach: NHAN, can: "center" });
  const tamY = y + (st.isPortrait ? 330 : 250);
  // Vòng tròn sân khấu + mặt đất.
  hinhTron(safe.x + safe.w / 2, tamY - 60, st.isPortrait ? 300 : 230,
    mauMo(XANH, 0.14), alpha);
  c.save(); c.globalAlpha = alpha; c.fillStyle = mauMo(XANH, 0.3);
  c.beginPath(); c.ellipse(safe.x + safe.w / 2, tamY + 96, safe.w * 0.42, 42, 0, 0, Math.PI * 2);
  c.fill(); c.restore();
  const mauThan = beat === "nguy-co" ? "#8A7B68" : "#B07B45";
  veLoai(safe.x + safe.w / 2, tamY + 92, st.isPortrait ? 1.25 : 0.95, lt, alpha, mauThan);
  if (beat === "nguy-co" || beat === "hoi-phuc") {
    const mau = beat === "nguy-co" ? NHAN : XANH;
    const chu = beat === "nguy-co" ? "NGUY CƠ" : "ĐANG HỒI PHỤC";
    const p = vao(lt, 0.35, 0.45);
    c.save(); c.translate(safe.x + safe.w / 2, tamY - 252); c.rotate(-0.06);
    c.globalAlpha = alpha * clamp(p, 0, 1);
    const rong = doRong(chu, 44, 800) + 64;
    vienHop(-rong / 2, -38, rong, 76, 14, mau, 6, 1);
    st.drawText(chu, 0, 2, {
      size: 44, weight: 800, family: FONT, color: mau, align: "center",
      baseline: "middle", alpha: 1,
    });
    c.restore();
  }
  let yDuoi = tamY + 150;
  if (canh.so) {
    const dem = canh.so.giaTri * ease(clamp(lt / 1.4, 0, 1));
    st.drawText(dinhDangSo(dem) + (canh.so.donVi ? " " + canh.so.donVi : ""),
      safe.x + safe.w / 2, yDuoi, {
        size: 84, weight: 800, family: FONT, color: NHAN, align: "center",
        baseline: "top", alpha: alpha,
      });
    if (canh.so.nhan) st.drawText(canh.so.nhan, safe.x + safe.w / 2, yDuoi + 98, {
      size: 32, weight: 600, family: FONT, color: CHINH, align: "center",
      baseline: "top", alpha: alpha, maxWidth: safe.w,
    });
    yDuoi += 160;
  }
  const the = (canh.the || []).slice(0, 4);
  const caoThe = 118, khe = 20;
  the.forEach(function (t, i) {
    const p = tachHai(t);
    const yy = yDuoi + i * (caoThe + khe);
    if (yy + caoThe > safe.y + safe.h - 30) return;
    const tien = vao(lt, 0.3 + i * 0.28, 0.5);
    apDungVao(tien, safe.x + safe.w / 2, yy + caoThe / 2, i % 2 ? 1 : -1, 110);
    hop(safe.x, yy, safe.w, caoThe, 24, "#FFFFFF", alpha * 0.92);
    vienHop(safe.x, yy, safe.w, caoThe, 24, mauMo(CHINH, 0.2), 3, alpha);
    hinhTron(safe.x + 58, yy + caoThe / 2, 34, i % 2 ? XANH : NHAN, alpha);
    st.drawText(String(i + 1), safe.x + 58, yy + caoThe / 2 + 2, {
      size: 36, weight: 800, family: FONT, color: "#FFFFFF", align: "center",
      baseline: "middle", alpha: alpha,
    });
    st.drawText(p[0], safe.x + 118, yy + 18, {
      size: chonCo(p[0], 40, 30, 800, safe.w - 150, 1), weight: 800, family: FONT,
      color: CHINH, align: "left", baseline: "top", alpha: alpha, maxWidth: safe.w - 150,
    });
    if (p[1]) veChuDong(p[1], safe.x + 118, yy + 66, {
      co: 30, dam: 600, mau: phaMau(CHINH, NEN, 0.3), rong: safe.w - 150,
      maxDong: 1, alpha: alpha,
    });
    c.restore();
  });
  veNguon(canh, alpha, CHINH, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "ho-so-loai",
    tenMacDinh: "Hồ sơ loài",
    nen: "#F7EFDC",
    maVe: MA_VE,
  });
}
