// Mẫu cảnh "ap-phich-du-lieu" (Kinetic Data Poster): một số khổng lồ đếm tăng
// trên nền áp phích sống — tia starburst quay sau số, hình Memphis trôi,
// halftone, đồi lớp sâu, xu/biểu tượng chồng, pháo giấy khi số "đáp".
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
function iconChu(chu) { const l = bieuTuongTheoChu(chu); return l === "banh-rang" ? "den" : l; }

// Tia starburst quay chậm sau số lớn (chất Wrapped/poster).
function veTia(x, y, r, lt, alpha) {
  c.save(); c.translate(x, y); c.rotate(lt * 0.045);
  for (let i = 0; i < 16; i++) {
    c.save(); c.rotate(i * Math.PI / 8);
    c.globalAlpha = alpha * (i % 2 ? 0.05 : 0.11);
    c.fillStyle = i % 2 ? CHINH : NHAN;
    c.beginPath(); c.moveTo(0, 0);
    c.lineTo(r, -r * 0.10); c.lineTo(r, r * 0.10); c.closePath(); c.fill();
    c.restore();
  }
  c.restore();
}

// Hình Memphis trôi: vòng, tam giác, ziczac, dấu cộng — xác định theo bam.
function veMemphis(lt, alpha) {
  const mau = [NHAN, CHINH, phaMau(NHAN, CHINH, 0.5)];
  for (let i = 0; i < 14; i++) {
    const x = bam(i * 23 + 5) * st.W;
    const y = bam(i * 37 + 9) * st.H;
    const troi = Math.sin(lt * (0.5 + bam(i * 3)) + i * 1.7) * 16;
    const s = 16 + bam(i * 11) * 30;
    c.save(); c.translate(x, y + troi); c.rotate(Math.sin(lt * 0.4 + i) * 0.35);
    c.globalAlpha = alpha * (0.28 + bam(i * 7) * 0.4);
    c.strokeStyle = mau[i % 3]; c.fillStyle = mau[i % 3]; c.lineWidth = 7;
    const loai = i % 4;
    if (loai === 0) { c.beginPath(); c.arc(0, 0, s * 0.7, 0, Math.PI * 2); c.stroke(); }
    else if (loai === 1) {
      c.beginPath(); c.moveTo(0, -s); c.lineTo(s * 0.85, s * 0.7);
      c.lineTo(-s * 0.85, s * 0.7); c.closePath(); c.fill();
    } else if (loai === 2) {
      c.beginPath();
      for (let k = 0; k < 5; k++) c[k ? "lineTo" : "moveTo"](-s + k * s * 0.5, (k % 2 ? -1 : 1) * s * 0.32);
      c.stroke();
    } else {
      c.beginPath(); c.moveTo(-s * 0.7, 0); c.lineTo(s * 0.7, 0);
      c.moveTo(0, -s * 0.7); c.lineTo(0, s * 0.7); c.stroke();
    }
    c.restore();
  }
}

