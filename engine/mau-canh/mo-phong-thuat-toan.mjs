// Mẫu cảnh "mo-phong-thuat-toan": mô phỏng thuật toán từng bước thật.
// HÌNH cot: CỘT = giá trị cột, tự mô phỏng sắp xếp bong bóng (so sánh/đổi chỗ từng bước,
// cột đang xét viền vàng, phần đã sắp xếp xanh lá). Tên cột tùy chọn.
// HÌNH luoi: THẺ mỗi mục là một hàng lưới số cách nhau dấu cách (0 trống, 1 tường),
// tự tìm đường BFS từ góc trên-trái tới góc dưới-phải, ô đã qua tím, đường cuối xanh lá.
// CHỮ = câu hỏi, bộ đếm bước góc phải, dòng mã/giải thích mono ở dưới.
// Preset: bangMau [nền đen xanh, chính, nhấn (đang xét)]; chưa xét xám, đã qua tím, kết quả xanh lá.
// boCuc 1 = chuẩn · 2 = hình lớn, mã nhỏ · 3 = mã lớn, hình gọn.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#07131F";
const CHINH = MAU_CHINH || "#E8F4FF";
const NHAN = MAU_NHAN || "#FFD23F";
const XAM = "#5B7285";
const TIM = "#9D6BFF";
const XANH_LA = "#2FBF71";
const MO = phaMau(CHINH, NEN, 0.42);
// Be Vietnam Pro trong chồng font để ký tự hai dấu (ề, ổ, ắ...) không rơi vào
// font dự phòng vẽ dấu tách rời.
const MONO = "ui-monospace, Menlo, Consolas, \\"Be Vietnam Pro\\", monospace";

function cacBuocBongBong(giaTri) {
  const a = giaTri.map(function (v, i) { return { id: i, v: v }; });
  const buoc = [];
  const n = a.length;
  for (let i = 0; i < n - 1; i++) {
    let daDoi = false;
    for (let j = 0; j < n - 1 - i; j++) {
      const truoc = a.map(function (x) { return { id: x.id, v: x.v }; });
      const doi = a[j].v > a[j + 1].v;
      if (doi) { const tam = a[j]; a[j] = a[j + 1]; a[j + 1] = tam; daDoi = true; }
      buoc.push({ truoc: truoc, sau: a.map(function (x) { return { id: x.id, v: x.v }; }),
        j: j, doi: doi, daXep: i });
    }
    if (!daDoi) break;
  }
  buoc.push({ truoc: a.map(function (x) { return { id: x.id, v: x.v }; }),
    sau: a.map(function (x) { return { id: x.id, v: x.v }; }), j: -1, doi: false, daXep: n, xong: true });
  return buoc;
}

