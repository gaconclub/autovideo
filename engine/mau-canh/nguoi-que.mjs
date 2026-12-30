// Mẫu cảnh "người que" (stickman): nhân vật que vẽ bằng code diễn theo cảnh,
// bong bóng thoại chứa CHỮ, lời dẫn đọc bằng giọng VieNeu/edge-tts.
// Họ phong cách lấy cảm hứng từ thư viện stickman-video-director (MIT,
// github.com/gaconclub/stickman-video-director, phong cách B1 Minimal Line Art);
// nhân vật và chuyển động ở đây vẽ lại hoàn toàn bằng code trong repo này.
// HÌNH của mỗi cảnh: dung | di | chi-tay | noi | nhay | suy-nghi | chao

const thoatHtml = (s) =>
  String(s ?? "").replace(/[&<>"]/g, (ch) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);

// ---- preset phong cách: data.preset {bangMau:[nen,chinh,nhan], chuyenDong, boCuc, tenPhongCach}
// Không có preset (hoặc trường thiếu/sai) thì giữ nguyên diện mạo mặc định.
function chuanHoaTen(v) {
  return String(v || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();
}
function mauHopLe(v) {
  return /^#[0-9a-fA-F]{6}$/.test(String(v || "")) ? String(v).toUpperCase() : null;
}
function doSang(hex) {
  const k = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)));
  return 0.2126 * k[0] + 0.7152 * k[1] + 0.0722 * k[2];
}
// Chữ trên nền nen: ưu tiên màu chinh, tương phản yếu thì chuyển đen/trắng theo nền.
function mauChuTren(nen, chinh) {
  const l1 = doSang(nen), l2 = doSang(chinh);
  const tuongPhan = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  if (tuongPhan >= 3) return chinh;
  return l1 > 0.35 ? "#211A12" : "#F7F3EA";
}
function docPreset(data, macDinh, boCucHopLe) {
  const pr = (data && typeof data.preset === "object" && data.preset) || {};
  const bm = Array.isArray(pr.bangMau) ? pr.bangMau : [];
  const nen = mauHopLe(bm[0]), chinh = mauHopLe(bm[1]), nhan = mauHopLe(bm[2]);
  const cd = chuanHoaTen(pr.chuyenDong);
  const bc = chuanHoaTen(pr.boCuc);
  return {
    coBangMau: Boolean(nen || chinh || nhan),
    nen: nen || macDinh[0], chinh: chinh || macDinh[1], nhan: nhan || macDinh[2],
    chuyenDong: ["nay", "bat", "nhay"].includes(cd) ? "nay"
      : ["truot", "truot-ngang", "slide"].includes(cd) ? "truot" : "mem",
    boCuc: boCucHopLe[bc] || "mac-dinh",
    tenPhongCach: String(pr.tenPhongCach || ""),
  };
}
function tronMauHex(a, b, k) {
  const A = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const B = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join("").toUpperCase();
}
function jsonAnToan(v) {
  return JSON.stringify(v).replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}

