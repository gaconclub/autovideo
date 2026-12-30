// Mẫu cảnh "nhan-vat-bong": cảnh nhân vật phẳng/bóng vẽ code (bản rút gọn
// của các phong cách nhân vật gốc — không asset diễn xuất vẽ riêng từng chủ
// đề; giữ hai nhân vật đầu to diễn chỉ/vẫy/cầm đạo cụ, nhân vật phẳng bão hoà
// kiểu Infographics Show với hàng khán giả sâu + set tường/sàn + dial/xu,
// cú/thỏ ngụ ngôn, cắt giấy sơ đồ và đêm noir đèn quét bằng hình phẳng vẽ code).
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
function elip(x, y, rx, ry, mau, alpha, goc) {
  c.save(); c.globalAlpha *= alpha == null ? 1 : alpha; c.fillStyle = mau;
  c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), goc || 0, 0, Math.PI * 2);
  c.fill(); c.restore();
}
// Đồng xu quay quanh trục dọc (scaleX theo cos) + mặt số.
function dongXu(x, y, r, lt, alpha, pha) {
  const kx = Math.abs(Math.cos(lt * 2.6 + (pha || 0))) * 0.85 + 0.15;
  elip(x, y, r * kx, r, "#F5C518", alpha);
  elip(x, y, r * 0.78 * kx, r * 0.78, "#FFD94D", alpha);
  if (kx > 0.45) st.drawText("$", x, y + 2, { size: r * 1.05, weight: 800, family: FONT,
    color: "#8A6108", align: "center", baseline: "middle", alpha: alpha });
}
// Nhân vật đầu to phẳng diễn xuất: o.tuThe chi|vay|cam|dung, o.toc chom|mu|bui,
// o.camVat xu|sach|hoa (vật cầm giữa hai tay khi tuThe cam), o.noi miệng nói.
function nhanVatDauTo(x, y, s, mauAo, mauDa, kieuMat, lt, alpha, huong, o) {
  o = o || {};
  const h = huong || 1;
  const tuThe = o.tuThe || "dung";
  const nhun = Math.sin(lt * 2.6 + x * 0.01) * 6 * s;
  const sy = 1 + Math.sin(lt * 2.6 + x * 0.01) * 0.016;
  elip(x, y + 8 * s, 105 * s, 17 * s, "rgba(0,0,0,0.22)", alpha);
  c.save();
  c.translate(x, y); c.scale(1 + (1 - sy) * 0.7, sy); c.translate(-x, -y);
  const mauQuan = o.quan || phaMau(NEN, "#000000", 0.5);
  // Chân hai đoạn + giày.
  [-1, 1].forEach(function (sd) {
    net([[x + sd * 14 * s, y - 98 * s], [x + sd * 30 * s, y - 48 * s],
         [x + sd * 40 * s, y - 6 * s]], mauQuan, 19 * s, alpha);
    elip(x + sd * 48 * s + h * 6 * s, y - 4 * s, 30 * s, 12 * s, "#1B1E26", alpha);
    elip(x + sd * 48 * s + h * 6 * s, y - 10 * s, 26 * s, 7 * s, mauAo, alpha);
  });
  // Thân áo hình thang + cổ V + thắt lưng + túi.
  daGiac([[x - 60 * s, y - 92 * s], [x - 46 * s, y - 230 * s], [x + 50 * s, y - 230 * s],
    [x + 64 * s, y - 92 * s]], mauAo, alpha);
  daGiac([[x - 22 * s, y - 230 * s], [x + 24 * s, y - 230 * s], [x + 2 * s, y - 188 * s]],
    phaMau(mauAo, "#FFFFFF", 0.55), alpha);
  hop(x - 58 * s, y - 118 * s, 120 * s, 17 * s, 8 * s, phaMau(mauAo, "#000000", 0.35), alpha);
  hop(x + h * 16 * s, y - 168 * s, 34 * s, 28 * s, 7 * s, phaMau(mauAo, "#FFFFFF", 0.3), alpha);
  // Tay hai đoạn theo tư thế: vai -> khuỷu -> bàn tay.
  const vaiT = [x + h * 44 * s, y - 208 * s], vaiS = [x - h * 44 * s, y - 208 * s];
  let khuyuT, tayT, khuyuS, tayS;
  const vung = Math.sin(lt * 3.4 + x * 0.02) * 20 * s;
  if (tuThe === "chi") {
    khuyuT = [x + h * 112 * s, y - 196 * s + Math.sin(lt * 2.4) * 6 * s];
    tayT = [x + h * 172 * s, y - 238 * s + Math.sin(lt * 2.4) * 8 * s];
    khuyuS = [x - h * 94 * s, y - 150 * s]; tayS = [x - h * 74 * s, y - 88 * s];
  } else if (tuThe === "vay") {
    khuyuT = [x + h * 104 * s, y - 252 * s];
    tayT = [x + h * (88 + Math.sin(lt * 7) * 34) * s, y - 330 * s];
    khuyuS = [x - h * 94 * s, y - 150 * s - vung * 0.4]; tayS = [x - h * 72 * s, y - 90 * s];
  } else if (tuThe === "cam") {
    khuyuT = [x + h * 98 * s, y - 168 * s]; tayT = [x + h * 74 * s, y - 196 * s + nhun * 0.4];
    khuyuS = [x - h * 86 * s, y - 164 * s]; tayS = [x + h * 30 * s, y - 188 * s + nhun * 0.4];
  } else {
    khuyuT = [x + h * 102 * s, y - 152 * s + vung]; tayT = [x + h * 132 * s, y - 206 * s - vung];
    khuyuS = [x - h * 92 * s, y - 150 * s - vung * 0.5]; tayS = [x - h * 70 * s, y - 88 * s];
  }
  const veTay = function (vai, khuyu, tay) {
    net([vai, khuyu], mauAo, 27 * s, alpha);
    net([khuyu, tay], mauDa, 21 * s, alpha);
    hinhTron(tay[0], tay[1], 19 * s, mauDa, alpha);
  };
  veTay(vaiS, khuyuS, tayS);
  // Vật cầm vẽ giữa thân và bàn tay trước.
  if (tuThe === "cam" && o.camVat === "xu") dongXu(x + h * 58 * s, y - 214 * s + nhun * 0.4, 44 * s, lt, alpha, x);
  if (tuThe === "cam" && o.camVat === "sach") {
    c.save(); c.translate(x + h * 54 * s, y - 202 * s + nhun * 0.4); c.rotate(h * -0.12);
    hop(-52 * s, -40 * s, 104 * s, 80 * s, 9 * s, "#FFFFFF", alpha);
    hop(-52 * s, -40 * s, 14 * s, 80 * s, 7 * s, NHAN, alpha);
    net([[-24 * s, -16 * s], [34 * s, -16 * s]], "#9AA7B4", 7 * s, alpha);
    net([[-24 * s, 6 * s], [22 * s, 6 * s]], "#9AA7B4", 7 * s, alpha);
    c.restore();
  }
  if (tuThe === "cam" && o.camVat === "hoa") {
    net([[x + h * 52 * s, y - 186 * s], [x + h * 66 * s, y - 262 * s]], "#2E9E5B", 8 * s, alpha);
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3 + lt * 0.4;
      hinhTron(x + h * 66 * s + Math.cos(a) * 24 * s, y - 278 * s + Math.sin(a) * 24 * s,
        17 * s, "#F15BB5", alpha);
    }
    hinhTron(x + h * 66 * s, y - 278 * s, 15 * s, "#FFC531", alpha);
  }
  veTay(vaiT, khuyuT, tayT);
  if (tuThe === "vay") { // cung chuyển động quanh bàn tay vẫy
    for (let i = 0; i < 2; i++) {
      c.save(); c.globalAlpha *= alpha * (0.65 - i * 0.25); c.strokeStyle = mauAo;
      c.lineWidth = 7 * s; c.lineCap = "round"; c.beginPath();
      c.arc(tayT[0], tayT[1], (44 + i * 30) * s, -Math.PI * 0.85, -Math.PI * 0.2); c.stroke(); c.restore();
    }
  }
  // Đầu to + tai + tóc theo kiểu.
  const hy = y - 332 * s + nhun;
  hinhTron(x - 102 * s, hy + 12 * s, 20 * s, mauDa, alpha);
  hinhTron(x + 102 * s, hy + 12 * s, 20 * s, mauDa, alpha);
  hinhTron(x, hy, 104 * s, mauDa, alpha);
  const mauToc = o.tocMau || phaMau(NEN, "#000000", 0.6);
  if (o.toc === "mu") { // mũ lưỡi trai đội ngược
    c.save(); c.globalAlpha *= alpha; c.fillStyle = mauAo; c.beginPath();
    c.arc(x, hy - 14 * s, 106 * s, Math.PI * 1.04, Math.PI * 1.96); c.fill(); c.restore();
    hop(x - h * 125 * s - 43 * s, hy - 44 * s, 86 * s, 20 * s, 10 * s, mauAo, alpha);
    hinhTron(x, hy - 118 * s, 14 * s, phaMau(mauAo, "#FFFFFF", 0.4), alpha);
  } else if (o.toc === "bui") {
    hinhTron(x + 58 * s, hy - 96 * s, 38 * s, mauToc, alpha);
    c.save(); c.globalAlpha *= alpha; c.fillStyle = mauToc; c.beginPath();
    c.arc(x, hy - 18 * s, 104 * s, Math.PI * 1.06, Math.PI * 1.94); c.fill(); c.restore();
    hinhTron(x + 58 * s, hy - 96 * s, 13 * s, NHAN, alpha);
  } else {
    c.save(); c.globalAlpha *= alpha; c.fillStyle = mauToc; c.beginPath();
    c.arc(x, hy - 16 * s, 104 * s, Math.PI * 1.02, Math.PI * 1.98); c.fill(); c.restore();
    hinhTron(x - 30 * s, hy - 112 * s, 26 * s, mauToc, alpha);
    hinhTron(x + 26 * s, hy - 118 * s, 30 * s, mauToc, alpha);
  }
  // Mặt: chớp mắt, mày, mũi, miệng theo biểu cảm / đang nói.
  const matY = hy + 8 * s;
  const chop = ((lt + x * 0.01) % 3.4) > 3.28;
  const veMat = function (ex, mo) {
    if (chop || mo === 0) net([[ex - 15 * s, matY], [ex + 15 * s, matY]], "#141414", 8 * s, alpha);
    else {
      elip(ex + h * 4 * s, matY, 10 * s, 14 * s, "#141414", alpha);
      hinhTron(ex + h * 4 * s + 4 * s, matY - 5 * s, 3.6 * s, "#FFFFFF", alpha);
    }
  };
  if (kieuMat === "ngac-nhien") {
    hinhTron(x - 38 * s, matY, 18 * s, "#FFFFFF", alpha);
    hinhTron(x + 38 * s, matY, 18 * s, "#FFFFFF", alpha);
    hinhTron(x - 38 * s + h * 6 * s, matY, 8 * s, "#141414", alpha);
    hinhTron(x + 38 * s + h * 6 * s, matY, 8 * s, "#141414", alpha);
    elip(x + h * 8 * s, hy + 54 * s, 17 * s, 21 * s, "#7A2E22", alpha);
    net([[x - 58 * s, matY - 46 * s], [x - 20 * s, matY - 56 * s]], "#141414", 8 * s, alpha);
    net([[x + 20 * s, matY - 56 * s], [x + 58 * s, matY - 46 * s]], "#141414", 8 * s, alpha);
  } else if (kieuMat === "mia-mai") {
    net([[x - 56 * s, matY], [x - 20 * s, matY + 6 * s]], "#141414", 9 * s, alpha);
    veMat(x + 38 * s, 1);
    net([[x - 60 * s, matY - 40 * s], [x - 18 * s, matY - 28 * s]], "#141414", 9 * s, alpha);
    net([[x + 18 * s, matY - 48 * s], [x + 58 * s, matY - 38 * s]], "#141414", 9 * s, alpha);
    c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#141414"; c.lineWidth = 9 * s;
    c.lineCap = "round"; c.beginPath();
    c.arc(x + 8 * s, hy + 38 * s, 42 * s, Math.PI * 0.1, Math.PI * 0.6); c.stroke(); c.restore();
  } else {
    veMat(x - 38 * s, 1); veMat(x + 38 * s, 1);
    net([[x - 56 * s, matY - 38 * s], [x - 20 * s, matY - 44 * s]], "#141414", 8 * s, alpha);
    net([[x + 20 * s, matY - 44 * s], [x + 56 * s, matY - 38 * s]], "#141414", 8 * s, alpha);
    if (o.noi) {
      const moMieng = 0.3 + 0.7 * Math.abs(Math.sin(lt * 7 + x));
      elip(x + h * 5 * s, hy + 50 * s, 19 * s, 20 * s * moMieng, "#7A2E22", alpha);
    } else {
      c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#141414"; c.lineWidth = 9 * s;
      c.lineCap = "round"; c.beginPath();
      c.arc(x, hy + 32 * s, 45 * s, Math.PI * 0.16, Math.PI * 0.84); c.stroke(); c.restore();
    }
  }
  net([[x + h * 4 * s, matY + 16 * s], [x + h * 12 * s, matY + 30 * s]], phaMau(mauDa, "#000000", 0.35), 6 * s, alpha);
  hinhTron(x - 68 * s, hy + 42 * s, 17 * s, mauMo("#F49AC1", 0.6), alpha);
  hinhTron(x + 68 * s, hy + 42 * s, 17 * s, mauMo("#F49AC1", 0.6), alpha);
  c.restore();
  return tayT;
}
function bongThoai(x, y, chu, alpha, huong, lt) {
  if (!chu) return;
  const rong = Math.min(440, Math.max(220, doRong(chu, 34, 800) + 68));
  const p = lt == null ? 1 : easeBack(clamp(lt / 0.45, 0, 1));
  c.save();
  c.translate(x + (huong || 1) * 44, y + 104);
  c.scale(0.55 + 0.45 * p, 0.55 + 0.45 * p);
  c.translate(-(x + (huong || 1) * 44), -(y + 104));
  hop(x - rong / 2 + 9, y - 43, rong, 104, 30, "rgba(0,0,0,0.2)", alpha);
  hop(x - rong / 2, y - 52, rong, 104, 30, "#FFFFFF", alpha);
  daGiac([[x + (huong || 1) * 28, y + 46], [x + (huong || 1) * 80, y + 46],
    [x + (huong || 1) * 44, y + 106]], "#FFFFFF", alpha);
  hinhTron(x - rong / 2 + 8, y - 46, 15, NHAN, alpha);
  veChuDong(chu, x, y - 34, { co: 34, dam: 800, mau: "#16181D", can: "center",
    rong: rong - 46, maxDong: 2, alpha: alpha, caoDong: 42 });
  c.restore();
}
// Hàng khán giả/nhân vật phụ lớp sâu phía sau nhân vật chính.
function hangSau(cx, matSan, s, lt, alpha, mauAoArr) {
  for (let i = 0; i < 6; i++) {
    const x = cx + (-400 + i * 160) * s;
    nhanVatPhang(x, matSan - 4 * s, 292 * s, lt + i * 0.7, alpha * 0.62, {
      ao: mauAoArr[i % mauAoArr.length],
      da: ["#F2C49B", "#C98A5E", "#8A5A3B"][i % 3],
      toc: ["#263238", "#4A2F22", "#141414"][i % 3],
      quan: phaMau(NEN, "#000000", 0.45),
      tuThe: i % 3 === 0 ? "vay" : i % 3 === 1 ? "dung" : "chi",
      huong: i < 3 ? 1 : -1,
    });
  }
}
// Đầu khán giả tiền cảnh dưới cùng khung (chiều sâu, lấp khoảng trống đáy).
function khanGiaTruoc(cx, yDay, s, lt, alpha) {
  for (let i = 0; i < 7; i++) {
    const x = cx + (-450 + i * 150) * s + Math.sin(lt * 1.6 + i * 1.9) * 5 * s;
    const r = (52 + (i % 3) * 9) * s;
    const y = yDay + 122 * s + Math.abs(Math.sin(lt * 2 + i)) * 7 * s;
    hinhTron(x, y, r, phaMau(NEN, "#000000", 0.62), alpha * 0.92);
    elip(x, y + r * 1.05, r * 1.35, r * 0.72, phaMau(NEN, "#000000", 0.62), alpha * 0.92);
    if (i % 2 === 0) { // tay giơ cổ vũ
      net([[x + r * 0.9, y + r * 0.7], [x + r * 1.45, y - r * 0.5 + Math.sin(lt * 5 + i) * 9 * s]],
        phaMau(NEN, "#000000", 0.62), 17 * s, alpha * 0.92);
    }
  }
}
function veChamBiem(cx, cy, s, lt, alpha, canh, beat, yDay) {
  // Bảng đen phấn có khung gỗ + halftone + đèn rọi hai nhân vật.
  hop(cx - 472 * s, cy - 520 * s, 944 * s, 1010 * s, 26 * s, phaMau(NEN, "#FFFFFF", 0.1), alpha);
  vienHop(cx - 472 * s, cy - 520 * s, 944 * s, 1010 * s, 26 * s, phaMau(NEN, "#8A5A33", 0.8), 16 * s, alpha);
  halftone(mauMo("#FFFFFF", 0.05), alpha, 52, 5);
  c.save(); c.globalAlpha *= alpha * 0.55; c.strokeStyle = mauMo("#FFFFFF", 0.15); c.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    c.beginPath(); c.moveTo(cx - 440 * s, cy - 430 * s + i * 130 * s);
    c.lineTo(cx + 440 * s, cy - 430 * s + i * 130 * s); c.stroke();
  }
  c.restore();
  // phấn vẽ nguệch: mũi tên + vòng tròn quanh domino
  net([[cx - 390 * s, cy - 452 * s], [cx - 300 * s, cy - 470 * s], [cx - 322 * s, cy - 438 * s]],
    mauMo(CHINH, 0.8), 6 * s, alpha);
  bieuTuong("tia", cx + 392 * s, cy - 452 * s, 34 * s, mauMo(NHAN, 0.9), alpha, lt);
  const matSan = cy + 330 * s;
  quangSang(cx - 255 * s, cy - 60 * s, 330 * s, CHINH, alpha * 0.5);
  quangSang(cx + 265 * s, cy - 60 * s, 330 * s, NHAN, alpha * 0.5);
  // sàn gỗ ván
  hop(cx - 472 * s, matSan, 944 * s, Math.max(30 * s, yDay - matSan), 6 * s, phaMau(NEN, "#8A5A33", 0.4), alpha);
  for (let i = 0; i < 6; i++)
    net([[cx - 472 * s + i * 160 * s, matSan + 6 * s], [cx - 520 * s + i * 175 * s, yDay]],
      mauMo("#000000", 0.25), 4 * s, alpha);
  hop(cx - 470 * s, matSan - 6 * s, 940 * s, 16 * s, 8 * s, mauMo(CHU, 0.55), alpha);
  nhanVatDauTo(cx - 262 * s, matSan, s * 1.04, CHINH, "#F2C49B",
    beat === "cao-trao" ? "mia-mai" : "thuong", lt, alpha, 1,
    { tuThe: beat === "mo-dau" ? "chi" : "cam", camVat: "sach", toc: "mu", noi: beat !== "cao-trao" });
  nhanVatDauTo(cx + 272 * s, matSan, s * 1.04, NHAN, "#C98A5E",
    beat === "cao-trao" ? "ngac-nhien" : "thuong", lt + 1.3, alpha, -1,
    { tuThe: beat === "ket" ? "vay" : "dung", toc: "chom", noi: beat === "cao-trao" });
  // Bàn giữa: laptop rung + cốc bốc hơi + giấy.
  hop(cx - 158 * s, matSan - 126 * s, 316 * s, 30 * s, 10 * s, phaMau(NEN, "#8A5A33", 0.9), alpha);
  net([[cx - 126 * s, matSan - 96 * s], [cx - 146 * s, matSan]], phaMau(NEN, "#8A5A33", 0.9), 16 * s, alpha);
  net([[cx + 126 * s, matSan - 96 * s], [cx + 146 * s, matSan]], phaMau(NEN, "#8A5A33", 0.9), 16 * s, alpha);
  c.save(); c.translate(cx - 52 * s, matSan - 126 * s); c.rotate(Math.sin(lt * 22) * 0.012);
  hop(-72 * s, -96 * s, 144 * s, 96 * s, 10 * s, "#232833", alpha);
  hop(-60 * s, -84 * s, 120 * s, 72 * s, 7 * s, phaMau(NEN, CHINH, 0.55), alpha);
  for (let i = 0; i < 4; i++)
    hop((-44 + i * 26) * s, (-30 - (i * 13) % 34) * s, 17 * s, (18 + (i * 13) % 34) * s, 4 * s,
      i === 3 ? "#EF4444" : "#FFFFFF", alpha);
  hop(-82 * s, -8 * s, 164 * s, 14 * s, 6 * s, "#39404D", alpha);
  c.restore();
  hop(cx + 62 * s, matSan - 184 * s, 58 * s, 58 * s, 10 * s, "#FFFFFF", alpha);
  net([[cx + 120 * s, matSan - 168 * s], [cx + 142 * s, matSan - 152 * s], [cx + 120 * s, matSan - 138 * s]],
    "#FFFFFF", 9 * s, alpha);
  for (let i = 0; i < 2; i++) {
    c.save(); c.strokeStyle = mauMo("#FFFFFF", 0.65); c.lineWidth = 5 * s; c.lineCap = "round";
    c.beginPath();
    c.moveTo(cx + (78 + i * 24) * s, matSan - 196 * s);
    c.quadraticCurveTo(cx + (66 + i * 24 + Math.sin(lt * 3 + i) * 8) * s, matSan - 228 * s,
      cx + (80 + i * 24) * s, matSan - 256 * s);
    c.stroke(); c.restore();
  }
  // Domino hậu quả đổ lần lượt, có bóng.
  for (let i = 0; i < 6; i++) {
    const x = cx - 300 * s + i * 118 * s, y = cy - 330 * s;
    const doGoc = ease(clamp(lt * 0.9 - i * 0.32, 0, 1)) * (beat === "mo-dau" ? 0.25 : 1.15);
    elip(x + 16 * s, y + 98 * s, 44 * s, 9 * s, "rgba(0,0,0,0.3)", alpha);
    c.save(); c.translate(x, y + 92 * s); c.rotate(doGoc);
    hop(-27 * s, -94 * s, 54 * s, 94 * s, 9 * s, i === 5 ? "#EF4444" : phaMau(NEN, CHU, 0.85), alpha);
    net([[-27 * s, -47 * s], [27 * s, -47 * s]], mauMo(NEN, 0.7), 5 * s, alpha);
    hinhTron(0, -68 * s, 8 * s, NEN, alpha);
    hinhTron(-11 * s, -24 * s, 7 * s, NEN, alpha);
    hinhTron(11 * s, -24 * s, 7 * s, NEN, alpha);
    c.restore();
  }
  const the = (canh.the || []).map(function (t) { return tachNhieu(t)[0]; });
  bongThoai(cx - 262 * s, cy - 572 * s, the[0] || "", alpha, 1, lt);
  bongThoai(cx + 272 * s, cy - 572 * s, the[1] || "", alpha, -1, lt - 0.18);
  if (beat === "ket" || beat === "cao-trao") {
    const p = vao(lt, 0.4, 0.4);
    phaoGiay(cx, cy + 400 * s, clamp((lt - 0.45) / 1.25, 0, 1), alpha,
      [CHINH, NHAN, "#FFC531", "#EF4444", "#FFFFFF"]);
    apDungVao(p, cx, cy + 452 * s, 0, 60);
    hop(cx - 338 * s, cy + 406 * s, 676 * s, 108 * s, 22 * s, "rgba(0,0,0,0.35)", alpha);
    hop(cx - 330 * s, cy + 398 * s, 660 * s, 108 * s, 22 * s, "#EF4444", alpha);
    vetSang(cx - 330 * s, cy + 398 * s, 660 * s, 108 * s, 22 * s, clamp((lt - 0.5) / 1.1, 0, 1), alpha);
    st.drawText((the[2] || "KẾT LUẬN GẮT").toUpperCase(), cx, cy + 453 * s,
      { size: 44 * s, weight: 800, family: FONT, color: "#FFFFFF", align: "center",
        baseline: "middle", alpha: alpha, maxWidth: 620 * s });
    c.restore();
  }
}
function vePhangMauDam(cx, cy, s, lt, alpha, canh, beat, yDay) {
  // Set phẳng bão hoà kiểu Infographics Show: tường/sàn tách lớp, cửa sổ/
  // áp phích, hàng nhân vật sâu, nhân vật chính diễn, dial + xu khi có SỐ.
  const matSan = cy + 360 * s;
  const mauTuong = phaMau(NEN, CHINH, 0.22);
  hop(cx - 500 * s, cy - 540 * s, 1000 * s, matSan - (cy - 540 * s), 8 * s, mauTuong, alpha);
  hop(cx - 500 * s, matSan, 1000 * s, Math.max(40 * s, yDay - matSan + 210 * s), 8 * s,
    phaMau(NEN, "#000000", 0.3), alpha);
  for (let i = 0; i < 7; i++) // vệt sàn phối cảnh
    net([[cx + (-450 + i * 150) * s, matSan + 8 * s], [cx + (-540 + i * 180) * s, yDay + 190 * s]],
      mauMo("#FFFFFF", 0.14), 5 * s, alpha);
  elip(cx, matSan + 66 * s, 430 * s, 52 * s, mauMo(NHAN, 0.3), alpha); // thảm
  hop(cx - 500 * s, matSan - 10 * s, 1000 * s, 14 * s, 7 * s, phaMau(NEN, "#FFFFFF", 0.35), alpha);
  if (BO_CUC === 2) {
    // Lớp học: bảng đen + cửa sổ nắng + áp phích biểu đồ + đồng hồ.
    hop(cx - 408 * s, cy - 448 * s, 560 * s, 420 * s, 18 * s, "#1F4D3A", alpha);
    vienHop(cx - 408 * s, cy - 448 * s, 560 * s, 420 * s, 18 * s, "#8A5A33", 14 * s, alpha);
    for (let i = 0; i < 4; i++)
      net([[cx - 350 * s, cy - 360 * s + i * 80 * s],
        [cx - 350 * s + (250 + (i % 2) * 150) * s, cy - 360 * s + i * 80 * s]],
        mauMo("#FFFFFF", 0.85), 9 * s, alpha);
    bieuTuong("bieu-do", cx - 268 * s, cy - 92 * s, 44 * s, "#FFC531", alpha, lt);
    // cửa sổ phải
    hop(cx + 196 * s, cy - 448 * s, 212 * s, 300 * s, 14 * s, "#BFE8F5", alpha);
    vienHop(cx + 196 * s, cy - 448 * s, 212 * s, 300 * s, 14 * s, "#FFFFFF", 12 * s, alpha);
    net([[cx + 302 * s, cy - 448 * s], [cx + 302 * s, cy - 148 * s]], "#FFFFFF", 10 * s, alpha);
    net([[cx + 196 * s, cy - 298 * s], [cx + 408 * s, cy - 298 * s]], "#FFFFFF", 10 * s, alpha);
    hinhTron(cx + 348 * s, cy - 392 * s, 30 * s, "#FFC531", alpha);
    elip(cx + 252 * s, cy - 330 * s, 44 * s, 17 * s, mauMo("#FFFFFF", 0.9), alpha);
    elip(cx + 352 * s, cy - 238 * s, 38 * s, 15 * s, mauMo("#FFFFFF", 0.9), alpha);
    // đồng hồ tường
    hinhTron(cx + 302 * s, cy - 74 * s, 46 * s, "#FFFFFF", alpha);
    net([[cx + 302 * s, cy - 74 * s], [cx + 302 * s, cy - 104 * s]], "#16181D", 7 * s, alpha);
    net([[cx + 302 * s, cy - 74 * s],
         [cx + 302 * s + Math.cos(lt * 1.4) * 30 * s, cy - 74 * s + Math.sin(lt * 1.4) * 30 * s]],
      "#EF4444", 6 * s, alpha);
  } else if (BO_CUC === 3) {
    // Chợ: mái che sọc + cờ dây + quầy hàng + thùng trái cây.
    for (let i = 0; i < 8; i++)
      daGiac([[cx - 460 * s + i * 115 * s, cy - 300 * s], [cx - 402 * s + i * 115 * s, cy - 448 * s],
        [cx - 345 * s + i * 115 * s, cy - 300 * s]], i % 2 ? NHAN : "#FFFFFF", alpha);
    for (let i = 0; i < 9; i++) {
      const fx = cx - 420 * s + i * 105 * s;
      const fy = cy - 262 * s + Math.sin(i / 8 * Math.PI) * 34 * s + Math.sin(lt * 3 + i) * 4 * s;
      daGiac([[fx - 30 * s, fy], [fx + 30 * s, fy], [fx, fy + 56 * s]],
        [CHINH, NHAN, "#FFC531", "#F15BB5"][i % 4], alpha);
    }
    hop(cx - 440 * s, cy + 128 * s, 880 * s, 46 * s, 12 * s, "#8A5A33", alpha);
    for (let i = 0; i < 9; i++)
      hinhTron(cx - 376 * s + i * 94 * s, cy + 88 * s, 36 * s,
        ["#EF4444", "#F59E0B", "#22C55E"][i % 3], alpha);
    [-330, 250].forEach(function (dx) {
      hop(cx + dx * s, matSan - 92 * s, 150 * s, 92 * s, 10 * s, phaMau(NEN, "#B07B45", 0.85), alpha);
      net([[cx + dx * s, matSan - 46 * s], [cx + (dx + 150) * s, matSan - 46 * s]],
        mauMo("#000000", 0.3), 6 * s, alpha);
      for (let i = 0; i < 3; i++)
        hinhTron(cx + (dx + 32 + i * 44) * s, matSan - 104 * s, 25 * s,
          ["#EF4444", "#F59E0B", "#22C55E"][i % 3], alpha);
    });
  } else {
    // Ngân hàng: mái tam giác + huy hiệu xu + cột trụ + bậc thềm + áp phích.
    daGiac([[cx - 450 * s, cy - 310 * s], [cx, cy - 492 * s], [cx + 450 * s, cy - 310 * s]],
      phaMau(NEN, "#FFFFFF", 0.6), alpha);
    dongXu(cx, cy - 386 * s, 52 * s, lt, alpha, 0);
    for (let i = 0; i < 5; i++) {
      hop(cx - 396 * s + i * 178 * s, cy - 292 * s, 64 * s, 512 * s, 12 * s,
        phaMau(NEN, "#FFFFFF", 0.72), alpha);
      hop(cx - 404 * s + i * 178 * s, cy - 292 * s, 80 * s, 30 * s, 8 * s,
        phaMau(NEN, "#FFFFFF", 0.55), alpha);
    }
    hop(cx - 460 * s, cy + 222 * s, 920 * s, 42 * s, 12 * s, phaMau(NEN, "#FFFFFF", 0.55), alpha);
    hop(cx - 420 * s, cy + 264 * s, 840 * s, 36 * s, 10 * s, phaMau(NEN, "#FFFFFF", 0.42), alpha);
    hop(cx - 452 * s, cy - 210 * s, 118 * s, 158 * s, 10 * s, "#FFFFFF", alpha);
    bieuTuong("bieu-do", cx - 393 * s, cy - 150 * s, 38 * s, NHAN, alpha, lt);
    net([[cx - 428 * s, cy - 92 * s], [cx - 358 * s, cy - 92 * s]], "#9AA7B4", 8 * s, alpha);
  }
  // Hàng nhân vật sâu sau bàn/sàn, trước nhân vật chính.
  hangSau(cx, matSan, s, lt, alpha, [phaMau(CHINH, NEN, 0.35), phaMau(NHAN, NEN, 0.35),
    phaMau("#7C5CBF", NEN, 0.3), phaMau("#2E9E5B", NEN, 0.3)]);
  // Nhân vật chính diễn: trái chỉ vào dial, phải cầm xu / vẫy khi kết.
  nhanVatDauTo(cx - 252 * s, matSan, s * 1.06, "#2563EB", "#F2C49B", "thuong", lt, alpha, 1,
    { tuThe: "chi", toc: "chom", noi: beat !== "ket" });
  nhanVatDauTo(cx + 292 * s, matSan, s * 0.98, "#DB2777", "#8A5A3B",
    beat === "cao-trao" ? "ngac-nhien" : "thuong", lt + 0.8, alpha, -1,
    { tuThe: beat === "ket" ? "vay" : "cam", camVat: "xu", toc: "bui", noi: beat === "ket" });
  // Dial số liệu: vòng màu vùng, kim nảy overshoot, quầng + xung.
  const dx = cx + 26 * s, dy = cy - 142 * s, r = 136 * s;
  quangSang(dx, dy, r * 1.9, "#FFC531", alpha * 0.55);
  vongXung(dx, dy, lt, NHAN, alpha * 0.7, r * 1.25);
  elip(dx + 8 * s, dy + 12 * s, r, r, "rgba(0,0,0,0.22)", alpha);
  hinhTron(dx, dy, r, "#FFFFFF", alpha);
  const vungMau = ["#22C55E", "#FFC531", "#EF4444"];
  for (let i = 0; i < 3; i++) {
    c.save(); c.globalAlpha *= alpha; c.strokeStyle = vungMau[i]; c.lineWidth = 20 * s;
    c.lineCap = "butt"; c.beginPath();
    c.arc(dx, dy, r * 0.86, Math.PI * (0.8 + i * 0.467), Math.PI * (0.8 + (i + 1) * 0.467));
    c.stroke(); c.restore();
  }
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = phaMau(NEN, "#000000", 0.4); c.lineWidth = 9 * s;
  c.beginPath(); c.arc(dx, dy, r, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i <= 10; i++) {
    const goc = Math.PI * (0.8 + i / 10 * 1.4);
    c.beginPath();
    c.moveTo(dx + Math.cos(goc) * r * 0.66, dy + Math.sin(goc) * r * 0.66);
    c.lineTo(dx + Math.cos(goc) * r * 0.76, dy + Math.sin(goc) * r * 0.76);
    c.stroke();
  }
  c.restore();
  const quet = easeBack(clamp(lt / 1.9, 0, 1));
  const gocKim = Math.PI * (0.8 + clamp(quet, 0, 1.08) * 1.12);
  net([[dx - Math.cos(gocKim) * r * 0.2, dy - Math.sin(gocKim) * r * 0.2],
       [dx + Math.cos(gocKim) * r * 0.7, dy + Math.sin(gocKim) * r * 0.7]], "#EF4444", 14 * s, alpha);
  hinhTron(dx, dy, 19 * s, "#16181D", alpha);
  hinhTron(dx, dy, 8 * s, "#FFFFFF", alpha);
  if (canh.so) {
    // xu bay + chồng xu + huy hiệu số pop dưới dial
    for (let i = 0; i < 4; i++)
      dongXu(dx + (-190 + i * 128) * s, dy - (168 + (i % 2) * 44) * s + Math.sin(lt * 2.4 + i * 1.6) * 12 * s,
        30 * s, lt, alpha, i * 1.3);
    for (let i = 0; i < 4; i++)
      elip(cx - 392 * s, matSan - 14 * s - i * 21 * s, 52 * s, 15 * s,
        i % 2 ? "#FFD94D" : "#F5C518", alpha);
    const chuSo = dinhDangSo(canh.so.giaTri * clamp(quet, 0, 1)) +
      (canh.so.donVi ? " " + canh.so.donVi : "");
    const rongSo = Math.max(230 * s, doRong(chuSo, 54 * s, 800) + 64 * s);
    const pSo = easeBack(clamp((lt - 0.35) / 0.5, 0, 1));
    c.save(); c.translate(dx, dy + r + 62 * s); c.scale(0.6 + 0.4 * pSo, 0.6 + 0.4 * pSo);
    c.translate(-dx, -(dy + r + 62 * s));
    hop(dx - rongSo / 2 + 7 * s, dy + r + 24 * s, rongSo, 76 * s, 38 * s, "rgba(0,0,0,0.25)", alpha);
    hop(dx - rongSo / 2, dy + r + 16 * s, rongSo, 76 * s, 38 * s, phaMau(NEN, "#000000", 0.55), alpha);
    st.drawText(chuSo, dx, dy + r + 55 * s, { size: 54 * s, weight: 800, family: FONT,
      color: "#FFD94D", align: "center", baseline: "middle", alpha: alpha, maxWidth: rongSo - 36 * s });
    c.restore();
  }
  if (beat === "ket") phaoGiay(cx, cy - 260 * s, clamp((lt - 0.3) / 1.3, 0, 1), alpha,
    [CHINH, NHAN, "#FFC531", "#F15BB5", "#22C55E"]);
  const the = (canh.the || []).map(function (t) { return tachNhieu(t)[0]; });
  bongThoai(cx - 252 * s, cy - 584 * s, the[0] || "", alpha, 1, lt);
  bongThoai(cx + 292 * s, cy - 562 * s, the[1] || "", alpha, -1, lt - 0.18);
  khanGiaTruoc(cx, yDay, s, lt, alpha);
}
function veNguNgon(cx, cy, s, lt, alpha, canh, beat, yDay) {
  // Ngụ ngôn cú máy + thỏ: thị trấn bóng, đồi lớp sâu, song sắt sập ở cao trào.
  const matSan = cy + 400 * s;
  hatBay(lt, 36, "#FFE9B8", alpha * 0.8, 3.4);
  hinhTron(cx + 368 * s, cy - 468 * s, 44 * s, "#F5EFE0", alpha);
  quangSang(cx + 368 * s, cy - 468 * s, 150 * s, "#F5EFE0", alpha * 0.5);
  lopSau(lt, phaMau(NEN, CHINH, 0.16), phaMau(NEN, CHINH, 0.26), phaMau(NEN, CHINH, 0.38),
    alpha, matSan - 60 * s);
  for (let i = 0; i < 7; i++) {
    const w = (90 + (i * 37) % 70) * s, h = (180 + (i * 61) % 220) * s;
    hop(cx - 450 * s + i * 135 * s, matSan - h, w, h, 8 * s, phaMau(NEN, CHU, 0.24), alpha);
    for (let j = 0; j < 3; j++)
      hop(cx - 450 * s + i * 135 * s + 16 * s + (j % 2) * 38 * s, matSan - h + 30 * s + j * 52 * s,
        20 * s, 26 * s, 4 * s, mauMo(NHAN, 0.9),
        alpha * (0.45 + 0.55 * Math.abs(Math.sin(lt * 1.6 + i * 1.7 + j))));
  }
  hop(cx - 480 * s, matSan, 960 * s, Math.max(24 * s, yDay - matSan + 240 * s), 8 * s, phaMau(NEN, "#000000", 0.35), alpha);
  for (let i = 0; i < 18; i++) { // cỏ đêm
    const gx = cx - 450 * s + bam(i * 19) * 900 * s;
    net([[gx, matSan + 26 * s], [gx - 7 * s, matSan + 2 * s]], phaMau(NEN, CHINH, 0.5), 4 * s, alpha);
    net([[gx + 6 * s, matSan + 26 * s], [gx + 13 * s, matSan + 6 * s]], phaMau(NEN, CHINH, 0.5), 4 * s, alpha);
  }
  // Cú máy: thân tròn, mắt ống kính, cánh cơ khí vỗ, ăng-ten, chân.
  const ox = cx - 218 * s, oy = matSan - 308 * s + Math.sin(lt * 1.8) * 12 * s;
  elip(ox, matSan + 10 * s, 150 * s, 20 * s, "rgba(0,0,0,0.3)", alpha);
  daGiac([[ox - 128 * s, oy - 44 * s], [ox - 272 * s, oy + 66 * s + Math.sin(lt * 3.2) * 30 * s],
    [ox - 118 * s, oy + 134 * s]], phaMau(NEN, CHINH, 0.55), alpha);
  daGiac([[ox + 128 * s, oy - 44 * s], [ox + 256 * s, oy + 56 * s - Math.sin(lt * 3.2) * 30 * s],
    [ox + 118 * s, oy + 134 * s]], phaMau(NEN, CHINH, 0.55), alpha);
  net([[ox - 52 * s, oy + 196 * s], [ox - 62 * s, matSan]], phaMau(NEN, CHU, 0.7), 15 * s, alpha);
  net([[ox + 52 * s, oy + 196 * s], [ox + 62 * s, matSan]], phaMau(NEN, CHU, 0.7), 15 * s, alpha);
  c.save(); c.globalAlpha *= alpha; c.fillStyle = phaMau(NEN, CHU, 0.84);
  c.beginPath(); c.ellipse(ox, oy, 166 * s, 208 * s, 0, 0, Math.PI * 2); c.fill(); c.restore();
  elip(ox, oy + 92 * s, 104 * s, 104 * s, phaMau(NEN, "#FFFFFF", 0.32), alpha);
  net([[ox, oy - 206 * s], [ox, oy - 288 * s]], CHU, 9 * s, alpha);
  hinhTron(ox, oy - 304 * s, 17 * s, "#EF4444", alpha * (0.45 + 0.55 * Math.abs(Math.sin(lt * 4))));
  quangSang(ox, oy - 80 * s, 220 * s, CHINH, alpha * 0.4);
  [-72, 72].forEach(function (dx) {
    hinhTron(ox + dx * s, oy - 80 * s, 59 * s, "#FFFFFF", alpha);
    hinhTron(ox + dx * s, oy - 80 * s, 35 * s, phaMau(NEN, CHINH, 0.7), alpha);
    const nhin = beat === "ket" ? 0 : Math.sin(lt * 0.9) * 9 * s;
    hinhTron(ox + dx * s + nhin, oy - 80 * s, 16 * s, "#0B0F17", alpha);
    hinhTron(ox + dx * s - 12 * s, oy - 94 * s, 7 * s, "#FFFFFF", alpha);
    if ((lt % 3.8) > 3.68) hop(ox + dx * s - 59 * s, oy - 139 * s, 118 * s, 62 * s, 30 * s,
      phaMau(NEN, CHU, 0.84), alpha);
  });
  daGiac([[ox - 31 * s, oy - 4 * s], [ox + 31 * s, oy - 4 * s], [ox, oy + 46 * s]], NHAN, alpha);
  hop(ox - 94 * s, oy + 80 * s, 188 * s, 64 * s, 16 * s, mauMo("#000000", 0.55), alpha);
  hop(ox - 80 * s, oy + 101 * s, 160 * s * ease(clamp(lt / 2.2, 0, 1)), 22 * s, 11 * s, "#22C55E", alpha);
  // Thỏ: tai dài, khăn quàng, cầm cà rốt, mắt nhìn camera ở kết.
  const rx = cx + 268 * s, ry = matSan;
  const nhayTho = Math.abs(Math.sin(lt * 2.2)) * 26 * s;
  elip(rx, ry + 10 * s, 118 * s, 17 * s, "rgba(0,0,0,0.3)", alpha);
  [-38, 38].forEach(function (dx, i) {
    c.save(); c.translate(rx + dx * s, ry - 432 * s - nhayTho);
    c.rotate((i ? 1 : -1) * 0.14 + Math.sin(lt * 2.2 + i) * 0.06);
    c.globalAlpha *= alpha; c.fillStyle = phaMau(NEN, "#FFFFFF", 0.9);
    c.beginPath(); c.ellipse(0, -106 * s, 35 * s, 120 * s, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = mauMo("#F49AC1", 0.85);
    c.beginPath(); c.ellipse(0, -101 * s, 16 * s, 87 * s, 0, 0, Math.PI * 2); c.fill();
    c.restore();
  });
  c.save(); c.globalAlpha *= alpha; c.fillStyle = phaMau(NEN, "#FFFFFF", 0.9);
  c.beginPath(); c.ellipse(rx, ry - 150 * s - nhayTho, 120 * s, 157 * s, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(rx, ry - 347 * s - nhayTho, 97 * s, 0, Math.PI * 2); c.fill(); c.restore();
  elip(rx, ry - 128 * s - nhayTho, 66 * s, 88 * s, phaMau(NEN, "#F49AC1", 0.4), alpha);
  hop(rx - 78 * s, ry - 272 * s - nhayTho, 156 * s, 34 * s, 17 * s, NHAN, alpha); // khăn
  daGiac([[rx + 52 * s, ry - 244 * s - nhayTho], [rx + 96 * s, ry - 244 * s - nhayTho],
    [rx + 84 * s, ry - 168 * s - nhayTho + Math.sin(lt * 3) * 7 * s]], NHAN, alpha);
  hinhTron(rx - 35 * s, ry - 362 * s - nhayTho, 11 * s, "#141414", alpha);
  hinhTron(rx + 35 * s, ry - 362 * s - nhayTho, 11 * s, "#141414", alpha);
  hinhTron(rx - 31 * s, ry - 366 * s - nhayTho, 3.6 * s, "#FFFFFF", alpha);
  hinhTron(rx + 39 * s, ry - 366 * s - nhayTho, 3.6 * s, "#FFFFFF", alpha);
  hinhTron(rx - 62 * s, ry - 322 * s - nhayTho, 15 * s, mauMo("#F49AC1", 0.65), alpha);
  hinhTron(rx + 62 * s, ry - 322 * s - nhayTho, 15 * s, mauMo("#F49AC1", 0.65), alpha);
  hinhTron(rx, ry - 324 * s - nhayTho, 13 * s, "#F49AC1", alpha);
  hop(rx - 17 * s, ry - 292 * s - nhayTho, 34 * s, 30 * s, 6 * s, "#FFFFFF", alpha);
  // cà rốt cầm tay
  c.save(); c.translate(rx - 128 * s, ry - 196 * s - nhayTho); c.rotate(0.5 + Math.sin(lt * 2.2) * 0.08);
  daGiac([[-26 * s, 0], [26 * s, 0], [0, 104 * s]], "#F97316", alpha);
  net([[0, 0], [-20 * s, -44 * s]], "#22C55E", 9 * s, alpha);
  net([[0, 0], [4 * s, -52 * s]], "#22C55E", 9 * s, alpha);
  net([[0, 0], [24 * s, -40 * s]], "#22C55E", 9 * s, alpha);
  c.restore();
  if (beat === "cao-trao" || beat === "ket") {
    const sap = ease(clamp(lt / 1.5, 0, 1));
    for (let i = 0; i < 9; i++) {
      const x = cx - 420 * s + i * 105 * s;
      const cao = sap * 800 * s;
      hop(x - 13 * s, matSan - cao, 26 * s, cao, 10 * s, phaMau(NEN, "#9AA7B4", 0.92), alpha);
      hop(x - 4 * s, matSan - cao, 7 * s, cao, 3 * s, mauMo("#FFFFFF", 0.35), alpha);
    }
    hop(cx - 458 * s, matSan - sap * 800 * s - 36 * s, 916 * s, 36 * s, 12 * s,
      phaMau(NEN, "#9AA7B4", 0.96), alpha);
    const hy = cy - 500 * s + ease(clamp(lt / 1.2, 0, 1)) * 200 * s;
    quangSang(cx + 26 * s, hy, 130 * s, "#F5C518", alpha * 0.7);
    hinhTron(cx + 26 * s, hy, 54 * s, "#F5C518", alpha);
    bieuTuong("sao", cx + 26 * s, hy, 34 * s, "#7A5A06", alpha, lt);
  }
  const the = (canh.the || []).map(function (t) { return tachNhieu(t)[0]; });
  bongThoai(ox, cy - 632 * s, the[0] || "", alpha, 1, lt);
  bongThoai(rx, cy - 632 * s, the[1] || "", alpha, -1, lt - 0.18);
}
function veCatGiay(cx, cy, s, lt, alpha, canh, beat, yDay) {
  // Sơ đồ vụ trộm cắt giấy: lưới blueprint, ảnh bằng chứng, kính lúp, sợi đỏ.
  c.save(); c.globalAlpha *= alpha * 0.55; c.strokeStyle = mauMo(CHINH, 0.3); c.lineWidth = 2;
  for (let x = cx - 460 * s; x <= cx + 460 * s; x += 58 * s) {
    c.beginPath(); c.moveTo(x, cy - 540 * s); c.lineTo(x, cy + 490 * s); c.stroke();
  }
  for (let y = cy - 540 * s; y <= cy + 490 * s; y += 58 * s) {
    c.beginPath(); c.moveTo(cx - 460 * s, y); c.lineTo(cx + 460 * s, y); c.stroke();
  }
  c.restore();
  quangSang(cx - 235 * s, cy - 60 * s, 380 * s, "#FFE9B8", alpha * 0.4);
  net([[cx - 400 * s, cy - 386 * s], [cx + 400 * s, cy - 386 * s], [cx + 400 * s, cy + 306 * s],
    [cx - 400 * s, cy + 306 * s], [cx - 400 * s, cy - 386 * s]], mauMo(CHU, 0.85), 6 * s, alpha, [18, 12]);
  net([[cx - 60 * s, cy - 386 * s], [cx - 60 * s, cy - 60 * s], [cx + 190 * s, cy - 60 * s]],
    mauMo(CHU, 0.6), 5 * s, alpha, [14, 11]);
  // cửa sổ + cửa ra vào trên mặt bằng
  net([[cx + 230 * s, cy - 386 * s], [cx + 350 * s, cy - 386 * s]], mauMo(CHINH, 0.9), 10 * s, alpha);
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = mauMo(CHU, 0.7); c.lineWidth = 5 * s;
  c.beginPath(); c.arc(cx - 400 * s, cy + 306 * s, 120 * s, -Math.PI / 2, 0); c.stroke(); c.restore();
  const anhBangChung = [[-302, -302, "ghim"], [287, -287, "dong-ho"], [302, 152, "den"]];
  anhBangChung.forEach(function (d, i) {
    const x = cx + d[0] * s, y = cy + d[1] * s;
    c.save(); c.translate(x + 10 * s, y + 12 * s); c.rotate((i - 1) * 0.09);
    hop(-92 * s, -72 * s, 184 * s, 144 * s, 8 * s, "rgba(0,0,0,0.35)", alpha); c.restore();
    c.save(); c.translate(x, y); c.rotate((i - 1) * 0.09);
    hop(-92 * s, -72 * s, 184 * s, 144 * s, 8 * s, "#FAF3ED", alpha);
    hop(-76 * s, -56 * s, 152 * s, 96 * s, 6 * s, phaMau(NEN, CHINH, 0.42), alpha);
    hop(-92 * s, -84 * s, 62 * s, 22 * s, 5 * s, mauMo("#FFE9B8", 0.75), alpha); // băng dính
    c.restore();
    bieuTuong(d[2], x, y - 8 * s, 34 * s, "#FAF3ED", alpha, lt);
    hinhTron(x, y - 72 * s, 13 * s, "#E5484D", alpha);
    hinhTron(x - 4 * s, y - 76 * s, 4 * s, "#FFFFFF", alpha);
    if (i === 1) {
      c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#E5484D"; c.lineWidth = 7 * s;
      c.beginPath(); c.ellipse(x, y, 120 * s, 90 * s, -0.1, 0, Math.PI * 2); c.stroke(); c.restore();
    }
  });
  // dấu chân đứt quãng dưới sàn
  for (let i = 0; i < 6; i++) {
    const fx = cx - 330 * s + i * 128 * s, fy = cy + 428 * s + (i % 2) * 34 * s;
    elip(fx, fy, 26 * s, 13 * s, mauMo(CHU, 0.4), alpha, 0.35);
    elip(fx + 22 * s, fy + 20 * s, 17 * s, 10 * s, mauMo(CHU, 0.4), alpha, 0.35);
  }
  const veGiay = function (x, y, mauAo, matNa, nghiPham) {
    const bong = 16 * s;
    hinhTron(x + bong, y - 302 * s + bong, 96 * s, mauMo("#000000", 0.42), alpha);
    hinhTron(x, y - 302 * s, 106 * s, "#FAF3ED", alpha);
    hinhTron(x, y - 302 * s, 93 * s, "#F2C49B", alpha);
    daGiac([[x - 80 * s, y], [x - 59 * s, y - 208 * s], [x + 59 * s, y - 208 * s], [x + 80 * s, y]],
      "#FAF3ED", alpha);
    daGiac([[x - 65 * s, y], [x - 47 * s, y - 198 * s], [x + 47 * s, y - 198 * s], [x + 65 * s, y]],
      mauAo, alpha);
    hop(x - 12 * s, y - 198 * s, 24 * s, 90 * s, 8 * s, phaMau(mauAo, "#FFFFFF", 0.5), alpha);
    if (matNa) {
      hop(x - 93 * s, y - 340 * s, 186 * s, 59 * s, 29 * s, "#16181D", alpha);
      hinhTron(x - 40 * s, y - 311 * s, 13 * s, "#FFFFFF", alpha);
      hinhTron(x + 40 * s, y - 311 * s, 13 * s, "#FFFFFF", alpha);
      net([[x - 28 * s, y - 238 * s], [x + 28 * s, y - 246 * s]], "#141414", 8 * s, alpha);
      // túi đồ nghề
      hop(x + 58 * s, y - 118 * s, 92 * s, 76 * s, 12 * s, "#3A2A1E", alpha);
      net([[x + 76 * s, y - 118 * s], [x + 104 * s, y - 152 * s], [x + 132 * s, y - 118 * s]],
        "#3A2A1E", 10 * s, alpha);
      dongXu(x + 104 * s, y - 80 * s, 24 * s, lt, alpha, 1);
    } else {
      hinhTron(x - 36 * s, y - 314 * s, 11 * s, "#141414", alpha);
      hinhTron(x + 36 * s, y - 314 * s, 11 * s, "#141414", alpha);
      net([[x - 58 * s, y - 344 * s], [x - 16 * s, y - 352 * s]], "#141414", 8 * s, alpha);
      net([[x + 16 * s, y - 352 * s], [x + 58 * s, y - 344 * s]], "#141414", 8 * s, alpha);
      net([[x - 29 * s, y - 256 * s], [x + 29 * s, y - 256 * s]], "#141414", 8 * s, alpha);
      if (nghiPham) { // mũ phớt thấp + túi đồ nghề, chưa lộ mặt nạ
        hop(x - 88 * s, y - 392 * s, 176 * s, 30 * s, 14 * s, "#3A2A1E", alpha);
        hop(x - 62 * s, y - 438 * s, 124 * s, 54 * s, 16 * s, "#3A2A1E", alpha);
        hop(x + 56 * s, y - 118 * s, 92 * s, 76 * s, 12 * s, "#3A2A1E", alpha);
        net([[x + 74 * s, y - 118 * s], [x + 102 * s, y - 152 * s], [x + 130 * s, y - 118 * s]],
          "#3A2A1E", 10 * s, alpha);
        dongXu(x + 102 * s, y - 80 * s, 24 * s, lt, alpha, 1);
      } else {
        hop(x - 97 * s, y - 406 * s, 194 * s, 34 * s, 14 * s, "#2B3A55", alpha);
        hop(x - 59 * s, y - 464 * s, 118 * s, 68 * s, 14 * s, "#2B3A55", alpha);
        hop(x - 59 * s, y - 420 * s, 118 * s, 18 * s, 8 * s, NHAN, alpha);
      }
      // kính lúp cầm tay quét qua lại (chỉ thám tử)
      if (!nghiPham) {
      const lx = x + 138 * s + Math.sin(lt * 1.7) * 22 * s, ly = y - 252 * s + Math.cos(lt * 1.7) * 16 * s;
      net([[x + 58 * s, y - 168 * s], [lx - 34 * s, ly + 40 * s]], "#8A5A33", 15 * s, alpha);
      hinhTron(lx, ly, 56 * s, mauMo("#BFE8F5", 0.35), alpha);
      c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#C9A227"; c.lineWidth = 11 * s;
      c.beginPath(); c.arc(lx, ly, 56 * s, 0, Math.PI * 2); c.stroke(); c.restore();
      net([[lx - 30 * s, ly - 28 * s], [lx - 6 * s, ly - 44 * s]], mauMo("#FFFFFF", 0.85), 8 * s, alpha);
      }
    }
  };
  const matSan = cy + 336 * s;
  hop(cx - 472 * s, matSan, 944 * s, Math.max(20 * s, yDay - matSan + 240 * s), 6 * s, mauMo("#000000", 0.28), alpha);
  veGiay(cx - 238 * s, matSan, "#2B3A55", false);
  veGiay(cx + 248 * s, matSan, "#5B2333", beat === "cao-trao" || beat === "ket", true);
  const tien = ease(clamp(lt / 2.2, 0, 1));
  const diem = [[cx - 302 * s, cy - 302 * s], [cx - 238 * s, matSan - 302 * s],
    [cx + 287 * s, cy - 287 * s], [cx + 248 * s, matSan - 302 * s], [cx + 302 * s, cy + 152 * s]];
  const ve = [];
  const tong = diem.length - 1, den = tien * tong;
  for (let i = 0; i <= Math.floor(den); i++) ve.push(diem[i]);
  if (den < tong) {
    const i = Math.floor(den), u = den - i;
    ve.push([diem[i][0] + (diem[i + 1][0] - diem[i][0]) * u,
             diem[i][1] + (diem[i + 1][1] - diem[i][1]) * u]);
  }
  net(ve, mauMo("#E5484D", 0.35), 11 * s, alpha);
  net(ve, "#E5484D", 6 * s, alpha);
  const the = (canh.the || []).map(function (t) { return tachNhieu(t)[0]; });
  bongThoai(cx - 238 * s, cy - 572 * s, the[0] || "", alpha, 1, lt);
  bongThoai(cx + 248 * s, cy - 572 * s, the[1] || "", alpha, -1, lt - 0.18);
  hatGiay(alpha * 0.14, lt);
}
function veNoirDem(cx, cy, s, lt, alpha, canh, beat, yDay) {
  // Đêm noir: hồ núi, trực thăng quét đèn, nhà cửa sổ hổ phách, sương + thông.
  for (let i = 0; i < 60; i++) {
    const x = cx - 460 * s + Math.abs(Math.sin(i * 91.7) * 920) * s;
    const y = cy - 540 * s + Math.abs(Math.sin(i * 47.3) * 420) * s;
    hinhTron(x, y, 2.6 * s, mauMo("#FFFFFF", 0.8), alpha * (0.4 + 0.6 * Math.abs(Math.sin(lt + i))));
  }
  quangSang(cx + 352 * s, cy - 442 * s, 170 * s, "#F5EFE0", alpha * 0.55);
  hinhTron(cx + 352 * s, cy - 442 * s, 47 * s, "#F5EFE0", alpha);
  hinhTron(cx + 334 * s, cy - 454 * s, 41 * s, NEN, alpha);
  daGiac([[cx - 480 * s, cy + 92 * s], [cx - 262 * s, cy - 262 * s], [cx - 62 * s, cy + 92 * s]],
    phaMau(NEN, CHINH, 0.2), alpha);
  daGiac([[cx - 122 * s, cy + 92 * s], [cx + 152 * s, cy - 332 * s], [cx + 480 * s, cy + 92 * s]],
    phaMau(NEN, CHINH, 0.3), alpha);
  daGiac([[cx + 118 * s, cy - 268 * s], [cx + 152 * s, cy - 332 * s], [cx + 188 * s, cy - 266 * s],
    [cx + 162 * s, cy - 246 * s], [cx + 142 * s, cy - 262 * s]], "#F5EFE0", alpha * 0.9);
  // thông silhouette hai bên bờ
  [-428, -368, 402, 452].forEach(function (dx, i) {
    const px = cx + dx * s, ph = (150 + (i % 2) * 60) * s;
    net([[px, cy + 96 * s], [px, cy + 96 * s - ph * 0.3]], phaMau(NEN, "#000000", 0.55), 11 * s, alpha);
    for (let j = 0; j < 3; j++) {
      const w = (64 - j * 15) * s, yy = cy + 96 * s - ph * (0.28 + j * 0.26);
      daGiac([[px - w, yy], [px + w, yy], [px, yy - ph * 0.42]], phaMau(NEN, "#000000", 0.5), alpha);
    }
  });
  hop(cx - 480 * s, cy + 92 * s, 960 * s, Math.max(120 * s, yDay - (cy + 92 * s)), 6 * s,
    phaMau(NEN, "#0E2A44", 0.85), alpha);
  for (let i = 0; i < 18; i++) {
    const y = cy + 132 * s + i * 22 * s;
    const w = (60 + (i * 53) % 200) * s;
    const dich = Math.sin(lt * 1.3 + i * 1.7) * 18 * s;
    net([[cx - 390 * s + (i * 97) % 630 * s + dich, y],
         [cx - 390 * s + (i * 97) % 630 * s + dich + w, y]], mauMo(NHAN, 0.42), 5 * s, alpha);
  }
  // vệt trăng trên hồ
  for (let i = 0; i < 10; i++) {
    const y = cy + 126 * s + i * 30 * s, w = (36 + i * 13) * s;
    net([[cx + 352 * s - w / 2 + Math.sin(lt * 2 + i) * 9 * s, y],
         [cx + 352 * s + w / 2 + Math.sin(lt * 2 + i) * 9 * s, y]], mauMo("#F5EFE0", 0.4), 5 * s, alpha);
  }
  // Nhà nhỏ + ống khói bốc khói + cửa sổ hổ phách.
  hop(cx + 232 * s, cy - 38 * s, 174 * s, 132 * s, 8 * s, phaMau(NEN, "#000000", 0.45), alpha);
  daGiac([[cx + 214 * s, cy - 38 * s], [cx + 319 * s, cy - 130 * s], [cx + 424 * s, cy - 38 * s]],
    phaMau(NEN, "#000000", 0.6), alpha);
  hop(cx + 368 * s, cy - 122 * s, 34 * s, 62 * s, 6 * s, phaMau(NEN, "#000000", 0.55), alpha);
  for (let i = 0; i < 4; i++) {
    const u = (lt * 0.24 + i * 0.25) % 1;
    hinhTron(cx + 385 * s + u * 56 * s, cy - 138 * s - u * 104 * s, (13 + u * 26) * s,
      mauMo("#FFFFFF", 0.16 * (1 - u)), alpha);
  }
  const am = beat === "ket" ? Math.max(0, 1 - lt / 1.6) : ease(clamp(lt / 1.4, 0, 1));
  quangSang(cx + 320 * s, cy + 26 * s, 130 * s, NHAN, alpha * am * 0.8);
  hop(cx + 284 * s, cy - 4 * s, 72 * s, 68 * s, 8 * s, mauMo(NHAN, 0.25 + am * 0.75), alpha);
  net([[cx + 320 * s, cy - 4 * s], [cx + 320 * s, cy + 64 * s]], phaMau(NEN, "#000000", 0.5), 7 * s, alpha);
  hop(cx + 248 * s, cy + 18 * s, 26 * s, 76 * s, 6 * s, phaMau(NEN, "#000000", 0.6), alpha);
  // Trực thăng + nón đèn quét, tắt ở kết.
  const hx = cx - 190 * s + Math.sin(lt * 0.45) * 190 * s;
  const hy = cy - 404 * s + Math.cos(lt * 0.7) * 26 * s;
  const mucDen = beat === "ket" ? Math.max(0, 1 - lt / 1.8) : 1;
  if (mucDen > 0.02) {
    const tx = hx + Math.sin(lt * 0.8) * 300 * s, ty = cy + 306 * s;
    const g = c.createLinearGradient(hx, hy, tx, ty);
    g.addColorStop(0, mauMo("#FFF3C4", 0.5 * mucDen));
    g.addColorStop(1, mauMo("#FFF3C4", 0.04));
    c.save(); c.globalAlpha *= alpha; c.fillStyle = g;
    c.beginPath(); c.moveTo(hx, hy + 30 * s);
    c.lineTo(tx - 178 * s, ty); c.lineTo(tx + 178 * s, ty); c.closePath(); c.fill(); c.restore();
    elip(tx, ty, 188 * s, 47 * s, mauMo("#FFF3C4", 0.34 * mucDen), alpha);
  }
  c.save(); c.globalAlpha *= alpha; c.fillStyle = phaMau(NEN, "#000000", 0.55);
  c.beginPath(); c.ellipse(hx, hy, 106 * s, 53 * s, 0, 0, Math.PI * 2); c.fill(); c.restore();
  elip(hx - 52 * s, hy - 8 * s, 42 * s, 34 * s, phaMau(NEN, CHINH, 0.55), alpha);
  daGiac([[hx + 90 * s, hy - 16 * s], [hx + 238 * s, hy - 44 * s], [hx + 238 * s, hy - 8 * s],
    [hx + 90 * s, hy + 18 * s]], phaMau(NEN, "#000000", 0.55), alpha);
  net([[hx + 238 * s, hy - 58 * s], [hx + 238 * s, hy + 6 * s]], mauMo(CHU, 0.75), 8 * s, alpha);
  elip(hx, hy - 74 * s, 218 * s, 13 * s, mauMo(CHU, 0.28), alpha);
  const canhQuay = Math.sin(lt * 26) * 212 * s;
  net([[hx - Math.abs(canhQuay), hy - 74 * s], [hx + Math.abs(canhQuay), hy - 74 * s]],
    mauMo(CHU, 0.85), 9 * s, alpha);
  net([[hx, hy - 52 * s], [hx, hy - 74 * s]], CHU, 8 * s, alpha);
  net([[hx - 62 * s, hy + 52 * s], [hx + 62 * s, hy + 52 * s]], phaMau(NEN, "#000000", 0.6), 9 * s, alpha);
  hinhTron(hx - 64 * s, hy + 34 * s, 15 * s, "#EF4444", alpha * (0.4 + 0.6 * Math.abs(Math.sin(lt * 3))));
  // Nhân chứng bóng bờ hồ cầm đèn pin.
  const wx = cx - 302 * s, wy = cy + 306 * s;
  elip(wx, wy + 8 * s, 66 * s, 12 * s, "rgba(0,0,0,0.4)", alpha);
  hinhTron(wx, wy - 218 * s, 35 * s, "#05080E", alpha);
  hop(wx - 38 * s, wy - 248 * s, 76 * s, 18 * s, 9 * s, "#05080E", alpha);
  daGiac([[wx - 46 * s, wy], [wx - 31 * s, wy - 180 * s], [wx + 31 * s, wy - 180 * s], [wx + 46 * s, wy]],
    "#05080E", alpha);
  net([[wx + 26 * s, wy - 152 * s], [wx + 108 * s, wy - 208 * s]], "#05080E", 18 * s, alpha);
  if (beat !== "ket") {
    const g2 = c.createLinearGradient(wx + 108 * s, wy - 208 * s, wx + 330 * s, wy - 150 * s);
    g2.addColorStop(0, mauMo("#FFF3C4", 0.4)); g2.addColorStop(1, mauMo("#FFF3C4", 0));
    c.save(); c.globalAlpha *= alpha; c.fillStyle = g2; c.beginPath();
    c.moveTo(wx + 108 * s, wy - 208 * s);
    c.lineTo(wx + 336 * s, wy - 214 * s); c.lineTo(wx + 336 * s, wy - 96 * s);
    c.closePath(); c.fill(); c.restore();
  }
  hinhTron(wx + 112 * s, wy - 210 * s, 11 * s, "#FFF3C4", alpha);
  // sương ngang mặt hồ + đom đóm
  for (let i = 0; i < 3; i++)
    elip(cx + Math.sin(lt * 0.24 + i * 2.1) * 90 * s, cy + (150 + i * 96) * s,
      430 * s, 30 * s, mauMo("#FFFFFF", 0.07), alpha);
  hatBay(lt, 22, "#FFE9B8", alpha * 0.75, 3.2);
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#000000", 0.32), mauMo(CHINH, 0.04));
  const safe = st.safe;
  const ySau = veTieuDe(canh.chu || "Cảnh nhân vật", lt, alpha,
    { mau: CHU, mauGach: NHAN, mauNhan: NHAN, can: "center" });
  const beat = canh.hinh || "mo-dau";
  const yDay = safe.y + safe.h - ((canh.nguon || DATA.nguon) ? 52 : 0);
  const cx = safe.x + safe.w / 2;
  const cy = ySau + (yDay - ySau) * 0.56;
  const s = Math.min(safe.w, (yDay - ySau) * 0.98) / 990 *
    (beat === "cao-trao" ? 1.04 : 1);
  mayQuayTroi(lt, alpha, 0.7);
  const p = vao(lt, 0.05, 0.6);
  apDungVao(p, cx, cy, 0, 70);
  if (BIEN_THE === "phang-mau-dam") vePhangMauDam(cx, cy, s, lt, alpha, canh, beat, yDay);
  else if (BIEN_THE === "ngu-ngon") veNguNgon(cx, cy, s, lt, alpha, canh, beat, yDay);
  else if (BIEN_THE === "cat-giay") veCatGiay(cx, cy, s, lt, alpha, canh, beat, yDay);
  else if (BIEN_THE === "noir-dem") veNoirDem(cx, cy, s, lt, alpha, canh, beat, yDay);
  else veChamBiem(cx, cy, s, lt, alpha, canh, beat, yDay);
  c.restore();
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
  toiGoc(alpha * (BIEN_THE === "noir-dem" ? 0.85 : 0.4));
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
