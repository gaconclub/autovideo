// Mẫu cảnh "giai-dau-hai": giải đấu võ hài người que (kỹ thuật học từ reel mẫu
// tham khảo: thẻ VS, sư phụ lười dạy chiêu lạ, trận chung kết, pháo hoa kết;
// nhân vật/tên vẽ gốc bằng code, không dùng nhân vật có bản quyền).
// CHỮ = tiêu đề cảnh; THẺ = hai đấu thủ "Tên | chiêu thức".
// HÌNH: gioi-thieu | tap-luyen | dau | thang
import { taoTrangChung } from "./chung.mjs";

export const MA_VE = `
const NEN = MAU_NEN || "#22143D";
const CHINH = MAU_CHINH || "#FFF6E5";
const NHAN = MAU_NHAN || "#FFC531";
const DO = "#E4572E", XANH = "#2E86AB";

function veVoSi(x, y, s, mau, huong, nhip, alpha, the) {
  // the: dung | dam | nga | thang. huong: 1 nhìn phải, -1 nhìn trái.
  const nga = the === "nga" ? ease(clamp(nhip, 0, 1)) : 0;
  c.save(); c.globalAlpha = alpha;
  c.translate(x, y); c.rotate(huong * nga * 1.35); c.scale(huong * s, s);
  c.strokeStyle = CHINH; c.lineCap = "round"; c.lineWidth = 15;
  const bob = the === "dung" ? Math.sin(nhip * 6) * 6 : 0;
  // Chân.
  c.beginPath(); c.moveTo(0, -92 + bob); c.lineTo(-34, -44); c.lineTo(-40, 0); c.stroke();
  c.beginPath(); c.moveTo(0, -92 + bob); c.lineTo(38, -46); c.lineTo(52, 0); c.stroke();
  // Thân + đai.
  c.beginPath(); c.moveTo(0, -92 + bob); c.lineTo(6, -168 + bob); c.stroke();
  c.strokeStyle = mau; c.lineWidth = 17;
  c.beginPath(); c.moveTo(-14, -100 + bob); c.lineTo(16, -100 + bob); c.stroke();
  // Tay.
  c.strokeStyle = CHINH; c.lineWidth = 13;
  if (the === "dam") {
    const ext = Math.sin(Math.min(1, nhip) * Math.PI);
    c.beginPath(); c.moveTo(6, -156 + bob); c.lineTo(58 + ext * 66, -150 + bob); c.stroke();
    c.beginPath(); c.moveTo(6, -156 + bob); c.lineTo(-30, -116 + bob); c.stroke();
  } else if (the === "thang") {
    c.beginPath(); c.moveTo(6, -156); c.lineTo(52, -226); c.stroke();
    c.beginPath(); c.moveTo(6, -156); c.lineTo(-48, -222); c.stroke();
  } else {
    c.beginPath(); c.moveTo(6, -156 + bob); c.lineTo(48, -128 + bob); c.stroke();
    c.beginPath(); c.moveTo(6, -156 + bob); c.lineTo(-38, -124 + bob); c.stroke();
  }
  // Đầu + băng đầu.
  c.fillStyle = "#F2C49B";
  c.beginPath(); c.arc(10, -196 + bob, 30, 0, Math.PI * 2); c.fill();
  c.fillStyle = mau; c.fillRect(-22, -216 + bob, 64, 15);
  c.fillRect(-38, -212 + bob, 18, 34);
  c.restore();
}
function vePhaoHoa(x, y, lt, mau, alpha) {
  const u = (lt % 1.6) / 1.6;
  for (let k = 0; k < 16; k++) {
    const goc = k / 16 * Math.PI * 2;
    const r = ease(u) * 130;
    hinhTron(x + Math.cos(goc) * r, y + Math.sin(goc) * r + u * u * 60,
      6 * (1 - u) + 2, mau, alpha * (1 - u));
  }
}
function veThanhMau(x, y, w, phan, mau, alpha) {
  hop(x, y, w, 26, 13, mauMo(CHINH, 0.18), alpha);
  hop(x, y, Math.max(0, w * clamp(phan, 0, 1)), 26, 13, mau, alpha);
}
function veCanh(canh, idx, lt, alpha) {
  nenMau(NEN, phaMau(NEN, "#4A2A6B", 0.6), mauMo(CHINH, 0.04));
  const safe = st.safe;
  const beat = canh.hinh || "gioi-thieu";
  const dauThu = (canh.the || []).slice(0, 2).map(function (t) {
    const p = tachHai(t); return { ten: p[0] || "Đấu thủ", chieu: p[1] };
  });
  while (dauThu.length < 2) dauThu.push({ ten: "Đấu thủ " + (dauThu.length + 1), chieu: "" });
  let y = veTieuDe(canh.chu || "", lt, alpha, { mau: CHINH, mauGach: NHAN, can: "center" });
  const sanY = st.H * (st.isPortrait ? 0.76 : 0.82);
  // Sàn đấu.
  c.save(); c.globalAlpha = alpha; c.fillStyle = phaMau(NEN, "#8A6B48", 0.55);
  c.beginPath(); c.ellipse(st.W / 2, sanY + 26, st.W * 0.46, 74, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = NHAN; c.lineWidth = 5;
  c.beginPath(); c.ellipse(st.W / 2, sanY + 26, st.W * 0.4, 58, 0, 0, Math.PI * 2); c.stroke();
  c.restore();
  const xTrai = st.W * 0.3, xPhai = st.W * 0.7;
  const s = st.isPortrait ? 1.25 : 1.05;
  let theTrai = "dung", thePhai = "dung", nhipTrai = lt, nhipPhai = lt + 0.7;
  if (beat === "tap-luyen") { theTrai = "dam"; nhipTrai = (lt % 1.1) / 1.1; }
  if (beat === "dau") {
    const vong = Math.floor(lt / 1.2) % 2;
    if (vong === 0) { theTrai = "dam"; nhipTrai = (lt % 1.2) / 0.55; }
    else { thePhai = "dam"; nhipPhai = (lt % 1.2) / 0.55; }
  }
  if (beat === "thang") { theTrai = "thang"; thePhai = "nga"; nhipPhai = clamp(lt / 0.8, 0, 1); }
  veVoSi(xTrai, sanY, s, DO, 1, nhipTrai, alpha, theTrai);
  veVoSi(xPhai, sanY, s, XANH, -1, nhipPhai, alpha, thePhai);
  // Tia va chạm khi đấu.
  if (beat === "dau") {
    const u = (lt % 1.2) / 1.2;
    if (u > 0.32 && u < 0.75) {
      const tamX = st.W / 2, tamY = sanY - 200 * s;
      for (let k = 0; k < 10; k++) {
        const goc = k / 10 * Math.PI * 2 + lt;
        duongKe(tamX + Math.cos(goc) * 26, tamY + Math.sin(goc) * 26,
          tamX + Math.cos(goc) * 74, tamY + Math.sin(goc) * 74, NHAN, 7, alpha);
      }
      st.drawText("BỐP!", tamX, tamY - 96, {
        size: 54, weight: 800, family: FONT, color: NHAN, align: "center",
        baseline: "middle", alpha: alpha,
      });
    }
  }
  if (beat === "tap-luyen") {
    // Bát mì của sư phụ lười: gag thị giác gốc.
    const bx = xPhai, by = sanY - 150 * s;
    c.save(); c.globalAlpha = alpha; c.fillStyle = "#FFFFFF";
    c.beginPath(); c.arc(bx, by, 44, 0.15 * Math.PI, 0.85 * Math.PI); c.closePath(); c.fill();
    c.strokeStyle = NHAN; c.lineWidth = 6;
    for (let i = -1; i <= 1; i++) {
      c.beginPath(); c.moveTo(bx + i * 18, by - 6);
      c.quadraticCurveTo(bx + i * 18 + Math.sin(lt * 4 + i) * 8, by - 42, bx + i * 18, by - 66);
      c.stroke();
    }
    c.restore();
  }
  if (beat === "thang") {
    vePhaoHoa(st.W * 0.22, st.H * 0.3, lt, NHAN, alpha);
    vePhaoHoa(st.W * 0.78, st.H * 0.26, lt + 0.7, DO, alpha);
    vePhaoHoa(st.W * 0.5, st.H * 0.2, lt + 1.1, XANH, alpha);
  }
  // Thẻ VS + thanh máu.
  const theY = y + 26, theW = (safe.w - 130) / 2;
  const mauTrai = beat === "thang" ? 0.82 : beat === "dau" ? 1 - 0.35 * clamp(lt / Math.max(1, canh.thoiLuong), 0, 1) : 1;
  const mauPhai = beat === "thang" ? 0.04 : beat === "dau" ? 1 - 0.8 * clamp(lt / Math.max(1, canh.thoiLuong), 0, 1) : 1;
  [[safe.x, dauThu[0], DO, mauTrai], [safe.x + safe.w - theW, dauThu[1], XANH, mauPhai]].forEach(function (m, i) {
    const p = vao(lt, i * 0.15, 0.5);
    apDungVao(p, m[0] + theW / 2, theY + 62, i ? 1 : -1, 110);
    hop(m[0], theY, theW, 124, 22, mauMo("#000000", 0.42), alpha);
    vienHop(m[0], theY, theW, 124, 22, m[2], 4, alpha);
    st.drawText(m[1].ten, m[0] + theW / 2, theY + 16, {
      size: chonCo(m[1].ten, 38, 26, 800, theW - 28, 1), weight: 800, family: FONT,
      color: CHINH, align: "center", baseline: "top", alpha: alpha, maxWidth: theW - 28,
    });
    if (m[1].chieu) st.drawText(m[1].chieu, m[0] + theW / 2, theY + 62, {
      size: 26, weight: 600, family: FONT, color: NHAN, align: "center",
      baseline: "top", alpha: alpha, maxWidth: theW - 28,
    });
    veThanhMau(m[0] + 18, theY + 104 - 26, theW - 36, m[3], m[2], alpha);
    c.restore();
  });
  hinhTron(safe.x + safe.w / 2, theY + 62, 44, NHAN, alpha * vao(lt, 0.3, 0.4));
  st.drawText("VS", safe.x + safe.w / 2, theY + 66, {
    size: 40, weight: 800, family: FONT, color: NEN, align: "center",
    baseline: "middle", alpha: alpha,
  });
  veNguon(canh, alpha, CHINH, "center");
}
`;

export function taoTrang(data) {
  return taoTrangChung(data, {
    slug: "giai-dau-hai",
    tenMacDinh: "Giải đấu hài",
    nen: "#22143D",
    maVe: MA_VE,
  });
}
