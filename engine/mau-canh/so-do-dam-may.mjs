// Mẫu cảnh "so-do-dam-may": sơ đồ đẳng cự, yêu cầu chạy qua các khối tuần tự.
// THẺ: "Tên khối | vai trò" tối đa 6 mục, nối theo thứ tự THẺ; CHỮ = tiêu đề,
// THẺ cuối không phải chú giải — chú giải lấy từ NGUỒN ở đáy.
// Khối đang xử lý nhoLen lên, đường nối phát sáng theo chiều dữ liệu, nhãn ngoài khối không xoay.
// HÌNH: chay (yêu cầu chạy qua từng khối) | ket (mọi khối sáng).
// Preset: bangMau [nền trắng bảng vẽ, chính, nhấn (đường nối cam)].
// boCuc 1 = tầng dọc lệch nhẹ nhãn so le · 2 = cột giữa nhãn phải · 3 = zigzag mạnh.
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#FBFCFE";
const CHINH = MAU_CHINH || "#17202E";
const NHAN = MAU_NHAN || "#F97316";
const MO = phaMau(CHINH, NEN, 0.42);
const BANG_KHOI = ["#4361EE", "#5A7D9A", "#2A9D8F", "#7B2CBF", "#118AB2", "#5A9367"];

function veKhoiIso(x, y, w, h, mau, sang, alpha) {
  const lech = 34; // độ xiên đẳng cự
  const caoMat = h - lech;
  // Mặt bên phải.
  c.save(); c.globalAlpha = alpha;
  c.fillStyle = phaMau(mau, "#000000", 0.28);
  c.beginPath();
  c.moveTo(x + w, y + lech); c.lineTo(x + w + lech, y);
  c.lineTo(x + w + lech, y + caoMat); c.lineTo(x + w, y + h);
  c.closePath(); c.fill();
  // Mặt trên.
  c.fillStyle = phaMau(mau, "#FFFFFF", sang ? 0.45 : 0.3);
  c.beginPath();
  c.moveTo(x, y + lech); c.lineTo(x + lech, y);
  c.lineTo(x + w + lech, y); c.lineTo(x + w, y + lech);
  c.closePath(); c.fill();
  // Mặt trước.
  c.fillStyle = sang ? mau : phaMau(mau, NEN, 0.25);
  c.beginPath(); c.roundRect(x, y + lech, w, caoMat, 10); c.fill();
  if (sang) {
    c.strokeStyle = NHAN; c.lineWidth = 5;
    c.beginPath(); c.roundRect(x, y + lech, w, caoMat, 10); c.stroke();
  }
  c.restore();
}

