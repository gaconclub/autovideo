// Mẫu cảnh riêng "Ông Tư ghi sổ mùa vụ" (Bom 2026-12-31): bộ vẽ riêng của
// dòng Ông Tư đưa vào engine để dựng qua web — ông Tư mũ cao thấy mắt, bà Tư
// khăn caro, thằng Út cầm điện thoại, vườn rau hai luống, mặt cắt đất có rễ,
// vòng tròn zoom khoa học, sổ ghi chép, chữ lớn từng nhịp + phụ đề cụm từ.
// Dựa trên bộ vẽ mẫu ~/workspace/ong-tu-ghi-so-mau/ (canh-so.js + index.html),
// viết lại theo hợp đồng MA_VE của chung.mjs để trộn được với phong cách khác
// trong cùng một video (PHONG CÁCH CẢNH: ong-tu hoặc ong-tu-ghi-so).
// HÌNH: vuon | so | dien-thoai | cho | can | mua | nang | zoom-la | lich |
//       tien-cong | sua-so | hoi-mo. THẺ: nhãn ngắn hiện trên sổ/bảng (tối đa 3,
//       dạng "Trái | Phải" cho hai cột sổ). SỐ: số lớn kèm nhãn (giá, ngày...).
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const GY = 820;
function rndOT(s) { const v = Math.sin(s * 127.1) * 43758.5453; return v - Math.floor(v); }
function rrOT(a, b, w, h, r) {
  c.beginPath(); c.moveTo(a + r, b); c.arcTo(a + w, b, a + w, b + h, r);
  c.arcTo(a + w, b + h, a, b + h, r); c.arcTo(a, b + h, a, b, r);
  c.arcTo(a, b, a + w, b, r); c.closePath();
}
function ellOT(a, b, rx, ry, rot) { c.beginPath(); c.ellipse(a, b, rx, ry, rot || 0, 0, 7); }
function circOT(a, b, r) { c.beginPath(); c.arc(a, b, r, 0, 7); }
function lineOT(a, b, d, e) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); }
function curveOT(a, b, d, e, f, g) { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(d, e, f, g); c.stroke(); }
function shadeOT(hex, f) {
  const p = [1, 3, 5].map(function (i) { return parseInt(hex.substr(i, 2), 16); });
  return "rgb(" + p.map(function (v) { return Math.round(clamp(v * f, 0, 255)); }).join(",") + ")";
}
function txtOT(s, px, py, size, col, align, weight) {
  c.font = (weight || 800) + " " + size + "px " + FONT;
  c.textAlign = align || "center"; c.textBaseline = "middle";
  c.fillStyle = col; c.fillText(s, px, py);
}
function shadowOT(a, b, rx, ry, alpha) {
  c.save(); c.fillStyle = "rgba(15,25,12," + alpha + ")";
  ellOT(a, b, rx, ry); c.fill(); c.restore();
}
function leafOT(len, wid, col, vein) {
  c.beginPath(); c.moveTo(0, 0);
  c.bezierCurveTo(wid, -len * 0.35, wid * 0.55, -len * 0.85, 0, -len);
  c.bezierCurveTo(-wid * 0.55, -len * 0.85, -wid, -len * 0.35, 0, 0);
  c.fillStyle = col; c.fill();
  c.strokeStyle = vein; c.lineWidth = 1.6;
  curveOT(0, -3, wid * 0.12, -len * 0.5, 0, -len + 4);
}
function pillOT(px, py, s, bg, fg) {
  c.font = "800 27px " + FONT;
  const w = c.measureText(s).width + 44;
  c.fillStyle = bg; rrOT(px - w / 2, py - 24, w, 48, 24); c.fill();
  c.strokeStyle = "rgba(74,53,32,.5)"; c.lineWidth = 2.5;
  rrOT(px - w / 2, py - 24, w, 48, 24); c.stroke();
  txtOT(s, px, py + 1, 27, fg);
}

