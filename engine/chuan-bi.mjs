#!/usr/bin/env node
// Chuẩn bị một tác vụ dựng phim: đọc kịch bản -> sinh cảnh -> đọc giọng -> trộn nhạc
// -> chia khúc render. Chạy ở job đầu tiên của GitHub Actions (hoặc trên máy để thử).
//
// Dùng: node engine/chuan-bi.mjs --job job.json --out thu-muc-ra [--so-doan 4]
// job.json: { "id": "...", "script": "nội dung kịch bản" }
//           hoặc { "id": "...", "scriptFile": "mau/chu-s-viet-nam.txt" }
// Có thể ghi đè: "phongCach", "kho", "giong" trong job.json (trang web gửi kèm).
//
// Kết quả trong --out: data.json, mix.wav, captions.srt, segments.json
// và in ra dòng cuối dạng JSON: { id, ten, kho, tongThoiLuong, segments: [...] }
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { docKichBan, PHONG_CACH, kiemCongTrangQuynh, kiemCongDienAnhSong } from "./kich-ban.mjs";
import { timPreset } from "./preset-phong-cach.mjs";
import { sinhCanh, kiemAnhTruoc } from "./sinh-canh.mjs";
import { layTemplateGoc } from "./goc.mjs";
import { resolvePythonBin } from "./core/render/server.mjs";

const ENGINE = path.dirname(fileURLToPath(import.meta.url));
const FPS = 30;

const args = process.argv.slice(2);
const getOpt = (f, d = null) => {
  const i = args.indexOf(f);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : d;
};

const jobPath = getOpt("--job");
const outDir = path.resolve(getOpt("--out", "ra"));
const soDoan = Math.max(1, Math.min(12, Number(getOpt("--so-doan", "4")) || 4));
if (!jobPath) {
  console.error("Thiếu --job job.json");
  process.exit(1);
}
const job = JSON.parse(fs.readFileSync(jobPath, "utf-8"));
const id = String(job.id || "phim").replace(/[^a-zA-Z0-9-_]/g, "-");
const script = job.script || fs.readFileSync(job.scriptFile, "utf-8");

const { data, loi } = docKichBan(script);
// Ghi đè phong cách từ trang web: nhận slug catalog (kèm preset) hoặc họ mẫu.
// Nếu trang gửi đúng họ mẫu của kịch bản catalog thì giữ preset của kịch bản.
if (job.phongCach && job.phongCach !== data.phongCachGoc && job.phongCach !== data.phongCach) {
  const preset = timPreset(job.phongCach);
  if (preset) {
    data.phongCach = preset.hoMau;
    data.preset = { bangMau: preset.bangMau, chuyenDong: preset.chuyenDong,
      boCuc: preset.boCuc, tenPhongCach: preset.tenPhongCach, bienThe: preset.bienThe };
    data.phongCachGoc = job.phongCach;
  } else if (PHONG_CACH.includes(job.phongCach)) {
    data.phongCach = job.phongCach;
    delete data.preset;
    delete data.phongCachGoc;
  } else {
    loi.push(`Phong cách ghi đè "${job.phongCach}" chưa có mẫu.`);
  }
}
// Cổng thời lượng Trạng Quỳnh xét lại sau ghi đè: kịch bản không khai
// phong cách nhưng web ghi đè thành bom-trang-quynh vẫn phải đủ dài.
const loiCongTrangQuynh = kiemCongTrangQuynh(data);
if (loiCongTrangQuynh && !loi.includes(loiCongTrangQuynh)) loi.push(loiCongTrangQuynh);
// Cổng điện ảnh sống xét lại sau ghi đè: web ghi đè thành thể loại truyện
// mà cảnh ảnh chỉ zoom/pan tĩnh thì chặn, không dựng Ken Burns suông.
const loiCongDienAnh = kiemCongDienAnhSong(data);
if (loiCongDienAnh && !loi.includes(loiCongDienAnh)) loi.push(loiCongDienAnh);
if (job.kho) data.kho = job.kho;
if (job.giong) data.giong = job.giong;
if (loi.length) {
  console.error("Kịch bản có lỗi:\n" + loi.map((l) => "- " + l).join("\n"));
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });

