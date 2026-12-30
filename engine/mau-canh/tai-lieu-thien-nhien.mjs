// Mẫu cảnh "tai-lieu-thien-nhien": tài liệu thiên nhiên điện ảnh cách điệu
// (kỹ thuật học từ reel mẫu tham khảo: mở cảnh rừng, đặc điểm loài, bản đồ vùng
// sống, đe dọa, kêu gọi bảo vệ; hình vẽ gốc bằng code, không giả ảnh thật).
// CHỮ = tiêu đề; THẺ = thẻ sự thật "Nhãn | nội dung" (tối đa 3).
// HÌNH: mo-dau | noi-song | de-doa | keu-goi
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#0B2418";
const CHINH = MAU_CHINH || "#F2F7E9";
const NHAN = MAU_NHAN || "#FFD166";
const DO = "#E4572E";

function veHangCay(yDay, cao, mau, dich, alpha) {
  c.save(); c.globalAlpha = alpha; c.fillStyle = mau;
  for (let i = -1; i < 9; i++) {
    const x = i * (st.W / 7) + dich;
    const h = cao * (0.75 + ((i * 37) % 10) / 22);
    c.fillRect(x - 9, yDay - h * 0.42, 18, h * 0.42);
    c.beginPath(); c.moveTo(x - h * 0.3, yDay - h * 0.36);
    c.lineTo(x, yDay - h); c.lineTo(x + h * 0.3, yDay - h * 0.36); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x - h * 0.24, yDay - h * 0.58);
    c.lineTo(x, yDay - h * 1.08); c.lineTo(x + h * 0.24, yDay - h * 0.58); c.closePath(); c.fill();
  }
  c.restore();
}
function veThu(x, y, s, lt, alpha) {
  // Thú rừng có sừng thẳng cách điệu gốc, đứng yên nhìn camera.
  const tho = Math.sin(lt * 1.6) * 3 * s;
  c.save(); c.globalAlpha = alpha; c.fillStyle = "#4A3524";
  c.beginPath(); c.ellipse(x, y - 120 * s + tho, 118 * s, 72 * s, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(x + 118 * s, y - 196 * s + tho, 46 * s, 58 * s, 0.25, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "#2E2015"; c.lineWidth = 15 * s; c.lineCap = "round";
  [[-78, 0], [-42, 0], [66, 0], [98, 0]].forEach(function (d) {
    c.beginPath(); c.moveTo(x + d[0] * s, y - 62 * s); c.lineTo(x + d[0] * s, y); c.stroke();
  });
  c.strokeStyle = "#E8DCC4"; c.lineWidth = 9 * s;
  c.beginPath(); c.moveTo(x + 102 * s, y - 244 * s + tho); c.lineTo(x + 92 * s, y - 352 * s + tho); c.stroke();
  c.beginPath(); c.moveTo(x + 136 * s, y - 246 * s + tho); c.lineTo(x + 140 * s, y - 356 * s + tho); c.stroke();
  c.fillStyle = "#F2EAD8";
  c.beginPath(); c.ellipse(x + 140 * s, y - 176 * s + tho, 20 * s, 30 * s, 0.2, 0, Math.PI * 2); c.fill();
  c.restore();
  hinhTron(x + 128 * s, y - 208 * s + tho, 6 * s, "#14100B", alpha);
}
function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#1E5C40", 0.55));
  const safe = st.safe;
  const beat = canh.hinh || "mo-dau";
  // Tia nắng xiên + hạt sáng.
  c.save(); c.globalAlpha = alpha * 0.13; c.fillStyle = NHAN;
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.moveTo(st.W * (0.55 + i * 0.16), 0); c.lineTo(st.W * (0.72 + i * 0.16), 0);
    c.lineTo(st.W * (0.3 + i * 0.16), st.H * 0.8); c.lineTo(st.W * (0.14 + i * 0.16), st.H * 0.8);
    c.closePath(); c.fill();
  }
  c.restore();
  for (let i = 0; i < 26; i++) {
    const hx = ((i * 149 + lt * 14) % 100) / 100 * st.W;
    const hy = ((i * 83) % 70) / 100 * st.H + Math.sin(lt + i) * 12;
    hinhTron(hx, hy, 3, NHAN, alpha * 0.5);
  }
  const zoom = 1 + 0.06 * ease(clamp(lt / Math.max(1, canh.thoiLuong), 0, 1));
  const matDat = st.H * (st.isPortrait ? 0.74 : 0.82);
  veHangCay(matDat, st.H * 0.34, phaMau(NEN, "#2E7D5B", 0.35), -lt * 6, alpha);
  veHangCay(matDat + 30, st.H * 0.42, phaMau(NEN, "#1E5C40", 0.6), -lt * 12, alpha);
  hop(0, matDat, st.W, st.H - matDat, 0, phaMau(NEN, "#123524", 0.8), alpha);
  veThu(st.W / 2, matDat + 44, (st.isPortrait ? 1.35 : 1.05) * zoom, lt, alpha);
  veHangCay(st.H + 10, st.H * 0.3, "#071A10", -lt * 22, alpha * 0.9);
  if (beat === "de-doa") {
    // Vòng bẫy cách điệu + viền đỏ cảnh báo.
    const p = vao(lt, 0.3, 0.5);
    c.save(); c.globalAlpha = alpha * clamp(p, 0, 1);
    c.strokeStyle = DO; c.lineWidth = 10;
    c.beginPath(); c.ellipse(st.W / 2 + 190, matDat + 52, 92, 30, 0, 0, Math.PI * 2); c.stroke();
    c.restore();
    vienHop(14, 14, st.W - 28, st.H - 28, 30, mauMo(DO, 0.65), 8, alpha * clamp(p, 0, 1));
  }
  // Tiêu đề kiểu tài liệu ở trên, gạch vàng.
  let y = veTieuDe(canh.chu || "", lt, alpha, { mau: CHINH, mauGach: NHAN, can: "center" });
  const the = (canh.the || []).slice(0, 3);
  the.forEach(function (t, i) {
    const p = tachHai(t);
    const yy = y + 22 + i * 104;
    const tien = vao(lt, 0.35 + i * 0.3, 0.5);
    apDungVao(tien, safe.x + safe.w / 2, yy + 42, -1, 100);
    hop(safe.x, yy, safe.w, 84, 20, mauMo("#000000", 0.48), alpha);
    hop(safe.x, yy, 10, 84, 5, beat === "de-doa" ? DO : NHAN, alpha);
    st.drawText(p[0] + (p[1] ? ": " : ""), safe.x + 34, yy + 16, {
      size: 34, weight: 800, family: FONT, color: NHAN, align: "left",
      baseline: "top", alpha: alpha, maxWidth: safe.w - 64,
    });
    if (p[1]) veChuDong(p[1], safe.x + 34 + doRong(p[0] + ": ", 34, 800), yy + 18, {
      co: 32, dam: 600, mau: CHINH, rong: safe.w - 90 - doRong(p[0], 34, 800),
      maxDong: 2, alpha: alpha, caoDong: 40,
    });
    c.restore();
  });
  if (beat === "keu-goi") {
    const p = vao(lt, 0.45, 0.5);
    const yy = safe.y + safe.h - 132;
    apDungVao(p, safe.x + safe.w / 2, yy + 48, -1, 90);
    hop(safe.x, yy, safe.w, 96, 24, NHAN, alpha);
    veChuDong("Giữ rừng là giữ cơ hội sống cho loài này",
      safe.x + safe.w / 2, yy + 18, {
        co: 36, dam: 800, mau: NEN, can: "center", rong: safe.w - 56,
        maxDong: 2, alpha: alpha, caoDong: 44,
      });
    c.restore();
  }
  veNguon(canh, alpha, CHINH, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "tai-lieu-thien-nhien",
    tenMacDinh: "Tài liệu thiên nhiên",
    nen: "#0B2418",
    maVe: MA_VE,
  });
}