function veBieuDoNho(canh, x, y, w, h, lt, alpha) {
  const cot = (canh.cot || []).slice(0, 8);
  if (!cot.length) return;
  const giaTri = cot.map(function (m) { return m.giaTri || 0; });
  const lonNhat = Math.max.apply(null, giaTri.concat([1]));
  const p = vao(lt, 0.45, 0.7);
  if (canh.hinh === "vong") {
    const tong = giaTri.reduce(function (s, v) { return s + Math.max(0, v); }, 0) || 1;
    const tamX = x + w / 2, tamY = y + h / 2, r = Math.min(w, h) * 0.42;
    quangSang(tamX, tamY, r * 1.7, NHAN, alpha * 0.55);
    c.save(); c.globalAlpha = alpha * 0.22; c.strokeStyle = CHINH;
    c.lineWidth = Math.min(64, r * 0.42);
    c.beginPath(); c.arc(tamX, tamY, r, 0, Math.PI * 2); c.stroke(); c.restore();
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
    bieuTuong(iconChu((canh.chu || "") + " " + cot.map(function (m) { return m.ten; }).join(" ")),
      tamX, tamY, r * 0.34, NHAN, alpha, lt);
    return;
  }
  if (canh.hinh === "duong") {
    const trai = x + 30, phai = x + w - 30, tren = y + 56, duoi = y + h - 30;
    for (let i = 0; i <= 3; i++) {
      const gy = duoi - (duoi - tren) * i / 3;
      duongKe(trai, gy, phai, gy, mauMo(CHINH, i === 0 ? 0.45 : 0.16), i === 0 ? 4 : 2, alpha, [3, 12]);
    }
    const diem = cot.map(function (m, i) {
      return [cot.length > 1 ? trai + (phai - trai) * i / (cot.length - 1) : (trai + phai) / 2,
        duoi - ((m.giaTri || 0) / lonNhat) * (duoi - tren)];
    });
    const soDiem = Math.max(1, Math.ceil(diem.length * clamp(p, 0, 1)));
    const ds = diem.slice(0, soDiem);
    // Vùng tô dưới đường + đường phát sáng.
    c.save(); c.globalAlpha = alpha * 0.16; c.fillStyle = NHAN;
    c.beginPath(); c.moveTo(ds[0][0], duoi);
    ds.forEach(function (d) { c.lineTo(d[0], d[1]); });
    c.lineTo(ds[ds.length - 1][0], duoi); c.closePath(); c.fill(); c.restore();
    c.save(); c.globalAlpha = alpha;
    c.strokeStyle = NHAN; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round";
    c.shadowColor = mauMo(NHAN, 0.8); c.shadowBlur = 22;
    c.beginPath();
    ds.forEach(function (d, i) { if (i === 0) c.moveTo(d[0], d[1]); else c.lineTo(d[0], d[1]); });
    c.stroke(); c.restore();
    ds.forEach(function (d, i) {
      vongXung(d[0], d[1], lt + i * 0.4, NHAN, alpha * 0.5, 52);
      hinhTron(d[0], d[1], 14, NHAN, alpha);
      hinhTron(d[0], d[1], 6.5, NEN, alpha);
      st.drawText(dinhDangSo(cot[i].giaTri || 0), d[0], d[1] - 26, {
        size: 30, weight: 800, family: FONT, color: CHINH,
        align: "center", baseline: "bottom", alpha: alpha,
      });
    });
    return;
  }
  // Mặc định: cột nhỏ chuyển sắc, nhãn giá trị trên đỉnh, cột cao nhất đội sao.
  const khe = 22;
  const rongCot = Math.min(130, (w - khe * (cot.length - 1)) / cot.length);
  const tongRong = rongCot * cot.length + khe * (cot.length - 1);
  let cx = x + (w - tongRong) / 2;
  for (let i = 0; i <= 3; i++) {
    const gy = y + h - 44 - (h - 110) * i / 3;
    duongKe(x + 6, gy, x + w - 6, gy, mauMo(CHINH, i === 0 ? 0.45 : 0.14), i === 0 ? 4 : 2, alpha, [3, 12]);
  }
  cot.forEach(function (m, i) {
    const pi = vao(lt, 0.45 + i * 0.1, 0.55);
    const cao = Math.max(10, (h - 110) * ((m.giaTri || 0) / lonNhat) * clamp(pi, 0, 1));
    const dinh = i === giaTri.indexOf(lonNhat);
    const mauCot = dinh ? NHAN : phaMau(CHINH, NEN, 0.25);
    hop(cx + 6, y + h - 38 - cao, rongCot, cao, 12, mauMo("#000000", 0.25), alpha);
    c.save(); c.globalAlpha *= alpha;
    const g = c.createLinearGradient(cx, y + h - 44 - cao, cx, y + h - 44);
    g.addColorStop(0, phaMau(mauCot === NHAN ? NHAN : CHINH, "#FFFFFF", 0.25));
    g.addColorStop(1, mauCot);
    c.fillStyle = g; c.beginPath();
    c.roundRect(cx, y + h - 44 - cao, rongCot, cao, 12); c.fill(); c.clip();
    c.fillStyle = "rgba(255,255,255,0.35)"; c.fillRect(cx, y + h - 44 - cao, rongCot, 9);
    c.restore();
    st.drawText(dinhDangSo(m.giaTri || 0), cx + rongCot / 2, y + h - 56 - cao, {
      size: 31, weight: 800, family: FONT, color: dinh ? NHAN : CHINH,
      align: "center", baseline: "bottom", alpha: alpha * clamp(pi, 0, 1),
    });
    if (dinh) bieuTuong("sao", cx + rongCot / 2, y + h - 108 - cao, 24, NHAN, alpha, lt);
    st.drawText(m.ten || "", cx + rongCot / 2, y + h - 32, {
      size: 27, weight: 700, family: FONT, color: MO,
      align: "center", baseline: "top", alpha: alpha, maxWidth: rongCot + khe,
    });
    cx += rongCot + khe;
  });
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(phaMau(NEN, "#FFFFFF", 0.06), phaMau(NEN, "#000000", 0.30), null);
  halftone(CHINH, alpha * 0.10, 50, 6.5);
  mayTroi(lt, CHINH, alpha * 0.13);
  lopSau(lt, phaMau(NEN, "#000000", 0.10), phaMau(NEN, "#000000", 0.20),
    phaMau(NEN, "#000000", 0.34), alpha * 0.6, st.H * 0.90);
  veMemphis(lt, alpha);
  hatBay(lt, 30, NHAN, alpha * 0.45, 4);
  const safe = st.safe;
  const canTrai = BO_CUC === 2;
  const xCan = canTrai ? safe.x : safe.x + safe.w / 2;
  const can = canTrai ? "left" : "center";
  mayQuayTroi(lt, alpha, 0.8);
  let y = safe.y;
  if (TEN_PHONG_CACH)
    y = veNhanPhongCach(xCan, y, alpha, NHAN, can) + 16;
  const coHoi = chonCo(canh.chu || "", st.isPortrait ? 72 : 62, 38, 800, safe.w, 3);
  const pHoi = vao(lt, 0, 0.55);
  apDungVao(pHoi, safe.x + safe.w / 2, y + 90, -1, 90);
  y = veChuDong(canh.chu || "", xCan, y, {
    co: coHoi, dam: 800, mau: CHINH, can: can, rong: safe.w,
    maxDong: 3, alpha: alpha, caoDong: coHoi * 1.14,
  });
  c.restore();
  const so = canh.so || { giaTri: 0, donVi: "", nhan: "" };
  const giaTri = isFinite(so.giaTri) ? so.giaTri : 0;
  const thoiLuong = Math.max(1, canh.thoiLuong || 5);
  const pSo = ease(clamp((lt - 0.25) / (thoiLuong * 0.45), 0, 1));
  const chuCuoi = dinhDangSo(giaTri) + (so.donVi ? " " + so.donVi : "");
  const chuHien = dinhDangSo(Math.round(giaTri * pSo)) + (so.donVi ? " " + so.donVi : "");
  const coSo = chonCo(chuCuoi, st.isPortrait ? 300 : 240, 64, 800, safe.w - 40, 1);
  const ySo = y + 64;
  const caoSo = coSo * 1.12 + (so.nhan ? 76 : 30);
  const tamSoX = safe.x + safe.w / 2, tamSoY = ySo + caoSo / 2;
  veTia(tamSoX, tamSoY, safe.w * 0.78, lt, alpha);
  quangSang(tamSoX, tamSoY, safe.w * 0.58, NHAN, alpha * 0.8);
  vongXung(tamSoX, tamSoY, lt, NHAN, alpha * 0.6, 340);
  if (BO_CUC === 3) {
    hop(safe.x + 10, ySo - 16, safe.w, caoSo + 60, 34, mauMo("#000000", 0.30), alpha);
    c.save(); c.globalAlpha *= alpha;
    const g = c.createLinearGradient(safe.x, ySo - 30, safe.x + safe.w, ySo + caoSo + 30);
    g.addColorStop(0, phaMau(NEN, "#000000", 0.18));
    g.addColorStop(1, phaMau(NEN, "#000000", 0.42));
    c.fillStyle = g; c.beginPath();
    c.roundRect(safe.x, ySo - 30, safe.w, caoSo + 60, 34); c.fill(); c.restore();
    vienHop(safe.x, ySo - 30, safe.w, caoSo + 60, 34, mauMo(CHINH, 0.35), 3, alpha);
    vetSang(safe.x, ySo - 30, safe.w, caoSo + 60, 34, ((lt * 0.4) % 1.8) / 1.8, alpha);
  }
  const pVaoSo = vao(lt, 0.2, 0.55);
  apDungVao(pVaoSo, tamSoX, tamSoY, 0, 80);
  // Bóng khối cứng lệch kiểu poster + số chính.
  st.drawText(chuHien, xCan + 9, ySo + 9, {
    size: coSo, weight: 800, family: FONT, color: "rgba(0,0,0,0.38)",
    align: can, baseline: "top", alpha: alpha, maxWidth: safe.w - 40,
  });
  st.drawText(chuHien, xCan, ySo, {
    size: coSo, weight: 800, family: FONT, color: NHAN,
    align: can, baseline: "top", alpha: alpha, maxWidth: safe.w - 40,
  });
  if (so.nhan) {
    st.drawChip(so.nhan, xCan, ySo + coSo * 1.16, {
      size: 40, weight: 800, family: FONT, padX: 30, padY: 13,
      bg: mauMo(CHINH, 0.16), border: mauMo(NHAN, 0.75), color: CHINH,
      align: can, alpha: alpha * vao(lt, 0.55, 0.5),
    });
  }
  c.restore();
  // Huy hiệu biểu tượng + chồng xu hai góc khối số.
  const loaiIcon = iconChu((canh.chu || "") + " " + (so.nhan || ""));
  const rongSo = doRong(chuCuoi, coSo, 800);
  const duChoBadge = rongSo < safe.w - 300 || BO_CUC === 3;
  const xBadge = BO_CUC === 3 ? safe.x + 8 : canTrai ? safe.x + safe.w - 62 : safe.x + 62;
  const yBadge = BO_CUC === 3 ? ySo - 42 : ySo + 54;
  const pBadge = vao(lt, 0.6, 0.5);
  if (duChoBadge) hinhTron(xBadge, yBadge, 52 * clamp(pBadge, 0, 1), CHINH, alpha);
  if (duChoBadge) bieuTuong(loaiIcon, xBadge, yBadge, 32 * clamp(pBadge, 0, 1),
    phaMau(NEN, "#000000", 0.1), alpha, lt);
  for (let i = 0; duChoBadge && i < 3; i++) {
    const px = BO_CUC === 3 ? safe.x + safe.w - 30 - i * 16
      : canTrai ? safe.x + 56 + i * 14 : safe.x + safe.w - 56 - i * 14;
    const py = (BO_CUC === 3 ? ySo + caoSo + 28 : ySo + caoSo - 30) - i * 34
      + Math.sin(lt * 2.4 + i * 1.3) * 5;
    bieuTuong("dong-xu", px, py, 30, NHAN, alpha * vao(lt, 0.7 + i * 0.15, 0.5), lt + i);
  }
  phaoGiay(tamSoX, tamSoY, (lt - 0.95) / 1.05, alpha, [NHAN, CHINH, "#F15BB5", "#2A9D8F"]);
  phaoGiay(tamSoX, tamSoY - 60, (lt - (0.25 + thoiLuong * 0.45)) / 0.95, alpha,
    [NHAN, CHINH, "#4361EE", "#F15BB5"]);
  let yDuoiSo = ySo + caoSo + (BO_CUC === 3 ? 66 : 40);
  const ketLuan = (canh.the || [])[0] || "";
  const yKetLuan = safe.y + safe.h - (ketLuan ? 196 : 76);
  if ((canh.cot || []).length && yKetLuan - yDuoiSo > 160) {
    const pBd = vao(lt, 0.45, 0.6);
    apDungVao(pBd, safe.x + safe.w / 2, (yDuoiSo + yKetLuan) / 2, 1, 110);
    veBieuDoNho(canh, safe.x, yDuoiSo, safe.w, yKetLuan - yDuoiSo - 16, lt, alpha);
    c.restore();
  } else if (st.isPortrait && yKetLuan - yDuoiSo > 260) {
    // Không biểu đồ: nhân vật chỉ vào số + biểu tượng bay quanh.
    const yDayNv = yKetLuan - 6;
    nhanVatPhang(safe.x + 190, yDayNv, Math.min(380, yKetLuan - yDuoiSo - 10),
      lt, alpha * vao(lt, 0.6, 0.6),
      { ao: phaMau(NHAN, "#000000", 0.05), quan: phaMau(NEN, "#000000", 0.45),
        tuThe: "chi", huong: 1, noi: true });
    for (let i = 0; i < 4; i++) {
      const bx = safe.x + 430 + i * 150;
      const by = yDuoiSo + 90 + (i % 2) * 130 + Math.sin(lt * 2 + i * 1.6) * 14;
      hinhTron(bx, by, 56, mauMo(CHINH, 0.18), alpha);
      bieuTuong(["sao", "tia", "bieu-do", "dong-xu"][i], bx, by, 34,
        i % 2 ? CHINH : NHAN, alpha, lt + i);
    }
  }
  if (ketLuan) {
    const pKl = vao(lt, Math.min(1.45, thoiLuong * 0.4), 0.55);
    apDungVao(pKl, safe.x + safe.w / 2, yKetLuan + 66, 0, 70);
    hop(safe.x + 8, yKetLuan + 8, safe.w, 132, 28, mauMo("#000000", 0.28), alpha);
    c.save(); c.globalAlpha *= alpha;
    const g = c.createLinearGradient(safe.x, yKetLuan, safe.x + safe.w, yKetLuan + 132);
    g.addColorStop(0, phaMau(NEN, "#000000", 0.30));
    g.addColorStop(1, phaMau(NEN, "#000000", 0.48));
    c.fillStyle = g; c.beginPath();
    c.roundRect(safe.x, yKetLuan, safe.w, 132, 28); c.fill(); c.restore();
    vienHop(safe.x, yKetLuan, safe.w, 132, 28, mauMo(NHAN, 0.55), 3, alpha);
    hinhTron(safe.x + 66, yKetLuan + 66, 40, NHAN, alpha);
    bieuTuong(iconChu(ketLuan), safe.x + 66, yKetLuan + 66, 24,
      phaMau(NEN, "#000000", 0.15), alpha, lt);
    const soDongKl = ngatDong(ketLuan, 42, 800, safe.w - 172, 2).length;
    veChuDong(ketLuan, safe.x + 132, yKetLuan + (132 - soDongKl * 52) / 2 + 2, {
      co: 42, dam: 800, mau: CHINH, can: "left", rong: safe.w - 172,
      maxDong: 2, alpha: alpha, caoDong: 52,
    });
    vetSang(safe.x, yKetLuan, safe.w, 132, 28, ((lt * 0.35 + 0.4) % 1.7) / 1.7, alpha);
    c.restore();
  }
  c.restore();
  veNguon(canh, alpha, MO, canTrai ? "left" : "center");
  toiGoc(alpha * 0.75);
  hatGiay(alpha * 0.06, lt);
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