export function taoTrang(data) {
  const duLieu = JSON.stringify(data).replace(/</g, "\\u003c");
  const tieuDe = thoatHtml(data.ten || "Video người que");
  const preset = docPreset(data, ["#FBF7EE", "#1D2433", "#E4572E"], {
    "trai": "trai", "can-trai": "trai",
    "phai": "phai", "can-phai": "phai",
    "san-khau": "san-khau", "stage": "san-khau",
    "can-giua": "mac-dinh", "giua": "mac-dinh",
  });
  const P = preset.coBangMau;
  // nen = nền trời/bong bóng, chinh = mực + áo phụ, nhan = áo chính/sân khấu.
  const muc = P ? mauChuTren(preset.nen, preset.chinh) : "#1D2433";
  const mau = {
    nen: preset.nen, chinh: preset.chinh, nhan: preset.nhan,
    muc: muc,
    aoChinh: preset.nhan,
    // Áo phụ lấy màu chinh, nhưng chinh gần nền (vd noir đen trên tím đậm)
    // thì chuyển đen/trắng tương phản để thân không biến mất vào nền.
    aoPhu: P ? mauChuTren(preset.nen, preset.chinh) : "#2A9D8F",
    matDat: tronMauHex(preset.nen, preset.nhan, P ? 0.3 : 0.16),
    datDam: tronMauHex(preset.nen, preset.chinh, 0.34),
    troiDuoi: tronMauHex(preset.nen, preset.nhan, 0.16),
    doiXa: tronMauHex(preset.nen, preset.chinh, 0.2),
    doiGan: tronMauHex(preset.nen, preset.nhan, 0.34),
    nang: tronMauHex(preset.nhan, "#FFC531", 0.42),
    vachDat: P ? preset.chinh + "59" : "#C9BFA6",
    bongBong: P ? preset.nen : "#FFFFFF",
    tieuDeNho: P ? muc + "99" : "#8A7F63",
    sanKhau: P ? preset.nhan + "40" : "rgba(228,87,46,0.25)",
  };
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${tieuDe}</title>
<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script>
<style>
@font-face { font-family: "Be Vietnam Pro"; font-weight: 600; src: url("/assets/fonts/BeVietnamPro-SemiBold.ttf") format("truetype"); }
@font-face { font-family: "Be Vietnam Pro"; font-weight: 800; src: url("/assets/fonts/BeVietnamPro-ExtraBold.ttf") format("truetype"); }
</style>
</head>
<body>
<script type="module">
import { ExplainerStage } from "/core/runtime/stage.js";
import { clamp, Easing } from "/core/runtime/motion.js";

const DATA = ${duLieu};
const PRESET = ${jsonAnToan(preset)};
const MAU = ${jsonAnToan(mau)};
const CANH = Array.isArray(DATA.canh) ? DATA.canh : [];
const tenChuong = (c, i) => String(c.chu || "").split("|")[0].trim() || ("Cảnh " + (i + 1));

const st = new ExplainerStage({
  id: "nguoi-que",
  title: DATA.ten || "Video người que",
  bg: MAU.nen,
  fps: 30,
  aspect: DATA.kho === "16:9" ? "16:9" : "9:16",
  duration: DATA.tongThoiLuong,
  chapters: CANH.map((c, i) => ({ start: c.batDau, end: c.batDau + c.thoiLuong, title: tenChuong(c, i) })),
  events: CANH.slice(1).map((c) => ({ t: c.batDau, sfx: "whoosh", gain: 0.4 })),
});
st.meta.bgm = DATA.nhac;
st.meta.preset = PRESET;
st.meta.tenPhongCach = PRESET.tenPhongCach;
st.meta.lang = "vi";
st.meta.voice = DATA.giong || "nam";
st.meta.narration = CANH.filter((c) => String(c.loiDan || "").trim())
  .map((c) => ({ at: c.batDau + 0.35, text: c.loiDan }));

const c = st.ctx;
const FONT = '"Be Vietnam Pro", sans-serif';
const MUC = MAU.muc, DO = MAU.aoChinh, XANH = MAU.aoPhu;
// boCuc: "mac-dinh" nhân vật giữa; "trai"/"phai" nhân vật lệch trái/phải,
// bong bóng và tiêu đề đối xứng theo; "san-khau" nhân vật lớn trên bục nhấn.
const BO_CUC = PRESET.boCuc;
// chuyenDong: "mem" easeOutCubic, "nay" easeOutBack (nhân vật/bong bóng nảy vào),
// "truot" easeOutQuart + nhân vật trượt ngang vào cảnh.
const CHUYEN_DONG = PRESET.chuyenDong;
const ease = (u) => CHUYEN_DONG === "nay" ? Easing.easeOutBack(clamp(u))
  : CHUYEN_DONG === "truot" ? Easing.easeOutQuart(clamp(u))
  : Easing.easeOutCubic(clamp(u));
const easeMo = (u) => clamp(ease(u)); // cho alpha
const easeBack = (u) => Easing.easeOutBack(clamp(u));

// ---- helper vẽ inline (họ này đứng riêng, không dùng chung.mjs) ----
function rgbHex(hex) { return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); }
function mo(hex, a) { const k = rgbHex(hex); return "rgba(" + k[0] + "," + k[1] + "," + k[2] + "," + clamp(a) + ")"; }
function tronMau(a, b, k) {
  const A = rgbHex(a), B = rgbHex(b);
  return "rgb(" + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(k))).join(",") + ")";
}
function bam(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function tron(x, y, r, mau, alpha) {
  c.save(); c.globalAlpha *= alpha == null ? 1 : alpha; c.fillStyle = mau;
  c.beginPath(); c.arc(x, y, Math.max(0, r), 0, Math.PI * 2); c.fill(); c.restore();
}
function elip(x, y, rx, ry, mau, alpha, goc) {
  c.save(); c.globalAlpha *= alpha == null ? 1 : alpha; c.fillStyle = mau;
  c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), goc || 0, 0, Math.PI * 2);
  c.fill(); c.restore();
}
function net(diem, mau, day, alpha, dut) {
  c.save(); c.globalAlpha *= alpha == null ? 1 : alpha;
  c.strokeStyle = mau; c.lineWidth = day || 4; c.lineCap = "round"; c.lineJoin = "round";
  if (dut) c.setLineDash(dut);
  c.beginPath();
  diem.forEach((d, i) => i ? c.lineTo(d[0], d[1]) : c.moveTo(d[0], d[1]));
  c.stroke(); c.restore();
}
function sao(x, y, r, mau, alpha, goc) {
  c.save(); c.globalAlpha *= alpha == null ? 1 : alpha; c.fillStyle = mau;
  c.translate(x, y); c.rotate(goc || 0); c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.46 : r, a = -Math.PI / 2 + i * Math.PI / 5;
    i ? c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : c.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  c.closePath(); c.fill(); c.restore();
}
function tiaLoe(x, y, r, mau, alpha, lt) { // tia sáng ngắn quanh một điểm nhấn
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + lt * 0.6, d1 = r * (1.25 + 0.18 * Math.sin(lt * 5 + i));
    net([[x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95],
         [x + Math.cos(a) * d1, y + Math.sin(a) * d1]], mau, Math.max(3, r * 0.14), alpha);
  }
}
function phaoGiay(x, y, p, bangMau) {
  if (p <= 0 || p >= 1) return;
  for (let i = 0; i < 42; i++) {
    const goc = bam(i * 7 + 1) * Math.PI * 2, luc = 240 + bam(i * 11 + 2) * 520;
    c.save();
    c.translate(x + Math.cos(goc) * luc * p, y + Math.sin(goc) * luc * p + 640 * p * p);
    c.rotate(p * (4 + bam(i) * 8) + i); c.globalAlpha = 1 - p;
    c.fillStyle = bangMau[i % bangMau.length]; c.fillRect(-9, -5, 18, 10); c.restore();
  }
}
function may(x, y, s, mau, alpha) {
  elip(x, y, 104 * s, 36 * s, mau, alpha);
  elip(x - 62 * s, y + 12 * s, 66 * s, 28 * s, mau, alpha);
  elip(x + 66 * s, y + 10 * s, 74 * s, 30 * s, mau, alpha);
  elip(x + 4 * s, y - 22 * s, 62 * s, 32 * s, mau, alpha);
}
function cay(x, matDat, s, mauLa, alpha) {
  net([[x, matDat], [x + 6 * s, matDat - 92 * s]], tronMau(MAU.nen, "#6B4A2B", 0.75), 15 * s, alpha);
  tron(x, matDat - 138 * s, 58 * s, mauLa, alpha);
  tron(x - 46 * s, matDat - 104 * s, 40 * s, mauLa, alpha);
  tron(x + 48 * s, matDat - 106 * s, 42 * s, mauLa, alpha);
  tron(x - 18 * s, matDat - 150 * s, 9 * s, DO, alpha * 0.9);
  tron(x + 30 * s, matDat - 122 * s, 8 * s, DO, alpha * 0.9);
}

