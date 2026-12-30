// Mẫu cảnh "ap-phich-du-lieu" (Kinetic Data Poster): một số khổng lồ đếm tăng.
// CHỮ = câu hỏi/tiêu đề (≤6 từ/dòng), SỐ = giá trị + đơn vị | nhãn,
// CỘT (nếu có) = biểu đồ nhỏ dưới số theo HÌNH: cot | duong | vong (so = chỉ số lớn),
// THẺ[0] = kết luận, NGUỒN nhỏ ở đáy. Cỡ số tự co theo độ dài, không tràn.
// Preset: bangMau [nền một màu mạnh, chính (số), nhấn].
// boCuc 1 = căn giữa · 2 = căn trái · 3 = số trong khối thẻ tương phản.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#D90429";
const CHINH = MAU_CHINH || "#FFFFFF";
const NHAN = MAU_NHAN || "#FFD23F";
const MO = phaMau(CHINH, NEN, 0.35);

function veBieuDoNho(canh, x, y, w, h, lt, alpha) {
  const cot = (canh.cot || []).slice(0, 8);
  if (!cot.length) return;
  const giaTri = cot.map(function (m) { return m.giaTri || 0; });
  const lonNhat = Math.max.apply(null, giaTri.concat([1]));
  const p = vao(lt, 0.45, 0.7);
  if (canh.hinh === "vong") {
    // Vòng tỷ trọng: mỗi cột một cung theo phần của tổng.
    const tong = giaTri.reduce(function (s, v) { return s + Math.max(0, v); }, 0) || 1;
    const tamX = x + w / 2, tamY = y + h / 2, r = Math.min(w, h) * 0.42;
    const mauCung = [NHAN, CHINH, phaMau(CHINH, NEN, 0.45), phaMau(NHAN, NEN, 0.4),
      phaMau(CHINH, NHAN, 0.5), phaMau(NEN, CHINH, 0.35)];
    let goc = -Math.PI / 2;
    cot.forEach(function (m, i) {
      const phan = Math.max(0, m.giaTri || 0) / tong;
      const gocCuoi = goc + phan * Math.PI * 2 * clamp(p, 0, 1);
      c.save(); c.globalAlpha = alpha;
      c.strokeStyle = mauCung[i % mauCung.length];
      c.lineWidth = Math.min(64, r * 0.42); c.lineCap = "butt";
      c.beginPath(); c.arc(tamX, tamY, r, goc, Math.max(goc + 0.01, gocCuoi)); c.stroke();
      c.restore();
      goc += phan * Math.PI * 2;
    });
    return;
  }
  if (canh.hinh === "duong") {
    const trai = x + 30, phai = x + w - 30, tren = y + 24, duoi = y + h - 24;
    duongKe(trai, duoi, phai, duoi, mauMo(CHINH, 0.35), 3, alpha);
    const diem = cot.map(function (m, i) {
      return [cot.length > 1 ? trai + (phai - trai) * i / (cot.length - 1) : (trai + phai) / 2,
        duoi - ((m.giaTri || 0) / lonNhat) * (duoi - tren)];
    });
    const soDiem = Math.max(1, Math.ceil(diem.length * clamp(p, 0, 1)));
    c.save(); c.globalAlpha = alpha;
    c.strokeStyle = NHAN; c.lineWidth = 9; c.lineCap = "round"; c.lineJoin = "round";
    c.beginPath();
    diem.slice(0, soDiem).forEach(function (d, i) {
      if (i === 0) c.moveTo(d[0], d[1]); else c.lineTo(d[0], d[1]);
    });
    c.stroke(); c.restore();
    diem.slice(0, soDiem).forEach(function (d) {
      hinhTron(d[0], d[1], 13, NHAN, alpha);
      hinhTron(d[0], d[1], 6, NEN, alpha);
    });
    return;
  }
  // Mặc định: cột nhỏ.
  const khe = 22;
  const rongCot = Math.min(130, (w - khe * (cot.length - 1)) / cot.length);
  const tongRong = rongCot * cot.length + khe * (cot.length - 1);
  let cx = x + (w - tongRong) / 2;
  cot.forEach(function (m, i) {
    const pi = vao(lt, 0.45 + i * 0.1, 0.55);
    const cao = Math.max(10, (h - 70) * ((m.giaTri || 0) / lonNhat) * clamp(pi, 0, 1));
    hop(cx, y + h - 44 - cao, rongCot, cao, 12,
      i === giaTri.indexOf(lonNhat) ? NHAN : phaMau(CHINH, NEN, 0.25), alpha);
    st.drawText(m.ten || "", cx + rongCot / 2, y + h - 32, {
      size: 27, weight: 700, family: FONT, color: MO,
      align: "center", baseline: "top", alpha: alpha, maxWidth: rongCot + khe,
    });
    cx += rongCot + khe;
  });
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#000000", 0.22), mauMo(CHINH, 0.06));
  const safe = st.safe;
  const canTrai = BO_CUC === 2;
  const xCan = canTrai ? safe.x : safe.x + safe.w / 2;
  const can = canTrai ? "left" : "center";
  let y = safe.y;
  if (TEN_PHONG_CACH)
    y = veNhanPhongCach(xCan, y, alpha, NHAN, can) + 16;
  // Câu hỏi ~20% trên, rất đậm.
  const coHoi = chonCo(canh.chu || "", st.isPortrait ? 72 : 62, 38, 800, safe.w, 3);
  const pHoi = vao(lt, 0, 0.55);
  apDungVao(pHoi, safe.x + safe.w / 2, y + 90, -1, 90);
  y = veChuDong(canh.chu || "", xCan, y, {
    co: coHoi, dam: 800, mau: CHINH, can: can, rong: safe.w,
    maxDong: 3, alpha: alpha, caoDong: coHoi * 1.14,
  });
  c.restore();
  // Số khổng lồ đếm tăng, tự co font theo độ dài chuỗi cuối.
  const so = canh.so || { giaTri: 0, donVi: "", nhan: "" };
  const giaTri = isFinite(so.giaTri) ? so.giaTri : 0;
  const thoiLuong = Math.max(1, canh.thoiLuong || 5);
  const pSo = ease(clamp((lt - 0.25) / (thoiLuong * 0.45), 0, 1));
  const chuCuoi = dinhDangSo(giaTri) + (so.donVi ? " " + so.donVi : "");
  const chuHien = dinhDangSo(Math.round(giaTri * pSo)) + (so.donVi ? " " + so.donVi : "");
  const coSo = chonCo(chuCuoi, st.isPortrait ? 300 : 240, 64, 800, safe.w - 40, 1);
  const ySo = y + 56;
  const caoSo = coSo * 1.12 + (so.nhan ? 76 : 30);
  if (BO_CUC === 3) {
    hop(safe.x, ySo - 30, safe.w, caoSo + 60, 34, phaMau(NEN, "#000000", 0.28), alpha);
    vienHop(safe.x, ySo - 30, safe.w, caoSo + 60, 34, mauMo(CHINH, 0.3), 3, alpha);
  }
  const pVaoSo = vao(lt, 0.2, 0.55);
  apDungVao(pVaoSo, safe.x + safe.w / 2, ySo + caoSo / 2, 0, 80);
  st.drawText(chuHien, xCan, ySo, {
    size: coSo, weight: 800, family: FONT, color: NHAN,
    align: can, baseline: "top", alpha: alpha, maxWidth: safe.w - 40,
  });
  if (so.nhan) {
    st.drawText(so.nhan, xCan, ySo + coSo * 1.14, {
      size: 42, weight: 800, family: FONT, color: CHINH,
      align: can, baseline: "top", alpha: alpha * vao(lt, 0.55, 0.5), maxWidth: safe.w,
    });
  }
  c.restore();
  let yDuoiSo = ySo + caoSo + (BO_CUC === 3 ? 66 : 36);
  // Biểu đồ nhỏ dưới số (nếu có CỘT), trượt vào.
  const ketLuan = (canh.the || [])[0] || "";
  const yKetLuan = safe.y + safe.h - (ketLuan ? 190 : 70);
  if ((canh.cot || []).length && yKetLuan - yDuoiSo > 160) {
    const pBd = vao(lt, 0.45, 0.6);
    apDungVao(pBd, safe.x + safe.w / 2, (yDuoiSo + yKetLuan) / 2, 1, 110);
    veBieuDoNho(canh, safe.x, yDuoiSo, safe.w, yKetLuan - yDuoiSo - 16, lt, alpha);
    c.restore();
  }
  // Kết luận ~15% dưới.
  if (ketLuan) {
    const pKl = vao(lt, Math.min(thoiLuong * 0.62, thoiLuong - 0.7), 0.55);
    apDungVao(pKl, safe.x + safe.w / 2, yKetLuan + 60, 0, 70);
    duongKe(canTrai ? safe.x : safe.x + safe.w / 2 - 44, yKetLuan,
      canTrai ? safe.x + 88 : safe.x + safe.w / 2 + 44, yKetLuan, NHAN, 8, alpha);
    veChuDong(ketLuan, xCan, yKetLuan + 30, {
      co: 44, dam: 800, mau: CHINH, can: can, rong: safe.w,
      maxDong: 2, alpha: alpha, caoDong: 54,
    });
    c.restore();
  }
  veNguon(canh, alpha, MO, canTrai ? "left" : "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "ap-phich-du-lieu",
    tenMacDinh: "Áp phích dữ liệu",
    nen: "#D90429",
    maVe: MA_VE,
  });
}