// Đường gốc nguyên trạng (PHONG CÁCH: goc/<slug>): lấy demo gốc không sửa,
// thời lượng + nhạc theo style.json gốc; lời dẫn phải vừa đúng nhịp gốc.
let templateGoc = null;
if (data.dungGoc) {
  const danhMuc = JSON.parse(fs.readFileSync(path.join(ENGINE, "phong-cach.json"), "utf-8"));
  const muc = danhMuc.phongCach.find((p) => p.slug === data.dungGoc);
  if (!muc || !(muc.lienKetNguon || "").includes("explainer-video")) {
    console.error(`LỖI: "${data.dungGoc}" không phải slug gốc thư viện explainer-video. ` +
      "Phong cách người que/video tham khảo là bản tự chế, ghi PHONG CÁCH: <slug> không có tiền tố goc/.");
    process.exit(1);
  }
  templateGoc = await layTemplateGoc(data.dungGoc);
  data.thoiLuongGoc = templateGoc.style.duration;
  data.tongThoiLuong = templateGoc.style.duration;
  if (templateGoc.style.bgm) data.nhac = templateGoc.style.bgm;
  console.error(`Template gốc nguyên trạng: ${data.dungGoc} ${templateGoc.html.length} byte sha256=${templateGoc.sha256.slice(0, 16)}… nguồn ${templateGoc.nguon}`);
}

// Trộn gốc theo cảnh (PHONG CÁCH CẢNH: goc/<slug>): kiểm slug thuộc thư
// viện explainer-video, lấy demo nguyên trạng, ghi thời lượng gốc từng
// cảnh để sinh-canh.mjs tua theo tỉ lệ trong cảnh = giọng + 0,3s.
const slugGocCanh = [...new Set(data.canh.filter((c) => c.dungGocCanh).map((c) => c.dungGocCanh))];
if (slugGocCanh.length && !templateGoc) {
  const danhMuc = JSON.parse(fs.readFileSync(path.join(ENGINE, "phong-cach.json"), "utf-8"));
  for (const slug of slugGocCanh) {
    const muc = danhMuc.phongCach.find((p) => p.slug === slug);
    if (!muc || !(muc.lienKetNguon || "").includes("explainer-video")) {
      console.error(`LỖI: "${slug}" không phải slug gốc thư viện explainer-video. ` +
        "Phong cách người que/video tham khảo là bản tự chế, ghi PHONG CÁCH CẢNH: <slug> không có tiền tố goc/.");
      process.exit(1);
    }
    const tpl = await layTemplateGoc(slug);
    for (const c of data.canh) if (c.dungGocCanh === slug) c.thoiLuongGoc = tpl.style.duration;
    console.error(`Cảnh gốc nguyên trạng: goc/${slug} demo ${tpl.style.duration}s sha256=${tpl.sha256.slice(0, 16)}…`);
  }
}

// Kiểm ảnh trùng/thiếu TRƯỚC giọng: phim dài không mất 15 phút đọc
// giọng rồi mới bị cổng ảnh chặn.
if (!templateGoc) await kiemAnhTruoc(data);

