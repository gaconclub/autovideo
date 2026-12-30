// Mẫu cảnh "so-sanh": chia đôi màn hình A đối đầu B, huy hiệu VS ở giữa,
// hai nhân vật phẳng đối mặt nhau trong hai panel, đường chia kiểu thanh
// trượt trước/sau quét nhẹ, halftone + đồi lớp sâu phía sau.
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
function iconChu(chu) { const l = bieuTuongTheoChu(chu); return l === "banh-rang" ? "den" : l; }

// Vẽ một phía; trả về y đáy phần chữ để đặt nhân vật vào chỗ trống còn lại.
function vePhia(x, y, w, h, nhan, moTa, mauNen, mauChu, mauPhu, p, noiBat, alpha, huong, lt, phia) {
  apDungVao(p, x + w / 2, y + h / 2, huong, 160);
  hop(x + 9, y + 13, w, h, 30, mauMo("#000000", 0.32), alpha);
  c.save(); c.globalAlpha *= alpha;
  const g = c.createLinearGradient(x, y, x + w * 0.4, y + h);
  g.addColorStop(0, phaMau(mauNen, "#FFFFFF", 0.14));
  g.addColorStop(0.55, mauNen);
  g.addColorStop(1, phaMau(mauNen, "#000000", 0.18));
  c.fillStyle = g; c.beginPath(); c.roundRect(x, y, w, h, 30); c.fill();
  c.clip();
  // Halftone trong panel + biểu tượng mờ khổ lớn ở góc + vệt sáng mép trên.
  c.fillStyle = mauMo(mauChu, 0.10);
  for (let hx = x + 30; hx < x + w; hx += 48)
    for (let hy = y + 30; hy < y + h; hy += 48) {
      const k = ((hx - x) / w + (hy - y) / h) / 2;
      c.beginPath(); c.arc(hx, hy, 1 + 4.5 * k * k, 0, Math.PI * 2); c.fill();
    }
  bieuTuong(iconChu(nhan + " " + moTa), x + w - 20, y + h - 6,
    Math.min(150, h * 0.30), mauChu, alpha * 0.13, lt);
  c.fillStyle = "rgba(255,255,255,0.18)"; c.fillRect(x, y, w, 14);
  c.restore();
  vienHop(x, y, w, h, 30, mauMo(mauChu, 0.30), 2.5, alpha);
  if (noiBat) {
    vienHop(x + 10, y + 10, w - 20, h - 20, 24, NHAN, 5, alpha);
    quangSang(x + w / 2, y + 70, w * 0.55, NHAN, alpha * 0.7);
    bieuTuong("sao", x + w / 2, y + 42, 23, NHAN, alpha, lt);
  }
  const pad = 44;
  // Huy hiệu biểu tượng trên nhãn.
  const yBadge = y + (noiBat ? 128 : 78);
  hinhTron(x + w / 2, yBadge + 4, 42, mauMo("#000000", 0.20), alpha);
  hinhTron(x + w / 2, yBadge, 42, NHAN, alpha);
  bieuTuong(iconChu(nhan + " " + moTa), x + w / 2, yBadge, 25, "#FFFFFF", alpha, lt + phia);
  const coNhan = chonCo(nhan, st.isPortrait ? 60 : 56, 34, 800, w - pad * 2, 2);
  let yChu = yBadge + 62;
  yChu = veChuDong(nhan, x + w / 2, yChu, {
    co: coNhan, dam: 800, mau: mauChu, can: "center",
    rong: w - pad * 2, maxDong: 2, alpha: alpha, caoDong: coNhan * 1.15,
  });
  duongKe(x + w / 2 - 40, yChu + 16, x + w / 2 + 40, yChu + 16, NHAN, 7, alpha);
  hinhTron(x + w / 2, yChu + 16, 9, NHAN, alpha);
  yChu += 46;
  const cacY0 = moTa.split("•").map(function (s) { return s.trim(); }).filter(Boolean);
  const coMoTa = st.isPortrait ? 36 : 34;
  const cacY = cacY0.length ? cacY0 : [moTa];
  cacY.slice(0, 4).forEach(function (dong, i) {
    if (yChu > y + h - pad - coMoTa) return;
    const pDong = clamp(p * 1.4 - i * 0.18, 0, 1);
    if (cacY.length > 1) {
      // Dấu tích trong vòng nhấn thay chấm tròn.
      hinhTron(x + pad + 13, yChu + coMoTa * 0.55, 15, NHAN, alpha * pDong);
      c.save(); c.globalAlpha *= alpha * pDong;
      c.strokeStyle = "#FFFFFF"; c.lineWidth = 4.5; c.lineCap = "round"; c.lineJoin = "round";
      c.beginPath();
      c.moveTo(x + pad + 6, yChu + coMoTa * 0.55);
      c.lineTo(x + pad + 11, yChu + coMoTa * 0.55 + 6);
      c.lineTo(x + pad + 21, yChu + coMoTa * 0.55 - 7);
      c.stroke(); c.restore();
    }
    const xDong = cacY.length > 1 ? x + pad + 46 : x + w / 2;
    yChu = veChuDong(dong, xDong, yChu, {
      co: coMoTa, dam: 600, mau: mauPhu, can: cacY.length > 1 ? "left" : "center",
      rong: w - pad * 2 - (cacY.length > 1 ? 46 : 0), maxDong: 3,
      alpha: alpha * pDong, caoDong: coMoTa * 1.22,
    }) + 18;
  });
  vetSang(x, y, w, h, 30, ((lt * 0.32 + phia * 0.45) % 1.7) / 1.7, alpha);
  c.restore();
  return yChu;
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(phaMau(NEN, "#000000", 0.22), phaMau(NEN, "#000000", 0.48), null);
  halftone(CHINH, alpha * 0.09, 52, 6);
  mayTroi(lt, CHINH, alpha * 0.12);
  lopSau(lt, phaMau(NEN, "#000000", 0.05), phaMau(NEN, "#000000", 0.18),
    phaMau(NEN, "#000000", 0.32), alpha * 0.65, st.H * 0.90);
  hatBay(lt, 26, NHAN, alpha * 0.4, 4);
  const safe = st.safe;
  mayQuayTroi(lt, alpha, 0.7);
  let yTren = safe.y;
  if (canh.chu) {
    yTren = veTieuDe(canh.chu, lt, alpha,
      { mau: CHINH, mauGach: NHAN, mauNhan: NHAN, can: "center" }) + 34;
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
  let tamX, tamY, khungA, khungB, dayChuA, dayChuB;
  if (ngang) {
    const wPhia = (w0 - khe) / 2;
    khungA = [x0, y0, wPhia, h0]; khungB = [x0 + wPhia + khe, y0, wPhia, h0];
    dayChuA = vePhia(x0, y0, wPhia, h0, a[0], a[1], NEN, CHINH, phaMau(CHINH, NEN, 0.25),
      pA, manhTrai, alpha * (manhPhai ? 0.55 : 1), -1, lt, 0);
    dayChuB = vePhia(x0 + wPhia + khe, y0, wPhia, h0, b[0], b[1], CHINH, NEN, phaMau(NEN, CHINH, 0.3),
      pB, manhPhai, alpha * (manhTrai ? 0.55 : 1), 1, lt, 1);
    tamX = x0 + w0 / 2; tamY = y0 + h0 / 2;
  } else {
    const hPhia = (h0 - khe) / 2;
    khungA = [x0, y0, w0, hPhia]; khungB = [x0, y0 + hPhia + khe, w0, hPhia];
    dayChuA = vePhia(x0, y0, w0, hPhia, a[0], a[1], NEN, CHINH, phaMau(CHINH, NEN, 0.25),
      pA, manhTrai, alpha * (manhPhai ? 0.55 : 1), -1, lt, 0);
    dayChuB = vePhia(x0, y0 + hPhia + khe, w0, hPhia, b[0], b[1], CHINH, NEN, phaMau(NEN, CHINH, 0.3),
      pB, manhPhai, alpha * (manhTrai ? 0.55 : 1), 1, lt, 1);
    tamX = x0 + w0 / 2; tamY = y0 + h0 / 2;
  }
  // Hai nhân vật đối mặt: A chỉ sang phải, B chỉ sang trái, đứng ở chỗ
  // trống dưới chữ trong panel của mình (đủ chỗ mới vẽ, tránh đè chữ).
  const nv = [
    { khung: khungA, dayChu: dayChuA, huong: 1, ao: NHAN, p: pA, mo: manhPhai },
    { khung: khungB, dayChu: dayChuB, huong: -1, ao: phaMau(NEN, "#FFFFFF", 0.12), p: pB, mo: manhTrai },
  ];
  nv.forEach(function (n, i) {
    const fx = n.khung[0], fy = n.khung[1], fw = n.khung[2], fh = n.khung[3];
    const choTrong = fy + fh - 26 - n.dayChu;
    if (choTrong < 175) return;
    const cao = Math.min(ngang ? 440 : 272, choTrong + 26);
    // Ngang: đứng sát đường chia để đối đầu; dọc: lệch về phía đối thủ.
    const xNv = ngang
      ? (i === 0 ? fx + fw - 118 : fx + 118)
      : fx + fw / 2 + (i === 0 ? -150 : 150);
    // Biểu tượng mờ khổ lớn + huy hiệu bay lấp khoảng trống giữa panel.
    bieuTuong(iconChu((i ? b[0] : a[0]) + " " + (i ? b[1] : a[1])),
      fx + fw / 2, n.dayChu + choTrong * 0.34, Math.min(120, fw * 0.26),
      i ? NEN : CHINH, alpha * (n.mo ? 0.10 : 0.16), lt + i);
    if (choTrong > 430) {
      const bx = fx + fw / 2 + (i ? 110 : -110);
      const by = n.dayChu + 96 + Math.sin(lt * 2 + i * 2) * 12;
      hinhTron(bx, by, 44, NHAN, alpha * (n.mo ? 0.55 : 1));
      bieuTuong(i ? "tia" : "dong-ho", bx, by, 26, "#FFFFFF", alpha * (n.mo ? 0.55 : 1), lt + i);
    }
    nhanVatPhang(xNv, fy + fh - 24, cao * clamp(n.p, 0, 1), lt + i * 1.1,
      alpha * (n.mo ? 0.55 : 1),
      { ao: n.ao, toc: i ? "#4A2C14" : "#263238",
        da: i ? "#C68642" : "#F2C49B", quan: phaMau(NEN, "#000000", 0.35),
        tuThe: "chi", huong: n.huong, noi: !n.mo });
  });
  // Đường chia kiểu thanh trượt: nét đứt chạy + tay cầm hai mũi tên.
  const pSeam = clamp(vao(lt, 0.5, 0.6), 0, 1);
  c.save(); c.globalAlpha *= alpha * pSeam;
  c.strokeStyle = NHAN; c.lineWidth = 6; c.lineCap = "round";
  c.setLineDash([16, 18]); c.lineDashOffset = -lt * 52;
  c.beginPath();
  if (ngang) { c.moveTo(tamX, y0 + 24); c.lineTo(tamX, y0 + h0 - 24); }
  else { c.moveTo(x0 + 24, tamY); c.lineTo(x0 + w0 - 24, tamY); }
  c.stroke(); c.restore();
  // Huy hiệu VS nảy vào ở tâm đường chia, xung lan + pháo giấy.
  const pVS = easeBack(clamp((lt - 0.55) / 0.5, 0, 1));
  const r = 60 * Math.max(0, pVS);
  if (r > 2) {
    quangSang(tamX, tamY, 250, NHAN, alpha * 0.85);
    vongXung(tamX, tamY, lt, NHAN, alpha * 0.7, 190);
    hinhTron(tamX, tamY + 8, r + 10, mauMo("#000000", 0.35), alpha);
    c.save(); c.globalAlpha *= alpha;
    const g = c.createRadialGradient(tamX - r * 0.35, tamY - r * 0.4, r * 0.1, tamX, tamY, r);
    g.addColorStop(0, phaMau(NHAN, "#FFFFFF", 0.35));
    g.addColorStop(1, phaMau(NHAN, "#000000", 0.18));
    c.fillStyle = g; c.beginPath(); c.arc(tamX, tamY, r, 0, Math.PI * 2); c.fill();
    c.restore();
    c.save(); c.globalAlpha *= alpha; c.strokeStyle = "#FFFFFF"; c.lineWidth = 5;
    c.beginPath(); c.arc(tamX, tamY, r - 3, 0, Math.PI * 2); c.stroke(); c.restore();
    st.drawText("VS", tamX, tamY + 2, {
      size: 46 * Math.max(0.2, pVS), weight: 800, family: FONT, color: "#FFFFFF",
      align: "center", baseline: "middle", alpha: alpha,
    });
    // Hai mũi tên tay cầm trượt hai phía huy hiệu.
    const dich = Math.sin(lt * 2.2) * 8;
    bieuTuong("mui-ten", tamX + (ngang ? 0 : r + 52 + dich), tamY + (ngang ? r + 52 + dich : 0),
      26, NHAN, alpha * pSeam, lt);
    c.save(); c.translate(tamX - (ngang ? 0 : r + 52 + dich), tamY - (ngang ? r + 52 + dich : 0));
    c.rotate(Math.PI); c.translate(-(tamX - (ngang ? 0 : r + 52 + dich)), -(tamY - (ngang ? r + 52 + dich : 0)));
    bieuTuong("mui-ten", tamX - (ngang ? 0 : r + 52 + dich), tamY - (ngang ? r + 52 + dich : 0),
      26, NHAN, alpha * pSeam, lt);
    c.restore();
  }
  if (manhTrai || manhPhai) {
    const k = manhTrai ? khungA : khungB;
    phaoGiay(k[0] + k[2] / 2, k[1] + 90, (lt - 1.15) / 1.05, alpha,
      [NHAN, CHINH, "#F15BB5", "#2A9D8F"]);
  } else {
    phaoGiay(tamX, tamY, (lt - 1.25) / 1.0, alpha * 0.8, [NHAN, CHINH, "#4361EE"]);
  }
  c.restore();
  toiGoc(alpha * 0.7);
  hatGiay(alpha * 0.05, lt);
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
