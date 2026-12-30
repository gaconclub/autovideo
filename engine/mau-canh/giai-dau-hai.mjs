// Mẫu cảnh "giai-dau-hai": ĐẠI CHIẾN VÕ ĐÀI 2.5D (nâng cấp 30/12/2026 sau
// phản hồi của Bom: bản cũ người que bé, nền trống, đấm máy móc — quá tệ).
// Võ đài nhiều lớp parallax: giàn đèn + tia spotlight quét, khán đài 4 tầng
// khán giả nhún nhảy + banner + đèn flash máy ảnh, dây đài sau/trước, sàn
// phối cảnh có phản chiếu đấu thủ, bụi sáng. Hai đấu thủ vẽ code chi tiết
// (áo võ, đai, mặt biểu cảm, tóc/băng đầu, đuôi khỉ / sừng rồng) với biên
// đạo thật: lao vào, lấy đà, đấm/đá, đỡ, né, trúng đòn giật người, K.O.
// ngã sàn. Hiệu ứng va chạm: nổ sao, tia lửa, vòng xung, số sát thương bay,
// combo, rung màn hình, zoom giật lúc trúng đòn, bóng dư tốc độ.
// Thanh máu giảm đúng theo từng đòn trúng (có lớp máu trắng tụt chậm).
// CHỮ = tiêu đề ngắn (slam rồi tắt); THẺ = hai đấu thủ "Tên | chiêu thức".
// HÌNH: gioi-thieu | tap-luyen | dau | thang
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#1B1035";
const CHINH = MAU_CHINH || "#FFF6E5";
const NHAN = MAU_NHAN || "#FFC531";
// Đấu thủ trái: nhỏ, nhanh, cam đỏ (kiểu Hầu Khí). Phải: to, lực, xanh ngọc
// (kiểu Dũng Long). Tên/chiêu lấy từ THẺ, hình dáng theo phía.
const DOI = [
  { mau: "#F06423", dam: "#B23A0E", nhat: "#FFB25E", da: "#F6C79B", toc: "#3A2415", kieu: 0, co: 0.96 },
  { mau: "#14919B", dam: "#0B5E66", nhat: "#5FE3D0", da: "#EFB98C", toc: "#14202E", kieu: 1, co: 1.08 },
];
function kep(v, a, b) { return clamp(v, a, b); }
function tron(a, b, u) { return a + (b - a) * u; }
function baoStrike(u) {
  // Đường bao đòn đánh: lấy đà chậm, ra đòn cực nhanh, giữ, thu về.
  if (u < 0.3) return -0.35 * ease(u / 0.3);
  if (u < 0.52) return tron(-0.35, 1, Easing.easeOutCubic((u - 0.3) / 0.22));
  if (u < 0.68) return 1;
  return 1 - ease((u - 0.68) / 0.32);
}

// ---------- Đấu thủ ----------
// Tu thế là bộ số, nội suy được: nghieng (rad), ngoi (hạ thấp 0..1),
// tayTruoc/taySau: [góc vai, góc khuỷu] (0 = buông xuống, + = vung về trước),
// chanTruoc/chanSau: [góc hông, góc gối], dauNghieng, nhay (px nảy lên).
const THE_THU = { nghieng: 0.16, ngoi: 0.32, tayTruoc: [0.95, 1.55], taySau: [0.45, 1.9],
  chanTruoc: [0.55, 0.75], chanSau: [-0.62, 0.35], dauNghieng: 0.1, nhay: 0 };
const THE_DAM = { nghieng: 0.52, ngoi: 0.42, tayTruoc: [1.62, 0.06], taySau: [-0.55, 0.9],
  chanTruoc: [0.85, 0.95], chanSau: [-0.95, 0.12], dauNghieng: 0.22, nhay: 0 };
const THE_DA = { nghieng: -0.38, ngoi: 0.18, tayTruoc: [-0.7, 0.7], taySau: [0.9, 1.3],
  chanTruoc: [1.72, 0.05], chanSau: [-0.12, 0.28], dauNghieng: -0.15, nhay: 26 };
const THE_DO = { nghieng: 0.05, ngoi: 0.5, tayTruoc: [1.15, 2.25], taySau: [0.8, 2.3],
  chanTruoc: [0.7, 0.95], chanSau: [-0.7, 0.5], dauNghieng: 0.3, nhay: 0 };
const THE_NE = { nghieng: -0.55, ngoi: 0.78, tayTruoc: [0.5, 1.7], taySau: [-0.4, 1.2],
  chanTruoc: [1.05, 1.5], chanSau: [-0.85, 0.9], dauNghieng: -0.35, nhay: 0 };
const THE_TRUNG = { nghieng: -0.62, ngoi: 0.3, tayTruoc: [-0.9, 0.5], taySau: [-1.25, 0.35],
  chanTruoc: [0.35, 0.5], chanSau: [-0.45, 0.7], dauNghieng: -0.65, nhay: 14 };
const THE_THANG = { nghieng: -0.06, ngoi: 0.08, tayTruoc: [2.85, 0.25], taySau: [-2.75, 0.3],
  chanTruoc: [0.4, 0.45], chanSau: [-0.42, 0.4], dauNghieng: -0.12, nhay: 0 };
const THE_DUNG = { nghieng: 0.03, ngoi: 0.1, tayTruoc: [0.55, 2.15], taySau: [-0.5, 2.1],
  chanTruoc: [0.42, 0.4], chanSau: [-0.45, 0.35], dauNghieng: 0, nhay: 0 };