// Phong cảnh lớp sâu: trời chuyển sắc, nắng, mây trôi, chim, đồi 2 lớp,
// cây hai bên, mặt đất có lối đi/cỏ/hoa — màu suy từ preset của phong cách.
function vePhongCanh(matDat, lt, idx) {
  const g = c.createLinearGradient(0, 0, 0, matDat);
  g.addColorStop(0, MAU.nen); g.addColorStop(1, MAU.troiDuoi);
  c.fillStyle = g; c.fillRect(0, 0, st.W, matDat + 2);
  // lưới chấm giấy mờ
  c.save(); c.fillStyle = mo(MUC, 0.055);
  for (let y = 40; y < matDat - 30; y += 54)
    for (let x = 40; x < st.W; x += 54) { c.beginPath(); c.arc(x, y, 3, 0, Math.PI * 2); c.fill(); }
  c.restore();
  // nắng/trăng nhấn phía đối diện nhân vật + quầng sáng + tia quay chậm
  const nx = BO_CUC === "trai" ? st.safe.right - 96 : st.safe.x + 96;
  const ny = st.safe.y + 168;
  const quang = c.createRadialGradient(nx, ny, 0, nx, ny, 210);
  quang.addColorStop(0, mo(MAU.nang, 0.4)); quang.addColorStop(1, mo(MAU.nang, 0));
  c.fillStyle = quang; c.fillRect(nx - 210, ny - 210, 420, 420);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6 + lt * 0.12;
    net([[nx + Math.cos(a) * 74, ny + Math.sin(a) * 74],
         [nx + Math.cos(a) * (96 + 10 * Math.sin(lt * 2 + i)), ny + Math.sin(a) * (96 + 10 * Math.sin(lt * 2 + i))]],
        mo(MAU.nang, 0.75), 8, 1);
  }
  tron(nx, ny, 58, MAU.nang, 0.95);
  tron(nx - 16, ny - 16, 40, tronMau(MAU.nang, "#FFFFFF", 0.35), 0.8);
  // mây trôi 3 lớp tốc độ khác nhau
  for (let i = 0; i < 4; i++) {
    const mx = ((bam(i * 31 + idx * 7) * (st.W + 560) + lt * (14 + i * 7)) % (st.W + 560)) - 280;
    may(mx, st.safe.y + 96 + i * 86 + bam(i * 13) * 40, 0.62 + bam(i * 17) * 0.5,
        tronMau(MAU.nen, "#FFFFFF", 0.55), 0.5);
  }
  // chim bay xa
  for (let i = 0; i < 3; i++) {
    const bx = ((bam(i * 41 + 3) * (st.W + 300) + lt * (26 + i * 9)) % (st.W + 300)) - 150;
    const by = st.safe.y + 210 + i * 64 + Math.sin(lt * 2 + i * 2) * 10;
    const flap = Math.sin(lt * 7 + i * 1.7) * 9;
    net([[bx - 24, by + flap], [bx, by - 4], [bx + 24, by + flap]], mo(MUC, 0.5), 4.5, 1);
  }
  // đồi xa + đồi gần (parallax rất nhẹ)
  const doi = (yGoc, bien, mau, alpha, pha) => {
    c.save(); c.globalAlpha *= alpha; c.fillStyle = mau; c.beginPath(); c.moveTo(0, matDat + 2);
    for (let x = 0; x <= st.W; x += 30)
      c.lineTo(x, yGoc + Math.sin(x / 230 + pha + lt * 0.03) * bien + Math.sin(x / 97 + pha * 2) * bien * 0.35);
    c.lineTo(st.W, matDat + 2); c.closePath(); c.fill(); c.restore();
  };
  doi(matDat - 118, 42, MAU.doiXa, 0.85, idx * 1.3);
  doi(matDat - 46, 30, MAU.doiGan, 0.9, idx * 2.1 + 2);
  cay(st.safe.x + 34, matDat - 6, 0.95, tronMau(MAU.doiGan, "#2E9E5B", 0.42), 0.9);
  cay(st.safe.right - 30, matDat - 2, 0.78, tronMau(MAU.doiGan, "#2E9E5B", 0.36), 0.9);
  // mặt đất: chuyển sắc + lối đi sáng + vạch chân trời
  const gd = c.createLinearGradient(0, matDat, 0, st.H);
  gd.addColorStop(0, MAU.matDat); gd.addColorStop(1, MAU.datDam);
  c.fillStyle = gd; c.fillRect(0, matDat, st.W, st.H - matDat);
  elip(st.W / 2, matDat + (st.H - matDat) * 0.42, st.W * 0.46, (st.H - matDat) * 0.34,
       tronMau(MAU.matDat, "#FFFFFF", 0.35), 0.42);
  net([[0, matDat], [st.W, matDat]], MUC, 5, 0.9);
  // cỏ + hoa + gạch đất xác định
  for (let i = 0; i < 26; i++) {
    const gx = bam(i * 19 + idx) * st.W, gy = matDat + 18 + bam(i * 23) * (st.H - matDat - 40);
    const caoCo = 13 + bam(i * 29) * 14, rung = Math.sin(lt * 2.2 + i) * 3;
    net([[gx, gy], [gx - 6 + rung, gy - caoCo]], tronMau(MAU.datDam, MAU.chinh, 0.45), 3.5, 0.75);
    net([[gx + 5, gy], [gx + 11 + rung, gy - caoCo * 0.8]], tronMau(MAU.datDam, MAU.chinh, 0.45), 3.5, 0.75);
    if (i % 4 === 0) tron(gx + 16, gy - 6, 5.5, i % 8 ? DO : XANH, 0.9);
  }
  c.strokeStyle = MAU.vachDat; c.lineWidth = 4; c.lineCap = "round";
  for (let i = 0; i < 5; i++) {
    const gx = st.safe.x + (i * 0.23 + 0.05) * st.safe.w;
    c.beginPath(); c.moveTo(gx, matDat + 30); c.lineTo(gx + 54, matDat + 30); c.stroke();
  }
}

