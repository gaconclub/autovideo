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
  // Thú bốn chân cách điệu gốc: bóng, thân chuyển sắc, vệt lưng, tai trong,
  // mõm + râu, đuôi cong có chỏm, chân bước nhẹ, mắt điểm sáng.
  const bob = Math.sin(lt * 2.4) * 5 * s;
  c.save(); c.globalAlpha = alpha * 0.32; c.fillStyle = "#000000";
  c.beginPath(); c.ellipse(x + 8 * s, y + 12 * s, 168 * s, 24 * s, 0, 0, Math.PI * 2);
  c.fill(); c.restore();
  quangSang(x + 20 * s, y - 130 * s, 290 * s, NHAN, alpha * 0.4);
  c.save(); c.globalAlpha = alpha;
  // Đuôi cong + chỏm lông.
  c.strokeStyle = mauThan; c.lineWidth = 17 * s; c.lineCap = "round";
  c.beginPath(); c.moveTo(x - 122 * s, y - 118 * s + bob);
  c.quadraticCurveTo(x - 190 * s, y - 158 * s + bob,
    x - 176 * s, y - 228 * s + Math.sin(lt * 3) * 10 * s);
  c.stroke();
  c.fillStyle = NHAN;
  c.beginPath();
  c.ellipse(x - 176 * s, y - 232 * s + Math.sin(lt * 3) * 10 * s, 17 * s, 24 * s, 0.3, 0, Math.PI * 2);
  c.fill();
  // Chân hai lớp.
  for (let i = 0; i < 4; i++) {
    const lx = x + (i < 2 ? -82 : 78) * s + (i % 2) * 34 * s;
    const buoc = Math.sin(lt * 2.4 + i * 1.6) * 12 * s;
    c.strokeStyle = i % 2 ? mauThan : phaMau(mauThan, "#000000", 0.28);
    c.lineWidth = 19 * s;
    c.beginPath(); c.moveTo(lx, y - 48 * s + bob);
    c.quadraticCurveTo(lx + buoc * 0.4, y - 26 * s, lx + buoc, y - 5 * s); c.stroke();
    c.fillStyle = "#2A2118";
    c.beginPath(); c.ellipse(lx + buoc + 7 * s, y - 3 * s, 15 * s, 7 * s, 0, 0, Math.PI * 2); c.fill();
  }
  // Thân + bụng sáng + đốm.
  const gThan = c.createLinearGradient(x, y - 190 * s, x, y - 30 * s);
  gThan.addColorStop(0, phaMau(mauThan, "#FFFFFF", 0.22));
  gThan.addColorStop(0.6, mauThan);
  gThan.addColorStop(1, phaMau(mauThan, "#000000", 0.3));
  c.fillStyle = gThan;
  c.beginPath(); c.ellipse(x, y - 98 * s + bob, 130 * s, 68 * s, -0.03, 0, Math.PI * 2); c.fill();
  c.fillStyle = "rgba(255,255,255,0.20)";
  c.beginPath(); c.ellipse(x - 4 * s, y - 66 * s + bob, 94 * s, 38 * s, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = "rgba(42,33,24,0.20)";
  for (let i = 0; i < 6; i++) {
    c.beginPath();
    c.ellipse(x + (-86 + i * 32) * s, y - (112 + bam(i * 9 + 2) * 30) * s + bob,
      14 * s, 9 * s, 0.5, 0, Math.PI * 2);
    c.fill();
  }
  // Vệt lưng nhấn (đặc điểm nhận diện cách điệu) + xoáy lông.
  c.strokeStyle = NHAN; c.lineWidth = 11 * s;
  c.beginPath(); c.moveTo(x - 98 * s, y - 152 * s + bob);
  c.quadraticCurveTo(x, y - 176 * s + bob, x + 98 * s, y - 150 * s + bob); c.stroke();
  c.lineWidth = 5 * s;
  c.beginPath(); c.arc(x - 6 * s, y - 158 * s + bob, 17 * s, 0.4, Math.PI * 1.7); c.stroke();
  c.beginPath(); c.arc(x - 6 * s, y - 158 * s + bob, 9 * s, Math.PI, Math.PI * 2.4); c.stroke();
  // Đầu, tai, mõm.
  c.fillStyle = gThan;
  c.beginPath(); c.ellipse(x + 134 * s, y - 144 * s + bob, 54 * s, 46 * s, 0, 0, Math.PI * 2); c.fill();
  [[104, 92, 128], [142, 148, 170]].forEach(function (tai) {
    c.fillStyle = mauThan;
    c.beginPath(); c.moveTo(x + tai[0] * s, y - 180 * s + bob);
    c.lineTo(x + tai[1] * s, y - 230 * s + bob); c.lineTo(x + tai[2] * s, y - 190 * s + bob);
    c.closePath(); c.fill();
    c.fillStyle = "#E8B4A0";
    c.beginPath(); c.moveTo(x + (tai[0] + 9) * s, y - 186 * s + bob);
    c.lineTo(x + tai[1] * s, y - 216 * s + bob); c.lineTo(x + (tai[2] - 9) * s, y - 192 * s + bob);
    c.closePath(); c.fill();
  });
  c.fillStyle = phaMau(mauThan, "#FFFFFF", 0.28);
  c.beginPath(); c.ellipse(x + 172 * s, y - 126 * s + bob, 30 * s, 23 * s, 0.15, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#2A2118";
  c.beginPath(); c.ellipse(x + 196 * s, y - 132 * s + bob, 10 * s, 8 * s, 0.2, 0, Math.PI * 2); c.fill();
  // Râu + miệng.
  c.strokeStyle = "rgba(42,33,24,0.55)"; c.lineWidth = 3 * s;
  [-1, 0, 1].forEach(function (r) {
    c.beginPath(); c.moveTo(x + 188 * s, y - (122 + r * 6) * s + bob);
    c.lineTo(x + 228 * s, y - (116 + r * 13) * s + bob); c.stroke();
  });
  c.beginPath(); c.arc(x + 182 * s, y - 112 * s + bob, 12 * s, 0.2, Math.PI * 0.75); c.stroke();
  c.restore();
  hinhTron(x + 152 * s, y - 154 * s + bob, 8 * s, "#1B1712", alpha);
  hinhTron(x + 154.5 * s, y - 156.5 * s + bob, 2.8 * s, "#FFFFFF", alpha);
  hinhTron(x + 138 * s, y - 128 * s + bob, 11 * s, mauMo(NHAN, 0.35), alpha);
}
function veChimNho(lt, alpha, mau) {
  c.save(); c.strokeStyle = mau; c.lineCap = "round"; c.lineWidth = 4;
  for (let i = 0; i < 5; i++) {
    const x = ((bam(i * 31 + 6) * (st.W + 320) + lt * (24 + i * 6)) % (st.W + 320)) - 160;
    const y = st.H * (0.15 + bam(i * 41) * 0.16) + Math.sin(lt + i * 2) * 12;
    const s = 13 + bam(i * 13) * 10;
    const vo = Math.sin(lt * 7 + i * 1.7) * s * 0.5;
    c.globalAlpha = alpha * 0.55;
    c.beginPath();
    c.moveTo(x - s, y - vo);
    c.quadraticCurveTo(x, y + s * 0.3, x + s, y - vo);
    c.stroke();
  }
  c.restore();
}
function veCanh(canh, idx, lt, alpha) {
  const safe = st.safe;
  const beat = canh.hinh || "gioi-thieu";
  const nguy = beat === "nguy-co";
  nenMau(NEN, phaMau(NEN, nguy ? "#D8C9B8" : "#DCE8C8", 0.75));
  halftone(mauMo(CHINH, 0.16), alpha * 0.5, 52, 5);
  // Mặt trời + mây + chim + đồi lớp sâu ở chân khung.
  quangSang(st.W * 0.82, st.H * 0.16, 330, NHAN, alpha * 0.75);
  hinhTron(st.W * 0.82, st.H * 0.16, 46, NHAN, alpha * 0.9);
  hinhTron(st.W * 0.82, st.H * 0.16, 36, "#FFF6DC", alpha * 0.95);
  mayTroi(lt, mauMo(CHINH, 0.13), alpha);
  veChimNho(lt, alpha, mauMo(CHINH, 0.8));
  hatBay(lt, 22, NHAN, alpha * 0.55, 3.2);
  lopSau(lt, phaMau(NEN, XANH, 0.18), phaMau(NEN, XANH, 0.32),
    phaMau(NEN, XANH, 0.5), alpha * 0.8, st.H * 0.98);
  let y = veTieuDe(canh.chu || "", lt, alpha, { mau: CHINH, mauGach: NHAN, can: "center" });
  const tamY = y + (st.isPortrait ? 330 : 250);
  const tamX = safe.x + safe.w / 2;
  // Sân khấu hồ sơ: vòng đồng tâm + vạch chia quay chậm + góc khung mẫu vật.
  [300, 252, 204].forEach(function (r, i) {
    c.save(); c.globalAlpha = alpha * (0.16 - i * 0.035);
    c.fillStyle = i % 2 ? NHAN : XANH;
    c.beginPath(); c.arc(tamX, tamY - 60, st.isPortrait ? r : r * 0.78, 0, Math.PI * 2);
    c.fill(); c.restore();
  });
  c.save(); c.globalAlpha = alpha * 0.5; c.strokeStyle = mauMo(CHINH, 0.6);
  c.lineWidth = 3; c.setLineDash([4, 16]); c.lineDashOffset = lt * 18;
  c.beginPath(); c.arc(tamX, tamY - 60, st.isPortrait ? 316 : 246, 0, Math.PI * 2);
  c.stroke(); c.restore();
  const khungR = st.isPortrait ? 348 : 272;
  c.save(); c.globalAlpha = alpha * 0.75; c.strokeStyle = NHAN; c.lineWidth = 6;
  c.lineCap = "round";
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (g) {
    const gx = tamX + g[0] * khungR, gy = tamY - 60 + g[1] * (st.isPortrait ? 300 : 232);
    c.beginPath();
    c.moveTo(gx - g[0] * 52, gy); c.lineTo(gx, gy); c.lineTo(gx, gy - g[1] * 52);
    c.stroke();
  });
  c.restore();
  c.save(); c.globalAlpha = alpha; c.fillStyle = mauMo(XANH, 0.34);
  c.beginPath(); c.ellipse(tamX, tamY + 96, safe.w * 0.42, 42, 0, 0, Math.PI * 2);
  c.fill(); c.restore();
  // Dấu chân dẫn tới loài.
  for (let i = 0; i < 5; i++) {
    const fx = tamX - 330 + i * 62;
    const fy = tamY + 128 + (i % 2) * 20;
    const p = vao(lt, 0.25 + i * 0.16, 0.4);
    c.save(); c.globalAlpha = alpha * clamp(p, 0, 1) * 0.4; c.fillStyle = CHINH;
    c.beginPath(); c.ellipse(fx, fy, 15, 20, 0.5, 0, Math.PI * 2); c.fill();
    [-14, 0, 14].forEach(function (dx) {
      c.beginPath(); c.ellipse(fx + dx, fy - 24, 6, 8, 0.5, 0, Math.PI * 2); c.fill();
    });
    c.restore();
  }
  // Cỏ + hoa quanh chân.
  c.save(); c.globalAlpha = alpha; c.strokeStyle = XANH; c.lineCap = "round";
  for (let i = 0; i < 46; i++) {
    const gx = tamX - safe.w * 0.42 + bam(i * 19 + 1) * safe.w * 0.84;
    const gh = 26 + bam(i * 29) * 48;
    c.lineWidth = 4;
    c.beginPath(); c.moveTo(gx, tamY + 108);
    c.quadraticCurveTo(gx + Math.sin(lt * 1.8 + i) * 6, tamY + 108 - gh * 0.6,
      gx + Math.sin(lt * 1.8 + i) * 11, tamY + 108 - gh);
    c.stroke();
    if (i % 8 === 0) hinhTron(gx, tamY + 102 - gh, 6, NHAN, alpha);
  }
  c.restore();
  const mauThan = nguy ? "#8A7B68" : "#B07B45";
  mayQuayTroi(lt, alpha, 0.45);
  veLoai(tamX, tamY + 92, st.isPortrait ? 1.25 : 0.95, lt, alpha, mauThan);
  c.restore();
  if (beat === "dac-diem") {
    // Đường chỉ chú thích đặc điểm: vệt lưng + tai + chân.
    const p = clamp(vao(lt, 0.4, 0.5), 0, 1);
    [[tamX - 210, tamY - 238, tamX - 30, tamY - 108, "Vệt lưng"],
     [tamX + 236, tamY - 252, tamX + 176, tamY - 168, "Tai dựng"],
     [tamX + 250, tamY + 40, tamX + 150, tamY + 74, "Chân khỏe"]
    ].forEach(function (d, i) {
      const pp = clamp(p * 1.4 - i * 0.22, 0, 1);
      if (pp <= 0) return;
      duongKe(d[0], d[1], d[0] + (d[2] - d[0]) * pp, d[1] + (d[3] - d[1]) * pp,
        NHAN, 4, alpha * pp, [9, 7]);
      hinhTron(d[2], d[3], 9, NHAN, alpha * pp);
      vongXung(d[2], d[3], lt + i, NHAN, alpha * pp * 0.7, 52);
      const rong = doRong(d[4], 30, 800) + 44;
      hop(d[0] - rong / 2, d[1] - 56, rong, 52, 16, mauMo("#FFFFFF", 0.94), alpha * pp);
      vienHop(d[0] - rong / 2, d[1] - 56, rong, 52, 16, mauMo(NHAN, 0.6), 2.5, alpha * pp);
      st.drawText(d[4], d[0], d[1] - 29, {
        size: 30, weight: 800, family: FONT, color: CHINH, align: "center",
        baseline: "middle", alpha: alpha * pp,
      });
    });
  }
  if (nguy || beat === "hoi-phuc") {
    const mau = nguy ? NHAN : XANH;
    const chu = nguy ? "NGUY CƠ" : "ĐANG HỒI PHỤC";
    const p = vao(lt, 0.35, 0.45);
    c.save(); c.translate(tamX, tamY - 262); c.rotate(-0.06);
    c.globalAlpha = alpha * clamp(p, 0, 1);
    const rong = doRong(chu, 44, 800) + 72;
    hop(-rong / 2, -40, rong, 80, 14, mauMo("#FFFFFF", 0.55), 1);
    vienHop(-rong / 2, -40, rong, 80, 14, mau, 6, 1);
    vienHop(-rong / 2 + 9, -31, rong - 18, 62, 10, mauMo(mau, 0.65), 2.5, 1);
    st.drawText(chu, 0, 2, {
      size: 44, weight: 800, family: FONT, color: mau, align: "center",
      baseline: "middle", alpha: 1,
    });
    c.restore();
    if (!nguy) phaoGiay(tamX, tamY - 180, clamp((lt - 0.7) / 1.7, 0, 1), alpha * 0.85,
      [NHAN, XANH, "#FFC531", "#7BC47F"]);
  }
  let yDuoi = tamY + 150;
  if (canh.so) {
    const dem = canh.so.giaTri * ease(clamp(lt / 1.4, 0, 1));
    const rongThe = Math.min(safe.w, 560);
    const xThe = tamX - rongThe / 2;
    hop(xThe + 8, yDuoi + 8, rongThe, 148, 26, mauMo(CHINH, 0.18), alpha);
    hop(xThe, yDuoi, rongThe, 148, 26, mauMo("#FFFFFF", 0.92), alpha);
    vienHop(xThe, yDuoi, rongThe, 148, 26, mauMo(NHAN, 0.55), 3, alpha);
    bieuTuong(bieuTuongTheoChu(canh.so.nhan || ""), xThe + 66, yDuoi + 74, 34, NHAN, alpha, lt);
    st.drawText(dinhDangSo(dem) + (canh.so.donVi ? " " + canh.so.donVi : ""),
      tamX + 34, yDuoi + 14, {
        size: 80, weight: 800, family: FONT, color: NHAN, align: "center",
        baseline: "top", alpha: alpha, maxWidth: rongThe - 150,
      });
    if (canh.so.nhan) st.drawText(canh.so.nhan, tamX + 34, yDuoi + 104, {
      size: 31, weight: 600, family: FONT, color: CHINH, align: "center",
      baseline: "top", alpha: alpha, maxWidth: rongThe - 150,
    });
    vetSang(xThe, yDuoi, rongThe, 148, 26, clamp((lt - 0.5) / 1.2, 0, 1), alpha);
    yDuoi += 176;
  }
  const the = (canh.the || []).slice(0, 4);
  const caoThe = 118, khe = 20;
  the.forEach(function (t, i) {
    const p = tachHai(t);
    const yy = yDuoi + i * (caoThe + khe);
    if (yy + caoThe > safe.y + safe.h - 30) return;
    const tien = vao(lt, 0.3 + i * 0.28, 0.5);
    apDungVao(tien, tamX, yy + caoThe / 2, i % 2 ? 1 : -1, 110);
    hop(safe.x + 7, yy + 9, safe.w, caoThe, 24, mauMo(CHINH, 0.16), alpha);
    hop(safe.x, yy, safe.w, caoThe, 24, mauMo("#FFFFFF", 0.94), alpha);
    vienHop(safe.x, yy, safe.w, caoThe, 24, mauMo(CHINH, 0.22), 3, alpha);
    hop(safe.x, yy, 12, caoThe, 6, i % 2 ? XANH : NHAN, alpha);
    hinhTron(safe.x + 62, yy + caoThe / 2, 36, i % 2 ? XANH : NHAN, alpha);
    hinhTron(safe.x + 62, yy + caoThe / 2, 36, mauMo("#FFFFFF", 0.18), alpha);
    st.drawText(String(i + 1), safe.x + 62, yy + caoThe / 2 + 2, {
      size: 36, weight: 800, family: FONT, color: "#FFFFFF", align: "center",
      baseline: "middle", alpha: alpha,
    });
    bieuTuong(bieuTuongTheoChu(p[0] + " " + (p[1] || "")),
      safe.x + safe.w - 54, yy + caoThe / 2, 25, i % 2 ? XANH : NHAN, alpha * 0.9, lt);
    st.drawText(p[0], safe.x + 122, yy + 18, {
      size: chonCo(p[0], 40, 30, 800, safe.w - 220, 1), weight: 800, family: FONT,
      color: CHINH, align: "left", baseline: "top", alpha: alpha, maxWidth: safe.w - 220,
    });
    if (p[1]) veChuDong(p[1], safe.x + 122, yy + 66, {
      co: 30, dam: 600, mau: phaMau(CHINH, NEN, 0.3), rong: safe.w - 220,
      maxDong: 1, alpha: alpha,
    });
    vetSang(safe.x, yy, safe.w, caoThe, 24, clamp((lt - 0.7 - i * 0.28) / 1.1, 0, 1), alpha);
    c.restore();
  });
  toiGoc(alpha * 0.45);
  hatGiay(alpha * 0.14, lt);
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
