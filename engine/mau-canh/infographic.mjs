// Mẫu cảnh "infographic": khối màu phẳng bão hoà kiểu Infographics Show —
// thẻ số liệu bật lần lượt, mỗi thẻ một biểu tượng, nhân vật phẳng chỉ vào
// thẻ + hàng khán giả ở đáy, đồi lớp sâu/halftone/mây phía sau.
// THẺ: "Tiêu đề | mô tả" hoặc chữ thường; CHỮ = tiêu đề; SỐ = số lớn tùy chọn.
// HÌNH: khoi (lưới thẻ màu) | so-lon (số lớn nổi bật, thẻ nhỏ phía dưới).
// Preset: bangMau [nền, chính, nhấn] — nền + chữ tiêu đề + thẻ đầu tiên;
// các thẻ còn lại xoay bảng màu phẳng bão hoà để giữ chất infographic.
// boCuc 1 = lưới 2 cột (ngang 3) · 2 = danh sách 1 cột hàng ngang · 3 = lưới 3 cột thẻ vuông.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#FFC531";
const CHINH = MAU_CHINH || "#1D2433";
const NHAN = MAU_NHAN || "#E4572E";
const BANG_THE = [NHAN, "#2A9D8F", "#4361EE", "#7B2CBF", "#F15BB5", "#118AB2"];
const CHU_TREN_THE = "#FFFFFF";
const NEN_SANG = mauChuTren(NEN, null) === "#16202B";

function mauThe(i) { return BANG_THE[i % BANG_THE.length]; }
// banh-rang đục lỗ destination-out — đổi sang đèn để không xoá nền thẻ.
function iconChu(chu) { const l = bieuTuongTheoChu(chu); return l === "banh-rang" ? "den" : l; }

// Nền nhiều lớp: chuyển sắc + halftone + mây + đồi lớp sâu + hạt bay + bokeh.
function veNen(lt, alpha) {
  nenMau(phaMau(NEN, "#FFFFFF", NEN_SANG ? 0.10 : 0), phaMau(NEN, CHINH, 0.14), null);
  halftone(CHINH, alpha * (NEN_SANG ? 0.07 : 0.13), 52, 6);
  quangSang(st.W * 0.86, st.H * 0.10, 420, NHAN, alpha * 0.5);
  quangSang(st.W * 0.08, st.H * 0.42, 360, BANG_THE[2], alpha * 0.35);
  mayTroi(lt, NEN_SANG ? "#FFFFFF" : CHINH, alpha * (NEN_SANG ? 0.55 : 0.16));
  lopSau(lt, phaMau(NEN, CHINH, 0.10), phaMau(NEN, CHINH, 0.20),
    phaMau(NEN, CHINH, 0.34), alpha * 0.55, st.H * 0.88);
  hatBay(lt, 34, NEN_SANG ? NHAN : "#FFFFFF", alpha * 0.4, 4);
}