// Đạo cụ mặt đất phía đối diện nhân vật, đổi theo cảnh: cờ đích | chồng sách | chậu cây.
function veDaoCu(x, matDat, lt, idx, laDich) {
  const loai = laDich ? 0 : idx % 3;
  elip(x, matDat + 8, 74, 13, mo(MUC, 0.16), 1);
  if (loai === 0) {
    net([[x, matDat], [x, matDat - 238]], MUC, 8, 1);
    tron(x, matDat - 246, 11, DO, 1);
    const song = Math.sin(lt * 5) * 10;
    c.save(); c.fillStyle = DO; c.beginPath();
    c.moveTo(x + 4, matDat - 240);
    c.quadraticCurveTo(x + 62, matDat - 252 + song, x + 122, matDat - 232 + song);
    c.quadraticCurveTo(x + 62, matDat - 208 + song * 0.6, x + 4, matDat - 196);
    c.closePath(); c.fill(); c.restore();
    sao(x + 52, matDat - 222 + song * 0.7, 17, "#FFFFFF", 0.95, lt * 0.4);
  } else if (loai === 1) {
    const mauSach = [DO, XANH, tronMau(MAU.nhan, MUC, 0.35)];
    mauSach.forEach((mau, i) => {
      const w = 148 - i * 18, y = matDat - 34 - i * 36;
      c.save(); c.translate(x, y); c.rotate((i - 1) * 0.045);
      c.fillStyle = mau; c.beginPath(); c.roundRect(-w / 2, -17, w, 34, 8); c.fill();
      c.fillStyle = mo("#FFFFFF", 0.85); c.fillRect(-w / 2 + 12, -17, 10, 34);
      c.restore();
    });
    tron(x + 34, matDat - 128, 21, DO, 1); // quả táo trên chồng sách
    net([[x + 34, matDat - 146], [x + 42, matDat - 162]], tronMau(MAU.nen, "#6B4A2B", 0.8), 5, 1);
    elip(x + 56, matDat - 158, 16, 8, XANH, 1, -0.5);
  } else {
    c.save(); c.fillStyle = tronMau(DO, MUC, 0.18); c.beginPath();
    c.moveTo(x - 52, matDat - 76); c.lineTo(x + 52, matDat - 76);
    c.lineTo(x + 38, matDat); c.lineTo(x - 38, matDat); c.closePath(); c.fill();
    c.fillStyle = DO; c.beginPath(); c.roundRect(x - 60, matDat - 94, 120, 24, 9); c.fill(); c.restore();
    for (let i = -2; i <= 2; i++) {
      const goc = i * 0.42 + Math.sin(lt * 2 + i) * 0.05;
      const lx = x + Math.sin(goc) * 86, ly = matDat - 92 - Math.cos(goc) * 96;
      net([[x, matDat - 88], [lx, ly]], tronMau(XANH, MUC, 0.25), 6, 1);
      elip(lx, ly, 26, 13, XANH, 0.95, goc + 0.5);
    }
    tron(x, matDat - 196 + Math.sin(lt * 2.4) * 4, 15, DO, 1);
    tron(x, matDat - 196 + Math.sin(lt * 2.4) * 4, 6, "#FFFFFF", 0.9);
  }
}