function tronThe(a, b, u) {
  const r = {};
  for (const k in a) {
    if (Array.isArray(a[k])) r[k] = [tron(a[k][0], b[k][0], u), tron(a[k][1], b[k][1], u)];
    else r[k] = tron(a[k], b[k], u);
  }
  return r;
}
// Vẽ một đấu thủ. (x, ySan) = điểm giữa hai chân trên sàn. cao = chiều cao px.
// o: {huong, doi, the, lt, alpha, flash (0..1 trắng lúc trúng), mat:
//     "du"|"het"|"dau"|"cuoi"|"thuong", nga (0..1 ngã sàn), bong (bóng dư)}
function veDauThu(x, ySan, cao, o) {
  const d = DOI[o.doi], huong = o.huong, the = o.the;
  const alpha = o.alpha == null ? 1 : o.alpha;
  const nga = o.nga || 0;
  const nhun = Math.sin(o.lt * 7 + o.doi * 2.4) * cao * 0.008;
  const y = ySan - (the.nhay || 0) - Math.abs(nhun);
  c.save();
  c.globalAlpha *= alpha;
  // Bóng đổ sàn.
  c.fillStyle = "rgba(0,0,0,0.42)";
  c.beginPath();
  c.ellipse(x, ySan + cao * 0.018, cao * (0.30 + nga * 0.34), cao * 0.045, 0, 0, Math.PI * 2);
  c.fill();
  c.translate(x, y);
  if (nga > 0) { c.rotate(-huong * nga * 1.42); c.translate(0, -nga * cao * 0.06); }
  c.scale(huong, 1);
  const S = cao / 100; // đơn vị: 1 = 1% chiều cao
  const hongY = -46 * S + the.ngoi * 9 * S;
  const vaiY = hongY - 30 * S;
  const nghieng = the.nghieng;
  const vaiX = Math.sin(nghieng) * 30 * S;
  const dauR = 10.5 * S;
  const dauX = vaiX + Math.sin(nghieng + the.dauNghieng) * 13 * S;
  const dauY = vaiY - Math.cos(nghieng) * 12 * S - dauR * 0.72;
  function khop(x0, y0, goc, dai) {
    return [x0 + Math.sin(goc) * dai, y0 + Math.cos(goc) * dai];
  }
  function chi(x0, y0, g1, d1, g2, d2, mauTren, mauDuoi, day) {
    const k = khop(x0, y0, g1, d1), e = khop(k[0], k[1], g1 - g2, d2);
    c.lineCap = "round";
    c.strokeStyle = mauTren; c.lineWidth = day;
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(k[0], k[1]); c.stroke();
    c.strokeStyle = mauDuoi; c.lineWidth = day * 0.82;
    c.beginPath(); c.moveTo(k[0], k[1]); c.lineTo(e[0], e[1]); c.stroke();
    return e;
  }
  const flash = o.flash || 0;
  const mauAo = flash > 0.4 ? "#FFFFFF" : d.mau;
  const mauDam = flash > 0.4 ? "#FFE9D6" : d.dam;
  const mauDa = flash > 0.4 ? "#FFFFFF" : d.da;
  const mauQuan = flash > 0.4 ? "#FFF3E0" : phaMau(d.dam, "#1A1426", 0.45);
  // Đuôi khỉ (đấu thủ trái) uốn theo nhịp.
  if (d.kieu === 0 && nga < 0.6) {
    c.strokeStyle = mauDam; c.lineWidth = 4.6 * S; c.lineCap = "round";
    c.beginPath(); c.moveTo(-6 * S, hongY + 2 * S);
    c.bezierCurveTo(-26 * S, hongY - 4 * S + Math.sin(o.lt * 5) * 3 * S,
      -34 * S, hongY - 26 * S, -22 * S + Math.sin(o.lt * 6.2) * 5 * S, hongY - 40 * S);
    c.stroke();
  }
  // Chân sau, tay sau (vẽ trước, tối hơn).
  const chanSauE = chi(-3 * S, hongY, the.chanSau[0], 25 * S, the.chanSau[1], 24 * S,
    mauQuan, mauQuan, 10.5 * S);
  chi(vaiX - 4 * S, vaiY + 4 * S, the.taySau[0], 19 * S, the.taySau[1], 18 * S,
    mauDam, mauDa, 9 * S);
  // Thân áo võ: hình thang nghiêng theo thế, có vạt chéo + đai.
  c.save();
  c.translate(0, hongY); c.rotate(nghieng * 0.82);
  const gAo = c.createLinearGradient(-14 * S, -34 * S, 16 * S, 6 * S);
  gAo.addColorStop(0, d.nhat); gAo.addColorStop(0.45, mauAo); gAo.addColorStop(1, mauDam);
  c.fillStyle = gAo;
  c.beginPath();
  c.moveTo(-11.5 * S, -31 * S); c.lineTo(11.5 * S, -31 * S);
  c.lineTo(16 * S, 8 * S); c.lineTo(-15 * S, 8 * S); c.closePath(); c.fill();
  // Vạt áo chéo + cổ chữ V.
  c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 3.4 * S;
  c.beginPath(); c.moveTo(-7 * S, -31 * S); c.lineTo(9 * S, -6 * S); c.stroke();
  c.beginPath(); c.moveTo(7 * S, -31 * S); c.lineTo(1 * S, -17 * S); c.stroke();
  c.fillStyle = mauDa;
  c.beginPath(); c.moveTo(-4 * S, -31 * S); c.lineTo(5 * S, -31 * S); c.lineTo(1 * S, -18 * S);
  c.closePath(); c.fill();
  // Đai + nút thắt + hai dải bay.
  c.fillStyle = "#20142E"; c.fillRect(-16 * S, 1 * S, 33 * S, 7.5 * S);
  c.fillStyle = NHAN; c.fillRect(-16 * S, 1 * S, 33 * S, 2.2 * S);
  const bay = Math.sin(o.lt * 6 + o.doi * 3) * 4 * S;
  c.strokeStyle = "#20142E"; c.lineWidth = 5 * S; c.lineCap = "round";
  c.beginPath(); c.moveTo(6 * S, 8 * S);
  c.quadraticCurveTo(14 * S, 16 * S + bay, 10 * S, 27 * S + bay); c.stroke();
  c.beginPath(); c.moveTo(1 * S, 8 * S);
  c.quadraticCurveTo(4 * S, 17 * S - bay, -1 * S, 26 * S - bay); c.stroke();
  // Giáp vai rồng (đấu thủ phải).
  if (d.kieu === 1) {
    c.fillStyle = mauDam;
    c.beginPath(); c.ellipse(12 * S, -29 * S, 10 * S, 7.5 * S, 0.4, 0, Math.PI * 2); c.fill();
    c.fillStyle = NHAN;
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo((6 + i * 6) * S, -34 * S); c.lineTo((9 + i * 6) * S, -42 * S);
      c.lineTo((12 + i * 6) * S, -33 * S); c.closePath(); c.fill();
    }
  }
  c.restore();
  // Chân trước + bàn chân.
  const chanTruocE = chi(4 * S, hongY, the.chanTruoc[0], 25 * S, the.chanTruoc[1], 24 * S,
    mauQuan, mauQuan, 10 * S);
  [chanSauE, chanTruocE].forEach(function (e) {
    c.fillStyle = mauDa;
    c.beginPath(); c.ellipse(e[0] + 4 * S, e[1] + 1.5 * S, 7.5 * S, 3.4 * S, 0, 0, Math.PI * 2);
    c.fill();
  });
  // Tay trước + nắm đấm (điểm va chạm trả về).
  const damE = chi(vaiX + 5 * S, vaiY + 4 * S, the.tayTruoc[0], 20 * S, the.tayTruoc[1], 19 * S,
    mauAo, mauDa, 8.4 * S);
  c.fillStyle = mauDa;
  c.beginPath(); c.arc(damE[0], damE[1], 5.1 * S, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "rgba(90,45,20,0.55)"; c.lineWidth = 1.8 * S;
  for (let i = -1; i <= 1; i++) {
    c.beginPath();
    c.moveTo(damE[0] + i * 3.4 * S, damE[1] - 4.6 * S);
    c.lineTo(damE[0] + i * 3.4 * S, damE[1] + 1 * S); c.stroke();
  }
  // Đầu: tai, mặt, tóc/băng đầu, biểu cảm.
  if (d.kieu === 0) { // tai khỉ
    c.fillStyle = mauDa;
    c.beginPath(); c.arc(dauX - dauR * 0.92, dauY, dauR * 0.42, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(dauX + dauR * 0.55, dauY - dauR * 0.25, dauR * 0.34, 0, Math.PI * 2); c.fill();
  }
  const gDau = c.createRadialGradient(dauX - dauR * 0.4, dauY - dauR * 0.5, dauR * 0.2,
    dauX, dauY, dauR * 1.25);
  gDau.addColorStop(0, flash > 0.4 ? "#FFFFFF" : phaMau(d.da, "#FFFFFF", 0.35));
  gDau.addColorStop(1, mauDa);
  c.fillStyle = gDau;
  c.beginPath(); c.arc(dauX, dauY, dauR, 0, Math.PI * 2); c.fill();
  // Tóc: khỉ dựng nhọn / rồng vuốt ngược + sừng.
  c.fillStyle = flash > 0.4 ? "#FFFFFF" : d.toc;
  if (d.kieu === 0) {
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * (1.08 + i * 0.17);
      const bx = dauX + Math.cos(a) * dauR * 0.92, by = dauY + Math.sin(a) * dauR * 0.92;
      c.beginPath();
      c.moveTo(bx - dauR * 0.22, by);
      c.lineTo(bx + Math.cos(a) * dauR * 0.62, by + Math.sin(a) * dauR * 0.62 - dauR * 0.18);
      c.lineTo(bx + dauR * 0.3, by + dauR * 0.12); c.closePath(); c.fill();
    }
  } else {
    c.beginPath();
    c.arc(dauX - dauR * 0.12, dauY - dauR * 0.28, dauR * 0.98, Math.PI * 0.95, Math.PI * 2.02);
    c.quadraticCurveTo(dauX + dauR * 0.4, dauY - dauR * 0.52, dauX - dauR * 1.05, dauY - dauR * 0.05);
    c.closePath(); c.fill();
    c.fillStyle = NHAN; // sừng rồng
    c.beginPath();
    c.moveTo(dauX - dauR * 0.55, dauY - dauR * 0.95);
    c.quadraticCurveTo(dauX - dauR * 1.15, dauY - dauR * 1.55, dauX - dauR * 0.72, dauY - dauR * 1.78);
    c.quadraticCurveTo(dauX - dauR * 0.42, dauY - dauR * 1.3, dauX - dauR * 0.18, dauY - dauR * 1.02);
    c.closePath(); c.fill();
  }
  // Băng đầu + dải bay sau.
  c.fillStyle = mauAo;
  c.save(); c.translate(dauX, dauY - dauR * 0.52); c.rotate(the.dauNghieng * 0.4);
  c.fillRect(-dauR * 1.02, -dauR * 0.24, dauR * 2.04, dauR * 0.46);
  c.fillStyle = "rgba(255,255,255,0.9)";
  c.beginPath(); c.arc(dauR * 0.42, 0, dauR * 0.17, 0, Math.PI * 2); c.fill();
  c.restore();
  const bay2 = Math.sin(o.lt * 7.5 + o.doi * 2) * dauR * 0.22;
  c.strokeStyle = mauAo; c.lineWidth = dauR * 0.3; c.lineCap = "round";
  c.beginPath(); c.moveTo(dauX - dauR * 0.95, dauY - dauR * 0.5);
  c.quadraticCurveTo(dauX - dauR * 1.9, dauY - dauR * 0.25 + bay2,
    dauX - dauR * 2.5, dauY + dauR * 0.35 + bay2 * 1.6); c.stroke();
  // Mặt.
  const mat = o.mat || "du";
  const matX = dauX + dauR * 0.42, matY = dauY + dauR * 0.02;
  c.strokeStyle = "#241610"; c.fillStyle = "#241610"; c.lineCap = "round";
  if (mat === "dau") { // mắt X X
    c.lineWidth = 2.6 * S;
    [-0.05, 0.62].forEach(function (dx) {
      const ex = dauX + dx * dauR;
      c.beginPath();
      c.moveTo(ex - dauR * 0.16, matY - dauR * 0.16); c.lineTo(ex + dauR * 0.16, matY + dauR * 0.16);
      c.moveTo(ex + dauR * 0.16, matY - dauR * 0.16); c.lineTo(ex - dauR * 0.16, matY + dauR * 0.16);
      c.stroke();
    });
  } else {
    const chop = (o.lt % 3.1) > 3.0 ? 0.15 : 1;
    c.beginPath();
    c.ellipse(matX, matY, dauR * 0.13, dauR * 0.19 * chop, 0, 0, Math.PI * 2); c.fill();
    c.beginPath();
    c.ellipse(dauX - dauR * 0.18, matY, dauR * 0.1, dauR * 0.15 * chop, 0, 0, Math.PI * 2); c.fill();
    c.lineWidth = 3 * S; // mày xếch dữ
    c.beginPath();
    c.moveTo(matX - dauR * 0.3, matY - dauR * 0.52);
    c.lineTo(matX + dauR * 0.26, matY - dauR * (mat === "het" ? 0.3 : 0.42)); c.stroke();
  }
  // Miệng: hét khi ra đòn, nghiến khi trúng, cười khi thắng.
  if (mat === "het") {
    c.fillStyle = "#6E2418";
    c.beginPath();
    c.ellipse(dauX + dauR * 0.45, dauY + dauR * 0.52, dauR * 0.3, dauR * 0.36, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#FFFFFF";
    c.fillRect(dauX + dauR * 0.22, dauY + dauR * 0.2, dauR * 0.46, dauR * 0.16);
  } else if (mat === "cuoi") {
    c.lineWidth = 3.2 * S; c.beginPath();
    c.arc(dauX + dauR * 0.3, dauY + dauR * 0.34, dauR * 0.42, 0.15 * Math.PI, 0.8 * Math.PI);
    c.stroke();
  } else {
    c.lineWidth = 3 * S; c.beginPath();
    c.moveTo(dauX + dauR * 0.08, dauY + dauR * 0.58);
    c.lineTo(dauX + dauR * 0.72, dauY + dauR * (mat === "thuong" ? 0.44 : 0.56)); c.stroke();
    if (mat === "thuong") { // nghiến răng
      c.lineWidth = 1.7 * S;
      for (let i = 0; i < 3; i++) {
        c.beginPath();
        c.moveTo(dauX + dauR * (0.24 + i * 0.18), dauY + dauR * 0.5);
        c.lineTo(dauX + dauR * (0.24 + i * 0.18), dauY + dauR * 0.62); c.stroke();
      }
    }
  }
  c.restore();
  // Điểm nắm đấm / bàn chân đá theo tọa độ màn hình (cho hiệu ứng va chạm).
  const diemDam = [x + huong * damE[0], y + damE[1]];
  const diemDa = [x + huong * chanTruocE[0], y + chanTruocE[1]];
  return { dam: diemDam, da: diemDa, dau: [x + huong * dauX, y + dauY] };
}

// ---------- Võ đài 2.5D nhiều lớp ----------
function veKhanDai(lt, alpha, camX, sanY) {
  // 4 tầng khán giả: đầu tròn nhún lệch pha + vài cánh tay vẫy.
  const mauAo = ["#E4572E", "#2A9D8F", "#FFC531", "#4361EE", "#F15BB5", "#EDE0D4", "#7FB069"];
  const mauDaK = ["#F2C49B", "#D99E6A", "#B97A4A", "#8A5A33"];
  for (let tang = 0; tang < 4; tang++) {
    const yTang = st.H * 0.235 + tang * st.H * 0.062;
    const r = st.W * (0.016 + tang * 0.0022);
    const buoc = r * 3.35;
    const lech = camX * (0.25 + tang * 0.16);
    c.save(); c.globalAlpha *= alpha * (0.55 + tang * 0.13);
    c.fillStyle = phaMau(NEN, "#000000", 0.35 - tang * 0.05);
    c.fillRect(-40, yTang + r * 1.1, st.W + 80, st.H * 0.05);
    for (let x = -buoc; x < st.W + buoc; x += buoc) {
      const i = Math.round(x / buoc) + tang * 57;
      const nhun = Math.abs(Math.sin(lt * (3.2 + bam(i) * 2.4) + i * 1.7)) * r * 0.85;
      const px = x + lech + (bam(i * 3) - 0.5) * r;
      const py = yTang - nhun;
      c.fillStyle = mauAo[Math.floor(bam(i * 7) * mauAo.length)];
      c.beginPath(); c.ellipse(px, py + r * 1.25, r * 1.05, r * 0.95, 0, Math.PI, 0); c.fill();
      c.fillStyle = mauDaK[Math.floor(bam(i * 11) * mauDaK.length)];
      c.beginPath(); c.arc(px, py, r * 0.78, 0, Math.PI * 2); c.fill();
      if (bam(i * 13) > 0.72) { // tay vẫy
        c.strokeStyle = mauDaK[Math.floor(bam(i * 11) * mauDaK.length)];
        c.lineWidth = r * 0.42; c.lineCap = "round";
        const v = Math.sin(lt * 6 + i) * r * 0.7;
        c.beginPath(); c.moveTo(px + r * 0.8, py + r * 0.9);
        c.lineTo(px + r * 1.5 + v, py - r * 1.1); c.stroke();
      }
      if (bam(i * 17 + Math.floor(lt * 2.2)) > 0.965) { // flash máy ảnh
        quangSang(px, py - r, r * 4.2, "#FFFFFF", 0.85);
      }
    }
    c.restore();
  }
  // Banner hai đội treo trên khán đài.
  [[0.16, DOI[0].mau], [0.84, DOI[1].mau]].forEach(function (b, bi) {
    const bx = st.W * b[0] + camX * 0.4, by = st.H * 0.205;
    const song = Math.sin(lt * 2.6 + bi * 2) * 8;
    c.save(); c.globalAlpha *= alpha * 0.95;
    c.fillStyle = b[1];
    c.beginPath();
    c.moveTo(bx - st.W * 0.13, by);
    c.quadraticCurveTo(bx, by + 16 + song, bx + st.W * 0.13, by);
    c.lineTo(bx + st.W * 0.13, by + st.H * 0.045 + song * 0.4);
    c.quadraticCurveTo(bx, by + st.H * 0.045 + 18, bx - st.W * 0.13, by + st.H * 0.045);
    c.closePath(); c.fill();
    c.fillStyle = "rgba(255,255,255,0.92)";
    bieuTuong("tia", bx, by + st.H * 0.024, st.W * 0.02, "#FFFFFF", 0.95, lt);
    c.restore();
  });
}
function veGianDen(lt, alpha, camX) {
  // Giàn truss trên cùng + 4 đèn + tia spotlight quét chéo xuống sàn.
  c.save(); c.globalAlpha *= alpha;
  c.fillStyle = "#120A24"; c.fillRect(-20, 0, st.W + 40, st.H * 0.045);
  c.strokeStyle = "rgba(255,255,255,0.22)"; c.lineWidth = 3;
  for (let x = 0; x < st.W; x += 72) {
    c.beginPath(); c.moveTo(x, st.H * 0.045); c.lineTo(x + 72, 0); c.stroke();
  }
  for (let i = 0; i < 4; i++) {
    const lx = st.W * (0.14 + i * 0.24) + camX * 0.15;
    const ly = st.H * 0.052;
    const dichX = st.W * (0.3 + (i % 2) * 0.4) + Math.sin(lt * 0.9 + i * 1.9) * st.W * 0.13;
    const g = c.createLinearGradient(lx, ly, dichX, st.H * 0.78);
    const mauTia = i % 2 ? "255,197,49" : "140,220,255";
    g.addColorStop(0, "rgba(" + mauTia + ",0.34)");
    g.addColorStop(1, "rgba(" + mauTia + ",0)");
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(lx - 16, ly); c.lineTo(lx + 16, ly);
    c.lineTo(dichX + st.W * 0.17, st.H * 0.8);
    c.lineTo(dichX - st.W * 0.17, st.H * 0.8);
    c.closePath(); c.fill();
    quangSang(lx, ly, 66, i % 2 ? NHAN : "#BDEBFF", 0.95);
    c.fillStyle = "#FFF7E0";
    c.beginPath(); c.arc(lx, ly, 13, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}
function veSanDai(lt, alpha, camX, sanY) {
  // Sàn phối cảnh: mặt đài hình thang, ván dọc hội tụ, vòng tròn trung tâm,
  // mép đài phát sáng. Phản chiếu vẽ riêng sau đấu thủ (clip theo sàn).
  const yTren = sanY - st.H * 0.055, yDuoi = st.H * 1.02;
  const xTrenL = st.W * 0.06 + camX * 0.5, xTrenR = st.W * 0.94 + camX * 0.5;
  const xDuoiL = -st.W * 0.22 + camX, xDuoiR = st.W * 1.22 + camX;
  c.save(); c.globalAlpha *= alpha;
  const g = c.createLinearGradient(0, yTren, 0, yDuoi);
  g.addColorStop(0, phaMau(NEN, "#6B4A8F", 0.55));
  g.addColorStop(0.5, phaMau(NEN, "#3D2A63", 0.5));
  g.addColorStop(1, "#140B28");
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(xTrenL, yTren); c.lineTo(xTrenR, yTren);
  c.lineTo(xDuoiR, yDuoi); c.lineTo(xDuoiL, yDuoi); c.closePath(); c.fill();
  // Ván sàn hội tụ về điểm tụ.
  c.strokeStyle = "rgba(255,255,255,0.13)"; c.lineWidth = 3;
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    c.beginPath();
    c.moveTo(tron(xTrenL, xTrenR, u), yTren);
    c.lineTo(tron(xDuoiL, xDuoiR, u), yDuoi); c.stroke();
  }
  for (let i = 1; i <= 4; i++) {
    const u = i / 5, y = tron(yTren, yDuoi, u * u);
    c.beginPath();
    c.moveTo(tron(xTrenL, xDuoiL, u * u), y);
    c.lineTo(tron(xTrenR, xDuoiR, u * u), y); c.stroke();
  }
  // Vòng tròn trung tâm + ngôi sao.
  c.strokeStyle = mauMo(NHAN, 0.85); c.lineWidth = 7;
  c.beginPath();
  c.ellipse(st.W / 2 + camX * 0.7, sanY + st.H * 0.035, st.W * 0.34, st.H * 0.052, 0, 0, Math.PI * 2);
  c.stroke();
  c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 3;
  c.beginPath();
  c.ellipse(st.W / 2 + camX * 0.7, sanY + st.H * 0.035, st.W * 0.27, st.H * 0.04, 0, 0, Math.PI * 2);
  c.stroke();
  bieuTuong("sao", st.W / 2 + camX * 0.7, sanY + st.H * 0.035, st.W * 0.045,
    mauMo(NHAN, 0.5), 0.8, lt);
  // Mép đài sáng.
  c.strokeStyle = NHAN; c.lineWidth = 6;
  c.beginPath(); c.moveTo(xTrenL, yTren); c.lineTo(xTrenR, yTren); c.stroke();
  c.restore();
  return { yTren: yTren, yDuoi: yDuoi, xTrenL: xTrenL, xTrenR: xTrenR, xDuoiL: xDuoiL, xDuoiR: xDuoiR };
}
function veDayDai(alpha, camX, sanY, truoc) {
  // Cột góc + 3 dây đài. Lớp trước to, mờ, ở đáy khung (parallax gần).
  const yGoc = truoc ? st.H * 0.985 : sanY - st.H * 0.16;
  const xL = truoc ? -st.W * 0.04 + camX * 1.5 : st.W * 0.055 + camX * 0.5;
  const xR = truoc ? st.W * 1.04 + camX * 1.5 : st.W * 0.945 + camX * 0.5;
  const day = truoc ? 15 : 6;
  c.save(); c.globalAlpha *= alpha * (truoc ? 0.92 : 1);
  [DOI[0].mau, "#F5F0E6", DOI[1].mau].forEach(function (mau, i) {
    const y = yGoc - i * (truoc ? st.H * 0.052 : st.H * 0.045);
    c.strokeStyle = mau; c.lineWidth = day; c.lineCap = "round";
    c.beginPath(); c.moveTo(xL, y);
    c.quadraticCurveTo(st.W / 2 + camX, y + (truoc ? 26 : 15), xR, y); c.stroke();
  });
  [[xL, DOI[0].dam], [xR, DOI[1].dam]].forEach(function (cot) {
    c.fillStyle = cot[1];
    const wCot = truoc ? 44 : 30;
    c.fillRect(cot[0] - wCot / 2, yGoc - st.H * (truoc ? 0.19 : 0.15), wCot, st.H * (truoc ? 0.2 : 0.16));
    c.fillStyle = NHAN;
    c.beginPath(); c.arc(cot[0], yGoc - st.H * (truoc ? 0.19 : 0.15), wCot * 0.42, 0, Math.PI * 2); c.fill();
  });
  c.restore();
}

// ---------- Hiệu ứng va chạm ----------
function veVaCham(x, y, u, alpha, mau, lon) {
  // u: 0..1 từ lúc chạm. Nổ sao + tia lửa + vòng xung + lõi trắng.
  if (u < 0 || u > 1) return;
  const R = (lon ? 210 : 145) * (0.35 + ease(u) * 0.85);
  c.save(); c.globalAlpha *= alpha;
  quangSang(x, y, R * 1.7, mau, (1 - u) * 0.95);
  // Sao nổ nhiều cánh xoay.
  c.save(); c.translate(x, y); c.rotate(u * 0.7);
  c.fillStyle = mau; c.globalAlpha = alpha * (1 - u * 0.75);
  c.beginPath();
  for (let i = 0; i < 24; i++) {
    const rr = i % 2 ? R * 0.42 : R * (0.85 + bam(i * 3) * 0.4);
    const a = i / 24 * Math.PI * 2;
    c[i ? "lineTo" : "moveTo"](Math.cos(a) * rr, Math.sin(a) * rr);
  }
  c.closePath(); c.fill();
  c.fillStyle = "#FFFFFF";
  c.beginPath();
  for (let i = 0; i < 16; i++) {
    const rr = i % 2 ? R * 0.2 : R * 0.52;
    const a = i / 16 * Math.PI * 2 + 0.2;
    c[i ? "lineTo" : "moveTo"](Math.cos(a) * rr, Math.sin(a) * rr);
  }
  c.closePath(); c.fill();
  c.restore();
  // Tia lửa văng + vệt tốc độ.
  for (let i = 0; i < 18; i++) {
    const a = bam(i * 7 + 1) * Math.PI * 2;
    const d0 = R * (0.5 + u * (0.9 + bam(i) * 0.9));
    const d1 = d0 + 34 + bam(i * 5) * 58;
    duongKe(x + Math.cos(a) * d0, y + Math.sin(a) * d0,
      x + Math.cos(a) * d1, y + Math.sin(a) * d1,
      i % 3 ? NHAN : "#FFFFFF", 6.5, alpha * (1 - u));
    hinhTron(x + Math.cos(a) * d1, y + Math.sin(a) * d1, 5.5 * (1 - u) + 1.5,
      i % 2 ? mau : NHAN, alpha * (1 - u));
  }
  // Vòng xung.
  c.strokeStyle = "#FFFFFF"; c.lineWidth = 7 * (1 - u) + 1.5;
  c.globalAlpha = alpha * (1 - u) * 0.9;
  c.beginPath(); c.arc(x, y, R * (0.55 + u * 1.15), 0, Math.PI * 2); c.stroke();
  c.restore();
}
function veSoSatThuong(x, y, u, so, alpha, mau) {
  if (u < 0 || u > 1) return;
  const p = easeBack(kep(u * 2.6, 0, 1));
  const yy = y - ease(u) * 150;
  c.save();
  c.translate(x, yy); c.rotate(-0.09); c.scale(p, p);
  st.drawText("-" + so, 0, 0, { size: 76, weight: 800, family: FONT, color: mau,
    align: "center", baseline: "middle", alpha: alpha * (1 - u * u) });
  st.drawText("-" + so, 0, -4, { size: 76, weight: 800, family: FONT, color: "#FFFFFF",
    align: "center", baseline: "middle", alpha: alpha * (1 - u * u) * 0.92 });
  c.restore();
}
function veDuongTocDo(x, y, huong, u, alpha, mau) {
  // Vệt gió khi ra đòn / lao tới.
  if (u <= 0) return;
  for (let i = 0; i < 7; i++) {
    const dy = (i - 3) * 30 + (bam(i * 9) - 0.5) * 22;
    const dai = (90 + bam(i * 4) * 150) * u;
    duongKe(x - huong * dai, y + dy, x - huong * 12, y + dy * 0.82,
      i % 2 ? "#FFFFFF" : mau, 5.5, alpha * 0.55 * u);
  }
}

// ---------- HUD: tên, thanh máu, hiệp, combo ----------
function veThanhMauDau(x, y, w, phan, phanTrang, mau, alpha, dao) {
  // Thanh máu nghiêng kiểu game đối kháng, chia vạch, lớp trắng tụt chậm.
  const h = 34, xien = 22;
  function duong(p) {
    const ww = w * kep(p, 0, 1);
    c.beginPath();
    if (dao) {
      c.moveTo(x + w - ww + xien * (1 - kep(p, 0, 1)), y);
      c.lineTo(x + w + xien, y); c.lineTo(x + w, y + h);
      c.lineTo(x + w - ww, y + h);
    } else {
      c.moveTo(x, y); c.lineTo(x + ww, y);
      c.lineTo(x + ww - xien * kep(p, 0, 1), y + h); c.lineTo(x - xien, y + h);
    }
    c.closePath();
  }
  c.save(); c.globalAlpha *= alpha;
  c.fillStyle = "rgba(8,5,20,0.78)";
  c.beginPath();
  c.moveTo(x - xien - 5, y - 5); c.lineTo(x + w + xien + 5, y - 5);
  c.lineTo(x + w + 5, y + h + 5); c.lineTo(x - 5, y + h + 5); c.closePath(); c.fill();
  c.fillStyle = "#3A2438"; duong(1); c.fill();
  if (phanTrang > phan) { c.fillStyle = "#FFFFFF"; duong(phanTrang); c.fill(); }
  const g = c.createLinearGradient(0, y, 0, y + h);
  const mauMau = phan < 0.28 ? "#FF3B30" : phan < 0.55 ? "#FF9500" : "#FFD60A";
  g.addColorStop(0, "#FFF7C2"); g.addColorStop(0.5, mauMau); g.addColorStop(1, phaMau(mauMau, mau, 0.38));
  c.fillStyle = g; duong(phan); c.fill();
  c.strokeStyle = "rgba(0,0,0,0.4)"; c.lineWidth = 3;
  for (let i = 1; i < 10; i++) {
    const vx = x + w * i / 10;
    c.beginPath(); c.moveTo(vx, y + 2); c.lineTo(vx - xien * 0.8, y + h - 2); c.stroke();
  }
  c.restore();
}
function veHUD(canh, idx, lt, alpha, dauThu, mauL, mauR, mauTrangL, mauTrangR) {
  const safe = st.safe;
  const y = safe.y + 6;
  const wBar = safe.w * 0.415;
  const xL = safe.x + 26, xR = safe.x + safe.w - wBar - 26;
  [[xL, dauThu[0], DOI[0], mauL, mauTrangL, false],
   [xR, dauThu[1], DOI[1], mauR, mauTrangR, true]].forEach(function (m) {
    const dao = m[5];
    // Bảng tên nghiêng.
    c.save(); c.globalAlpha *= alpha;
    c.fillStyle = m[2].dam;
    c.beginPath();
    const x0 = dao ? m[0] - 6 : m[0] - 30;
    c.moveTo(x0 + 24, y); c.lineTo(x0 + wBar + 42, y);
    c.lineTo(x0 + wBar + 18, y + 52); c.lineTo(x0, y + 52); c.closePath(); c.fill();
    c.fillStyle = m[2].mau; c.fillRect(x0, y + 46, wBar + 42, 6);
    c.restore();
    st.drawText(m[1].ten.toUpperCase(), dao ? m[0] + wBar + 8 : m[0] - 8, y + 8, {
      size: chonCo(m[1].ten, 40, 28, 800, wBar - 16, 1), weight: 800, family: FONT,
      color: "#FFFFFF", align: dao ? "right" : "left", baseline: "top",
      alpha: alpha, maxWidth: wBar - 16,
    });
    veThanhMauDau(m[0], y + 60, wBar, m[3], m[4], m[2].mau, alpha, dao);
    if (m[1].chieu) st.drawText(m[1].chieu, dao ? m[0] + wBar : m[0], y + 104, {
      size: 27, weight: 600, family: FONT, color: mauMo("#FFFFFF", 0.88),
      align: dao ? "right" : "left", baseline: "top", alpha: alpha, maxWidth: wBar,
    });
  });
  // Đồng hồ hiệp ở giữa.
  const cx = safe.x + safe.w / 2;
  hinhTron(cx, y + 52, 52, "#160D2E", alpha);
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = NHAN; c.lineWidth = 5;
  c.beginPath(); c.arc(cx, y + 52, 52, 0, Math.PI * 2); c.stroke(); c.restore();
  const conLai = Math.max(0, Math.ceil((canh.thoiLuong || 4) - lt));
  st.drawText(String(59 - Math.min(59, idx * 7 + Math.floor(lt))), cx, y + 40, {
    size: 44, weight: 800, family: FONT, color: "#FFFFFF",
    align: "center", baseline: "middle", alpha: alpha,
  });
  st.drawText("HIỆP " + (1 + Math.floor(idx / 4)), cx, y + 76, {
    size: 21, weight: 800, family: FONT, color: NHAN,
    align: "center", baseline: "middle", alpha: alpha,
  });
}
function veCombo(x, y, so, u, alpha, mau) {
  if (so < 2 || u < 0 || u > 1) return;
  const p = easeBack(kep(u * 3, 0, 1));
  c.save(); c.translate(x, y); c.rotate(-0.07); c.scale(p, p);
  st.drawText(so + " COMBO!", 0, 0, { size: 64, weight: 800, family: FONT,
    color: mau, align: "center", baseline: "middle", alpha: alpha * (1 - u * u * 0.6) });
  st.drawText(so + " COMBO!", 0, -4, { size: 64, weight: 800, family: FONT,
    color: "#FFFFFF", align: "center", baseline: "middle", alpha: alpha * (1 - u * u * 0.6) });
  c.restore();
}
function veTieuDeSlam(chu, lt, alpha, y) {
  if (!chu || lt > 1.25) return;
  const p = easeBack(kep(lt / 0.34, 0, 1));
  const mo = lt > 0.85 ? 1 - (lt - 0.85) / 0.4 : 1;
  c.save();
  c.translate(st.W / 2, y); c.rotate(-0.025); c.scale(p, p);
  const co = chonCo(chu, 92, 44, 800, st.safe.w, 2);
  const dong = ngatDong(chu, co, 800, st.safe.w, 2);
  dong.forEach(function (d, i) {
    const yy = (i - (dong.length - 1) / 2) * co * 1.14;
    st.drawText(d, 5, yy + 7, { size: co, weight: 800, family: FONT, color: "#160D2E",
      align: "center", baseline: "middle", alpha: alpha * mo, maxWidth: st.safe.w });
    st.drawText(d, 0, yy, { size: co, weight: 800, family: FONT, color: NHAN,
      align: "center", baseline: "middle", alpha: alpha * mo, maxWidth: st.safe.w });
    st.drawText(d, 0, yy - 3, { size: co, weight: 800, family: FONT, color: "#FFFFFF",
      align: "center", baseline: "middle", alpha: alpha * mo * 0.95, maxWidth: st.safe.w });
  });
  c.restore();
}

// ---------- Biên đạo trận đấu ----------
// Mỗi chu kỳ 1,5 giây một đòn: [bên đánh, đòn, phản ứng của bên kia].
const BIEN_DAO = [
  [0, "dam", "trung"], [1, "dam", "do"], [0, "da", "trung"], [1, "da", "ne"],
  [0, "dam", "do"], [0, "dam", "trung"], [1, "dam", "trung"], [0, "da", "ne"],
  [1, "da", "trung"], [0, "dam", "trung"], [1, "dam", "ne"], [0, "da", "trung"],
];
const CHU_KY = 1.5;
function donTai(idx, k) { return BIEN_DAO[(idx * 3 + k) % BIEN_DAO.length]; }
function mauTruocCanh(idx, tong) {
  // Máu đầu cảnh giảm dần theo tiến trình phim (trái thắng dần).
  const p = tong > 1 ? idx / (tong - 1) : 0;
  return [1 - 0.52 * p, 1 - 0.88 * p];
}

function veCanh(canh, idx, lt, alphaGoc) {
  const alpha = kep(alphaGoc * 2.6, 0, 1); // cắt cứng, không mờ chồng cảnh
  const beat = canh.hinh || "gioi-thieu";
  const tong = Math.max(1, CANH.length);
  const dauThu = (canh.the || []).slice(0, 2).map(function (t) {
    const p = tachHai(t); return { ten: p[0] || "Đấu thủ", chieu: p[1] };
  });
  while (dauThu.length < 2) dauThu.push({ ten: "Đấu thủ " + (dauThu.length + 1), chieu: "" });
  const sanY = st.H * (st.isPortrait ? 0.755 : 0.8);
  const cao = (st.isPortrait ? st.H * 0.335 : st.H * 0.52);
  const xBase = [st.W * 0.265, st.W * 0.735];
  const huong = [1, -1];

  // --- Tính trạng thái hai đấu thủ theo beat ---
  let the = [THE_THU, THE_THU], pos = [xBase[0], xBase[1]];
  let mat = ["du", "du"], flash = [0, 0], nga = [0, 0];
  let vaCham = null, combo = null, satThuong = null, rung = 0, zoom = 0;
  let mauDau = mauTruocCanh(idx, tong);
  let mau = [mauDau[0], mauDau[1]], mauTrang = [mauDau[0], mauDau[1]];

  if (beat === "gioi-thieu") {
    const p = ease(kep(lt / 0.65, 0, 1));
    pos = [tron(-st.W * 0.12, xBase[0], p), tron(st.W * 1.12, xBase[1], p)];
    the = [tronThe(THE_DUNG, THE_THU, kep((lt - 0.55) / 0.4, 0, 1)),
           tronThe(THE_DUNG, THE_THU, kep((lt - 0.7) / 0.4, 0, 1))];
    mau = [1, 1]; mauTrang = [1, 1];
    if (lt > 0.9 && lt < 1.15) rung = (1.15 - lt) * 26;
  } else if (beat === "tap-luyen") {
    mau = [1, 1]; mauTrang = [1, 1];
  } else if (beat === "dau") {
    const ltDau = lt + (idx % 2) * 0.75; // lệch pha theo cảnh, cắt cảnh nào cũng khác
    const k = Math.floor(ltDau / CHU_KY);
    const u = (ltDau - k * CHU_KY) / CHU_KY;
    const don = donTai(idx, k);
    const atk = don[0], def = 1 - atk;
    // Máu: trừ các đòn trúng trước chu kỳ này + đòn hiện tại sau điểm chạm.
    mau = [mauDau[0], mauDau[1]]; mauTrang = [mauDau[0], mauDau[1]];
    let comboDem = 0;
    for (let j = 0; j <= k; j++) {
      const dj = donTai(idx, j);
      if (dj[2] !== "trung") { if (j === k) comboDem = 0; continue; }
      const sat = dj[1] === "da" ? 0.075 : 0.055;
      const daCham = j < k || u >= 0.58;
      if (daCham) mau[1 - dj[0]] = Math.max(0.03, mau[1 - dj[0]] - sat);
      const trangCham = j < k || u >= 0.86;
      if (trangCham) mauTrang[1 - dj[0]] = Math.max(0.03, mauTrang[1 - dj[0]] - sat);
      if (j <= k && dj[0] === atk && daCham) comboDem++;
      else if (dj[0] !== atk) comboDem = daCham ? 0 : comboDem;
    }
    // Vị trí: lao vào gần, bị đánh văng ra.
    const lao = u < 0.3 ? ease(u / 0.3) : u < 0.75 ? 1 : 1 - ease((u - 0.75) / 0.25);
    pos[atk] = xBase[atk] + huong[atk] * st.W * 0.085 * lao;
    const vang = don[2] === "trung" && u > 0.58
      ? Math.sin(kep((u - 0.58) / 0.42, 0, 1) * Math.PI) : 0;
    pos[def] = xBase[def] + huong[atk] * st.W * 0.055 * vang
      + (don[2] === "ne" ? huong[atk] * st.W * 0.045 * baoStrike(kep((u - 0.18) / 0.64, 0, 1)) : 0);
    // Thế đánh / đỡ / né / trúng.
    const eDon = baoStrike(kep((u - 0.16) / 0.66, 0, 1));
    the[atk] = tronThe(THE_THU, don[1] === "da" ? THE_DA : THE_DAM, kep(eDon, 0, 1));
    if (eDon < 0) the[atk] = tronThe(THE_THU, THE_NE, -eDon * 0.55);
    mat[atk] = u > 0.4 && u < 0.72 ? "het" : "du";
    const eDef = kep((u - 0.34) / 0.3, 0, 1);
    if (don[2] === "do") the[def] = tronThe(THE_THU, THE_DO, ease(eDef) * (u > 0.82 ? 1 - (u - 0.82) / 0.18 : 1));
    else if (don[2] === "ne") the[def] = tronThe(THE_THU, THE_NE, kep(baoStrike(kep((u - 0.2) / 0.62, 0, 1)), 0, 1));
    else if (u >= 0.58) {
      const eT = Math.sin(kep((u - 0.58) / 0.42, 0, 1) * Math.PI);
      the[def] = tronThe(THE_THU, THE_TRUNG, eT);
      mat[def] = "thuong";
      flash[def] = u < 0.66 ? 1 : 0;
    }
    if (u >= 0.56 && u <= 1) {
      const uV = (u - 0.56) / 0.44;
      const cx = (pos[atk] + pos[def]) / 2 + huong[atk] * st.W * 0.02;
      const cy = sanY - cao * (don[1] === "da" ? 0.82 : 0.74);
      if (don[2] !== "ne") vaCham = { x: cx, y: cy, u: uV,
        mau: don[2] === "do" ? "#7FDBFF" : DOI[atk].nhat, lon: don[1] === "da" };
      rung = don[2] === "trung" ? Math.max(0, 15 * (1 - uV * 2.2)) : 5 * (1 - uV * 2);
      zoom = don[2] === "trung" ? 0.035 * Math.max(0, 1 - uV * 2.4) : 0;
      if (don[2] === "trung") {
        satThuong = { x: pos[def] + huong[atk] * 40, y: cy - 90, u: uV,
          so: don[1] === "da" ? 18 : 12, mau: DOI[atk].mau };
        if (comboDem >= 2) combo = { so: comboDem, u: uV, ben: atk };
      }
    }
  } else if (beat === "thang") {
    mau = [0.42, 0.0]; mauTrang = [0.42, kep(0.16 - lt * 0.1, 0, 0.16)];
    const uDon = kep(lt / 0.85, 0, 1);
    pos[0] = xBase[0] + st.W * 0.1 * ease(kep(uDon / 0.55, 0, 1))
      - st.W * 0.06 * ease(kep((lt - 1.1) / 0.7, 0, 1));
    the[0] = lt < 1.05
      ? tronThe(THE_THU, THE_DA, kep(baoStrike(uDon), 0, 1))
      : tronThe(THE_THU, THE_THANG, ease(kep((lt - 1.05) / 0.45, 0, 1)));
    mat[0] = lt < 1.05 ? "het" : "cuoi";
    if (lt >= 0.52) {
      const uNga = kep((lt - 0.52) / 0.85, 0, 1);
      nga[1] = Easing.easeOutCubic(uNga);
      pos[1] = xBase[1] + st.W * 0.03 * ease(kep(uNga * 2, 0, 1)) - st.W * 0.23 * ease(kep((uNga - 0.35) / 0.65, 0, 1));
      the[1] = tronThe(THE_THU, THE_TRUNG, Math.sin(kep(uNga, 0, 1) * Math.PI) * 0.8 + 0.2);
      mat[1] = "dau";
      flash[1] = lt < 0.62 ? 1 : 0;
    }
    if (lt >= 0.5 && lt <= 1.35) {
      vaCham = { x: st.W * 0.56, y: sanY - cao * 0.8, u: (lt - 0.5) / 0.85,
        mau: DOI[0].nhat, lon: true };
      rung = Math.max(0, 22 * (1 - (lt - 0.5) * 1.8));
      zoom = 0.05 * Math.max(0, 1 - (lt - 0.5) * 1.7);
    }
  }

  // --- Camera: trôi nhẹ + rung + zoom giật lúc trúng đòn ---
  const camX = Math.sin(lt * 0.55 + idx) * 14;
  const rungX = rung ? Math.sin(lt * 91) * rung : 0;
  const rungY = rung ? Math.cos(lt * 113) * rung * 0.7 : 0;
  c.save();
  if (zoom > 0) {
    c.translate(st.W / 2, sanY - cao * 0.55);
    c.scale(1 + zoom, 1 + zoom);
    c.translate(-st.W / 2, -(sanY - cao * 0.55));
  }
  c.translate(rungX, rungY);

  // --- Nền + các lớp xa ---
  const gNen = c.createLinearGradient(0, 0, 0, st.H);
  gNen.addColorStop(0, phaMau(NEN, "#05030F", 0.72));
  gNen.addColorStop(0.45, phaMau(NEN, "#241245", 0.45));
  gNen.addColorStop(1, "#0D0620");
  c.fillStyle = gNen; c.fillRect(-60, -60, st.W + 120, st.H + 120);
  quangSang(st.W / 2, st.H * 0.42, st.W * 0.62, NHAN, alpha * 0.32);
  veKhanDai(lt, alpha, camX, sanY);
  veGianDen(lt, alpha, camX);
  const san = veSanDai(lt, alpha, camX, sanY);
  veDayDai(alpha, camX, sanY, false);
  // Bụi sáng nhẹ (không shadowBlur cho nhanh render).
  c.save();
  for (let i = 0; i < 26; i++) {
    const px = bam(i * 17 + 3) * st.W + Math.sin(lt * 0.6 + i) * 20;
    const py = st.H - ((bam(i * 41 + 7) * st.H + lt * (16 + bam(i) * 26)) % (st.H + 60)) + 30;
    c.globalAlpha = alpha * 0.4 * (0.4 + 0.6 * Math.abs(Math.sin(lt * 1.4 + i * 2)));
    c.fillStyle = "#FFE9B8";
    c.beginPath(); c.arc(px, py, 2 + bam(i * 13) * 3, 0, Math.PI * 2); c.fill();
  }
  c.restore();

  // --- Đấu thủ (kèm phản chiếu sàn + bóng dư khi ra đòn) ---
  function veMot(ben, chiPhanChieu) {
    const o = { huong: huong[ben], doi: ben, the: the[ben], lt: lt,
      alpha: alpha, flash: flash[ben], mat: mat[ben], nga: nga[ben] };
    if (chiPhanChieu) {
      c.save();
      c.beginPath();
      c.moveTo(san.xTrenL, san.yTren); c.lineTo(san.xTrenR, san.yTren);
      c.lineTo(san.xDuoiR, san.yDuoi); c.lineTo(san.xDuoiL, san.yDuoi);
      c.closePath(); c.clip();
      c.translate(0, sanY * 2 + cao * 0.06); c.scale(1, -0.52);
      o.alpha = alpha * 0.30; o.flash = 0;
      veDauThu(pos[ben] + camX * 0.7, sanY, cao * DOI[ben].co, o);
      c.restore();
      return null;
    }
    return veDauThu(pos[ben] + camX * 0.7, sanY, cao * DOI[ben].co, o);
  }
  if (beat === "tap-luyen") {
    // Trái đấm cọc gỗ, phải đá bao cát treo: luyện công hai phía.
    const chuKyDam = (lt % 0.46) / 0.46;
    const eDam = baoStrike(chuKyDam);
    the[0] = tronThe(THE_THU, THE_DAM, kep(eDam, 0, 1));
    mat[0] = chuKyDam > 0.42 && chuKyDam < 0.75 ? "het" : "du";
    pos[0] = st.W * 0.30;
    const chuKyDa = ((lt + 0.7) % 1.15) / 1.15;
    the[1] = tronThe(THE_THU, THE_DA, kep(baoStrike(chuKyDa), 0, 1));
    mat[1] = chuKyDa > 0.42 && chuKyDa < 0.75 ? "het" : "du";
    pos[1] = st.W * 0.72;
    veMot(0, true); veMot(1, true);
    // Cọc gỗ tập võ.
    const cocX = st.W * 0.425 + camX * 0.7;
    const lac = chuKyDam > 0.52 ? Math.sin((chuKyDam - 0.52) * 22) * 0.05 * (1 - chuKyDam) : 0;
    c.save(); c.translate(cocX, sanY); c.rotate(lac); c.globalAlpha *= alpha;
    c.fillStyle = "#8A5A33"; c.fillRect(-26, -cao * 0.86, 52, cao * 0.86);
    c.fillStyle = "#6E4525"; c.fillRect(-26, -cao * 0.86, 16, cao * 0.86);
    c.fillStyle = "#A06A3B";
    [-0.78, -0.58, -0.3].forEach(function (yy) {
      c.save(); c.translate(0, cao * yy); c.rotate(yy === -0.58 ? -0.5 : 0.35);
      c.fillRect(-58, -13, 116, 26); c.restore();
    });
    c.fillStyle = "#4A2F18"; c.fillRect(-64, -18, 128, 18);
    c.restore();
    // Bao cát treo.
    const baoX = st.W * 0.59 + camX * 0.7;
    const lacBao = Math.sin(lt * 2.1) * 0.06
      + (chuKyDa > 0.52 ? Math.sin((chuKyDa - 0.52) * 16) * 0.13 * (1 - chuKyDa) : 0);
    c.save(); c.translate(baoX, st.H * 0.3); c.rotate(lacBao); c.globalAlpha *= alpha;
    c.strokeStyle = "rgba(255,255,255,0.6)"; c.lineWidth = 6;
    c.beginPath(); c.moveTo(0, -st.H * 0.24); c.lineTo(0, cao * 0.16); c.stroke();
    const gBao = c.createLinearGradient(-52, 0, 52, 0);
    gBao.addColorStop(0, DOI[1].nhat); gBao.addColorStop(0.5, DOI[1].mau); gBao.addColorStop(1, DOI[1].dam);
    c.fillStyle = gBao;
    c.beginPath(); c.roundRect(-52, cao * 0.16, 104, cao * 0.62, 48); c.fill();
    c.fillStyle = "rgba(255,255,255,0.85)";
    c.fillRect(-52, cao * 0.16 + 26, 104, 12); c.fillRect(-52, cao * 0.16 + cao * 0.62 - 38, 104, 12);
    c.restore();
    veMot(0, false); veMot(1, false);
    if (chuKyDam > 0.5 && chuKyDam < 0.95)
      veVaCham(cocX - 30, sanY - cao * 0.72, (chuKyDam - 0.5) / 0.45, alpha, DOI[0].nhat, false);
    if (chuKyDa > 0.5 && chuKyDa < 0.95)
      veVaCham(baoX + 44, sanY - cao * 0.62, (chuKyDa - 0.5) / 0.45, alpha, DOI[1].nhat, false);
    veCombo(st.W * 0.3, st.H * 0.36, 2 + Math.floor(lt / 0.46) % 9,
      (lt % 0.46) / 0.46, alpha, DOI[0].mau);
  } else {
    veMot(0, true); veMot(1, true);
    // Bóng dư tốc độ của bên đang ra đòn.
    if (beat === "dau" || beat === "thang") {
      const atk = beat === "thang" ? 0 : donTai(idx, Math.floor(lt / CHU_KY))[0];
      for (let g = 1; g <= 2; g++) {
        c.save(); c.globalAlpha = 0.16 / g;
        veDauThu(pos[atk] + camX * 0.7 - huong[atk] * g * 44, sanY, cao * DOI[atk].co,
          { huong: huong[atk], doi: atk, the: the[atk], lt: lt, alpha: alpha * 0.5,
            flash: 1, mat: "du", nga: 0 });
        c.restore();
      }
      veDuongTocDo(pos[atk] + camX * 0.7 + huong[atk] * cao * 0.34, sanY - cao * 0.72,
        huong[atk], vaCham ? 1 : 0.45, alpha, DOI[atk].nhat);
    }
    veMot(1, false); veMot(0, false);
  }
  if (vaCham) veVaCham(vaCham.x + camX * 0.7, vaCham.y, vaCham.u, alpha, vaCham.mau, vaCham.lon);
  if (satThuong) veSoSatThuong(satThuong.x + camX * 0.7, satThuong.y, satThuong.u,
    satThuong.so, alpha, satThuong.mau);
  if (combo) veCombo(combo.ben === 0 ? st.W * 0.24 : st.W * 0.76, st.H * 0.34,
    combo.so, combo.u, alpha, DOI[combo.ben].mau);
  // Sao quay quanh đầu người ngã K.O.
  if (beat === "thang" && nga[1] > 0.75) {
    const dauNgaX = pos[1] + camX * 0.7 + cao * 0.34, dauNgaY = sanY - cao * 0.1;
    for (let i = 0; i < 3; i++) {
      const a = lt * 4.2 + i * Math.PI * 2 / 3;
      bieuTuong("sao", dauNgaX + Math.cos(a) * 62, dauNgaY - 34 + Math.sin(a) * 20,
        24, NHAN, alpha, lt);
    }
    phaoGiay(st.W * 0.3, st.H * 0.34, kep((lt - 1.25) / 1.6, 0, 1), alpha);
    phaoGiay(st.W * 0.72, st.H * 0.3, kep((lt - 1.55) / 1.6, 0, 1), alpha);
  }
  veDayDai(alpha, camX, sanY, true);
  toiGoc(alpha * 0.85);
  c.restore();

  // --- HUD + chữ (ngoài rung camera) ---
  veHUD(canh, idx, lt, alpha, dauThu, mau[0], mau[1], mauTrang[0], mauTrang[1]);
  if (beat === "gioi-thieu") {
    const pVS = easeBack(kep((lt - 0.62) / 0.4, 0, 1));
    if (pVS > 0) {
      c.save(); c.translate(st.W / 2, st.H * 0.42); c.rotate(-0.06); c.scale(pVS, pVS);
      quangSang(0, 0, 240, NHAN, alpha * 0.8);
      st.drawText("VS", 6, 8, { size: 190, weight: 800, family: FONT, color: "#160D2E",
        align: "center", baseline: "middle", alpha: alpha });
      st.drawText("VS", 0, 0, { size: 190, weight: 800, family: FONT, color: NHAN,
        align: "center", baseline: "middle", alpha: alpha });
      st.drawText("VS", 0, -5, { size: 190, weight: 800, family: FONT, color: "#FFFFFF",
        align: "center", baseline: "middle", alpha: alpha * 0.95 });
      c.restore();
      if (lt > 0.62 && lt < 1.3)
        veVaCham(st.W / 2, st.H * 0.42, (lt - 0.62) / 0.68, alpha * 0.85, NHAN, true);
    }
  }
  if (beat === "thang" && lt > 0.62 && lt < 2.1) {
    const pKO = easeBack(kep((lt - 0.62) / 0.36, 0, 1));
    const moKO = lt > 1.7 ? 1 - (lt - 1.7) / 0.4 : 1;
    c.save(); c.translate(st.W / 2, st.H * 0.36); c.rotate(-0.05); c.scale(pKO, pKO);
    st.drawText("K.O.!", 7, 9, { size: 230, weight: 800, family: FONT, color: "#160D2E",
      align: "center", baseline: "middle", alpha: alpha * moKO });
    st.drawText("K.O.!", 0, 0, { size: 230, weight: 800, family: FONT, color: "#FF3B30",
      align: "center", baseline: "middle", alpha: alpha * moKO });
    st.drawText("K.O.!", 0, -6, { size: 230, weight: 800, family: FONT, color: "#FFFFFF",
      align: "center", baseline: "middle", alpha: alpha * moKO * 0.95 });
    c.restore();
  }
  veTieuDeSlam(canh.chu || "", lt, alpha, st.H * (beat === "gioi-thieu" ? 0.565 : 0.305));
  veNguon(canh, alpha, CHINH, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "giai-dau-hai",
    tenMacDinh: "Đại chiến võ đài 2.5D",
    nen: "#1B1035",
    maVe: MA_VE,
  });
}
