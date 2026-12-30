// Mẫu cảnh "thu-cong-vs-ai": thủ công nhiều bước rối đối đầu AI một lệnh gọn.
// THẺ: "T: bước thủ công; T: ...; P: bước AI; TG: 4 giờ | 5 phút"
// (T = phía thủ công/trái, P = phía AI/phải, TG = thời gian hai phía).
// Nhãn THỦ CÔNG / AI cố định, đồng hồ kết quả sát đường chia giữa.
// HÌNH: chia-doi | ket-luan (đường chia quét qua + băng kết quả).
// Preset: bangMau [nền, chính, nhấn] — nhấn cho phía AI, phía thủ công xám/đỏ nhạt.
// boCuc 1 = dọc trên-dưới, ngang trái-phải · 2 = luôn trái-phải · 3 = luôn trên-dưới.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#101820";
const CHINH = MAU_CHINH || "#F4F1E8";
const NHAN = MAU_NHAN || "#2DD4BF";
const MAU_TAY = "#E4572E";

function docBuoc(canh) {
  const tay = [], ai = [];
  let tgTay = "", tgAi = "";
  (canh.the || []).forEach(function (t) {
    const s = String(t).trim();
    const m = s.match(/^(TG|T|P)\\s*:\\s*(.*)$/i);
    if (!m) { tay.push(s); return; }
    const khoa = m[1].toUpperCase();
    if (khoa === "TG") { const phan = tachHai(m[2]); tgTay = phan[0]; tgAi = phan[1]; }
    else if (khoa === "P") ai.push(m[2].trim());
    else tay.push(m[2].trim());
  });
  return { tay: tay.slice(0, 6), ai: ai.slice(0, 4), tgTay: tgTay, tgAi: tgAi };
}

function vePhia(x, y, w, h, nhan, buoc, mauNen, mauChu, mauBuoc, laAi, lt, alpha, huong) {
  const p = vao(lt, laAi ? 0.35 : 0.1, 0.6);
  apDungVao(p, x + w / 2, y + h / 2, huong, 130);
  hop(x, y, w, h, 30, mauNen, alpha);
  if (laAi) vienHop(x + 8, y + 8, w - 16, h - 16, 24, NHAN, 4, alpha);
  const pad = 40;
  st.drawText(nhan, x + pad, y + 34, {
    size: 40, weight: 800, family: FONT, color: laAi ? NHAN : MAU_TAY,
    align: "left", baseline: "top", alpha: alpha, letterSpacing: 2,
    maxWidth: w - pad * 2,
  });
  const yBuoc0 = y + 116;
  const caoBuoc = Math.min(104, (h - 150) / Math.max(1, buoc.length));
  buoc.forEach(function (b, i) {
    const pb = vao(lt, 0.3 + i * (laAi ? 0.22 : 0.16), 0.45);
    const yb = yBuoc0 + i * caoBuoc;
    const lech = laAi ? 0 : ((i * 37) % 3 - 1) * 14; // thủ công hơi rối, xác định
    apDungVao(pb, x + w / 2, yb + caoBuoc / 2, huong, 70);
    hop(x + pad + lech, yb, w - pad * 2, caoBuoc - 18, 18,
      mauBuoc, alpha);
    // Ô tích: thủ công tích chậm từng ô, AI tích hết nhanh.
    const oX = x + pad + lech + 24, oY = yb + (caoBuoc - 18) / 2;
    vienHop(oX - 17, oY - 17, 34, 34, 9, laAi ? NHAN : MAU_TAY, 4, alpha);
    const daXong = laAi ? lt > 0.8 + i * 0.22 : lt > 0.7 + i * 0.55;
    if (daXong) {
      duongKe(oX - 10, oY, oX - 2, oY + 9, laAi ? NHAN : MAU_TAY, 6, alpha);
      duongKe(oX - 2, oY + 9, oX + 12, oY - 11, laAi ? NHAN : MAU_TAY, 6, alpha);
    }
    st.drawText(b, oX + 44, oY, {
      size: chonCo(b, 36, 26, 800, w - pad * 2 - 110, 1), weight: 800, family: FONT,
      color: mauChu, align: "left", baseline: "middle", alpha: alpha,
      maxWidth: w - pad * 2 - 110,
    });
    c.restore();
  });
  c.restore();
}