// Người que tại (x, matDat), cao h: chi hai đoạn có khớp khuỷu/gối, squash-stretch
// theo tư thế, mặt biểu cảm (chớp mắt, mày, má), đạo cụ diễn theo tư thế.
function veNguoiQue(x, matDat, h, tuThe, pha, mauAo) {
  const dauR = h * 0.145;
  const hongY = matDat - h * 0.5;
  const vaiY = matDat - h * 0.76;
  const dauY = vaiY - dauR - h * 0.035;
  const nhip = Math.sin(pha * Math.PI * 2);
  const daiTay = h * 0.36, daiChan = h * 0.5;
  let tayTrai, tayPhai, chanTrai, chanPhai, nghieng = 0, nhon = 0;
  if (tuThe === "di") {
    tayTrai = [x + nhip * h * 0.17, vaiY + daiTay * 0.9];
    tayPhai = [x - nhip * h * 0.17, vaiY + daiTay * 0.9];
    chanTrai = [x + nhip * h * 0.21, matDat - Math.max(0, -nhip) * h * 0.06];
    chanPhai = [x - nhip * h * 0.21, matDat - Math.max(0, nhip) * h * 0.06];
    nghieng = 0.05; nhon = Math.abs(Math.cos(pha * Math.PI * 2)) * h * 0.018;
  } else if (tuThe === "chi-tay") {
    tayPhai = [x + daiTay * 0.98, vaiY - h * 0.13 + Math.sin(pha * Math.PI * 4) * 5];
    tayTrai = [x - daiTay * 0.48, vaiY + daiTay * 0.82];
    chanTrai = [x - h * 0.15, matDat]; chanPhai = [x + h * 0.16, matDat];
    nghieng = 0.045; nhon = Math.sin(pha * Math.PI * 4) * h * 0.006;
  } else if (tuThe === "chao") {
    tayPhai = [x + daiTay * 0.6 + Math.sin(pha * Math.PI * 6) * h * 0.07, vaiY - daiTay * 0.85];
    tayTrai = [x - daiTay * 0.48, vaiY + daiTay * 0.82];
    chanTrai = [x - h * 0.14, matDat]; chanPhai = [x + h * 0.14, matDat];
    nhon = Math.abs(Math.sin(pha * Math.PI * 3)) * h * 0.014;
  } else if (tuThe === "nhay") {
    const bay = Math.abs(Math.sin(pha * Math.PI * 2));
    tayTrai = [x - daiTay * 0.82, vaiY - daiTay * (0.35 + bay * 0.62)];
    tayPhai = [x + daiTay * 0.82, vaiY - daiTay * (0.35 + bay * 0.62)];
    chanTrai = [x - h * (0.13 + bay * 0.09), matDat - bay * h * 0.05];
    chanPhai = [x + h * (0.13 + bay * 0.09), matDat - bay * h * 0.05];
  } else if (tuThe === "suy-nghi") {
    tayPhai = [x + dauR * 0.72, dauY + dauR * 0.92];
    tayTrai = [x - daiTay * 0.34, vaiY + daiTay * 0.68];
    chanTrai = [x - h * 0.14, matDat]; chanPhai = [x + h * 0.14, matDat];
    nghieng = 0.07;
  } else { // dung / noi
    const vung = tuThe === "noi" ? Math.sin(pha * Math.PI * 4) * h * 0.06 : Math.sin(pha * Math.PI * 2) * h * 0.012;
    tayTrai = [x - daiTay * 0.54, vaiY + daiTay * (tuThe === "noi" ? 0.62 : 0.8) + vung];
    tayPhai = [x + daiTay * 0.54, vaiY + daiTay * (tuThe === "noi" ? 0.62 : 0.8) - vung];
    chanTrai = [x - h * 0.14, matDat]; chanPhai = [x + h * 0.14, matDat];
    nhon = Math.sin(pha * Math.PI * 2) * h * 0.008;
  }
  const vaiX = x + nghieng * h;
  // bóng đổ co giãn theo độ bay/nhún (vẽ trước squash, neo mặt đất thật)
  const bayCao = tuThe === "nhay" ? Math.abs(Math.sin(pha * Math.PI * 2)) : 0;
  elip(x, matDat + 12, h * (0.3 - bayCao * 0.09), h * 0.045, mo(MUC, 0.22 - bayCao * 0.08), 1);
  // squash-stretch quanh bàn chân
  let sy = 1;
  if (tuThe === "nhay") sy = 1 - 0.11 * Math.pow(1 - bayCao, 2) + 0.05 * bayCao;
  else if (tuThe === "di") sy = 1 + Math.sin(pha * Math.PI * 4) * 0.022;
  else sy = 1 + Math.sin(pha * Math.PI * 2) * 0.014;
  const sx = 1 + (1 - sy) * 0.75;
  c.save();
  c.translate(x, matDat); c.scale(sx, sy); c.translate(-x, -matDat + nhon);
  const dayNet = Math.max(7, h * 0.03);
  // chi hai đoạn: khớp lệch vuông góc với đoạn thẳng (khuỷu chúc xuống, gối ra trước)
  const khop = (a, b, gap, huong) => {
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
    let px = -dy / d, py = dx / d;
    if (huong === "xuong" && py < 0) { px = -px; py = -py; }
    if (huong === "truoc" && px < 0) { px = -px; py = -py; }
    if (huong === "sau" && px > 0) { px = -px; py = -py; }
    return [mx + px * gap, my + py * gap];
  };
  const veChi = (a, b, mauTren, mauDuoi, day, gap, huong) => {
    const k = khop(a, b, gap, huong);
    net([a, k], mauTren, day, 1);
    net([k, b], mauDuoi, day * 0.86, 1);
    return k;
  };
  // chân + giày nhấn màu
  veChi([x, hongY], chanTrai, MUC, MUC, dayNet * 1.05, h * 0.045, tuThe === "di" ? "truoc" : "sau");
  veChi([x, hongY], chanPhai, MUC, MUC, dayNet * 1.05, h * 0.045, "truoc");
  elip(chanTrai[0] - h * 0.02, chanTrai[1] - 2, h * 0.062, h * 0.026, mauAo, 1);
  elip(chanPhai[0] + h * 0.02, chanPhai[1] - 2, h * 0.062, h * 0.026, mauAo, 1);
  // thân áo dày màu + cổ áo + thắt lưng
  net([[vaiX, vaiY], [x, hongY]], mauAo, h * 0.085, 1);
  net([[vaiX - h * 0.045, vaiY + h * 0.012], [vaiX + h * 0.045, vaiY + h * 0.012]],
      tronMau(mauAo, "#FFFFFF", 0.55), h * 0.02, 1);
  net([[x - h * 0.05, hongY - h * 0.01], [x + h * 0.05, hongY - h * 0.01]], MUC, h * 0.022, 0.85);
  tron(vaiX, vaiY + h * 0.11, h * 0.018, tronMau(mauAo, "#FFFFFF", 0.7), 1);
  tron(vaiX - nghieng * h * 0.4, vaiY + h * 0.19, h * 0.018, tronMau(mauAo, "#FFFFFF", 0.7), 1);
  // tay: ống tay áo màu + cẳng tay mực + bàn tay tròn
  veChi([vaiX, vaiY + h * 0.02], tayTrai, mauAo, MUC, dayNet, h * 0.05, "xuong");
  veChi([vaiX, vaiY + h * 0.02], tayPhai, mauAo, MUC, dayNet, h * 0.05, "xuong");
  [tayTrai, tayPhai].forEach((t) => {
    tron(t[0], t[1], h * 0.034, MAU.bongBong, 1);
    c.save(); c.strokeStyle = MUC; c.lineWidth = Math.max(3.5, h * 0.012);
    c.beginPath(); c.arc(t[0], t[1], h * 0.034, 0, Math.PI * 2); c.stroke(); c.restore();
  });
  // đầu + tóc chỏm hai lọn
  const dauX = vaiX;
  tron(dauX, dauY, dauR, MAU.bongBong, 1);
  c.save(); c.strokeStyle = MUC; c.lineWidth = Math.max(6, h * 0.024);
  c.beginPath(); c.arc(dauX, dauY, dauR, 0, Math.PI * 2); c.stroke(); c.restore();
  net([[dauX - dauR * 0.3, dauY - dauR * 0.94], [dauX - dauR * 0.52, dauY - dauR * 1.3],
       [dauX - dauR * 0.12, dauY - dauR * 1.22]], MUC, Math.max(5, h * 0.018), 1);
  net([[dauX + dauR * 0.18, dauY - dauR * 0.98], [dauX + dauR * 0.3, dauY - dauR * 1.36],
       [dauX + dauR * 0.62, dauY - dauR * 1.18]], MUC, Math.max(5, h * 0.018), 1);
  // mặt biểu cảm theo tư thế
  const chop = (pha % 3.2) > 3.08;
  const vui = tuThe === "nhay" || tuThe === "chao";
  const matY = dauY - dauR * 0.1;
  const nhinX = tuThe === "chi-tay" ? dauR * 0.14 : tuThe === "suy-nghi" ? dauR * 0.1 : 0;
  const nhinY = tuThe === "suy-nghi" ? -dauR * 0.1 : 0;
  [-1, 1].forEach((s) => {
    const ex = dauX + s * dauR * 0.36;
    if (vui && !chop) { // mắt cười cong
      c.save(); c.strokeStyle = MUC; c.lineWidth = Math.max(5, h * 0.016); c.lineCap = "round";
      c.beginPath(); c.arc(ex, matY + dauR * 0.08, dauR * 0.17, Math.PI * 1.12, Math.PI * 1.88); c.stroke(); c.restore();
    } else if (chop) {
      net([[ex - dauR * 0.14, matY], [ex + dauR * 0.14, matY]], MUC, Math.max(5, h * 0.016), 1);
    } else {
      elip(ex + nhinX, matY + nhinY, dauR * 0.1, dauR * 0.15, MUC, 1);
      tron(ex + nhinX + dauR * 0.035, matY + nhinY - dauR * 0.05, dauR * 0.035, "#FFFFFF", 0.95);
    }
    // lông mày: nhướng khi chỉ tay/ngạc nhiên, nhíu khi suy nghĩ/đi
    const mayY = matY - dauR * (tuThe === "chi-tay" ? 0.42 : 0.34);
    const doc = tuThe === "suy-nghi" || tuThe === "di" ? s * dauR * 0.09 : -s * dauR * 0.03;
    net([[ex - dauR * 0.18, mayY + doc], [ex + dauR * 0.18, mayY - doc]], MUC, Math.max(4.5, h * 0.015), 0.9);
  });
  elip(dauX - dauR * 0.62, dauY + dauR * 0.34, dauR * 0.2, dauR * 0.12, mo("#F49AC1", 0.55), 1);
  elip(dauX + dauR * 0.62, dauY + dauR * 0.34, dauR * 0.2, dauR * 0.12, mo("#F49AC1", 0.55), 1);
  c.save(); c.strokeStyle = MUC; c.lineWidth = Math.max(4.5, h * 0.015); c.lineCap = "round";
  if (tuThe === "noi" || tuThe === "nhay") {
    const moMieng = tuThe === "noi" ? 0.35 + 0.65 * Math.abs(Math.sin(pha * Math.PI * 6)) : 0.9;
    c.fillStyle = "#7A2E22"; c.beginPath();
    c.ellipse(dauX, dauY + dauR * 0.44, dauR * 0.2, dauR * 0.24 * moMieng, 0, 0, Math.PI * 2);
    c.fill(); c.stroke();
  } else if (tuThe === "suy-nghi") {
    c.beginPath();
    c.moveTo(dauX - dauR * 0.2, dauY + dauR * 0.52);
    c.quadraticCurveTo(dauX, dauY + dauR * 0.42, dauX + dauR * 0.22, dauY + dauR * 0.52);
    c.stroke();
  } else {
    c.beginPath();
    c.arc(dauX, dauY + dauR * 0.26, dauR * (tuThe === "chao" ? 0.48 : 0.4), 0.12 * Math.PI, 0.88 * Math.PI);
    c.stroke();
  }
  c.restore();
  // đạo cụ / hiệu ứng diễn theo tư thế
  if (tuThe === "chi-tay") {
    const px = tayPhai[0] + h * 0.09, py = tayPhai[1] - h * 0.05;
    tiaLoe(px, py, h * 0.075, DO, 0.9, pha);
    sao(px, py, h * 0.07, "#FFC531", 1, Math.sin(pha * 3) * 0.25);
    sao(px + h * 0.14, py - h * 0.13, h * 0.032, DO, 0.9, pha);
    sao(px - h * 0.05, py - h * 0.16, h * 0.026, XANH, 0.9, -pha);
  } else if (tuThe === "suy-nghi") {
    const bx = dauX - dauR * 1.5, by = dauY - dauR * 1.15;
    tron(dauX - dauR * 0.95, dauY - dauR * 0.55, dauR * 0.16, MAU.bongBong, 0.95);
    tron(dauX - dauR * 1.22, dauY - dauR * 0.85, dauR * 0.24, MAU.bongBong, 0.95);
    tron(bx, by, dauR * 0.52, MAU.bongBong, 1);
    c.save(); c.strokeStyle = MUC; c.lineWidth = Math.max(4, h * 0.013);
    c.beginPath(); c.arc(bx, by, dauR * 0.52, 0, Math.PI * 2); c.stroke(); c.restore();
    st.drawText("?", bx, by + 2, { size: dauR * 0.72, weight: 800, color: DO,
      align: "center", baseline: "middle" });
  } else if (tuThe === "chao") {
    for (let i = 0; i < 3; i++) {
      c.save(); c.strokeStyle = mo(DO, 0.75 - i * 0.2); c.lineWidth = Math.max(4, h * 0.014);
      c.lineCap = "round"; c.beginPath();
      c.arc(tayPhai[0], tayPhai[1], h * (0.07 + i * 0.045),
            -Math.PI * 0.75 + Math.sin(pha * Math.PI * 6) * 0.3,
            -Math.PI * 0.15 + Math.sin(pha * Math.PI * 6) * 0.3);
      c.stroke(); c.restore();
    }
  } else if (tuThe === "noi") {
    for (let i = 0; i < 3; i++) {
      c.save(); c.strokeStyle = mo(DO, 0.8 - i * 0.22); c.lineWidth = Math.max(4, h * 0.014);
      c.lineCap = "round"; c.beginPath();
      c.arc(dauX + dauR * 0.55, dauY + dauR * 0.4, dauR * (0.42 + i * 0.3),
            -Math.PI * 0.32, Math.PI * 0.32);
      c.stroke(); c.restore();
    }
  } else if (tuThe === "di") {
    for (let i = 0; i < 4; i++) { // vệt tốc độ sau lưng + bụi chân
      const ly = vaiY + i * h * 0.13, dai = h * (0.16 + bam(i * 7) * 0.14);
      const dich = ((pha * 1.6 + i * 0.27) % 1) * h * 0.1;
      net([[x - h * 0.24 - dich, ly], [x - h * 0.24 - dich - dai, ly]], mo(MUC, 0.4), Math.max(4, h * 0.013), 1);
    }
    elip(chanTrai[0] - h * 0.08, matDat - 4, h * 0.07, h * 0.03, mo(MUC, 0.18), 1);
    elip(chanPhai[0] - h * 0.1, matDat - 2, h * 0.055, h * 0.024, mo(MUC, 0.14), 1);
  } else if (tuThe === "nhay") {
    for (let i = 0; i < 16; i++) { // pháo giấy rơi quanh nhân vật
      const u = (pha * 0.55 + bam(i * 13)) % 1;
      c.save();
      c.translate(x + (bam(i * 17) - 0.5) * h * 1.15, dauY - h * 0.42 + u * h * 0.95);
      c.rotate(pha * (3 + bam(i) * 5) + i); c.globalAlpha = 0.95 - u * 0.4;
      c.fillStyle = [DO, XANH, "#FFC531", "#F15BB5"][i % 4]; c.fillRect(-8, -4.5, 16, 9);
      c.restore();
    }
    c.save(); c.strokeStyle = mo(DO, 0.55); c.lineWidth = Math.max(4, h * 0.014); c.lineCap = "round";
    c.beginPath(); c.arc(x, matDat - h * 0.06, h * 0.34, Math.PI * 0.18, Math.PI * 0.82); c.stroke(); c.restore();
  } else {
    sao(dauX + dauR * 1.35, dauY - dauR * 0.7, h * 0.03, "#FFC531", 0.85, pha * 0.8);
    sao(dauX - dauR * 1.4, dauY - dauR * 0.25, h * 0.024, DO, 0.8, -pha * 0.8);
  }
  c.restore();
  return { dauX, dauY: dauY + nhon, dauR };
}

