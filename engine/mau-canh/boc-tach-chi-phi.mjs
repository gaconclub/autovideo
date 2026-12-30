// Mẫu cảnh "boc-tach-chi-phi": hóa đơn tách dòng, hai phía đối đầu tổng.
// CỘT: "Tên khoản = A/B" (hai số cách nhau /, parser cho giaTri + giaTriB),
// THẺ[0]/THẺ[1] = nhãn phía A/B, THẺ cuối (nếu có thêm) = kết luận,
// ĐƠN VỊ hiển thị, CHỮ = tiêu đề. Tự cộng tổng hai phía.
// HÌNH: tach (từng dòng + thanh tỷ trọng) | doi-dau (hai thẻ tổng phóng lớn).
// Preset: bangMau [nền trắng, chính (chữ), nhấn (phía A)]; phía B xanh lá, chi phí ẩn cam
// (dòng có tên chứa "ẩn" tô cam). boCuc 1 = bảng dòng · 2 = thanh tỷ trọng lớn · 3 = tổng trên.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#FFFFFF";
const CHINH = MAU_CHINH || "#16181D";
const MAU_A = MAU_NHAN || "#2563EB";
const MAU_B = "#16A34A";
const MAU_AN = "#F97316";
const MO = phaMau(CHINH, NEN, 0.45);
const KE = phaMau(CHINH, NEN, 0.85);

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, CHINH, 0.04), mauMo(CHINH, 0.04));
  const safe = st.safe;
  const ySau = veTieuDe(canh.chu || "Bóc tách chi phí", lt, alpha,
    { mau: CHINH, mauGach: MAU_A, mauNhan: MAU_A, coLon: st.isPortrait ? 60 : 54 });
  const the = canh.the || [];
  const nhanA = the[0] || "Phía A";
  const nhanB = the[1] || "Phía B";
  const ketLuan = the.length > 2 ? the[the.length - 1] : "";
  const khoan = (canh.cot || []).slice(0, 6);
  const tongA = khoan.reduce(function (s, m) { return s + (m.giaTri || 0); }, 0);
  const tongB = khoan.reduce(function (s, m) { return s + (m.giaTriB || 0); }, 0);
  const donVi = canh.donVi || "";
  const doiDau = canh.hinh === "doi-dau";
  const yDay = safe.y + safe.h - ((canh.nguon || DATA.nguon) ? 52 : 0)
    - (ketLuan ? 110 : 0);
  const caoTong = doiDau ? 300 : 240;

  function veHaiTong(y, cao) {
    const khe = 28, rongThe = (safe.w - khe) / 2;
    [[nhanA, tongA, MAU_A, -1], [nhanB, tongB, MAU_B, 1]].forEach(function (phia, i) {
      const p = vao(lt, doiDau ? 0.15 : 0.55 + i * 0.15, 0.55);
      const x = safe.x + i * (rongThe + khe);
      apDungVao(p, x + rongThe / 2, y + cao / 2, phia[3], 100);
      hop(x, y, rongThe, cao, 28, phaMau(NEN, phia[2], 0.1), alpha);
      vienHop(x, y, rongThe, cao, 28, phia[2], doiDau ? 6 : 4, alpha);
      veChuDong(phia[0], x + rongThe / 2, y + 34, {
        co: 36, dam: 800, mau: phia[2], can: "center", rong: rongThe - 48,
        maxDong: 2, alpha: alpha, caoDong: 44,
      });
      const chuTong = dinhDangSo(Math.round(phia[1] * clamp(p, 0, 1))) +
        (donVi ? " " + donVi : "");
      st.drawText(chuTong, x + rongThe / 2, y + cao - 42, {
        size: chonCo(chuTong, doiDau ? 84 : 68, 34, 800, rongThe - 48, 1),
        weight: 800, family: FONT, color: CHINH,
        align: "center", baseline: "bottom", alpha: alpha, maxWidth: rongThe - 48,
      });
      c.restore();
    });
    // Huy hiệu chênh lệch ở giữa.
    if (tongA !== tongB) {
      const reHon = tongA < tongB ? nhanA : nhanB;
      const chenh = Math.abs(tongA - tongB);
      const chu = reHon + " rẻ hơn " + dinhDangSo(chenh) + (donVi ? " " + donVi : "");
      const p = vao(lt, doiDau ? 0.6 : 0.9, 0.5);
      apDungVao(p, safe.x + safe.w / 2, y - 6, 0, 50);
      st.drawChip(chu, safe.x + safe.w / 2, y - 34, {
        size: 31, weight: 800, family: FONT, padX: 28, padY: 14,
        bg: CHINH, border: null, color: NEN, align: "center", alpha: alpha,
      });
      c.restore();
    }
  }

  function veCacDong(yTren, yDuoi) {
    // Đầu cột nhãn A/B.
    const xTen = safe.x, rongTen = safe.w * 0.4;
    const xA = safe.x + safe.w * 0.44, xB = safe.x + safe.w * 0.72;
    const rongSo = safe.w * 0.26;
    // Nhãn dài tự thu cỡ để vừa cột của mình, tránh chồng sang cột bên cạnh.
    st.drawText(nhanA, xA + rongSo, yTren, {
      size: chonCo(nhanA, 30, 18, 800, rongSo, 1), weight: 800, family: FONT, color: MAU_A,
      align: "right", baseline: "top", alpha: alpha, maxWidth: rongSo,
    });
    st.drawText(nhanB, xB + rongSo, yTren, {
      size: chonCo(nhanB, 30, 18, 800, rongSo, 1), weight: 800, family: FONT, color: MAU_B,
      align: "right", baseline: "top", alpha: alpha, maxWidth: rongSo,
    });
    const yDong0 = yTren + 56;
    const caoDong = Math.min(BO_CUC === 2 ? 190 : 170,
      (yDuoi - yDong0) / Math.max(1, khoan.length));
    const lonNhat = Math.max(1, Math.max.apply(null,
      khoan.flatMap(function (m) { return [m.giaTri || 0, m.giaTriB || 0]; }).concat([1])));
    khoan.forEach(function (m, i) {
      const p = vao(lt, 0.25 + i * 0.16, 0.5);
      const y = yDong0 + i * caoDong;
      const laAn = /ẩn|phát sinh|ngoài/i.test(m.ten || "");
      apDungVao(p, safe.x + safe.w / 2, y + caoDong / 2, -1, 80);
      veChuDong(m.ten || "", xTen, y + 8, {
        co: 36, dam: 800, mau: laAn ? MAU_AN : CHINH, rong: rongTen,
        maxDong: 2, alpha: alpha, caoDong: 44,
      });
      [[m.giaTri || 0, xA, MAU_A], [m.giaTriB || 0, xB, MAU_B]].forEach(function (phia) {
        st.drawText(dinhDangSo(Math.round(phia[0] * clamp(p, 0, 1))), phia[1] + rongSo, y + 8, {
          size: 40, weight: 800, family: FONT, color: laAn ? MAU_AN : phia[2],
          align: "right", baseline: "top", alpha: alpha, maxWidth: rongSo,
        });
        // Thanh tỷ trọng dưới số.
        const caoThanh = BO_CUC === 2 ? 26 : 16;
        hop(phia[1], y + 66, rongSo, caoThanh, caoThanh / 2, KE, alpha);
        hop(phia[1], y + 66,
          Math.max(10, rongSo * clamp(phia[0] / lonNhat, 0, 1) * clamp(p, 0, 1)),
          caoThanh, caoThanh / 2, laAn ? MAU_AN : phia[2], alpha);
      });
      c.restore();
      if (i < khoan.length - 1)
        duongKe(safe.x, y + caoDong - 8, safe.x + safe.w, y + caoDong - 8, KE, 2, alpha);
    });
  }

  if (BO_CUC === 3) {
    veHaiTong(ySau + 70, caoTong);
    veCacDong(ySau + 70 + caoTong + 48, yDay);
  } else {
    veCacDong(ySau + 44, yDay - caoTong - 56);
    veHaiTong(yDay - caoTong, caoTong);
  }
  if (ketLuan) {
    const p = vao(lt, 0.85, 0.5);
    apDungVao(p, safe.x + safe.w / 2, yDay + 52, 0, 60);
    veChuDong(ketLuan, safe.x + safe.w / 2, yDay + 24, {
      co: 40, dam: 800, mau: CHINH, can: "center", rong: safe.w,
      maxDong: 2, alpha: alpha, caoDong: 50,
    });
    c.restore();
  }
  veNguon(canh, alpha, MO, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "boc-tach-chi-phi",
    tenMacDinh: "Bóc tách chi phí",
    nen: "#FFFFFF",
    maVe: MA_VE,
  });
}