function veDongHo(tamX, tamY, chu, mau, alpha, p) {
  if (!chu) return;
  apDungVao(p, tamX, tamY, 0, 50);
  const rong = doRong(chu, 40, 800) + 110;
  hop(tamX - rong / 2, tamY - 42, rong, 84, 42, NEN, alpha);
  vienHop(tamX - rong / 2, tamY - 42, rong, 84, 42, mau, 4, alpha);
  // Mặt đồng hồ nhỏ.
  const dx = tamX - rong / 2 + 46;
  c.save(); c.globalAlpha = alpha; c.strokeStyle = mau; c.lineWidth = 5;
  c.beginPath(); c.arc(dx, tamY, 24, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.moveTo(dx, tamY); c.lineTo(dx, tamY - 15);
  c.moveTo(dx, tamY); c.lineTo(dx + 11, tamY + 5); c.stroke(); c.restore();
  st.drawText(chu, dx + 42, tamY + 2, {
    size: 40, weight: 800, family: FONT, color: CHINH,
    align: "left", baseline: "middle", alpha: alpha,
  });
  c.restore();
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#000000", 0.35), mauMo(CHINH, 0.04));
  const safe = st.safe;
  let yTren = safe.y;
  if (canh.chu) {
    yTren = veTieuDe(canh.chu, lt, alpha,
      { mau: CHINH, mauGach: NHAN, mauNhan: NHAN, can: "center" }) + 34;
  } else if (TEN_PHONG_CACH) {
    yTren = veNhanPhongCach(safe.x + safe.w / 2, safe.y, alpha, NHAN, "center") + 14;
  }
  const d = docBuoc(canh);
  const ngang = BO_CUC === 2 ? true : BO_CUC === 3 ? false : !st.isPortrait;
  const x0 = safe.x, y0 = yTren, w0 = safe.w;
  const h0 = safe.y + safe.h - yTren - ((canh.nguon || DATA.nguon) ? 52 : 0);
  const khe = 30;
  const mauNenTay = phaMau(NEN, MAU_TAY, 0.16);
  const mauNenAi = phaMau(NEN, NHAN, 0.14);
  let tamChiaX, tamChiaY;
  if (ngang) {
    const wPhia = (w0 - khe) / 2;
    vePhia(x0, y0, wPhia, h0, "THỦ CÔNG", d.tay, mauNenTay, mauChuTren(NEN, MAU_TAY),
      mauMo(MAU_TAY, 0.14), false, lt, alpha, -1);
    vePhia(x0 + wPhia + khe, y0, wPhia, h0, "AI", d.ai, mauNenAi, mauChuTren(NEN, NHAN),
      mauMo(NHAN, 0.14), true, lt, alpha, 1);
    tamChiaX = x0 + w0 / 2; tamChiaY = y0 + h0 / 2;
    veDongHo(x0 + wPhia / 2, y0 + h0 - 8, d.tgTay, MAU_TAY, alpha, vao(lt, 0.7, 0.5));
    veDongHo(x0 + wPhia + khe + wPhia / 2, y0 + h0 - 8, d.tgAi, NHAN, alpha, vao(lt, 0.9, 0.5));
  } else {
    const hPhia = (h0 - khe) / 2;
    vePhia(x0, y0, w0, hPhia, "THỦ CÔNG", d.tay, mauNenTay, mauChuTren(NEN, MAU_TAY),
      mauMo(MAU_TAY, 0.14), false, lt, alpha, -1);
    vePhia(x0, y0 + hPhia + khe, w0, hPhia, "AI", d.ai, mauNenAi, mauChuTren(NEN, NHAN),
      mauMo(NHAN, 0.14), true, lt, alpha, 1);
    tamChiaX = x0 + w0 / 2; tamChiaY = y0 + h0 / 2;
    veDongHo(x0 + w0 / 2 - 190, tamChiaY, d.tgTay, MAU_TAY, alpha, vao(lt, 0.7, 0.5));
    veDongHo(x0 + w0 / 2 + 190, tamChiaY, d.tgAi, NHAN, alpha, vao(lt, 0.9, 0.5));
  }
  if (canh.hinh === "ket-luan") {
    // Đường chia quét qua màn hình rồi băng kết quả hiện.
    const thoiLuong = Math.max(1, canh.thoiLuong || 5);
    const u = clamp(lt / (thoiLuong * 0.45), 0, 1);
    const xQuet = safe.x + safe.w * ease(u);
    // Mờ dần ở cuối hành trình quét, không đọng vệt sáng ở mép phải.
    c.save(); c.globalAlpha = alpha * Math.min(1, (1 - u) / 0.2);
    const g = c.createLinearGradient(xQuet - 130, 0, xQuet, 0);
    g.addColorStop(0, mauMo(NHAN, 0)); g.addColorStop(1, mauMo(NHAN, 0.35));
    c.fillStyle = g; c.fillRect(xQuet - 130, y0, 130, h0);
    c.fillStyle = NHAN; c.fillRect(xQuet - 3, y0, 6, h0);
    c.restore();
    if (d.tgTay && d.tgAi) {
      const p = vao(lt, thoiLuong * 0.45, 0.55);
      const chu = d.tgTay + "  →  " + d.tgAi;
      apDungVao(p, tamChiaX, y0 + h0 - 70, 0, 60);
      st.drawChip(chu, tamChiaX, y0 + h0 - 112, {
        size: 42, weight: 800, family: FONT, padX: 36, padY: 18,
        bg: NHAN, border: null, color: NEN, align: "center", alpha: alpha,
      });
      c.restore();
    }
  }
  veNguon(canh, alpha, phaMau(CHINH, NEN, 0.4), "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "thu-cong-vs-ai",
    tenMacDinh: "Thủ công và AI",
    nen: "#101820",
    maVe: MA_VE,
  });
}