function veBongBong(text, x, y, rongToiDa, p) {
  if (!text) return;
  const co = st.isPortrait ? 46 : 40;
  c.font = "800 " + co + "px " + FONT;
  const tu = text.split(/\\s+/); const dong = []; let hien = "";
  for (const w of tu) {
    const thu = hien ? hien + " " + w : w;
    if (c.measureText(thu).width > rongToiDa - 56 && hien) { dong.push(hien); hien = w; } else hien = thu;
  }
  if (hien) dong.push(hien);
  const rong = Math.min(rongToiDa, Math.max(...dong.map((d) => c.measureText(d).width)) + 64);
  const cao = dong.length * co * 1.28 + 48;
  const bx = Math.min(Math.max(st.safe.x, x - rong / 2), st.safe.x + st.safe.w - rong);
  // pop nảy vượt cỡ rồi lắng (mọi chuyenDong), neo ở đuôi bong bóng
  const tienDo = easeBack(p / 1.15);
  const by = y - cao + (1 - clamp(tienDo)) * 30;
  c.save(); c.globalAlpha = clamp(p * 2.2);
  const tiLe = 0.55 + 0.45 * tienDo;
  c.translate(x, by + cao + 30); c.scale(tiLe, tiLe); c.translate(-x, -(by + cao + 30));
  // bóng đổ lệch màu nhấn
  c.fillStyle = mo(DO, 0.32);
  c.beginPath(); c.roundRect(bx + 10, by + 12, rong, cao, 30); c.fill();
  c.beginPath();
  c.moveTo(x - 14, by + cao + 8); c.lineTo(x + 8, by + cao + 42); c.lineTo(x + 28, by + cao + 8);
  c.closePath(); c.fill();
  c.fillStyle = MAU.bongBong; c.strokeStyle = MUC; c.lineWidth = 5;
  c.beginPath(); c.roundRect(bx, by, rong, cao, 30); c.fill(); c.stroke();
  c.beginPath(); // đuôi bong bóng
  c.moveTo(x - 16, by + cao - 4); c.lineTo(x + 6, by + cao + 34); c.lineTo(x + 26, by + cao - 4);
  c.closePath(); c.fillStyle = MAU.bongBong; c.fill();
  c.beginPath(); c.moveTo(x - 16, by + cao - 4); c.lineTo(x + 6, by + cao + 34); c.lineTo(x + 26, by + cao - 4); c.stroke();
  // huy hiệu sao ở góc bong bóng
  tron(bx + 6, by + 4, 21, DO, 1);
  sao(bx + 6, by + 4, 13, "#FFFFFF", 1, 0.2);
  dong.forEach((d, i) => st.drawText(d, bx + rong / 2, by + 36 + co * 0.62 + i * co * 1.28,
    { size: co, weight: 800, color: MUC, align: "center", baseline: "middle", maxWidth: rong - 40 }));
  c.restore();
}

