// Mẫu cảnh "dang-cu-3d": khối đẳng cự vẽ code (bản rút gọn của các phong cách
// 3D gốc — không phải mesh/GLB thật, hình học là khối hộp đẳng cự + mặt phẳng
// phối cảnh giả lập, giữ nhịp trưng bày/xoay/cắt lớp và số liệu).
// Biến thể preset (bienThe): laptop | dien-thoai | tau-vu-tru | phong-vu-an |
//   sa-ban-tai-chinh | di-san | den-co | chien-dich (mặc định: khối trưng bày).
// CHỮ = tiêu đề cảnh; THẺ = "Tên | ghi chú" (tối đa 4, hiện ở panel dưới);
// SỐ = thông số lớn ở panel dưới. HÌNH: xoay | can-canh | cat-lop | ket.
// Preset: bangMau [nền, chính, nhấn], chuyenDong/boCuc như chung.mjs
// (boCuc 2 = panel thông tin lệch trái, 3 = sân khấu phóng lớn).
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#0E1B2C";
const CHINH = MAU_CHINH || "#7DD3FC";
const NHAN = MAU_NHAN || "#FFB340";
const CHU = mauChuTren(NEN, CHINH);
const MO = phaMau(CHU, NEN, 0.45);
const MAT_TREN = phaMau(NEN, CHINH, 0.34);
const MAT_TRAI = phaMau(NEN, CHINH, 0.18);
const MAT_PHAI = phaMau(NEN, CHINH, 0.26);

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
// Hộp đẳng cự: tâm đáy (x,y), nửa rộng a (trục trái), nửa sâu b (trục phải), cao h.
function hopDangCu(x, y, a, b, h, alpha, mauTren, mauTrai, mauPhai) {
  const dx1 = -a, dy1 = a * 0.5, dx2 = b, dy2 = b * 0.5;
  daGiac([[x + dx1, y + dy1 - h], [x, y - h], [x, y], [x + dx1, y + dy1]], mauTrai || MAT_TRAI, alpha);
  daGiac([[x, y - h], [x + dx2, y + dy2 - h], [x + dx2, y + dy2], [x, y]], mauPhai || MAT_PHAI, alpha);
  daGiac([[x + dx1, y + dy1 - h], [x + dx1 + dx2, y + dy1 + dy2 - h],
    [x + dx2, y + dy2 - h], [x, y - h]], mauTren || MAT_TREN, alpha);
}
function beDangCu(cx, cy, r, alpha) {
  // Bệ xoay: elip + vạch chia quay chậm + bóng đổ.
  c.save(); c.globalAlpha *= alpha;
  c.fillStyle = mauMo("#000000", 0.28);
  c.beginPath(); c.ellipse(cx, cy + r * 0.16, r * 1.05, r * 0.3, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = phaMau(NEN, CHINH, 0.14);
  c.beginPath(); c.ellipse(cx, cy, r, r * 0.3, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = mauMo(CHINH, 0.55); c.lineWidth = 3;
  c.beginPath(); c.ellipse(cx, cy, r, r * 0.3, 0, 0, Math.PI * 2); c.stroke();
  c.restore();
}
function veLaptop(cx, cy, s, lt, alpha, tach) {
  beDangCu(cx, cy + 150 * s, 330 * s, alpha);
  const moNap = ease(clamp(lt / 1.6, 0, 1)); // nắp mở ở nhịp đầu
  const nghieng = Math.sin(lt * 0.55) * 0.05;
  c.save(); c.translate(cx, cy); c.transform(1, 0, nghieng, 1, 0, 0); c.translate(-cx, -cy);
  // Đế máy + bàn phím chấm.
  hopDangCu(cx, cy + 120 * s, 250 * s, 250 * s, 26 * s, alpha,
    phaMau(NEN, "#FFFFFF", 0.32), phaMau(NEN, CHINH, 0.2), phaMau(NEN, CHINH, 0.3));
  for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) {
    const u = (k - 4) / 4, v = r / 3;
    hinhTron(cx + u * 165 * s + (v - 0.5) * 60 * s, cy + 62 * s + v * 58 * s - Math.abs(u) * 8 * s,
      7 * s, mauMo(CHU, 0.5), alpha);
  }
  // Màn hình: tứ giác nghiêng theo độ mở nắp, UI sống (thanh + đường biểu đồ).
  const goc = (1 - moNap) * 0.85;
  const mx = cx - 235 * s, my = cy + 58 * s;
  const caoMan = 330 * s * Math.cos(goc * 0.55), lech = 120 * s * Math.sin(goc);
  const p1 = [mx, my], p2 = [cx + 235 * s, my - 118 * s];
  const p3 = [p2[0] - lech * 0.4, p2[1] - caoMan], p4 = [p1[0] - lech * 0.4, p1[1] - caoMan];
  daGiac([p1, p2, p3, p4], phaMau(NEN, "#000000", 0.35), alpha);
  const q = function (u, v) {
    return [p1[0] + (p2[0] - p1[0]) * u + (p4[0] - p1[0]) * v,
            p1[1] + (p2[1] - p1[1]) * u + (p4[1] - p1[1]) * v];
  };
  const trong = [q(0.05, 0.06), q(0.95, 0.06), q(0.95, 0.94), q(0.05, 0.94)];
  daGiac(trong, phaMau(NEN, CHINH, 0.55), alpha);
  for (let i = 0; i < 4; i++) {
    const a = q(0.12, 0.78 - i * 0.17), b = q(0.12 + 0.3 + 0.1 * Math.sin(lt * 1.3 + i * 1.7), 0.78 - i * 0.17);
    net([a, b], i === 0 ? NHAN : mauMo("#FFFFFF", 0.85), 9 * s, alpha);
  }
  const duong = [];
  for (let i = 0; i <= 12; i++) {
    const u = 0.12 + i / 12 * 0.76;
    duong.push(q(u, 0.16 + 0.1 * (0.5 + 0.5 * Math.sin(i * 1.1 + lt * 2))));
  }
  net(duong, NHAN, 6 * s, alpha);
  c.restore();
}
function veDienThoai(cx, cy, s, lt, alpha) {
  beDangCu(cx, cy + 330 * s, 250 * s, alpha);
  const w = 300 * s, h = 620 * s, x = cx - w / 2, y = cy - h / 2 - 10 * s;
  const nghieng = Math.sin(lt * 0.6) * 0.045;
  c.save(); c.translate(cx, cy); c.rotate(nghieng); c.translate(-cx, -cy);
  hop(x + 16 * s, y + 10 * s, w, h, 52 * s, phaMau(NEN, "#000000", 0.3), alpha); // thân sau
  hop(x, y, w, h, 52 * s, phaMau(NEN, CHINH, 0.4), alpha);
  hop(x + 14 * s, y + 14 * s, w - 28 * s, h - 28 * s, 42 * s, phaMau(NEN, "#FFFFFF", 0.75), alpha);
  hop(cx - 62 * s, y + 34 * s, 124 * s, 30 * s, 15 * s, "#101418", alpha); // Dynamic Island
  hinhTron(cx + 38 * s, y + 49 * s, 7 * s, NHAN, alpha * (0.6 + 0.4 * Math.sin(lt * 3)));
  // Thẻ UI sống trong màn hình.
  for (let i = 0; i < 3; i++) {
    const ty = y + 110 * s + i * 140 * s;
    const p = vao(lt, 0.2 + i * 0.25, 0.5);
    hop(x + 36 * s, ty, (w - 72 * s) * clamp(p, 0, 1), 104 * s, 24 * s,
      i === 1 ? mauMo(NHAN, 0.85) : phaMau(NEN, CHINH, 0.3), alpha);
    hop(x + 58 * s, ty + 24 * s, 120 * s * clamp(p, 0, 1), 18 * s, 9 * s, mauMo("#FFFFFF", 0.9), alpha);
    hop(x + 58 * s, ty + 58 * s, 76 * s * clamp(p, 0, 1), 14 * s, 7 * s, mauMo("#FFFFFF", 0.6), alpha);
  }
  const song = [];
  for (let i = 0; i <= 16; i++)
    song.push([x + 44 * s + i / 16 * (w - 88 * s),
      y + h - 78 * s + Math.sin(i * 1.4 + lt * 4) * 16 * s]);
  net(song, CHINH, 6 * s, alpha);
  c.restore();
}
function veTau(cx, cy, s, lt, alpha, tach) {
  // Lưới đo orthographic 1m phía sau.
  c.save(); c.globalAlpha *= alpha * 0.5; c.strokeStyle = mauMo(CHINH, 0.35); c.lineWidth = 2;
  for (let i = -4; i <= 4; i++) {
    c.beginPath(); c.moveTo(cx + i * 90 * s, cy - 300 * s); c.lineTo(cx + i * 90 * s, cy + 300 * s); c.stroke();
    c.beginPath(); c.moveTo(cx - 380 * s, cy + i * 75 * s); c.lineTo(cx + 380 * s, cy + i * 75 * s); c.stroke();
  }
  c.restore();
  beDangCu(cx, cy + 280 * s, 360 * s, alpha);
  const lat = Math.cos(lt * 0.45); // bàn xoay giả lập: lật mặt theo cos
  const f = 0.35 + 0.65 * Math.abs(lat);
  c.save(); c.translate(cx, cy); c.scale(f, 1); c.translate(-cx, -cy);
  const than = phaMau(NEN, "#FFFFFF", 0.55), thanDam = phaMau(NEN, CHINH, 0.35);
  daGiac([[cx - 330 * s, cy + 40 * s], [cx - 120 * s, cy - 130 * s], [cx + 210 * s, cy - 110 * s],
    [cx + 350 * s, cy - 10 * s], [cx + 250 * s, cy + 70 * s], [cx - 180 * s, cy + 95 * s]], than, alpha);
  daGiac([[cx - 120 * s, cy - 130 * s], [cx + 40 * s, cy - 205 * s], [cx + 210 * s, cy - 110 * s]], thanDam, alpha);
  daGiac([[cx - 40 * s, cy - 150 * s], [cx + 40 * s, cy - 205 * s], [cx + 120 * s, cy - 128 * s]], NHAN, alpha * 0.9);
  // Chân cao + khoang hàng trượt vào khoảng trống giữa chân khi cat-lop.
  [-210, 190].forEach(function (dx) {
    daGiac([[cx + (dx - 34) * s, cy + 70 * s], [cx + (dx + 34) * s, cy + 70 * s],
      [cx + (dx + 52) * s, cy + 270 * s], [cx + (dx - 52) * s, cy + 270 * s]], thanDam, alpha);
  });
  const vaoKhoang = ease(clamp(tach, 0, 1));
  hopDangCu(cx - 10 * s, cy + (300 - 130 * vaoKhoang) * s, 120 * s, 120 * s, 95 * s, alpha,
    mauMo(NHAN, 0.95), phaMau(NEN, NHAN, 0.45), phaMau(NEN, NHAN, 0.65));
  for (let i = 0; i < 5; i++)
    hinhTron(cx - 200 * s + i * 95 * s, cy - 30 * s, 13 * s, mauMo(CHINH, 0.9), alpha);
  c.restore();
  // Vạch kích thước dưới chân.
  net([[cx - 262 * s, cy + 320 * s], [cx + 242 * s, cy + 320 * s]], NHAN, 4, alpha, [10, 8]);
}
function vePhongVuAn(cx, cy, s, lt, alpha, thoiLuong) {
  const a = 330 * s, b = 330 * s, caoTuong = 300 * s;
  // Sàn + hai tường cắt lớp.
  daGiac([[cx - a, cy + a * 0.5], [cx - a + b, cy + (a + b) * 0.5], [cx + b, cy + b * 0.5], [cx, cy]],
    phaMau(NEN, CHINH, 0.16), alpha);
  daGiac([[cx - a, cy + a * 0.5], [cx, cy], [cx, cy - caoTuong], [cx - a, cy + a * 0.5 - caoTuong]],
    phaMau(NEN, CHINH, 0.3), alpha);
  daGiac([[cx, cy], [cx + b, cy + b * 0.5], [cx + b, cy + b * 0.5 - caoTuong], [cx, cy - caoTuong]],
    phaMau(NEN, CHINH, 0.22), alpha);
  // Lưới mặt bằng đo đạc trên sàn.
  for (let i = 1; i < 5; i++) {
    net([[cx - a + b * i / 5, cy + a * 0.5 + b * 0.5 * i / 5], [cx + b * i / 5, cy + b * 0.5 * i / 5]],
      mauMo(CHINH, 0.3), 2, alpha);
    net([[cx - a * i / 5, cy + a * 0.5 * i / 5], [cx - a * i / 5 + b, cy + a * 0.5 * i / 5 + b * 0.5]],
      mauMo(CHINH, 0.3), 2, alpha);
  }
  // Cửa + cửa sổ trên tường.
  daGiac([[cx - a * 0.62, cy + a * 0.31 - 190 * s], [cx - a * 0.3, cy + a * 0.15 - 190 * s],
    [cx - a * 0.3, cy + a * 0.15], [cx - a * 0.62, cy + a * 0.31]], phaMau(NEN, "#000000", 0.4), alpha);
  daGiac([[cx + b * 0.35, cy + b * 0.175 - 240 * s], [cx + b * 0.72, cy + b * 0.36 - 240 * s],
    [cx + b * 0.72, cy + b * 0.36 - 130 * s], [cx + b * 0.35, cy + b * 0.175 - 130 * s]],
    mauMo(NHAN, 0.55), alpha);
  // Bàn + ghế khối.
  hopDangCu(cx + 90 * s, cy + 120 * s, 120 * s, 90 * s, 62 * s, alpha);
  hopDangCu(cx - 170 * s, cy + 190 * s, 52 * s, 52 * s, 44 * s, alpha);
  // Nhân vật đi qua phòng theo tiến trình cảnh, tia đỏ quét.
  const tien = ease(clamp(lt / Math.max(1, thoiLuong * 0.85), 0, 1));
  const px = cx - 240 * s + tien * 430 * s, py = cy + 210 * s - tien * 60 * s;
  const buoc = Math.sin(lt * 7) * 16 * s;
  net([[px, py - 95 * s], [px - 22 * s + buoc, py], [px, py - 95 * s], [px + 22 * s - buoc, py]],
    CHU, 11 * s, alpha);
  net([[px, py - 150 * s], [px, py - 92 * s]], CHU, 13 * s, alpha);
  net([[px, py - 138 * s], [px - 34 * s - buoc * 0.6, py - 92 * s],
    [px, py - 138 * s], [px + 34 * s + buoc * 0.6, py - 92 * s]], CHU, 10 * s, alpha);
  hinhTron(px, py - 178 * s, 27 * s, CHU, alpha);
  net([[cx + b * 0.72, cy + b * 0.36 - 240 * s], [px, py - 120 * s]],
    "#FF4D4D", 4, alpha * (0.35 + 0.4 * Math.abs(Math.sin(lt * 2.4))), [12, 9]);
  // Ghim bằng chứng đánh số.
  [[-190, 60], [90, 40], [230, 170]].forEach(function (d, i) {
    const gx = cx + d[0] * s, gy = cy + d[1] * s;
    hinhTron(gx, gy - 34 * s, 21 * s, NHAN, alpha);
    st.drawText(String(i + 1), gx, gy - 33 * s, { size: 26 * s, weight: 800, family: FONT,
      color: "#1A1206", align: "center", baseline: "middle", alpha: alpha });
    net([[gx, gy - 14 * s], [gx, gy + 16 * s]], NHAN, 5, alpha);
  });
}
function veSaBan(cx, cy, s, lt, alpha) {
  // Đế sa bàn + dãy nhà ngân hàng đẳng cự + đám đông + đường giá leo.
  hopDangCu(cx, cy + 240 * s, 360 * s, 360 * s, 40 * s, alpha,
    phaMau(NEN, CHINH, 0.2), phaMau(NEN, CHINH, 0.1), phaMau(NEN, CHINH, 0.14));
  const nha = [[-250, 60, 90, 200], [-120, 10, 80, 300], [10, 50, 95, 240], [150, 0, 80, 340], [265, 70, 75, 180]];
  nha.forEach(function (n, i) {
    hopDangCu(cx + n[0] * s, cy + (200 - n[1] * 0.2) * s, n[2] * s, n[2] * s, n[3] * s, alpha,
      phaMau(NEN, "#FFFFFF", 0.3 + i * 0.05), phaMau(NEN, CHINH, 0.28), phaMau(NEN, CHINH, 0.4));
    for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++)
      hinhTron(cx + (n[0] - 26 + k * 44) * s, cy + (170 - n[3] + 44 + r * 52) * s, 8 * s,
        mauMo(NHAN, 0.85), alpha);
  });
  // Cột trụ ngân hàng phía trước.
  for (let i = 0; i < 5; i++)
    hop(cx - 220 * s + i * 105 * s, cy + 96 * s, 34 * s, 150 * s, 8 * s, phaMau(NEN, "#FFFFFF", 0.45), alpha);
  daGiac([[cx - 270 * s, cy + 96 * s], [cx, cy + 6 * s], [cx + 270 * s, cy + 96 * s]],
    phaMau(NEN, NHAN, 0.5), alpha);
  // Đám đông chấm đầu nhấp nhô.
  for (let i = 0; i < 26; i++) {
    const gx = cx - 320 * s + (i % 13) * 54 * s, gy = cy + 285 * s + Math.floor(i / 13) * 44 * s;
    hinhTron(gx, gy + Math.sin(lt * 3 + i * 1.3) * 5 * s, 15 * s, phaMau(NEN, CHU, 0.75), alpha);
  }
  // Đường giá vẽ dần tới đỉnh rồi dấu đóng đỏ.
  const tien = ease(clamp(lt / 2.2, 0, 1));
  const diem = [];
  for (let i = 0; i <= 20; i++) {
    const u = i / 20 * tien;
    diem.push([cx - 320 * s + u * 640 * s, cy - 40 * s - u * 260 * s + Math.sin(u * 9) * 26 * s]);
  }
  net(diem, NHAN, 8 * s, alpha);
  if (tien > 0.75) {
    const p = vao(lt, 2.0, 0.35);
    c.save(); c.translate(cx + 215 * s, cy - 235 * s); c.rotate(-0.28);
    c.scale(0.6 + 0.4 * clamp(p, 0, 1), 0.6 + 0.4 * clamp(p, 0, 1));
    c.globalAlpha *= alpha * clamp(p, 0, 1);
    c.strokeStyle = "#E5484D"; c.lineWidth = 9 * s;
    c.beginPath(); c.arc(0, 0, 74 * s, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(-46 * s, -46 * s); c.lineTo(46 * s, 46 * s);
    c.moveTo(46 * s, -46 * s); c.lineTo(-46 * s, 46 * s); c.stroke();
    c.restore();
  }
}
function veDenCo(cx, cy, s, lt, alpha, kieuViet) {
  hinhTron(cx + 300 * s, cy - 330 * s, 52 * s, mauMo(NHAN, 0.9), alpha);
  // Đồi xa + bậc thềm.
  daGiac([[cx - 460 * s, cy + 260 * s], [cx - 180 * s, cy + 90 * s], [cx + 60 * s, cy + 260 * s]],
    phaMau(NEN, CHINH, 0.22), alpha * 0.8);
  daGiac([[cx - 40 * s, cy + 260 * s], [cx + 260 * s, cy + 110 * s], [cx + 470 * s, cy + 260 * s]],
    phaMau(NEN, CHINH, 0.3), alpha * 0.8);
  for (let i = 0; i < 3; i++)
    hopDangCu(cx, cy + (250 - i * 34) * s, (330 - i * 26) * s, (330 - i * 26) * s, 30 * s, alpha,
      phaMau(NEN, "#FFFFFF", 0.42), phaMau(NEN, CHINH, 0.3), phaMau(NEN, CHINH, 0.38));
  const ySan = cy + 150 * s, caoCot = 300 * s;
  const da = phaMau(NEN, "#FFFFFF", 0.62), daDam = phaMau(NEN, CHINH, 0.42);
  // Hàng cột mặt trước (một cột gãy ở đền cổ điển).
  for (let i = 0; i < 7; i++) {
    const x = cx - 270 * s + i * 90 * s;
    const gay = !kieuViet && i === 5;
    const h = gay ? caoCot * 0.42 : caoCot;
    hop(x - 21 * s, ySan - h, 42 * s, h, 8 * s, da, alpha);
    hop(x + 8 * s, ySan - h, 13 * s, h, 6 * s, mauMo(daDam, 0.65), alpha);
    if (!gay) hop(x - 30 * s, ySan - h - 26 * s, 60 * s, 26 * s, 6 * s, da, alpha);
    hop(x - 30 * s, ySan - 22 * s, 60 * s, 22 * s, 6 * s, da, alpha);
  }
  // Tường sau + mái: tam giác pediment (Hy Lạp) hoặc mái chồng diêm cong (di sản Việt).
  hop(cx - 250 * s, ySan - caoCot, 500 * s, caoCot, 6 * s, mauMo(daDam, 0.4), alpha);
  if (kieuViet) {
    [0, 1].forEach(function (tang) {
      const w = (640 - tang * 170) * s, y = ySan - caoCot - 30 * s - tang * 105 * s;
      daGiac([[cx - w / 2, y], [cx - w * 0.32, y - 78 * s], [cx + w * 0.32, y - 78 * s], [cx + w / 2, y],
        [cx + w * 0.3, y + 26 * s], [cx - w * 0.3, y + 26 * s]], phaMau(NEN, NHAN, 0.55), alpha);
    });
    hop(cx - 16 * s, ySan - caoCot - 268 * s, 32 * s, 60 * s, 8 * s, NHAN, alpha);
  } else {
    hop(cx - 330 * s, ySan - caoCot - 52 * s, 660 * s, 30 * s, 6 * s, da, alpha);
    daGiac([[cx - 330 * s, ySan - caoCot - 52 * s], [cx, ySan - caoCot - 190 * s],
      [cx + 330 * s, ySan - caoCot - 52 * s]], da, alpha);
    hinhTron(cx, ySan - caoCot - 108 * s, 30 * s, mauMo(NHAN, 0.9), alpha);
  }
  // Cây trắc bách / cây cổ thụ hai bên.
  [-400, 400].forEach(function (dx) {
    hop(cx + dx * s - 10 * s, cy + 90 * s, 20 * s, 150 * s, 8 * s, daDam, alpha);
    hinhTron(cx + dx * s, cy + 40 * s, 62 * s, phaMau(NEN, "#2E7D4F", 0.75), alpha);
    hinhTron(cx + dx * s - 36 * s, cy + 86 * s, 44 * s, phaMau(NEN, "#2E7D4F", 0.6), alpha);
  });
}
function veChienDich(cx, cy, s, lt, alpha) {
  // Hải đồ sơn: đảo đẳng cự, tuyến cong, hạm đội thuyền buồm, tháp canh, sương.
  daGiac([[cx - 400 * s, cy + 120 * s], [cx - 120 * s, cy - 170 * s], [cx + 240 * s, cy - 120 * s],
    [cx + 420 * s, cy + 90 * s], [cx + 140 * s, cy + 300 * s], [cx - 220 * s, cy + 290 * s]],
    phaMau(NEN, "#C9B189", 0.8), alpha);
  daGiac([[cx - 300 * s, cy + 60 * s], [cx - 60 * s, cy - 90 * s], [cx + 170 * s, cy - 50 * s],
    [cx + 290 * s, cy + 80 * s], [cx + 60 * s, cy + 210 * s], [cx - 180 * s, cy + 200 * s]],
    phaMau(NEN, "#8FA36B", 0.75), alpha);
  // Sóng quanh đảo.
  for (let i = 0; i < 14; i++) {
    const goc = i / 14 * Math.PI * 2;
    const wx = cx + Math.cos(goc) * 455 * s, wy = cy + 70 * s + Math.sin(goc) * 265 * s;
    net([[wx - 34 * s, wy], [wx, wy - 13 * s], [wx + 34 * s, wy]], mauMo(CHINH, 0.6), 5 * s, alpha);
  }
  // Tuyến hành quân cong vẽ dần + mũi tên.
  const tien = ease(clamp(lt / 2.4, 0, 1));
  const tuyen = [];
  for (let i = 0; i <= 24; i++) {
    const u = i / 24 * tien;
    tuyen.push([cx - 360 * s + u * 700 * s,
      cy + 235 * s - Math.sin(u * Math.PI) * 330 * s + u * 40 * s]);
  }
  net(tuyen, NHAN, 9 * s, alpha);
  if (tien > 0.05) {
    const cuoi = tuyen[tuyen.length - 1];
    daGiac([[cuoi[0] + 34 * s, cuoi[1] - 8 * s], [cuoi[0] - 16 * s, cuoi[1] - 30 * s],
      [cuoi[0] - 8 * s, cuoi[1] + 24 * s]], NHAN, alpha);
  }
  // Thuyền buồm chạy dọc tuyến.
  for (let k = 0; k < 3; k++) {
    const u = clamp(tien - k * 0.16, 0, 1);
    const bx = cx - 360 * s + u * 700 * s + 40 * s;
    const by = cy + 275 * s - Math.sin(u * Math.PI) * 330 * s + u * 40 * s + Math.sin(lt * 2 + k) * 6 * s;
    daGiac([[bx - 52 * s, by], [bx + 52 * s, by], [bx + 30 * s, by + 30 * s], [bx - 30 * s, by + 30 * s]],
      phaMau(NEN, "#5A3A22", 0.85), alpha);
    net([[bx, by], [bx, by - 92 * s]], phaMau(NEN, "#5A3A22", 0.9), 6 * s, alpha);
    daGiac([[bx + 4 * s, by - 92 * s], [bx + 4 * s, by - 8 * s], [bx + 48 * s, by - 8 * s]],
      phaMau(NEN, "#FFFFFF", 0.8), alpha);
  }
  // Tháp canh trên đảo + cờ.
  hopDangCu(cx + 120 * s, cy + 90 * s, 58 * s, 58 * s, 150 * s, alpha);
  daGiac([[cx + 62 * s, cy - 60 * s], [cx + 178 * s, cy - 60 * s], [cx + 120 * s, cy - 140 * s]],
    phaMau(NEN, NHAN, 0.6), alpha);
  net([[cx + 120 * s, cy - 140 * s], [cx + 120 * s, cy - 205 * s]], CHU, 5 * s, alpha);
  daGiac([[cx + 120 * s, cy - 205 * s], [cx + 185 * s, cy - 188 * s], [cx + 120 * s, cy - 170 * s]],
    "#C0392B", alpha);
  // Dải sương trôi.
  for (let i = 0; i < 3; i++) {
    const fx = cx - 420 * s + ((lt * 36 + i * 300) % 900) * s;
    hop(fx, cy - 190 * s + i * 150 * s, 330 * s, 44 * s, 22 * s, mauMo("#FFFFFF", 0.16), alpha);
  }
}
function veKhoiMacDinh(cx, cy, s, lt, alpha, tach) {
  beDangCu(cx, cy + 230 * s, 320 * s, alpha);
  const nhay = Math.sin(lt * 1.6) * 14 * s;
  hopDangCu(cx, cy + 190 * s + nhay, 210 * s, 210 * s, 150 * s, alpha);
  hopDangCu(cx, cy + (40 - tach * 90) * s + nhay, 150 * s, 150 * s, 120 * s, alpha,
    mauMo(NHAN, 0.9), phaMau(NEN, NHAN, 0.4), phaMau(NEN, NHAN, 0.6));
  hopDangCu(cx, cy + (-80 - tach * 190) * s + nhay, 92 * s, 92 * s, 92 * s, alpha);
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#000000", 0.35), mauMo(CHINH, 0.05));
  // Sàn đẳng cự + quầng trưng bày + hạt sáng + tối góc.
  c.save(); c.strokeStyle = mauMo(CHINH, 0.13); c.lineWidth = 2;
  for (let i = -8; i <= 8; i++) {
    c.beginPath(); c.moveTo(st.W / 2 + i * 130 - 700, st.H * 0.78); c.lineTo(st.W / 2 + i * 130 + 700, st.H * 0.78 + 404); c.stroke();
    c.beginPath(); c.moveTo(st.W / 2 + i * 130 + 700, st.H * 0.78); c.lineTo(st.W / 2 + i * 130 - 700, st.H * 0.78 + 404); c.stroke();
  }
  c.restore();
  quangSang(st.W / 2, st.H * 0.44, st.W * 0.9, NHAN, alpha * 0.45);
  hatBay(lt, 36, CHINH, alpha * 0.55, 3.5);
  toiGoc(alpha);
  const safe = st.safe;
  const ySau = veTieuDe(canh.chu || "Trưng bày đẳng cự", lt, alpha,
    { mau: CHU, mauGach: NHAN, mauNhan: NHAN, can: "center" });
  const the = (canh.the || []).slice(0, 4).map(function (t) { return tachNhieu(t); });
  const yDay = safe.y + safe.h - ((canh.nguon || DATA.nguon) ? 52 : 0);
  const caoPanel = the.length || canh.so ? 250 : 60;
  const yPanel = yDay - caoPanel;
  const beat = canh.hinh || "xoay";
  const tach = beat === "cat-lop" ? ease(clamp(lt / 1.8, 0, 1)) : beat === "ket" ? 0.35 : 0;
  const phong = (beat === "can-canh" ? 1.16 : beat === "ket" ? 0.92 : 1) * (BO_CUC === 3 ? 1.08 : 1);
  const cx = safe.x + safe.w / 2 + (BO_CUC === 2 ? 40 : 0);
  const cy = ySau + (yPanel - ySau) * 0.52;
  const s = Math.min(safe.w, (yPanel - ySau) * 1.25) / 980 * phong;
  const p = vao(lt, 0.05, 0.6);
  apDungVao(p, cx, cy, 0, 80);
  if (BIEN_THE === "laptop") veLaptop(cx, cy, s, lt, alpha, tach);
  else if (BIEN_THE === "dien-thoai") veDienThoai(cx, cy, s, lt, alpha);
  else if (BIEN_THE === "tau-vu-tru") veTau(cx, cy, s, lt, alpha, tach);
  else if (BIEN_THE === "phong-vu-an") vePhongVuAn(cx, cy - 60 * s, s, lt, alpha, canh.thoiLuong || 5);
  else if (BIEN_THE === "sa-ban-tai-chinh") veSaBan(cx, cy, s, lt, alpha);
  else if (BIEN_THE === "di-san") veDenCo(cx, cy, s, lt, alpha, true);
  else if (BIEN_THE === "den-co") veDenCo(cx, cy, s, lt, alpha, false);
  else if (BIEN_THE === "chien-dich") veChienDich(cx, cy, s, lt, alpha);
  else veKhoiMacDinh(cx, cy, s, lt, alpha, tach);
  c.restore();
  // Panel thông tin dưới: SỐ lớn trái, THẺ hai cột phải.
  if (caoPanel > 60) {
    hop(safe.x, yPanel, safe.w, caoPanel, 28, phaMau(NEN, CHINH, 0.13), alpha);
    vienHop(safe.x, yPanel, safe.w, caoPanel, 28, mauMo(CHINH, 0.5), 3, alpha);
    let xThe = safe.x + 36;
    if (canh.so) {
      const chuSo = dinhDangSo(canh.so.giaTri * ease(clamp(lt / 1.4, 0, 1))) +
        (canh.so.donVi ? " " + canh.so.donVi : "");
      st.drawText(chuSo, safe.x + 36, yPanel + 96, {
        size: chonCo(chuSo, 76, 36, 800, safe.w * 0.42, 1), weight: 800, family: FONT,
        color: NHAN, align: "left", baseline: "middle", alpha: alpha, maxWidth: safe.w * 0.42,
      });
      veChuDong(canh.so.nhan || "", safe.x + 36, yPanel + 150,
        { co: 30, dam: 600, mau: MO, rong: safe.w * 0.42, maxDong: 2, alpha: alpha, caoDong: 38 });
      xThe = safe.x + safe.w * 0.48;
    }
    const rongThe = safe.x + safe.w - xThe - 28;
    the.forEach(function (t, i) {
      const cot = i % 2, hang = Math.floor(i / 2);
      const tx = xThe + cot * (rongThe / 2 + 8), ty = yPanel + 34 + hang * 104;
      const pp = vao(lt, 0.25 + i * 0.14, 0.45);
      apDungVao(pp, tx + rongThe / 4, ty + 40, cot ? 1 : -1, 60);
      hinhTron(tx + 14, ty + 18, 9, NHAN, alpha);
      veChuDong(t[0] || "", tx + 36, ty, { co: 33, dam: 800, mau: CHU,
        rong: rongThe / 2 - 40, maxDong: 1, alpha: alpha, caoDong: 40 });
      if (t[1]) veChuDong(t[1], tx + 36, ty + 44, { co: 28, dam: 600, mau: MO,
        rong: rongThe / 2 - 40, maxDong: 2, alpha: alpha, caoDong: 35 });
      c.restore();
    });
  }
  veNguon(canh, alpha, MO, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "dang-cu-3d",
    tenMacDinh: "Khối đẳng cự 3D rút gọn",
    nen: "#0E1B2C",
    maVe: MA_VE,
  });
}
