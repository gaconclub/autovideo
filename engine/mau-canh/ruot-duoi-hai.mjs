// Mẫu cảnh "ruot-duoi-hai": hoạt hình rượt đuổi hài 2D (kỹ thuật học từ reel mẫu
// tham khảo: hook gặp nạn ngay, leo thang gag, kết chạy xa dần; nhân vật vẽ gốc
// bằng code, không sao chép hình/lời của video mẫu).
// CHỮ = chú thích gag ngắn; THẺ = nhãn nhân vật (người chạy; kẻ đuổi).
// HÌNH: bat-gap | duoi | leo-thang | ket
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#101B3C";
const CHINH = MAU_CHINH || "#FFF3D6";
const NHAN = MAU_NHAN || "#FFC531";
const DO = "#E4572E";

function veCay(x, y, s, mau, alpha) {
  duongKe(x, y, x, y - 90 * s, mau, 10 * s, alpha);
  hinhTron(x, y - 120 * s, 52 * s, mau, alpha);
  hinhTron(x - 42 * s, y - 92 * s, 36 * s, mau, alpha);
  hinhTron(x + 42 * s, y - 92 * s, 36 * s, mau, alpha);
}
function veNguoi(x, y, s, mauAo, nhip, alpha, tayLen) {
  // y = mặt đất dưới chân. Người chạy bộ hoạt hình phẳng.
  const bob = Math.abs(Math.sin(nhip)) * 10 * s;
  const hy = y - 150 * s - bob;
  hinhTron(x, hy, 26 * s, "#F2C49B", alpha);
  c.save(); c.globalAlpha = alpha; c.strokeStyle = mauAo; c.lineWidth = 20 * s; c.lineCap = "round";
  c.beginPath(); c.moveTo(x, hy + 24 * s); c.lineTo(x + 8 * s, y - 78 * s - bob); c.stroke();
  c.strokeStyle = "#2B2D42"; c.lineWidth = 13 * s;
  const a1 = Math.sin(nhip) * 0.9, a2 = Math.sin(nhip + Math.PI) * 0.9;
  c.beginPath(); c.moveTo(x + 8 * s, y - 78 * s - bob);
  c.lineTo(x + 8 * s + Math.sin(a1) * 62 * s, y - 40 * s - bob + Math.cos(a1) * 18 * s);
  c.lineTo(x + 8 * s + Math.sin(a1) * 84 * s, y - bob * 0.4); c.stroke();
  c.beginPath(); c.moveTo(x + 8 * s, y - 78 * s - bob);
  c.lineTo(x + 8 * s + Math.sin(a2) * 62 * s, y - 40 * s - bob + Math.cos(a2) * 18 * s);
  c.lineTo(x + 8 * s + Math.sin(a2) * 84 * s, y - bob * 0.4); c.stroke();
  c.strokeStyle = mauAo; c.lineWidth = 11 * s;
  c.beginPath(); c.moveTo(x + 2 * s, hy + 42 * s);
  if (tayLen) c.lineTo(x + 46 * s, hy - 34 * s);
  else c.lineTo(x + Math.sin(a2) * 52 * s, hy + 84 * s);
  c.stroke(); c.restore();
}
function veCho(x, y, s, nhip, alpha) {
  const bob = Math.abs(Math.sin(nhip)) * 8 * s;
  c.save(); c.globalAlpha = alpha; c.fillStyle = "#3A3F5C";
  c.beginPath(); c.ellipse(x, y - 62 * s - bob, 62 * s, 34 * s, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(x + 66 * s, y - 88 * s - bob, 30 * s, 24 * s, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(x + 48 * s, y - 106 * s - bob);
  c.lineTo(x + 40 * s, y - 140 * s - bob); c.lineTo(x + 68 * s, y - 112 * s - bob); c.fill();
  c.strokeStyle = "#3A3F5C"; c.lineWidth = 12 * s; c.lineCap = "round";
  for (let i = 0; i < 4; i++) {
    const lx = x + (i < 2 ? -42 : 42) * s + (i % 2) * 18 * s;
    const ph = Math.sin(nhip + i * 1.7) * 30 * s;
    c.beginPath(); c.moveTo(lx, y - 36 * s - bob); c.lineTo(lx + ph, y); c.stroke();
  }
  c.beginPath(); c.moveTo(x - 60 * s, y - 76 * s - bob);
  c.quadraticCurveTo(x - 96 * s, y - 110 * s - bob, x - 88 * s, y - 140 * s - bob); c.stroke();
  c.restore();
  hinhTron(x + 76 * s, y - 94 * s - bob, 5 * s, "#FFFFFF", alpha);
}
function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#3E6B8F", 0.55));
  const safe = st.safe;
  const beat = canh.hinh || "duoi";
  const toc = beat === "bat-gap" ? 0.25 : beat === "ket" ? 0.5 : 1;
  // Trăng + sao xác định.
  hinhTron(st.W * 0.82, st.H * 0.13, 46, "#FFE9A8", alpha);
  for (let i = 0; i < 40; i++) {
    const sx = ((i * 173) % 100) / 100 * st.W, sy = ((i * 97) % 40) / 100 * st.H;
    hinhTron(sx, sy, 2.4, "#FFFFFF", alpha * (0.35 + 0.3 * Math.sin(lt * 3 + i)));
  }
  const matDat = st.H * (st.isPortrait ? 0.64 : 0.78);
  // Đồi + cây cuộn thị sai.
  c.save(); c.globalAlpha = alpha; c.fillStyle = phaMau(NEN, "#2E7D5B", 0.45);
  c.beginPath(); c.moveTo(0, matDat);
  for (let x = 0; x <= st.W; x += 40)
    c.lineTo(x, matDat - 90 - 55 * Math.sin((x + lt * 60 * toc) / 260));
  c.lineTo(st.W, matDat); c.closePath(); c.fill(); c.restore();
  for (let i = 0; i < 6; i++) {
    const cx = st.W - ((i * 340 + lt * 190 * toc) % (st.W + 340)) + 120;
    veCay(cx, matDat - 30, 0.9, phaMau(NEN, "#1E5C40", 0.7), alpha);
  }
  hop(0, matDat, st.W, st.H - matDat, 0, "#8A6B48", alpha);
  for (let i = 0; i < 8; i++) {
    const gx = st.W - ((i * 260 + lt * 520 * toc) % (st.W + 260));
    duongKe(gx, matDat + 70, gx + 90, matDat + 70, "#6E5439", 7, alpha);
  }
  // Vệt tốc độ khi đuổi.
  if (beat === "duoi" || beat === "leo-thang") {
    for (let i = 0; i < 7; i++) {
      const vy = matDat - 210 + i * 34;
      const vx = ((i * 211 + lt * 900) % (st.W + 300)) - 150;
      duongKe(st.W - vx, vy, st.W - vx + 110, vy, mauMo(CHINH, 0.5), 5, alpha);
    }
  }
  const nhip = lt * (beat === "bat-gap" ? 4 : 11);
  const thu = beat === "ket" ? Math.max(0.45, 1 - lt / Math.max(1, canh.thoiLuong) * 0.55) : 1;
  const xChay = st.W * (beat === "bat-gap" ? 0.42 : 0.58);
  const xDuoi = beat === "bat-gap"
    ? st.W * 0.16 + ease(lt / 1.2) * st.W * 0.1
    : st.W * 0.3 + Math.sin(lt * 2.2) * 26;
  veCho(xDuoi, matDat + 26, 1.45 * thu, nhip, alpha);
  veNguoi(xChay, matDat + 30, 1.55 * thu, DO, nhip, alpha, beat === "bat-gap");
  if (beat === "leo-thang") {
    veNguoi(xChay + 170, matDat + 34, 1.35, "#2E86AB", nhip + 1.4, alpha * vao(lt, 0.4, 0.6), true);
    st.drawText("!", xChay + 150, matDat - 250, {
      size: 64, weight: 800, family: FONT, color: NHAN, align: "center",
      baseline: "middle", alpha: alpha * vao(lt, 0.5, 0.4),
    });
  }
  if (beat === "bat-gap") {
    st.drawText("!", xChay + 10, matDat - 268, {
      size: 76, weight: 800, family: FONT, color: NHAN, align: "center",
      baseline: "middle", alpha: alpha * vao(lt, 0.15, 0.35),
    });
  }
  // Nhãn nhân vật.
  const nhan = (canh.the || []).slice(0, 2);
  if (nhan[0]) hop(xChay - 90, matDat + 52, 180, 46, 23, mauMo("#000000", 0.45), alpha);
  if (nhan[0]) st.drawText(nhan[0], xChay, matDat + 76, {
    size: 28, weight: 800, family: FONT, color: CHINH, align: "center",
    baseline: "middle", alpha: alpha, maxWidth: 168,
  });
  if (nhan[1]) hop(xDuoi - 90, matDat + 52, 180, 46, 23, mauMo("#000000", 0.45), alpha);
  if (nhan[1]) st.drawText(nhan[1], xDuoi, matDat + 76, {
    size: 28, weight: 800, family: FONT, color: NHAN, align: "center",
    baseline: "middle", alpha: alpha, maxWidth: 168,
  });
  // Chú thích gag ở trên.
  if (canh.chu) {
    const co = chonCo(canh.chu, st.isPortrait ? 62 : 54, 36, 800, safe.w - 70, 2);
    const dong = ngatDong(canh.chu, co, 800, safe.w - 70, 2);
    const cao = dong.length * co * 1.18 + 44;
    const p = vao(lt, 0.1, 0.45);
    apDungVao(p, safe.x + safe.w / 2, safe.y + cao / 2, -1, 90);
    hop(safe.x, safe.y, safe.w, cao, 26, mauMo("#000000", 0.5), alpha);
    vienHop(safe.x, safe.y, safe.w, cao, 26, NHAN, 4, alpha);
    veChuDong(canh.chu, safe.x + safe.w / 2, safe.y + 22, {
      co: co, dam: 800, mau: CHINH, can: "center", rong: safe.w - 70,
      maxDong: 2, alpha: alpha, caoDong: co * 1.18,
    });
    c.restore();
  }
  veNguon(canh, alpha, CHINH);
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "ruot-duoi-hai",
    tenMacDinh: "Rượt đuổi hài",
    nen: "#101B3C",
    maVe: MA_VE,
  });
}
