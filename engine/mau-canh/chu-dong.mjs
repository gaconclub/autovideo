// Mẫu cảnh "chữ động" (kinetic typography): nền navy tối, chữ lớn chuyển động,
// số đếm tăng dần, thẻ chip và sóng âm. taoTrang(data) trả về index.html hoàn chỉnh.

const thoatHtml = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (ch) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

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

export function taoTrang(data) {
  // Nhúng dữ liệu an toàn: thoát mọi dấu "<" để không vỡ thẻ script.
  const duLieu = JSON.stringify(data).replace(/</g, "\\u003c");
  const tieuDe = thoatHtml(data.ten || "Video giải thích");
  const preset = docPreset(data, ["#0B1020", "#F5F7FF", "#FFD166"], {
    "can-trai": "can-trai", "trai": "can-trai",
    "neo-tren": "neo-tren", "tren": "neo-tren", "tieu-de-tren": "neo-tren",
    "neo-duoi": "neo-duoi", "duoi": "neo-duoi",
    "can-giua": "mac-dinh", "giua": "mac-dinh",
  });
  const P = preset.coBangMau;
  // nen = nền, chinh = chữ/màu chính, nhan = điểm nhấn (dòng 2, số, chip, sóng).
  const muc = P ? mauChuTren(preset.nen, preset.chinh) : "#F5F7FF";
  const mau = {
    nen: preset.nen, chinh: preset.chinh, nhan: preset.nhan,
    muc: muc,
    mo: P ? muc + "B3" : "#9AA7C7",
    vong: P ? [preset.nhan, preset.chinh, preset.nhan, preset.chinh, preset.nhan]
      : ["#FFD166", "#4CC9F0", "#EF476F", "#06D6A0", "#B388FF"],
    chuChip: P ? [mauChuTren(preset.nhan, "#141414"), mauChuTren(preset.chinh, "#141414"),
      mauChuTren(preset.nhan, "#141414"), mauChuTren(preset.chinh, "#141414"),
      mauChuTren(preset.nhan, "#141414")]
      : ["#141414", "#141414", "#141414", "#141414", "#141414"],
    songPhu: P ? preset.chinh : "#4CC9F0",
    cham: P ? preset.chinh + "29" : "rgba(120,150,255,0.16)",
    duongTienTrinh: P ? muc + "47" : "rgba(154,167,199,0.28)",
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
import { clamp, Easing, lerp } from "/core/runtime/motion.js";

const DATA = ${duLieu};
const PRESET = ${JSON.stringify(preset).replace(/</g, "\\u003c")};
const MAU_PRESET = ${JSON.stringify(mau)};
const CANH = Array.isArray(DATA.canh) ? DATA.canh : [];

// Tiêu đề chương: dòng chữ đầu tiên của cảnh, cắt ngắn nếu quá dài.
const tenChuong = (c, i) => {
  const dong = String(c.chu || "").split("|")[0].trim();
  const ten = dong || ("Cảnh " + (i + 1));
  return ten.length > 42 ? ten.slice(0, 41).trim() + "…" : ten;
};

// Hiệu ứng âm thanh: whoosh khi chuyển cảnh, pop khi chữ hiện.
const suKien = [];
CANH.forEach((c, i) => {
  if (i > 0) suKien.push({ t: c.batDau, sfx: "whoosh", gain: 0.5 });
  suKien.push({ t: c.batDau + 0.35, sfx: "pop", gain: 0.55 });
  if (c.hinh === "dong-dau") suKien.push({ t: c.batDau + 0.1, sfx: "stamp", gain: 0.6 });
});

const st = new ExplainerStage({
  id: "chu-dong",
  title: DATA.ten || "Video giải thích",
  bg: MAU_PRESET.nen,
  fps: 30,
  aspect: DATA.kho === "16:9" ? "16:9" : "9:16",
  duration: DATA.tongThoiLuong,
  chapters: CANH.map((c, i) => ({
    start: c.batDau,
    end: c.batDau + c.thoiLuong,
    title: tenChuong(c, i),
  })),
  events: suKien,
});
st.meta.bgm = DATA.nhac;
st.meta.preset = PRESET;
st.meta.tenPhongCach = PRESET.tenPhongCach;
st.meta.lang = "vi";
st.meta.voice = DATA.giong || "nam";
// Lời dẫn từng cảnh, bắt đầu sau khi cảnh mở 0,35 giây.
st.meta.narration = CANH
  .filter((c) => String(c.loiDan || "").trim())
  .map((c) => ({ at: c.batDau + 0.35, text: c.loiDan }));

const c = st.ctx;
const FONT = '"Be Vietnam Pro", sans-serif';
const MUC = MAU_PRESET.muc, MO = MAU_PRESET.mo;
const MAU = MAU_PRESET.vong;
// boCuc: "mac-dinh" căn giữa; "can-trai" mọi khối căn trái;
// "neo-tren" cụm nội dung neo đỉnh; "neo-duoi" neo đáy trên thanh tiến trình.
const CAN_TRAI = PRESET.boCuc === "can-trai";
const xChu = () => CAN_TRAI ? st.safe.x : st.W / 2;
const canChu = () => CAN_TRAI ? "left" : "center";

// chuyenDong: "mem" easeOutCubic/Quart như mặc định, "nay" easeOutBack
// (chữ/chip phóng vượt cỡ rồi lắng), "truot" easeOutQuart + trượt ngang vào.
const CHUYEN_DONG = PRESET.chuyenDong;
const ease = (u) => CHUYEN_DONG === "nay" ? Easing.easeOutBack(clamp(u))
  : CHUYEN_DONG === "truot" ? Easing.easeOutQuart(clamp(u))
  : Easing.easeOutCubic(clamp(u));
const easeNhanh = (u) => CHUYEN_DONG === "nay" ? Easing.easeOutBack(clamp(u))
  : Easing.easeOutQuart(clamp(u));
const nhay = (u) => CHUYEN_DONG === "truot" ? 0 : (1 - ease(u)) * 64; // độ trượt lên khi hiện
const truotX = (u, xa) => CHUYEN_DONG === "truot" ? (1 - clamp(ease(u))) * (xa || 90) : 0;

// Đo chiều rộng chữ để tự thu nhỏ cho vừa vùng an toàn.
function doChu(text, size, weight) {
  c.font = weight + " " + size + "px " + FONT;
  return c.measureText(text).width;
}
function coChuVua(dong, coGoc, rongToiDa, weight) {
  let co = coGoc;
  for (const d of dong) {
    const w = doChu(d, coGoc, weight);
    if (w > rongToiDa) co = Math.min(co, (coGoc * rongToiDa) / w);
  }
  return Math.max(40, co);
}

// Định dạng số kiểu Việt Nam: hàng nghìn cách bằng ".", thập phân bằng ",".
function dinhDangSo(v, soLe) {
  const s = Math.abs(v).toFixed(soLe);
  const [nguyen, le] = s.split(".");
  const nhom = nguyen.replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".");
  return (v < 0 ? "-" : "") + nhom + (le ? "," + le : "");
}

// Nền: navy tối, quầng sáng màu nhấn và lưới chấm trôi nhẹ (xác định theo t).
function veNen(t, mauNhan) {
  c.fillStyle = MAU_PRESET.nen;
  c.fillRect(0, 0, st.W, st.H);
  const gx = st.W / 2 + 90 * Math.sin(t * 0.35);
  const gy = st.H * (st.isPortrait ? 0.38 : 0.44) + 60 * Math.cos(t * 0.28);
  const banKinh = Math.max(st.W, st.H) * 0.62;
  const quang = c.createRadialGradient(gx, gy, 0, gx, gy, banKinh);
  quang.addColorStop(0, mauNhan + "2E"); // màu nhấn mờ ~18%
  quang.addColorStop(1, MAU_PRESET.nen + "00");
  c.fillStyle = quang;
  c.fillRect(0, 0, st.W, st.H);

  c.fillStyle = MAU_PRESET.cham;
  const cot = st.isPortrait ? 9 : 16, hang = st.isPortrait ? 16 : 9;
  for (let i = 0; i < cot; i++) {
    for (let j = 0; j < hang; j++) {
      const x = (i + 0.5) * (st.W / cot) + 14 * Math.sin(t * 0.7 + i * 1.7 + j);
      const y = (j + 0.5) * (st.H / hang) + 14 * Math.cos(t * 0.6 + j * 1.3 + i);
      c.beginPath();
      c.arc(x, y, 4, 0, Math.PI * 2);
      c.fill();
    }
  }
}

// Tiêu đề lớn: từng dòng trượt lên so le, dòng hai dùng màu nhấn.
// hinh "dong-dau": chữ đóng dấu, phóng to rồi thu về đúng cỡ.
function veTieuDe(canh, u, yDau, coChu, mauNhan, alphaCanh) {
  const dong = String(canh.chu || "").split("|").map((s) => s.trim()).filter(Boolean);
  if (!dong.length) return 0;
  const dongCao = coChu * 1.18;
  dong.forEach((text, i) => {
    let a, ty, tx = 0, co = coChu;
    if (canh.hinh === "dong-dau") {
      const p = easeNhanh((u - i * 0.16) / 0.45);
      a = clamp(p);
      ty = 0;
      co = coChu * lerp(1.65, 1, clamp(p)); // đóng dấu: từ lớn thu về
      tx = truotX((u - i * 0.16) / 0.45, 70) * (i % 2 ? -1 : 1);
    } else {
      const p = (u - i * 0.28) / 0.6;
      a = clamp(ease(p));
      ty = nhay(p);
      tx = truotX(p, 90) * (i % 2 ? -1 : 1); // dòng lẻ trượt từ phải, chẵn từ trái
      if (CHUYEN_DONG === "nay") co = coChu * lerp(0.86, 1, ease(p));
    }
    if (a <= 0) return;
    st.drawText(text, xChu() + tx, yDau + dongCao * (i + 0.5) + ty, {
      family: FONT, size: co, weight: 800,
      color: i === 1 ? mauNhan : MUC, alpha: a * alphaCanh,
      align: canChu(), baseline: "middle", maxWidth: st.safe.w,
    });
  });
  // Gạch chân màu nhấn giãn ra dưới tiêu đề khi đóng dấu.
  if (canh.hinh === "dong-dau") {
    const p = easeNhanh((u - 0.3) / 0.5);
    if (p > 0) {
      const rong = Math.min(st.safe.w * 0.55, 520) * p;
      c.save();
      c.globalAlpha = p * alphaCanh;
      c.fillStyle = mauNhan;
      c.beginPath();
      c.roundRect((CAN_TRAI ? st.safe.x : st.W / 2 - rong / 2), yDau + dongCao * dong.length + 14, rong, 10, 5);
      c.fill();
      c.restore();
    }
  }
  return dongCao * dong.length;
}

// Số khổng lồ đếm tăng dần trong ~60% đầu cảnh, kèm đơn vị và nhãn.
function veSo(canh, u, yDau, mauNhan, alphaCanh) {
  const so = canh.so;
  const chuoiCuoi = dinhDangSo(so.giaTri, soLeCua(so.giaTri));
  const coSo = coChuVua([chuoiCuoi], st.isPortrait ? 330 : 350, st.safe.w, 800);
  const tien = ease(u / Math.max(0.4, canh.thoiLuong * 0.6));
  const giaTri = so.giaTri * tien;
  const a = clamp(ease(u / 0.4)) * alphaCanh;
  const coSoVe = CHUYEN_DONG === "nay" ? coSo * lerp(0.88, 1, ease(u / 0.4)) : coSo;
  st.drawText(dinhDangSo(giaTri, soLeCua(so.giaTri)), xChu() + truotX(u / 0.4, 80), yDau + coSo * 0.55, {
    family: FONT, size: coSoVe, weight: 800, color: mauNhan, alpha: a,
    align: canChu(), baseline: "middle", maxWidth: st.safe.w,
  });
  let y = yDau + coSo * 1.12;
  if (so.donVi) {
    const p = (u - 0.45) / 0.55;
    st.drawText(so.donVi, xChu() + truotX(p, 70), y + 44 + nhay(p), {
      family: FONT, size: st.isPortrait ? 72 : 80, weight: 800, color: MUC,
      alpha: clamp(ease(p)) * alphaCanh, align: canChu(), baseline: "middle",
      maxWidth: st.safe.w,
    });
    y += 104;
  }
  if (so.nhan) {
    const p = (u - 0.75) / 0.55;
    st.drawText(so.nhan, xChu() + truotX(p, 70), y + 36 + nhay(p), {
      family: FONT, size: st.isPortrait ? 46 : 50, weight: 600, color: MO,
      alpha: clamp(ease(p)) * alphaCanh, align: canChu(), baseline: "middle",
      maxWidth: st.safe.w,
    });
    y += 84;
  }
  return y - yDau;
}
function soLeCua(v) {
  if (Number.isInteger(v)) return 0;
  const s = String(v).split(".")[1] || "";
  return Math.min(2, s.length);
}

// Sóng âm: các cột nhấp nhô xác định theo thời gian cục bộ u.
function veSongAm(u, yDau, mauNhan, alphaCanh) {
  const cao = st.isPortrait ? 210 : 190;
  const soCot = st.isPortrait ? 26 : 34;
  const rongCot = st.isPortrait ? 22 : 26, khe = 12;
  const tongRong = soCot * rongCot + (soCot - 1) * khe;
  const giuaY = yDau + cao / 2;
  for (let i = 0; i < soCot; i++) {
    const lon = ease((u - 0.55 - i * 0.03) / 0.5);
    if (lon <= 0) continue;
    const h = (56 + (cao - 56) * Math.abs(Math.sin(i * 1.37 + u * 5.2))) * lon;
    c.save();
    c.globalAlpha = alphaCanh;
    c.fillStyle = i % 3 === 0 ? mauNhan : MAU_PRESET.songPhu;
    c.beginPath();
    c.roundRect((CAN_TRAI ? st.safe.x : st.W / 2 - tongRong / 2) + truotX(u / 0.6, 60) + i * (rongCot + khe), giuaY - h / 2, rongCot, h, 10);
    c.fill();
    c.restore();
  }
  return cao;
}

// Thẻ chip xếp lưới, hiện so le kiểu nảy lên; hinh "the" làm chip to và đậm hơn.
function kichThuocChip(canh) {
  const n = (canh.the || []).length;
  const noiBat = canh.hinh === "the";
  const cot = st.isPortrait ? Math.min(2, n) : Math.min(4, n);
  const khe = 28;
  const rong = Math.min(470, (st.safe.w - (cot - 1) * khe) / cot);
  const cao = (st.isPortrait ? 104 : 92) * (noiBat ? 1.18 : 1);
  const hang = Math.ceil(n / cot);
  return { n, cot, hang, khe, rong, cao, noiBat, tongCao: hang * cao + (hang - 1) * khe };
}
function veChip(canh, u, yDau, alphaCanh) {
  const k = kichThuocChip(canh);
  if (!k.n) return 0;
  canh.the.forEach((text, i) => {
    const p = (u - 0.9 - i * 0.22) / 0.5;
    const a = ease(p);
    if (a <= 0) return;
    const hang = Math.floor(i / k.cot);
    const trongHang = Math.min(k.cot, k.n - hang * k.cot); // hàng cuối căn giữa
    const tongRong = trongHang * k.rong + (trongHang - 1) * k.khe;
    const x = (CAN_TRAI ? st.safe.x : st.W / 2 - tongRong / 2)
      + truotX(p, 64) + (i % k.cot) * (k.rong + k.khe);
    const y = yDau + hang * (k.cao + k.khe) + nhay(p) * 0.7;
    const mau = MAU[i % MAU.length];
    const tiLe = lerp(0.82, 1, a); // nảy nhẹ khi hiện
    c.save();
    c.translate(x + k.rong / 2, y + k.cao / 2);
    c.scale(tiLe, tiLe);
    c.globalAlpha = clamp(a) * alphaCanh;
    c.fillStyle = k.noiBat ? mau : mau + "24"; // đậm hẳn khi là hiệu ứng "the"
    c.strokeStyle = mau;
    c.lineWidth = 3;
    c.beginPath();
    c.roundRect(-k.rong / 2, -k.cao / 2, k.rong, k.cao, 26);
    c.fill();
    c.stroke();
    c.restore();
    st.drawText(text, x + k.rong / 2, y + k.cao / 2 + 2, {
      family: FONT, size: (st.isPortrait ? 48 : 46) * (k.noiBat ? 1.12 : 1),
      weight: 800, color: k.noiBat ? MAU_PRESET.chuChip[i % MAU.length] : MUC, alpha: clamp(a) * alphaCanh,
      align: "center", baseline: "middle", maxWidth: k.rong - 36,
    });
  });
  return k.tongCao;
}

// Thanh tiến trình chia đoạn theo cảnh ở đáy vùng an toàn.
function veTienTrinh(t) {
  if (!CANH.length) return;
  const y = st.safe.bottom - 14, cao = 8, khe = 10;
  const rongDoan = (st.safe.w - khe * (CANH.length - 1)) / CANH.length;
  CANH.forEach((canh, i) => {
    const x = st.safe.x + i * (rongDoan + khe);
    c.fillStyle = MAU_PRESET.duongTienTrinh;
    c.beginPath(); c.roundRect(x, y, rongDoan, cao, 4); c.fill();
    const phan = clamp((t - canh.batDau) / Math.max(0.1, canh.thoiLuong));
    if (phan > 0) {
      c.fillStyle = MAU[i % MAU.length];
      c.beginPath(); c.roundRect(x, y, rongDoan * phan, cao, 4); c.fill();
    }
  });
}

// Vẽ một cảnh: tính chiều cao các khối rồi căn giữa trong vùng an toàn.
function veCanh(canh, idx, u) {
  const mauNhan = MAU[idx % MAU.length];
  // Mờ dần ở 0,25 giây cuối (trừ cảnh cuối) để chuyển cảnh êm.
  const alphaCanh = idx < CANH.length - 1
    ? clamp((canh.thoiLuong - u) / 0.25)
    : 1;

  const dong = String(canh.chu || "").split("|").map((s) => s.trim()).filter(Boolean);
  const coTieuDe = canh.so
    ? coChuVua(dong, st.isPortrait ? 68 : 76, st.safe.w, 800)
    : coChuVua(dong, st.isPortrait ? 124 : 136, st.safe.w, 800);
  const caoTieuDe = dong.length ? coTieuDe * 1.18 * dong.length : 0;

  // Chiều cao ước lượng từng khối để căn giữa cả cụm.
  let caoSo = 0;
  if (canh.so) {
    const chuoiCuoi = dinhDangSo(canh.so.giaTri, soLeCua(canh.so.giaTri));
    const coSo = coChuVua([chuoiCuoi], st.isPortrait ? 330 : 350, st.safe.w, 800);
    caoSo = coSo * 1.12 + (canh.so.donVi ? 104 : 0) + (canh.so.nhan ? 84 : 0);
  }
  const caoSong = canh.hinh === "song-am" ? (st.isPortrait ? 210 : 190) : 0;
  const caoChip = (canh.the || []).length ? kichThuocChip(canh).tongCao : 0;
  const khoi = [caoTieuDe, caoSo, caoSong, caoChip].filter((h) => h > 0);
  const kheKhoi = st.isPortrait ? 64 : 52;
  const tongCao = khoi.reduce((a, b) => a + b, 0) + kheKhoi * Math.max(0, khoi.length - 1);
  // Chừa chỗ cho thanh tiến trình ở đáy.
  const vungCao = st.safe.h - 70;
  let y = PRESET.boCuc === "neo-tren" ? st.safe.y + 96
    : PRESET.boCuc === "neo-duoi" ? st.safe.y + Math.max(96, vungCao - tongCao)
    : st.safe.y + Math.max(0, (vungCao - tongCao) / 2);

  if (caoTieuDe) { veTieuDe(canh, u, y, coTieuDe, mauNhan, alphaCanh); y += caoTieuDe + kheKhoi; }
  if (canh.so) { veSo(canh, u, y, mauNhan, alphaCanh); y += caoSo + kheKhoi; }
  if (caoSong) { veSongAm(u, y, mauNhan, alphaCanh); y += caoSong + kheKhoi; }
  if (caoChip) veChip(canh, u, y, alphaCanh);

  // Nhãn chương nhỏ ở góc trên trái: số thứ tự và tên cảnh.
  const nhan = String(idx + 1).padStart(2, "0") + " / " +
    String(CANH.length).padStart(2, "0") + "  ·  " + tenChuong(canh, idx);
  st.drawText(nhan, st.safe.x, st.safe.y + 6, {
    family: FONT, size: st.isPortrait ? 32 : 30, weight: 600, color: MO,
    alpha: 0.85 * alphaCanh, align: "left", baseline: "top",
    maxWidth: st.safe.w * 0.85,
  });
}

await Promise.all([
  document.fonts.load('800 80px "Be Vietnam Pro"'),
  document.fonts.load('600 40px "Be Vietnam Pro"'),
]).catch(() => {});

st.start((t) => {
  let idx = 0;
  for (let i = 0; i < CANH.length; i++) if (t >= CANH[i].batDau) idx = i;
  veNen(t, MAU[idx % MAU.length]);
  if (CANH.length) veCanh(CANH[idx], idx, t - CANH[idx].batDau);
  veTienTrinh(t);
});
</script>
</body>
</html>
`;
}