// Nhân vật bộ vẽ riêng: ông Tư mũ cao thấy mắt, bà Tư khăn caro, Út điện thoại.
function personOT(px, gy, s, o, t) {
  const bob = Math.sin(t * 2.2 + px) * 2.5;
  const hipY = gy - 92 * s - bob, shY = hipY - 76 * s, headY = shY - 52 * s;
  shadowOT(px, gy + 5, 54 * s, 10 * s, 0.3);
  c.save(); c.lineCap = "round"; c.lineJoin = "round";
  for (const d of [-1, 1]) {
    const kx = px + d * 17 * s, ky = hipY + 46 * s;
    const fx = px + d * 21 * s, fy = gy;
    c.strokeStyle = shadeOT(o.pants, 0.72); c.lineWidth = 19 * s;
    lineOT(px + d * 11 * s, hipY, kx, ky); lineOT(kx, ky, fx, fy - 9 * s);
    c.strokeStyle = o.pants; c.lineWidth = 15.5 * s;
    lineOT(px + d * 11 * s, hipY - 2 * s, kx, ky - 2 * s);
    lineOT(kx, ky - 2 * s, fx, fy - 11 * s);
    c.fillStyle = o.skin; ellOT(fx + 4 * s, fy - 6 * s, 13 * s, 6 * s); c.fill();
    c.fillStyle = "#7a4b24"; ellOT(fx + 5 * s, fy - 2.5 * s, 15.5 * s, 4.6 * s); c.fill();
  }
  const tg = c.createLinearGradient(px - 32 * s, 0, px + 32 * s, 0);
  tg.addColorStop(0, shadeOT(o.shirt, 0.78)); tg.addColorStop(0.45, o.shirt);
  tg.addColorStop(1, shadeOT(o.shirt, 0.86));
  c.fillStyle = tg;
  c.beginPath(); c.moveTo(px - 34 * s, shY);
  c.quadraticCurveTo(px, shY - 16 * s, px + 34 * s, shY);
  c.quadraticCurveTo(px + 32 * s, hipY - 24 * s, px + 28 * s, hipY + 9 * s);
  c.quadraticCurveTo(px, hipY + 20 * s, px - 28 * s, hipY + 9 * s);
  c.quadraticCurveTo(px - 32 * s, hipY - 24 * s, px - 34 * s, shY);
  c.closePath(); c.fill();
  c.strokeStyle = "rgba(0,0,0,.3)"; c.lineWidth = 2.6; c.stroke();
  c.fillStyle = o.skin;
  c.beginPath(); c.moveTo(px - 11 * s, shY - 9 * s); c.lineTo(px + 11 * s, shY - 9 * s);
  c.lineTo(px, shY + 13 * s); c.closePath(); c.fill();
  c.strokeStyle = "rgba(255,255,255,.5)"; c.lineWidth = 2.6;
  lineOT(px, shY + 14 * s, px, hipY + 9 * s);
  c.fillStyle = "#fff8ea";
  for (let i = 0; i < 3; i++) { circOT(px, shY + (28 + i * 21) * s, 3.4 * s); c.fill(); }
  const poses = {
    point: [[0.8, 1.0], [-0.5, -0.9]], hold: [[0.7, 0.9], [0.5, 0.7]],
    think: [[0.8, 1.0], [-0.4, -2.2]], wave: [[0.8, 1.0], [-2.6, -3.0]],
    scratch: [[0.8, 1.0], [-1.9, -2.6]], stand: [[0.7, 0.9], [-0.7, -0.9]],
  };
  const pose = poses[o.pose] || poses.stand;
  const wave = o.pose === "wave" ? Math.sin(t * 7) * 0.35 : 0;
  [[-1, pose[0]], [1, pose[1]]].forEach(function (armDef, ai) {
    const d = armDef[0], a1 = armDef[1][0] + (ai === 1 ? wave : 0), a2 = armDef[1][1] + (ai === 1 ? wave : 0);
    const sx = px + d * 28 * s, sy = shY + 9 * s;
    const ex = sx + Math.cos(a1) * 44 * s, ey = sy + Math.sin(a1) * 44 * s;
    const hx = ex + Math.cos(a2) * 42 * s, hy = ey + Math.sin(a2) * 42 * s;
    c.strokeStyle = shadeOT(o.shirt, 0.72); c.lineWidth = 17.5 * s; lineOT(sx, sy, ex, ey);
    c.strokeStyle = o.shirt; c.lineWidth = 14.5 * s; lineOT(sx, sy - 2 * s, ex, ey - 2 * s);
    c.strokeStyle = shadeOT(o.skin, 0.88); c.lineWidth = 12.5 * s; lineOT(ex, ey, hx, hy);
    c.strokeStyle = o.skin; c.lineWidth = 10.5 * s; lineOT(ex, ey - 1.5 * s, hx, hy - 1.5 * s);
    c.fillStyle = o.skin; circOT(hx, hy, 9.5 * s); c.fill();
  });
  // Đầu + mặt biểu cảm.
  c.fillStyle = shadeOT(o.skin, 0.92);
  ellOT(px - 40 * s, headY + 4 * s, 9 * s, 12 * s); c.fill();
  ellOT(px + 40 * s, headY + 4 * s, 9 * s, 12 * s); c.fill();
  const hg = c.createRadialGradient(px - 14 * s, headY - 18 * s, 8, px, headY, 52 * s);
  hg.addColorStop(0, shadeOT(o.skin, 1.12)); hg.addColorStop(1, shadeOT(o.skin, 0.92));
  c.fillStyle = hg; ellOT(px, headY, 41 * s, 45 * s); c.fill();
  c.strokeStyle = "rgba(90,50,20,.35)"; c.lineWidth = 2.4; c.stroke();
  const blink = (t * 0.45 + px * 0.01) % 3.4 > 3.28 ? 0.12 : 1;
  for (const d of [-1, 1]) {
    c.fillStyle = "#fff"; ellOT(px + d * 15 * s, headY - 2 * s, 8.5 * s, 9.5 * s * blink); c.fill();
    if (blink > 0.5) { c.fillStyle = "#222"; circOT(px + d * 15 * s, headY - 1 * s, 4 * s); c.fill(); }
    c.strokeStyle = "#4a3520"; c.lineWidth = 4.4 * s;
    const browY = headY - 17 * s + (o.mood === "sad" || o.mood === "angry" ? 3 * s : 0);
    lineOT(px + d * 6 * s, browY + (o.mood === "angry" ? -d * 2 * s : 0), px + d * 24 * s, browY - 2 * s);
  }
  c.fillStyle = "rgba(244,130,130,.45)";
  circOT(px - 27 * s, headY + 15 * s, 8 * s); c.fill();
  circOT(px + 27 * s, headY + 15 * s, 8 * s); c.fill();
  c.strokeStyle = "#7a3b1e"; c.lineWidth = 4.4 * s;
  c.beginPath();
  if (o.mood === "sad") c.arc(px, headY + 34 * s, 13 * s, Math.PI * 1.15, Math.PI * 1.85);
  else if (o.mood === "shock") { ellOT(px, headY + 24 * s, 8 * s, 11 * s); }
  else c.arc(px, headY + 12 * s, 15 * s, Math.PI * 0.18, Math.PI * 0.82);
  c.stroke();
  if (o.hat === "mu") {
    // Mũ/nón đội CAO trên đầu: mắt và lông mày luôn lộ rõ (quy tắc Ông Tư).
    c.fillStyle = "#d9b96a";
    c.beginPath(); c.moveTo(px - 58 * s, headY - 34 * s);
    c.quadraticCurveTo(px, headY - 108 * s, px + 58 * s, headY - 34 * s);
    c.quadraticCurveTo(px, headY - 20 * s, px - 58 * s, headY - 34 * s);
    c.closePath(); c.fill();
    c.strokeStyle = "#a8832f"; c.lineWidth = 3.4 * s; c.stroke();
    c.strokeStyle = "rgba(140,105,35,.55)"; c.lineWidth = 2.2 * s;
    for (let k = -2; k <= 2; k++)
      curveOT(px + k * 20 * s, headY - 34 * s, px + k * 12 * s, headY - 66 * s, px, headY - 92 * s);
    c.fillStyle = "#b3541e"; rrOT(px - 40 * s, headY - 42 * s, 80 * s, 12 * s, 6 * s); c.fill();
  } else if (o.hat === "khan") {
    // Khăn caro bà Tư: nền hồng + kẻ ô trắng/đỏ, nút thắt bên.
    c.save();
    c.beginPath(); c.arc(px, headY - 6 * s, 44 * s, Math.PI * 1.02, Math.PI * 1.98);
    c.quadraticCurveTo(px, headY - 34 * s, px - 44 * s, headY - 6 * s);
    c.closePath(); c.clip();
    c.fillStyle = "#e88ca0"; c.fillRect(px - 46 * s, headY - 54 * s, 92 * s, 52 * s);
    c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 4 * s;
    for (let k = -4; k <= 4; k++) {
      lineOT(px + k * 14 * s, headY - 54 * s, px + k * 14 * s, headY);
      lineOT(px - 46 * s, headY - 46 * s + k * 7 * s, px + 46 * s, headY - 46 * s + k * 7 * s);
    }
    c.strokeStyle = "rgba(192,57,43,.7)"; c.lineWidth = 2.2 * s;
    for (let k = -4; k <= 4; k++) lineOT(px + k * 14 * s + 7 * s, headY - 54 * s, px + k * 14 * s + 7 * s, headY);
    c.restore();
    c.fillStyle = "#d96b84"; circOT(px + 42 * s, headY - 26 * s, 11 * s); c.fill();
    c.beginPath(); c.moveTo(px + 42 * s, headY - 20 * s);
    c.lineTo(px + 58 * s, headY + 12 * s); c.lineTo(px + 34 * s, headY + 8 * s);
    c.closePath(); c.fill();
  } else {
    c.fillStyle = "#2b2118";
    c.beginPath(); c.arc(px, headY - 10 * s, 41 * s, Math.PI * 1.05, Math.PI * 1.95);
    c.quadraticCurveTo(px, headY - 30 * s, px - 41 * s, headY - 10 * s);
    c.closePath(); c.fill();
  }
  c.restore();
}
const ONG = { shirt: "#2e6fb7", pants: "#5b4632", skin: "#f2b183", hat: "mu" };
const BA = { shirt: "#8e5bb5", pants: "#33302e", skin: "#f6c39a", hat: "khan" };
const UT = { shirt: "#e07b39", pants: "#3d5a80", skin: "#f6c39a", hat: "none" };

