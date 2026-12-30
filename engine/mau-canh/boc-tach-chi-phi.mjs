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
  halftone(MAU_A, alpha * 0.07, 54, 5);
  lopSau(lt, phaMau(NEN, MAU_A, 0.05), phaMau(NEN, MAU_A, 0.08),
    phaMau(NEN, MAU_A, 0.13), alpha, st.H * 0.92);
  quangSang(st.W / 2, st.H * 0.16, st.W * 0.75, MAU_A, alpha * 0.35);
  hatBay(lt, 20, MAU_A, alpha * 0.32, 3);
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
    const reHonIdx = tongA === tongB ? -1 : (tongA < tongB ? 0 : 1);
    [[nhanA, tongA, MAU_A, -1], [nhanB, tongB, MAU_B, 1]].forEach(function (phia, i) {
      const p = vao(lt, doiDau ? 0.15 : 0.55 + i * 0.15, 0.55);
      const x = safe.x + i * (rongThe + khe);
      apDungVao(p, x + rongThe / 2, y + cao / 2, phia[3], 100);
      hop(x + 7, y + 12, rongThe, cao, 28, mauMo("#000000", 0.2), alpha);
      hop(x, y, rongThe, cao, 28, phaMau(NEN, phia[2], 0.1), alpha);
      hop(x + 22, y + 7, rongThe - 44, 6, 3, mauMo("#FFFFFF", 0.55), alpha);
      vienHop(x, y, rongThe, cao, 28, phia[2], doiDau ? 6 : 4, alpha);
      vetSang(x, y, rongThe, cao, 28, clamp((lt - 0.55 - i * 0.18) / 1.1, 0, 1), alpha);
      bieuTuong("dong-xu", x + rongThe - 50, y + 50, 24, phia[2], alpha, lt);
      if (i === reHonIdx) {
        bieuTuong("sao", x + 52, y + 50, 25, "#F5C518", alpha, lt);
        vongXung(x + 52, y + 50, lt, "#F5C518", alpha * 0.6, 78);
      }
      veChuDong(phia[0], x + rongThe / 2, y + 34, {
        co: 34, dam: 800, mau: phia[2], can: "center", rong: rongThe - 170,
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
    // Huy hiệu VS giữa hai thẻ tổng.
    {
      const pVS = vao(lt, doiDau ? 0.45 : 0.8, 0.5);
      apDungVao(pVS, safe.x + safe.w / 2, y + cao / 2, 0, 50);
      quangSang(safe.x + safe.w / 2, y + cao / 2, 110, MAU_AN, alpha * 0.55);
      hinhTron(safe.x + safe.w / 2, y + cao / 2, 40, CHINH, alpha);
      hinhTron(safe.x + safe.w / 2, y + cao / 2, 40, mauMo("#FFFFFF", 0), alpha);
      st.drawText("VS", safe.x + safe.w / 2, y + cao / 2 + 2, {
        size: 34, weight: 800, family: FONT, color: NEN,
        align: "center", baseline: "middle", alpha: alpha,
      });
      c.restore();
      if (doiDau && reHonIdx >= 0)
        phaoGiay(safe.x + reHonIdx * (rongThe + khe) + rongThe / 2, y + 26,
          clamp((lt - 0.75) / 1.3, 0, 1), alpha,
          ["#F5C518", MAU_A, MAU_B, MAU_AN]);
    }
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
      // Thẻ dòng nổi + biểu tượng khoản mục.
      hop(safe.x - 14, y - 6, safe.w + 28, caoDong - 8, 20,
        mauMo("#000000", 0.1), alpha * 0.7);
      hop(safe.x - 18, y - 12, safe.w + 28, caoDong - 8, 20,
        laAn ? phaMau(NEN, MAU_AN, 0.12) : phaMau(NEN, CHINH, 0.03), alpha);
      let loai = laAn ? "tia" : bieuTuongTheoChu(m.ten || "");
      if (loai === "banh-rang") loai = "tia";
      hinhTron(xTen + 24, y + 30, 27, mauMo(laAn ? MAU_AN : MAU_A, 0.15), alpha);
      bieuTuong(loai, xTen + 24, y + 30, 17, laAn ? MAU_AN : MAU_A, alpha, lt);
      if (laAn) vongXung(xTen + 24, y + 30, lt, MAU_AN, alpha * 0.55, 62);
      veChuDong(m.ten || "", xTen + 64, y + 8, {
        co: 36, dam: 800, mau: laAn ? MAU_AN : CHINH, rong: rongTen - 64,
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
        const rongThanh = Math.max(10,
          rongSo * clamp(phia[0] / lonNhat, 0, 1) * clamp(p, 0, 1));
        hop(phia[1], y + 66, rongThanh, caoThanh, caoThanh / 2,
          laAn ? MAU_AN : phia[2], alpha);
        hop(phia[1] + 4, y + 68, Math.max(0, rongThanh - 8), caoThanh * 0.36,
          caoThanh * 0.18, mauMo("#FFFFFF", 0.4), alpha);
        vetSang(phia[1], y + 66, rongSo, caoThanh, caoThanh / 2,
          clamp((lt - 0.7 - i * 0.16) / 0.9, 0, 1), alpha);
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
  hatGiay(alpha * 0.035, lt);
  toiGoc(alpha * 0.3);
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
