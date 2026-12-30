// Mẫu cảnh "tranh-ve": tranh vẽ tay xấp xỉ bằng code — hạt giấy/noise xác
// định, vệt cọ khô, lớp cảnh painterly (bản rút gọn của các phong cách cần
// asset sinh ảnh gốc: KHÔNG phải tranh gouache/meme/thần thoại vẽ tay thật,
// nhân vật là hình cel vẽ code; muốn chất gốc vẫn cần mô hình tạo hình).
// Biến thể preset (bienThe): gouache | sinh-ton | meme | than-thoai.
// CHỮ = tiêu đề/câu chốt; THẺ = "Tên | ghi chú" (thoại/nhãn, tối đa 3);
// SỐ = đếm ngược/thông số lớn. HÌNH: mo-dau | hanh-dong | can-mat | ket.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#7FB2D9";
const CHINH = MAU_CHINH || "#1D2433";
const NHAN = MAU_NHAN || "#E4572E";
const CHU = mauChuTren(NEN, CHINH);
const MO = phaMau(CHU, NEN, 0.42);

// Hạt giấy xác định: chấm nhỏ giả ngẫu nhiên từ sin chỉ số, phủ toàn khung.
function hatGiayTranh(alpha, mau, soLuong) {
  for (let i = 0; i < soLuong; i++) {
    const x = Math.abs(Math.sin(i * 127.1) * 43758.5 % 1) * st.W;
    const y = Math.abs(Math.sin(i * 311.7) * 12543.1 % 1) * st.H;
    hinhTron(x, y, 1.4 + (i % 3), mauMo(mau, 0.16), alpha);
  }
}
// Vệt cọ khô: chùm nét ngắn song song lệch nhẹ, mép răng cưa giả lập.
function vetCo(x, y, dai, goc, mau, alpha, soNet) {
  c.save(); c.translate(x, y); c.rotate(goc);
  c.globalAlpha *= alpha; c.strokeStyle = mau; c.lineCap = "round";
  for (let i = 0; i < (soNet || 7); i++) {
    c.lineWidth = 5 + (i % 3) * 3;
    c.globalAlpha = alpha * (0.35 + 0.1 * (i % 4));
    const lech = (i - 3) * 13;
    const rut = Math.abs(Math.sin(i * 2.7)) * dai * 0.22;
    c.beginPath(); c.moveTo(-dai / 2 + rut, lech);
    c.quadraticCurveTo(0, lech + Math.sin(i * 1.9) * 9, dai / 2 - rut * 0.6, lech);
    c.stroke();
  }
  c.restore();
}
function daGiac(diem, mau, alpha) {
  c.save(); c.globalAlpha *= alpha == null ? 1 : alpha;
  c.fillStyle = mau; c.beginPath();
  diem.forEach(function (d, i) { if (i === 0) c.moveTo(d[0], d[1]); else c.lineTo(d[0], d[1]); });
  c.closePath(); c.fill(); c.restore();
}
function net(diem, mau, day, alpha, dut) {
  c.save(); c.globalAlpha *= alpha == null ? 1 : alpha;
  c.strokeStyle = mau; c.lineWidth = day || 3; c.lineJoin = "round"; c.lineCap = "round";
  if (dut) c.setLineDash(dut);
  c.beginPath();
  diem.forEach(function (d, i) { if (i === 0) c.moveTo(d[0], d[1]); else c.lineTo(d[0], d[1]); });
  c.stroke(); c.restore();
}
// Đồi/lớp cảnh painterly: dải cong chồng lớp + vệt cọ theo sườn.
function lopDoi(cx, cy, s, lt, alpha, bangMauLop) {
  bangMauLop.forEach(function (mau, i) {
    const yBase = cy + (-60 + i * 150) * s;
    c.save(); c.globalAlpha *= alpha; c.fillStyle = mau;
    c.beginPath(); c.moveTo(cx - 560 * s, cy + 560 * s);
    for (let k = 0; k <= 20; k++) {
      const x = cx - 560 * s + k / 20 * 1120 * s;
      const y = yBase + Math.sin(k * 0.9 + i * 2.1) * 62 * s + Math.sin(k * 0.37 + i) * 40 * s;
      c.lineTo(x, y);
    }
    c.lineTo(cx + 560 * s, cy + 560 * s); c.closePath(); c.fill(); c.restore();
    for (let v = 0; v < 5; v++)
      vetCo(cx - 380 * s + v * 190 * s, yBase + 66 * s + Math.sin(v * 2 + i) * 30 * s,
        170 * s, 0.08 * Math.sin(v + i), mauMo("#FFFFFF", 0.5), alpha * 0.5, 5);
  });
}
// Nhân vật cel phẳng: mặt tròn ngà, mắt chấm, thân nét mảnh (gouache/sinh tồn).
function nhanVatCel(x, y, s, lt, alpha, kieu) {
  const chay = kieu === "chay";
  const nhun = chay ? Math.abs(Math.sin(lt * 6)) * 22 * s : Math.sin(lt * 2) * 6 * s;
  const mauNet = kieu === "sinh-ton" ? "#0D0F14" : CHINH;
  const vung = chay ? Math.sin(lt * 6) * 44 * s : Math.sin(lt * 2.4) * 14 * s;
  // Chân/tay nét mảnh.
  net([[x, y - 118 * s - nhun], [x - 40 * s + vung, y]], mauNet, 13 * s, alpha);
  net([[x, y - 118 * s - nhun], [x + 42 * s - vung, y]], mauNet, 13 * s, alpha);
  net([[x, y - 218 * s - nhun], [x, y - 112 * s - nhun]], mauNet, 15 * s, alpha);
  net([[x, y - 198 * s - nhun], [x - 78 * s - vung * 0.6, y - 128 * s - nhun]], mauNet, 12 * s, alpha);
  net([[x, y - 198 * s - nhun], [x + 82 * s + vung * 0.6, y - 150 * s - nhun]], mauNet, 12 * s, alpha);
  if (kieu === "sinh-ton") {
    // Găng tay cartoon trắng tròn gọn.
    hinhTron(x - 82 * s - vung * 0.6, y - 124 * s - nhun, 25 * s, "#FFFFFF", alpha);
    hinhTron(x + 86 * s + vung * 0.6, y - 146 * s - nhun, 25 * s, "#FFFFFF", alpha);
  }
  // Đầu tròn ngà/trắng.
  const hy = y - 292 * s - nhun;
  hinhTron(x, hy, 74 * s, kieu === "sinh-ton" ? "#FFFFFF" : "#F7EBD8", alpha);
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = mauNet; c.lineWidth = 6 * s;
  c.beginPath(); c.arc(x, hy, 74 * s, 0, Math.PI * 2); c.stroke(); c.restore();
  if (kieu === "sinh-ton") {
    // Mặt đen tối thiểu: hai mắt dọc + miệng thẳng căng.
    hop(x - 34 * s, hy - 22 * s, 15 * s, 34 * s, 7 * s, "#0D0F14", alpha);
    hop(x + 20 * s, hy - 22 * s, 15 * s, 34 * s, 7 * s, "#0D0F14", alpha);
    net([[x - 22 * s, hy + 38 * s], [x + 24 * s, hy + 34 * s]], "#0D0F14", 8 * s, alpha);
  } else {
    hinhTron(x - 27 * s, hy - 4 * s, 8 * s, "#141414", alpha);
    hinhTron(x + 27 * s, hy - 4 * s, 8 * s, "#141414", alpha);
    c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#141414"; c.lineWidth = 6 * s;
    c.lineCap = "round"; c.beginPath();
    c.arc(x, hy + 16 * s, 30 * s, Math.PI * 0.2, Math.PI * 0.8); c.stroke(); c.restore();
    // Mũ rơm/khăn đỏ điểm nhấn.
    daGiac([[x - 84 * s, hy - 52 * s], [x + 84 * s, hy - 52 * s], [x, hy - 128 * s]], NHAN, alpha);
  }
}
function veGouache(cx, cy, s, lt, alpha, canh, beat) {
  // Trời mây lớn vệt cọ, đồi nhiều lớp, nhân vật đuổi theo đạo cụ bay theo gió.
  for (let i = 0; i < 6; i++) {
    const x = cx - 420 * s + ((i * 260 + lt * 26) % 980) * s;
    const y = cy - 470 * s + (i % 3) * 105 * s;
    vetCo(x, y, 330 * s, 0.02, mauMo("#FFFFFF", 0.95), alpha * 0.85, 9);
    vetCo(x + 40 * s, y + 42 * s, 240 * s, -0.03, mauMo("#FFFFFF", 0.8), alpha * 0.7, 7);
  }
  quangSang(cx + 330 * s, cy - 430 * s, 240 * s, "#FFE9A8", alpha * 0.8);
  for (let i = 0; i < 8; i++) {
    const g = lt * 0.25 + i * Math.PI / 4;
    net([[cx + 330 * s + Math.cos(g) * 74 * s, cy - 430 * s + Math.sin(g) * 74 * s],
      [cx + 330 * s + Math.cos(g) * 104 * s, cy - 430 * s + Math.sin(g) * 104 * s]],
      mauMo("#FFE9A8", 0.85), 9 * s, alpha);
  }
  hinhTron(cx + 330 * s, cy - 430 * s, 58 * s, mauMo("#FFE9A8", 0.95), alpha);
  // Chim bay xa: hai cung cánh vỗ nhịp.
  for (let i = 0; i < 5; i++) {
    const bx = cx - 400 * s + ((i * 190 + lt * 34) % 860) * s;
    const by = cy - 520 * s + (i % 3) * 56 * s;
    const vo = Math.sin(lt * 6 + i * 1.9) * 13 * s;
    net([[bx - 30 * s, by + vo], [bx, by - 8 * s], [bx + 30 * s, by + vo]],
      mauMo("#1D2433", 0.65), 6 * s, alpha);
  }
  lopDoi(cx, cy, s, lt, alpha, ["#5E8F6E", "#3F7355", "#2C5A40"]);
  // Cây tán tròn + hoa chấm.
  [[-330, 120], [300, 60], [150, 230]].forEach(function (d) {
    net([[cx + d[0] * s, cy + (d[1] + 150) * s], [cx + d[0] * s, cy + d[1] * s]],
      "#4A3521", 20 * s, alpha);
    hinhTron(cx + d[0] * s, cy + (d[1] - 60) * s, 96 * s, "#35684A", alpha);
    hinhTron(cx + d[0] * s - 62 * s, cy + (d[1] - 6) * s, 64 * s, "#2C5A40", alpha);
    hinhTron(cx + d[0] * s + 66 * s, cy + (d[1] - 2) * s, 58 * s, "#417A56", alpha);
  });
  for (let i = 0; i < 36; i++) {
    const x = cx - 440 * s + Math.abs(Math.sin(i * 67.3) * 880) * s;
    const y = cy + 300 * s + Math.abs(Math.sin(i * 39.1) * 210) * s;
    hinhTron(x, y, 7 * s, ["#F49AC1", "#FFE36A", "#FFFFFF"][i % 3], alpha);
  }
  // Đạo cụ (khăn/giấy) bay theo gió, nhân vật chạy đuổi.
  const bay = beat === "mo-dau" ? 0.25 : ease(clamp(lt / 3, 0, 1));
  const dx = cx - 260 * s + bay * 560 * s;
  const dy = cy - 60 * s - Math.sin(bay * Math.PI) * 190 * s + Math.sin(lt * 5) * 16 * s;
  c.save(); c.translate(dx, dy); c.rotate(Math.sin(lt * 4) * 0.5);
  daGiac([[-52 * s, 0], [0, -34 * s], [58 * s, -6 * s], [10 * s, 40 * s]], "#FFFFFF", alpha);
  c.restore();
  net([[dx - 130 * s, dy + 30 * s], [dx - 40 * s, dy + 18 * s]], mauMo("#FFFFFF", 0.7), 6 * s, alpha);
  const chayX = cx - 330 * s + bay * 520 * s;
  nhanVatCel(chayX, cy + 430 * s, s, lt, alpha, "chay");
}
function veSinhTon(cx, cy, s, lt, alpha, canh, beat) {
  // Đêm chi tiết nhiều lớp: rừng cây, lều, lửa trại, bóng đe doạ lộ từ tối.
  hinhTron(cx + 340 * s, cy - 450 * s, 52 * s, "#E8EEF5", alpha);
  for (let i = 0; i < 46; i++) {
    const x = cx - 470 * s + Math.abs(Math.sin(i * 83.7) * 940) * s;
    const y = cy - 540 * s + Math.abs(Math.sin(i * 29.3) * 330) * s;
    hinhTron(x, y, 2.8 * s, mauMo("#FFFFFF", 0.85), alpha * (0.4 + 0.6 * Math.abs(Math.sin(lt + i))));
  }
  // Hàng thông tiền/trung/hậu cảnh.
  [[-420, -60, 1.15], [-250, -120, 0.9], [60, -150, 1.0], [300, -90, 1.2], [440, -40, 0.95],
   [-90, -210, 0.7], [190, -230, 0.65]].forEach(function (d) {
    const x = cx + d[0] * s, y = cy + d[1] * s, k = d[2] * s;
    hop(x - 13 * k, y + 190 * k, 26 * k, 130 * k, 8 * k, "#241A12", alpha);
    [0, 1, 2].forEach(function (tang) {
      const w = (190 - tang * 48) * k, yy = y + (200 - tang * 105) * k;
      daGiac([[x - w / 2, yy], [x + w / 2, yy], [x, yy - 190 * k]],
        tang === 2 ? "#17382A" : "#102A20", alpha);
    });
  });
  lopDoi(cx, cy + 90 * s, s, lt, alpha, ["#14261E", "#0E1E17"]);
  // Lều + lửa trại sáng ấm.
  daGiac([[cx - 360 * s, cy + 420 * s], [cx - 190 * s, cy + 180 * s], [cx - 20 * s, cy + 420 * s]],
    "#B85C38", alpha);
  daGiac([[cx - 255 * s, cy + 420 * s], [cx - 190 * s, cy + 300 * s], [cx - 125 * s, cy + 420 * s]],
    "#5A2E1B", alpha);
  const luaX = cx + 90 * s, luaY = cy + 430 * s;
  const quangLua = c.createRadialGradient(luaX, luaY - 40 * s, 0, luaX, luaY - 40 * s, 300 * s);
  quangLua.addColorStop(0, mauMo("#FFB340", 0.5));
  quangLua.addColorStop(1, mauMo("#FFB340", 0));
  c.save(); c.globalAlpha *= alpha; c.fillStyle = quangLua;
  c.beginPath(); c.arc(luaX, luaY - 40 * s, 300 * s, 0, Math.PI * 2); c.fill(); c.restore();
  net([[luaX - 70 * s, luaY + 16 * s], [luaX + 70 * s, luaY - 8 * s]], "#4A2E1B", 17 * s, alpha);
  net([[luaX - 64 * s, luaY - 10 * s], [luaX + 66 * s, luaY + 18 * s]], "#3A2314", 17 * s, alpha);
  [0, 1, 2].forEach(function (i) {
    const cao = (118 - i * 30 + Math.sin(lt * 7 + i * 2) * 16) * s;
    daGiac([[luaX - (52 - i * 13) * s, luaY], [luaX + (52 - i * 13) * s, luaY],
      [luaX + Math.sin(lt * 5 + i) * 18 * s, luaY - cao]],
      ["#E4572E", "#F59E0B", "#FFE36A"][i], alpha);
  });
  hatBay(lt, 26, "#FFE36A", alpha * 0.55, 3.5);
  quangSang(cx + 340 * s, cy - 450 * s, 210 * s, "#E8EEF5", alpha * 0.55);
  nhanVatCel(cx + 255 * s, cy + 452 * s, s, lt, alpha, "sinh-ton");
  // Bóng đe doạ: mắt sáng trong tối, lộ dần ở hành động/cao trào.
  const lo = beat === "mo-dau" ? 0.25 : ease(clamp(lt / 2.4, 0, 1));
  const bx = cx + 395 * s, by = cy + 120 * s;
  c.save(); c.globalAlpha *= alpha * lo; c.fillStyle = "#05070B";
  c.beginPath(); c.ellipse(bx, by + 150 * s, 105 * s, 185 * s, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(bx, by - 60 * s, 72 * s, 0, Math.PI * 2); c.fill(); c.restore();
  hinhTron(bx - 30 * s, by - 72 * s, 11 * s, "#FFD166", alpha * lo);
  hinhTron(bx + 30 * s, by - 72 * s, 11 * s, "#FFD166", alpha * lo);
  if (canh.so) {
    // Đếm ngược poster lớn.
    const conLai = Math.max(0, canh.so.giaTri - Math.floor(lt));
    st.drawText(dinhDangSo(conLai), cx, cy - 470 * s,
      { size: 150 * s, weight: 800, family: FONT, color: "#FFFFFF", align: "center",
        baseline: "middle", alpha: alpha });
    if (canh.so.nhan) st.drawText(canh.so.nhan.toUpperCase(), cx, cy - 368 * s,
      { size: 32 * s, weight: 800, family: FONT, color: NHAN, align: "center",
        baseline: "middle", alpha: alpha, letterSpacing: 4 });
  }
}
function veMeme(cx, cy, s, lt, alpha, canh, beat) {
  // Matte-gouache nhiều lớp mềm + đầu lớn meme bất đối xứng, đẩy cận reaction.
  halftone("#2B1D19", alpha * 0.07, 46, 6);
  if (beat === "can-mat" || beat === "hanh-dong") {
    for (let i = 0; i < 14; i++) {
      const g = i / 14 * Math.PI * 2 + 0.2;
      const r1 = 430 * s, r2 = (520 + (i % 3) * 60) * s;
      net([[cx + Math.cos(g) * r1, cy + Math.sin(g) * r1 * 0.9],
        [cx + Math.cos(g) * r2, cy + Math.sin(g) * r2 * 0.9]],
        mauMo("#2B1D19", 0.4), 7 * s, alpha);
    }
  }
  lopDoi(cx, cy - 40 * s, s, lt, alpha, ["#D9C7A7", "#B7A27E", "#8F7B5C"]);
  for (let i = 0; i < 5; i++)
    vetCo(cx - 360 * s + i * 180 * s, cy - 430 * s + (i % 2) * 80 * s, 260 * s, 0.03,
      mauMo("#FFFFFF", 0.75), alpha * 0.7, 8);
  // Nhà/lớp cảnh sau lưng.
  hop(cx - 430 * s, cy - 60 * s, 230 * s, 330 * s, 14 * s, "#A9714B", alpha);
  daGiac([[cx - 455 * s, cy - 60 * s], [cx - 315 * s, cy - 210 * s], [cx - 175 * s, cy - 60 * s]],
    "#7A4A2E", alpha);
  hop(cx - 375 * s, cy + 40 * s, 120 * s, 120 * s, 10 * s, "#FFE9A8", alpha);
  const phong = beat === "can-mat" ? 1.35 : beat === "ket" ? 1.18 : 1;
  const k = s * phong;
  const x = cx + 90 * s, y = cy + 470 * s;
  const nhun = Math.sin(lt * 2.2) * 8 * k;
  // Thân áo vẽ hơi cong + tay nét mực đậm.
  daGiac([[x - 150 * k, y], [x - 118 * k, y - 300 * k + nhun], [x + 128 * k, y - 292 * k + nhun],
    [x + 158 * k, y]], NHAN, alpha);
  net([[x - 118 * k, y - 262 * k + nhun], [x - 235 * k, y - 130 * k + Math.sin(lt * 3) * 18 * k]],
    "#2B1D19", 34 * k, alpha);
  net([[x + 122 * k, y - 258 * k + nhun], [x + 238 * k, y - 190 * k - Math.sin(lt * 3) * 22 * k]],
    "#2B1D19", 34 * k, alpha);
  hinhTron(x - 240 * k, y - 124 * k + Math.sin(lt * 3) * 18 * k, 30 * k, "#F2C49B", alpha);
  hinhTron(x + 244 * k, y - 196 * k - Math.sin(lt * 3) * 22 * k, 30 * k, "#F2C49B", alpha);
  // Đầu lớn hơi dẹt/bất đối xứng.
  const hy = y - 470 * k + nhun;
  c.save(); c.globalAlpha *= alpha; c.fillStyle = "#F2C49B";
  c.beginPath(); c.ellipse(x, hy, 205 * k, 178 * k, -0.04, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "#2B1D19"; c.lineWidth = 9 * k; c.stroke(); c.restore();
  // Tóc bết một bên.
  c.save(); c.globalAlpha *= alpha; c.fillStyle = "#2B1D19";
  c.beginPath(); c.ellipse(x - 30 * k, hy - 128 * k, 185 * k, 78 * k, -0.12, Math.PI, Math.PI * 2);
  c.fill(); c.restore();
  // Mí trên nặng, con ngươi thấp, mày lệch.
  const nhin = beat === "can-mat" ? Math.sin(lt * 1.4) * 16 * k : 8 * k;
  [-82, 78].forEach(function (dx, i) {
    const ey = hy - 28 * k + (i ? 14 * k : 0);
    c.save(); c.globalAlpha *= alpha; c.fillStyle = "#FFFFFF";
    c.beginPath(); c.ellipse(x + dx * k, ey, 52 * k, 40 * k, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#2B1D19"; c.lineWidth = 7 * k; c.stroke(); c.restore();
    hinhTron(x + dx * k + nhin, ey + 16 * k, 15 * k, "#141414", alpha);
    // Mí nặng phủ nửa mắt.
    c.save(); c.globalAlpha *= alpha; c.fillStyle = "#E3AC7E";
    c.beginPath(); c.ellipse(x + dx * k, ey - 22 * k, 54 * k, 26 * k, i ? 0.16 : -0.1, Math.PI, Math.PI * 2);
    c.fill(); c.restore();
    net([[x + (dx - 56) * k, ey - 74 * k + (i ? -16 * k : 12 * k)],
      [x + (dx + 56) * k, ey - 88 * k + (i ? 10 * k : -6 * k)]], "#2B1D19", 15 * k, alpha);
  });
  // Mũi lệch + miệng lệch tâm răng đơn giản.
  net([[x + 6 * k, hy + 6 * k], [x - 14 * k, hy + 52 * k], [x + 18 * k, hy + 58 * k]],
    "#B97F57", 9 * k, alpha);
  const moMieng = beat === "ket" ? 0.5 : 1;
  c.save(); c.translate(x - 26 * k, hy + 108 * k); c.rotate(-0.07);
  hop(-86 * k, -26 * k * moMieng, 172 * k, 58 * k * moMieng, 24 * k, "#7A2E22", alpha);
  hop(-78 * k, -24 * k * moMieng, 156 * k, 26 * k * moMieng, 10 * k, "#FFFFFF", alpha);
  net([[0, -24 * k * moMieng], [0, 2 * k]], "#C9B8A6", 6 * k, alpha);
  c.restore();
  hinhTron(x - 150 * k, hy + 66 * k, 30 * k, mauMo("#F49AC1", 0.55), alpha);
  hinhTron(x + 152 * k, hy + 82 * k, 26 * k, mauMo("#F49AC1", 0.55), alpha);
  // Dấu reaction: giọt mồ hôi / dấu chấm than theo nhịp.
  if (beat === "can-mat" || beat === "hanh-dong") {
    const roi = (lt * 0.7) % 1;
    daGiac([[x + 215 * k, hy - 90 * k + roi * 120 * k],
      [x + 192 * k, hy - 34 * k + roi * 120 * k], [x + 238 * k, hy - 34 * k + roi * 120 * k]],
      "#7DD3FC", alpha * (1 - roi * 0.6));
  }
}
function veThanThoai(cx, cy, s, lt, alpha, canh, beat) {
  // Đền/cung điện painterly sáng vàng, nhân vật vòng nguyệt quế, tia quyền năng.
  const quangTroi = c.createRadialGradient(cx, cy - 320 * s, 0, cx, cy - 320 * s, 640 * s);
  quangTroi.addColorStop(0, mauMo("#FFE9A8", 0.85));
  quangTroi.addColorStop(1, mauMo("#FFE9A8", 0));
  c.save(); c.globalAlpha *= alpha; c.fillStyle = quangTroi;
  c.fillRect(cx - 560 * s, cy - 620 * s, 1120 * s, 1180 * s); c.restore();
  for (let i = 0; i < 5; i++)
    vetCo(cx - 380 * s + i * 190 * s, cy - 470 * s + (i % 2) * 66 * s, 270 * s, 0.02,
      mauMo("#FFFFFF", 0.85), alpha * 0.8, 8);
  hatBay(lt, 30, "#FFE36A", alpha * 0.6, 3.5);
  // Đền phía sau: bậc, cột, mái tam giác, vệt cọ đá.
  const ySan = cy + 300 * s, da = "#EFE3C8", daDam = "#C9AE7E";
  for (let i = 0; i < 3; i++)
    hop(cx - (400 - i * 34) * s, ySan + i * 42 * s, (800 - i * 68) * s, 42 * s, 8 * s,
      i % 2 ? daDam : da, alpha);
  for (let i = 0; i < 7; i++) {
    const x = cx - 330 * s + i * 110 * s;
    hop(x - 26 * s, ySan - 430 * s, 52 * s, 430 * s, 10 * s, da, alpha);
    hop(x + 8 * s, ySan - 430 * s, 18 * s, 430 * s, 8 * s, mauMo(daDam, 0.8), alpha);
    hop(x - 36 * s, ySan - 466 * s, 72 * s, 36 * s, 8 * s, da, alpha);
  }
  hop(cx - 400 * s, ySan - 512 * s, 800 * s, 46 * s, 8 * s, da, alpha);
  daGiac([[cx - 400 * s, ySan - 512 * s], [cx, ySan - 680 * s], [cx + 400 * s, ySan - 512 * s]], da, alpha);
  hinhTron(cx, ySan - 572 * s, 40 * s, mauMo(NHAN, 0.95), alpha);
  lopDoi(cx, cy + 210 * s, s, lt, alpha, ["#B7A27E"]);
  // Nhân vật thần thoại: áo choàng, vòng nguyệt quế, tay tròn cổ tay hẹp.
  const x = cx - 60 * s, y = cy + 470 * s;
  const nhun = Math.sin(lt * 2) * 7 * s;
  daGiac([[x - 128 * s, y], [x - 92 * s, y - 330 * s + nhun], [x + 96 * s, y - 330 * s + nhun],
    [x + 140 * s, y]], "#FAF3ED", alpha);
  daGiac([[x - 92 * s, y - 330 * s + nhun], [x + 30 * s, y - 120 * s], [x + 140 * s, y],
    [x + 40 * s, y]], mauMo(NHAN, 0.92), alpha);
  net([[x - 84 * s, y - 296 * s + nhun], [x - 196 * s, y - 168 * s]], "#8A5A3B", 26 * s, alpha);
  hinhTron(x - 202 * s, y - 160 * s, 28 * s, "#C98A5E", alpha);
  const tayX = x + 232 * s, tayY = y - 330 * s + Math.sin(lt * 2.6) * 16 * s;
  net([[x + 88 * s, y - 296 * s + nhun], [tayX, tayY]], "#8A5A3B", 26 * s, alpha);
  hinhTron(tayX, tayY, 29 * s, "#C98A5E", alpha);
  const hy = y - 430 * s + nhun;
  hinhTron(x, hy, 88 * s, "#C98A5E", alpha);
  c.save(); c.globalAlpha *= alpha; c.fillStyle = "#3A2A1A";
  c.beginPath(); c.arc(x, hy - 18 * s, 88 * s, Math.PI * 1.02, Math.PI * 1.98); c.fill(); c.restore();
  // Vòng nguyệt quế lá.
  for (let i = 0; i < 9; i++) {
    const goc = Math.PI * (1.08 + i / 8 * 0.84);
    const lx = x + Math.cos(goc) * 92 * s, ly = hy - 14 * s + Math.sin(goc) * 92 * s;
    c.save(); c.translate(lx, ly); c.rotate(goc + 0.7); c.globalAlpha *= alpha;
    c.fillStyle = "#4C7A3F";
    c.beginPath(); c.ellipse(0, 0, 26 * s, 12 * s, 0, 0, Math.PI * 2); c.fill(); c.restore();
  }
  hinhTron(x - 32 * s, hy + 4 * s, 9 * s, "#141414", alpha);
  hinhTron(x + 32 * s, hy + 4 * s, 9 * s, "#141414", alpha);
  net([[x - 52 * s, hy - 26 * s], [x - 14 * s, hy - 32 * s]], "#3A2A1A", 9 * s, alpha);
  net([[x + 14 * s, hy - 32 * s], [x + 52 * s, hy - 26 * s]], "#3A2A1A", 9 * s, alpha);
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#5A3520"; c.lineWidth = 8 * s;
  c.lineCap = "round"; c.beginPath();
  c.arc(x, hy + 30 * s, 36 * s, Math.PI * 0.2, Math.PI * 0.8); c.stroke(); c.restore();
  // Tia quyền năng từ tay chạm tới mục tiêu (cột đá biến đổi) ở hành động/cao trào.
  if (beat !== "mo-dau") {
    const tien = ease(clamp(lt / 1.6, 0, 1));
    const mucX = cx + 360 * s, mucY = cy + 180 * s;
    const diem = [[tayX, tayY]];
    for (let i = 1; i < 7; i++) {
      const u = i / 7 * tien;
      diem.push([tayX + (mucX - tayX) * u + Math.sin(i * 2.6 + lt * 9) * 30 * s,
        tayY + (mucY - tayY) * u + Math.cos(i * 2.1 + lt * 7) * 24 * s]);
    }
    net(diem, "#FFE36A", 11 * s, alpha);
    net(diem, "#FFFFFF", 5 * s, alpha);
    // Mục tiêu: tượng/cột nứt sáng rồi hoá vàng.
    hop(mucX - 52 * s, mucY - 60 * s, 104 * s, 250 * s, 16 * s,
      phaMau("#9AA7B4", "#F5C518", tien), alpha);
    hinhTron(mucX, mucY - 112 * s, 52 * s, phaMau("#9AA7B4", "#F5C518", tien), alpha);
    for (let i = 0; i < 14; i++) {
      const goc = i * 2.4 + lt * 2;
      hinhTron(mucX + Math.cos(goc) * 105 * s, mucY + 40 * s + Math.sin(goc) * 130 * s,
        8 * s, "#FFE36A", alpha * tien);
    }
  }
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#FFFFFF", 0.22));
  if (BIEN_THE !== "sinh-ton") {
    mayTroi(lt, "#FFFFFF", alpha * 0.32);
    hatBay(lt, 22, "#FFFFFF", alpha * 0.4, 3);
  }
  const safe = st.safe;
  const ySau = veTieuDe(canh.chu || "Tranh vẽ", lt, alpha,
    { mau: CHU, mauGach: NHAN, mauNhan: NHAN, can: "center" });
  const beat = canh.hinh || "mo-dau";
  const yDay = safe.y + safe.h - ((canh.nguon || DATA.nguon) ? 52 : 0);
  const cx = safe.x + safe.w / 2;
  const cy = ySau + (yDay - ySau) * 0.53;
  const s = Math.min(safe.w, (yDay - ySau) * 0.96) / 1030;
  const p = vao(lt, 0.05, 0.6);
  mayQuayTroi(lt, alpha, 0.8);
  apDungVao(p, cx, cy, 0, 70);
  if (BIEN_THE === "sinh-ton") veSinhTon(cx, cy, s, lt, alpha, canh, beat);
  else if (BIEN_THE === "meme") veMeme(cx, cy, s, lt, alpha, canh, beat);
  else if (BIEN_THE === "than-thoai") veThanThoai(cx, cy, s, lt, alpha, canh, beat);
  else veGouache(cx, cy, s, lt, alpha, canh, beat);
  c.restore();
  c.restore();
  hatGiayTranh(alpha, BIEN_THE === "sinh-ton" ? "#FFFFFF" : "#3A2E1E", 420);
  // Thoại THẺ đầu tiên thành bong bóng giấy góc trên; SỐ lớn đáy (trừ sinh tồn đã có đếm ngược).
  const the = (canh.the || []).map(function (t) { return tachNhieu(t)[0]; }).filter(Boolean);
  if (the[0]) {
    const rong = Math.min(safe.w * 0.72, Math.max(280, doRong(the[0], 36, 800) + 76));
    hop(cx - rong / 2 + 7, ySau + 29, rong, 96, 30, mauMo("#000000", 0.25), alpha);
    hop(cx - rong / 2, ySau + 18, rong, 96, 30, mauMo("#FFFDF6", 0.94), alpha);
    daGiac([[cx - 26, ySau + 112], [cx + 30, ySau + 112], [cx - 4, ySau + 152]],
      mauMo("#FFFDF6", 0.94), alpha);
    vetSang(cx - rong / 2, ySau + 18, rong, 96, 30, clamp((lt - 0.4) / 1.1, 0, 1), alpha);
    veChuDong(the[0], cx, ySau + 38, { co: 36, dam: 800, mau: "#241C12", can: "center",
      rong: rong - 48, maxDong: 2, alpha: alpha, caoDong: 44 });
  }
  if (canh.so && BIEN_THE !== "sinh-ton") {
    const chuSo = dinhDangSo(canh.so.giaTri * ease(clamp(lt / 1.4, 0, 1))) +
      (canh.so.donVi ? " " + canh.so.donVi : "");
    const rongSo = Math.min(safe.w * 0.86, doRong(chuSo, 68, 800) + 110);
    hop(cx - rongSo / 2 + 6, yDay - 92, rongSo, 96, 30, mauMo("#000000", 0.25), alpha);
    hop(cx - rongSo / 2, yDay - 102, rongSo, 96, 30, mauMo("#FFFDF6", 0.92), alpha);
    vetSang(cx - rongSo / 2, yDay - 102, rongSo, 96, 30, clamp((lt - 0.5) / 1.1, 0, 1), alpha);
    if (beat === "ket")
      phaoGiay(cx, yDay - 110, clamp((lt - 0.45) / 1.35, 0, 1), alpha,
        [NHAN, "#F5C518", "#2A9D8F", "#F15BB5"]);
    st.drawText(chuSo, cx, yDay - 10, {
      size: chonCo(chuSo, 68, 32, 800, safe.w * 0.8, 1), weight: 800, family: FONT,
      color: NHAN, align: "center", baseline: "bottom", alpha: alpha, maxWidth: safe.w * 0.8,
    });
    if (canh.so.nhan) st.drawText(canh.so.nhan.toUpperCase(), cx, yDay - 114, {
      size: 27, weight: 800, family: FONT, color: MO, align: "center", baseline: "bottom",
      alpha: alpha, letterSpacing: 3, maxWidth: safe.w * 0.8,
    });
  }
  veNguon(canh, alpha, MO, "center");
  hatGiay(alpha * 0.05, lt);
  toiGoc(alpha * (BIEN_THE === "sinh-ton" ? 0.7 : 0.4));
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "tranh-ve",
    tenMacDinh: "Tranh vẽ code rút gọn",
    nen: "#7FB2D9",
    maVe: MA_VE,
  });
}