function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, CHINH, 0.04), mauMo(CHINH, 0.06));
  const safe = st.safe;
  const ySau = veTieuDe(canh.chu || "Sơ đồ hệ thống", lt, alpha,
    { mau: CHINH, mauGach: NHAN, mauNhan: NHAN });
  const khoi = (canh.the || []).slice(0, 6).map(function (t) { return tachHai(t); });
  const n = Math.max(1, khoi.length);
  const yDay = safe.y + safe.h - ((canh.nguon || DATA.nguon) ? 56 : 0);
  const vungTren = ySau + 44, vungDuoi = yDay - 20;
  const caoTang = (vungDuoi - vungTren) / n;
  const caoKhoi = Math.min(150, caoTang * 0.72);
  const rongKhoi = st.isPortrait ? 300 : 360;
  const thoiLuong = Math.max(1, canh.thoiLuong || 5);
  const tien = canh.hinh === "ket" ? n
    : clamp(lt / (thoiLuong * 0.82), 0, 1) * n;
  const tamKhoi = [];
  khoi.forEach(function (k, i) {
    const lechTang = BO_CUC === 2 ? 0
      : (i % 2 ? 1 : -1) * (BO_CUC === 3 ? 110 : 56);
    const x = safe.x + safe.w / 2 - rongKhoi / 2 + lechTang - 17;
    const y = vungTren + caoTang * i + (caoTang - caoKhoi) / 2;
    tamKhoi.push([x + rongKhoi / 2 + 17, y + caoKhoi / 2]);
  });
  // Đường nối phát sáng theo chiều dữ liệu (vẽ trước khối).
  for (let i = 0; i < n - 1; i++) {
    const a = tamKhoi[i], b = tamKhoi[i + 1];
    const daQua = tien >= i + 1;
    duongKe(a[0], a[1] + caoKhoi * 0.3, b[0], b[1] - caoKhoi * 0.3,
      daQua ? NHAN : mauMo(CHINH, 0.25), daQua ? 7 : 4, alpha);
    // Mũi tên ở đầu nối.
    const goc = Math.atan2((b[1] - caoKhoi * 0.3) - (a[1] + caoKhoi * 0.3), b[0] - a[0]);
    const dx = b[0], dy = b[1] - caoKhoi * 0.3;
    duongKe(dx, dy, dx - Math.cos(goc - 0.45) * 26, dy - Math.sin(goc - 0.45) * 26,
      daQua ? NHAN : mauMo(CHINH, 0.35), 6, alpha);
    duongKe(dx, dy, dx - Math.cos(goc + 0.45) * 26, dy - Math.sin(goc + 0.45) * 26,
      daQua ? NHAN : mauMo(CHINH, 0.35), 6, alpha);
  }
  khoi.forEach(function (k, i) {
    const sang = canh.hinh === "ket" || Math.floor(tien) === i || tien >= n;
    const nhoLen = sang && canh.hinh !== "ket" ? 14 : 0;
    const lechTang = BO_CUC === 2 ? 0
      : (i % 2 ? 1 : -1) * (BO_CUC === 3 ? 110 : 56);
    const x = safe.x + safe.w / 2 - rongKhoi / 2 + lechTang - 17;
    const y = vungTren + caoTang * i + (caoTang - caoKhoi) / 2 - nhoLen;
    const p = vao(lt, 0.12 + i * 0.13, 0.5);
    apDungVao(p, x + rongKhoi / 2, y + caoKhoi / 2, lechTang < 0 ? -1 : 1, 70);
    if (sang) hop(x - 8, y + caoKhoi - 6, rongKhoi + 50, 22, 11, mauMo(NHAN, 0.3), alpha);
    veKhoiIso(x, y, rongKhoi, caoKhoi, BANG_KHOI[i % BANG_KHOI.length], sang, alpha);
    // Biểu tượng đơn giản trên mặt trước: chấm trạng thái.
    hinhTron(x + 44, y + caoKhoi / 2 + 16, 15, sang ? NHAN : mauMo("#FFFFFF", 0.7), alpha);
    c.restore();
    // Nhãn ngoài khối, chữ đen đậm không xoay, tránh chồng nhau theo tầng.
    const benPhai = BO_CUC === 2 ? true : i % 2 === 0;
    const xNhan = benPhai ? x + rongKhoi + 70 : x - 36;
    const rongNhan = benPhai ? safe.x + safe.w - xNhan : xNhan - safe.x;
    const can = benPhai ? "left" : "right";
    const pNhan = vao(lt, 0.22 + i * 0.13, 0.5);
    apDungVao(pNhan, xNhan + (benPhai ? rongNhan / 2 : -rongNhan / 2), y + caoKhoi / 2,
      benPhai ? 1 : -1, 60);
    let yNhan = veChuDong(k[0] || "", xNhan, y + caoKhoi / 2 - 52, {
      co: 38, dam: 800, mau: CHINH, can: can, rong: rongNhan,
      maxDong: 2, alpha: alpha, caoDong: 45,
    });
    if (k[1]) veChuDong(k[1], xNhan, yNhan + 4, {
      co: 29, dam: 600, mau: MO, can: can, rong: rongNhan,
      maxDong: 2, alpha: alpha, caoDong: 36,
    });
    c.restore();
  });
  // Chấm yêu cầu chạy dọc đường nối.
  if (canh.hinh !== "ket" && n > 1 && tien < n) {
    const i = Math.min(n - 2, Math.floor(tien));
    const u = clamp(tien - i, 0, 1);
    const a = tamKhoi[i], b = tamKhoi[i + 1];
    const x = a[0] + (b[0] - a[0]) * u;
    const y = (a[1] + caoKhoi * 0.3) + ((b[1] - caoKhoi * 0.3) - (a[1] + caoKhoi * 0.3)) * u;
    hinhTron(x, y, 24, mauMo(NHAN, 0.35), alpha);
    hinhTron(x, y, 13, NHAN, alpha);
  }
  veNguon(canh, alpha, MO, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "so-do-dam-may",
    tenMacDinh: "Sơ đồ đám mây",
    nen: "#FBFCFE",
    maVe: MA_VE,
  });
}
