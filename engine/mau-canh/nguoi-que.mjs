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
    matDat: P ? preset.chinh + "26" : "#EFE6D2",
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
  c.fillStyle = MAU.bongBong;                                     // đầu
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
  // "mem" giữ đúng nhịp cũ (ease hai lớp); "nay"/"truot" một lớp để thấy nảy/trượt.
  const tienDo = CHUYEN_DONG === "mem" ? ease(ease(p)) : ease(p);
  const by = y - cao + (1 - tienDo) * 26;
  c.save(); c.globalAlpha = clamp(tienDo);
  if (CHUYEN_DONG === "nay") { // bong bóng phóng vượt cỡ rồi lắng
    const tiLe = 0.7 + 0.3 * tienDo;
    c.translate(bx + rong / 2, by + cao / 2); c.scale(tiLe, tiLe);
    c.translate(-(bx + rong / 2), -(by + cao / 2));
  }
  c.fillStyle = MAU.bongBong; c.strokeStyle = MUC; c.lineWidth = 5;
  c.beginPath(); c.roundRect(bx, by, rong, cao, 28); c.fill(); c.stroke();
  c.beginPath(); // đuôi bong bóng
  c.moveTo(x - 16, by + cao - 4); c.lineTo(x + 6, by + cao + 34); c.lineTo(x + 26, by + cao - 4);
  c.closePath(); c.fillStyle = MAU.bongBong; c.fill();
  c.beginPath(); c.moveTo(x - 16, by + cao - 4); c.lineTo(x + 6, by + cao + 34); c.lineTo(x + 26, by + cao - 4); c.stroke();
  dong.forEach((d, i) => st.drawText(d, bx + rong / 2, by + 34 + co * 0.62 + i * co * 1.28,
    { size: co, weight: 800, color: MUC, align: "center", baseline: "middle", maxWidth: rong - 40 }));
  c.restore();
}

function veCanh(canh, idx, lt) {
  const p = lt / 0.45;
  const matDat = st.safe.y + st.safe.h * (BO_CUC === "san-khau" ? 0.8 : 0.86);
  // nền: trời giấy + mặt đất + mây/trang trí tối giản
  c.fillStyle = MAU.nen; c.fillRect(0, 0, st.W, st.H);
  c.fillStyle = MAU.matDat; c.fillRect(0, matDat, st.W, st.H - matDat);
  c.strokeStyle = MUC; c.lineWidth = 5;
  c.beginPath(); c.moveTo(0, matDat); c.lineTo(st.W, matDat); c.stroke();
  c.strokeStyle = MAU.vachDat; c.lineWidth = 4;
  for (let i = 0; i < 5; i++) {
    const gx = st.safe.x + (i * 0.23 + 0.05) * st.safe.w;
    c.beginPath(); c.moveTo(gx, matDat + 26); c.lineTo(gx + 54, matDat + 26); c.stroke();
  }
  let h = st.isPortrait ? st.safe.h * 0.42 : st.safe.h * 0.62;
  if (BO_CUC === "san-khau") h *= 1.15;
  if (CHUYEN_DONG === "nay") h *= 0.92 + 0.08 * ease(lt / 0.5); // nảy vào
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
  if (BO_CUC === "san-khau") { // bục sân khấu dưới chân
    c.save();
    c.fillStyle = MAU.sanKhau; c.strokeStyle = DO; c.lineWidth = 4;
    c.beginPath();
    c.roundRect(x - h * 0.45, matDat + 10, h * 0.9, 26, 13);
    c.fill(); c.stroke();
    c.restore();
  }
  const nhayY = tuThe === "nhay"
    ? Math.abs(Math.sin(lt * Math.PI * 2)) * h * (CHUYEN_DONG === "nay" ? 0.13 : 0.09) : 0;
  const dau = veNguoiQue(x, matDat - nhayY, h, tuThe, lt, idx % 2 ? XANH : DO);
  const chu = String(canh.chu || "").split("|")[0].trim();
  const lechBong = BO_CUC === "trai" ? h * 0.18 : BO_CUC === "phai" ? -h * 0.18 : h * 0.12;
  veBongBong(chu, dau.dauX + lechBong, dau.dauY - dau.dauR - 46, st.safe.w * 0.86, p);
  // tiêu đề phim nhỏ ở góc trên (đối xứng với vị trí nhân vật)
  const canTieuDe = BO_CUC === "trai" ? "right" : BO_CUC === "san-khau" ? "center" : "left";
  st.drawText(DATA.ten || "",
    canTieuDe === "right" ? st.safe.right : canTieuDe === "center" ? st.W / 2 : st.safe.x,
    st.safe.y + 6,
    { size: 30, weight: 800, color: MAU.tieuDeNho, align: canTieuDe, baseline: "top", maxWidth: st.safe.w * 0.8 });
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