function timDuongBFS(luoi) {
  const hang = luoi.length, cot = hang ? luoi[0].length : 0;
  const khoa = function (r, c) { return r + "," + c; };
  const truoc = {}, daTham = [], hangDoi = [[0, 0]];
  truoc[khoa(0, 0)] = null;
  while (hangDoi.length) {
    const o = hangDoi.shift();
    daTham.push(o);
    if (o[0] === hang - 1 && o[1] === cot - 1) break;
    [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(function (d) {
      const r = o[0] + d[0], c = o[1] + d[1];
      if (r < 0 || c < 0 || r >= hang || c >= cot) return;
      if (luoi[r][c] === 1 || khoa(r, c) in truoc) return;
      truoc[khoa(r, c)] = o;
      hangDoi.push([r, c]);
    });
  }
  const duong = [];
  let o = [hang - 1, cot - 1];
  if (khoa(o[0], o[1]) in truoc) {
    while (o) { duong.unshift(o); o = truoc[khoa(o[0], o[1])]; }
  }
  return { daTham: daTham, duong: duong };
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#000000", 0.35), mauMo(CHINH, 0.04));
  const safe = st.safe;
  const laLuoi = canh.hinh === "luoi";
  // Câu hỏi + bộ đếm bước góc phải (đếm điền sau khi biết tổng bước).
  let ySau = safe.y;
  if (TEN_PHONG_CACH)
    ySau = veNhanPhongCach(safe.x, ySau, alpha, NHAN, "left") + 12;
  const coHoi = chonCo(canh.chu || "Thuật toán chạy thế nào?", st.isPortrait ? 56 : 50,
    34, 800, safe.w - 250, 2);
  ySau = veChuDong(canh.chu || "Thuật toán chạy thế nào?", safe.x, ySau, {
    co: coHoi, dam: 800, mau: CHINH, rong: safe.w - 250, maxDong: 2,
    alpha: alpha, caoDong: coHoi * 1.16,
  }) + 36;
  const yDay = safe.y + safe.h - ((canh.nguon || DATA.nguon) ? 52 : 0);
  const caoMa = BO_CUC === 2 ? 130 : BO_CUC === 3 ? 280 : 200;
  const yMa = yDay - caoMa;
  const vungTren = ySau, vungDuoi = yMa - 36;
  const thoiLuong = Math.max(1, canh.thoiLuong || 5);
  const tien = clamp((lt - 0.3) / (thoiLuong * 0.8), 0, 1);
  let dongMa = "", buocHien = 0, tongBuoc = 1;

  if (laLuoi) {
    const luoi = (canh.the || []).map(function (hang) {
      return String(hang).trim().split(/\\s+/).map(function (x) { return Number(x) || 0; });
    }).filter(function (h) { return h.length; });
    const soHang = luoi.length, soCot = soHang ? Math.max.apply(null, luoi.map(function (h) { return h.length; })) : 0;
    const ket = timDuongBFS(luoi);
    tongBuoc = Math.max(1, ket.daTham.length);
    buocHien = Math.min(tongBuoc, Math.floor(tien * tongBuoc) + (tien > 0 ? 1 : 0));
    const daThamSet = {};
    ket.daTham.slice(0, buocHien).forEach(function (o) { daThamSet[o[0] + "," + o[1]] = true; });
    const duongSet = {};
    if (tien >= 0.98) ket.duong.forEach(function (o) { duongSet[o[0] + "," + o[1]] = true; });
    const oHien = ket.daTham[Math.max(0, buocHien - 1)] || [0, 0];
    const kichThuoc = Math.min((safe.w - 40) / Math.max(1, soCot),
      (vungDuoi - vungTren) / Math.max(1, soHang));
    const x0 = safe.x + (safe.w - kichThuoc * soCot) / 2;
    const y0 = vungTren + ((vungDuoi - vungTren) - kichThuoc * soHang) / 2;
    for (let r = 0; r < soHang; r++) {
      for (let c2 = 0; c2 < soCot; c2++) {
        const tuong = luoi[r][c2] === 1;
        const khoa = r + "," + c2;
        let mau = tuong ? phaMau(NEN, CHINH, 0.3) : phaMau(NEN, CHINH, 0.1);
        if (duongSet[khoa]) mau = XANH_LA;
        else if (r === oHien[0] && c2 === oHien[1] && tien < 0.98) mau = NHAN;
        else if (daThamSet[khoa]) mau = TIM;
        hop(x0 + c2 * kichThuoc + 5, y0 + r * kichThuoc + 5,
          kichThuoc - 10, kichThuoc - 10, 14, mau, alpha);
        if ((r === 0 && c2 === 0) || (r === soHang - 1 && c2 === soCot - 1)) {
          st.drawText(r === 0 && c2 === 0 ? "S" : "Đ",
            x0 + c2 * kichThuoc + kichThuoc / 2, y0 + r * kichThuoc + kichThuoc / 2, {
              size: kichThuoc * 0.42, weight: 800, family: FONT,
              color: (duongSet[khoa] || daThamSet[khoa]) ? NEN : CHINH,
              align: "center", baseline: "middle", alpha: alpha,
            });
        }
      }
    }
    dongMa = tien >= 0.98
      ? "đã tìm thấy đường: " + Math.max(0, ket.duong.length - 1) + " bước đi"
      : "BFS: xét ô (" + oHien[0] + ", " + oHien[1] + ") — lan sang ô kề chưa thăm";
  } else {
    const giaTri = (canh.cot || []).slice(0, 10).map(function (m) { return m.giaTri || 0; });
    const buocDs = cacBuocBongBong(giaTri.length ? giaTri : [5, 2, 8, 1, 9, 3]);
    tongBuoc = buocDs.length;
    const viTri = tien * (tongBuoc - 1);
    const iBuoc = Math.min(tongBuoc - 1, Math.floor(viTri));
    const phanBuoc = clamp(viTri - iBuoc, 0, 1);
    const buoc = buocDs[iBuoc];
    buocHien = iBuoc + 1;
    const n = buoc.truoc.length;
    const lonNhat = Math.max.apply(null, giaTri.concat([1]));
    const khe = 20;
    const rongCot = Math.min(120, (safe.w - khe * (n - 1)) / n);
    const tongRong = rongCot * n + khe * (n - 1);
    const x0 = safe.x + (safe.w - tongRong) / 2;
    const caoToiDa = vungDuoi - vungTren - 90;
    // Vị trí từng cột nội suy khi đổi chỗ.
    const viTriCua = {};
    buoc.truoc.forEach(function (x, i) { viTriCua[x.id] = i; });
    buoc.sau.forEach(function (x, i) {
      viTriCua[x.id] = viTriCua[x.id] + (i - viTriCua[x.id]) * ease(phanBuoc);
    });
    buoc.truoc.forEach(function (x) {
      const i = viTriCua[x.id];
      const cx = x0 + i * (rongCot + khe);
      const cao = Math.max(26, caoToiDa * (x.v / lonNhat));
      const y = vungDuoi - 60 - cao;
      const dangXet = buoc.j >= 0 && (Math.round(i) === buoc.j || Math.round(i) === buoc.j + 1)
        && Math.abs(i - Math.round(i)) < 0.6;
      const daXep = Math.round(i) >= n - buoc.daXep && buoc.daXep > 0;
      const mau = buoc.xong ? XANH_LA : dangXet ? NHAN : daXep ? XANH_LA : XAM;
      hop(cx, y, rongCot, cao, 14, mau, alpha);
      if (dangXet) vienHop(cx - 5, y - 5, rongCot + 10, cao + 10, 18, NHAN, 5, alpha);
      st.drawText(dinhDangSo(x.v), cx + rongCot / 2, y - 16, {
        size: 36, weight: 800, family: FONT, color: dangXet ? NHAN : CHINH,
        align: "center", baseline: "bottom", alpha: alpha, maxWidth: rongCot + khe,
      });
    });
    duongKe(x0 - 16, vungDuoi - 60, x0 + tongRong + 16, vungDuoi - 60,
      mauMo(CHINH, 0.35), 3, alpha);
    if (buoc.xong) dongMa = "xong: mảng đã sắp xếp tăng dần";
    else {
      const a = buoc.truoc[buoc.j], b = buoc.truoc[buoc.j + 1];
      dongMa = "so sánh " + a.v + " > " + b.v + " ? " +
        (buoc.doi ? "đúng → đổi chỗ" : "sai → giữ nguyên");
    }
  }
  // Bộ đếm bước góc phải.
  const chuDem = "Bước " + buocHien + "/" + tongBuoc;
  st.drawChip(chuDem, safe.x + safe.w, safe.y + (TEN_PHONG_CACH ? 52 : 6), {
    size: 32, weight: 800, family: MONO, padX: 26, padY: 14,
    bg: phaMau(NEN, NHAN, 0.2), border: mauMo(NHAN, 0.6), color: NHAN,
    align: "right", alpha: alpha,
  });
  // Dòng mã / giải thích mono dưới.
  hop(safe.x, yMa, safe.w, caoMa, 24, phaMau(NEN, CHINH, 0.08), alpha);
  vienHop(safe.x, yMa, safe.w, caoMa, 24, mauMo(CHINH, 0.2), 3, alpha);
  st.drawText(">", safe.x + 36, yMa + caoMa / 2, {
    size: 40, weight: 800, family: MONO, color: XANH_LA,
    align: "left", baseline: "middle", alpha: alpha,
  });
  ngatDong(dongMa, BO_CUC === 3 ? 40 : 36, 700, safe.w - 140, 2)
    .forEach(function (d, i) {
      st.drawText(d, safe.x + 92, yMa + caoMa / 2 - 30 + i * 48, {
        size: BO_CUC === 3 ? 40 : 36, weight: 700, family: MONO, color: CHINH,
        align: "left", baseline: "top", alpha: alpha, maxWidth: safe.w - 140,
      });
    });
  veNguon(canh, alpha, MO, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "mo-phong-thuat-toan",
    tenMacDinh: "Mô phỏng thuật toán",
    nen: "#07131F",
    maVe: MA_VE,
  });
}
