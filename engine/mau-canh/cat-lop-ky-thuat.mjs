// Mẫu cảnh "cat-lop-ky-thuat": sơ đồ cắt lớp/tách lớp/quỹ đạo vẽ code
// (bản rút gọn của các phong cách 3D kỹ thuật gốc — không mesh cơ khí/giải
// phẫu thật; giữ lớp, dòng chảy, vector lực, thang tỉ lệ và số liệu).
// Biến thể preset (bienThe): transformer | transistor | vi-mach | lop-no |
//   may-bay | dua-xe | va-cham | khop-vai | thu-thuat.
// CHỮ = tiêu đề; THẺ = "Tên | ghi chú" (nhãn lớp/bước, tối đa 5);
// CỘT = xác suất/giá trị (transformer); SỐ = thông số lớn (lực G, kích thước).
// HÌNH: tong-quan | tach-lop | dong-chay | ket.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#0B1526";
const CHINH = MAU_CHINH || "#58C4DD";
const NHAN = MAU_NHAN || "#FFE36A";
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
function muiTen(x1, y1, x2, y2, mau, day, alpha) {
  net([[x1, y1], [x2, y2]], mau, day, alpha);
  const goc = Math.atan2(y2 - y1, x2 - x1), d = 26;
  daGiac([[x2, y2],
    [x2 - Math.cos(goc - 0.42) * d, y2 - Math.sin(goc - 0.42) * d],
    [x2 - Math.cos(goc + 0.42) * d, y2 - Math.sin(goc + 0.42) * d]], mau, alpha);
}
function nhanLop(x, y, chu, mau, alpha, can) {
  st.drawText(chu, x, y, { size: 30, weight: 800, family: FONT, color: mau || CHU,
    align: can || "left", baseline: "middle", alpha: alpha, maxWidth: 340 });
}
// Lớp slab phối cảnh nhẹ (mặt trên lệch) dùng cho transformer/lop-no/vi-mach.
function slab(cx, cy, w, h, lech, mau, alpha) {
  daGiac([[cx - w / 2 + lech, cy - h], [cx + w / 2 + lech, cy - h], [cx + w / 2, cy], [cx - w / 2, cy]],
    phaMau(mau, "#FFFFFF", 0.28), alpha);
  hop(cx - w / 2, cy, w, h * 0.55, 8, mau, alpha);
}