function plantOT(px, py, s, col, sway) {
  c.save(); c.translate(px, py); c.rotate(Math.sin(sway + px) * 0.05);
  c.strokeStyle = "#2e6b34"; c.lineWidth = 5 * s; c.lineCap = "round";
  curveOT(0, 0, 3 * s, -26 * s, 0, -46 * s);
  for (let k = 0; k < 6; k++) {
    const a = -2.6 + k * 0.52, lx = Math.cos(a) * 30 * s, ly = -46 * s + Math.sin(a) * 22 * s;
    c.save(); c.translate(lx * 0.55, -30 * s + ly * 0.4); c.rotate(a + 1.57);
    leafOT(38 * s, 15 * s, col, "rgba(20,70,30,.5)"); c.restore();
  }
  c.restore();
}
function bedOT(cx, label, plantH, col, opts) {
  opts = opts || {};
  const w = 300, topY = GY - 168, botY = GY - 28;
  const g = c.createLinearGradient(0, topY, 0, botY);
  g.addColorStop(0, opts.dry ? "#a97c50" : "#7c5636"); g.addColorStop(1, "#5b3d24");
  c.fillStyle = g; c.beginPath();
  c.moveTo(cx - w / 2 + 34, topY); c.lineTo(cx + w / 2 - 34, topY);
  c.lineTo(cx + w / 2, botY); c.lineTo(cx - w / 2, botY);
  c.closePath(); c.fill();
  c.strokeStyle = "rgba(40,24,10,.6)"; c.lineWidth = 3; c.stroke();
  c.strokeStyle = "rgba(50,32,16,.5)"; c.lineWidth = 4;
  for (let r = 0; r < 3; r++) { const yy = topY + 34 + r * 34; lineOT(cx - w / 2 + 22 + r * 4, yy, cx + w / 2 - 22 - r * 4, yy); }
  if (opts.mulch) for (let k = 0; k < 26; k++) {
    const lx = cx - w / 2 + 26 + rndOT(k * 3 + cx) * (w - 52);
    const ly = topY + 16 + rndOT(k * 7 + cx) * (botY - topY - 30);
    c.save(); c.translate(lx, ly); c.rotate(rndOT(k + cx) * 3);
    c.fillStyle = ["#b98a3e", "#9c7233", "#c9a24d"][k % 3];
    ellOT(0, 0, 17, 7); c.fill(); c.restore();
  }
  if (opts.cracks) {
    c.strokeStyle = "rgba(60,38,18,.85)"; c.lineWidth = 3;
    for (let k = 0; k < 7; k++) {
      const sx = cx - 120 + k * 40;
      c.beginPath(); c.moveTo(sx, topY + 22); c.lineTo(sx + 14, topY + 52);
      c.lineTo(sx - 6, topY + 84); c.stroke();
    }
  }
  if (opts.wet) {
    c.fillStyle = "rgba(90,160,220,.4)";
    ellOT(cx - 70, botY - 16, 64, 12); c.fill();
    ellOT(cx + 76, botY - 10, 52, 10); c.fill();
  }
  for (let r = 0; r < 3; r++) for (let cc = 0; cc < 4; cc++)
    plantOT(cx - 108 + cc * 72 + (r % 2) * 16, topY + 40 + r * 36,
      plantH * (0.8 + r * 0.16), col, opts.t || 0);
  c.fillStyle = "#8a5a33"; rrOT(cx - 6, topY - 118, 12, 64, 4); c.fill();
  c.fillStyle = "#fdf6e0"; rrOT(cx - 42, topY - 168, 84, 54, 10); c.fill();
  c.strokeStyle = "#7a4a21"; c.lineWidth = 3.4; rrOT(cx - 42, topY - 168, 84, 54, 10); c.stroke();
  txtOT(label, cx, topY - 140, 34, "#4a3520");
}
function notebookOT(cx, cy, w, h, rows, opts) {
  opts = opts || {};
  c.save(); c.translate(cx, cy); c.rotate(opts.rot || 0);
  shadowOT(0, h / 2 + 14, w * 0.52, 16, 0.35);
  c.fillStyle = "#7a4a21"; rrOT(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20, 18); c.fill();
  const pg = c.createLinearGradient(-w / 2, 0, w / 2, 0);
  pg.addColorStop(0, "#fdf6e0"); pg.addColorStop(0.5, "#f3e5c3"); pg.addColorStop(1, "#fdf6e0");
  c.fillStyle = pg; rrOT(-w / 2, -h / 2, w, h, 10); c.fill();
  c.strokeStyle = "rgba(120,90,50,.55)"; c.lineWidth = 3; lineOT(0, -h / 2 + 8, 0, h / 2 - 8);
  c.strokeStyle = "rgba(90,140,200,.45)"; c.lineWidth = 2;
  for (let r = 1; r <= 6; r++) {
    const yy = -h / 2 + r * h / 7;
    lineOT(-w / 2 + 18, yy, -16, yy); lineOT(16, yy, w / 2 - 18, yy);
  }
  const fs = w < 220 ? 17 : 30;
  txtOT("LUỐNG A", -w / 4, -h / 2 + 34, fs, "#b3541e");
  txtOT("LUỐNG B", w / 4, -h / 2 + 34, fs, "#2e7d32");
  (rows || []).slice(0, 4).forEach(function (row, r) {
    const yy = -h / 2 + 86 + r * 52, rs = w < 220 ? 15 : 27;
    if (row[0]) txtOT(row[0], -w / 4, yy, rs, "#4a3520");
    if (row[1]) txtOT(row[1], w / 4, yy, rs, "#4a3520");
  });
  if (opts.question) txtOT("?", 0, 30, 150, "#c0392b");
  if (opts.cross) {
    c.strokeStyle = "#c0392b"; c.lineWidth = 7; c.lineCap = "round";
    lineOT(-w / 2 + 26, -6, -30, -6);
  }
  c.restore();
}
function pencilOT(px, py, ang, t) {
  c.save(); c.translate(px, py + Math.sin(t * 7) * 3); c.rotate(ang);
  c.fillStyle = "#f4b400"; rrOT(-8, -64, 16, 96, 5); c.fill();
  c.fillStyle = "#f2d5a0"; c.beginPath();
  c.moveTo(-8, 32); c.lineTo(8, 32); c.lineTo(0, 58); c.closePath(); c.fill();
  c.fillStyle = "#333"; c.beginPath();
  c.moveTo(-3, 48); c.lineTo(3, 48); c.lineTo(0, 58); c.closePath(); c.fill();
  c.fillStyle = "#e88ca0"; rrOT(-8, -76, 16, 14, 4); c.fill();
  c.restore();
}
function phoneOT(px, py, t, the) {
  c.save(); c.translate(px, py); c.rotate(-0.06);
  shadowOT(0, 120, 66, 12, 0.3);
  c.fillStyle = "#22252b"; rrOT(-56, -112, 112, 224, 20); c.fill();
  const g = c.createLinearGradient(0, -96, 0, 96);
  g.addColorStop(0, "#bfe8ff"); g.addColorStop(1, "#e8f7e0");
  c.fillStyle = g; rrOT(-46, -96, 92, 192, 12); c.fill();
  c.save(); c.translate(0, -34); leafOT(74, 34, "#3f9e4d", "rgba(20,70,30,.5)"); c.restore();
  const dong = (the && the.length ? the : ["GIÁ CHỢ", "NHÍCH LÊN"]).slice(0, 2);
  dong.forEach(function (s, i) {
    let co = 22; c.font = "800 " + co + "px " + FONT;
    while (co > 12 && c.measureText(s.toUpperCase()).width > 84) {
      co -= 2; c.font = "800 " + co + "px " + FONT;
    }
    txtOT(s.toUpperCase(), 0, 38 + i * 30, co, "#1e5a2a");
  });
  c.fillStyle = "#444"; circOT(0, 102, 5); c.fill();
  c.restore();
}
function zoomLeafOT(cx, cy, t) {
  c.save();
  c.fillStyle = "rgba(20,40,25,.45)"; circOT(cx, cy, 168); c.fill();
  circOT(cx, cy, 158); c.clip();
  const g = c.createRadialGradient(cx - 40, cy - 60, 20, cx, cy, 200);
  g.addColorStop(0, "#dff3d8"); g.addColorStop(1, "#a8d8a0");
  c.fillStyle = g; c.fillRect(cx - 170, cy - 170, 340, 340);
  c.save(); c.translate(cx - 58, cy + 96); c.rotate(-0.25 + Math.sin(t * 2) * 0.03);
  leafOT(216, 86, "#2f8f3e", "rgba(20,70,30,.6)");
  c.fillStyle = "#8a5a24";
  for (let k = 0; k < 6; k++) { ellOT(-70 + k * 26, -196 + ((k * 37) % 40), 17, 10, 0.4); c.fill(); }
  c.restore();
  c.save(); c.translate(cx + 72, cy + 100); c.rotate(0.22 + Math.sin(t * 2 + 1) * 0.03);
  leafOT(196, 78, "#6fbf73", "rgba(20,70,30,.5)"); c.restore();
  c.restore();
  c.strokeStyle = "#fdf6e0"; c.lineWidth = 9; circOT(cx, cy, 162); c.stroke();
  c.strokeStyle = "#7a4a21"; c.lineWidth = 4; circOT(cx, cy, 169); c.stroke();
  pillOT(cx - 72, cy + 196, "A cháy mép", "#ffc4bc", "#7a1f14");
  pillOT(cx + 82, cy + 196, "B đều lá", "#c8f0c0", "#1e5a2a");
}
function scaleOT(cx, cy, tilt, t) {
  c.save(); c.translate(cx, cy);
  shadowOT(0, 196, 170, 16, 0.3);
  c.fillStyle = "#6b4a2a"; rrOT(-16, -40, 32, 220, 10); c.fill();
  c.fillStyle = "#54330f"; rrOT(-96, 168, 192, 30, 10); c.fill();
  c.fillStyle = "#8a5a33"; circOT(0, -52, 20); c.fill();
  c.save(); c.translate(0, -52); c.rotate(tilt + Math.sin(t * 2) * 0.012);
  c.strokeStyle = "#54330f"; c.lineWidth = 12; c.lineCap = "round"; lineOT(-216, 0, 216, 0);
  for (const d of [-1, 1]) {
    const px = d * 216;
    c.strokeStyle = "#7a6a55"; c.lineWidth = 4;
    lineOT(px, 0, px - 58, 96); lineOT(px, 0, px + 58, 96); lineOT(px, 0, px, 100);
    const pg = c.createLinearGradient(px - 76, 96, px + 76, 150);
    pg.addColorStop(0, "#d9a441"); pg.addColorStop(1, "#a8742a");
    c.fillStyle = pg; c.beginPath(); c.moveTo(px - 80, 96);
    c.quadraticCurveTo(px, 168, px + 80, 96); c.closePath(); c.fill();
    c.strokeStyle = "#7a5218"; c.lineWidth = 4; c.stroke();
    for (let k = 0; k < 5; k++) plantOT(px - 44 + k * 22, 104, 0.85, k % 2 ? "#3f9e4d" : "#57b25e", t + k);
    txtOT(d < 0 ? "A" : "B", px, 196, 40, "#4a3520");
  }
  c.restore(); c.restore();
}
function marketOT(t) {
  for (const px of [86, 634]) { c.fillStyle = "#7a4a21"; rrOT(px - 10, 300, 20, 470, 6); c.fill(); }
  for (let k = 0; k < 8; k++) {
    c.fillStyle = k % 2 ? "#e8e0cc" : "#c9553e";
    c.beginPath(); c.moveTo(40 + k * 80, 318); c.lineTo(120 + k * 80, 318);
    c.lineTo(96 + k * 80, 226); c.lineTo(64 + k * 80, 226); c.closePath(); c.fill();
  }
  c.fillStyle = "#fdf6e0"; rrOT(478, 344, 176, 104, 12); c.fill();
  c.strokeStyle = "#7a4a21"; c.lineWidth = 4; rrOT(478, 344, 176, 104, 12); c.stroke();
  txtOT("RAU SẠCH", 566, 378, 32, "#2e7d32");
  txtOT("giá chợ hôm nay", 566, 416, 25, "#4a3520");
  const g = c.createLinearGradient(0, 640, 0, 790);
  g.addColorStop(0, "#a9743f"); g.addColorStop(1, "#7c5327");
  c.fillStyle = g; rrOT(56, 648, 608, 128, 10); c.fill();
  [[206, "A", "#2f8f3e"], [452, "B", "#6fbf73"]].forEach(function (ro) {
    for (let k = 0; k < 6; k++) plantOT(ro[0] - 66 + k * 27, 664, 1.0, ro[2], t + k);
    c.fillStyle = "#b98a3e"; c.beginPath();
    c.moveTo(ro[0] - 92, 656); c.lineTo(ro[0] + 92, 656);
    c.lineTo(ro[0] + 70, 724); c.lineTo(ro[0] - 70, 724); c.closePath(); c.fill();
    c.strokeStyle = "#7a5218"; c.lineWidth = 3; c.stroke();
    pillOT(ro[0], 714, "RỔ " + ro[1], "#fdf6e0", "#4a3520");
  });
}
function calendarOT(cx, cy, day, t) {
  c.save(); c.translate(cx, cy);
  shadowOT(0, 150, 120, 14, 0.3);
  c.fillStyle = "#c0392b"; rrOT(-104, -138, 208, 64, 12); c.fill();
  c.fillStyle = "#fdf6e0"; rrOT(-104, -84, 208, 222, 12); c.fill();
  c.strokeStyle = "#8a6a45"; c.lineWidth = 4; rrOT(-104, -138, 208, 276, 12); c.stroke();
  txtOT("LỊCH MÙA VỤ", 0, -106, 30, "#ffffff");
  txtOT(String(day), 0, 8, 120, "#c0392b");
  txtOT("ngày sau trồng", 0, 92, 28, "#4a3520");
  c.restore();
}
function sackOT(px, py, label, col) {
  c.save(); c.translate(px, py);
  shadowOT(0, 86, 74, 12, 0.3);
  const g = c.createLinearGradient(-62, 0, 62, 0);
  g.addColorStop(0, shadeOT(col, 0.8)); g.addColorStop(0.5, col); g.addColorStop(1, shadeOT(col, 0.75));
  c.fillStyle = g; c.beginPath();
  c.moveTo(-58, 84); c.quadraticCurveTo(-70, -30, -34, -64);
  c.lineTo(34, -64); c.quadraticCurveTo(70, -30, 58, 84); c.closePath(); c.fill();
  c.strokeStyle = "rgba(60,40,15,.55)"; c.lineWidth = 3.4; c.stroke();
  c.fillStyle = shadeOT(col, 0.85); rrOT(-36, -84, 72, 26, 8); c.fill();
  c.fillStyle = "#fdf6e0"; rrOT(-46, -26, 92, 62, 8); c.fill();
  txtOT(label, 0, 6, 30, "#4a3520");
  c.restore();
}
function moneyOT(px, py, t) {
  c.save(); c.translate(px, py);
  for (let k = -1; k <= 1; k++) {
    c.save(); c.rotate(k * 0.34 + Math.sin(t * 3) * 0.03);
    c.fillStyle = "#7fb069"; rrOT(-34, -92, 68, 92, 6); c.fill();
    c.strokeStyle = "#4a7a3a"; c.lineWidth = 3; rrOT(-34, -92, 68, 92, 6); c.stroke();
    c.fillStyle = "rgba(255,255,255,.75)"; circOT(0, -46, 19); c.fill();
    txtOT("₫", 0, -45, 30, "#2e5a24"); c.restore();
  }
  c.restore();
}
function skyOT(night, t) {
  const g = c.createLinearGradient(0, 0, 0, GY);
  g.addColorStop(0, night > 0.2 ? "#274b8f" : "#3fa7e8");
  g.addColorStop(0.55, night > 0.2 ? "#3d639f" : "#b5e6f7");
  g.addColorStop(1, night > 0.2 ? "#5b7fae" : "#e9f9df");
  c.fillStyle = g; c.fillRect(-400, 0, 1520, GY);
  // Mây + đồi xa + hàng cây + nhà nhỏ + hàng rào.
  c.fillStyle = "rgba(255,255,255,.9)";
  for (let i = 0; i < 5; i++) {
    const cx = ((i * 230 + t * 9) % 900) - 90, cy = 210 + (i % 3) * 66;
    ellOT(cx, cy, 74, 26); c.fill(); ellOT(cx + 44, cy + 8, 54, 20); c.fill();
    ellOT(cx - 48, cy + 10, 48, 18); c.fill();
  }
  c.fillStyle = night > 0.2 ? "#2c5a40" : "#7fbf7a";
  c.beginPath(); c.moveTo(-400, GY); c.lineTo(-400, 610);
  c.quadraticCurveTo(120, 500, 240, 592); c.quadraticCurveTo(430, 500, 720, GY);
  c.lineTo(1120, GY); c.closePath(); c.fill();
  c.fillStyle = night > 0.2 ? "#35684a" : "#5da85f";
  c.beginPath(); c.moveTo(-400, GY); c.quadraticCurveTo(150, 622, 320, GY);
  c.quadraticCurveTo(560, 606, 1120, GY); c.closePath(); c.fill();
  // Nhà nhỏ bên trái.
  shadowOT(108, GY + 4, 112, 13, 0.28);
  c.fillStyle = "#f3e2c2"; rrOT(28, GY - 150, 160, 150, 8); c.fill();
  c.fillStyle = "#b3541e"; c.beginPath();
  c.moveTo(8, GY - 146); c.lineTo(108, GY - 226); c.lineTo(208, GY - 146);
  c.closePath(); c.fill();
  c.fillStyle = "#7a4a21"; rrOT(84, GY - 92, 48, 92, 6); c.fill();
  c.fillStyle = night > 0.2 ? "#ffd93d" : "#bfe8ff"; rrOT(40, GY - 126, 36, 36, 5); c.fill();
  rrOT(142, GY - 126, 36, 36, 5); c.fill();
  // Hàng rào tre.
  c.strokeStyle = "#8a6a45"; c.lineWidth = 7; c.lineCap = "round";
  lineOT(-60, GY - 64, 780, GY - 64); lineOT(-60, GY - 30, 780, GY - 30);
  c.lineWidth = 9;
  for (let px = -40; px <= 760; px += 64) lineOT(px, GY - 92, px, GY + 4);
  // Cỏ mặt đất.
  const gg = c.createLinearGradient(0, GY - 12, 0, GY + 16);
  gg.addColorStop(0, "#79c46a"); gg.addColorStop(1, "#4e8f43");
  c.fillStyle = gg; c.fillRect(-400, GY - 9, 1520, 22);
}
function soilOT(night) {
  // Mặt cắt đất: tầng đất, rễ cây, giun, đá, mạch nước ngầm.
  const strata = [["#96683a", GY, 86], ["#7d5227", GY + 86, 132],
    ["#65401d", GY + 218, 142], ["#4f3013", GY + 360, 140]];
  strata.forEach(function (stt) {
    c.fillStyle = stt[0]; c.fillRect(-400, stt[1], 1520, stt[2]);
  });
  for (let i = 0; i < 130; i++) {
    const sx = rndOT(i + 61) * 720, sy = GY + 22 + rndOT(i + 77) * 440;
    c.fillStyle = i % 3 ? "rgba(255,225,180,.28)" : "rgba(30,18,8,.35)";
    ellOT(sx, sy, 3 + rndOT(i + 9) * 6, 2 + rndOT(i + 19) * 4, rndOT(i) * 3); c.fill();
  }
  // Rễ từ hai luống ăn xuống.
  c.strokeStyle = "#e8d8b0"; c.lineCap = "round";
  [196, 524].forEach(function (cx, bi) {
    for (let r = 0; r < 9; r++) {
      const x0 = cx - 110 + r * 27;
      c.lineWidth = 3.4;
      curveOT(x0, GY + 4, x0 + (r - 4) * 9, GY + 90, x0 + (r - 4) * 16, GY + 150 + (r % 3) * 34);
      c.lineWidth = 1.8;
      curveOT(x0 + (r - 4) * 9, GY + 90, x0 + (r - 4) * 22, GY + 130, x0 + (r - 4) * 30, GY + 176);
    }
    if (bi === 1) { // luống B giữ ẩm: vệt nước quanh rễ
      c.fillStyle = "rgba(90,160,220,.20)";
      ellOT(cx, GY + 120, 150, 86); c.fill();
    }
  });
  // Giun đất + đá + mạch nước.
  c.strokeStyle = "#e8a0a0"; c.lineWidth = 7;
  curveOT(150, GY + 250, 196, GY + 228, 238, GY + 256);
  curveOT(470, GY + 320, 516, GY + 298, 556, GY + 326);
  c.fillStyle = "#8d8578";
  [[90, GY + 180, 26], [640, GY + 220, 32], [360, GY + 290, 22]].forEach(function (d) {
    ellOT(d[0], d[1], d[2], d[2] * 0.68, 0.3); c.fill();
  });
  c.strokeStyle = "rgba(110,190,240,.75)"; c.lineWidth = 12;
  curveOT(-60, GY + 452, 240, GY + 424, 780, GY + 452);
  if (night > 0.04) {
    c.fillStyle = "rgba(8,14,40," + (0.22 * night) + ")";
    c.fillRect(-400, GY, 1520, 500);
  }
}
function rainOT(t, lt) {
  c.strokeStyle = "rgba(120,180,230,.75)"; c.lineWidth = 3.4; c.lineCap = "round";
  for (let k = 0; k < 90; k++) {
    const rx = (rndOT(k * 3) * 820 + lt * 260) % 820 - 50;
    const ry = (rndOT(k * 7) * 900 + lt * 640) % 900 + 150;
    lineOT(rx, ry, rx - 16, ry + 44);
  }
  c.fillStyle = "rgba(70,90,120,.28)"; c.fillRect(-400, 120, 1520, 760);
}
function sunOT(px, py, t) {
  const g = c.createRadialGradient(px, py, 10, px, py, 150);
  g.addColorStop(0, "rgba(255,236,160,.95)");
  g.addColorStop(0.4, "rgba(255,200,80,.55)");
  g.addColorStop(1, "rgba(255,200,80,0)");
  c.fillStyle = g; circOT(px, py, 150); c.fill();
  c.fillStyle = "#ffd93d"; circOT(px, py, 52); c.fill();
  c.strokeStyle = "#f4a900"; c.lineWidth = 7; c.lineCap = "round";
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4 + t * 0.15;
    lineOT(px + Math.cos(a) * 66, py + Math.sin(a) * 66,
      px + Math.cos(a) * 92, py + Math.sin(a) * 92);
  }
}
function rowsTuThe(canh) {
  return (canh.the || []).map(function (s) {
    const p = tachNhieu(s);
    return [p[0] || "", p[1] || ""];
  }).filter(function (r) { return r[0] || r[1]; });
}