function veCanh(canh, idx, lt) {
  const p = lt / 0.45;
  const matDat = st.safe.y + st.safe.h * (BO_CUC === "san-khau" ? 0.8 : 0.86);
  vePhongCanh(matDat, lt, idx);
  let h = st.isPortrait ? st.safe.h * 0.44 : st.safe.h * 0.64;
  if (BO_CUC === "san-khau") h *= 1.14;
  h *= 0.9 + 0.1 * easeBack(lt / 0.55); // nhân vật pop vào cảnh
  const tuThe = canh.hinh || "dung";
  let x = BO_CUC === "trai" ? st.safe.x + st.safe.w * 0.3
    : BO_CUC === "phai" ? st.safe.x + st.safe.w * 0.7 : st.W / 2;
  if (tuThe === "di") {
    const uDi = clamp(lt / Math.max(1, canh.thoiLuong - 0.4));
    const diTu = BO_CUC === "trai" ? 0.08 : BO_CUC === "phai" ? 0.45 : 0.18;
    const diXa = BO_CUC === "trai" || BO_CUC === "phai" ? 0.47 : 0.64;
    x = st.safe.x + st.safe.w * (diTu + diXa * uDi);
  }
  if (CHUYEN_DONG === "truot") x -= (1 - easeMo(lt / 0.6)) * st.safe.w * 0.35; // trượt vào từ trái
  // đạo cụ phía đối diện (đi thì cờ đích ở cuối đường)
  const xDaoCu = tuThe === "di" ? st.safe.right - 92
    : BO_CUC === "trai" ? st.safe.right - 122 : st.safe.x + 126;
  if (Math.abs(xDaoCu - x) > h * 0.42) veDaoCu(xDaoCu, matDat, lt, idx, tuThe === "di");
  if (BO_CUC === "san-khau") { // bục sân khấu + đèn rọi hai bên
    const quang = c.createLinearGradient(x, matDat - h * 1.5, x, matDat);
    quang.addColorStop(0, mo(MAU.nang, 0)); quang.addColorStop(1, mo(MAU.nang, 0.22));
    c.fillStyle = quang; c.beginPath();
    c.moveTo(x - h * 0.14, matDat - h * 1.5); c.lineTo(x + h * 0.14, matDat - h * 1.5);
    c.lineTo(x + h * 0.52, matDat + 8); c.lineTo(x - h * 0.52, matDat + 8);
    c.closePath(); c.fill();
    c.save();
    c.fillStyle = MAU.sanKhau; c.strokeStyle = DO; c.lineWidth = 4;
    c.beginPath(); c.roundRect(x - h * 0.46, matDat + 8, h * 0.92, 28, 14); c.fill(); c.stroke();
    for (let i = 0; i < 5; i++)
      tron(x - h * 0.36 + i * h * 0.18, matDat + 22, 6,
           i % 2 ? "#FFC531" : DO, 0.55 + 0.45 * Math.abs(Math.sin(lt * 4 + i)));
    c.restore();
  }
  const nhayY = tuThe === "nhay"
    ? Math.abs(Math.sin(lt * Math.PI * 2)) * h * (CHUYEN_DONG === "nay" ? 0.13 : 0.09) : 0;
  const dau = veNguoiQue(x, matDat - nhayY, h, tuThe, lt, idx % 2 ? XANH : DO);
  if (tuThe === "nhay" || tuThe === "chao") phaoGiay(x, dau.dauY - h * 0.1, clamp(lt / 1.3), [DO, XANH, "#FFC531", "#F15BB5"]);
  const chu = String(canh.chu || "").split("|")[0].trim();
  const lechBong = BO_CUC === "trai" ? h * 0.18 : BO_CUC === "phai" ? -h * 0.18 : h * 0.12;
  veBongBong(chu, dau.dauX + lechBong, dau.dauY - dau.dauR - 52, st.safe.w * 0.86, p);
  // tiêu đề phim nhỏ ở góc trên (đối xứng với vị trí nhân vật) + gạch nhấn
  const canTieuDe = BO_CUC === "trai" ? "right" : BO_CUC === "san-khau" ? "center" : "left";
  const tx = canTieuDe === "right" ? st.safe.right : canTieuDe === "center" ? st.W / 2 : st.safe.x;
  st.drawText(DATA.ten || "", tx, st.safe.y + 6,
    { size: 30, weight: 800, color: MAU.tieuDeNho, align: canTieuDe, baseline: "top", maxWidth: st.safe.w * 0.8 });
  c.save(); c.font = "800 30px " + FONT;
  const rongTen = Math.min(c.measureText(DATA.ten || "").width, st.safe.w * 0.8);
  c.fillStyle = DO; c.beginPath();
  const gx = canTieuDe === "right" ? tx - rongTen : canTieuDe === "center" ? tx - rongTen / 2 : tx;
  c.roundRect(gx, st.safe.y + 48, Math.min(rongTen, 150), 7, 3.5); c.fill(); c.restore();
}

st.start((t) => {
  let idx = 0;
  for (let i = 0; i < CANH.length; i++) if (t >= CANH[i].batDau) idx = i;
  if (CANH.length) veCanh(CANH[idx], idx, t - CANH[idx].batDau);
});
</script>
</body>
</html>`;
}
