// Mẫu cảnh "shader-nen": nền gradient/sóng kiểu GLSL vẽ bằng Canvas 2D
// (bản rút gọn của các phong cách shader/3D gốc — không tích phân đường sáng
// thật, không mesh; giữ đĩa bồi tụ, quỹ đạo, tế bào phát sáng, thấu kính
// bằng gradient, hạt xác định và cung cong vẽ code).
// Biến thể preset (bienThe): ho-den | quy-dao | te-bao-sang | co-quan-te-bao |
//   duong-tho | kinh-long (mặc định: sóng vũ trụ).
// CHỮ = tiêu đề; THẺ = "Tên | ghi chú" (nhãn hai góc, tối đa 4);
// SỐ = thông số lớn góc dưới. HÌNH: mo-dau | tien-gan | chi-tiet | ket.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#090519";
const CHINH = MAU_CHINH || "#FFBF52";
const NHAN = MAU_NHAN || "#8EEBFF";
const CHU = mauChuTren(NEN, CHINH);
const MO = phaMau(CHU, NEN, 0.45);

function net(diem, mau, day, alpha, dut) {
  c.save(); c.globalAlpha *= alpha == null ? 1 : alpha;
  c.strokeStyle = mau; c.lineWidth = day || 3; c.lineJoin = "round"; c.lineCap = "round";
  if (dut) c.setLineDash(dut);
  c.beginPath();
  diem.forEach(function (d, i) { if (i === 0) c.moveTo(d[0], d[1]); else c.lineTo(d[0], d[1]); });
  c.stroke(); c.restore();
}
// Hạt sao/bụi xác định theo chỉ số (không random): vị trí giả ngẫu nhiên từ sin.
function hatSao(lt, alpha, mau, soLuong, troi) {
  for (let i = 0; i < soLuong; i++) {
    const u = (Math.sin(i * 127.1) * 43758.5453) % 1;
    const v = (Math.sin(i * 311.7) * 12543.123) % 1;
    const x = Math.abs(u) * st.W;
    const y = (Math.abs(v) * st.H + lt * (troi || 6) * (1 + (i % 5))) % st.H;
    const nhap = 0.35 + 0.65 * Math.abs(Math.sin(lt * 1.4 + i * 2.1));
    hinhTron(x, y, 1.6 + (i % 4), mauMo(mau, 0.75), alpha * nhap);
  }
}
function quang(x, y, r, mau, alpha) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, mauMo(mau, 0.55));
  g.addColorStop(0.55, mauMo(mau, 0.18));
  g.addColorStop(1, mauMo(mau, 0));
  c.save(); c.globalAlpha *= alpha; c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.restore();
}
function songNen(lt, alpha) {
  // Dải sóng gradient chồng lớp kiểu fluid shader.
  for (let lop = 0; lop < 5; lop++) {
    c.save(); c.globalAlpha *= alpha * (0.16 + lop * 0.05);
    c.fillStyle = lop % 2 ? CHINH : NHAN;
    c.beginPath(); c.moveTo(0, st.H);
    for (let x = 0; x <= st.W; x += 36) {
      const y = st.H * (0.42 + lop * 0.11) +
        Math.sin(x / 210 + lt * 0.7 + lop * 1.6) * 90 +
        Math.sin(x / 83 - lt * 1.1 + lop) * 34;
      c.lineTo(x, y);
    }
    c.lineTo(st.W, st.H); c.closePath(); c.fill(); c.restore();
  }
}
function veHoDen(cx, cy, s, lt, alpha, tienGan) {
  quang(cx, cy, 520 * s, CHINH, alpha);
  quang(cx, cy, 380 * s, NHAN, alpha * 0.7);
  const rBong = (150 + tienGan * 55) * s;
  // Đĩa bồi tụ: nhiều elip lệch màu Doppler (trái ấm, phải lạnh), quay chậm.
  for (let i = 0; i < 26; i++) {
    const u = i / 26;
    const rx = (215 + u * 300) * s, ry = rx * 0.3;
    const goc = -0.16 + Math.sin(lt * 0.24 + u * 2) * 0.03;
    c.save(); c.globalAlpha *= alpha * (0.85 - u * 0.55);
    c.strokeStyle = i % 3 === 0 ? NHAN : CHINH;
    c.lineWidth = (13 - u * 7) * s;
    c.beginPath(); c.ellipse(cx, cy, rx, ry, goc, Math.PI * 0.08, Math.PI * 0.92); c.stroke();
    c.beginPath(); c.ellipse(cx, cy, rx, ry, goc, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
    c.restore();
  }
  // Cung sáng quấn trên/dưới bóng (thấu kính xấp xỉ 2D).
  c.save(); c.globalAlpha *= alpha;
  c.strokeStyle = mauMo(CHINH, 0.95); c.lineWidth = 17 * s; c.lineCap = "round";
  c.beginPath(); c.ellipse(cx, cy - rBong * 0.32, rBong * 1.28, rBong * 0.95, 0, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
  c.strokeStyle = mauMo(NHAN, 0.8); c.lineWidth = 12 * s;
  c.beginPath(); c.ellipse(cx, cy + rBong * 0.4, rBong * 1.2, rBong * 0.8, 0, Math.PI * 0.12, Math.PI * 0.88); c.stroke();
  c.restore();
  // Bóng đen + vòng photon.
  hinhTron(cx, cy, rBong, "#020108", alpha);
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#FFFFFF"; c.lineWidth = 5 * s;
  c.beginPath(); c.arc(cx, cy, rBong * 1.04, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = mauMo(CHINH, 0.7); c.lineWidth = 10 * s;
  c.beginPath(); c.arc(cx, cy, rBong * 1.13, 0, Math.PI * 2); c.stroke(); c.restore();
  // Hạt vật chất xoáy vào đĩa.
  for (let i = 0; i < 42; i++) {
    const goc = i * 2.4 + lt * (1.6 - (i % 7) * 0.14);
    const r = (250 + (i * 37) % 260) * s;
    hinhTron(cx + Math.cos(goc) * r, cy + Math.sin(goc) * r * 0.3 - Math.cos(goc) * 14 * s,
      4.5 * s, i % 4 ? CHINH : NHAN, alpha * 0.9);
  }
}
function veQuyDao(cx, cy, s, lt, alpha, tienGan) {
  // Rìa Trái Đất cong ở đáy + khí quyển phát sáng.
  const rDat = 900 * s, yDat = cy + 640 * s;
  quang(cx, yDat - rDat * 0.55, 620 * s, NHAN, alpha * 0.8);
  c.save(); c.globalAlpha *= alpha;
  const g = c.createRadialGradient(cx, yDat - rDat, rDat * 0.4, cx, yDat - rDat, rDat);
  g.addColorStop(0, phaMau(NEN, NHAN, 0.75));
  g.addColorStop(0.82, phaMau(NEN, "#1D4ED8", 0.8));
  g.addColorStop(1, phaMau(NEN, "#0B2A5B", 0.9));
  c.fillStyle = g; c.beginPath(); c.arc(cx, yDat, rDat, 0, Math.PI * 2); c.fill();
  c.strokeStyle = mauMo(NHAN, 0.95); c.lineWidth = 7 * s;
  c.beginPath(); c.arc(cx, yDat, rDat, Math.PI * 1.18, Math.PI * 1.82); c.stroke();
  c.restore();
  // Vòng quỹ đạo elip + đài quan sát chạy trên vòng.
  for (let v = 0; v < 3; v++) {
    c.save(); c.globalAlpha *= alpha * (0.75 - v * 0.18);
    c.strokeStyle = v === 1 ? CHINH : NHAN; c.lineWidth = 4 * s;
    if (v === 2) c.setLineDash([14, 12]);
    c.beginPath();
    c.ellipse(cx, cy - 60 * s, (330 + v * 95) * s, (150 + v * 44) * s, -0.32, 0, Math.PI * 2);
    c.stroke(); c.restore();
  }
  const goc = lt * 0.55;
  const tx = cx + Math.cos(goc) * 425 * s, ty = cy - 60 * s + Math.sin(goc) * 194 * s - Math.cos(goc) * 60 * s;
  quang(tx, ty, 90 * s, CHINH, alpha);
  // Kính thiên văn: ống trụ + tấm pin mặt trời.
  c.save(); c.translate(tx, ty); c.rotate(-0.5 + Math.sin(lt * 0.4) * 0.08);
  hop(-95 * s, -30 * s, 190 * s, 60 * s, 28 * s, phaMau(NEN, "#FFFFFF", 0.72), alpha);
  hop(60 * s, -42 * s, 52 * s, 84 * s, 10 * s, CHINH, alpha);
  hop(-150 * s, -72 * s, 86 * s, 40 * s, 8 * s, phaMau(NEN, NHAN, 0.7), alpha);
  hop(-150 * s, 34 * s, 86 * s, 40 * s, 8 * s, phaMau(NEN, NHAN, 0.7), alpha);
  c.restore();
  // Dòng vật chất sao uốn về phía hố đen nhỏ ở góc trên.
  veHoDenMini(cx + 330 * s, cy - 400 * s, s * 0.42, lt, alpha);
  for (let i = 0; i < 26; i++) {
    const u = (i / 26 + lt * 0.05) % 1;
    const x = cx - 380 * s + u * 700 * s;
    const y = cy - 470 * s + Math.sin(u * Math.PI) * 130 * s + u * 60 * s;
    hinhTron(x, y, 4 * s, CHINH, alpha * (0.3 + u * 0.7));
  }
}
function veHoDenMini(cx, cy, s, lt, alpha) {
  quang(cx, cy, 300 * s, CHINH, alpha * 0.8);
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = CHINH; c.lineWidth = 20 * s; c.lineCap = "round";
  c.beginPath(); c.ellipse(cx, cy, 230 * s, 66 * s, -0.18, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = mauMo(NHAN, 0.85); c.lineWidth = 13 * s;
  c.beginPath(); c.ellipse(cx, cy - 46 * s, 165 * s, 110 * s, 0, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
  c.restore();
  hinhTron(cx, cy, 105 * s, "#020108", alpha);
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#FFF"; c.lineWidth = 5 * s;
  c.beginPath(); c.arc(cx, cy, 110 * s, 0, Math.PI * 2); c.stroke(); c.restore();
}
function veTeBao(cx, cy, s, lt, alpha, kieu) {
  quang(cx, cy, 540 * s, NHAN, alpha * 0.75);
  // Màng tế bào gợn sóng (đường cong khép kín theo sin) + lớp trong.
  [1, 0.78, 0.55].forEach(function (tiLe, lop) {
    c.save(); c.globalAlpha *= alpha * (lop === 0 ? 0.32 : 0.2);
    c.fillStyle = lop === 1 ? CHINH : NHAN;
    c.beginPath();
    for (let i = 0; i <= 48; i++) {
      const goc = i / 48 * Math.PI * 2;
      const r = 360 * s * tiLe * (1 + 0.07 * Math.sin(goc * 5 + lt * 0.9 + lop * 2));
      const x = cx + Math.cos(goc) * r, y = cy + Math.sin(goc) * r * 0.94;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.closePath(); c.fill(); c.restore();
    c.save(); c.globalAlpha *= alpha * 0.85;
    c.strokeStyle = lop === 0 ? NHAN : mauMo(CHINH, 0.8); c.lineWidth = 5 * s;
    c.beginPath();
    for (let i = 0; i <= 48; i++) {
      const goc = i / 48 * Math.PI * 2;
      const r = 360 * s * tiLe * (1 + 0.07 * Math.sin(goc * 5 + lt * 0.9 + lop * 2));
      const x = cx + Math.cos(goc) * r, y = cy + Math.sin(goc) * r * 0.94;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.closePath(); c.stroke(); c.restore();
  });
  // Nhân tế bào + hạt nhiễm sắc.
  hinhTron(cx - 90 * s, cy - 60 * s, 118 * s, phaMau(NEN, CHINH, 0.72), alpha);
  for (let i = 0; i < 16; i++) {
    const goc = i * 2.39 + lt * 0.25, r = (26 + (i * 29) % 78) * s;
    hinhTron(cx - 90 * s + Math.cos(goc) * r, cy - 60 * s + Math.sin(goc) * r * 0.85,
      9 * s, mauMo("#FFFFFF", 0.8), alpha);
  }
  // Ty thể hình hạt đậu có nếp gấp.
  [[150, 120, 0.5], [190, -150, -0.4], [-210, 170, 0.9]].forEach(function (m) {
    c.save(); c.translate(cx + m[0] * s, cy + m[1] * s); c.rotate(m[2]);
    c.globalAlpha *= alpha; c.fillStyle = phaMau(NEN, NHAN, 0.65);
    c.beginPath(); c.ellipse(0, 0, 92 * s, 46 * s, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = mauMo("#FFFFFF", 0.75); c.lineWidth = 6 * s;
    c.beginPath();
    for (let i = 0; i <= 8; i++) {
      const x = -70 * s + i * 17.5 * s, y = Math.sin(i * 1.8 + lt * 2) * 20 * s;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.stroke(); c.restore();
  });
  // Động cơ ATP quay phát sáng (te-bao-sang) hoặc vòng zoom cấp (co-quan).
  if (kieu === "te-bao-sang") {
    const ex = cx + 60 * s, ey = cy + 30 * s;
    quang(ex, ey, 170 * s, CHINH, alpha);
    for (let i = 0; i < 6; i++) {
      const goc = lt * 2.6 + i / 6 * Math.PI * 2;
      hinhTron(ex + Math.cos(goc) * 74 * s, ey + Math.sin(goc) * 74 * s, 30 * s, CHINH, alpha);
    }
    hinhTron(ex, ey, 34 * s, "#FFFFFF", alpha);
  } else {
    // Vòng phóng đại cấp cơ quan -> tế bào chạy theo thời gian.
    const u = (lt * 0.22) % 1;
    c.save(); c.globalAlpha *= alpha * (1 - u);
    c.strokeStyle = "#FFFFFF"; c.lineWidth = 6 * s;
    c.beginPath(); c.arc(cx, cy, (90 + u * 330) * s, 0, Math.PI * 2); c.stroke(); c.restore();
    // Ống dẫn dịch tiết cong ra ngoài + điểm sáng chạy dọc.
    c.save(); c.globalAlpha *= alpha; c.strokeStyle = mauMo(CHINH, 0.85);
    c.lineWidth = 26 * s; c.lineCap = "round";
    c.beginPath(); c.moveTo(cx + 300 * s, cy + 190 * s);
    c.quadraticCurveTo(cx + 470 * s, cy + 300 * s, cx + 430 * s, cy + 500 * s); c.stroke(); c.restore();
    const v = (lt * 0.3) % 1;
    hinhTron(cx + (300 + 150 * v) * s, cy + (190 + 300 * v * v) * s, 17 * s, "#FFFFFF", alpha);
  }
  // Hạt protein trôi nhiều lớp (defocus giả: hạt lớn mờ, hạt nhỏ rõ).
  for (let i = 0; i < 34; i++) {
    const goc = i * 2.7 + lt * (0.12 + (i % 5) * 0.05);
    const r = (90 + (i * 53) % 300) * s;
    const lon = i % 6 === 0;
    hinhTron(cx + Math.cos(goc) * r, cy + Math.sin(goc) * r * 0.92,
      (lon ? 22 : 7) * s, i % 3 ? NHAN : CHINH, alpha * (lon ? 0.3 : 0.9));
  }
}
function veDuongTho(cx, cy, s, lt, alpha) {
  quang(cx, cy, 520 * s, NHAN, alpha * 0.6);
  // Mặt nghiêng đầu-cổ trừu tượng (đường viền mềm) + cây phế quản phân nhánh.
  c.save(); c.globalAlpha *= alpha * 0.9;
  c.fillStyle = phaMau(NEN, CHINH, 0.5);
  c.beginPath();
  c.moveTo(cx - 240 * s, cy + 430 * s);
  c.quadraticCurveTo(cx - 300 * s, cy + 60 * s, cx - 250 * s, cy - 220 * s);
  c.quadraticCurveTo(cx - 210 * s, cy - 430 * s, cx + 30 * s, cy - 440 * s);
  c.quadraticCurveTo(cx + 250 * s, cy - 430 * s, cx + 270 * s, cy - 230 * s);
  c.quadraticCurveTo(cx + 300 * s, cy - 150 * s, cx + 225 * s, cy - 110 * s);
  c.quadraticCurveTo(cx + 270 * s, cy - 30 * s, cx + 190 * s, cy + 30 * s);
  c.quadraticCurveTo(cx + 150 * s, cy + 190 * s, cx + 230 * s, cy + 430 * s);
  c.closePath(); c.fill(); c.restore();
  // Đường thở: ống cong từ mũi xuống, phân nhánh cây.
  function nhanh(x, y, goc, dai, rong, sau) {
    if (sau <= 0 || rong < 3) return;
    const x2 = x + Math.cos(goc) * dai, y2 = y + Math.sin(goc) * dai;
    c.save(); c.globalAlpha *= alpha; c.strokeStyle = mauMo(NHAN, 0.92);
    c.lineWidth = rong; c.lineCap = "round";
    c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); c.restore();
    nhanh(x2, y2, goc - 0.42, dai * 0.72, rong * 0.68, sau - 1);
    nhanh(x2, y2, goc + 0.42, dai * 0.72, rong * 0.68, sau - 1);
  }
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = mauMo(NHAN, 0.95);
  c.lineWidth = 44 * s; c.lineCap = "round";
  c.beginPath(); c.moveTo(cx + 215 * s, cy - 120 * s);
  c.quadraticCurveTo(cx + 60 * s, cy - 60 * s, cx + 30 * s, cy + 90 * s); c.stroke(); c.restore();
  nhanh(cx + 30 * s, cy + 90 * s, Math.PI / 2, 120 * s, 36 * s, 4);
  // Giọt thuốc sáng chạy dọc đường thở rồi toả ở phế nang.
  const u = clamp((lt % 4) / 3.2, 0, 1);
  const gx = cx + (215 - 185 * ease(u)) * s, gy = cy + (-120 + 330 * u * u) * s;
  quang(gx, gy, 110 * s, "#FFFFFF", alpha);
  hinhTron(gx, gy, 21 * s, "#FFFFFF", alpha);
  for (let i = 0; i < 12; i++) {
    const goc = i / 12 * Math.PI * 2;
    hinhTron(cx + 30 * s + Math.cos(goc) * 215 * s, cy + 330 * s + Math.sin(goc) * 95 * s,
      26 * s, mauMo(CHINH, 0.75), alpha * (0.4 + 0.6 * u));
  }
  // Mạch máu niêm mạc: đường cong đỏ mảnh.
  for (let i = 0; i < 4; i++) {
    c.save(); c.globalAlpha *= alpha * 0.8; c.strokeStyle = "#E5484D"; c.lineWidth = 6 * s;
    c.beginPath(); c.moveTo(cx - 190 * s, cy - 300 * s + i * 90 * s);
    c.bezierCurveTo(cx - 40 * s, cy - 350 * s + i * 90 * s, cx + 90 * s, cy - 240 * s + i * 90 * s,
      cx + 190 * s, cy - 290 * s + i * 90 * s);
    c.stroke(); c.restore();
  }
}
function veKinhLong(cx, cy, s, lt, alpha) {
  // Mobile quang học: đĩa lồi + hai thấu kính vành quay ổ riêng, cầu đỏ sau kính.
  // Khúc xạ xấp xỉ: vệt sáng lệch + viền cầu vồng mảnh, không phải ray-tracing.
  const treo = function (x, y, r, mauVanh) {
    net([[x, cy - 460 * s], [x, y - r]], mauMo(CHU, 0.5), 3, alpha);
    const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
    g.addColorStop(0, mauMo("#FFFFFF", 0.85));
    g.addColorStop(0.55, mauMo(NHAN, 0.28));
    g.addColorStop(1, mauMo(NHAN, 0.55));
    c.save(); c.globalAlpha *= alpha; c.fillStyle = g;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    c.strokeStyle = mauVanh; c.lineWidth = 10 * s; c.stroke();
    c.strokeStyle = mauMo("#FFFFFF", 0.9); c.lineWidth = 7 * s; c.lineCap = "round";
    c.beginPath(); c.arc(x, y, r * 0.78, Math.PI * 1.05, Math.PI * 1.45); c.stroke();
    c.strokeStyle = mauMo(CHINH, 0.75); c.lineWidth = 5 * s;
    c.beginPath(); c.arc(x, y, r * 0.92, Math.PI * 0.15, Math.PI * 0.5); c.stroke();
    c.restore();
  };
  net([[cx - 360 * s, cy - 460 * s], [cx + 360 * s, cy - 460 * s]], mauMo(CHU, 0.55), 5, alpha);
  hinhTron(cx - 60 * s + Math.sin(lt * 0.5) * 26 * s, cy + 150 * s, 120 * s, CHINH, alpha);
  quang(cx - 60 * s, cy + 150 * s, 260 * s, CHINH, alpha * 0.7);
  treo(cx - 215 * s, cy - 90 * s + Math.sin(lt * 0.8) * 18 * s, 165 * s, phaMau(NEN, CHU, 0.55));
  treo(cx + 225 * s, cy + 30 * s + Math.cos(lt * 0.65) * 20 * s, 205 * s, phaMau(NEN, CHU, 0.55));
  treo(cx + 30 * s, cy + 300 * s + Math.sin(lt * 0.55 + 2) * 14 * s, 118 * s, mauMo(CHINH, 0.9));
  // Bóng đổ mềm dưới mobile.
  c.save(); c.globalAlpha *= alpha * 0.5; c.fillStyle = mauMo("#000000", 0.22);
  c.beginPath(); c.ellipse(cx, cy + 470 * s, 380 * s, 52 * s, 0, 0, Math.PI * 2); c.fill(); c.restore();
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#000000", 0.45));
  songNen(lt, alpha * (BIEN_THE === "kinh-long" ? 0.35 : 0.8));
  hatSao(lt, alpha, BIEN_THE === "kinh-long" ? MO : "#FFFFFF",
    BIEN_THE === "kinh-long" ? 26 : 90, 5);
  hatBay(lt, 30, NHAN, alpha * 0.6, 4);
  quangSang(st.W * 0.78, st.H * 0.2, st.W * 0.7, NHAN, alpha * 0.4);
  toiGoc(alpha);
  const safe = st.safe;
  const ySau = veTieuDe(canh.chu || "Nền shader", lt, alpha,
    { mau: CHU, mauGach: NHAN, mauNhan: NHAN, can: "center" });
  const beat = canh.hinh || "mo-dau";
  const tienGan = beat === "tien-gan" ? ease(clamp(lt / 2.4, 0, 1))
    : beat === "chi-tiet" ? 0.75 : beat === "ket" ? 0.25 : 0;
  const yDay = safe.y + safe.h - ((canh.nguon || DATA.nguon) ? 52 : 0);
  const cx = safe.x + safe.w / 2 + (BO_CUC === 2 ? 50 : 0);
  const cy = ySau + (yDay - ySau) * 0.5;
  const s = Math.min(safe.w, (yDay - ySau) * 1.05) / 1000 * (1 + tienGan * 0.14);
  const p = vao(lt, 0.05, 0.6);
  apDungVao(p, cx, cy, 0, 70);
  if (BIEN_THE === "ho-den") veHoDen(cx, cy, s, lt, alpha, tienGan);
  else if (BIEN_THE === "quy-dao") veQuyDao(cx, cy, s, lt, alpha, tienGan);
  else if (BIEN_THE === "te-bao-sang" || BIEN_THE === "co-quan-te-bao")
    veTeBao(cx, cy, s, lt, alpha, BIEN_THE);
  else if (BIEN_THE === "duong-tho") veDuongTho(cx, cy, s, lt, alpha);
  else if (BIEN_THE === "kinh-long") veKinhLong(cx, cy, s, lt, alpha);
  else veHoDen(cx, cy, s, lt, alpha, tienGan);
  c.restore();
  // Nhãn THẺ hai góc đối diện + SỐ lớn góc dưới trái.
  const the = (canh.the || []).slice(0, 4).map(function (t) { return tachNhieu(t); });
  the.forEach(function (t, i) {
    const trai = i % 2 === 0, tren = i < 2;
    const x = trai ? safe.x : safe.x + safe.w;
    const y = tren ? ySau + 26 : yDay - 150;
    const pp = vao(lt, 0.3 + i * 0.16, 0.45);
    apDungVao(pp, x + (trai ? 130 : -130), y + 34, trai ? -1 : 1, 70);
    hop(trai ? x : x - 292, y, 292, 92, 20, mauMo(NEN, 0.72), alpha);
    vienHop(trai ? x : x - 292, y, 292, 92, 20, mauMo(NHAN, 0.65), 3, alpha);
    veChuDong(t[0] || "", trai ? x + 24 : x - 24, y + 14,
      { co: 31, dam: 800, mau: CHU, can: trai ? "left" : "right", rong: 248, maxDong: 1, alpha: alpha, caoDong: 38 });
    if (t[1]) veChuDong(t[1], trai ? x + 24 : x - 24, y + 54,
      { co: 26, dam: 600, mau: MO, can: trai ? "left" : "right", rong: 248, maxDong: 1, alpha: alpha, caoDong: 33 });
    c.restore();
  });
  if (canh.so) {
    const chuSo = dinhDangSo(canh.so.giaTri * ease(clamp(lt / 1.4, 0, 1))) +
      (canh.so.donVi ? " " + canh.so.donVi : "");
    st.drawText(chuSo, safe.x + safe.w / 2, yDay - 8, {
      size: chonCo(chuSo, 72, 34, 800, safe.w * 0.8, 1), weight: 800, family: FONT,
      color: CHINH, align: "center", baseline: "bottom", alpha: alpha, maxWidth: safe.w * 0.8,
    });
    if (canh.so.nhan) st.drawText(canh.so.nhan.toUpperCase(), safe.x + safe.w / 2, yDay - 92, {
      size: 27, weight: 800, family: FONT, color: MO, align: "center",
      baseline: "bottom", alpha: alpha, letterSpacing: 3, maxWidth: safe.w * 0.8,
    });
  }
  veNguon(canh, alpha, MO, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "shader-nen",
    tenMacDinh: "Nền shader rút gọn",
    nen: "#090519",
    maVe: MA_VE,
  });
}