function veCanh(canh, idx, lt, alpha) {
  const t = (canh.batDau || 0) + lt;
  const beat = boDau(canh.hinh || "vuon").replace(/\\s+/g, "-");
  const night = beat === "mua" ? 0.32 : beat === "so" || beat === "sua-so" ? 0.16 : 0;
  const the = (canh.the || []).map(function (s) { return tachNhieu(s)[0]; }).filter(Boolean);
  const rows = rowsTuThe(canh);
  c.save();
  c.globalAlpha *= alpha;
  // Hệ tọa độ bộ vẽ riêng 720x1280, căn giữa mọi khổ hình.
  const k = st.H / 1280;
  c.translate((st.W - 720 * k) / 2, 0);
  c.scale(k, k);
  skyOT(night, t);
  const S = 1.1;
  if (beat === "so" || beat === "hoi-mo") {
    bedOT(196, "A", 0.7, "#57b25e", { t: t });
    bedOT(524, "B", 0.7, "#57b25e", { t: t, mulch: true });
    notebookOT(360, 470, 470, 340,
      rows.length ? rows : [["bón như cũ", "giảm phân"], ["", "lá ủ ẩm"]],
      { question: beat === "so" });
    pencilOT(560, 560, 0.7, t);
    personOT(150, GY + 6, 0.92, Object.assign({}, ONG, { pose: beat === "hoi-mo" ? "wave" : "point", mood: "happy" }), t);
  } else if (beat === "sua-so") {
    notebookOT(360, 470, 520, 380,
      rows.length ? rows : [["bỏ hẳn phân", ""], ["giảm từng vụ", "ghi từng luống"]],
      { cross: true });
    pencilOT(584, 600, 0.7, t);
    personOT(146, GY + 10, 0.98, Object.assign({}, ONG, { pose: "point", mood: "happy" }), t);
    bedOT(560, "B", 0.9, "#57b25e", { t: t, mulch: true });
  } else if (beat === "tien-cong") {
    sackOT(196, GY - 96, "PHÂN", "#4a7fb5");
    pillOT(196, GY - 196, the[0] || "TỐN TIỀN", "#cfe4ff", "#1e3a5a");
    pillOT(524, GY - 196, the[1] || "TỐN CÔNG", "#ffe9c4", "#6b4410");
    bedOT(524, "B", 0.8, "#57b25e", { t: t, mulch: true });
    personOT(360, GY, S, Object.assign({}, BA, { pose: "point", mood: "happy" }), t);
    moneyOT(252, 470, t);
    txtOT("?", 486, 452, 84, "#c0392b");
  } else if (beat === "dien-thoai") {
    bedOT(196, "A", 0.8, "#57b25e", { t: t });
    bedOT(524, "B", 0.8, "#57b25e", { t: t, mulch: true });
    personOT(196, GY, S, Object.assign({}, UT, { pose: "hold", mood: "happy" }), t);
    phoneOT(306, 560, t, the);
    personOT(540, GY, S, Object.assign({}, ONG, { pose: "think", mood: "sad" }), t);
  } else if (beat === "lich") {
    bedOT(196, "A", 1.25, "#2f8f3e", { t: t });
    bedOT(524, "B", 0.85, "#57b25e", { t: t, mulch: true });
    calendarOT(360, 392, canh.so ? Math.round(canh.so.giaTri) : 7, t);
    personOT(122, GY, 0.95, Object.assign({}, BA, { pose: "point", mood: "happy" }), t);
    personOT(612, GY, 0.95, Object.assign({}, ONG, { pose: "hold", mood: "happy" }), t);
    notebookOT(612, GY - 196, 150, 110, rows.length ? rows : [["A cao", "B thấp"]]);
  } else if (beat === "nang") {
    sunOT(596, 268, t);
    bedOT(196, "A", 1.3, "#4da653", { t: t, dry: true, cracks: true });
    bedOT(524, "B", 1.1, "#57b25e", { t: t, mulch: true, wet: true });
    c.save(); c.translate(360, GY + 96);
    c.fillStyle = "#4a7fb5"; c.beginPath();
    c.moveTo(-52, -56); c.lineTo(52, -56); c.lineTo(40, 44); c.lineTo(-40, 44);
    c.closePath(); c.fill();
    c.fillStyle = "#9fd4f5"; ellOT(0, -56, 52, 11); c.fill();
    c.strokeStyle = "#33506e"; c.lineWidth = 5;
    c.beginPath(); c.arc(0, -56, 50, 3.3, 6.1); c.stroke(); c.restore();
    personOT(360, GY - 30, 0.95, Object.assign({}, ONG, { pose: "scratch", mood: "sad" }), t);
  } else if (beat === "mua") {
    bedOT(196, "A", 1.3, "#2f8f3e", { t: t, wet: true });
    bedOT(524, "B", 1.15, "#57b25e", { t: t, mulch: true, wet: true });
    personOT(330, GY, S, Object.assign({}, ONG, { pose: "hold", mood: "angry" }), t);
    c.strokeStyle = "#8a5a33"; c.lineWidth = 9; c.lineCap = "round";
    lineOT(404, GY - 150, 478, GY - 16);
    c.strokeStyle = "#666"; c.lineWidth = 11; lineOT(478, GY - 16, 512, GY + 8);
    personOT(566, GY, 0.98, Object.assign({}, BA, { pose: "hold", mood: "sad" }), t);
    notebookOT(566, GY - 190, 140, 104, rows);
    rainOT(t, lt);
  } else if (beat === "zoom-la") {
    bedOT(196, "A", 1.35, "#2f8f3e", { t: t });
    bedOT(524, "B", 1.2, "#6fbf73", { t: t, mulch: true });
    zoomLeafOT(360, 428, t);
    personOT(116, GY, 0.95, Object.assign({}, UT, { pose: "point", mood: "shock" }), t);
    personOT(616, GY, 0.95, Object.assign({}, ONG, { pose: "hold", mood: "happy" }), t);
  } else if (beat === "cho") {
    marketOT(t);
    personOT(150, GY + 34, 0.98, Object.assign({}, BA, { pose: "point", mood: "happy" }), t);
    personOT(586, GY + 34, 0.98, Object.assign({}, UT, { pose: "hold", mood: "happy" }), t);
    if (canh.so) pillOT(360, 470,
      dinhDangSo(canh.so.giaTri) + (canh.so.donVi ? " " + canh.so.donVi : "") +
      (canh.so.nhan ? " · " + canh.so.nhan : ""), "#fdf6e0", "#4a3520");
  } else if (beat === "can") {
    scaleOT(360, 470, 0.07, t);
    personOT(118, GY + 16, 0.98, Object.assign({}, BA, { pose: "point", mood: "happy" }), t);
    personOT(606, GY + 16, 0.98, Object.assign({}, ONG, { pose: "point", mood: "happy" }), t);
    pillOT(196, 724, the[0] || "A NẶNG HƠN", "#cfe4ff", "#1e3a5a");
    pillOT(524, 724, the[1] || "B ÍT BỎ ĐI", "#c8f0c0", "#1e5a2a");
  } else {
    // vuon (mặc định): hai luống + ông Tư chỉ, bà Tư và Út hai bên theo nhịp.
    bedOT(196, "A", 0.9, "#3f9e4d", { t: t });
    bedOT(524, "B", 0.9, "#57b25e", { t: t, mulch: true });
    personOT(360, GY, S, Object.assign({}, ONG, { pose: "point", mood: "happy" }), t);
    if (idx % 3 === 1)
      personOT(118, GY, 0.95, Object.assign({}, BA, { pose: "wave", mood: "happy" }), t);
    if (idx % 3 === 2) {
      personOT(606, GY, 0.95, Object.assign({}, UT, { pose: "hold", mood: "happy" }), t);
      phoneOT(520, 560, t, the);
    }
    if (the[0]) pillOT(360, 300, the[0], "#fdf6e0", "#4a3520");
  }
  soilOT(night);
  // Chữ lớn từng nhịp (CHỮ) kiểu bộ vẽ riêng: viền đậm, màu nhấn luân phiên.
  const mauChu = ["#FFD93D", "#FF8FAB", "#4DD8FF", "#7CFC5A", "#FF6B6B"][idx % 5];
  const tieuDe = String(canh.chu || "ÔNG TƯ GHI SỔ").toUpperCase();
  const pop = 1 + 0.16 * Math.exp(-lt * 5) * Math.cos(lt * 14);
  c.save(); c.translate(360, 86); c.scale(pop, pop);
  c.font = "800 56px " + FONT; c.textAlign = "center"; c.textBaseline = "middle";
  const tw = c.measureText(tieuDe).width;
  if (tw > 672) c.scale(672 / tw, 672 / tw);
  c.lineJoin = "round";
  c.strokeStyle = "rgba(8,30,18,.55)"; c.lineWidth = 15; c.strokeText(tieuDe, 0, 6);
  c.strokeStyle = "#123524"; c.lineWidth = 13; c.strokeText(tieuDe, 0, 0);
  const tgr = c.createLinearGradient(0, -30, 0, 30);
  tgr.addColorStop(0, "#ffffff"); tgr.addColorStop(0.24, mauChu); tgr.addColorStop(1, mauChu);
  c.fillStyle = tgr; c.fillText(tieuDe, 0, 0);
  c.restore();
  // Phụ đề cụm từ từ LỜI DẪN, hộp tối bo góc đáy khung.
  const loi = String(canh.loiDan || "").trim();
  if (loi) {
    const lines = ngatDong(loi, 35, 800, 636, 3);
    const y0 = 1006 - (lines.length - 2) * 22;
    c.fillStyle = "rgba(26,16,6,.52)";
    rrOT(26, y0 - 14, 668, lines.length * 44 + 24, 20); c.fill();
    c.strokeStyle = "rgba(255,225,170,.28)"; c.lineWidth = 2;
    rrOT(26, y0 - 14, 668, lines.length * 44 + 24, 20); c.stroke();
    c.font = "800 35px " + FONT; c.textAlign = "center"; c.textBaseline = "top";
    lines.forEach(function (ln, kk) {
      c.lineJoin = "round"; c.strokeStyle = "rgba(30,18,6,.95)"; c.lineWidth = 9;
      c.strokeText(ln, 360, y0 + kk * 44);
      c.fillStyle = kk % 2 ? "#ffe97a" : "#ffffff";
      c.fillText(ln, 360, y0 + kk * 44);
    });
  }
  c.restore();
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "ong-tu",
    tenMacDinh: "Ông Tư ghi sổ mùa vụ",
    nen: "#79c8f2",
    maVe: MA_VE,
  });
}
