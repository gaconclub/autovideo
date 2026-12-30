// Mẫu cảnh "lia-chi-tiet": lia máy chậm dọc chi tiết kiến trúc/thủ công
// (kỹ thuật học từ reel mẫu tham khảo: máy đi lên chậm, cận hoa văn, trần chạm,
// lời dẫn nhấn độ tinh xảo; hoa văn vẽ gốc bằng code).
// CHỮ = nhận định chính; THẺ = chú thích chi tiết "Chi tiết | ghi chú".
// HÌNH: lia-len | can-canh | tran | ket-luan
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#BFD9E2";
const CHINH = MAU_CHINH || "#2A2118";
const NHAN = MAU_NHAN || "#B45309";
const DA = "#C9AE8C", DA_DAM = "#8A6B48", DA_SANG = "#E4D2AE";

function veHoaVan(x, y, r, lt, alpha) {
  // Hoa đá nhiều lớp: vòng ngoài, cánh sen, cánh nhỏ, nhụy + chấm khắc.
  c.save(); c.globalAlpha = alpha;
  quangSang(x, y, r * 1.5, NHAN, alpha * 0.28);
  c.strokeStyle = DA_DAM; c.lineWidth = 5;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  c.lineWidth = 2.5;
  c.beginPath(); c.arc(x, y, r * 0.88, 0, Math.PI * 2); c.stroke();
  for (let k = 0; k < 24; k++) {
    const goc = k / 24 * Math.PI * 2;
    c.fillStyle = DA_DAM;
    c.beginPath();
    c.arc(x + Math.cos(goc) * r * 0.94, y + Math.sin(goc) * r * 0.94, 3.2, 0, Math.PI * 2);
    c.fill();
  }
  for (let k = 0; k < 8; k++) {
    const goc = k / 8 * Math.PI * 2 + lt * 0.05;
    c.strokeStyle = DA_DAM; c.lineWidth = 4.5;
    c.beginPath();
    c.ellipse(x + Math.cos(goc) * r * 0.58, y + Math.sin(goc) * r * 0.58,
      r * 0.34, r * 0.17, goc, 0, Math.PI * 2);
    c.stroke();
    c.fillStyle = mauMo(NHAN, 0.28);
    c.beginPath();
    c.ellipse(x + Math.cos(goc) * r * 0.58, y + Math.sin(goc) * r * 0.58,
      r * 0.24, r * 0.1, goc, 0, Math.PI * 2);
    c.fill();
    const goc2 = goc + Math.PI / 8;
    c.strokeStyle = mauMo(DA_DAM, 0.75); c.lineWidth = 3;
    c.beginPath();
    c.ellipse(x + Math.cos(goc2) * r * 0.36, y + Math.sin(goc2) * r * 0.36,
      r * 0.2, r * 0.09, goc2, 0, Math.PI * 2);
    c.stroke();
  }
  c.strokeStyle = DA_DAM; c.lineWidth = 4;
  c.beginPath(); c.arc(x, y, r * 0.2, 0, Math.PI * 2); c.stroke();
  c.restore();
  hinhTron(x, y, r * 0.11, NHAN, alpha);
  hinhTron(x - r * 0.035, y - r * 0.035, r * 0.04, "#FFF3D6", alpha);
}
function veCot(x, w, yTren, yDuoi, dich, lt, alpha) {
  // Thân cột chuyển sắc đá + rãnh dọc + vết đục xác định.
  const gDa = c.createLinearGradient(x, 0, x + w, 0);
  gDa.addColorStop(0, DA_SANG); gDa.addColorStop(0.45, DA);
  gDa.addColorStop(0.82, phaMau(DA, DA_DAM, 0.45)); gDa.addColorStop(1, DA_DAM);
  c.save(); c.globalAlpha = alpha; c.fillStyle = gDa;
  c.beginPath(); c.roundRect(x, yTren, w, yDuoi - yTren, 10); c.fill();
  c.clip();
  c.strokeStyle = mauMo(DA_DAM, 0.4); c.lineWidth = 3;
  for (let i = 1; i < 7; i++) {
    const rx = x + w * i / 7;
    c.beginPath(); c.moveTo(rx, yTren); c.lineTo(rx, yDuoi); c.stroke();
  }
  for (let i = 0; i < 130; i++) {
    const px = x + bam(i * 19 + 3) * w;
    const py = yTren + bam(i * 31 + 7) * (yDuoi - yTren);
    c.globalAlpha = alpha * (0.1 + bam(i * 7) * 0.22);
    c.fillStyle = bam(i * 11) > 0.5 ? "#FFFFFF" : "#4A3517";
    c.fillRect(px, py, 3 + bam(i) * 7, 2.4);
  }
  c.globalAlpha = alpha;
  // Dải hoa văn cuộn theo chiều lia máy.
  const buoc = 190;
  const batDau = yTren - ((dich % buoc) + buoc) % buoc;
  for (let y = batDau; y < yDuoi + buoc; y += buoc) {
    hop(x + 14, y + 12, w - 28, buoc - 24, 16, mauMo(DA_SANG, 0.4), alpha);
    vienHop(x + 14, y + 12, w - 28, buoc - 24, 16, mauMo(DA_DAM, 0.45), 2.5, alpha);
    veHoaVan(x + w / 2, y + buoc / 2, Math.min(66, w * 0.3), lt, alpha);
    duongKe(x + 18, y, x + w - 18, y, mauMo(DA_DAM, 0.55), 4, alpha);
    // Lưới ô trám + chấm giữa hai bên.
    for (let j = 0; j < 3; j++) {
      const oy = y + 38 + j * 56;
      [x + 46, x + w - 46].forEach(function (ox) {
        c.save(); c.globalAlpha = alpha * 0.8; c.strokeStyle = DA_DAM; c.lineWidth = 4;
        c.beginPath(); c.moveTo(ox, oy - 23); c.lineTo(ox + 23, oy);
        c.lineTo(ox, oy + 23); c.lineTo(ox - 23, oy); c.closePath(); c.stroke();
        c.fillStyle = mauMo(NHAN, 0.5);
        c.beginPath(); c.arc(ox, oy, 5, 0, Math.PI * 2); c.fill();
        c.restore();
      });
    }
    // Dây leo khắc chạy dọc hai mép ô.
    [x + 86, x + w - 86].forEach(function (vx, vi) {
      c.save(); c.globalAlpha = alpha * 0.65; c.strokeStyle = DA_DAM; c.lineWidth = 3.5;
      c.beginPath();
      for (let yy = y + 16; yy <= y + buoc - 16; yy += 14)
        c.lineTo(vx + Math.sin((yy - y) / 26 + vi * 2) * 11, yy);
      c.stroke(); c.restore();
    });
  }
  // Ánh nắng quét dọc thân cột theo lia.
  const vetX = x + ((lt * 60) % (w + 240)) - 120;
  const gVet = c.createLinearGradient(vetX - 70, yTren, vetX + 70, yDuoi);
  gVet.addColorStop(0, "rgba(255,255,255,0)");
  gVet.addColorStop(0.5, "rgba(255,246,220,0.20)");
  gVet.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = gVet;
  c.fillRect(x, yTren, w, yDuoi - yTren);
  c.restore();
  vienHop(x, yTren, w, yDuoi - yTren, 10, mauMo(DA_DAM, 0.65), 4, alpha);
  hop(x + w - 34, yTren, 34, yDuoi - yTren, 8, mauMo("#000000", 0.16), alpha);
  hop(x, yTren, 20, yDuoi - yTren, 8, mauMo("#FFFFFF", 0.22), alpha);
}
function veKinhLup(x, y, r, lt, alpha) {
  // Kính lúp cận cảnh: trong kính là hoa văn phóng lớn, tay cầm chéo.
  c.save(); c.globalAlpha = alpha;
  c.strokeStyle = "#3A2C1C"; c.lineWidth = 22; c.lineCap = "round";
  c.beginPath(); c.moveTo(x + r * 0.68, y + r * 0.68);
  c.lineTo(x + r * 1.45, y + r * 1.45); c.stroke();
  c.shadowColor = "rgba(42,33,24,0.35)"; c.shadowBlur = 24; c.shadowOffsetY = 10;
  c.fillStyle = DA_SANG;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  c.save();
  c.beginPath(); c.arc(x, y, r - 8, 0, Math.PI * 2); c.clip();
  veHoaVan(x, y, r * 0.82, lt, alpha);
  const gKinh = c.createLinearGradient(x - r, y - r, x + r, y + r);
  gKinh.addColorStop(0, "rgba(255,255,255,0.38)");
  gKinh.addColorStop(0.45, "rgba(255,255,255,0.04)");
  gKinh.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = gKinh;
  c.fillRect(x - r, y - r, r * 2, r * 2);
  c.restore();
  c.strokeStyle = "#3A2C1C"; c.lineWidth = 13;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = NHAN; c.lineWidth = 4;
  c.beginPath(); c.arc(x, y, r - 11, 0, Math.PI * 2); c.stroke();
  c.restore();
  vongXung(x, y, lt, NHAN, alpha * 0.55, r + 56);
}
function veCanh(canh, idx, lt, alpha) {
  const beat = canh.hinh || "lia-len";
  const safe = st.safe;
  // Trời theo preset: sáng dần về phía màu chính một chút, không phá tương phản.
  nenMau(phaMau(NEN, "#FFFFFF", 0.28), phaMau(NEN, CHINH, 0.22));
  quangSang(st.W * 0.86, st.H * 0.1, 330, "#FFE9A8", alpha * 0.9);
  hinhTron(st.W * 0.86, st.H * 0.1, 50, "#FFE9A8", alpha);
  hinhTron(st.W * 0.86, st.H * 0.1, 39, "#FFF8E0", alpha);
  mayTroi(lt, mauMo("#FFFFFF", 0.5), alpha);
  hatBay(lt, 30, "#FFF3D6", alpha * 0.75, 3.4); // bụi nắng
  // Đồi + mái đền xa nhiều lớp phía sau cột.
  lopSau(lt, phaMau(NEN, DA_DAM, 0.3), phaMau(NEN, DA_DAM, 0.48),
    phaMau(NEN, DA_DAM, 0.66), alpha * 0.75, st.H * 0.9);
  c.save(); c.globalAlpha = alpha * 0.5; c.fillStyle = phaMau(NEN, DA_DAM, 0.7);
  [[0.1, 0.62, 150], [0.88, 0.58, 190]].forEach(function (den) {
    const dx = st.W * den[0], dy = st.H * den[1], dw = den[2];
    c.fillRect(dx - dw * 0.32, dy, dw * 0.64, st.H * 0.24);
    c.beginPath();
    c.moveTo(dx - dw * 0.62, dy + 8); c.lineTo(dx, dy - dw * 0.42);
    c.lineTo(dx + dw * 0.62, dy + 8); c.closePath(); c.fill();
    c.beginPath();
    c.moveTo(dx - dw * 0.44, dy - dw * 0.3); c.lineTo(dx, dy - dw * 0.62);
    c.lineTo(dx + dw * 0.44, dy - dw * 0.3); c.closePath(); c.fill();
  });
  c.restore();
  const matNuoc = st.H * (st.isPortrait ? 0.84 : 0.88);
  const dich = beat === "lia-len"
    ? ease(clamp(lt / Math.max(1, canh.thoiLuong), 0, 1)) * 560
    : beat === "can-canh" ? 560 + lt * 26 : 900;
  const rongCot = beat === "can-canh" ? safe.w * 0.78 : safe.w * 0.52;
  const xCot = st.W / 2 - rongCot / 2;
  mayQuayTroi(lt, alpha, 0.55);
  if (beat === "tran") {
    // Trần chạm: ô trần thụt cấp + hoa văn lớn + dầm ngang.
    hop(safe.x - 28, safe.y + 112, safe.w + 56, 346, 14, DA, alpha);
    vienHop(safe.x - 28, safe.y + 112, safe.w + 56, 346, 14, mauMo(DA_DAM, 0.65), 4, alpha);
    for (let i = 0; i < 3; i++) {
      const ox = safe.x + safe.w * (0.2 + i * 0.3);
      vienHop(ox - 128, safe.y + 152, 256, 266, 18, mauMo(DA_DAM, 0.55), 3.5, alpha);
      vienHop(ox - 108, safe.y + 172, 216, 226, 14, mauMo(DA_DAM, 0.4), 2.5, alpha);
      veHoaVan(ox, safe.y + 285, 96, lt, alpha);
    }
    hop(safe.x - 28, safe.y + 440, safe.w + 56, 34, 8, DA_DAM, alpha);
    for (let i = 0; i < 12; i++)
      hinhTron(safe.x + 30 + i * (safe.w - 40) / 11, safe.y + 457, 7, DA_SANG, alpha);
    veCot(xCot, rongCot, safe.y + 474, matNuoc, dich, lt, alpha);
  } else {
    veCot(xCot, rongCot, safe.y + 150, matNuoc, dich, lt, alpha);
    // Đầu cột nhiều lớp + mái che hai tầng cong đầu đao.
    hop(xCot - 30, safe.y + 128, rongCot + 60, 30, 8, DA_SANG, alpha);
    vienHop(xCot - 30, safe.y + 128, rongCot + 60, 30, 8, mauMo(DA_DAM, 0.55), 3, alpha);
    hop(xCot - 48, safe.y + 94, rongCot + 96, 40, 10, DA_DAM, alpha);
    for (let i = 0; i < 9; i++)
      veHoaVan(xCot + rongCot * (0.08 + i * 0.105), safe.y + 114, 15, lt, alpha * 0.9);
    c.save(); c.globalAlpha = alpha;
    c.fillStyle = phaMau(DA_DAM, "#000000", 0.22);
    c.beginPath();
    c.moveTo(xCot - 104, safe.y + 98);
    c.quadraticCurveTo(st.W / 2, safe.y - 6, xCot + rongCot + 104, safe.y + 98);
    c.quadraticCurveTo(st.W / 2, safe.y + 52, xCot - 104, safe.y + 98);
    c.fill();
    c.fillStyle = phaMau(DA_DAM, "#000000", 0.38);
    c.beginPath();
    c.moveTo(xCot - 62, safe.y + 52);
    c.quadraticCurveTo(st.W / 2, safe.y - 34, xCot + rongCot + 62, safe.y + 52);
    c.quadraticCurveTo(st.W / 2, safe.y + 14, xCot - 62, safe.y + 52);
    c.fill();
    c.strokeStyle = NHAN; c.lineWidth = 5; c.lineCap = "round";
    c.beginPath(); c.moveTo(st.W / 2, safe.y - 30); c.lineTo(st.W / 2, safe.y - 58); c.stroke();
    c.restore();
    hinhTron(st.W / 2, safe.y - 64, 10, NHAN, alpha);
  }
  // Bệ đá hai bậc + mặt nước gợn + bóng cột phản chiếu.
  hop(xCot - 86, matNuoc - 64, rongCot + 172, 30, 8, DA_SANG, alpha);
  hop(xCot - 70, matNuoc - 40, rongCot + 140, 44, 8, DA_DAM, alpha);
  vienHop(xCot - 70, matNuoc - 40, rongCot + 140, 44, 8, mauMo("#000000", 0.3), 3, alpha);
  const gNuoc = c.createLinearGradient(0, matNuoc, 0, st.H);
  gNuoc.addColorStop(0, "#7FB2C4"); gNuoc.addColorStop(1, "#3E6E84");
  c.save(); c.globalAlpha = alpha; c.fillStyle = gNuoc;
  c.fillRect(0, matNuoc, st.W, st.H - matNuoc);
  c.globalAlpha = alpha * 0.28; c.fillStyle = DA;
  c.beginPath();
  c.moveTo(xCot + 16, matNuoc);
  c.lineTo(xCot + rongCot - 16, matNuoc);
  c.lineTo(xCot + rongCot + 42, st.H);
  c.lineTo(xCot - 42, st.H);
  c.closePath(); c.fill();
  c.restore();
  for (let i = 0; i < 7; i++) {
    const wy = matNuoc + 26 + i * 34;
    c.save(); c.globalAlpha = alpha * (0.55 - i * 0.05);
    c.strokeStyle = "#DFF2F7"; c.lineWidth = 4;
    c.beginPath();
    for (let x = 0; x <= st.W; x += 26)
      c.lineTo(x, wy + Math.sin(x / 64 + lt * 1.8 + i) * 5);
    c.stroke(); c.restore();
    // Hoa văn phản chiếu mờ dưới nước.
    if (i % 2 === 0)
      veHoaVan(st.W / 2 + Math.sin(lt + i) * 14, wy + 12, 34 - i * 3, lt, alpha * 0.16);
  }
  // Lá tiền cảnh đóng khung góc trên.
  c.save(); c.globalAlpha = alpha * 0.85;
  [[-20, -30, 1], [st.W + 20, -20, -1]].forEach(function (gocLa) {
    for (let i = 0; i < 7; i++) {
      const lx = gocLa[0] + gocLa[2] * (30 + bam(i * 17 + gocLa[0]) * 190);
      const ly = gocLa[1] + 26 + bam(i * 23) * 150 + Math.sin(lt * 1.4 + i) * 6;
      bieuTuong("la", lx, ly, 34 + bam(i * 7) * 26, "#2E5C40", alpha * 0.8, lt + i);
    }
  });
  c.restore();
  c.restore(); // hết mayQuayTroi
  if (beat === "can-canh") {
    const p = clamp(vao(lt, 0.35, 0.55), 0, 1);
    const kx = st.W * 0.74 + Math.sin(lt * 0.6) * 26;
    const ky = st.H * 0.52 + Math.cos(lt * 0.5) * 30;
    veKinhLup(kx, ky, 132 * (0.7 + 0.3 * p), lt, alpha * p);
  }
  // Nền mờ sau tiêu đề: mái/đầu cột không đè chữ.
  if (beat !== "ket-luan" && canh.chu) {
    hop(safe.x - 18, safe.y - 14, safe.w + 36, 196, 26, mauMo(NEN, 0.78), alpha);
    vienHop(safe.x - 18, safe.y - 14, safe.w + 36, 196, 26, mauMo(DA_DAM, 0.35), 2.5, alpha);
  }
  let y = veTieuDe(beat === "ket-luan" ? "" : (canh.chu || ""), lt, alpha,
    { mau: CHINH, mauGach: NHAN, can: "center" });
  // Chú thích chi tiết kính mờ với đường chỉ gấp khúc + chấm xung.
  const the = (canh.the || []).slice(0, 3);
  the.forEach(function (t, i) {
    const p = tachHai(t);
    const yy = Math.max(y + 30, st.H * 0.34) + i * 150;
    const benTrai = i % 2 === 0;
    const tien = vao(lt, 0.35 + i * 0.35, 0.5);
    const rongThe = Math.min(372, safe.w * 0.44);
    const xThe = benTrai ? safe.x : safe.x + safe.w - rongThe;
    apDungVao(tien, xThe + rongThe / 2, yy + 52, benTrai ? -1 : 1, 90);
    hop(xThe + 7, yy + 9, rongThe, 104, 20, mauMo("#2A2118", 0.22), alpha);
    hop(xThe, yy, rongThe, 104, 20, mauMo("#FFFFFF", 0.94), alpha);
    vienHop(xThe, yy, rongThe, 104, 20, mauMo(DA_DAM, 0.55), 3, alpha);
    hop(xThe, yy, 10, 104, 5, NHAN, alpha);
    bieuTuong(bieuTuongTheoChu(p[0] + " " + (p[1] || "")),
      xThe + rongThe - 42, yy + 52, 21, NHAN, alpha * 0.9, lt);
    st.drawText(p[0], xThe + 28, yy + 14, {
      size: chonCo(p[0], 34, 26, 800, rongThe - 104, 1), weight: 800, family: FONT,
      color: CHINH, align: "left", baseline: "top", alpha: alpha, maxWidth: rongThe - 104,
    });
    if (p[1]) veChuDong(p[1], xThe + 28, yy + 56, {
      co: 27, dam: 600, mau: phaMau(CHINH, "#FFFFFF", 0.3), rong: rongThe - 104,
      maxDong: 1, alpha: alpha,
    });
    vetSang(xThe, yy, rongThe, 104, 20, clamp((lt - 0.7 - i * 0.35) / 1.1, 0, 1), alpha);
    c.restore();
    const xChi = benTrai ? xThe + rongThe : xThe;
    const xDich = st.W / 2 + (benTrai ? -52 : 52);
    const xGap = xChi + (xDich - xChi) * 0.5;
    const pp = clamp(tien, 0, 1);
    c.save(); c.globalAlpha = alpha * pp; c.strokeStyle = NHAN; c.lineWidth = 4;
    c.setLineDash([10, 8]); c.lineDashOffset = -lt * 24;
    c.beginPath();
    c.moveTo(xChi, yy + 52); c.lineTo(xGap, yy + 52); c.lineTo(xDich, yy + 52);
    c.stroke(); c.restore();
    hinhTron(xGap, yy + 52, 5, NHAN, alpha * pp);
    hinhTron(xDich, yy + 52, 10, NHAN, alpha * pp);
    hinhTron(xDich, yy + 52, 4, "#FFFFFF", alpha * pp);
    vongXung(xDich, yy + 52, lt + i * 0.4, NHAN, alpha * pp * 0.65, 48);
  });
  if (beat === "ket-luan") {
    const p = vao(lt, 0.3, 0.55);
    const yy = safe.y + safe.h - 250;
    apDungVao(p, safe.x + safe.w / 2, yy + 80, -1, 90);
    hop(safe.x + 8, yy + 10, safe.w, 160, 26, mauMo("#000000", 0.3), alpha);
    hop(safe.x, yy, safe.w, 160, 26, mauMo("#2A2118", 0.93), alpha);
    vienHop(safe.x, yy, safe.w, 160, 26, NHAN, 4, alpha);
    bieuTuong("sao", safe.x + safe.w / 2, yy + 34, 20, NHAN, alpha, lt);
    veChuDong(canh.chu || "", safe.x + safe.w / 2, yy + 62, {
      co: chonCo(canh.chu || "", 44, 32, 800, safe.w - 70, 2), dam: 800,
      mau: "#F7EFDC", can: "center", rong: safe.w - 70, maxDong: 2,
      alpha: alpha, caoDong: 54,
    });
    vetSang(safe.x, yy, safe.w, 160, 26, clamp((lt - 0.6) / 1.2, 0, 1), alpha);
    c.restore();
  }
  toiGoc(alpha * 0.65);
  hatGiay(alpha * 0.15, lt);
  veNguon(canh, alpha, "#FFFFFF", "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "lia-chi-tiet",
    tenMacDinh: "Lia chi tiết",
    nen: "#BFD9E2",
    maVe: MA_VE,
  });
}
