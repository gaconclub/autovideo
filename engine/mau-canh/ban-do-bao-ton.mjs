// Mẫu cảnh "ban-do-bao-ton": bản đồ + số lượng loài sụp đổ rồi hồi phục
// (kỹ thuật học từ reel mẫu tham khảo: ghim vị trí duy nhất, đếm số qua các mốc,
// kết bằng câu hỏi kêu gọi tương tác; bản đồ cách điệu gốc, số do kịch bản cấp).
// CHỮ = tiêu đề/câu hỏi kết; CỘT = "Mốc = số lượng" theo thời gian; THẺ = nhãn nơi.
// HÌNH: dia-diem | suy-giam | hoi-phuc | keu-goi
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#0E2A33";
const CHINH = MAU_CHINH || "#EAF6F2";
const NHAN = MAU_NHAN || "#FFC531";
const DO = "#E4572E", XANH = "#3ECF8E";

function veDao(x, y, w, h, alpha) {
  // Đảo cách điệu gốc (không phải bản đồ địa lý thật).
  c.save(); c.globalAlpha = alpha;
  c.fillStyle = phaMau(NEN, "#2E7D5B", 0.75);
  c.beginPath();
  const diem = [[0.08,0.55],[0.2,0.28],[0.42,0.12],[0.66,0.2],[0.86,0.38],[0.92,0.62],[0.74,0.86],[0.46,0.95],[0.2,0.85]];
  diem.forEach(function (d, i) {
    const px = x + d[0] * w, py = y + d[1] * h;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  });
  c.closePath(); c.fill();
  c.strokeStyle = mauMo(CHINH, 0.5); c.lineWidth = 4; c.stroke();
  c.fillStyle = mauMo("#FFFFFF", 0.16);
  [[0.35,0.4,54],[0.58,0.55,72],[0.45,0.68,44]].forEach(function (d) {
    c.beginPath(); c.ellipse(x + d[0] * w, y + d[1] * h, d[2], d[2] * 0.55, 0, 0, Math.PI * 2); c.fill();
  });
  c.restore();
}
function veGhim(x, y, lt, alpha) {
  const nhip = (lt % 1.4) / 1.4;
  c.save(); c.globalAlpha = alpha * (1 - nhip) * 0.7;
  c.strokeStyle = NHAN; c.lineWidth = 5;
  c.beginPath(); c.arc(x, y, 24 + nhip * 74, 0, Math.PI * 2); c.stroke(); c.restore();
  const bob = Math.sin(lt * 3) * 7;
  c.save(); c.globalAlpha = alpha; c.fillStyle = DO;
  c.beginPath(); c.arc(x, y - 52 + bob, 34, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(x - 24, y - 34 + bob); c.lineTo(x + 24, y - 34 + bob);
  c.lineTo(x, y + 8 + bob); c.closePath(); c.fill(); c.restore();
  hinhTron(x, y - 52 + bob, 14, "#FFFFFF", alpha);
}
function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#14505C", 0.65), mauMo(CHINH, 0.045));
  const safe = st.safe;
  const beat = canh.hinh || "dia-diem";
  let y = veTieuDe(canh.chu || "", lt, alpha, { mau: CHINH, mauGach: NHAN, can: "center" });
  const moc = (canh.cot || []).slice(0, 5);
  const daoW = Math.min(safe.w, st.isPortrait ? 760 : 640);
  const daoH = daoW * 0.72;
  const daoX = safe.x + (safe.w - daoW) / 2, daoY = y + 30;
  // Sóng nước quanh đảo.
  for (let i = 0; i < 5; i++) {
    const wy = daoY + daoH + 26 + i * 30;
    c.save(); c.globalAlpha = alpha * 0.35; c.strokeStyle = "#7FD1C0"; c.lineWidth = 4;
    c.beginPath();
    for (let x = safe.x; x <= safe.x + safe.w; x += 24)
      c.lineTo(x, wy + Math.sin(x / 70 + lt * 2 + i) * 6);
    c.stroke(); c.restore();
  }
  veDao(daoX, daoY, daoW, daoH, alpha);
  veGhim(daoX + daoW * 0.52, daoY + daoH * 0.48, lt, alpha);
  const nhanNoi = (canh.the || [])[0];
  if (nhanNoi) {
    const rong = doRong(nhanNoi, 32, 800) + 52;
    hop(safe.x + safe.w / 2 - rong / 2, daoY + daoH * 0.48 + 44, rong, 58, 29,
      mauMo("#000000", 0.55), alpha);
    st.drawText(nhanNoi, safe.x + safe.w / 2, daoY + daoH * 0.48 + 74, {
      size: 32, weight: 800, family: FONT, color: CHINH, align: "center",
      baseline: "middle", alpha: alpha, maxWidth: rong - 36,
    });
  }
  let yDuoi = daoY + daoH + 190;
  if (moc.length) {
    // Số lượng nội suy qua các mốc theo tiến trình cảnh.
    const u = ease(clamp(lt / Math.max(1.2, (canh.thoiLuong || 5) * 0.8), 0, 1));
    const viTri = u * (moc.length - 1);
    const i0 = Math.min(moc.length - 2, Math.floor(viTri));
    const phan = moc.length > 1 ? viTri - i0 : 0;
    const giaTri = moc.length > 1
      ? moc[i0].giaTri + (moc[i0 + 1].giaTri - moc[i0].giaTri) * phan
      : moc[0].giaTri;
    const dangGiam = moc.length > 1 && moc[i0 + 1].giaTri < moc[i0].giaTri;
    const mauSo = beat === "keu-goi" || !dangGiam ? XANH : DO;
    st.drawText(dinhDangSo(Math.round(giaTri)), safe.x + safe.w / 2, yDuoi, {
      size: 110, weight: 800, family: FONT, color: mauSo, align: "center",
      baseline: "top", alpha: alpha,
    });
    st.drawText(canh.donVi || "cá thể còn lại", safe.x + safe.w / 2, yDuoi + 124, {
      size: 32, weight: 600, family: FONT, color: CHINH, align: "center",
      baseline: "top", alpha: alpha,
    });
    // Đường cong các mốc.
    const bx = safe.x + 40, bw = safe.w - 80, by = yDuoi + 230, bh = 170;
    const maxV = Math.max.apply(null, moc.map(function (m) { return m.giaTri; }).concat([1]));
    const diemVe = moc.map(function (m, i) {
      return [bx + bw * (moc.length > 1 ? i / (moc.length - 1) : 0.5),
        by + bh - bh * Math.sqrt(m.giaTri / maxV)];
    });
    c.save(); c.globalAlpha = alpha; c.strokeStyle = NHAN; c.lineWidth = 6;
    c.lineJoin = "round"; c.beginPath();
    diemVe.forEach(function (d, i) { if (i === 0) c.moveTo(d[0], d[1]); else c.lineTo(d[0], d[1]); });
    c.stroke(); c.restore();
    diemVe.forEach(function (d, i) {
      const sang = i <= Math.round(viTri);
      hinhTron(d[0], d[1], sang ? 13 : 9, sang ? NHAN : mauMo(CHINH, 0.4), alpha);
      st.drawText(moc[i].ten, d[0], by + bh + 22, {
        size: 28, weight: 800, family: FONT, color: sang ? CHINH : mauMo(CHINH, 0.55),
        align: "center", baseline: "top", alpha: alpha,
      });
      st.drawText(dinhDangSo(moc[i].giaTri), d[0], d[1] - 48, {
        size: 30, weight: 800, family: FONT, color: sang ? NHAN : mauMo(CHINH, 0.55),
        align: "center", baseline: "top", alpha: alpha,
      });
    });
  }
  if (beat === "keu-goi") {
    const p = vao(lt, 0.4, 0.5);
    const yy = safe.y + safe.h - 150;
    apDungVao(p, safe.x + safe.w / 2, yy + 55, -1, 90);
    hop(safe.x, yy, safe.w, 110, 26, NHAN, alpha);
    veChuDong((canh.the || [])[1] || "Bạn nghĩ sao? Bình luận nhé!",
      safe.x + safe.w / 2, yy + 24, {
        co: 38, dam: 800, mau: NEN, can: "center", rong: safe.w - 60,
        maxDong: 2, alpha: alpha, caoDong: 46,
      });
    c.restore();
  }
  veNguon(canh, alpha, CHINH, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "ban-do-bao-ton",
    tenMacDinh: "Bản đồ bảo tồn",
    nen: "#0E2A33",
    maVe: MA_VE,
  });
}