// Giọng đọc TRƯỚC, đo thật từng cảnh (chuẩn nhịp nhanh 2026-12-30):
// thời lượng cảnh = giọng đo thật (tăng tốc 1,12 lần) + 0,3s; cấm lặng >0,8s.
// Không ước lượng cố định, không kéo giãn cho đủ độ dài yêu cầu.
const py = resolvePythonBin();
let voiceWav = null;
const lines = data.canh.map((c) => {
  // Hai giọng theo vai: cảnh có thoại từng người nói thì đọc từng đoạn
  // bằng giọng của vai đó; cảnh cũ một giọng giữ nguyên.
  const segments = (c.thoai && c.thoai.length)
    ? c.thoai.map((t) => ({ text: t.loi, voice: t.giong || null, speaker: t.ten }))
    : (c.nguoiNoi ? [{ text: c.loiDan || "", voice: data.giongVai?.[c.nguoiNoi.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim()] || null, speaker: c.nguoiNoi }]
    // Cảnh LỜI DẪN thuần Trạng Quỳnh: người dẫn Mai Anh riêng, cấm rơi
    // về giọng mặc định Hải Đăng trùng Bờm (Bom 2027-01-02 19:47).
    : ((data.phongCach === "trang-quynh" || data.phongCachGoc === "bom-trang-quynh") && c.loiDan
      ? [{ text: c.loiDan, voice: data.giongVai?.["nguoi dan"] || "Thiền Tâm Đức", speaker: "Người dẫn" }] : null));
  return { text: c.loiDan || "", dur: c.thoiLuong, ...(segments ? { segments } : {}) };
});
if (lines.some((l) => l.text)) {
  const linesPath = path.join(outDir, "lines.json");
  fs.writeFileSync(linesPath, JSON.stringify(lines));
  voiceWav = path.join(outDir, "voice.wav");
  const out = execFileSync(py, [
    path.join(ENGINE, "core/audio/tts_align.py"),
    "--lines-file", linesPath, "--tight",
    "--speed", String(job.tocDoGiong || 1.12),
    "--lang", data.giong === "nu" ? "vi-female" : "vi",
    "--engine", job.boGiong === "edge" ? "edge" : "vieneu",
    "--out-wav", voiceWav,
    "--out-srt", path.join(outDir, "captions.srt"),
  ], { encoding: "utf-8", stdio: ["ignore", "pipe", "inherit"] });
  const voice = JSON.parse(out.trim().split("\n").pop());
  console.error(`Giọng đọc thực tế: ${voice.engine} (${voice.voice || "?"})${voice.voices ? " vai: " + voice.voices.join(", ") : ""}`);
  if (voice.fallbackReason) console.error(`Cảnh báo: đã chuyển giọng dự phòng (${voice.fallbackReason})`);
  // Chuẩn giọng Bom 2026-12-31: cấm fallback lặng sang edge/eSpeak.
  if (job.boGiong !== "edge" && voice.engine !== "vieneu") {
    console.error(`LỖI GIỌNG: yêu cầu VieNeu Hải Đăng nhưng thực tế là ${voice.engine}. Dừng dựng, báo lỗi thật thay vì giao giọng lỗi.`);
    process.exit(1);
  }
  globalThis.__boGiongThucTe = voice.engine;
  if (Array.isArray(voice.lines) && voice.lines.length === data.canh.length) {
    voice.lines.forEach((l, i) => {
      data.canh[i].batDau = l.sceneStart;
      data.canh[i].thoiLuong = l.sceneDuration;
    });
    data.tongThoiLuong = Math.round((voice.totalDuration + 0.4) * 10) / 10;
    if (templateGoc) {
      // Nhịp hình cố định theo demo gốc: giọng phải lấp vừa, không đệm lặng cuối.
      const goc = templateGoc.style.duration;
      const thieu = goc - voice.totalDuration;
      if (thieu > 1.2 || thieu < -0.2) {
        console.error(`LỖI NHỊP GỐC: demo gốc dài ${goc}s, giọng đo thật ${voice.totalDuration.toFixed(1)}s ` +
          `(${thieu > 0 ? "thiếu" : "thừa"} ${Math.abs(thieu).toFixed(1)}s ≈ ${Math.round(Math.abs(thieu) * 4.6)} từ). ` +
          `${thieu > 0 ? "Viết thêm" : "Cắt bớt"} lời dẫn, không kéo giãn cảnh gốc.`);
        process.exit(1);
      }
      data.tongThoiLuong = goc;
    }
    const daiNhat = Math.max(...data.canh.map((c) => c.thoiLuong));
    const langLonNhat = Math.max(...voice.lines.map((l) => l.sceneDuration - l.duration));
    console.error(`Nhịp chặt: ${data.canh.length} nhịp, tổng ${data.tongThoiLuong}s, cảnh dài nhất ${daiNhat}s, lặng lớn nhất ${langLonNhat.toFixed(2)}s`);
    // Kiểm tra tự động trước giao (Bom 2026-12-30): lặng >0,8s là lỗi, dừng dựng.
    if (langLonNhat > 0.8) { console.error("LỖI NHỊP: có khoảng lặng trên 0,8 giây"); process.exit(1); }
    for (const [i, c] of data.canh.entries()) {
      if (!c.dungGocCanh || !c.thoiLuongGoc) continue;
      const tocDo = c.thoiLuongGoc / c.thoiLuong;
      console.error(`Cảnh ${i + 1} goc/${c.dungGocCanh}: demo ${c.thoiLuongGoc}s gói trong cảnh ${c.thoiLuong}s (tua x${tocDo.toFixed(2)})`);
      if (tocDo > 2.5 || tocDo < 0.4)
        console.error(`  CẢNH BÁO cảnh ${i + 1}: tỉ lệ tua demo gốc x${tocDo.toFixed(2)} xa nhịp gốc; nên viết lời dẫn gần ${Math.round(c.thoiLuongGoc * 4.6)} từ hoặc chọn slug có duration gần độ dài cảnh.`);
    }
  }
}

