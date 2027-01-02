// Kiểm đồng bộ một nguồn chuẩn: quy trình/changelog, thư viện, kế hoạch,
// danh mục phong cách. Chạy local hoặc CI khi bất kỳ phần nào thay đổi.
//   node engine/kiem-dong-bo.mjs [--live]
// --live: gọi thêm API web để đối chiếu phiên bản và số mục.
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const GOC = join(dirname(fileURLToPath(import.meta.url)), "..");
const loi = [], canhBao = [];
const docJson = (duong) => {
  const p = join(GOC, duong);
  if (!existsSync(p)) { loi.push(`Thiếu file chuẩn: ${duong}`); return null; }
  try { return JSON.parse(readFileSync(p, "utf8")); }
  catch (e) { loi.push(`${duong} không phải JSON hợp lệ: ${e.message}`); return null; }
};
const sha256 = (duong) => createHash("sha256").update(readFileSync(join(GOC, duong))).digest("hex");

const qt = docJson("quy-trinh/quy-trinh.json");
const tv = docJson("thu-vien/thu-vien.json");
const kh = docJson("ke-hoach/ke-hoach.json");
const pc = docJson("engine/phong-cach.json");

if (qt) {
  if (!qt.phienBanHeThong) loi.push("quy-trinh: thiếu phienBanHeThong");
  if ((qt.theLoai || []).length !== 8) loi.push(`quy-trinh: cần đúng 8 thể loại, đang ${(qt.theLoai || []).length}`);
  if ((qt.buoc || []).length < 12) loi.push("quy-trinh: thiếu bước dây chuyền thống nhất");
  (qt.buoc || []).forEach((b, i) => {
    if (b.so !== i + 1 || !b.ten || !b.viec || !b.congTruot)
      loi.push(`quy-trinh bước ${i + 1}: thiếu số/tên/việc/cổng trượt`);
  });
  const phienBan = new Set();
  for (const m of qt.nhatKyNangCap || []) {
    for (const k of ["phienBan", "ngay", "hangMuc", "noiDung", "trangThai", "checksumHoacCommit"])
      if (!m[k]) loi.push(`changelog ${m.phienBan || "?"}: thiếu ${k}`);
    if (phienBan.has(m.phienBan)) loi.push(`changelog trùng phiên bản ${m.phienBan}`);
    phienBan.add(m.phienBan);
  }
  if (!(qt.nhatKyNangCap || []).some((m) => m.phienBan === qt.phienBanHeThong))
    loi.push("changelog chưa có mục cho phiên bản hệ thống hiện tại — mọi nâng cấp phải ghi nhật ký");
}
if (tv) {
  const ma = new Set(), trangThaiHopLe = new Set(["chuan", "yeu", "thieu", "chuan-cho-gui-file",
    "cu-khong-dung", "cu-cho-thay", "ban-sao-lech-da-loai", "superseded", "cho-bom-duyet-mau"]);
  for (const m of tv.muc || []) {
    if (!m.ma || !m.ten || !m.phienBan || !m.trangThai) loi.push(`thu-vien ${m.ma || "?"}: thiếu mã/tên/phiên bản/trạng thái`);
    if (ma.has(m.ma)) loi.push(`thu-vien trùng mã chuẩn ${m.ma} — một chuẩn duy nhất`);
    ma.add(m.ma);
    if (!trangThaiHopLe.has(m.trangThai)) loi.push(`thu-vien ${m.ma}: trạng thái lạ "${m.trangThai}"`);
    if (m.trangThai === "chuan" && !m.checksumSha256 && !m.anhXemTruoc)
      canhBao.push(`thu-vien ${m.ma}: chuẩn nhưng chưa có checksum và ảnh xem trước`);
    if (m.checksumSha256 && !/^[a-f0-9]{64}$/.test(m.checksumSha256)) {
      if (m.trangThai === "chuan") loi.push(`thu-vien ${m.ma}: chuẩn nhưng checksum chưa đủ SHA256`);
      else canhBao.push(`thu-vien ${m.ma}: checksum ngắn của bản cũ/chờ file, cần bổ sung đủ SHA256`);
    }
    if (m.anhXemTruoc && !existsSync(join(GOC, m.anhXemTruoc)))
      canhBao.push(`thu-vien ${m.ma}: ảnh xem trước không có trong repo (${m.anhXemTruoc})`);
  }
  if (tv.tongSo != null && tv.tongSo !== (tv.muc || []).length)
    loi.push(`thu-vien tongSo=${tv.tongSo} lệch số mục thật ${(tv.muc || []).length}`);
}
if (kh && !Array.isArray(kh.ai)) loi.push("ke-hoach: thiếu mảng ai");
if (pc) {
  const ds = pc.phongCach || pc.danhSach || [];
  if (pc.tongSo != null && ds.length && pc.tongSo !== ds.length)
    loi.push(`phong-cach tongSo=${pc.tongSo} lệch số phong cách ${ds.length}`);
}

