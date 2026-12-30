// Mẫu cảnh "lai-kep": lãi kép — đường cong tăng trưởng + số cuối đếm lên.
// SỐ: vốn gốc + đơn vị (vd SỐ: 100 triệu đồng | vốn ban đầu).
// THẺ: "lãi = 8" (%/năm) và "năm = 20" — thiếu thì mặc định 8%/năm, 20 năm.
// HÌNH: duong-cong (vẽ đường cong) | ket-qua (số cuối lớn + hệ số nhân).
// Preset: bangMau [nền, chính, nhấn]; chuyenDong qua vao()/apDungVao();
// boCuc 1 = biểu đồ trên, số dưới · 2 = số lớn trên, biểu đồ dưới · 3 = biểu đồ rộng, thẻ số liệu dưới.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#0B2E24";
const CHINH = MAU_CHINH || "#EFFFF7";
const NHAN = MAU_NHAN || "#2FD98F";
const MO = phaMau(CHINH, NEN, 0.42);
const VANG = "#FFC531";

function docThamSo(canh) {
  let lai = 8, nam = 20;
  (canh.the || []).forEach(function (t) {
    const s = boDau(t);
    const m = s.match(/(-?[\\d.,]+)/);
    if (!m) return;
    const v = Number(m[1].replace(/\\.(?=\\d{3}\\b)/g, "").replace(",", "."));
    if (!isFinite(v)) return;
    if (/lai|%/.test(s)) lai = v;
    else if (/nam|ky han|thoi gian/.test(s)) nam = Math.max(1, Math.round(v));
  });
  return { lai: lai, nam: nam };
}
function dinhDangTien(v) {
  return dinhDangSo(v, Math.abs(v) < 1000 && Math.round(v * 10) !== Math.round(v) * 10 ? 1 : 0);
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#000000", 0.4), mauMo(CHINH, 0.045));
  halftone(NHAN, alpha * 0.08, 52, 6);
  lopSau(lt, phaMau(NEN, NHAN, 0.06), phaMau(NEN, NHAN, 0.1),
    phaMau(NEN, NHAN, 0.16), alpha, st.H * 0.9);
  quangSang(st.W * 0.82, st.H * 0.2, st.W * 0.72, VANG, alpha * 0.42);
  hatBay(lt, 30, VANG, alpha * 0.45, 3.5);
  const safe = st.safe;
  const ySau = veTieuDe(canh.chu || "Sức mạnh lãi kép", lt, alpha,
    { mau: CHINH, mauGach: NHAN, mauNhan: NHAN });
  const von = canh.so && isFinite(canh.so.giaTri) ? canh.so.giaTri : 100;
  const donVi = (canh.so && canh.so.donVi) || canh.donVi || "";
  const ts = docThamSo(canh);
  const cuoi = von * Math.pow(1 + ts.lai / 100, ts.nam);
  const ketQua = canh.hinh === "ket-qua";
  const thoiLuong = Math.max(1, canh.thoiLuong || 5);
  const pDuong = ketQua ? 1 : ease(clamp((lt - 0.3) / (thoiLuong * 0.62), 0, 1));
  const giaTriHien = von * Math.pow(1 + ts.lai / 100, ts.nam * pDuong);

  // Ba thẻ số liệu: vốn / lãi / số năm.
  const the = [
    ["VỐN GỐC", dinhDangTien(von) + (donVi ? " " + donVi : "")],
    ["LÃI / NĂM", dinhDangSo(ts.lai) + "%"],
    ["THỜI GIAN", ts.nam + " năm"],
  ];
  function veTheSoLieu(y, caoThe) {
    const khe = 20, rongThe = (safe.w - khe * 2) / 3;
    the.forEach(function (t, i) {
      const p = vao(lt, 0.15 + i * 0.12, 0.5);
      const x = safe.x + i * (rongThe + khe);
      apDungVao(p, x + rongThe / 2, y + caoThe / 2, i - 1, 70);
      hop(x + 5, y + 10, rongThe, caoThe, 22, mauMo("#000000", 0.32), alpha);
      hop(x, y, rongThe, caoThe, 22, phaMau(NEN, CHINH, 0.09), alpha);
      hop(x + 18, y + 6, rongThe - 36, 6, 3,
        [VANG, NHAN, CHINH][i], alpha);
      vienHop(x, y, rongThe, caoThe, 22, mauMo(CHINH, 0.18), 3, alpha);
      bieuTuong(["dong-xu", "tia", "dong-ho"][i], x + 36, y + 44, 17,
        [VANG, NHAN, CHINH][i], alpha, lt);
      st.drawText(t[0], x + rongThe / 2, y + 24, {
        size: 25, weight: 800, family: FONT, color: MO,
        align: "center", baseline: "top", alpha: alpha, maxWidth: rongThe - 24,
      });
      st.drawText(t[1], x + rongThe / 2, y + caoThe - 30, {
        size: chonCo(t[1], 42, 26, 800, rongThe - 28, 1), weight: 800, family: FONT,
        color: i === 1 ? NHAN : CHINH,
        align: "center", baseline: "bottom", alpha: alpha, maxWidth: rongThe - 28,
      });
      c.restore();
    });
    return y + caoThe;
  }
  function veBieuDo(x, y, w, h) {
    const trai = x + 16, phai = x + w - 24, tren = y + 30, duoi = y + h - 56;
    // Lưới ngang + nhãn trục năm.
    for (let i = 0; i <= 3; i++) {
      const gy = tren + ((duoi - tren) * i) / 3;
      duongKe(trai, gy, phai, gy, mauMo(CHINH, 0.12), 2, alpha);
    }
    duongKe(trai, duoi, phai, duoi, mauMo(CHINH, 0.4), 3, alpha);
    st.drawText("Năm 0", trai, duoi + 16, {
      size: 27, weight: 600, family: FONT, color: MO,
      align: "left", baseline: "top", alpha: alpha,
    });
    st.drawText("Năm " + ts.nam, phai, duoi + 16, {
      size: 27, weight: 600, family: FONT, color: MO,
      align: "right", baseline: "top", alpha: alpha,
    });
    const diem = function (u) {
      const v = von * Math.pow(1 + ts.lai / 100, ts.nam * u);
      const px = trai + (phai - trai) * u;
      const py = duoi - ((v - von * 0.82) / Math.max(1e-9, cuoi - von * 0.82)) * (duoi - tren);
      return [px, py];
    };
    // Vùng tô dưới đường cong (phần đã vẽ).
    if (pDuong > 0.01) {
      c.save(); c.globalAlpha = alpha;
      c.beginPath();
      const d0 = diem(0); c.moveTo(d0[0], duoi); c.lineTo(d0[0], d0[1]);
      const buoc = 48;
      for (let i = 1; i <= buoc; i++) {
        const d = diem((i / buoc) * pDuong); c.lineTo(d[0], d[1]);
      }
      const dCuoi = diem(pDuong);
      c.lineTo(dCuoi[0], duoi); c.closePath();
      const grad = c.createLinearGradient(0, tren, 0, duoi);
      grad.addColorStop(0, mauMo(NHAN, 0.5));
      grad.addColorStop(1, mauMo(NHAN, 0.03));
      c.fillStyle = grad; c.fill();
      c.beginPath();
      c.moveTo(d0[0], d0[1]);
      for (let i = 1; i <= buoc; i++) {
        const d = diem((i / buoc) * pDuong); c.lineTo(d[0], d[1]);
      }
      c.strokeStyle = mauMo(NHAN, 0.32); c.lineWidth = 22; c.lineCap = "round";
      c.lineJoin = "round"; c.stroke();
      c.beginPath();
      c.moveTo(d0[0], d0[1]);
      for (let i = 1; i <= buoc; i++) {
        const d = diem((i / buoc) * pDuong); c.lineTo(d[0], d[1]);
      }
      c.strokeStyle = NHAN; c.lineWidth = 8; c.stroke(); c.restore();
      // Đồng xu vàng mọc dọc đường cong theo mốc đã vẽ tới.
      [0.22, 0.45, 0.68, 0.88].forEach(function (u, i) {
        if (u > pDuong) return;
        const d = diem(u);
        quangSang(d[0], d[1] - 34, 74, VANG, alpha * 0.55);
        bieuTuong("dong-xu", d[0], d[1] - 38 - Math.sin(lt * 2.4 + i * 1.7) * 6,
          21 + i * 3, VANG, alpha, lt);
      });
      // Đường chiếu đứt nét tới đích cuối khi chưa vẽ xong.
      if (pDuong < 0.99) {
        const dDich = diem(1);
        duongKe(dCuoi[0], dCuoi[1], dDich[0], dDich[1], mauMo(CHINH, 0.4), 4, alpha, [9, 9]);
        hinhTron(dDich[0], dDich[1], 11, mauMo(VANG, 0.75), alpha);
        vongXung(dDich[0], dDich[1], lt, VANG, alpha * 0.55, 76);
      }
      // Chấm đầu đường + quầng sáng.
      quangSang(dCuoi[0], dCuoi[1], 110, NHAN, alpha * 0.75);
      vongXung(dCuoi[0], dCuoi[1], lt, NHAN, alpha * 0.6, 92);
      hinhTron(dCuoi[0], dCuoi[1], 15, NHAN, alpha);
      hinhTron(dCuoi[0], dCuoi[1], 7, NEN, alpha);
    }
    // Đường vốn gốc đứt nét để thấy phần lãi.
    const yVon = diem(0)[1];
    duongKe(trai, yVon, phai, yVon, mauMo(VANG, 0.55), 3, alpha, [8, 8]);
  }
  function veSoCuoi(y, cao) {
    const p = vao(lt, ketQua ? 0.15 : 0.4, 0.55);
    apDungVao(p, safe.x + safe.w / 2, y + cao / 2, 0, 70);
    hop(safe.x + 8, y + 13, safe.w, cao, 26, mauMo("#000000", 0.35), alpha);
    hop(safe.x, y, safe.w, cao, 26, phaMau(NEN, NHAN, 0.14), alpha);
    vienHop(safe.x, y, safe.w, cao, 26, NHAN, 4, alpha);
    vetSang(safe.x, y, safe.w, cao, 26, clamp((lt - 0.45) / 1.15, 0, 1), alpha);
    bieuTuong("dong-xu", safe.x + 58, y + cao / 2, 30, VANG, alpha, lt);
    bieuTuong("dong-xu", safe.x + safe.w - 58, y + cao / 2, 30, VANG, alpha, lt);
    st.drawText(ketQua ? "SAU " + ts.nam + " NĂM BẠN CÓ" : "GIÁ TRỊ ĐANG TĂNG", safe.x + safe.w / 2, y + 28, {
      size: 29, weight: 800, family: FONT, color: MO,
      align: "center", baseline: "top", alpha: alpha, maxWidth: safe.w - 60,
    });
    const chuSo = dinhDangTien(giaTriHien) + (donVi ? " " + donVi : "");
    st.drawText(chuSo, safe.x + safe.w / 2, y + cao - 34, {
      size: chonCo(chuSo, ketQua ? 92 : 76, 38, 800, safe.w - 210, 1),
      weight: 800, family: FONT, color: CHINH,
      align: "center", baseline: "bottom", alpha: alpha, maxWidth: safe.w - 210,
    });
    c.restore();
    if (ketQua)
      phaoGiay(safe.x + safe.w / 2, y + 30, clamp((lt - 0.5) / 1.35, 0, 1), alpha,
        [VANG, NHAN, "#F15BB5", "#FFFFFF"]);
    if (ketQua && von > 0) {
      const pNhan = vao(lt, 0.65, 0.5);
      const chuNhan = "Gấp " + dinhDangSo(cuoi / von, 1) + " lần vốn gốc" +
        "  ·  lãi thêm " + dinhDangTien(cuoi - von) + (donVi ? " " + donVi : "");
      st.drawText(chuNhan, safe.x + safe.w / 2, y + cao + 26, {
        size: chonCo(chuNhan, 38, 26, 800, safe.w, 1), weight: 800, family: FONT,
        color: VANG, align: "center", baseline: "top",
        alpha: alpha * clamp(pNhan, 0, 1), maxWidth: safe.w,
      });
    }
    return y + cao;
  }

  const yDay = safe.y + safe.h;
  if (BO_CUC === 2) {
    let y = veSoCuoi(ySau + 40, st.isPortrait ? 240 : 210);
    y += ketQua ? 110 : 44;
    veBieuDo(safe.x, y, safe.w, Math.max(200, yDay - y - 150));
    veTheSoLieu(yDay - 132, 132);
  } else if (BO_CUC === 3) {
    const caoSoCuoi = 224;
    const caoBieuDo = Math.max(200,
      yDay - (ySau + 36) - 30 - 132 - 30 - caoSoCuoi - (ketQua ? 88 : 0));
    veBieuDo(safe.x, ySau + 36, safe.w, caoBieuDo);
    let y = veTheSoLieu(ySau + 36 + caoBieuDo + 30, 132);
    veSoCuoi(y + 30, caoSoCuoi);
  } else {
    let y = veTheSoLieu(ySau + 40, 138);
    const caoSo = st.isPortrait ? 250 : 220;
    const yBieuDo = y + 36;
    const caoBieuDo = Math.max(220, yDay - caoSo - (ketQua ? 96 : 40) - yBieuDo);
    veBieuDo(safe.x, yBieuDo, safe.w, caoBieuDo);
    veSoCuoi(yBieuDo + caoBieuDo + 30, caoSo);
  }
  toiGoc(alpha * 0.55);
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "lai-kep",
    tenMacDinh: "Lãi kép",
    nen: "#0B2E24",
    maVe: MA_VE,
  });
}
