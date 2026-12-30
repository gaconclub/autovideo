// Mẫu cảnh "cau-do": câu đố đếm ngược. CHỮ = câu hỏi, THẺ = 2-4 đáp án,
// đáp án đúng đánh dấu * ở đầu (dấu * không hiện khi vẽ).
// HÌNH: hoi (đáp án hiện lần lượt) | dem-nguoc (vòng đếm 5..1 theo thời lượng cảnh)
//       | lo-dap-an (đáp án đúng sáng xanh + dấu tích, đáp án khác mờ).
// Preset: bangMau [nền, chính, nhấn]; chuyenDong qua vao()/apDungVao();
// boCuc 1 = danh sách dọc (ngang: 2 cột) · 2 = luôn 2 cột · 3 = câu hỏi trong thẻ lớn, đáp án dưới.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#1B1F4B";
const CHINH = MAU_CHINH || "#F5F3FF";
const NHAN = MAU_NHAN || "#FFC531";
const MO = phaMau(CHINH, NEN, 0.4);
const THE_NEN = phaMau(NEN, CHINH, 0.09);
const DUNG = "#2FBF71";
const CHU_CAI = ["A", "B", "C", "D"];

function veDapAn(x, y, w, h, i, chu, dung, trangThai, p, alpha, lt) {
  apDungVao(p, x + w / 2, y + h / 2, i % 2 ? 1 : -1, 100);
  const lo = trangThai === "lo-dap-an";
  const a = alpha * (lo && !dung ? 0.45 : 1);
  hop(x + 6, y + 12, w, h, 24, mauMo("#000000", 0.35), a);
  hop(x, y, w, h, 24, lo && dung ? phaMau(NEN, DUNG, 0.3) : THE_NEN, a);
  hop(x + 24, y + 7, w - 48, 5, 3, mauMo("#FFFFFF", 0.28), a);
  vienHop(x, y, w, h, 24, lo && dung ? DUNG : mauMo(CHINH, 0.25), lo && dung ? 5 : 3, a);
  if (lo && dung) vetSang(x, y, w, h, 24, clamp(((lt || 0) - 0.35) / 0.9, 0, 1), a);
  const r = Math.min(34, h / 2 - 14);
  hinhTron(x + 26 + r, y + h / 2, r, lo && dung ? DUNG : NHAN, a);
  st.drawText(CHU_CAI[i] || String(i + 1), x + 26 + r, y + h / 2 + 2, {
    size: r * 1.05, weight: 800, family: FONT,
    color: lo && dung ? "#FFFFFF" : NEN,
    align: "center", baseline: "middle", alpha: a,
  });
  const coChu = chonCo(chu, 40, 28, 800, w - 26 - r * 2 - 90, 2);
  const dong = ngatDong(chu, coChu, 800, w - 26 - r * 2 - 90, 2);
  const yChu = y + h / 2 - (dong.length * coChu * 1.18) / 2;
  dong.forEach(function (d, j) {
    st.drawText(d, x + 26 + r * 2 + 26, yChu + j * coChu * 1.18, {
      size: coChu, weight: 800, family: FONT, color: CHINH,
      align: "left", baseline: "top", alpha: a, maxWidth: w - 26 - r * 2 - 90,
    });
  });
  if (!(lo && dung)) {
    // Biểu tượng theo nội dung đáp án ở mép phải thẻ.
    let loai = bieuTuongTheoChu(chu);
    if (loai === "banh-rang") loai = "tia";
    hinhTron(x + w - 56, y + h / 2, 34, mauMo(NHAN, 0.16), a);
    bieuTuong(loai, x + w - 56, y + h / 2, 21, mauMo(NHAN, 0.95), a * 0.9, lt || 0);
  }
  if (lo && dung) {
    // Dấu tích vẽ bằng nét, nảy theo p.
    const tx = x + w - 58, ty = y + h / 2, s = 26 * clamp(p, 0, 1);
    duongKe(tx - s, ty, tx - s * 0.25, ty + s * 0.75, DUNG, 9, a);
    duongKe(tx - s * 0.25, ty + s * 0.75, tx + s, ty - s * 0.8, DUNG, 9, a);
  }
  c.restore();
}

