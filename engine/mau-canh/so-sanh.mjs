// Mẫu cảnh "so-sanh": chia đôi màn hình A đối đầu B, huy hiệu VS ở giữa.
// THẺ: hai mục đầu "Nhãn A | mô tả" và "Nhãn B | mô tả" (mô tả tách ý bằng •).
// CHỮ = tiêu đề (tùy chọn). HÌNH: chia-doi | nhan-manh-trai | nhan-manh-phai.
// Preset: bangMau [nền, chính, nhấn] — nền cho phía A + khung, chính cho chữ phía A
// và nền phía B (chữ phía B lấy màu nền), nhấn cho huy hiệu VS / viền nổi bật.
// boCuc 1 = dọc: trên/dưới, ngang: trái/phải · 2 = luôn trái/phải · 3 = luôn trên/dưới.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#123C4A";
const CHINH = MAU_CHINH || "#F6EEDD";
const NHAN = MAU_NHAN || "#E4572E";

function vePhia(x, y, w, h, nhan, moTa, mauNen, mauChu, mauPhu, p, noiBat, alpha, huong) {
  apDungVao(p, x + w / 2, y + h / 2, huong, 160);
  hop(x, y, w, h, 30, mauNen, alpha);
  if (noiBat) vienHop(x + 10, y + 10, w - 20, h - 20, 24, NHAN, 5, alpha);
  const pad = 44;
  const coNhan = chonCo(nhan, st.isPortrait ? 62 : 58, 34, 800, w - pad * 2, 2);
  let yChu = y + pad;
  yChu = veChuDong(nhan, x + w / 2, yChu, {
    co: coNhan, dam: 800, mau: mauChu, can: "center",
    rong: w - pad * 2, maxDong: 2, alpha: alpha, caoDong: coNhan * 1.15,
  });
  duongKe(x + w / 2 - 36, yChu + 18, x + w / 2 + 36, yChu + 18, NHAN, 7, alpha);
  yChu += 48;
  const cacY0 = moTa.split("•").map(function (s) { return s.trim(); }).filter(Boolean);
  const coMoTa = st.isPortrait ? 36 : 34;
  const cacY = cacY0.length ? cacY0 : [moTa];
  cacY.slice(0, 4).forEach(function (dong, i) {
    if (yChu > y + h - pad - coMoTa) return;
    const pDong = clamp(p * 1.4 - i * 0.18, 0, 1);
    if (cacY.length > 1) hinhTron(x + pad + 8, yChu + coMoTa * 0.55, 7, NHAN, alpha * pDong);
    const xDong = cacY.length > 1 ? x + pad + 36 : x + w / 2;
    yChu = veChuDong(dong, xDong, yChu, {
      co: coMoTa, dam: 600, mau: mauPhu, can: cacY.length > 1 ? "left" : "center",
      rong: w - pad * 2 - (cacY.length > 1 ? 36 : 0), maxDong: 3,
      alpha: alpha * pDong, caoDong: coMoTa * 1.22,
    }) + 16;
  });
  c.restore();
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(phaMau(NEN, "#000000", 0.25), phaMau(NEN, "#000000", 0.45), mauMo(CHINH, 0.05));
  const safe = st.safe;
  let yTren = safe.y;
  if (canh.chu) {
    yTren = veTieuDe(canh.chu, lt, alpha,
      { mau: CHINH, mauGach: NHAN, mauNhan: NHAN, can: "center" }) + 36;
  } else if (TEN_PHONG_CACH) {
    yTren = veNhanPhongCach(safe.x + safe.w / 2, safe.y, alpha, NHAN, "center") + 12;
  }
  const the = (canh.the || []).slice(0, 2);
  const a = tachHai(the[0] || "Phía A | ");
  const b = tachHai(the[1] || "Phía B | ");
  const ngang = BO_CUC === 2 ? true : BO_CUC === 3 ? false : !st.isPortrait;
  const x0 = safe.x, y0 = yTren, w0 = safe.w, h0 = safe.y + safe.h - yTren;
  const khe = 28;
  const manhTrai = canh.hinh === "nhan-manh-trai";
  const manhPhai = canh.hinh === "nhan-manh-phai";
  const pA = vao(lt, 0.15, 0.65);
  const pB = vao(lt, 0.35, 0.65);
  let tamX, tamY;
  if (ngang) {
    const wPhia = (w0 - khe) / 2;
    vePhia(x0, y0, wPhia, h0, a[0], a[1], NEN, CHINH, phaMau(CHINH, NEN, 0.25),
      pA, manhTrai, alpha * (manhPhai ? 0.55 : 1), -1);
    vePhia(x0 + wPhia + khe, y0, wPhia, h0, b[0], b[1], CHINH, NEN, phaMau(NEN, CHINH, 0.3),
      pB, manhPhai, alpha * (manhTrai ? 0.55 : 1), 1);
    tamX = x0 + w0 / 2; tamY = y0 + h0 / 2;
  } else {
    const hPhia = (h0 - khe) / 2;
    vePhia(x0, y0, w0, hPhia, a[0], a[1], NEN, CHINH, phaMau(CHINH, NEN, 0.25),
      pA, manhTrai, alpha * (manhPhai ? 0.55 : 1), -1);
    vePhia(x0, y0 + hPhia + khe, w0, hPhia, b[0], b[1], CHINH, NEN, phaMau(NEN, CHINH, 0.3),
      pB, manhPhai, alpha * (manhTrai ? 0.55 : 1), 1);
    tamX = x0 + w0 / 2; tamY = y0 + h0 / 2;
  }
  // Huy hiệu VS nảy vào ở tâm đường chia.
  const pVS = easeBack(clamp((lt - 0.55) / 0.5, 0, 1));
  const r = 58 * Math.max(0, pVS);
  if (r > 2) {
    hinhTron(tamX, tamY, r + 8, phaMau(NEN, "#000000", 0.3), alpha);
    hinhTron(tamX, tamY, r, NHAN, alpha);
    st.drawText("VS", tamX, tamY + 2, {
      size: 44 * Math.max(0.2, pVS), weight: 800, family: FONT, color: "#FFFFFF",
      align: "center", baseline: "middle", alpha: alpha,
    });
  }
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "so-sanh",
    tenMacDinh: "So sánh",
    nen: "#123C4A",
    maVe: MA_VE,
  });
}