function veThe(x, y, w, h, i, tieuDe, moTa, p, alpha, ngang, lt) {
  apDungVao(p, x + w / 2, y + h / 2, i % 2 ? 1 : -1, 80);
  const mau = mauThe(i);
  // Bóng cứng lệch + thân thẻ chuyển sắc (sáng trên, đậm dưới).
  hop(x + 9, y + 13, w, h, 26, mauMo("#101828", 0.28), alpha);
  c.save(); c.globalAlpha *= alpha;
  const g = c.createLinearGradient(x, y, x + w * 0.35, y + h);
  g.addColorStop(0, phaMau(mau, "#FFFFFF", 0.20));
  g.addColorStop(0.55, mau);
  g.addColorStop(1, phaMau(mau, "#000000", 0.16));
  c.fillStyle = g; c.beginPath(); c.roundRect(x, y, w, h, 26); c.fill();
  c.clip();
  // Biểu tượng mờ khổ lớn ở góc dưới-phải + vệt sáng mép trên.
  bieuTuong(iconChu(tieuDe + " " + moTa), x + w - 26, y + h - 8,
    Math.min(120, h * 0.52), "#FFFFFF", alpha * 0.16, lt);
  c.fillStyle = "rgba(255,255,255,0.20)";
  c.fillRect(x, y, w, Math.min(16, h * 0.10));
  c.restore();
  vienHop(x, y, w, h, 26, mauMo("#FFFFFF", 0.35), 2.5, alpha);
  const pad = 30;
  // Huy hiệu số thứ tự: vòng trắng, số màu thẻ.
  const r = 30;
  hinhTron(x + pad + r, y + pad + r, r + 4, mauMo("#000000", 0.18), alpha);
  hinhTron(x + pad + r, y + pad + r, r, "#FFFFFF", alpha);
  st.drawText(String(i + 1), x + pad + r, y + pad + r + 2, {
    size: 34, weight: 800, family: FONT, color: phaMau(mau, "#000000", 0.12),
    align: "center", baseline: "middle", alpha: alpha,
  });
  // Huy hiệu biểu tượng theo nội dung thẻ.
  const rIc = ngang ? 34 : 38;
  const xIc = x + w - pad - rIc, yIc = ngang ? y + h / 2 : y + pad + rIc - 8;
  hinhTron(xIc, yIc + 4, rIc, mauMo("#000000", 0.20), alpha);
  hinhTron(xIc, yIc, rIc, "#FFFFFF", alpha);
  bieuTuong(iconChu(tieuDe + " " + moTa), xIc, yIc, rIc * 0.58,
    phaMau(mau, "#000000", 0.08), alpha, lt + i * 0.7);
  const xChu = ngang ? x + pad + r * 2 + 24 : x + pad;
  const rongChu = ngang ? w - (pad + r * 2 + 24) - pad - rIc * 2 - 18
    : w - pad * 2 - (h > 200 ? rIc * 1.4 : 0);
  let yChu = ngang ? y + pad - 2 : y + pad + r * 2 + 20;
  const coTieuDe = chonCo(tieuDe, ngang ? 42 : 44, 28, 800, rongChu, 2);
  yChu = veChuDong(tieuDe, xChu, yChu, {
    co: coTieuDe, dam: 800, mau: CHU_TREN_THE, rong: rongChu,
    maxDong: 2, alpha: alpha, caoDong: coTieuDe * 1.16,
  });
  if (moTa && yChu < y + h - 40) {
    veChuDong(moTa, xChu, yChu + 8, {
      co: 31, dam: 600, mau: mauMo("#FFFFFF", 0.94), rong: rongChu,
      maxDong: ngang ? 2 : 3, alpha: alpha, caoDong: 38,
    });
  }
  // Vệt sáng quét chéo tuần hoàn, lệch pha theo thẻ.
  vetSang(x, y, w, h, 26, ((lt * 0.30 + i * 0.27) % 1.6) / 1.6, alpha);
  c.restore();
}

// Người dẫn chỉ vào thẻ + hàng khán giả vẫy tay ở dải đáy.
function veNhanVat(lt, alpha, yDay, caoToiDa) {
  const safe = st.safe;
  const p = vao(lt, 0.55, 0.6);
  const cao = Math.min(310, caoToiDa);
  nhanVatPhang(safe.x + 140, yDay, cao * clamp(p, 0, 1), lt, alpha,
    { ao: NHAN, quan: phaMau(CHINH, "#000000", 0.1), tuThe: "chi", huong: 1, noi: true });
  const aoCrowd = ["#2A9D8F", "#4361EE", "#F15BB5", "#FFC531", "#7B2CBF"];
  const tuThe = ["vay", "dung", "cam", "vay", "dung"];
  for (let i = 0; i < 5; i++) {
    const pi = vao(lt, 0.7 + i * 0.12, 0.55);
    const x = safe.x + 350 + i * ((safe.w - 430) / 4);
    const h = Math.min(185, caoToiDa * 0.62) * (0.88 + bam(i * 7 + 2) * 0.24);
    nhanVatPhang(x, yDay, h * clamp(pi, 0, 1), lt + i * 0.9, alpha * 0.96,
      { ao: aoCrowd[i], toc: i % 2 ? "#4A2C14" : "#263238",
        da: i % 3 === 1 ? "#C68642" : "#F2C49B",
        tuThe: tuThe[i], huong: i % 2 ? -1 : 1, noi: i === 2 });
  }
}

