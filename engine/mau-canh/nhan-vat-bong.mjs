// Mẫu cảnh "nhan-vat-bong": cảnh nhân vật phẳng/bóng vẽ code (bản rút gọn
// của các phong cách nhân vật gốc — không asset diễn xuất vẽ riêng từng chủ
// đề; giữ hai nhân vật đầu to, nhân vật phẳng + dial, cú/thỏ ngụ ngôn,
// cắt giấy sơ đồ và đêm noir đèn quét bằng hình phẳng vẽ code).
// Biến thể preset (bienThe): cham-biem | phang-mau-dam | ngu-ngon |
//   cat-giay | noir-dem.
// CHỮ = tiêu đề/câu chốt; THẺ = "Tên | ghi chú" (thoại/nhãn, tối đa 4);
// SỐ = con số trên dial/panel. HÌNH: mo-dau | dien | cao-trao | ket.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#10131C";
const CHINH = MAU_CHINH || "#22D3EE";
const NHAN = MAU_NHAN || "#F97316";
const CHU = mauChuTren(NEN, CHINH);
const MO = phaMau(CHU, NEN, 0.45);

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
// Nhân vật đầu to phẳng: đầu tròn lớn, thân nhỏ, tay hai đoạn, biểu cảm đổi theo kieuMat.
function nhanVatDauTo(x, y, s, mauAo, mauDa, kieuMat, lt, alpha, huong) {
  const nhun = Math.sin(lt * 2.6 + x * 0.01) * 7 * s;
  const h = huong || 1;
  // Chân + thân.
  net([[x - 12 * s, y - 96 * s], [x - 34 * s, y]], phaMau(NEN, "#000000", 0.45), 17 * s, alpha);
  net([[x + 16 * s, y - 96 * s], [x + 44 * s, y]], phaMau(NEN, "#000000", 0.45), 17 * s, alpha);
  daGiac([[x - 58 * s, y - 92 * s], [x - 44 * s, y - 228 * s], [x + 48 * s, y - 228 * s],
    [x + 62 * s, y - 92 * s]], mauAo, alpha);
  // Tay hai đoạn: vai -> khuỷu -> bàn tay, vung theo nhịp.
  const vung = Math.sin(lt * 3.4 + x * 0.02) * 26 * s;
  net([[x + h * 42 * s, y - 205 * s], [x + h * 105 * s, y - 150 * s + vung],
    [x + h * 138 * s, y - 205 * s - vung]], mauAo, 24 * s, alpha);
  hinhTron(x + h * 140 * s, y - 208 * s - vung, 19 * s, mauDa, alpha);
  net([[x - h * 42 * s, y - 205 * s], [x - h * 92 * s, y - 128 * s - vung * 0.5],
    [x - h * 70 * s, y - 76 * s]], mauAo, 24 * s, alpha);
  hinhTron(x - h * 68 * s, y - 72 * s, 19 * s, mauDa, alpha);
  // Đầu to.
  const hy = y - 330 * s + nhun;
  hinhTron(x, hy, 104 * s, mauDa, alpha);
  // Tóc chỏm.
  c.save(); c.globalAlpha *= alpha; c.fillStyle = phaMau(NEN, "#000000", 0.55);
  c.beginPath(); c.arc(x, hy - 16 * s, 104 * s, Math.PI * 1.02, Math.PI * 1.98); c.fill(); c.restore();
  // Mắt/mày/miệng theo biểu cảm.
  const matY = hy + 6 * s;
  if (kieuMat === "ngac-nhien") {
    hinhTron(x - 38 * s, matY, 17 * s, "#FFFFFF", alpha);
    hinhTron(x + 38 * s, matY, 17 * s, "#FFFFFF", alpha);
    hinhTron(x - 38 * s + h * 5 * s, matY, 8 * s, "#141414", alpha);
    hinhTron(x + 38 * s + h * 5 * s, matY, 8 * s, "#141414", alpha);
    hinhTron(x + h * 8 * s, hy + 52 * s, 19 * s, "#7A2E22", alpha);
    net([[x - 58 * s, matY - 42 * s], [x - 20 * s, matY - 52 * s]], "#141414", 8 * s, alpha);
    net([[x + 20 * s, matY - 52 * s], [x + 58 * s, matY - 42 * s]], "#141414", 8 * s, alpha);
  } else if (kieuMat === "mia-mai") {
    net([[x - 56 * s, matY], [x - 20 * s, matY + 6 * s]], "#141414", 9 * s, alpha);
    hinhTron(x + 38 * s, matY, 10 * s, "#141414", alpha);
    net([[x - 60 * s, matY - 38 * s], [x - 18 * s, matY - 26 * s]], "#141414", 9 * s, alpha);
    net([[x + 18 * s, matY - 44 * s], [x + 58 * s, matY - 34 * s]], "#141414", 9 * s, alpha);
    c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#141414"; c.lineWidth = 9 * s;
    c.lineCap = "round"; c.beginPath();
    c.arc(x + 6 * s, hy + 40 * s, 42 * s, Math.PI * 0.12, Math.PI * 0.62); c.stroke(); c.restore();
  } else {
    hinhTron(x - 38 * s, matY, 10 * s, "#141414", alpha);
    hinhTron(x + 38 * s, matY, 10 * s, "#141414", alpha);
    c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#141414"; c.lineWidth = 9 * s;
    c.lineCap = "round"; c.beginPath();
    c.arc(x, hy + 34 * s, 44 * s, Math.PI * 0.18, Math.PI * 0.82); c.stroke(); c.restore();
  }
  // Má hồng.
  hinhTron(x - 66 * s, hy + 40 * s, 16 * s, mauMo("#F49AC1", 0.65), alpha);
  hinhTron(x + 66 * s, hy + 40 * s, 16 * s, mauMo("#F49AC1", 0.65), alpha);
}
function bongThoai(x, y, chu, alpha, huong) {
  if (!chu) return;
  const rong = Math.min(430, Math.max(210, doRong(chu, 34, 800) + 64));
  hop(x - rong / 2, y - 52, rong, 104, 30, "#FFFFFF", alpha);
  daGiac([[x + (huong || 1) * 30, y + 48], [x + (huong || 1) * 78, y + 48],
    [x + (huong || 1) * 44, y + 104]], "#FFFFFF", alpha);
  veChuDong(chu, x, y - 34, { co: 34, dam: 800, mau: "#16181D", can: "center",
    rong: rong - 44, maxDong: 2, alpha: alpha, caoDong: 42 });
}
function veChamBiem(cx, cy, s, lt, alpha, canh, beat) {
  // Trang đen phấn: hai nhân vật hai phía bàn, domino hậu quả đổ nhịp đều.
  c.save(); c.globalAlpha *= alpha * 0.5; c.strokeStyle = mauMo("#FFFFFF", 0.16); c.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    c.beginPath(); c.moveTo(cx - 440 * s, cy - 420 * s + i * 130 * s);
    c.lineTo(cx + 440 * s, cy - 420 * s + i * 130 * s); c.stroke();
  }
  c.restore();
  const matSan = cy + 330 * s;
  hop(cx - 460 * s, matSan, 920 * s, 18 * s, 9 * s, mauMo(CHU, 0.5), alpha);
  nhanVatDauTo(cx - 255 * s, matSan, s, CHINH, "#F2C49B",
    beat === "cao-trao" ? "mia-mai" : "thuong", lt, alpha, 1);
  nhanVatDauTo(cx + 265 * s, matSan, s, NHAN, "#C98A5E",
    beat === "cao-trao" ? "ngac-nhien" : "thuong", lt + 1.3, alpha, -1);
  // Bàn giữa + đạo cụ cốc/bảng.
  hop(cx - 150 * s, matSan - 128 * s, 300 * s, 30 * s, 10 * s, phaMau(NEN, "#8A5A33", 0.85), alpha);
  net([[cx - 120 * s, matSan - 98 * s], [cx - 140 * s, matSan]], phaMau(NEN, "#8A5A33", 0.85), 16 * s, alpha);
  net([[cx + 120 * s, matSan - 98 * s], [cx + 140 * s, matSan]], phaMau(NEN, "#8A5A33", 0.85), 16 * s, alpha);
  hop(cx - 46 * s, matSan - 196 * s, 92 * s, 68 * s, 10 * s, "#FFFFFF", alpha);
  net([[cx - 28 * s, matSan - 172 * s], [cx + 28 * s, matSan - 172 * s]], "#16181D", 7 * s, alpha);
  net([[cx - 28 * s, matSan - 150 * s], [cx + 12 * s, matSan - 150 * s]], "#16181D", 7 * s, alpha);
  // Domino hậu quả phía trên bàn đổ lần lượt.
  for (let i = 0; i < 6; i++) {
    const x = cx - 300 * s + i * 118 * s, y = cy - 330 * s;
    const doGoc = ease(clamp(lt * 0.9 - i * 0.32, 0, 1)) * (beat === "mo-dau" ? 0.25 : 1.15);
    c.save(); c.translate(x, y + 92 * s); c.rotate(doGoc);
    hop(-26 * s, -92 * s, 52 * s, 92 * s, 9 * s, i === 5 ? "#EF4444" : phaMau(NEN, CHU, 0.8), alpha);
    hinhTron(0, -62 * s, 8 * s, NEN, alpha);
    hinhTron(0, -28 * s, 8 * s, NEN, alpha);
    c.restore();
  }
  const the = (canh.the || []).map(function (t) { return tachNhieu(t)[0]; });
  bongThoai(cx - 255 * s, cy - 560 * s, the[0] || "", alpha, 1);
  bongThoai(cx + 265 * s, cy - 560 * s, the[1] || "", alpha, -1);
  if (beat === "ket" || beat === "cao-trao") {
    // Panel phán quyết đập theo xung.
    const p = vao(lt, 0.4, 0.4);
    apDungVao(p, cx, cy + 452 * s, 0, 60);
    hop(cx - 330 * s, cy + 398 * s, 660 * s, 108 * s, 22 * s, "#EF4444", alpha);
    st.drawText((the[2] || "KẾT LUẬN GẮT").toUpperCase(), cx, cy + 453 * s,
      { size: 44 * s, weight: 800, family: FONT, color: "#FFFFFF", align: "center",
        baseline: "middle", alpha: alpha, maxWidth: 620 * s });
    c.restore();
  }
}
function vePhangMauDam(cx, cy, s, lt, alpha, canh, beat) {
  // Bối cảnh phẳng bão hoà đổi theo boCuc: ngân hàng / lớp học / chợ (vẽ code).
  const matSan = cy + 360 * s;
  if (BO_CUC === 2) {
    // Lớp học: bảng đen + bàn ghế.
    hop(cx - 400 * s, cy - 430 * s, 800 * s, 430 * s, 18 * s, "#1F4D3A", alpha);
    vienHop(cx - 400 * s, cy - 430 * s, 800 * s, 430 * s, 18 * s, "#8A5A33", 14 * s, alpha);
    for (let i = 0; i < 4; i++)
      net([[cx - 330 * s, cy - 340 * s + i * 82 * s],
        [cx - 330 * s + (300 + (i % 2) * 190) * s, cy - 340 * s + i * 82 * s]],
        mauMo("#FFFFFF", 0.8), 9 * s, alpha);
  } else if (BO_CUC === 3) {
    // Chợ: mái che sọc + quầy hàng.
    for (let i = 0; i < 8; i++)
      daGiac([[cx - 440 * s + i * 110 * s, cy - 300 * s], [cx - 385 * s + i * 110 * s, cy - 430 * s],
        [cx - 330 * s + i * 110 * s, cy - 300 * s]], i % 2 ? NHAN : "#FFFFFF", alpha);
    hop(cx - 420 * s, cy + 120 * s, 840 * s, 44 * s, 12 * s, "#8A5A33", alpha);
    for (let i = 0; i < 9; i++)
      hinhTron(cx - 360 * s + i * 90 * s, cy + 84 * s, 34 * s,
        ["#EF4444", "#F59E0B", "#22C55E"][i % 3], alpha);
  } else {
    // Ngân hàng: cột trụ + mái tam giác + đồng xu.
    daGiac([[cx - 430 * s, cy - 300 * s], [cx, cy - 470 * s], [cx + 430 * s, cy - 300 * s]],
      phaMau(NEN, "#FFFFFF", 0.55), alpha);
    for (let i = 0; i < 5; i++)
      hop(cx - 380 * s + i * 175 * s, cy - 285 * s, 62 * s, 520 * s, 12 * s,
        phaMau(NEN, "#FFFFFF", 0.68), alpha);
    hop(cx - 440 * s, cy + 235 * s, 880 * s, 42 * s, 12 * s, phaMau(NEN, "#FFFFFF", 0.55), alpha);
  }
  hop(cx - 470 * s, matSan, 940 * s, 20 * s, 10 * s, mauMo(CHU, 0.45), alpha);
  nhanVatDauTo(cx - 240 * s, matSan, s * 1.02, "#2563EB", "#F2C49B", "thuong", lt, alpha, 1);
  nhanVatDauTo(cx + 285 * s, matSan, s * 0.94, "#DB2777", "#8A5A3B",
    beat === "cao-trao" ? "ngac-nhien" : "thuong", lt + 0.8, alpha, -1);
  // Dial mang con số quét theo SỐ.
  const dx = cx + 30 * s, dy = cy - 130 * s, r = 128 * s;
  hinhTron(dx, dy, r, "#FFFFFF", alpha);
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = phaMau(NEN, "#000000", 0.4); c.lineWidth = 10 * s;
  c.beginPath(); c.arc(dx, dy, r, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i <= 10; i++) {
    const goc = Math.PI * (0.8 + i / 10 * 1.4);
    c.beginPath();
    c.moveTo(dx + Math.cos(goc) * r * 0.8, dy + Math.sin(goc) * r * 0.8);
    c.lineTo(dx + Math.cos(goc) * r * 0.94, dy + Math.sin(goc) * r * 0.94);
    c.stroke();
  }
  const quet = ease(clamp(lt / 2, 0, 1));
  const gocKim = Math.PI * (0.8 + quet * 1.15);
  c.strokeStyle = "#EF4444"; c.lineWidth = 13 * s; c.lineCap = "round";
  c.beginPath(); c.moveTo(dx, dy);
  c.lineTo(dx + Math.cos(gocKim) * r * 0.72, dy + Math.sin(gocKim) * r * 0.72); c.stroke();
  c.restore();
  hinhTron(dx, dy, 18 * s, "#16181D", alpha);
  if (canh.so) {
    const chuSo = dinhDangSo(canh.so.giaTri * quet) + (canh.so.donVi ? " " + canh.so.donVi : "");
    st.drawText(chuSo, dx, dy + r + 58 * s, { size: 52 * s, weight: 800, family: FONT,
      color: CHU, align: "center", baseline: "middle", alpha: alpha, maxWidth: 420 * s });
  }
  const the = (canh.the || []).map(function (t) { return tachNhieu(t)[0]; });
  bongThoai(cx - 240 * s, cy - 560 * s, the[0] || "", alpha, 1);
  bongThoai(cx + 285 * s, cy - 540 * s, the[1] || "", alpha, -1);
}
function veNguNgon(cx, cy, s, lt, alpha, canh, beat) {
  // Ngụ ngôn cú máy + thỏ: poster nhân vật lớn, song sắt sập ở cao trào.
  const matSan = cy + 400 * s;
  // Thị trấn bóng phía sau.
  for (let i = 0; i < 7; i++) {
    const w = (90 + (i * 37) % 70) * s, h = (180 + (i * 61) % 220) * s;
    hop(cx - 450 * s + i * 135 * s, matSan - h, w, h, 8 * s, phaMau(NEN, CHU, 0.24), alpha);
    hinhTron(cx - 450 * s + i * 135 * s + w / 2, matSan - h + 44 * s, 11 * s,
      mauMo(NHAN, 0.9), alpha * (0.5 + 0.5 * Math.sin(lt * 2 + i * 1.7)));
  }
  hop(cx - 470 * s, matSan, 940 * s, 20 * s, 10 * s, mauMo(CHU, 0.5), alpha);
  // Cú máy: thân tròn, mắt ống kính lớn, cánh cơ khí, ăng-ten.
  const ox = cx - 215 * s, oy = matSan - 300 * s + Math.sin(lt * 1.8) * 12 * s;
  daGiac([[ox - 130 * s, oy - 40 * s], [ox - 265 * s, oy + 70 * s + Math.sin(lt * 3) * 22 * s],
    [ox - 120 * s, oy + 130 * s]], phaMau(NEN, CHINH, 0.55), alpha);
  daGiac([[ox + 130 * s, oy - 40 * s], [ox + 250 * s, oy + 60 * s - Math.sin(lt * 3) * 22 * s],
    [ox + 120 * s, oy + 130 * s]], phaMau(NEN, CHINH, 0.55), alpha);
  c.save(); c.globalAlpha *= alpha; c.fillStyle = phaMau(NEN, CHU, 0.82);
  c.beginPath(); c.ellipse(ox, oy, 165 * s, 205 * s, 0, 0, Math.PI * 2); c.fill(); c.restore();
  net([[ox, oy - 205 * s], [ox, oy - 285 * s]], CHU, 9 * s, alpha);
  hinhTron(ox, oy - 300 * s, 17 * s, "#EF4444", alpha * (0.5 + 0.5 * Math.sin(lt * 4)));
  [-72, 72].forEach(function (dx) {
    hinhTron(ox + dx * s, oy - 78 * s, 58 * s, "#FFFFFF", alpha);
    hinhTron(ox + dx * s, oy - 78 * s, 34 * s, phaMau(NEN, CHINH, 0.7), alpha);
    hinhTron(ox + dx * s, oy - 78 * s, 16 * s, "#0B0F17", alpha);
    hinhTron(ox + dx * s - 12 * s, oy - 92 * s, 7 * s, "#FFFFFF", alpha);
  });
  daGiac([[ox - 30 * s, oy - 6 * s], [ox + 30 * s, oy - 6 * s], [ox, oy + 44 * s]], NHAN, alpha);
  // Bảng điểm an toàn trên ngực cú.
  hop(ox - 92 * s, oy + 78 * s, 184 * s, 62 * s, 16 * s, mauMo("#000000", 0.55), alpha);
  hop(ox - 78 * s, oy + 98 * s, 156 * s * ease(clamp(lt / 2.2, 0, 1)), 22 * s, 11 * s, "#22C55E", alpha);
  // Thỏ: tai dài, thân bầu, mắt nhìn camera ở kết.
  const rx = cx + 265 * s, ry = matSan;
  const nhayTho = Math.abs(Math.sin(lt * 2.2)) * 26 * s;
  [-38, 38].forEach(function (dx, i) {
    c.save(); c.translate(rx + dx * s, ry - 430 * s - nhayTho);
    c.rotate((i ? 1 : -1) * 0.14 + Math.sin(lt * 2.2 + i) * 0.06);
    c.globalAlpha *= alpha; c.fillStyle = phaMau(NEN, "#FFFFFF", 0.88);
    c.beginPath(); c.ellipse(0, -105 * s, 34 * s, 118 * s, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = mauMo("#F49AC1", 0.85);
    c.beginPath(); c.ellipse(0, -100 * s, 16 * s, 86 * s, 0, 0, Math.PI * 2); c.fill();
    c.restore();
  });
  c.save(); c.globalAlpha *= alpha; c.fillStyle = phaMau(NEN, "#FFFFFF", 0.88);
  c.beginPath(); c.ellipse(rx, ry - 150 * s - nhayTho, 118 * s, 155 * s, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(rx, ry - 345 * s - nhayTho, 96 * s, 0, Math.PI * 2); c.fill(); c.restore();
  hinhTron(rx - 34 * s, ry - 360 * s - nhayTho, 11 * s, "#141414", alpha);
  hinhTron(rx + 34 * s, ry - 360 * s - nhayTho, 11 * s, "#141414", alpha);
  hinhTron(rx, ry - 322 * s - nhayTho, 13 * s, "#F49AC1", alpha);
  net([[rx, ry - 310 * s - nhayTho], [rx, ry - 288 * s - nhayTho]], "#141414", 6 * s, alpha);
  hop(rx - 17 * s, ry - 290 * s - nhayTho, 34 * s, 30 * s, 6 * s, "#FFFFFF", alpha);
  // Huy chương điểm an toàn rơi + song sắt sập quanh cả hai ở cao trào/kết.
  if (beat === "cao-trao" || beat === "ket") {
    const sap = ease(clamp(lt / 1.5, 0, 1));
    for (let i = 0; i < 9; i++) {
      const x = cx - 420 * s + i * 105 * s;
      const cao = sap * 780 * s;
      hop(x - 13 * s, matSan - cao, 26 * s, cao, 10 * s, phaMau(NEN, "#9AA7B4", 0.9), alpha);
    }
    hop(cx - 455 * s, matSan - sap * 780 * s - 34 * s, 910 * s, 34 * s, 12 * s,
      phaMau(NEN, "#9AA7B4", 0.95), alpha);
    const hy = cy - 480 * s + ease(clamp(lt / 1.2, 0, 1)) * 190 * s;
    hinhTron(cx + 30 * s, hy, 52 * s, "#F5C518", alpha);
    st.drawText("★", cx + 30 * s, hy + 2, { size: 56 * s, weight: 800, family: FONT,
      color: "#7A5A06", align: "center", baseline: "middle", alpha: alpha });
  }
  const the = (canh.the || []).map(function (t) { return tachNhieu(t)[0]; });
  bongThoai(ox, cy - 620 * s, the[0] || "", alpha, 1);
  bongThoai(rx, cy - 620 * s, the[1] || "", alpha, -1);
}
function veCatGiay(cx, cy, s, lt, alpha, canh, beat) {
  // Sơ đồ vụ trộm cắt giấy: lưới blueprint, nhân vật giấy viền trắng, sợi đỏ manh mối.
  c.save(); c.globalAlpha *= alpha * 0.55; c.strokeStyle = mauMo(CHINH, 0.3); c.lineWidth = 2;
  for (let x = cx - 460 * s; x <= cx + 460 * s; x += 58 * s) {
    c.beginPath(); c.moveTo(x, cy - 540 * s); c.lineTo(x, cy + 480 * s); c.stroke();
  }
  for (let y = cy - 540 * s; y <= cy + 480 * s; y += 58 * s) {
    c.beginPath(); c.moveTo(cx - 460 * s, y); c.lineTo(cx + 460 * s, y); c.stroke();
  }
  c.restore();
  // Mặt bằng phòng vẽ nét đứt.
  net([[cx - 400 * s, cy - 380 * s], [cx + 400 * s, cy - 380 * s], [cx + 400 * s, cy + 300 * s],
    [cx - 400 * s, cy + 300 * s], [cx - 400 * s, cy - 380 * s]], mauMo(CHU, 0.85), 6 * s, alpha, [18, 12]);
  net([[cx - 60 * s, cy - 380 * s], [cx - 60 * s, cy - 60 * s], [cx + 190 * s, cy - 60 * s]],
    mauMo(CHU, 0.6), 5 * s, alpha, [14, 11]);
  // Ảnh bằng chứng ghim góc, khoanh tròn đỏ.
  [[-300, -300], [285, -285], [300, 150]].forEach(function (d, i) {
    const x = cx + d[0] * s, y = cy + d[1] * s;
    c.save(); c.translate(x, y); c.rotate((i - 1) * 0.09);
    hop(-92 * s, -72 * s, 184 * s, 144 * s, 8 * s, "#FAF3ED", alpha);
    hop(-76 * s, -56 * s, 152 * s, 96 * s, 6 * s, phaMau(NEN, CHINH, 0.4), alpha);
    hinhTron(0, -72 * s, 13 * s, "#E5484D", alpha);
    c.restore();
    if (i === 1) {
      c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#E5484D"; c.lineWidth = 7 * s;
      c.beginPath(); c.ellipse(x, y, 118 * s, 88 * s, -0.1, 0, Math.PI * 2); c.stroke(); c.restore();
    }
  });
  // Nhân vật cắt giấy: bóng lệch + viền trắng dày quanh hình phẳng.
  const veGiay = function (x, y, mauAo, matNa) {
    const bong = 16 * s;
    hinhTron(x + bong, y - 300 * s + bong, 96 * s, mauMo("#000000", 0.4), alpha);
    hinhTron(x, y - 300 * s, 104 * s, "#FAF3ED", alpha);
    hinhTron(x, y - 300 * s, 92 * s, "#F2C49B", alpha);
    daGiac([[x - 78 * s, y], [x - 58 * s, y - 205 * s], [x + 58 * s, y - 205 * s], [x + 78 * s, y]],
      "#FAF3ED", alpha);
    daGiac([[x - 64 * s, y], [x - 46 * s, y - 196 * s], [x + 46 * s, y - 196 * s], [x + 64 * s, y]],
      mauAo, alpha);
    if (matNa) {
      hop(x - 92 * s, y - 338 * s, 184 * s, 58 * s, 28 * s, "#16181D", alpha);
      hinhTron(x - 40 * s, y - 309 * s, 13 * s, "#FFFFFF", alpha);
      hinhTron(x + 40 * s, y - 309 * s, 13 * s, "#FFFFFF", alpha);
    } else {
      hinhTron(x - 36 * s, y - 312 * s, 11 * s, "#141414", alpha);
      hinhTron(x + 36 * s, y - 312 * s, 11 * s, "#141414", alpha);
      net([[x - 30 * s, y - 258 * s], [x + 30 * s, y - 258 * s]], "#141414", 8 * s, alpha);
      hop(x - 96 * s, y - 404 * s, 192 * s, 34 * s, 14 * s, "#2B3A55", alpha); // mũ thám tử
      hop(x - 58 * s, y - 462 * s, 116 * s, 66 * s, 14 * s, "#2B3A55", alpha);
    }
  };
  const matSan = cy + 330 * s;
  veGiay(cx - 235 * s, matSan, "#2B3A55", false);
  veGiay(cx + 245 * s, matSan, "#5B2333", beat === "cao-trao" || beat === "ket");
  // Sợi chỉ đỏ lần theo manh mối giữa các ảnh và nhân vật.
  const tien = ease(clamp(lt / 2.2, 0, 1));
  const diem = [[cx - 300 * s, cy - 300 * s], [cx - 235 * s, matSan - 300 * s],
    [cx + 285 * s, cy - 285 * s], [cx + 245 * s, matSan - 300 * s], [cx + 300 * s, cy + 150 * s]];
  const ve = [];
  const tong = diem.length - 1, den = tien * tong;
  for (let i = 0; i <= Math.floor(den); i++) ve.push(diem[i]);
  if (den < tong) {
    const i = Math.floor(den), u = den - i;
    ve.push([diem[i][0] + (diem[i + 1][0] - diem[i][0]) * u,
             diem[i][1] + (diem[i + 1][1] - diem[i][1]) * u]);
  }
  net(ve, "#E5484D", 6 * s, alpha);
  const the = (canh.the || []).map(function (t) { return tachNhieu(t)[0]; });
  bongThoai(cx - 235 * s, cy - 560 * s, the[0] || "", alpha, 1);
  bongThoai(cx + 245 * s, cy - 560 * s, the[1] || "", alpha, -1);
}
function veNoirDem(cx, cy, s, lt, alpha, canh, beat) {
  // Đêm noir: hồ núi, trực thăng quét đèn thể tích giả lập, cửa sổ hổ phách.
  // Sao + trăng.
  for (let i = 0; i < 60; i++) {
    const x = cx - 460 * s + Math.abs(Math.sin(i * 91.7) * 920) * s;
    const y = cy - 540 * s + Math.abs(Math.sin(i * 47.3) * 420) * s;
    hinhTron(x, y, 2.6 * s, mauMo("#FFFFFF", 0.8), alpha * (0.4 + 0.6 * Math.abs(Math.sin(lt + i))));
  }
  hinhTron(cx + 350 * s, cy - 440 * s, 46 * s, "#F5EFE0", alpha);
  hinhTron(cx + 332 * s, cy - 452 * s, 40 * s, NEN, alpha);
  // Dãy núi + hồ phản chiếu.
  daGiac([[cx - 480 * s, cy + 90 * s], [cx - 260 * s, cy - 260 * s], [cx - 60 * s, cy + 90 * s]],
    phaMau(NEN, CHINH, 0.2), alpha);
  daGiac([[cx - 120 * s, cy + 90 * s], [cx + 150 * s, cy - 330 * s], [cx + 480 * s, cy + 90 * s]],
    phaMau(NEN, CHINH, 0.3), alpha);
  hop(cx - 480 * s, cy + 90 * s, 960 * s, 380 * s, 6 * s, phaMau(NEN, "#0E2A44", 0.85), alpha);
  for (let i = 0; i < 16; i++) {
    const y = cy + 130 * s + i * 21 * s;
    const w = (60 + (i * 53) % 190) * s;
    net([[cx - 380 * s + (i * 97) % 620 * s, y], [cx - 380 * s + (i * 97) % 620 * s + w, y]],
      mauMo(NHAN, 0.4), 5 * s, alpha);
  }
  // Nhà nhỏ cửa sổ hổ phách sáng trước khi lộ nguồn.
  hop(cx + 235 * s, cy - 40 * s, 170 * s, 130 * s, 8 * s, phaMau(NEN, "#000000", 0.45), alpha);
  daGiac([[cx + 218 * s, cy - 40 * s], [cx + 320 * s, cy - 128 * s], [cx + 422 * s, cy - 40 * s]],
    phaMau(NEN, "#000000", 0.6), alpha);
  const am = beat === "ket" ? Math.max(0, 1 - lt / 1.6) : ease(clamp(lt / 1.4, 0, 1));
  hop(cx + 285 * s, cy - 6 * s, 70 * s, 66 * s, 8 * s, mauMo(NHAN, 0.25 + am * 0.75), alpha);
  // Trực thăng + nón đèn quét qua lại, tắt ở kết.
  const hx = cx - 190 * s + Math.sin(lt * 0.45) * 190 * s;
  const hy = cy - 400 * s + Math.cos(lt * 0.7) * 26 * s;
  const mucDen = beat === "ket" ? Math.max(0, 1 - lt / 1.8) : 1;
  if (mucDen > 0.02) {
    const tx = hx + Math.sin(lt * 0.8) * 300 * s, ty = cy + 300 * s;
    const g = c.createLinearGradient(hx, hy, tx, ty);
    g.addColorStop(0, mauMo("#FFF3C4", 0.5 * mucDen));
    g.addColorStop(1, mauMo("#FFF3C4", 0.04));
    c.save(); c.globalAlpha *= alpha; c.fillStyle = g;
    c.beginPath(); c.moveTo(hx, hy + 30 * s);
    c.lineTo(tx - 175 * s, ty); c.lineTo(tx + 175 * s, ty); c.closePath(); c.fill(); c.restore();
    c.save(); c.globalAlpha *= alpha * mucDen; c.fillStyle = mauMo("#FFF3C4", 0.35);
    c.beginPath(); c.ellipse(tx, ty, 185 * s, 46 * s, 0, 0, Math.PI * 2); c.fill(); c.restore();
  }
  c.save(); c.globalAlpha *= alpha; c.fillStyle = phaMau(NEN, "#000000", 0.55);
  c.beginPath(); c.ellipse(hx, hy, 105 * s, 52 * s, 0, 0, Math.PI * 2); c.fill(); c.restore();
  daGiac([[hx + 90 * s, hy - 16 * s], [hx + 235 * s, hy - 42 * s], [hx + 235 * s, hy - 8 * s],
    [hx + 90 * s, hy + 18 * s]], phaMau(NEN, "#000000", 0.55), alpha);
  const canhQuay = Math.sin(lt * 26) * 210 * s;
  net([[hx - Math.abs(canhQuay), hy - 72 * s], [hx + Math.abs(canhQuay), hy - 72 * s]],
    mauMo(CHU, 0.8), 9 * s, alpha);
  net([[hx, hy - 52 * s], [hx, hy - 72 * s]], CHU, 8 * s, alpha);
  hinhTron(hx - 62 * s, hy + 34 * s, 15 * s, "#EF4444", alpha * (0.4 + 0.6 * Math.abs(Math.sin(lt * 3))));
  // Nhân chứng bóng đứng bờ hồ.
  const wx = cx - 300 * s, wy = cy + 300 * s;
  hinhTron(wx, wy - 215 * s, 34 * s, "#05080E", alpha);
  daGiac([[wx - 44 * s, wy], [wx - 30 * s, wy - 178 * s], [wx + 30 * s, wy - 178 * s], [wx + 44 * s, wy]],
    "#05080E", alpha);
  net([[wx + 26 * s, wy - 150 * s], [wx + 105 * s, wy - 205 * s]], "#05080E", 17 * s, alpha);
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#000000", 0.32), mauMo(CHINH, 0.04));
  const safe = st.safe;
  const ySau = veTieuDe(canh.chu || "Cảnh nhân vật", lt, alpha,
    { mau: CHU, mauGach: NHAN, mauNhan: NHAN, can: "center" });
  const beat = canh.hinh || "mo-dau";
  const yDay = safe.y + safe.h - ((canh.nguon || DATA.nguon) ? 52 : 0);
  const cx = safe.x + safe.w / 2;
  const cy = ySau + (yDay - ySau) * 0.54;
  const s = Math.min(safe.w, (yDay - ySau) * 0.98) / 1010 *
    (beat === "cao-trao" ? 1.05 : 1);
  const p = vao(lt, 0.05, 0.6);
  apDungVao(p, cx, cy, 0, 70);
  if (BIEN_THE === "phang-mau-dam") vePhangMauDam(cx, cy, s, lt, alpha, canh, beat);
  else if (BIEN_THE === "ngu-ngon") veNguNgon(cx, cy, s, lt, alpha, canh, beat);
  else if (BIEN_THE === "cat-giay") veCatGiay(cx, cy, s, lt, alpha, canh, beat);
  else if (BIEN_THE === "noir-dem") veNoirDem(cx, cy, s, lt, alpha, canh, beat);
  else veChamBiem(cx, cy, s, lt, alpha, canh, beat);
  c.restore();
  if (canh.so && BIEN_THE !== "phang-mau-dam") {
    const chuSo = dinhDangSo(canh.so.giaTri * ease(clamp(lt / 1.4, 0, 1))) +
      (canh.so.donVi ? " " + canh.so.donVi : "");
    st.drawText(chuSo, safe.x + safe.w / 2, yDay - 10, {
      size: chonCo(chuSo, 68, 32, 800, safe.w * 0.8, 1), weight: 800, family: FONT,
      color: NHAN, align: "center", baseline: "bottom", alpha: alpha, maxWidth: safe.w * 0.8,
    });
    if (canh.so.nhan) st.drawText(canh.so.nhan.toUpperCase(), safe.x + safe.w / 2, yDay - 88, {
      size: 27, weight: 800, family: FONT, color: MO, align: "center", baseline: "bottom",
      alpha: alpha, letterSpacing: 3, maxWidth: safe.w * 0.8,
    });
  }
  veNguon(canh, alpha, MO, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "nhan-vat-bong",
    tenMacDinh: "Nhân vật bóng rút gọn",
    nen: "#10131C",
    maVe: MA_VE,
  });
}