let duongDan;
if (templateGoc) {
  // Ghi demo gốc nguyên trạng (không sửa byte nào) vào thư mục dự án.
  const thuMucDuAn = path.join(ENGINE, "projects", id);
  fs.mkdirSync(thuMucDuAn, { recursive: true });
  fs.writeFileSync(path.join(thuMucDuAn, "index.html"), templateGoc.html);
  duongDan = path.join("projects", id, "index.html");
} else {
  ({ duongDan } = await sinhCanh(data, id));
}
fs.writeFileSync(path.join(outDir, "data.json"), JSON.stringify(data, (k, v) => (k === "anhData" ? undefined : v), 2));
fs.copyFileSync(path.join(ENGINE, "projects", id, "index.html"), path.join(outDir, "index.html"));
// Trang cảnh thường của phim trộn gốc theo cảnh phải đi kèm artifact.
// Poster bìa RIÊNG kèm clip (Bom 11:00): sinh tệp thumbnail riêng,
// tuyệt đối không chèn cảnh vào video hay đổi thời lượng.
// Metadata 3 nền tảng kèm release: mô tả tự gắn khai AI + nguồn/credit
// từ NGUỒN trong mã lệnh; không bịa nguồn/timestamp.
{
  const khaiAI = "Hình ảnh minh họa có hỗ trợ AI; giọng đọc tự động VieNeu Hải Đăng. Nội dung đã qua kiểm chứng nguồn trước khi dựng.";
  const metadata = { phienBan: "2027.01.02-6", canRaSoat: false, nguon: data.nguon || "" };
  for (const ma of ["facebook", "youtube", "tiktok"]) {
    const m = data.metadata[ma];
    metadata[ma] = { tieuDe: m.tieuDe, moTa: [m.moTa, khaiAI, data.nguon ? `Nguồn/credit: ${data.nguon}` : ""].filter(Boolean).join("\n\n"), tag: m.tag };
  }
  fs.writeFileSync(path.join(outDir, "metadata.json"), JSON.stringify(metadata, null, 2));
}
execFileSync(py, [path.join(ENGINE, "tao-poster.py"),
  "--data", path.join(outDir, "data.json"), "--out", outDir],
  { stdio: ["ignore", "inherit", "inherit"] });
const tepThuong = path.join(ENGINE, "projects", id, "canh-thuong.html");
if (fs.existsSync(tepThuong)) fs.copyFileSync(tepThuong, path.join(outDir, "canh-thuong.html"));

// Trộn nhạc nền + hiệu ứng + giọng thành một bản âm thanh duy nhất.
// Không lồng tiếng động chuyển cảnh mặc định (Bom 2026-12-30: whoosh rất khó chịu).
// Chỉ khi job yêu cầu rõ tiengDongChuyenCanh mới thêm, và thưa theo nội dung.
const events = job.tiengDongChuyenCanh
  ? data.canh.slice(1).filter((c, i) => i % 3 === 2)
      .map((c) => ({ t: Math.max(0, c.batDau + 0.1), sfx: "whoosh", gain: 0.25 }))
  : [];
