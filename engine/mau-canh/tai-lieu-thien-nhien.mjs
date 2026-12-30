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

function veHangCay(yDay, cao, mau, dich, alpha, hat) {
  c.save(); c.globalAlpha = alpha; c.fillStyle = mau;
  for (let i = -1; i < 10; i++) {
    const x = i * (st.W / 7.5) + dich + bam(i * 13 + (hat || 0)) * 40;
    const h = cao * (0.72 + bam(i * 37 + (hat || 0) * 7) * 0.5);
    const rong = h * (0.26 + bam(i * 7 + (hat || 0)) * 0.1);
    c.fillRect(x - 8, yDay - h * 0.4, 16, h * 0.4);
    // Tán thông ba tầng chồng nhau, lệch nhẹ cho tự nhiên.
    [[0.36, 1], [0.58, 0.8], [0.78, 0.58]].forEach(function (tang, ti) {
      const ty = yDay - h * tang[0];
      const tr = rong * tang[1];
      const lech = Math.sin(i * 2.1 + ti) * 6;
      c.beginPath();
      c.moveTo(x - tr + lech, ty);
      c.quadraticCurveTo(x - tr * 0.4, ty - h * 0.16, x + lech, ty - h * 0.3);
      c.quadraticCurveTo(x + tr * 0.4, ty - h * 0.16, x + tr + lech, ty);
      c.quadraticCurveTo(x, ty + h * 0.05, x - tr + lech, ty);
      c.fill();
    });
  }
  c.restore();
}
function veCayLon(x, yDay, cao, mau, alpha, huong) {
  // Cây tiền cảnh đóng khung hai mép: thân cong, tán lá nhiều cụm, dây leo.
  c.save(); c.globalAlpha = alpha;
  c.strokeStyle = mau; c.lineCap = "round";
  c.lineWidth = cao * 0.055;
  c.beginPath(); c.moveTo(x, yDay);
  c.quadraticCurveTo(x + huong * cao * 0.06, yDay - cao * 0.55, x + huong * cao * 0.16, yDay - cao);
  c.stroke();
  c.lineWidth = cao * 0.03;
  [[0.55, 0.34], [0.75, 0.42], [0.92, 0.3]].forEach(function (nhanh) {
    const bx = x + huong * cao * 0.1, by = yDay - cao * nhanh[0];
    c.beginPath(); c.moveTo(bx, by);
    c.quadraticCurveTo(bx + huong * cao * nhanh[1] * 0.6, by - cao * 0.1,
      bx + huong * cao * nhanh[1], by - cao * 0.16);
    c.stroke();
  });
  c.fillStyle = mau;
  for (let i = 0; i < 9; i++) {
    const gx = x + huong * (cao * 0.04 + bam(i * 17 + x) * cao * 0.26);
    const gy = yDay - cao * (0.78 + bam(i * 23 + x) * 0.3);
    const r = cao * (0.07 + bam(i * 11) * 0.06);
    c.beginPath(); c.ellipse(gx, gy, r * 1.25, r * 0.8, bam(i) * 0.8, 0, Math.PI * 2); c.fill();
  }
  // Dây leo buông + lá nhỏ.
  c.strokeStyle = mau; c.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    const vx = x + huong * cao * (0.22 + i * 0.13);
    const vy = yDay - cao * 0.86;
    c.beginPath(); c.moveTo(vx, vy);
    c.quadraticCurveTo(vx + Math.sin(i * 2) * 16, vy + cao * 0.18, vx + 8, vy + cao * 0.34);
    c.stroke();
  }
  c.restore();
}
function veChim(lt, alpha, mau) {
  // Đàn chim xa: hai cánh vỗ nhịp, bay ngang chậm xác định.
  c.save(); c.strokeStyle = mau; c.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    const toc = 26 + bam(i * 7) * 22;
    const x = ((bam(i * 31 + 2) * (st.W + 360) + lt * toc) % (st.W + 360)) - 180;
    const y = st.H * (0.16 + bam(i * 41) * 0.2) + Math.sin(lt * 0.9 + i * 2) * 14;
    const s = 15 + bam(i * 13) * 13;
    const vo = Math.sin(lt * 7 + i * 1.8) * s * 0.55;
    c.globalAlpha = alpha * (0.5 + bam(i * 3) * 0.45);
    c.lineWidth = 4.5;
    c.beginPath();
    c.moveTo(x - s, y - vo);
    c.quadraticCurveTo(x - s * 0.4, y + s * 0.28, x, y);
    c.quadraticCurveTo(x + s * 0.4, y + s * 0.28, x + s, y - vo);
    c.stroke();
  }
  c.restore();
}
function veCo(yDay, alpha, mau, lt) {
  // Cỏ tiền cảnh đung đưa + hoa dại chấm sáng.
  c.save(); c.globalAlpha = alpha; c.strokeStyle = mau; c.lineCap = "round";
  for (let i = 0; i < 90; i++) {
    const x = bam(i * 19 + 4) * st.W;
    const h = 34 + bam(i * 29) * 74;
    const nghieng = Math.sin(lt * 1.7 + i * 0.9) * 9;
    c.lineWidth = 4 + bam(i * 7) * 3;
    c.beginPath(); c.moveTo(x, yDay + 8);
    c.quadraticCurveTo(x + nghieng * 0.4, yDay - h * 0.6, x + nghieng, yDay - h);
    c.stroke();
    if (i % 9 === 0) {
      c.fillStyle = NHAN;
      c.beginPath(); c.arc(x + nghieng, yDay - h - 5, 5.5, 0, Math.PI * 2); c.fill();
    }
  }
  c.restore();
}
function veThu(x, y, s, lt, alpha) {
  // Thú rừng có sừng thẳng cách điệu gốc: bóng đổ, viền sáng lưng, vệt mặt,
  // tai, đuôi, móng; thở nhẹ + tai giật nhịp xác định.
  const tho = Math.sin(lt * 1.6) * 3 * s;
  c.save(); c.globalAlpha = alpha * 0.4; c.fillStyle = "#000000";
  c.beginPath(); c.ellipse(x + 10 * s, y + 12 * s, 165 * s, 24 * s, 0, 0, Math.PI * 2);
  c.fill(); c.restore();
  quangSang(x + 30 * s, y - 150 * s, 300 * s, NHAN, alpha * 0.35);
  c.save(); c.globalAlpha = alpha;
  // Đuôi cong.
  c.strokeStyle = "#3A2818"; c.lineWidth = 15 * s; c.lineCap = "round";
  c.beginPath(); c.moveTo(x - 112 * s, y - 142 * s + tho);
  c.quadraticCurveTo(x - 162 * s, y - 120 * s + tho, x - 150 * s, y - 62 * s + Math.sin(lt * 2.6) * 8 * s);
  c.stroke();
  // Chân sau/trước hai lớp đậm nhạt.
  [[-84, "#33241A"], [58, "#33241A"], [-46, "#4A3524"], [96, "#4A3524"]].forEach(function (d) {
    c.strokeStyle = d[1]; c.lineWidth = 19 * s;
    c.beginPath(); c.moveTo(x + d[0] * s, y - 66 * s);
    c.lineTo(x + d[0] * s + Math.sin(lt * 1.6 + d[0]) * 2 * s, y - 6 * s); c.stroke();
    c.fillStyle = "#241809";
    c.beginPath(); c.ellipse(x + d[0] * s + 6 * s, y - 3 * s, 15 * s, 7 * s, 0, 0, Math.PI * 2); c.fill();
  });
  // Thân chuyển sắc + bụng sáng.
  const gThan = c.createLinearGradient(x, y - 210 * s, x, y - 40 * s);
  gThan.addColorStop(0, "#6B4A2E"); gThan.addColorStop(0.55, "#4A3524"); gThan.addColorStop(1, "#2E2015");
  c.fillStyle = gThan;
  c.beginPath(); c.ellipse(x, y - 122 * s + tho, 122 * s, 74 * s, -0.04, 0, Math.PI * 2); c.fill();
  c.fillStyle = "rgba(242,234,216,0.20)";
  c.beginPath(); c.ellipse(x - 6 * s, y - 82 * s + tho, 92 * s, 40 * s, 0, 0, Math.PI * 2); c.fill();
  // Đốm lưng mờ + viền sáng nắng trên sống lưng.
  c.fillStyle = "rgba(242,234,216,0.16)";
  for (let i = 0; i < 7; i++) {
    c.beginPath();
    c.ellipse(x + (-84 + i * 27) * s, y - (150 + bam(i * 9) * 26) * s + tho,
      13 * s, 8 * s, 0.4, 0, Math.PI * 2);
    c.fill();
  }
  c.strokeStyle = NHAN; c.globalAlpha = alpha * 0.75; c.lineWidth = 5 * s;
  c.beginPath();
  c.moveTo(x - 108 * s, y - 152 * s + tho);
  c.quadraticCurveTo(x, y - 204 * s + tho, x + 104 * s, y - 168 * s + tho);
  c.stroke();
  c.globalAlpha = alpha;
  // Cổ + đầu + mõm.
  c.fillStyle = "#4A3524";
  c.beginPath(); c.ellipse(x + 112 * s, y - 176 * s + tho, 52 * s, 66 * s, 0.35, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(x + 146 * s, y - 204 * s + tho, 46 * s, 54 * s, 0.28, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#5C4128";
  c.beginPath(); c.ellipse(x + 176 * s, y - 176 * s + tho, 30 * s, 24 * s, 0.3, 0, Math.PI * 2); c.fill();
  // Tai giật nhẹ.
  const giat = Math.max(0, Math.sin(lt * 2.2)) > 0.96 ? 0.3 : 0;
  c.fillStyle = "#3A2818";
  c.beginPath(); c.ellipse(x + 112 * s, y - 232 * s + tho, 24 * s, 12 * s, -0.7 + giat, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#C9A186";
  c.beginPath(); c.ellipse(x + 112 * s, y - 232 * s + tho, 13 * s, 6 * s, -0.7 + giat, 0, Math.PI * 2); c.fill();
  // Sừng thẳng song song có đốt.
  c.strokeStyle = "#E8DCC4"; c.lineWidth = 9 * s;
  [[104, 94], [140, 146]].forEach(function (sg) {
    c.beginPath(); c.moveTo(x + sg[0] * s, y - 246 * s + tho);
    c.lineTo(x + sg[1] * s, y - 358 * s + tho); c.stroke();
    c.strokeStyle = "rgba(120,96,64,0.65)"; c.lineWidth = 3.5 * s;
    for (let k = 1; k < 5; k++) {
      const u = k / 5;
      const px = x + (sg[0] + (sg[1] - sg[0]) * u) * s;
      const py = y - (246 + 112 * u) * s + tho;
      c.beginPath(); c.moveTo(px - 6 * s, py); c.lineTo(px + 6 * s, py - 3 * s); c.stroke();
    }
    c.strokeStyle = "#E8DCC4"; c.lineWidth = 9 * s;
  });
  // Vệt trắng mặt (đặc điểm nhận diện) + mũi + mắt có điểm sáng.
  c.fillStyle = "#F2EAD8";
  c.beginPath(); c.ellipse(x + 162 * s, y - 190 * s + tho, 19 * s, 34 * s, 0.22, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#241809";
  c.beginPath(); c.ellipse(x + 194 * s, y - 172 * s + tho, 9 * s, 7 * s, 0.3, 0, Math.PI * 2); c.fill();
  c.restore();
  hinhTron(x + 148 * s, y - 216 * s + tho, 7 * s, "#14100B", alpha);
  hinhTron(x + 150.5 * s, y - 218.5 * s + tho, 2.4 * s, "#FFFFFF", alpha);
  // Hơi thở mờ nhịp chậm.
  const thoU = (lt * 0.45) % 1;
  hinhTron(x + (206 + thoU * 34) * s, y - (168 + thoU * 16) * s + tho,
    (5 + thoU * 13) * s, "#FFFFFF", alpha * 0.14 * (1 - thoU));
}
function veCanh(canh, idx, lt, alpha) {
  const safe = st.safe;
  const beat = canh.hinh || "mo-dau";
  const nguy = beat === "de-doa";
  const sang = beat === "keu-goi";
  nenMau(phaMau(NEN, "#000000", nguy ? 0.25 : 0), phaMau(NEN, sang ? "#7A5A1E" : "#1E5C40", sang ? 0.5 : 0.55));
  const matDat = st.H * (st.isPortrait ? 0.74 : 0.82);
  // Mặt trời/trăng + quầng sáng; cảnh kêu gọi nắng lên mạnh hơn.
  const matTroiX = st.W * 0.76, matTroiY = st.H * (sang ? 0.3 : 0.2);
  quangSang(matTroiX, matTroiY, sang ? 460 : 340, NHAN, alpha * (sang ? 0.95 : 0.7));
  hinhTron(matTroiX, matTroiY, sang ? 64 : 48, NHAN, alpha * 0.95);
  hinhTron(matTroiX, matTroiY, sang ? 50 : 38, "#FFF6DC", alpha * 0.95);
  mayTroi(lt, mauMo(CHINH, 0.16), alpha);
  veChim(lt, alpha, mauMo(CHINH, 0.85));
  hatBay(lt, 34, NHAN, alpha * 0.8, 3.6); // đom đóm / bụi nắng
  mayQuayTroi(lt, alpha, 0.7);
  // Đồi lớp sâu + sương giữa các lớp cây.
  lopSau(lt, phaMau(NEN, "#2E7D5B", 0.3), phaMau(NEN, "#1E5C40", 0.45),
    phaMau(NEN, "#123524", 0.7), alpha * 0.85, matDat + 40);
  // Tia nắng xiên qua tán.
  c.save(); c.globalAlpha = alpha * (sang ? 0.2 : 0.13); c.fillStyle = NHAN;
  for (let i = 0; i < 4; i++) {
    c.beginPath();
    c.moveTo(st.W * (0.5 + i * 0.15), 0); c.lineTo(st.W * (0.64 + i * 0.15), 0);
    c.lineTo(st.W * (0.22 + i * 0.15), st.H * 0.82); c.lineTo(st.W * (0.09 + i * 0.15), st.H * 0.82);
    c.closePath(); c.fill();
  }
  c.restore();
  const zoom = 1 + 0.07 * ease(clamp(lt / Math.max(1, canh.thoiLuong), 0, 1));
  veHangCay(matDat, st.H * 0.34, phaMau(NEN, "#2E7D5B", 0.35), -lt * 6, alpha, 1);
  hop(0, matDat - 66, st.W, 92, 0, mauMo(CHINH, 0.10), alpha); // dải sương
  veHangCay(matDat + 30, st.H * 0.42, phaMau(NEN, "#1E5C40", 0.6), -lt * 12, alpha, 2);
  hop(0, matDat, st.W, st.H - matDat, 0, phaMau(NEN, "#123524", 0.85), alpha);
  // Vệt sáng mặt đất nơi thú đứng.
  c.save(); c.globalAlpha = alpha * 0.35; c.fillStyle = NHAN;
  c.beginPath(); c.ellipse(st.W / 2, matDat + 58, st.W * 0.34, 46, 0, 0, Math.PI * 2);
  c.fill(); c.restore();
  if (beat === "noi-song") {
    // Vòng vùng sống đứt nét + ghim vị trí quanh thú.
    c.save(); c.globalAlpha = alpha * 0.8; c.strokeStyle = NHAN;
    c.lineWidth = 4; c.setLineDash([14, 11]); c.lineDashOffset = -lt * 26;
    c.beginPath(); c.ellipse(st.W / 2, matDat + 30, st.W * 0.4, 118, 0, 0, Math.PI * 2);
    c.stroke(); c.restore();
    vongXung(st.W * 0.82, matDat - 190, lt, NHAN, alpha * 0.8, 86);
    bieuTuong("ghim", st.W * 0.82, matDat - 196, 40, NHAN, alpha, lt);
  }
  veThu(st.W / 2, matDat + 44, (st.isPortrait ? 1.35 : 1.05) * zoom, lt, alpha);
  veHangCay(st.H + 30, st.H * 0.19, "#071A10", -lt * 22, alpha * 0.92, 3);
  veCayLon(-150, st.H + 20, st.H * 0.44, "#05140C", alpha * 0.95, 1);
  veCayLon(st.W + 150, st.H + 20, st.H * 0.4, "#05140C", alpha * 0.95, -1);
  veCo(st.H - 6, alpha * 0.9, "#0A2A18", lt);
  c.restore(); // hết mayQuayTroi
  if (nguy) {
    const p = vao(lt, 0.3, 0.5);
    quangSang(st.W / 2 + 190, matDat + 40, 240, DO, alpha * clamp(p, 0, 1) * 0.7);
    c.save(); c.globalAlpha = alpha * clamp(p, 0, 1);
    c.strokeStyle = DO; c.lineWidth = 10;
    c.beginPath(); c.ellipse(st.W / 2 + 190, matDat + 52, 92, 30, 0, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 5;
    for (let i = 0; i < 9; i++) {
      const goc = i / 9 * Math.PI * 2;
      const tx = st.W / 2 + 190 + Math.cos(goc) * 92;
      const ty = matDat + 52 + Math.sin(goc) * 30;
      c.beginPath(); c.moveTo(tx, ty);
      c.lineTo(tx - Math.cos(goc) * 20, ty - 22); c.stroke();
    }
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
    // Thẻ kính: nền tối trong, viền sáng mảnh, vệt sáng quét, biểu tượng.
    hop(safe.x, yy, safe.w, 84, 20, mauMo("#000000", 0.5), alpha);
    vienHop(safe.x, yy, safe.w, 84, 20, mauMo(CHINH, 0.4), 2.5, alpha);
    hop(safe.x, yy, 10, 84, 5, nguy ? DO : NHAN, alpha);
    bieuTuong(bieuTuongTheoChu(p[0] + " " + (p[1] || "")), safe.x + 58, yy + 42, 23,
      nguy ? DO : NHAN, alpha, lt);
    st.drawText(p[0] + (p[1] ? ": " : ""), safe.x + 100, yy + 16, {
      size: 34, weight: 800, family: FONT, color: NHAN, align: "left",
      baseline: "top", alpha: alpha, maxWidth: safe.w - 130,
    });
    if (p[1]) veChuDong(p[1], safe.x + 100 + doRong(p[0] + ": ", 34, 800), yy + 18, {
      co: 32, dam: 600, mau: CHINH, rong: safe.w - 156 - doRong(p[0], 34, 800),
      maxDong: 2, alpha: alpha, caoDong: 40,
    });
    vetSang(safe.x, yy, safe.w, 84, 20, clamp((lt - 0.6 - i * 0.3) / 1.1, 0, 1), alpha);
    c.restore();
  });
  if (sang) {
    const p = vao(lt, 0.45, 0.5);
    const yy = safe.y + safe.h - 132;
    apDungVao(p, safe.x + safe.w / 2, yy + 48, -1, 90);
    hop(safe.x + 8, yy + 10, safe.w, 96, 24, mauMo("#000000", 0.35), alpha);
    hop(safe.x, yy, safe.w, 96, 24, NHAN, alpha);
    bieuTuong("la", safe.x + 58, yy + 48, 27, NEN, alpha, lt);
    veChuDong("Giữ rừng là giữ cơ hội sống cho loài này",
      safe.x + safe.w / 2 + 26, yy + 18, {
        co: 36, dam: 800, mau: NEN, can: "center", rong: safe.w - 150,
        maxDong: 2, alpha: alpha, caoDong: 44,
      });
    vetSang(safe.x, yy, safe.w, 96, 24, clamp((lt - 0.8) / 1.2, 0, 1), alpha);
    c.restore();
    phaoGiay(st.W / 2, yy - 30, clamp((lt - 0.7) / 1.6, 0, 1), alpha * 0.8,
      [NHAN, "#7BC47F", "#F2F7E9", DO]);
  }
  // Viền điện ảnh: tối góc + thanh letterbox mỏng ngoài vùng an toàn.
  toiGoc(alpha * 0.9);
  hop(0, 0, st.W, 44, 0, mauMo("#000000", 0.55), alpha);
  hop(0, st.H - 44, st.W, 44, 0, mauMo("#000000", 0.55), alpha);
  hatGiay(alpha * 0.16, lt);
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