// Chặn tái diễn lỗi biển nền tập khác (Bom 2027-01-02 17:27, tập 21
// Mua mặt trăng hiện "GÀ TRỐNG ĐẺ TRỨNG?"): engine Trạng Quỳnh không
// được có biển/đạo cụ mặc định theo beat của tập cũ. Biển chỉ vẽ từ
// THẺ của chính tập (cổng trong kich-ban.mjs bắt buộc THẺ đúng tập);
// đạo cụ chỉ vẽ khi THẺ khớp, không có nhánh else mặc định.
{
  const p = join(GOC, "engine/mau-canh/trang-quynh.mjs");
  if (existsSync(p)) {
    const ma = readFileSync(p, "utf8");
    if (/bienTQ\([^;]*\|\|\s*"/.test(ma))
      loi.push("trang-quynh.mjs có biển mặc định bienTQ(...||\"...\") — biển nền phải lấy từ THẺ của tập, không mặc định tập cũ");
    // Gemini QC 2027-01-02: groundY, bo bien thua, 2 tang chu, scale ga.
    for (const [pat,msg] of [
      [/GROUND_Y_TQ/,"thieu GROUND_Y_TQ"],
      [/BIEN_CONG_CONG_TQ/,"thieu whitelist bien cong cong"],
      [/chonCo\(loi,35,23,800,CONFIG_TQ\.subtitle\.textW,2\)/,"phu de toi da 2 dong trong safe width"],
      [/const CONFIG_TQ=/,"thieu CONFIG_TQ safe margin/groundY/deckY/layers"],
      [/function deckY_TQ\(/,"thieu deckY_TQ chan tren mat cau"],
      [/function depthSortTQ\(/,"thieu depthSortTQ z-index theo do sau"],
      [/function dedupeThocTQ\(/,"thieu dedupeThocTQ 1 nhan THOC/canh"],
      [/function fitTitleTQ\(/,"thieu fitTitleTQ tieu de trong safe area"],
      [/function validateSceneTQ\(/,"thieu validateSceneTQ"],
      [/[Gg]ach phoi canh \(Gemini\)/,"thieu gach phoi canh vien nho ve chan troi"],
    ]) if(!pat.test(ma)) loi.push("trang-quynh.mjs "+msg+" (Gemini QC)");
    if (/gaTQ\([^)]*,1\.[0-9]/.test(ma)) loi.push("trang-quynh.mjs ga scale >1 — ga phai 0.3-0.4 chieu cao nguoi (Gemini QC)");
    // Bom 2027-01-02 19:35: 5 nhan vat phu dan chung co mat/trang phuc/
    // tay chan di lai trong thu vien, cam dan khong mat/clone doi mau.
    for (const maNv of ["DAN-ONG-LAO","DAN-BA-CU","DAN-ANH-NONG","DAN-CHI-BAN-HANG","DAN-CAU-BE"])
      if (!ma.includes(maNv)) loi.push("trang-quynh.mjs thieu nhan vat phu "+maNv+" trong DAN_PHU_TQ");
    if (!/function danPhuTQ\(/.test(ma)) loi.push("trang-quynh.mjs thieu danPhuTQ goi nhan vat phu");
    // Bom 2027-01-02 19:40: ti le dao cu so nguoi (TYLE_DAO_CU_TQ).
    if (!/TYLE_DAO_CU_TQ/.test(ma)) loi.push("trang-quynh.mjs thieu bang TYLE_DAO_CU_TQ chuan ti le dao cu");
    // Bom 2027-01-02 20:52 tap28: tieu de cat, THOC lap, cau nho, chong
    // nhan vat, san gach la o bo song, trau xe ti le.
    if (/txtTQ\("THÓC",44,-52/.test(ma)) loi.push("trang-quynh.mjs nhan THOC lap tren xe trau");
    if (/bangChuTQ\([^)]*"CẦU MỚI"/.test(ma)) loi.push("trang-quynh.mjs bien CAU MOI thua");
    if (!/translate\(360,108\)/.test(ma)) loi.push("trang-quynh.mjs tieu de chua ha xuong 108 chong cat mep");
    if (!/cau ~64% ngang khung/.test(ma)) loi.push("trang-quynh.mjs cau chua du lon chu the");
    if (!/noi==="bai-co"\)\{\s*\/\/ Bom 20:52/.test(ma)) loi.push("trang-quynh.mjs bai-co chua bo san gach");
    for (const [pat,msg] of [
      [/trungTQ\([^)]*,0\.[6-9]/,"trung scale >=0.6 qua to so nguoi"],
      [/meoTQ\([^)]*,1\./,"meo scale >1 qua to so nguoi"],
      [/chuotTQ\([^)]*,0\.[8-9]/,"chuot scale >=0.8 qua to"],
      [/giayTQ\(330,700,300,330/,"giay vay 300x330 khong lo"],
      [/Math\.cos\(a\)\*238/,"quat mo ban kinh 238 qua to"],
      [/chumTQ\(330,800,2\.0/,"chum nuoc scale 2.0 qua to"],
    ]) if (pat.test(ma)) loi.push("trang-quynh.mjs "+msg+" (ti le dao cu)");
    // Bom 2027-01-02 19:47: nguoi dan giong rieng Mai Anh, cam trung
    // Bom Hai Dang; mieng chi nhan vat noi, nguoi dan khong ai nhap mieng.
    {
      const kb = readFileSync(join(GOC, "engine/kich-ban.mjs"), "utf8");
      const cb = readFileSync(join(GOC, "engine/chuan-bi.mjs"), "utf8");
      const pg = readFileSync(join(GOC, "web/src/page.html"), "utf8");
      if (!kb.includes('"nguoi dan": "Thiền Tâm Đức"')) loi.push("kich-ban.mjs nguoi dan phai mac dinh Thien Tam Duc tram am, cam Mai Anh phong su (Bom 21:43)");
      if (pg.includes("Người dẫn = Hải Đăng") || pg.includes('ten: "Người dẫn", giong: "Hải Đăng"'))
        loi.push("page.html nguoi dan trung giong Bom Hai Dang");
      if (!cb.includes('speaker: "Người dẫn"')) loi.push("chuan-bi.mjs thieu doan nguoi dan rieng");
      if (!/noiBom=nguoiDangNoi==="bom"/.test(ma)) loi.push("trang-quynh.mjs mieng phai theo nguoi dang noi that");
    }
    // Bom 21:24 tap28: cam phong cum cau 1.16, quan s0.84 chan dan;
    // bat stageCauTQ di lai + doi goc may, dan sua cau to ngang nguoi.
    if (/scale\(1\.16,1\.16\)/.test(ma)) loi.push("trang-quynh.mjs phong cum cau 1.16 lam Phu Ong to gan cau (Bom 21:24)");
    if (!/function stageCauTQ\(/.test(ma)) loi.push("trang-quynh.mjs thieu stageCauTQ di lai/doi goc may nhu Ong Tu");
    if (!/nhanVatTQ\(stg\.xPhu,stg\.yPhu,0\.64/.test(ma)) loi.push("trang-quynh.mjs Phu Ong canh cau phai s0.64 khong to gan cau");
    if (/danPhuTQ\(252,deckY_TQ\(252\),0\.50/.test(ma)) loi.push("trang-quynh.mjs dan sua cau s0.50 be ti");
    if (/else\s+huTienTQ\(/.test(ma))
      loi.push("trang-quynh.mjs có đạo cụ mặc định else huTienTQ — đạo cụ chỉ vẽ khi THẺ khớp nội dung tập");
    // Bom 21:45: dao cu theo tinh huong khong bo sot + SFX khop hanh dong.
    if (!/function tienXuRoiVaoTuiTQ\(/.test(ma)) loi.push("trang-quynh.mjs thieu tienXuRoiVaoTuiTQ xu roi vao tui khi thuong tien (Bom 21:45)");
    if (!/function laThuongTienTQ\(/.test(ma)) loi.push("trang-quynh.mjs thieu laThuongTienTQ nhan dien tinh huong thuong tien");
    {
      const cb = readFileSync(join(GOC, "engine/chuan-bi.mjs"), "utf8");
      if (!/TINH_HUONG_SFX/.test(cb) || !/"coin"/.test(cb))
        loi.push("chuan-bi.mjs thieu SFX tinh huong coin leng keng khop hanh dong (Bom 21:45)");
      const sa = readFileSync(join(GOC, "engine/core/audio/synth_audio.py"), "utf8");
      if (!/"coin", "coins", "tien_xu"/.test(sa))
        loi.push("synth_audio.py thieu SFX coin tien xu leng keng");
    }
  }
}

// Chuẩn hình Gemini tổng quát mọi video (Bom 2027-01-02 21:07).
{
  const p = join(GOC, "engine/chuan-hinh.mjs");
  if (!existsSync(p)) loi.push("thiếu engine/chuan-hinh.mjs chuẩn hình Gemini mọi video");
  else {
    const ma = readFileSync(p, "utf8");
    for (const [pat, msg] of [
      [/export function configHinh/, "configHinh theo khổ"],
      [/"9:16".*"16:9".*"1:1".*"4:5"/s, "đủ khổ 9:16/16:9/1:1/4:5"],
      [/export const LAYER/, "LAYER 100-900"],
      [/export const TYLE_DAO_CU/, "TYLE_DAO_CU theo người"],
      [/export function groundScale/, "groundScale"],
      [/export const depthSort/, "depthSort theo footY"],
      [/export function dedupeLabels/, "dedupeLabels 1 nhãn/đạo cụ"],
      [/export function fitTitle/, "fitTitle safe area"],
      [/export function validateScene/, "validateScene QC mức 1"],
      [/QC_3_MUC/, "QC 3 mức"],
    ]) if (!pat.test(ma)) loi.push("chuan-hinh.mjs thiếu " + msg);
  }
  if (qt && !JSON.stringify(qt).includes("chuan-hinh.mjs"))
    loi.push("quy-trinh chưa ghi chuẩn hình Gemini chuan-hinh.mjs");
}

const baoCao = {
  phienBanHeThong: qt?.phienBanHeThong || null,
  quyTrinhSha256: existsSync(join(GOC, "quy-trinh/quy-trinh.json")) ? sha256("quy-trinh/quy-trinh.json") : null,
  thuVienMuc: tv?.muc?.length ?? null,
  keHoachAi: kh?.ai?.length ?? null,
  canhBao, loi,
};

if (process.argv.includes("--live")) {
  const base = "https://autovideo.daithieugianamdinh.workers.dev";
  for (const [ten, duong] of [["quy-trinh", "/api/quy-trinh"], ["changelog", "/api/changelog"],
      ["thu-vien", "/api/thu-vien"], ["ke-hoach", "/api/ke-hoach"]]) {
    try {
      const r = await fetch(base + duong);
      if (!r.ok) { loi.push(`live ${ten}: HTTP ${r.status}`); continue; }
      const d = await r.json();
      if (ten === "quy-trinh" && d.phienBanHeThong !== qt?.phienBanHeThong)
        loi.push(`live quy-trinh phiên bản ${d.phienBanHeThong} lệch repo ${qt?.phienBanHeThong}`);
      if (ten === "thu-vien" && (d.muc || []).length !== (tv?.muc || []).length)
        loi.push(`live thu-vien ${(d.muc || []).length} mục lệch repo ${(tv?.muc || []).length}`);
    } catch (e) { loi.push(`live ${ten}: ${e.message}`); }
  }
  baoCao.loi = loi;
}
console.log(JSON.stringify(baoCao, null, 2));
if (loi.length) { console.error(`ĐỒNG BỘ TRƯỢT: ${loi.length} lỗi`); process.exit(1); }
console.log("ĐỒNG BỘ ĐẠT");