// Bom 21:45: hieu ung am thanh linh hoat khop hanh dong/tinh huong,
// khong phai tieng chuyen canh. Nhan dien tu CHU/loiDan/THẺ cua canh:
// thuong/tra tien -> xu leng keng (nhip 1.7s khop xu roi vao tui),
// dong coc/sua cau -> coc go, xe so/giay -> xe giay, trong -> trong,
// nuoc/song -> nuoc von. Gain nho, khong che giong.
{
  const TINH_HUONG_SFX = [
    [/THƯỞNG ĐỦ|TRẢ (ĐỦ|TIỀN)|THƯỞNG[^.]{0,40}PHÁT NGAY|PHÁT (TIỀN|THƯỞNG) NGAY|ĐẾM TIỀN|TIỀN (XU|RƠI|VÀO TÚI)|BỎ (VÀO )?TÚI|NHẬN TIỀN/, "coin", 1.7],
    [/ĐÓNG CỌC|SỬA CẦU|ĐÓNG VÁN|KHIÊNG VÁN/, "knock", 2.2],
    [/XÉ (SỔ|GIẤY)|XÉ SỔ/, "tear", 0],
    [/ĐÁNH TRỐNG|TIẾNG TRỐNG|TRỐNG ĐÌNH/, "drum", 0],
    [/TÉ NƯỚC|NHẢY XUỐNG (SÔNG|NƯỚC)|RƠI XUỐNG NƯỚC/, "splash", 0],
  ];
  for (const c of data.canh) {
    const u = `${c.chu || ""} ${c.loiDan || ""} ${(c.the || []).join(" ")}`.toUpperCase();
    for (const [re, sfx, nhip] of TINH_HUONG_SFX) {
      if (!re.test(u)) continue;
      const dur = c.thoiLuong || 4;
      if (nhip > 0) {
        for (let dt = 0.35; dt < dur - 0.4; dt += nhip)
          events.push({ t: Math.max(0, c.batDau + dt), sfx, gain: 0.55, pan: 0.15 });
      } else {
        events.push({ t: Math.max(0, c.batDau + Math.min(0.6, dur * 0.25)), sfx, gain: 0.6 });
      }
      break; // mot tinh huong chinh/canh, tranh chong tieng
    }
  }
}
const eventsPath = path.join(outDir, "events.json");
fs.writeFileSync(eventsPath, JSON.stringify(events));
const mixArgs = [
  path.join(ENGINE, "core/audio/mix_master.py"),
  "--duration", String(data.tongThoiLuong),
  "--bgm", data.nhac || "editorial_pulse",
  "--events-json", eventsPath,
  "--out", path.join(outDir, "mix.wav"),
];
if (voiceWav && fs.existsSync(voiceWav)) mixArgs.push("--voice", voiceWav, "--voice-offset", "0");
execFileSync(py, mixArgs, { stdio: ["ignore", "pipe", "inherit"] }); // stdout giữ sạch cho dòng JSON kết quả

// Chia khúc theo khung hình nguyên để nhiều máy vẽ cùng lúc rồi ghép không lệch.
const tongKhung = Math.round(data.tongThoiLuong * FPS);
const soDoanThat = Math.max(1, Math.min(soDoan, Math.floor(tongKhung / (FPS * 4)) || 1));
const segments = [];
let khung = 0;
for (let i = 0; i < soDoanThat; i++) {
  const conLai = tongKhung - khung;
  const phan = i === soDoanThat - 1 ? conLai : Math.round(conLai / (soDoanThat - i));
  segments.push({ index: i, startFrame: khung, frames: phan });
  khung += phan;
}
fs.writeFileSync(path.join(outDir, "segments.json"), JSON.stringify(segments, null, 2));

console.log(JSON.stringify({
  id, ten: data.ten, kho: data.kho, phongCach: data.phongCachGoc || data.phongCach,
  tongThoiLuong: data.tongThoiLuong, project: duongDan, segments, boGiongThucTe: globalThis.__boGiongThucTe || null,
}));