function veTransformer(cx, cy, s, lt, alpha, canh, tach) {
  // Token hàng dưới -> ma trận vector -> cung attention vàng -> chồng lớp -> softmax.
  const token = ["Mèo", "ngồi", "trên", "thảm", "?"];
  token.forEach(function (t, i) {
    const x = cx - 320 * s + i * 160 * s, y = cy + 330 * s;
    const p = vao(lt, 0.1 + i * 0.12, 0.4);
    apDungVao(p, x, y, 0, 50);
    hop(x - 68 * s, y - 42 * s, 136 * s, 84 * s, 18 * s,
      i === 4 ? mauMo(NHAN, 0.95) : phaMau(NEN, CHINH, 0.35), alpha);
    st.drawText(t, x, y + 2, { size: 36 * s, weight: 800, family: FONT,
      color: i === 4 ? "#1A1606" : CHU, align: "center", baseline: "middle", alpha: alpha });
    c.restore();
    muiTen(x, y - 60 * s, x, y - 130 * s, mauMo(CHINH, 0.8), 5 * s, alpha);
  });
  // Ma trận embedding: lưới ô sáng dần theo cột.
  const mx = cx - 300 * s, my = cy + 40 * s;
  for (let r = 0; r < 6; r++) for (let k = 0; k < 10; k++) {
    const sang = 0.18 + 0.75 * Math.abs(Math.sin(r * 1.7 + k * 0.9 + lt * 1.2));
    hop(mx + k * 62 * s, my + r * 34 * s, 50 * s, 24 * s, 6 * s,
      mauMo(k % 3 === 0 ? NHAN : CHINH, sang), alpha);
  }
  nhanLop(mx, my - 34 * s, "VECTOR NHÚNG", MO, alpha);
  // Cung attention nối token xa nhau, độ dày theo trọng số.
  const cung = [[0, 3, 13], [1, 3, 8], [0, 4, 6], [2, 4, 10]];
  cung.forEach(function (a, i) {
    const x1 = cx - 320 * s + a[0] * 160 * s, x2 = cx - 320 * s + a[1] * 160 * s;
    const y = cy + 285 * s, cao = (90 + Math.abs(a[1] - a[0]) * 52) * s;
    const tien = ease(clamp(lt / 1.8 - i * 0.12, 0, 1));
    c.save(); c.globalAlpha *= alpha * 0.9; c.strokeStyle = NHAN;
    c.lineWidth = a[2] * s * 0.55; c.lineCap = "round";
    c.beginPath(); c.moveTo(x1, y);
    c.quadraticCurveTo((x1 + x2) / 2, y - cao * 2 * tien, x1 + (x2 - x1) * tien, y - Math.sin(tien * Math.PI) * cao * 0.4);
    c.stroke(); c.restore();
  });
  // Chồng 6 lớp transformer phía trên, tách ra khi tach-lop.
  for (let i = 0; i < 6; i++) {
    const y = cy - 90 * s - i * (52 + tach * 34) * s;
    slab(cx, y, (560 - i * 26) * s, 34 * s, 46 * s,
      i === 5 ? phaMau(NEN, NHAN, 0.55) : phaMau(NEN, CHINH, 0.3 + i * 0.07), alpha);
    if (i % 2 === 0) nhanLop(cx + 330 * s, y + 8 * s, "LỚP " + (i + 1), MO, alpha);
  }
  // Softmax: cột xác suất từ CỘT (hoặc mặc định), cột cao nhất tô nhấn.
  const cot = (canh.cot && canh.cot.length ? canh.cot : [
    { ten: "mềm", giaTri: 62 }, { ten: "ấm", giaTri: 21 }, { ten: "lạnh", giaTri: 11 }, { ten: "khác", giaTri: 6 },
  ]).slice(0, 5);
  const maxV = Math.max.apply(null, cot.map(function (x) { return x.giaTri; }).concat([1]));
  cot.forEach(function (x, i) {
    const bx = cx - 320 * s + i * 165 * s, bh = (x.giaTri / maxV) * 190 * s *
      ease(clamp(lt / 1.6 - i * 0.1, 0, 1));
    hop(bx - 52 * s, cy - 470 * s - bh, 104 * s, bh, 10 * s,
      x.giaTri === maxV ? NHAN : phaMau(NEN, CHINH, 0.45), alpha);
    st.drawText(x.ten, bx, cy - 440 * s, { size: 30 * s, weight: 800, family: FONT,
      color: CHU, align: "center", baseline: "top", alpha: alpha, maxWidth: 150 * s });
    st.drawText(dinhDangSo(x.giaTri) + "%", bx, cy - 492 * s - bh, { size: 30 * s, weight: 800,
      family: FONT, color: x.giaTri === maxV ? NHAN : MO, align: "center",
      baseline: "bottom", alpha: alpha });
  });
}
function veTransistor(cx, cy, s, lt, alpha, tach) {
  // Cắt lớp transistor: nguồn/máng hai bên, cổng trên, kênh dẫn mở theo điện áp.
  const moKenh = 0.5 + 0.5 * Math.sin(lt * 0.9); // cổng vặn mở-đóng tuần hoàn
  hop(cx - 380 * s, cy + 60 * s, 760 * s, 210 * s, 18 * s, phaMau(NEN, CHINH, 0.22), alpha);
  nhanLop(cx, cy + 320 * s, "ĐẾ SILICON", MO, alpha, "center");
  // Vùng nguồn (trái, xanh) và máng (phải, đỏ).
  hop(cx - 360 * s, cy - 40 * s, 230 * s, 110 * s, 14 * s, phaMau(NEN, "#2563EB", 0.75), alpha);
  hop(cx + 130 * s, cy - 40 * s, 230 * s, 110 * s, 14 * s, phaMau(NEN, "#EF4444", 0.75), alpha);
  nhanLop(cx - 245 * s, cy + 16 * s, "NGUỒN", "#FFFFFF", alpha, "center");
  nhanLop(cx + 245 * s, cy + 16 * s, "MÁNG", "#FFFFFF", alpha, "center");
  // Kênh dẫn giữa: sáng + dày theo moKenh.
  hop(cx - 130 * s, cy + (30 - moKenh * 46) * s, 260 * s, (26 + moKenh * 52) * s, 12 * s,
    mauMo(NHAN, 0.35 + moKenh * 0.6), alpha);
  // Lớp cách điện + cổng kim loại tách lên khi tach-lop.
  const yCong = cy - (150 + tach * 130) * s;
  hop(cx - 150 * s, yCong + 74 * s, 300 * s, 26 * s, 8 * s, mauMo("#FFFFFF", 0.75), alpha);
  hop(cx - 170 * s, yCong, 340 * s, 74 * s, 14 * s, phaMau(NEN, "#F59E0B", 0.85), alpha);
  nhanLop(cx, yCong + 38 * s, "CỔNG", "#1A1206", alpha, "center");
  // Đường sức điện từ cổng xuống kênh.
  for (let i = -2; i <= 2; i++)
    muiTen(cx + i * 62 * s, yCong + 108 * s, cx + i * 62 * s, cy - 6 * s,
      mauMo(NHAN, 0.35 + moKenh * 0.6), 5 * s, alpha);
  // Electron chạy ngược mũi tên dòng quy ước.
  for (let i = 0; i < 16; i++) {
    const u = (i / 16 + lt * 0.16 * (0.25 + moKenh)) % 1;
    const x = cx + 330 * s - u * 660 * s;
    const y = cy + 8 * s + Math.sin(i * 2.2 + lt * 3) * 20 * s;
    hinhTron(x, y, 13 * s, "#FFFFFF", alpha);
    st.drawText("−", x, y + 1, { size: 24 * s, weight: 800, family: FONT, color: "#123",
      align: "center", baseline: "middle", alpha: alpha });
  }
  muiTen(cx - 300 * s, cy - 250 * s, cx + 300 * s, cy - 250 * s, CHINH, 7 * s, alpha);
  nhanLop(cx, cy - 292 * s, "DÒNG ĐIỆN QUY ƯỚC", CHINH, alpha, "center");
  // Đồng hồ điện áp cổng.
  const gx = cx + 330 * s, gy = cy - 330 * s;
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = MO; c.lineWidth = 8 * s;
  c.beginPath(); c.arc(gx, gy, 74 * s, Math.PI * 0.85, Math.PI * 2.15); c.stroke();
  const gocKim = Math.PI * (0.85 + moKenh * 1.3);
  c.strokeStyle = NHAN; c.lineWidth = 9 * s; c.lineCap = "round";
  c.beginPath(); c.moveTo(gx, gy);
  c.lineTo(gx + Math.cos(gocKim) * 58 * s, gy + Math.sin(gocKim) * 58 * s); c.stroke(); c.restore();
  nhanLop(gx, gy + 104 * s, "V CỔNG", MO, alpha, "center");
}
function veLopNo(cx, cy, s, lt, alpha, canh, tach, kieu) {
  // Chồng lớp tách dọc trục: nhãn leader hai bên, xung/coolant chạy dọc ống.
  const the = (canh.the || []).slice(0, 5).map(function (t) { return tachNhieu(t); });
  const macDinh = kieu === "vi-mach"
    ? [["Bo mạch", "cấp nguồn"], ["Socket", "chân tiếp xúc"], ["Die silicon", "hàng tỉ transistor"],
       ["Kênh dẫn", "cổng đóng mở"], ["Máy cầm tay", "lắp hoàn chỉnh"]]
    : [["Nắp tản nhiệt", "hơi buồng"], ["Die tính toán", "nút AI"], ["Bộ nhớ HBM", "xếp chồng"],
       ["Đế đóng gói", "đường tín hiệu"], ["Tấm làm mát lỏng", "coolant vào/ra"]];
  const lop = the.length >= 3 ? the : macDinh;
  const n = lop.length;
  lop.forEach(function (t, i) {
    const u = n > 1 ? i / (n - 1) : 0.5;
    const y = cy + 330 * s - u * (430 + tach * 260) * s;
    const w = (620 - Math.abs(u - 0.5) * 180) * s;
    const p = vao(lt, 0.1 + i * 0.14, 0.45);
    apDungVao(p, cx, y, 0, 60);
    slab(cx, y, w, 52 * s, 64 * s,
      i === n - 1 ? phaMau(NEN, NHAN, 0.55) : phaMau(NEN, CHINH, 0.26 + u * 0.3), alpha);
    // Họa tiết mạch trên mặt lớp: đường đồng + chấm via.
    for (let k = 0; k < 4; k++) {
      const x1 = cx - w / 2 + 50 * s + k * (w - 100 * s) / 3;
      net([[x1, y - 12 * s], [x1 + 44 * s, y - 30 * s]], mauMo(NHAN, 0.75), 4 * s, alpha);
      hinhTron(x1, y - 12 * s, 6 * s, NHAN, alpha);
    }
    c.restore();
    const trai = i % 2 === 0;
    const lx = trai ? cx - w / 2 - 26 * s : cx + w / 2 + 90 * s;
    net([[trai ? cx - w / 2 : cx + w / 2 + 64 * s, y - 16 * s], [lx, y - 16 * s]],
      mauMo(CHINH, 0.7), 4, alpha);
    nhanLop(lx + (trai ? -8 : 8), y - 34 * s, (t[0] || "").toUpperCase(), CHU, alpha, trai ? "right" : "left");
    if (t[1]) st.drawText(t[1], lx + (trai ? -8 : 8), y + 8 * s, { size: 27, weight: 600,
      family: FONT, color: MO, align: trai ? "right" : "left", baseline: "middle",
      alpha: alpha, maxWidth: 300 });
  });
  // Ống coolant / đường đồng dọc hai bên + xung chạy.
  [-1, 1].forEach(function (ben) {
    const x = cx + ben * 395 * s;
    net([[x, cy + 380 * s], [x, cy - 380 * s]], mauMo(ben < 0 ? "#38BDF8" : "#F97316", 0.8), 13 * s, alpha);
    for (let i = 0; i < 7; i++) {
      const u = (i / 7 + lt * 0.22) % 1;
      hinhTron(x, cy + 380 * s - u * 760 * s, 11 * s, "#FFFFFF", alpha);
    }
  });
  if (kieu === "vi-mach") {
    // Thang tỉ lệ thu nhỏ dần ở đáy.
    ["m", "cm", "mm", "µm", "nm"].forEach(function (d, i) {
      const x = cx - 320 * s + i * 160 * s;
      hop(x - (58 - i * 9) * s, cy + 452 * s, (116 - i * 18) * s, 16 * s, 8 * s,
        i === 4 ? NHAN : phaMau(NEN, CHINH, 0.5), alpha);
      nhanLop(x, cy + 502 * s, d, MO, alpha, "center");
    });
  }
}
function veMayBay(cx, cy, s, lt, alpha, tach) {
  // Profile máy bay cắt lớp: thân, cánh, đuôi, động cơ; khoang mở sáng hổ phách.
  const than = phaMau(NEN, "#FFFFFF", 0.6), thanDam = phaMau(NEN, CHINH, 0.4);
  const moKhoang = ease(clamp(tach + lt / 6, 0, 1));
  // Vòng tầm bay cũ (đứt) / mới (liền) phía sau.
  c.save(); c.globalAlpha *= alpha * 0.8; c.strokeStyle = mauMo(MO, 0.8);
  c.lineWidth = 4 * s; c.setLineDash([16, 13]);
  c.beginPath(); c.arc(cx - 60 * s, cy, 300 * s, 0, Math.PI * 2); c.stroke();
  c.setLineDash([]); c.strokeStyle = mauMo(NHAN, 0.9);
  c.beginPath(); c.arc(cx - 60 * s, cy, 392 * s, Math.PI * 0.7, Math.PI * 2.05); c.stroke(); c.restore();
  // Thân máy bay (mũi phải).
  c.save(); c.globalAlpha *= alpha; c.fillStyle = than;
  c.beginPath();
  c.moveTo(cx - 400 * s, cy + 30 * s);
  c.quadraticCurveTo(cx - 420 * s, cy - 70 * s, cx - 300 * s, cy - 92 * s);
  c.lineTo(cx + 210 * s, cy - 92 * s);
  c.quadraticCurveTo(cx + 400 * s, cy - 80 * s, cx + 430 * s, cy - 6 * s);
  c.quadraticCurveTo(cx + 400 * s, cy + 58 * s, cx + 210 * s, cy + 66 * s);
  c.lineTo(cx - 300 * s, cy + 58 * s);
  c.quadraticCurveTo(cx - 390 * s, cy + 55 * s, cx - 400 * s, cy + 30 * s);
  c.fill(); c.restore();
  // Khoang hành khách cắt mở: hàng ghế + ánh sáng thoát qua khe.
  hop(cx - 250 * s, cy - 66 * s, 430 * s * moKhoang, 96 * s, 16 * s,
    mauMo(NHAN, 0.32 + moKhoang * 0.4), alpha);
  for (let i = 0; i < 8; i++) {
    const x = cx - 215 * s + i * 52 * s;
    if (x > cx - 250 * s + 430 * s * moKhoang - 30 * s) break;
    hop(x, cy - 34 * s, 30 * s, 52 * s, 9 * s, phaMau(NEN, CHINH, 0.65), alpha);
    hinhTron(x + 15 * s, cy - 50 * s, 11 * s, phaMau(NEN, "#FFFFFF", 0.8), alpha);
  }
  for (let i = 0; i < 9; i++)
    hinhTron(cx - 280 * s + i * 62 * s, cy - 74 * s, 10 * s, mauMo(NEN, 0.75), alpha);
  // Cánh chính + động cơ + đuôi.
  daGiac([[cx - 30 * s, cy + 40 * s], [cx - 190 * s, cy + 250 * s], [cx - 70 * s, cy + 258 * s],
    [cx + 110 * s, cy + 52 * s]], thanDam, alpha);
  hop(cx - 95 * s, cy + 128 * s, 150 * s, 74 * s, 34 * s, than, alpha);
  hinhTron(cx + 48 * s, cy + 165 * s, 30 * s, phaMau(NEN, "#000000", 0.55), alpha);
  daGiac([[cx - 370 * s, cy - 60 * s], [cx - 450 * s, cy - 240 * s], [cx - 350 * s, cy - 248 * s],
    [cx - 270 * s, cy - 80 * s]], thanDam, alpha);
  daGiac([[cx - 380 * s, cy + 30 * s], [cx - 480 * s, cy + 130 * s], [cx - 400 * s, cy + 140 * s],
    [cx - 300 * s, cy + 50 * s]], thanDam, alpha);
  // Đường khí trượt qua cánh.
  for (let i = 0; i < 3; i++) {
    const diem = [];
    for (let k = 0; k <= 16; k++) {
      const u = k / 16;
      diem.push([cx - 460 * s + u * 920 * s,
        cy - 170 * s + i * 56 * s + Math.sin(u * Math.PI) * -46 * s + Math.sin(lt * 2 + u * 7 + i) * 7 * s]);
    }
    net(diem, mauMo(CHINH, 0.75), 5 * s, alpha);
  }
}
function veDuaXe(cx, cy, s, lt, alpha, canh, kieu) {
  // Đường đua/đường hầm nhìn từ trên: quỹ đạo hai xe, đóng băng va chạm, vector lực.
  const ham = kieu === "va-cham";
  // Mặt đường cong.
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = phaMau(NEN, "#FFFFFF", 0.24);
  c.lineWidth = 210 * s; c.lineCap = "round";
  c.beginPath(); c.moveTo(cx - 430 * s, cy + 330 * s);
  c.quadraticCurveTo(cx - 330 * s, cy - 260 * s, cx + 60 * s, cy - 300 * s);
  c.quadraticCurveTo(cx + 420 * s, cy - 330 * s, cx + 430 * s, cy + 60 * s); c.stroke();
  c.strokeStyle = mauMo("#FFFFFF", 0.75); c.lineWidth = 7 * s; c.setLineDash([34, 30]);
  c.beginPath(); c.moveTo(cx - 430 * s, cy + 330 * s);
  c.quadraticCurveTo(cx - 330 * s, cy - 260 * s, cx + 60 * s, cy - 300 * s);
  c.quadraticCurveTo(cx + 420 * s, cy - 330 * s, cx + 430 * s, cy + 60 * s); c.stroke();
  c.setLineDash([]); c.restore();
  if (ham) {
    // Vách hầm hai bên + đèn trần.
    net([[cx - 430 * s, cy + 210 * s], [cx - 430 * s, cy - 60 * s]], mauMo(CHINH, 0.7), 10 * s, alpha);
    for (let i = 0; i < 6; i++)
      hinhTron(cx - 330 * s + i * 135 * s, cy - 392 * s, 12 * s, NHAN, alpha * (0.6 + 0.4 * Math.sin(lt * 3 + i)));
  }
  const diemQuyDao = function (u, lech) {
    // Xấp xỉ đường cong bằng hai đoạn quadratic nối nhau (điểm mẫu thủ công).
    const goc = Math.PI * (0.92 - u * 1.25);
    return [cx + Math.cos(goc) * (400 + lech) * s - 10 * s,
            cy - 30 * s + Math.sin(goc) * -330 * s + u * 190 * s];
  };
  const tien = ease(clamp(lt / Math.max(1, (canh.thoiLuong || 5) * 0.8), 0, 1));
  // Vệt quỹ đạo đã chạy.
  [46, -46].forEach(function (lech, xe) {
    const diem = [];
    for (let i = 0; i <= 28; i++) diem.push(diemQuyDao(i / 28 * Math.min(1, tien + (xe ? -0.07 : 0)), lech));
    net(diem, xe ? CHINH : NHAN, 8 * s, alpha * 0.9);
  });
  const veXe = function (u, lech, mau, xoay) {
    const d = diemQuyDao(clamp(u, 0, 1), lech);
    const d2 = diemQuyDao(clamp(u + 0.02, 0, 1), lech);
    const goc = Math.atan2(d2[1] - d[1], d2[0] - d[0]) + (xoay || 0);
    c.save(); c.translate(d[0], d[1]); c.rotate(goc);
    hop(-62 * s, -30 * s, 124 * s, 60 * s, 20 * s, mau, alpha);
    hop(-26 * s, -22 * s, 52 * s, 44 * s, 14 * s, phaMau(NEN, "#000000", 0.5), alpha);
    [[-42, -34], [42, -34], [-42, 34], [42, 34]].forEach(function (b) {
      hop((b[0] - 15) * s, (b[1] - 9) * s, 30 * s, 18 * s, 7 * s, "#111418", alpha);
    });
    c.restore();
    return d;
  };
  const cham = tien > 0.72;
  const d1 = veXe(tien, 46, NHAN, cham ? (tien - 0.72) * 2.4 : 0);
  const d2 = veXe(tien - 0.07, -46, CHINH, cham ? -(tien - 0.72) * 1.7 : 0);
  if (cham) {
    // Đóng băng: tia va chạm + vector lực + mảnh vỡ ballistic xác định.
    const mx = (d1[0] + d2[0]) / 2, my = (d1[1] + d2[1]) / 2;
    for (let i = 0; i < 10; i++) {
      const goc = i / 10 * Math.PI * 2 + 0.3;
      net([[mx + Math.cos(goc) * 36 * s, my + Math.sin(goc) * 36 * s],
        [mx + Math.cos(goc) * (78 + (i % 3) * 26) * s, my + Math.sin(goc) * (78 + (i % 3) * 26) * s]],
        "#FFD166", 7 * s, alpha);
    }
    muiTen(mx, my, mx + 230 * s, my - 150 * s, "#EF4444", 11 * s, alpha);
    nhanLop(mx + 240 * s, my - 165 * s, "LỰC ĐÒN", "#EF4444", alpha);
    muiTen(mx, my, mx + 260 * s, my + 90 * s, CHINH, 9 * s, alpha);
    nhanLop(mx + 270 * s, my + 104 * s, "HƯỚNG CHẠY", CHINH, alpha);
    for (let i = 0; i < 18; i++) {
      const u = (tien - 0.72) * 3;
      const goc = i * 2.4, v = (60 + (i * 47) % 150) * s;
      hinhTron(mx + Math.cos(goc) * v * u, my + Math.sin(goc) * v * u + u * u * 130 * s,
        7 * s, mauMo("#FFFFFF", 0.85), alpha * (1 - u * 0.5));
    }
  }
  // Telemetry góc: thanh tốc độ + số G.
  hop(cx - 400 * s, cy + 420 * s, 800 * s, 26 * s, 13 * s, mauMo(CHU, 0.2), alpha);
  hop(cx - 400 * s, cy + 420 * s, 800 * s * (cham ? 0.24 : 0.9 - tien * 0.3), 26 * s, 13 * s,
    cham ? "#EF4444" : NHAN, alpha);
  nhanLop(cx - 400 * s, cy + 486 * s, cham ? "ĐÓNG BĂNG ĐO LỰC" : "TỐC ĐỘ VÀO CUA", MO, alpha);
}
function veKhopVai(cx, cy, s, lt, alpha, canh) {
  // Khớp vai sơ đồ: đầu xương cánh tay, ổ khớp, 4 cơ chóp xoay tô lần lượt,
  // lật mặt trước/sau giả lập orbit bằng scaleX cos.
  const lat = Math.cos(lt * 0.5);
  const f = 0.45 + 0.55 * Math.abs(lat);
  c.save(); c.translate(cx, cy); c.scale(f, 1); c.translate(-cx, -cy);
  // Xương bả vai + mỏm cùng vai.
  daGiac([[cx - 330 * s, cy - 300 * s], [cx - 60 * s, cy - 360 * s], [cx + 30 * s, cy - 120 * s],
    [cx - 180 * s, cy + 60 * s], [cx - 350 * s, cy - 40 * s]], phaMau(NEN, "#FFFFFF", 0.5), alpha);
  daGiac([[cx - 60 * s, cy - 360 * s], [cx + 240 * s, cy - 330 * s], [cx + 260 * s, cy - 255 * s],
    [cx + 20 * s, cy - 260 * s]], phaMau(NEN, "#FFFFFF", 0.62), alpha);
  // Đầu xương cánh tay + thân xương xuống dưới (tay làm mốc).
  hinhTron(cx + 60 * s, cy - 90 * s, 128 * s, phaMau(NEN, "#FFFFFF", 0.78), alpha);
  hop(cx + 6 * s, cy - 10 * s, 108 * s, 470 * s, 46 * s, phaMau(NEN, "#FFFFFF", 0.66), alpha);
  // Bốn cơ chóp xoay: dải cong ôm đầu xương, cơ đang học tô nhấn theo nhịp.
  const co = [
    ["Trên gai", -0.5, "#E4572E"], ["Dưới gai", 0.25, "#2DC9B3"],
    ["Tròn bé", 0.95, "#D9A947"], ["Dưới vai", 1.7, "#7C6BD9"],
  ];
  const dangHoc = Math.floor(lt / 1.6) % 4;
  co.forEach(function (m, i) {
    c.save(); c.globalAlpha *= alpha * (i === dangHoc ? 1 : 0.55);
    c.strokeStyle = i === dangHoc ? NHAN : m[2];
    c.lineWidth = (i === dangHoc ? 58 : 42) * s; c.lineCap = "round";
    c.beginPath();
    c.arc(cx + 60 * s, cy - 90 * s, 168 * s, Math.PI * (0.72 + m[1] * 0.32), Math.PI * (1.08 + m[1] * 0.32));
    c.stroke(); c.restore();
    const goc = Math.PI * (0.9 + m[1] * 0.32);
    const lx = cx + 60 * s + Math.cos(goc) * 250 * s, ly = cy - 90 * s + Math.sin(goc) * 250 * s;
    net([[cx + 60 * s + Math.cos(goc) * 185 * s, cy - 90 * s + Math.sin(goc) * 185 * s], [lx, ly]],
      mauMo(CHU, 0.7), 4, alpha);
    nhanLop(lx + (Math.cos(goc) < 0 ? -12 : 12), ly, m[0].toUpperCase(),
      i === dangHoc ? NHAN : CHU, alpha, Math.cos(goc) < 0 ? "right" : "left");
    // Điểm bám: chấm trắng trên đầu xương.
    hinhTron(cx + 60 * s + Math.cos(goc) * 128 * s, cy - 90 * s + Math.sin(goc) * 128 * s,
      13 * s, "#FFFFFF", alpha);
  });
  c.restore();
  nhanLop(cx, cy + 540 * s, lat >= 0 ? "MẶT SAU" : "MẶT TRƯỚC", MO, alpha, "center");
}
function veThuThuat(cx, cy, s, lt, alpha, canh) {
  // Timeline bước trừu tượng (không mô phỏng cơ thể): rail tiến trình + thẻ bước.
  const the = (canh.the || []).slice(0, 4).map(function (t) { return tachNhieu(t); });
  const buoc = the.length >= 3 ? the : [
    ["Chuẩn bị", "vô khuẩn, gây tê"], ["Tiếp cận", "đường mổ nhỏ"],
    ["Thực hiện", "nâng đỡ an toàn"], ["Đóng vết", "khâu và theo dõi"],
  ];
  const n = buoc.length;
  const tien = ease(clamp(lt / Math.max(1, (canh.thoiLuong || 5) * 0.85), 0, 1));
  // Rail dọc giữa, điểm sáng chạy.
  net([[cx, cy - 420 * s], [cx, cy + 420 * s]], mauMo(CHU, 0.3), 10 * s, alpha);
  net([[cx, cy - 420 * s], [cx, cy - 420 * s + tien * 840 * s]], NHAN, 10 * s, alpha);
  buoc.forEach(function (t, i) {
    const u = n > 1 ? i / (n - 1) : 0.5;
    const y = cy - 420 * s + u * 840 * s;
    const xong = tien >= u - 0.02;
    const trai = i % 2 === 0;
    const xThe = trai ? cx - 430 * s : cx + 70 * s;
    const p = vao(lt, 0.15 + i * 0.2, 0.45);
    apDungVao(p, xThe + 180 * s, y, trai ? -1 : 1, 70);
    hop(xThe, y - 92 * s, 360 * s, 184 * s, 26 * s,
      xong ? phaMau(NEN, NHAN, 0.3) : phaMau(NEN, CHINH, 0.2), alpha);
    vienHop(xThe, y - 92 * s, 360 * s, 184 * s, 26 * s, xong ? NHAN : mauMo(CHINH, 0.6), 4, alpha);
    hinhTron(xThe + 62 * s, y - 34 * s, 34 * s, xong ? NHAN : phaMau(NEN, CHINH, 0.5), alpha);
    st.drawText(xong ? "✓" : String(i + 1), xThe + 62 * s, y - 33 * s,
      { size: 40 * s, weight: 800, family: FONT, color: "#10202B", align: "center",
        baseline: "middle", alpha: alpha });
    veChuDong(t[0] || "", xThe + 118 * s, y - 62 * s,
      { co: 36 * s, dam: 800, mau: CHU, rong: 228 * s, maxDong: 2, alpha: alpha, caoDong: 44 * s });
    if (t[1]) veChuDong(t[1], xThe + 36 * s, y + 26 * s,
      { co: 29 * s, dam: 600, mau: MO, rong: 300 * s, maxDong: 2, alpha: alpha, caoDong: 37 * s });
    c.restore();
    hinhTron(cx, y, 24 * s, xong ? NHAN : phaMau(NEN, CHINH, 0.55), alpha);
    hinhTron(cx, y, 11 * s, NEN, alpha);
  });
  const dy = cy - 420 * s + tien * 840 * s;
  hinhTron(cx, dy, 17 * s, "#FFFFFF", alpha);
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#000000", 0.35), mauMo(CHINH, 0.05));
  // Nền bản vẽ kỹ thuật: lưới blueprint + quầng sáng + hạt + tối góc.
  c.save(); c.strokeStyle = mauMo(CHINH, 0.10); c.lineWidth = 1.5;
  for (let gx = 0; gx <= st.W; gx += 90) { c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, st.H); c.stroke(); }
  for (let gy = 0; gy <= st.H; gy += 90) { c.beginPath(); c.moveTo(0, gy); c.lineTo(st.W, gy); c.stroke(); }
  c.restore();
  quangSang(st.W / 2, st.H * 0.46, st.W * 0.85, CHINH, alpha * 0.5);
  hatBay(lt, 42, CHINH, alpha * 0.5, 3.5);
  toiGoc(alpha);
  const safe = st.safe;
  const ySau = veTieuDe(canh.chu || "Cắt lớp kỹ thuật", lt, alpha,
    { mau: CHU, mauGach: NHAN, mauNhan: NHAN, can: "center" });
  const beat = canh.hinh || "tong-quan";
  const tach = beat === "tach-lop" ? ease(clamp(lt / 1.9, 0, 1))
    : beat === "dong-chay" ? 0.45 : beat === "ket" ? 0.2 : 0;
  const yDay = safe.y + safe.h - ((canh.nguon || DATA.nguon) ? 52 : 0);
  const cx = safe.x + safe.w / 2;
  const cy = ySau + (yDay - ySau) * 0.52;
  const s = Math.min(safe.w, (yDay - ySau) * 1.02) / 1010 * (BO_CUC === 3 ? 1.05 : 1);
  const p = vao(lt, 0.05, 0.6);
  apDungVao(p, cx, cy, 0, 70);
  if (BIEN_THE === "transformer") veTransformer(cx, cy + 40 * s, s, lt, alpha, canh, tach);
  else if (BIEN_THE === "transistor") veTransistor(cx, cy, s, lt, alpha, tach);
  else if (BIEN_THE === "vi-mach") veLopNo(cx, cy - 30 * s, s, lt, alpha, canh, tach, "vi-mach");
  else if (BIEN_THE === "lop-no") veLopNo(cx, cy, s, lt, alpha, canh, tach, "lop-no");
  else if (BIEN_THE === "may-bay") veMayBay(cx, cy, s, lt, alpha, tach);
  else if (BIEN_THE === "dua-xe") veDuaXe(cx, cy - 30 * s, s, lt, alpha, canh, "dua-xe");
  else if (BIEN_THE === "va-cham") veDuaXe(cx, cy - 30 * s, s, lt, alpha, canh, "va-cham");
  else if (BIEN_THE === "khop-vai") veKhopVai(cx, cy - 40 * s, s, lt, alpha, canh);
  else if (BIEN_THE === "thu-thuat") veThuThuat(cx, cy, s, lt, alpha, canh);
  else veLopNo(cx, cy, s, lt, alpha, canh, tach, "lop-no");
  c.restore();
  if (canh.so) {
    const chuSo = dinhDangSo(canh.so.giaTri * ease(clamp(lt / 1.4, 0, 1))) +
      (canh.so.donVi ? " " + canh.so.donVi : "");
    hop(safe.x, yDay - 118, safe.w, 118, 24, mauMo(NEN, 0.78), alpha);
    vienHop(safe.x, yDay - 118, safe.w, 118, 24, mauMo(NHAN, 0.6), 3, alpha);
    st.drawText(chuSo, safe.x + 36, yDay - 59, {
      size: chonCo(chuSo, 66, 32, 800, safe.w * 0.45, 1), weight: 800, family: FONT,
      color: NHAN, align: "left", baseline: "middle", alpha: alpha, maxWidth: safe.w * 0.45,
    });
    if (canh.so.nhan) veChuDong(canh.so.nhan, safe.x + safe.w * 0.52, yDay - 92,
      { co: 31, dam: 700, mau: CHU, rong: safe.w * 0.44, maxDong: 2, alpha: alpha, caoDong: 40 });
  }
  veNguon(canh, alpha, MO, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "cat-lop-ky-thuat",
    tenMacDinh: "Cắt lớp kỹ thuật rút gọn",
    nen: "#0B1526",
    maVe: MA_VE,
  });
}
