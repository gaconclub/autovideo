// Mẫu cảnh "người que" (stickman): nhân vật que vẽ bằng code diễn theo cảnh,
// bong bóng thoại chứa CHỮ, lời dẫn đọc bằng giọng VieNeu/edge-tts.
// Họ phong cách lấy cảm hứng từ thư viện stickman-video-director (MIT,
// github.com/gaconclub/stickman-video-director, phong cách B1 Minimal Line Art);
// nhân vật và chuyển động ở đây vẽ lại hoàn toàn bằng code trong repo này.
// HÌNH của mỗi cảnh: dung | di | chi-tay | noi | nhay | suy-nghi | chao

const thoatHtml = (s) =>
  String(s ?? "").replace(/[&<>"]/g, (ch) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);

export function taoTrang(data) {
  const duLieu = JSON.stringify(data).replace(/</g, "\\u003c");
  const tieuDe = thoatHtml(data.ten || "Video người que");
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
const CANH = Array.isArray(DATA.canh) ? DATA.canh : [];
const tenChuong = (c, i) => String(c.chu || "").split("|")[0].trim() || ("Cảnh " + (i + 1));

const st = new ExplainerStage({
  id: "nguoi-que",
  title: DATA.ten || "Video người que",
  bg: "#FBF7EE",
  fps: 30,
  aspect: DATA.kho === "16:9" ? "16:9" : "9:16",
  duration: DATA.tongThoiLuong,
  chapters: CANH.map((c, i) => ({ start: c.batDau, end: c.batDau + c.thoiLuong, title: tenChuong(c, i) })),
  events: CANH.slice(1).map((c) => ({ t: c.batDau, sfx: "whoosh", gain: 0.4 })),
});
st.meta.bgm = DATA.nhac;
st.meta.lang = "vi";
st.meta.voice = DATA.giong || "nam";
st.meta.narration = CANH.filter((c) => String(c.loiDan || "").trim())
  .map((c) => ({ at: c.batDau + 0.35, text: c.loiDan }));

const c = st.ctx;
const FONT = '"Be Vietnam Pro", sans-serif';
const MUC = "#1D2433", DO = "#E4572E", XANH = "#2A9D8F";
const ease = (u) => Easing.easeOutCubic(clamp(u));

// Người que tại (x, matDat), cao h. tuThe quyết định tay/chân; pha = nhịp chuyển động.
function veNguoiQue(x, matDat, h, tuThe, pha, mauAo) {
  const dauR = h * 0.13;
  const coY = matDat - h * 0.52;           // hông
  const vaiY = matDat - h * 0.78;          // vai
  const dauY = vaiY - dauR - h * 0.03;
  const nhip = Math.sin(pha * Math.PI * 2);
  let tayTrai, tayPhai, chanTrai, chanPhai, nghieng = 0;
  const daiTay = h * 0.34, daiChan = h * 0.52;
  if (tuThe === "di") {
    tayTrai = [x + nhip * h * 0.16, vaiY + daiTay * 0.92];
    tayPhai = [x - nhip * h * 0.16, vaiY + daiTay * 0.92];
    chanTrai = [x + nhip * h * 0.2, matDat - Math.max(0, -nhip) * h * 0.05];
    chanPhai = [x - nhip * h * 0.2, matDat - Math.max(0, nhip) * h * 0.05];
  } else if (tuThe === "chi-tay") {
    tayPhai = [x + daiTay * 0.95, vaiY - h * 0.1 + Math.sin(pha * Math.PI * 4) * 4];
    tayTrai = [x - daiTay * 0.45, vaiY + daiTay * 0.85];
    chanTrai = [x - h * 0.14, matDat]; chanPhai = [x + h * 0.14, matDat];
  } else if (tuThe === "chao") {
    tayPhai = [x + daiTay * 0.55, vaiY - daiTay * 0.8 + Math.sin(pha * Math.PI * 6) * h * 0.05];
    tayTrai = [x - daiTay * 0.45, vaiY + daiTay * 0.85];
    chanTrai = [x - h * 0.13, matDat]; chanPhai = [x + h * 0.13, matDat];
  } else if (tuThe === "nhay") {
    const bay = Math.abs(Math.sin(pha * Math.PI * 2));
    tayTrai = [x - daiTay * 0.8, vaiY - daiTay * (0.3 + bay * 0.6)];
    tayPhai = [x + daiTay * 0.8, vaiY - daiTay * (0.3 + bay * 0.6)];
    chanTrai = [x - h * 0.18, matDat - bay * h * 0.04];
    chanPhai = [x + h * 0.18, matDat - bay * h * 0.04];
  } else if (tuThe === "suy-nghi") {
    tayPhai = [x + dauR * 0.7, dauY + dauR * 0.9];
    tayTrai = [x - daiTay * 0.3, vaiY + daiTay * 0.7];
    chanTrai = [x - h * 0.13, matDat]; chanPhai = [x + h * 0.13, matDat];
    nghieng = 0.06;
  } else { // dung / noi: đứng, tay cử động nhẹ khi nói
    const vung = tuThe === "noi" ? Math.sin(pha * Math.PI * 4) * h * 0.05 : 0;
    tayTrai = [x - daiTay * 0.5, vaiY + daiTay * 0.82 + vung];
    tayPhai = [x + daiTay * 0.5, vaiY + daiTay * 0.82 - vung];
    chanTrai = [x - h * 0.13, matDat]; chanPhai = [x + h * 0.13, matDat];
  }
  c.strokeStyle = MUC; c.lineWidth = Math.max(7, h * 0.028); c.lineCap = "round"; c.lineJoin = "round";
  const duong = (a, b) => { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); };
  duong([x, coY], chanTrai); duong([x, coY], chanPhai);          // chân
  c.strokeStyle = mauAo;                                          // thân áo màu
  duong([x + nghieng * h, vaiY], [x, coY]);
  c.strokeStyle = MUC;
  duong([x + nghieng * h, vaiY], tayTrai); duong([x + nghieng * h, vaiY], tayPhai); // tay
  c.fillStyle = "#FFFFFF";                                        // đầu
  c.beginPath(); c.arc(x + nghieng * h, dauY, dauR, 0, Math.PI * 2); c.fill(); c.stroke();
  c.fillStyle = MUC;                                              // mắt + miệng
  const matY = dauY - dauR * 0.12;
  c.beginPath(); c.arc(x + nghieng * h - dauR * 0.34, matY, dauR * 0.09, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(x + nghieng * h + dauR * 0.34, matY, dauR * 0.09, 0, Math.PI * 2); c.fill();
  c.lineWidth = Math.max(4, h * 0.014);
  c.beginPath();
  if (tuThe === "noi") c.arc(x + nghieng * h, dauY + dauR * 0.42, dauR * (0.16 + 0.1 * Math.abs(Math.sin(pha * Math.PI * 6))), 0, Math.PI * 2);
  else c.arc(x + nghieng * h, dauY + dauR * 0.28, dauR * 0.42, 0.15 * Math.PI, 0.85 * Math.PI);
  c.stroke();
  return { dauX: x + nghieng * h, dauY, dauR };
}

function veBongBong(text, x, y, rongToiDa, p) {
  if (!text) return;
  const co = st.isPortrait ? 44 : 40;
  c.font = "800 " + co + "px " + FONT;
  const tu = text.split(/\\s+/); const dong = []; let hien = "";
  for (const w of tu) {
    const thu = hien ? hien + " " + w : w;
    if (c.measureText(thu).width > rongToiDa - 56 && hien) { dong.push(hien); hien = w; } else hien = thu;
  }
  if (hien) dong.push(hien);
  const rong = Math.min(rongToiDa, Math.max(...dong.map((d) => c.measureText(d).width)) + 56);
  const cao = dong.length * co * 1.28 + 44;
  const bx = Math.min(Math.max(st.safe.x, x - rong / 2), st.safe.x + st.safe.w - rong);
  const by = y - cao + (1 - ease(p)) * 26;
  c.save(); c.globalAlpha = ease(p);
  c.fillStyle = "#FFFFFF"; c.strokeStyle = MUC; c.lineWidth = 5;
  c.beginPath(); c.roundRect(bx, by, rong, cao, 28); c.fill(); c.stroke();
  c.beginPath(); // đuôi bong bóng
  c.moveTo(x - 16, by + cao - 4); c.lineTo(x + 6, by + cao + 34); c.lineTo(x + 26, by + cao - 4);
  c.closePath(); c.fillStyle = "#FFFFFF"; c.fill();
  c.beginPath(); c.moveTo(x - 16, by + cao - 4); c.lineTo(x + 6, by + cao + 34); c.lineTo(x + 26, by + cao - 4); c.stroke();
  dong.forEach((d, i) => st.drawText(d, bx + rong / 2, by + 34 + co * 0.62 + i * co * 1.28,
    { size: co, weight: 800, color: MUC, align: "center", baseline: "middle", maxWidth: rong - 40 }));
  c.restore();
}

function veCanh(canh, idx, lt) {
  const p = ease(lt / 0.45);
  const matDat = st.safe.y + st.safe.h * 0.86;
  // nền: trời giấy + mặt đất + mây/trang trí tối giản
  c.fillStyle = "#FBF7EE"; c.fillRect(0, 0, st.W, st.H);
  c.fillStyle = "#EFE6D2"; c.fillRect(0, matDat, st.W, st.H - matDat);
  c.strokeStyle = MUC; c.lineWidth = 5;
  c.beginPath(); c.moveTo(0, matDat); c.lineTo(st.W, matDat); c.stroke();
  c.strokeStyle = "#C9BFA6"; c.lineWidth = 4;
  for (let i = 0; i < 5; i++) {
    const gx = st.safe.x + (i * 0.23 + 0.05) * st.safe.w;
    c.beginPath(); c.moveTo(gx, matDat + 26); c.lineTo(gx + 54, matDat + 26); c.stroke();
  }
  const h = st.isPortrait ? st.safe.h * 0.42 : st.safe.h * 0.62;
  const tuThe = canh.hinh || "dung";
  let x = st.W / 2;
  if (tuThe === "di") x = st.safe.x + st.safe.w * (0.18 + 0.64 * clamp(lt / Math.max(1, canh.thoiLuong - 0.4)));
  const nhayY = tuThe === "nhay" ? Math.abs(Math.sin(lt * Math.PI * 2)) * h * 0.09 : 0;
  const dau = veNguoiQue(x, matDat - nhayY, h, tuThe, lt, idx % 2 ? XANH : DO);
  const chu = String(canh.chu || "").split("|")[0].trim();
  veBongBong(chu, dau.dauX + h * 0.12, dau.dauY - dau.dauR - 46, st.safe.w * 0.86, p);
  // tiêu đề phim nhỏ ở góc trên
  st.drawText(DATA.ten || "", st.safe.x, st.safe.y + 6,
    { size: 30, weight: 800, color: "#8A7F63", align: "left", baseline: "top", maxWidth: st.safe.w * 0.8 });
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