function veCanh(canh, idx, lt, alpha) {
  veNen(lt, alpha);
  const safe = st.safe;
  mayQuayTroi(lt, alpha, 0.7);
  const ySau = veTieuDe(canh.chu || DATA.ten || "", lt, alpha,
    { mau: CHINH, mauGach: NHAN, mauNhan: phaMau(NHAN, CHINH, 0.3), coLon: st.isPortrait ? 70 : 62 });
  const the = (canh.the || []).slice(0, 9).map(function (t) { return tachHai(t); });
  const soLon = canh.hinh === "so-lon" && canh.so;
  let yTren = ySau + 40;
  if (soLon) {
    const giaTri = isFinite(canh.so.giaTri) ? canh.so.giaTri : 0;
    const p = vao(lt, 0.15, 0.7);
    const hien = giaTri * clamp(p, 0, 1);
    const chuSo = dinhDangSo(hien) + (canh.so.donVi ? " " + canh.so.donVi : "");
    const caoKhoi = st.isPortrait ? 272 : 240;
    quangSang(safe.x + safe.w / 2, yTren + caoKhoi / 2, safe.w * 0.62, NHAN, alpha * 0.65);
    apDungVao(p, safe.x + safe.w / 2, yTren + caoKhoi / 2, 0, 70);
    hop(safe.x + 10, yTren + 14, safe.w, caoKhoi, 32, mauMo("#101828", 0.30), alpha);
    c.save(); c.globalAlpha *= alpha;
    const g = c.createLinearGradient(safe.x, yTren, safe.x + safe.w, yTren + caoKhoi);
    g.addColorStop(0, phaMau(CHINH, "#FFFFFF", 0.16));
    g.addColorStop(0.6, CHINH);
    g.addColorStop(1, phaMau(CHINH, "#000000", 0.30));
    c.fillStyle = g; c.beginPath();
    c.roundRect(safe.x, yTren, safe.w, caoKhoi, 32); c.fill(); c.clip();
    for (let hx = safe.x + 26; hx < safe.x + safe.w; hx += 46)
      for (let hy = yTren + 26; hy < yTren + caoKhoi; hy += 46) {
        c.fillStyle = "rgba(255,255,255,0.07)";
        c.beginPath(); c.arc(hx, hy, 3.4, 0, Math.PI * 2); c.fill();
      }
    c.fillStyle = "rgba(255,255,255,0.16)"; c.fillRect(safe.x, yTren, safe.w, 14);
    c.restore();
    vienHop(safe.x, yTren, safe.w, caoKhoi, 32, mauMo(NHAN, 0.65), 3, alpha);
    vongXung(safe.x + safe.w / 2, yTren + caoKhoi / 2 - 22, lt, NHAN, alpha * 0.55, 300);
    // Huy hiệu biểu tượng góc trên-phải khối số.
    hinhTron(safe.x + safe.w - 72, yTren + 66, 44, "#FFFFFF", alpha);
    bieuTuong(iconChu((canh.so.nhan || "") + " " + (canh.chu || "")),
      safe.x + safe.w - 72, yTren + 66, 26, NHAN, alpha, lt);
    st.drawText(chuSo, safe.x + safe.w / 2 + 7, yTren + caoKhoi / 2 - 18, {
      size: chonCo(chuSo, st.isPortrait ? 148 : 128, 56, 800, safe.w - 150, 1),
      weight: 800, family: FONT, color: "rgba(0,0,0,0.35)",
      align: "center", baseline: "middle", alpha: alpha, maxWidth: safe.w - 150,
    });
    st.drawText(chuSo, safe.x + safe.w / 2, yTren + caoKhoi / 2 - 26, {
      size: chonCo(chuSo, st.isPortrait ? 148 : 128, 56, 800, safe.w - 150, 1),
      weight: 800, family: FONT, color: NEN_SANG ? "#FFFFFF" : NEN,
      align: "center", baseline: "middle", alpha: alpha, maxWidth: safe.w - 150,
    });
    if (canh.so.nhan) {
      st.drawChip(canh.so.nhan, safe.x + safe.w / 2, yTren + caoKhoi - 66, {
        size: 36, weight: 800, family: FONT, padX: 30, padY: 13,
        bg: NHAN, border: null, color: "#FFFFFF", align: "center", alpha: alpha,
      });
    }
    vetSang(safe.x, yTren, safe.w, caoKhoi, 32, ((lt * 0.4) % 1.8) / 1.8, alpha);
    c.restore();
    phaoGiay(safe.x + safe.w / 2, yTren + caoKhoi / 2, (lt - 1.05) / 1.05, alpha, BANG_THE);
    yTren += caoKhoi + 32;
  } else if (canh.so && canh.hinh !== "so-lon") {
    const chu = dinhDangSo(canh.so.giaTri) + (canh.so.donVi ? " " + canh.so.donVi : "") +
      (canh.so.nhan ? " · " + canh.so.nhan : "");
    const p = vao(lt, 0.2, 0.5);
    vongXung(safe.x + safe.w / 2, yTren + 34, lt, NHAN, alpha * 0.6, 190);
    apDungVao(p, safe.x + safe.w / 2, yTren + 34, 0, 60);
    st.drawChip(chu, safe.x + safe.w / 2, yTren, {
      size: 34, weight: 800, family: FONT, padX: 32, padY: 16,
      bg: mauMo(CHINH, 0.94), border: mauMo(NHAN, 0.8), color: NEN_SANG ? "#FFFFFF" : NEN,
      align: "center", alpha: alpha,
    });
    c.restore();
    yTren += 100;
  }
  const yDay = safe.y + safe.h;
  if (!the.length) {
    if (st.isPortrait) veNhanVat(lt, alpha, yDay - 4, Math.min(430, yDay - yTren - 30));
    c.restore(); toiGoc(alpha * 0.5); hatGiay(alpha * 0.05, lt);
    return;
  }
  const soCot = BO_CUC === 2 ? 1 : BO_CUC === 3 ? 3 : (st.isPortrait ? 2 : 3);
  const soHang = Math.ceil(the.length / soCot);
  const khe = 24;
  const rongThe = (safe.w - khe * (soCot - 1)) / soCot;
  // Chừa dải đáy cho nhân vật (dọc) nếu thẻ vẫn đủ cao để đọc.
  let duTru = st.isPortrait ? 216 : 0;
  let caoThe = Math.min(BO_CUC === 2 ? 168 : 350,
    (yDay - duTru - yTren - khe * (soHang - 1)) / soHang);
  if (caoThe < 118) {
    duTru = 0;
    caoThe = Math.min(BO_CUC === 2 ? 190 : 380,
      (yDay - yTren - khe * (soHang - 1)) / soHang);
  }
  // Đường nối đứt nét kiểu sơ đồ luồng sau các thẻ.
  if (the.length > 1 && BO_CUC !== 2) {
    c.save(); c.globalAlpha *= alpha * 0.4; c.strokeStyle = CHINH;
    c.lineWidth = 5; c.setLineDash([4, 16]); c.lineCap = "round";
    c.lineDashOffset = -lt * 46;
    c.beginPath();
    the.forEach(function (t, i) {
      const cx = safe.x + (i % soCot) * (rongThe + khe) + rongThe / 2;
      const cy = yTren + Math.floor(i / soCot) * (caoThe + khe) + caoThe / 2;
      if (i === 0) c.moveTo(cx, cy); else c.lineTo(cx, cy);
    });
    c.stroke(); c.restore();
  }
  the.forEach(function (t, i) {
    const cot = i % soCot, hang = Math.floor(i / soCot);
    const x = safe.x + cot * (rongThe + khe);
    const y = yTren + hang * (caoThe + khe);
    const p = vao(lt, 0.25 + i * 0.14, 0.5);
    veThe(x, y, rongThe, caoThe, i, t[0], t[1], p, alpha, BO_CUC === 2, lt);
  });
  if (duTru > 0) {
    const yHetThe = yTren + soHang * caoThe + (soHang - 1) * khe;
    veNhanVat(lt, alpha, yDay - 2, yDay - yHetThe + 44);
  }
  c.restore();
  toiGoc(alpha * 0.5);
  hatGiay(alpha * 0.05, lt);
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "infographic",
    tenMacDinh: "Infographic",
    nen: "#FFC531",
    maVe: MA_VE,
  });
}
