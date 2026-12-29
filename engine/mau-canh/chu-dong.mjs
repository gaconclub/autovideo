// Mẫu cảnh "chữ động" (kinetic typography): nền navy tối, chữ lớn chuyển động,
// số đếm tăng dần, thẻ chip và sóng âm. taoTrang(data) trả về index.html hoàn chỉnh.

const thoatHtml = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (ch) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

export function taoTrang(data) {
  // Nhúng dữ liệu an toàn: thoát mọi dấu "<" để không vỡ thẻ script.
  const duLieu = JSON.stringify(data).replace(/</g, "\\u003c");
  const tieuDe = thoatHtml(data.ten || "Video giải thích");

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
  bg: "#0B1020",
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
st.meta.lang = "vi";
st.meta.voice = DATA.giong || "nam";
// Lời dẫn từng cảnh, bắt đầu sau khi cảnh mở 0,35 giây.
st.meta.narration = CANH
  .filter((c) => String(c.loiDan || "").trim())
  .map((c) => ({ at: c.batDau + 0.35, text: c.loiDan }));

const c = st.ctx;
const FONT = '"Be Vietnam Pro", sans-serif';
const MUC = "#F5F7FF", MO = "#9AA7C7";
const MAU = ["#FFD166", "#4CC9F0", "#EF476F", "#06D6A0", "#B388FF"];

// Mọi chuyển động đều ease-out, thuần hàm của thời gian.
const ease = (u) => Easing.easeOutCubic(clamp(u));
const easeNhanh = (u) => Easing.easeOutQuart(clamp(u));
const nhay = (u) => (1 - ease(u)) * 64; // độ trượt lên khi hiện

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
  c.fillStyle = "#0B1020";
  c.fillRect(0, 0, st.W, st.H);
  const gx = st.W / 2 + 90 * Math.sin(t * 0.35);
  const gy = st.H * (st.isPortrait ? 0.38 : 0.44) + 60 * Math.cos(t * 0.28);
  const banKinh = Math.max(st.W, st.H) * 0.62;
  const quang = c.createRadialGradient(gx, gy, 0, gx, gy, banKinh);
  quang.addColorStop(0, mauNhan + "2E"); // màu nhấn mờ ~18%
  quang.addColorStop(1, "rgba(11,16,32,0)");
  c.fillStyle = quang;
  c.fillRect(0, 0, st.W, st.H);

  c.fillStyle = "rgba(120,150,255,0.16)";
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
    let a, ty, co = coChu;
    if (canh.hinh === "dong-dau") {
      const p = easeNhanh((u - i * 0.16) / 0.45);
      a = p;
      ty = 0;
      co = coChu * lerp(1.65, 1, p); // đóng dấu: từ lớn thu về
    } else {
      const p = (u - i * 0.28) / 0.6;
      a = ease(p);
      ty = nhay(p);
    }
    if (a <= 0) return;
    st.drawText(text, st.W / 2, yDau + dongCao * (i + 0.5) + ty, {
      family: FONT, size: co, weight: 800,
      color: i === 1 ? mauNhan : MUC, alpha: a * alphaCanh,
      align: "center", baseline: "middle", maxWidth: st.safe.w,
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
      c.roundRect(st.W / 2 - rong / 2, yDau + dongCao * dong.length + 14, rong, 10, 5);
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
  const a = ease(u / 0.4) * alphaCanh;
  st.drawText(dinhDangSo(giaTri, soLeCua(so.giaTri)), st.W / 2, yDau + coSo * 0.55, {
    family: FONT, size: coSo, weight: 800, color: mauNhan, alpha: a,
    align: "center", baseline: "middle", maxWidth: st.safe.w,
  });
  let y = yDau + coSo * 1.12;
  if (so.donVi) {
    const p = (u - 0.45) / 0.55;
    st.drawText(so.donVi, st.W / 2, y + 44 + nhay(p), {
      family: FONT, size: st.isPortrait ? 72 : 80, weight: 800, color: MUC,
      alpha: ease(p) * alphaCanh, align: "center", baseline: "middle",
      maxWidth: st.safe.w,
    });
    y += 104;
  }
  if (so.nhan) {
    const p = (u - 0.75) / 0.55;
    st.drawText(so.nhan, st.W / 2, y + 36 + nhay(p), {
      family: FONT, size: st.isPortrait ? 46 : 50, weight: 600, color: MO,
      alpha: ease(p) * alphaCanh, align: "center", baseline: "middle",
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
    c.fillStyle = i % 3 === 0 ? mauNhan : "#4CC9F0";
    c.beginPath();
    c.roundRect(st.W / 2 - tongRong / 2 + i * (rongCot + khe), giuaY - h / 2, rongCot, h, 10);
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
    const x = st.W / 2 - tongRong / 2 + (i % k.cot) * (k.rong + k.khe);
    const y = yDau + hang * (k.cao + k.khe) + nhay(p) * 0.7;
    const mau = MAU[i % MAU.length];
    const tiLe = lerp(0.82, 1, a); // nảy nhẹ khi hiện
    c.save();
    c.translate(x + k.rong / 2, y + k.cao / 2);
    c.scale(tiLe, tiLe);
    c.globalAlpha = a * alphaCanh;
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
      weight: 800, color: k.noiBat ? "#141414" : MUC, alpha: a * alphaCanh,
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
    c.fillStyle = "rgba(154,167,199,0.28)";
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
  let y = st.safe.y + Math.max(0, (vungCao - tongCao) / 2);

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