function veVongDem(tamX, tamY, r, lt, thoiLuong, alpha) {
  const u = clamp(lt / Math.max(0.1, thoiLuong), 0, 1);
  const conLai = Math.max(1, Math.ceil(5 * (1 - u)));
  const phan = 1 - u;
  quangSang(tamX, tamY, r * 2.1, conLai <= 2 ? "#E4572E" : NHAN, alpha * 0.65);
  hinhTron(tamX, tamY, r - 14, mauMo(NEN, 0.62), alpha);
  // Vạch chia đồng hồ quanh vòng đếm.
  for (let k = 0; k < 12; k++) {
    const g = k * Math.PI / 6;
    duongKe(tamX + Math.cos(g) * (r + 20), tamY + Math.sin(g) * (r + 20),
      tamX + Math.cos(g) * (r + 34), tamY + Math.sin(g) * (r + 34),
      mauMo(CHINH, 0.4), 5, alpha);
  }
  if (conLai <= 2) vongXung(tamX, tamY, lt, "#E4572E", alpha * 0.8, r + 70);
  c.save(); c.globalAlpha = alpha;
  c.lineWidth = 18; c.lineCap = "round";
  c.strokeStyle = mauMo(CHINH, 0.15);
  c.beginPath(); c.arc(tamX, tamY, r, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = conLai <= 2 ? "#E4572E" : NHAN;
  c.beginPath();
  c.arc(tamX, tamY, r, -Math.PI / 2, -Math.PI / 2 + phan * Math.PI * 2);
  c.stroke(); c.restore();
  const nhip = 1 + 0.08 * Math.sin(lt * Math.PI * 2);
  st.drawText(String(conLai), tamX, tamY + 4, {
    size: r * 1.05 * nhip, weight: 800, family: FONT, color: CHINH,
    align: "center", baseline: "middle", alpha: alpha,
  });
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#000000", 0.4), mauMo(CHINH, 0.05));
  halftone(NHAN, alpha * 0.09, 52, 6);
  lopSau(lt, phaMau(NEN, CHINH, 0.05), phaMau(NEN, CHINH, 0.09),
    phaMau(NEN, CHINH, 0.14), alpha, st.H * 0.88);
  quangSang(st.W / 2, st.H * 0.16, st.W * 0.75, NHAN, alpha * 0.5);
  hatBay(lt, 30, NHAN, alpha * 0.45, 3.5);
  const safe = st.safe;
  const dapAn = (canh.the || []).slice(0, 4).map(function (t) {
    const s = String(t).trim();
    return { chu: s.replace(/^\\*\\s*/, ""), dung: s.startsWith("*") };
  });
  const trangThai = canh.hinh || "hoi";
  let yTren = safe.y;
  if (TEN_PHONG_CACH)
    yTren = veNhanPhongCach(safe.x, safe.y, alpha, NHAN, "left") + 8;
  // Huy hiệu "?" + câu hỏi.
  const coHoi = chonCo(canh.chu || "", st.isPortrait ? 58 : 52, 34, 800, safe.w - 110, 3);
  if (BO_CUC === 3) {
    const dongHoi = ngatDong(canh.chu || "", coHoi, 800, safe.w - 140, 3);
    const caoTheHoi = dongHoi.length * coHoi * 1.18 + 72;
    hop(safe.x + 8, yTren + 14, safe.w, caoTheHoi, 28, mauMo("#000000", 0.35), alpha);
    hop(safe.x, yTren, safe.w, caoTheHoi, 28, phaMau(NEN, NHAN, 0.14), alpha);
    vetSang(safe.x, yTren, safe.w, caoTheHoi, 28, clamp((lt - 0.2) / 1.1, 0, 1), alpha);
    vongXung(safe.x + 62, yTren + caoTheHoi / 2, lt, NHAN, alpha * 0.55, 86);
    vienHop(safe.x, yTren, safe.w, caoTheHoi, 28, NHAN, 4, alpha);
    hinhTron(safe.x + 62, yTren + caoTheHoi / 2, 38, NHAN, alpha);
    st.drawText("?", safe.x + 62, yTren + caoTheHoi / 2 + 3, {
      size: 48, weight: 800, family: FONT, color: NEN,
      align: "center", baseline: "middle", alpha: alpha,
    });
    veChuDong(canh.chu || "", safe.x + 128, yTren + 36, {
      co: coHoi, dam: 800, mau: CHINH, rong: safe.w - 170, maxDong: 3,
      alpha: alpha, caoDong: coHoi * 1.18,
    });
    yTren += caoTheHoi + 40;
  } else {
    quangSang(safe.x + 40, yTren + 42, 130, NHAN, alpha * 0.7);
    vongXung(safe.x + 40, yTren + 42, lt, NHAN, alpha * 0.6, 92);
    hinhTron(safe.x + 40, yTren + 42, 40, NHAN, alpha * vao(lt, 0, 0.5));
    st.drawText("?", safe.x + 40, yTren + 45, {
      size: 50, weight: 800, family: FONT, color: NEN,
      align: "center", baseline: "middle", alpha: alpha,
    });
    yTren = veChuDong(canh.chu || "", safe.x + 108, yTren + 6, {
      co: coHoi, dam: 800, mau: CHINH, rong: safe.w - 108, maxDong: 3,
      alpha: alpha, caoDong: coHoi * 1.18,
    }) + 40;
  }
  const demNguoc = trangThai === "dem-nguoc";
  const yDuoi = safe.y + safe.h;
  const choVong = demNguoc ? (st.isPortrait ? 360 : 0) : 0;
  const vungDapAnH = yDuoi - choVong - yTren;
  const haiCot = BO_CUC === 2 || (BO_CUC === 1 && !st.isPortrait) || (BO_CUC === 3 && !st.isPortrait);
  const soHang = haiCot ? Math.ceil(dapAn.length / 2) : Math.max(1, dapAn.length);
  const khe = 24;
  const caoThe = Math.min(st.isPortrait ? 196 : 150, (vungDapAnH - khe * (soHang - 1)) / soHang);
  const tongCaoDapAn = caoThe * soHang + khe * (soHang - 1);
  const yBatDauDapAn = yTren + Math.max(0, (vungDapAnH - tongCaoDapAn) / 2);
  const rongThe = haiCot ? (safe.w - khe) / 2 : safe.w;
  const xVung = haiCot || st.isPortrait ? safe.x : safe.x;
  dapAn.forEach(function (d, i) {
    const cot = haiCot ? i % 2 : 0;
    const hang = haiCot ? Math.floor(i / 2) : i;
    const x = xVung + cot * (rongThe + khe);
    const y = yBatDauDapAn + hang * (caoThe + khe);
    const p = trangThai === "lo-dap-an" && d.dung
      ? easeBack(clamp(lt / 0.55, 0, 1))
      : vao(lt, 0.25 + i * 0.16, 0.5);
    veDapAn(x, y, rongThe, caoThe, i, d.chu, d.dung, trangThai, p, alpha, lt);
  });
  if (demNguoc) {
    if (st.isPortrait) {
      // Nhân vật chỉ tay về vòng đếm, đứng trong vùng vòng đếm.
      nhanVatPhang(safe.x + 96, yDuoi - 16, 312, lt, alpha,
        { ao: "#4361EE", toc: "#1D2433", quan: "#263238", tuThe: "chi", huong: 1, noi: true });
      veVongDem(safe.x + safe.w / 2 + 60, yDuoi - choVong / 2 + 10, 128, lt, canh.thoiLuong, alpha);
    } else {
      // Ngang: vòng đếm chồng ở góc phải dưới vùng đáp án, có nền mờ.
      const tamX = safe.x + safe.w - 120, tamY = yDuoi - 120;
      hinhTron(tamX, tamY, 112, mauMo(NEN, 0.88), alpha);
      veVongDem(tamX, tamY, 92, lt, canh.thoiLuong, alpha);
    }
  }
  if (trangThai === "lo-dap-an") {
    // Tia chúc mừng xác định quanh đáp án đúng.
    const iDung = dapAn.findIndex(function (d) { return d.dung; });
    if (iDung >= 0 && lt > 0.3) {
      const cot = haiCot ? iDung % 2 : 0;
      const hang = haiCot ? Math.floor(iDung / 2) : iDung;
      const tamX = xVung + cot * (rongThe + khe) + rongThe / 2;
      const tamY = yBatDauDapAn + hang * (caoThe + khe) + caoThe / 2;
      phaoGiay(tamX, tamY, clamp((lt - 0.35) / 1.35, 0, 1), alpha,
        [NHAN, DUNG, "#F15BB5", "#4361EE", "#FFFFFF"]);
      const u = clamp((lt - 0.3) / 0.9, 0, 1);
      for (let k = 0; k < 18; k++) {
        const goc = (k / 18) * Math.PI * 2 + 0.3 * Math.sin(k * 7.3);
        const khoang = (90 + 70 * ((k * 37) % 10) / 10) * ease(u);
        hinhTron(tamX + Math.cos(goc) * khoang * 1.9, tamY + Math.sin(goc) * khoang,
          7 * (1 - u) + 2, k % 3 ? NHAN : DUNG, alpha * (1 - u));
      }
    }
  }
  toiGoc(alpha * 0.55);
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "cau-do",
    tenMacDinh: "Câu đố",
    nen: "#1B1F4B",
    maVe: MA_VE,
  });
}
