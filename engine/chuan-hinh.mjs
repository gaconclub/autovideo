// Chuẩn hình tổng quát mọi video (Gemini QC, Bom 2027-01-02 21:07):
// config theo khổ, layer theo độ sâu, scale theo người, chữ trong safe
// area, QC 3 mức. Mọi họ cảnh (explainer, lịch sử, Ông Tư, Trạng Quỳnh,
// kể chuyện, stickman) dùng chung chuẩn này; họ riêng chỉ thêm đạo cụ.
// Toạ độ: x = tâm ngang, y = điểm chạm đất (anchor 0.5/1.0).

export const LAYER = {
  nenXa: 100, nenGan: 200, congTrinh: 300, matCau: 340,
  daoCuLon: 400, nhanVat: 500, daoCuNho: 600, nhan: 700, chu: 900,
};

// Config theo khổ: safe margin 5% ngang, groundY/horizon/deck theo tỉ lệ
// chiều cao; nhân vật chính ~40% chiều cao khung (Gemini: 440/1080).
const KHO = {
  "9:16": { W: 1080, H: 1920 }, "16:9": { W: 1920, H: 1080 },
  "1:1": { W: 1080, H: 1080 }, "4:5": { W: 1080, H: 1350 },
};
export function configHinh(kho = "9:16", W, H) {
  const g = KHO[kho] || KHO["9:16"];
  W = W || g.W; H = H || g.H;
  const doc = H > W;
  return {
    kho, W, H,
    safeX: Math.round(W * 0.05), safeY: Math.round(H * (doc ? 0.035 : 0.06)),
    horizonY: Math.round(H * 0.64), groundY: Math.round(H * 0.76),
    deckY: Math.round(H * 0.68), vanishingX: Math.round(W / 2),
    nhanVatH: Math.round(H * (doc ? 0.30 : 0.41)),
    tieuDe: { co: Math.round(W * 0.0375), coMin: Math.round(W * 0.021), dong: 2 },
    phuDe: { dong: 2, tangChuToiDa: 2 },
    nhan: { co: Math.round(W * 0.016), padX: 16, padY: 8 },
    layer: { ...LAYER },
  };
}

// Scale đạo cụ theo chiều cao người (chuẩn Gemini + TYLE_DAO_CU_TQ):
// cầm tay nhỏ ≤0.16, cầm tay ≤0.38, gà 0.30–0.40, mèo ≤0.28, chuột ≤0.15,
// để đất ≤0.45, trâu 0.55–0.70, xe 0.60–0.85; cây/cầu/thuyền/voi >1 đúng thật.
export const TYLE_DAO_CU = {
  camTayNho: [0, 0.16], camTay: [0, 0.38], ga: [0.30, 0.40],
  meo: [0, 0.28], chuot: [0, 0.15], deDat: [0, 0.45],
  trau: [0.55, 0.70], xe: [0.60, 0.85], lon: [1, Infinity],
};
export const scaleTheoNguoi = (loai, caoNguoi) => {
  const [a, b] = TYLE_DAO_CU[loai] || [0, 1];
  return { min: a * caoNguoi, max: b === Infinity ? Infinity : b * caoNguoi };
};
export const scaleAsset = (nativeW, nativeH, targetH) =>
  ({ scale: targetH / nativeH, w: nativeW * targetH / nativeH, h: targetH });

// Nhân vật xa nhỏ dần về chân trời; gần to hơn (Gemini groundScale).
export function groundScale(footY, cfg) {
  const t = (footY - cfg.horizonY) / (cfg.groundY - cfg.horizonY);
  return Math.min(1.25, Math.max(0.65, 0.65 + t * 0.35));
}
// Vẽ xa trước, gần sau: sắp theo footY/bottomY tăng dần.
export const depthSort = (items) =>
  [...items].sort((a, b) => (a.footY ?? a.bottomY ?? 0) - (b.footY ?? b.bottomY ?? 0));
// Một nhãn duy nhất cho mỗi đạo cụ (chống THÓC lặp).
export function dedupeLabels(items) {
  const seen = new Set();
  return items.filter((i) => {
    if (!i.label) return true;
    const k = i.label + "|" + (i.targetId || "");
    if (seen.has(k)) return false;
    seen.add(k); return true;
  });
}
// Tiêu đề co chữ/xuống dòng trong safe area, không cắt mép.
export function fitTitle(text, cfg, doRong) {
  const maxW = cfg.W - 2 * cfg.safeX;
  let co = cfg.tieuDe.co;
  while (co > cfg.tieuDe.coMin && doRong(text, co) > maxW) co -= 2;
  return { co, maxW, vua: doRong(text, co) <= maxW, y: cfg.safeY + co };
}

// QC 3 mức — trượt mức nào sửa mức đó, không báo đạt khi chưa qua mức 3:
//  Mức 1 tự động (code): safe area, 1 nhãn/đạo cụ, footY chạm groundY/deckY
//    lệch ≤2px, tỉ lệ đạo cụ trong TYLE_DAO_CU, layer tăng theo độ sâu,
//    tối đa 2 tầng chữ, phụ đề ≤2 dòng.
//  Mức 2 bảng khung thật: chủ thể rõ trong 1 giây, đạo cụ/bối cảnh khớp
//    thoại từng nhịp, chân chạm đất, tay không che mặt, biển duy nhất/trọn,
//    dân không clone/chồng lớp, biểu cảm theo cao trào.
//  Mức 3 video thật: xem khung từ video dựng xong + nghe/ASR giọng đúng vai,
//    chữ cố định khi ảnh chuyển động, lặng ≤0,8s; lỗi thì sửa/dựng lại,
//    xóa bản lỗi trên web.
export const QC_3_MUC = ["tu-dong-code", "bang-khung-that", "video-that-giong"];
export function validateScene(items, cfg) {
  const loi = [];
  const nhan = items.filter((i) => i.label);
  const dem = {};
  for (const i of nhan) dem[i.label] = (dem[i.label] || 0) + 1;
  for (const [k, v] of Object.entries(dem))
    if (v > 1 && items.some((i) => i.label === k && i.motNhan))
      loi.push(`nhãn "${k}" lặp ${v} lần — chỉ 1 nhãn/đạo cụ`);
  for (const i of items) {
    const y = i.footY ?? i.bottomY;
    if (y != null && i.supportY != null && Math.abs(y - i.supportY) > 2)
      loi.push(`${i.id || "?"}: chân lệch mặt đỡ ${Math.abs(y - i.supportY)}px (groundY/deckY)`);
    if (i.loai && i.h) {
      const { min, max } = scaleTheoNguoi(i.loai, cfg.nhanVatH);
      if (i.h < min * 0.8 || i.h > max * 1.2)
        loi.push(`${i.id || i.loai}: cao ${Math.round(i.h)} ngoài chuẩn ${Math.round(min)}–${max === Infinity ? "∞" : Math.round(max)}`);
    }
    if (i.x != null && i.w && (i.x - i.w / 2 < cfg.safeX * 0.4 || i.x + i.w / 2 > cfg.W - cfg.safeX * 0.4) && i.chu)
      loi.push(`${i.id || "?"}: chữ ngoài safe area`);
  }
  const nv = items.filter((i) => i.footY != null && i.z != null);
  for (let a = 0; a < nv.length; a++) for (let b = 0; b < nv.length; b++)
    if (nv[a].footY < nv[b].footY && nv[a].z > nv[b].z)
      loi.push(`layer sai độ sâu: ${nv[a].id} xa hơn nhưng đè ${nv[b].id}`);
  return { dat: loi.length === 0, loi, muc: 1 };
}
