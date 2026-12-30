// Mẫu cảnh "vlog-dia-diem": vlog du lịch địa điểm (kỹ thuật học từ reel mẫu
// tham khảo: hook kỷ lục, toàn cảnh trên cao, cận chi tiết, vào bên trong, kết
// ảnh kỷ niệm; công trình vẽ gốc bằng code, thay cho footage thật).
// CHỮ = tên địa điểm/hook; THẺ = thẻ sự thật; SỐ = con số quy mô.
// HÌNH: toan-canh | chi-tiet | ben-trong | ket
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#87B5C9";
const CHINH = MAU_CHINH || "#1D2A33";
const NHAN = MAU_NHAN || "#E4572E";
const DA = "#9A7B5F", DA_DAM = "#6E5439";

function veCongTrinh(x, yDay, w, h, alpha, chiTiet) {
  // Đền tháp bậc thang cách điệu gốc.
  const tang = 5;
  for (let i = 0; i < tang; i++) {
    const tw = w * (1 - i * 0.15), th = h / tang;
    const tx = x - tw / 2, ty = yDay - (i + 1) * th;
    hop(tx, ty, tw, th, 6, i % 2 ? DA : phaMau(DA, "#FFFFFF", 0.14), alpha);
    vienHop(tx, ty, tw, th, 6, mauMo(DA_DAM, 0.55), 3, alpha);
    if (chiTiet) {
      const so = Math.max(3, Math.round(tw / 92));
      for (let j = 0; j < so; j++) {
        const cx = tx + tw * (j + 0.5) / so;
        c.save(); c.globalAlpha = alpha * 0.8; c.strokeStyle = DA_DAM; c.lineWidth = 4;
        c.beginPath(); c.arc(cx, ty + th / 2, th * 0.26, 0, Math.PI * 2); c.stroke();
        c.beginPath(); c.arc(cx, ty + th / 2, th * 0.12, 0, Math.PI * 2); c.stroke();
        c.restore();
      }
    }
  }
  // Đỉnh tháp + cửa chính.
  c.save(); c.globalAlpha = alpha; c.fillStyle = DA_DAM;
  c.beginPath(); c.moveTo(x - w * 0.16, yDay - h);
  c.lineTo(x, yDay - h * 1.22); c.lineTo(x + w * 0.16, yDay - h); c.closePath(); c.fill();
  c.restore();
  hop(x - w * 0.07, yDay - h * 0.24, w * 0.14, h * 0.24, 40, "#2A1E14", alpha);
}
function veNguoiDan(x, y, s, lt, alpha) {
  // Người dẫn vlog cách điệu: mũ rộng vành, tay chỉ.
  const bob = Math.sin(lt * 2) * 4 * s;
  hinhTron(x, y - 128 * s + bob, 52 * s, "#FFFFFF", alpha * 0.95);
  hinhTron(x, y - 128 * s + bob, 40 * s, "#F2C49B", alpha);
  c.save(); c.globalAlpha = alpha; c.fillStyle = "#E8C87A";
  c.beginPath(); c.ellipse(x, y - 152 * s + bob, 58 * s, 16 * s, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(x, y - 162 * s + bob, 34 * s, 22 * s, 0, Math.PI, 0); c.fill();
  c.strokeStyle = "#2E86AB"; c.lineWidth = 34 * s; c.lineCap = "round";
  c.beginPath(); c.moveTo(x, y - 84 * s + bob); c.lineTo(x, y - 6 * s); c.stroke();
  c.strokeStyle = "#F2C49B"; c.lineWidth = 15 * s;
  c.beginPath(); c.moveTo(x + 8 * s, y - 72 * s + bob);
  c.lineTo(x + 74 * s, y - 128 * s + Math.sin(lt * 2.4) * 8 * s); c.stroke();
  c.restore();
  hinhTron(x - 14 * s, y - 130 * s + bob, 4.5 * s, "#1D2A33", alpha);
  hinhTron(x + 14 * s, y - 130 * s + bob, 4.5 * s, "#1D2A33", alpha);
  c.save(); c.globalAlpha = alpha; c.strokeStyle = "#1D2A33"; c.lineWidth = 4 * s;
  c.beginPath(); c.arc(x, y - 116 * s + bob, 13 * s, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
  c.restore();
}
function veCanh(canh, idx, lt, alpha) {
  const beat = canh.hinh || "toan-canh";
  const safe = st.safe;
  if (beat === "ben-trong") {
    nenMau("#191008", "#2E2015");
    // Cột trong đền + ánh sáng cửa + bệ thờ cách điệu.
    for (let i = 0; i < 4; i++) {
      const cx = st.W * (0.14 + i * 0.24);
      hop(cx - 34, st.H * 0.2, 68, st.H * 0.58, 10, phaMau(DA, "#000000", 0.35), alpha);
      hop(cx - 48, st.H * 0.18, 96, 30, 8, DA_DAM, alpha);
    }
    const glow = 0.5 + 0.18 * Math.sin(lt * 2.2);
    hinhTron(st.W / 2, st.H * 0.56, 190, mauMo("#FFC531", glow * 0.35), alpha);
    hop(st.W / 2 - 130, st.H * 0.66, 260, 44, 10, DA_DAM, alpha);
    c.save(); c.globalAlpha = alpha; c.fillStyle = "#3A2A1A";
    c.beginPath(); c.ellipse(st.W / 2, st.H * 0.6, 56, 92, 0, 0, Math.PI * 2); c.fill();
    c.restore();
  } else {
    nenMau(NEN, phaMau(NEN, "#E8F2F5", 0.75));
    hinhTron(st.W * 0.84, st.H * 0.12, 52, "#FFE9A8", alpha);
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 330 + lt * 26) % (st.W + 330)) - 160;
      const cy = st.H * (0.1 + i * 0.05);
      hinhTron(cx, cy, 44, mauMo("#FFFFFF", 0.85), alpha);
      hinhTron(cx + 48, cy + 8, 34, mauMo("#FFFFFF", 0.85), alpha);
      hinhTron(cx - 48, cy + 10, 32, mauMo("#FFFFFF", 0.85), alpha);
    }
    const matDat = st.H * (st.isPortrait ? 0.76 : 0.84);
    hop(0, matDat, st.W, st.H - matDat, 0, "#7A9B5A", alpha);
    const zoom = beat === "chi-tiet"
      ? 1.55 : beat === "toan-canh" ? 0.82 + 0.18 * ease(clamp(lt / 2.4, 0, 1)) : 1;
    veCongTrinh(st.W / 2, matDat + 26, safe.w * 0.92 * zoom,
      st.H * 0.42 * zoom, alpha, beat === "chi-tiet");
    // Khách tham quan nhỏ cho cảm giác quy mô.
    for (let i = 0; i < 5; i++) {
      const px = st.W * (0.18 + i * 0.16) + Math.sin(lt + i * 2) * 8;
      hinhTron(px, matDat + 58, 11, "#1D2A33", alpha);
      duongKe(px, matDat + 68, px, matDat + 102, "#1D2A33", 9, alpha);
    }
    if (beat === "toan-canh") {
      // Khung ngắm trên cao: 4 góc + chấm đỏ quay.
      const m = 46, L = 74;
      [[m, m, 1, 1], [st.W - m, m, -1, 1], [m, st.H - m, 1, -1], [st.W - m, st.H - m, -1, -1]]
        .forEach(function (g) {
          duongKe(g[0], g[1], g[0] + g[2] * L, g[1], "#FFFFFF", 7, alpha * 0.9);
          duongKe(g[0], g[1], g[0], g[1] + g[3] * L, "#FFFFFF", 7, alpha * 0.9);
        });
      hinhTron(st.W - 92, 84, 15, "#E4572E", alpha * (0.55 + 0.45 * Math.sin(lt * 5)));
    }
    if (beat === "ket") {
      // Khung ảnh kỷ niệm.
      const fw = safe.w * 0.8, fh = fw * 0.72;
      const fx = safe.x + (safe.w - fw) / 2, fy = st.H * 0.3;
      const p = vao(lt, 0.25, 0.5);
      apDungVao(p, st.W / 2, fy + fh / 2, -1, 80);
      hop(fx - 18, fy - 18, fw + 36, fh + 96, 16, "#FFFFFF", alpha);
      hop(fx, fy, fw, fh, 8, phaMau(NEN, "#FFFFFF", 0.4), alpha);
      veCongTrinh(st.W / 2, fy + fh - 12, fw * 0.8, fh * 0.72, alpha, false);
      veNguoiDan(fx + fw * 0.2, fy + fh - 8, 0.72, lt, alpha);
      st.drawText(canh.chu || "", st.W / 2, fy + fh + 22, {
        size: 34, weight: 800, family: FONT, color: CHINH, align: "center",
        baseline: "top", alpha: alpha, maxWidth: fw,
      });
      c.restore();
    }
  }
  veNguoiDan(safe.x + 96, safe.y + safe.h - 26, 1.05, lt, alpha);
  let y = veTieuDe(beat === "ket" ? "" : (canh.chu || ""), lt, alpha,
    { mau: beat === "ben-trong" ? "#F2EAD8" : CHINH, mauGach: NHAN });
  const the = (canh.the || []).slice(0, 3);
  the.forEach(function (t, i) {
    const yy = y + 20 + i * 92;
    const tien = vao(lt, 0.35 + i * 0.3, 0.5);
    apDungVao(tien, safe.x + safe.w / 2, yy + 36, 1, 100);
    const rong = Math.min(safe.w, doRong(t, 34, 800) + 64);
    hop(safe.x, yy, rong, 72, 36, mauMo("#FFFFFF", 0.94), alpha);
    hinhTron(safe.x + 38, yy + 36, 13, NHAN, alpha);
    st.drawText(t, safe.x + 66, yy + 38, {
      size: 34, weight: 800, family: FONT, color: CHINH, align: "left",
      baseline: "middle", alpha: alpha, maxWidth: rong - 84,
    });
    c.restore();
  });
  if (canh.so) {
    const dem = canh.so.giaTri * ease(clamp(lt / 1.4, 0, 1));
    const chu = dinhDangSo(dem) + (canh.so.donVi ? " " + canh.so.donVi : "");
    const rong = doRong(chu, 56, 800) + 70;
    hop(safe.x + safe.w - rong, safe.y + safe.h - 128, rong, 96, 24, NHAN, alpha);
    st.drawText(chu, safe.x + safe.w - rong / 2, safe.y + safe.h - 112, {
      size: 56, weight: 800, family: FONT, color: "#FFFFFF", align: "center",
      baseline: "top", alpha: alpha,
    });
    if (canh.so.nhan) st.drawText(canh.so.nhan, safe.x + safe.w - rong / 2,
      safe.y + safe.h - 52, {
        size: 25, weight: 600, family: FONT, color: "#FFFFFF", align: "center",
        baseline: "top", alpha: alpha, maxWidth: rong - 24,
      });
  }
  veNguon(canh, alpha, beat === "ben-trong" ? "#F2EAD8" : CHINH);
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "vlog-dia-diem",
    tenMacDinh: "Vlog địa điểm",
    nen: "#87B5C9",
    maVe: MA_VE,
  });
}
