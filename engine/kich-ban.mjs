// Đọc kịch bản chữ thành dữ liệu phim. Định dạng xem README mục "Định dạng kịch bản".
// Dùng chung cho máy dựng (Node). Trang web có bản kiểm tra nhẹ tương đương trong page.html.
// PHONG CÁCH nhận họ mẫu (PHONG_CACH) hoặc slug catalog đã có preset
// (engine/preset-phong-cach.mjs): khi đó data.phongCach = họ mẫu,
// data.preset = preset riêng, data.phongCachGoc = slug catalog.
import { timPreset } from "./preset-phong-cach.mjs";

export const PHONG_CACH = [
  "ban-do-vox", "chu-dong", "bieu-do", "nguoi-que",
  "dong-thoi-gian", "so-sanh", "cau-do", "hoa-don",
  "trich-dan", "lai-kep", "infographic", "bang-xep-hang",
  "dua-cot", "ap-phich-du-lieu", "boc-tach-chi-phi", "thu-cong-vs-ai",
  "banh-da-noi-dung", "duong-ong-tu-dong", "lop-cong-cu", "dam-may-vs-tai-may",
  "so-do-dam-may", "mo-phong-thuat-toan", "huong-dan-dong-lenh",
  "ruot-duoi-hai", "giai-dau-hai", "ho-so-loai", "ban-do-bao-ton",
  "tai-lieu-thien-nhien", "vlog-dia-diem", "lia-chi-tiet",
  "dang-cu-3d", "shader-nen", "cat-lop-ky-thuat", "nhan-vat-bong", "tranh-ve", "hinh-anh", "ong-tu", "lang-que", "trang-quynh",
];
export const HIEU_UNG = {
  "ban-do-vox": ["ve-duong-bien", "nhan", "to-vung", "lan-mau", "do-duong", "ket"],
  "chu-dong": ["dong-dau", "song-am", "the"],
  "bieu-do": ["cot-ngang", "nhan-manh"],
  "nguoi-que": ["dung", "di", "chi-tay", "noi", "nhay", "suy-nghi", "chao"],
  "dong-thoi-gian": ["mo-dau", "them-moc", "ket"],
  "so-sanh": ["chia-doi", "nhan-manh-trai", "nhan-manh-phai"],
  "cau-do": ["hoi", "dem-nguoc", "lo-dap-an"],
  "hoa-don": ["in-hoa-don", "tong-ket"],
  "trich-dan": ["to-sang", "tac-gia"],
  "lai-kep": ["duong-cong", "ket-qua"],
  "infographic": ["khoi", "so-lon"],
  "bang-xep-hang": ["xep-hang", "quan-quan"],
  "dua-cot": ["dua", "ket"],
  "ap-phich-du-lieu": ["so", "cot", "duong", "vong"],
  "boc-tach-chi-phi": ["tach", "doi-dau"],
  "thu-cong-vs-ai": ["chia-doi", "ket-luan"],
  "banh-da-noi-dung": ["toa", "ket-qua"],
  "duong-ong-tu-dong": ["chay", "dau-ra"],
  "lop-cong-cu": ["lop-1", "lop-2", "lop-3", "lop-4"],
  "dam-may-vs-tai-may": ["dua", "bang-so"],
  "so-do-dam-may": ["chay", "ket"],
  "mo-phong-thuat-toan": ["cot", "luoi"],
  "huong-dan-dong-lenh": ["go-lenh", "ket-qua"],
  "ruot-duoi-hai": ["bat-gap", "duoi", "leo-thang", "ket"],
  "giai-dau-hai": ["gioi-thieu", "tap-luyen", "dau", "thang"],
  "ho-so-loai": ["gioi-thieu", "dac-diem", "nguy-co", "hoi-phuc"],
  "ban-do-bao-ton": ["dia-diem", "suy-giam", "hoi-phuc", "keu-goi"],
  "tai-lieu-thien-nhien": ["mo-dau", "noi-song", "de-doa", "keu-goi"],
  "vlog-dia-diem": ["toan-canh", "chi-tiet", "ben-trong", "ket"],
  "lia-chi-tiet": ["lia-len", "can-canh", "tran", "ket-luan"],
  "dang-cu-3d": ["xoay", "can-canh", "cat-lop", "ket"],
  "shader-nen": ["mo-dau", "tien-gan", "chi-tiet", "ket"],
  "cat-lop-ky-thuat": ["tong-quan", "tach-lop", "dong-chay", "ket"],
  "nhan-vat-bong": ["mo-dau", "dien", "cao-trao", "ket"],
  "tranh-ve": ["mo-dau", "hanh-dong", "can-mat", "ket"],
  "ong-tu": ["vuon", "vuon-buoi", "macro-ong", "vuon-mua", "vuon-dem",
    "trong-nha", "san", "duong-lang", "so", "dien-thoai", "cho", "can",
    "mua", "nang", "zoom-la", "lich", "tien-cong", "sua-so", "hoi-mo"],
  "lang-que": ["vuon-chuoi", "vuon-nha", "cong-lang", "canh-dong", "ao-sen",
    "san-dinh", "ben-song", "trong-nha", "dem-trang", "long-dat",
    "san-chua", "bep-cui", "gian-muop", "di-bo"],
  "trang-quynh": ["san-dinh", "cong-duong", "chuong-ga", "ban-quan", "ky-giay",
    "trung", "can-voi", "kho-thoc", "dieu", "banh-troi", "mam-da", "sach-lua",
    "ngoc", "chot-goc-nhin", "san-phoi", "nha-dan", "lop-hoc", "san-truong",
    "bo-ao", "ruong-lua", "thu-phong", "bo-muong", "bai-co", "mai-dinh",
    "san-nha-dem", "cong-thanh", "dien", "xuong-ngoc", "phu-sang", "cho",
    "quan-nuoc", "bep-banh", "bo-song", "tre-tram-dot",
    "cau-hong", "ban-lenh-cau", "sua-cau", "cau-moi"],
  "hinh-anh": ["toan-canh", "so-lon", "the", "trich", "cot", "ket", "lang-kinh",
    "dien-anh", "ho-so", "ap-phich", "ban-do-that", "tranh", "chia-doi",
    "zoom-chi-tiet", "dong-thoi-gian", "cat-lop", "bieu-do-cot",
    "so-lon-do-hoa", "trich-do-hoa", "the-do-hoa", "muc-diem-do",
    "ho-so-nghien-cuu", "poster-lop-dat", "vi-mo", "dia-y-khoa",
    "vat-ly-giot", "dien-anh-toi", "doodle", "vu-tru-vector", "poster-du-lieu",
    "minh-hoa-day-khung", "nguyen-khung", "dien-anh-song"],
};

const boDau = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();

// Số kiểu Việt: 1.650 -> 1650 ; 12,5 -> 12.5 ; 1.650,5 -> 1650.5
export function docSo(s) {
  if (typeof s === "number") return s;
  let t = String(s).trim().replace(/\s/g, "");
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "").replace(",", ".");
  else t = t.replace(",", ".");
  const n = Number(t);
  return Number.isFinite(n) ? n : NaN;
}

// Giải một slug phong cách (họ mẫu hoặc slug catalog có preset).
// Trả { hoMau, preset, goc } hoặc null nếu chưa có mẫu.
export function giaiPhongCach(giaTri) {
  const pc = boDau(giaTri).replace(/\s+/g, "-");
  const preset = timPreset(pc);
  if (preset) return { hoMau: preset.hoMau, goc: pc, preset: {
    bangMau: preset.bangMau, chuyenDong: preset.chuyenDong,
    boCuc: preset.boCuc, tenPhongCach: preset.tenPhongCach, bienThe: preset.bienThe } };
  if (PHONG_CACH.includes(pc)) return { hoMau: pc, goc: pc, preset: null };
  return null;
}

// Cổng thời lượng Bờm Trạng Quỳnh (Bom phán 2027-01-02: tập 20-25 giây
// không đạt). Chuẩn mỗi tập 50-65 giây, 14-16 nhịp, 230-300 từ thoại thật;
// cổng từ chối dưới 200 từ hoặc dưới 45 giây dự kiến (dự kiến = từ/4,2 +
// số cảnh x 0,3). Chỉ áp khi phong cách cả phim là bom-trang-quynh/
// trang-quynh; đường goc/<slug> nguyên trạng và phong cách khác không bị
// ảnh hưởng. Trả chuỗi lỗi hoặc null. chuan-bi.mjs gọi lại sau khi ghi đè
// phong cách từ web để đường ghi đè cũng bị cổng chặn.
// Biển mặc định theo beat của tập 1-10 từng nằm cứng trong engine
// (the[0] || "..."), đã gỡ 2027.01.02-23. Giữ danh sách (bỏ dấu) để
// cổng dưới đây chặn sao chép các biển này sang tập không liên quan.
const BIEN_MAU_CU_TRANG_QUYNH = [
  "ga trong de trung", "quan ky roi nhe", "trung o dau ra",
  "can voi bang thuyen", "dau thoc thung roi", "trang nguyen tha dieu",
  "banh troi nuoc", "mam da ngon nhat doi", "sach khong cay duoc lua",
  "ngoc khong mai khong sang", "thoc phoi ma cu voi", "dem nay thoc di dau",
  "thay day ran dau", "ran dau di dau", "chieu bo ao sen",
  "mam lua that day", "sach day cay lua", "sach uot lua song",
  "dieu bay tren bai co", "dieu mac mai dinh", "dieu giay co chu",
  "ngoc vao cong thanh", "dien vang cot do", "mai ngoc cho sang",
  "phu quan giau that", "cho lang dong vui", "biet thi song",
  "banh troi thi no", "banh noi tren song", "khon la dam hoi lai",
  "thue trung", "khoi thue trung", "thi no nghe tin",
];

export function kiemCongTrangQuynh(data) {
  if (!data || data.dungGoc) return null;
  const slug = data.phongCachGoc || "";
  if (slug !== "bom-trang-quynh" && slug !== "trang-quynh" && data.phongCach !== "trang-quynh") return null;
  const soCanh = data.soCanhGoc ?? data.canh.length;
  // loiDan đã gồm thoại theo vai + LỜI DẪN, không gồm CHỮ/HÌNH/THẺ/header.
  const soTu = data.canh.reduce(
    (tong, c) => tong + (c.loiDan || "").split(/\s+/).filter(Boolean).length, 0);
  const duKienGiay = soTu / 4.2 + soCanh * 0.3;
  // Cổng biển nền đúng tập (Bom 2027-01-02 17:27, tập 21 Mua mặt trăng
  // hiện biển "GÀ TRỐNG ĐẺ TRỨNG?"): nguyên nhân gốc là engine từng có
  // biển mặc định theo beat của tập 1-10 (the[0] || "GÀ TRỐNG..."), mà
  // kịch bản tập 11-30 không ghi THẺ nên mọi cảnh công đường/bàn quan
  // đều rơi vào biển tập 1. Engine đã bỏ biển mặc định (2027.01.02-23);
  // cổng này chặn tái diễn ở đầu vào: mỗi cảnh Trạng Quỳnh bắt buộc có
  // THẺ biển riêng của tập, và THẺ phải khớp từ khóa với tên tập/cảnh
  // (chặn sao chép THẺ mẫu tập khác). Thiếu/lệch là không dựng.
  const dung = new Set(["va", "la", "cua", "cho", "trong", "mot", "nhung",
    "khi", "voi", "khong", "duoc", "nay", "do", "sao", "vi", "the", "nao",
    "ai", "gi", "bom", "quynh", "quan", "phu", "ong", "tap"]);
  const tuKhoa = (x) => new Set(boDau(x || "").split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3 && !dung.has(w)));
  // Bỏ cụm series khỏi tên tập trước khi lấy từ khóa: "Trạng" bỏ dấu
  // thành "trang" trùng "trăng", giữ nguyên thì THẺ nào có TRẠNG cũng
  // khớp oan, mà lọc "trang" thì THẺ đúng tập trăng lại trượt oan.
  const tenTap = String(data.ten || "")
    .replace(/bờm\s+trạng\s+quỳnh\s+tập\s*\d+\s*:?/i, " ");
  const tuTap = tuKhoa([tenTap, data.poster?.tieuDe, data.poster?.dongPhu]
    .filter(Boolean).join(" "));
  const loiThe = [];
  data.canh.forEach((c, i) => {
    const the = (c.the || []).map((s) => String(s).trim()).filter(Boolean);
    if (!the.length) {
      loiThe.push(`Cảnh ${i + 1} thiếu THẺ biển nền của tập này`);
      return;
    }
    // Khớp với toàn tập (tên/poster/mọi cảnh), không chỉ cảnh chứa THẺ:
    // biển chốt ý như "CẤM MẶT TRỜI MỌC" hợp lệ dù cảnh đó không nhắc
    // lại nguyên văn, miễn chủ đề có thật trong tập. Biển sao chép tập
    // khác (GÀ TRỐNG ở tập mặt trăng) không khớp từ nào của cả tập.
    const tuCanh = tuKhoa(data.canh.map((x) => [x.chu, x.loiDan,
      ...(x.thoai || []).map((t) => t.loi || t)].filter(Boolean).join(" "))
      .join(" "));
    for (const t of the) {
      // Chỉ chặn đúng lớp lỗi đã xảy ra: biển mặc định/mẫu của tập 1-10
      // bị sao chép sang tập khác. Biển chốt ý viết mới (vd "CẤM MẶT
      // TRỜI MỌC" ở tập gà gáy) không bắt buộc trùng từ khóa nguyên văn.
      const chuan = boDau(t).replace(/[^a-z0-9]+/g, " ").trim();
      const laBienMauCu = BIEN_MAU_CU_TRANG_QUYNH.some((b) =>
        chuan === b || chuan.startsWith(b + " ") || chuan.endsWith(" " + b));
      // "trang" (Trạng/trăng trùng bỏ dấu) không tính là từ khớp.
      const tuThe = [...tuKhoa(t)].filter((w) => w !== "trang");
      if (laBienMauCu && tuThe.length &&
          !tuThe.some((w) => tuTap.has(w) || tuCanh.has(w)))
        loiThe.push(`Cảnh ${i + 1} THẺ "${t}" là biển mặc định/mẫu của tập khác, không khớp tên tập/nội dung tập này`);
    }
  });

  const loi = [];
  // Cong dao cu chinh khop thoai (Bom 2027-01-02 18:41): dao cu chi nhac
  // trong loi/bien chu la khong dat. Ten tap phai co dao cu trong thu vien
  // engine (propChinhTQ/treTramDotTQ/propTapTQ) va >=60% canh THẺ phai
  // goi dung dao cu do de engine ve lon giua khung. Chu de moi chua co
  // dao cu -> chan dung, phai bo sung thu vien truoc.
  const DAO_CU_TRANG_QUYNH = [
    ["tre tram dot", ["tre", "khac nhap", "khac xuat"]],
    ["vay chu ky", ["chu ky"]], ["bong cay da", ["cay da", "bong"]],
    ["cam cuoi", ["cuoi"]], ["ga mai gay", ["ga mai", "gay"]],
    ["mua gio", ["gio"]], ["can chu", ["can chu", "chu nang"]],
    ["tieng trong", ["trong", "tieng"]], ["phat mua", ["mua"]],
    ["cay nguoc", ["cay nguoc", "cay xuoi"]],
    ["mat trang", ["trang"]], ["quat mo", ["quat"]],
    ["cam bong", ["bong"]], ["tieng rao", ["rao"]],
    ["khoi bep", ["khoi"]], ["ca leo cay", ["ca", "chim"]],
    ["duong lang", ["duong"]], ["loi hua", ["hua", "doi vai", "cau"]],
    ["chum nuoc", ["chum", "gao"]], ["meo bat chuot", ["meo"]],
    ["ga trong", ["ga", "trung"]], ["mam da", ["mam da", "da"]],
    ["can voi", ["voi"]], ["kho thoc", ["thoc"]],
    ["ran dau", ["ran"]], ["sach", ["sach", "lua"]],
    ["tha dieu", ["dieu"]], ["ngoc", ["ngoc"]],
    ["banh troi", ["banh"]],
  ];
  const tenChuan = boDau(tenTap);
  const daoCu = DAO_CU_TRANG_QUYNH.find(([k]) => tenChuan.includes(k));
  if (!daoCu) {
    loi.push(`Thiếu đạo cụ chính: tập "${data.ten || ""}" chưa có đạo cụ trong thư viện engine Trạng Quỳnh. Bổ sung đạo cụ/bối cảnh chi tiết vẽ lớn giữa khung, đổi trạng thái khớp thoại, rồi mới dựng — không dựng cảnh chỉ có người nói và biển chữ.`);
  } else {
    const coDaoCu = data.canh.filter((c) => {
      const theChuan = boDau((c.the || []).join(" "));
      return daoCu[1].some((k) => theChuan.includes(k));
    }).length;
    if (coDaoCu < Math.ceil(data.canh.length * 0.6))
      loi.push(`Đạo cụ chính chưa khớp thoại: chỉ ${coDaoCu}/${data.canh.length} cảnh THẺ gọi đạo cụ "${daoCu[0]}". Ít nhất 60% cảnh phải ghi THẺ chứa đạo cụ chính của tập để engine vẽ đạo cụ lớn giữa khung đúng cảnh thoại nhắc tới.`);
  }
  // Cong boi canh (Bom 2027-01-02 18:46 tap 28 cau + 18:52): chi giu
  // 2-3 boi canh co dinh (cong duong / ban quan / nha quan phu-sang),
  // con lai phai tao boi canh moi thuc te theo kich ban tung tap.
  // Boi canh chung dung noi (san dinh/nha dan/ky giay/chot/thieu HINH)
  // tinh vao han muc co dinh. Han muc: tong loai co dinh+chung <=3,
  // canh co dinh+chung <=30%, it nhat 5 boi canh rieng theo kich ban
  // chiem >=70% canh, khong boi canh nao chiem >40% canh.
  const beatCanh = data.canh.map((c) => boDau(c.hinh || "").replace(/\s+/g, "-"));
  const beatCoDinh = new Set(["cong-duong", "ban-quan", "phu-sang"]);
  const beatChung = new Set(["san-dinh", "nha-dan", "ky-giay", "chot-goc-nhin", ""]);
  const laCoDinhChung = (b) => beatCoDinh.has(b) || beatChung.has(b);
  const soCanhCoDinh = beatCanh.filter(laCoDinhChung).length;
  const loaiCoDinh = new Set(beatCanh.filter((b) => b && laCoDinhChung(b)));
  const beatRieng = beatCanh.filter((b) => b && !laCoDinhChung(b));
  const loaiRieng = new Set(beatRieng);
  const demBeat = {};
  for (const b of beatCanh) if (b) demBeat[b] = (demBeat[b] || 0) + 1;
  const beatLapNhat = Object.entries(demBeat).sort((a, b) => b[1] - a[1])[0];
  if (loaiCoDinh.size > 3)
    loi.push(`Bối cảnh cố định quá nhiều loại: đang dùng ${loaiCoDinh.size} loại (${[...loaiCoDinh].join(", ")}). Chỉ giữ 2–3 bối cảnh cố định công đường/bàn quan/nhà quan; sân đình/nhà dân/ký giấy/chốt cũng tính vào hạn mức này. Các cảnh còn lại tạo bối cảnh mới thực tế theo kịch bản tập này.`);
  if (soCanhCoDinh > Math.floor(data.canh.length * 0.3))
    loi.push(`Bối cảnh cố định/chung chiếm ${soCanhCoDinh}/${data.canh.length} cảnh, vượt tối đa 30%. Ít nhất 70% cảnh phải ở bối cảnh riêng thực tế theo kịch bản (nơi xảy ra hành động, đạo cụ chính, dân chúng, trạng thái đổi khớp thoại), không chỉ Bờm và quan đứng nói ở công đường/nhà quan.`);
  if (loaiRieng.size < 5)
    loi.push(`Bối cảnh riêng theo kịch bản quá ít: chỉ ${loaiRieng.size} loại (${[...loaiRieng].join(", ") || "chưa có"}). Mỗi tập ít nhất 5 bối cảnh mới thực tế đúng nơi chốn/diễn biến của tập (vd cầu hỏng -> bờ sông ban lệnh -> dân sửa cầu -> cầu mới -> chợ/đường làng), chưa có trong engine thì bổ sung thư viện bối cảnh trước khi dựng, không quay lại sân đình/công đường cho đủ số.`);
  if (beatLapNhat && beatLapNhat[1] > Math.ceil(data.canh.length * 0.4))
    loi.push(`Một bối cảnh lặp quá nhiều: "${beatLapNhat[0]}" chiếm ${beatLapNhat[1]}/${data.canh.length} cảnh (>40%). Chia diễn biến sang bối cảnh/trạng thái mới theo kịch bản để tránh nhàm và trùng lặp nội dung.`);
  if (soTu < 200 || duKienGiay < 45)
    loi.push(`Kịch bản Bờm Trạng Quỳnh quá ngắn: ${soTu} từ thoại, ${soCanh} cảnh, dự kiến ${duKienGiay.toFixed(1)} giây. Chuẩn mỗi tập 50-65 giây, 14-16 nhịp, 230-300 từ thoại thật; cổng từ chối dưới 200 từ hoặc dưới 45 giây dự kiến. Hãy viết dài thêm theo cấu trúc móc - dựng cảnh - leo thang 3 nấc - phản ứng - bước ngoặt - chốt rồi dựng lại.`);
  if (loiThe.length)
    loi.push(`Biển nền Trạng Quỳnh chưa đúng tập: ${loiThe.slice(0, 6).join("; ")}${loiThe.length > 6 ? `; và ${loiThe.length - 6} cảnh nữa` : ""}. Mỗi cảnh ghi THẺ: <biển ngắn đúng nội dung tập này> (vd tập Mua mặt trăng ghi THẺ: MUA MẶT TRĂNG), không để trống, không sao chép THẺ mẫu tập khác — engine không còn biển mặc định thay thế.`);
  return loi.length ? loi.join(" ") : null;
}

// Bối cảnh Bờm Trạng Quỳnh (panel web chọn từng cảnh) -> beat HÌNH của họ
// cảnh trang-quynh. Ghi BỐI CẢNH: chợ trong cảnh thì engine vẽ beat cho;
// BỐI CẢNH thắng HÌNH cũ của cảnh đó (lựa chọn mới nhất của người dùng).
export const BOI_CANH_TRANG_QUYNH = {
  "san dinh": "san-dinh", "cong duong": "cong-duong", "ban quan": "ban-quan",
  "ky giay": "ky-giay", "chuong ga": "chuong-ga", "trung": "trung",
  "bep": "mam-da", "nha bep": "mam-da", "mam da": "mam-da",
  "bep banh": "bep-banh", "banh troi": "bep-banh",
  "cho": "cho", "cho lang": "cho", "quan nuoc": "quan-nuoc",
  "ben song": "bo-song", "bo song": "bo-song", "song": "can-voi",
  "can voi": "can-voi", "kho thoc": "kho-thoc", "san phoi": "san-phoi",
  "nha dan": "nha-dan", "lop hoc": "lop-hoc", "san truong": "san-truong",
  "bo ao": "bo-ao", "ruong lua": "ruong-lua", "thu phong": "thu-phong",
  "bo muong": "bo-muong", "bai co": "bai-co", "mai dinh": "mai-dinh",
  "san nha dem": "san-nha-dem", "cong thanh": "cong-thanh", "dien": "dien",
  "xuong ngoc": "xuong-ngoc", "ngoc": "xuong-ngoc", "phu sang": "phu-sang",
  "nha quan": "phu-sang", "phu quan": "phu-sang", "tre tram dot": "tre-tram-dot",
  "rung tre": "tre-tram-dot",
  "dieu": "dieu", "sach lua": "thu-phong", "chot goc nhin": "chot-goc-nhin",
  "cau hong": "cau-hong", "ban lenh cau": "ban-lenh-cau",
  "sua cau": "sua-cau", "cau moi": "cau-moi", "cau lang": "cau-moi",
};

// ===== Điện ảnh sống (cinematic real-motion, 2027-01-02) =====
// HÌNH: dien-anh-song = ảnh cảnh vẽ 3 lớp parallax thật (nền mờ tối trôi
// chậm / lớp giữa sắc nét thở-đung đưa bằng dải ngang cắt lát chỉ vùng
// dưới-nhân vật / tiền cảnh che mờ trôi ngược + hiệu ứng theo nội dung).
// ĐỘNG nhận thêm các loại điện ảnh dưới đây; khai một trong số chúng trên
// cảnh có ẢNH cũng tự nâng cảnh lên dien-anh-song khi vẽ.
export const DONG_DIEN_ANH_SONG = [
  "parallax-song", "tho-nhan-vat", "tien-canh-che", "canh-hoa",
  "quet-sang", "thanh-sang-thang-may", "nhap-nhay-den", "bui-sang",
  "cua-mo", "cua-dong", "den-bat", "den-tat",
  "bong-bong-suy-nghi", "anime-sach",
];
// Thể loại truyện/kịch tính: cấm chỉ zoom/pan ảnh tĩnh (Ken Burns suông).
export function laTheLoaiTruyen(data) {
  if (!data) return false;
  const chuoi = boDau([data.dinhDang, data.kieu, data.phongCachGoc,
    data.phongCach].filter(Boolean).join(" ")).replace(/\s+/g, "-");
  if (/truyen|kich-tinh|ke-chuyen|co-tich|tieu-thuyet|drama|story|ngoai-luong|nguoi-que|nhan-vat-bong|tranh-ve|lang-que|trang-quynh|ong-tu/.test(chuoi))
    return true;
  return (data.canh || []).some((c) => c.hinh === "dien-anh-song" ||
    /truyen|kich-tinh|ke-chuyen|co-tich|anime/.test(boDau(c.phongCachGoc || c.phongCachMau || "")));
}
// Suy hiệu ứng điện ảnh từ lời dẫn/chữ/mô tả ảnh: mưa nhắc tới thì mưa rơi,
// thang máy thì thanh sáng tầng chạy, cửa thì cửa mở, hoa thì cánh hoa...
export function suyDongDienAnh(canh) {
  const s = boDau([canh.loiDan, canh.chu, canh.anhMoTa].filter(Boolean).join(" "));
  const ra = [];
  if (/\bmua\b|mua roi|mua nang|con mua|troi mua|uoc mua/.test(s)) ra.push("mua-roi");
  if (/thang may/.test(s)) ra.push("thanh-sang-thang-may");
  if (/\bcua\b.*\b(mo|khep|dong|bat)\b|\bmo cua\b|\bcua thang\b/.test(s)) ra.push("cua-mo");
  if (/canh hoa|hoa roi|hoa nhai|hoa phuong|hoa dao/.test(s)) ra.push("canh-hoa");
  if (/nhap nhay|chop tat|den chop|anh den.*(tat|chop)|mat dien/.test(s)) ra.push("nhap-nhay-den");
  if (/\bbui\b|bui sang|hat bui/.test(s)) ra.push("bui-sang");
  if (/anh sang|vet sang|nang xien|tia nang|hoang hon|binh minh/.test(s)) ra.push("quet-sang");
  // Bong bóng suy nghĩ nảy khi cảnh có câu hỏi/nghĩ thầm (anime biểu cảm).
  const goc = [canh.loiDan, canh.chu].filter(Boolean).join(" ");
  if (goc.includes("?") || /suy nghi|nghi tham|tu hoi|trong dau|phan van|lo lang/.test(s))
    ra.push("bong-bong-suy-nghi");
  if (/anime/.test(s)) ra.push("anime-sach");
  return ra;
}
const coDongThat = (c) => c.hinh === "dien-anh-song" ||
  (c.dong || []).some((d) => DONG_DIEN_ANH_SONG.includes(d) ||
    ["mua-roi", "mua-nang", "mua-lat-phat", "tien-canh", "la-bay", "tia-nang", "hat-sang"].includes(d));
// Cổng điện ảnh sống: thể loại truyện, cảnh có ẢNH mà chỉ zoom/pan (hoặc
// tĩnh, hoặc dien-anh/minh-hoa-day-khung Ken Burns suông) và không có lớp
// động thật thì TRƯỢT. Parser tự nâng cảnh zoom/pan thường lên
// dien-anh-song (xem docKichBan) nên cổng này chặn ca khai cứng tĩnh/
// dien-anh suông và đường ghi đè phong cách từ web (chuan-bi.mjs gọi lại).
export function kiemCongDienAnhSong(data) {
  if (!data || data.dungGoc || !laTheLoaiTruyen(data)) return null;
  const xau = [];
  (data.canh || []).forEach((c, i) => {
    if (!c.anh || c.dungGocCanh || coDongThat(c)) return;
    if (c.hinh === "ban-do-that" || c.hinh === "nguyen-khung") return;
    xau.push(i + 1);
  });
  if (!xau.length) return null;
  return `Thể loại truyện/kịch tính cấm chỉ zoom/pan ảnh tĩnh: cảnh ${xau.join(", ")} có ẢNH nhưng không có chuyển động thật. Ghi HÌNH: dien-anh-song (parallax 3 lớp + thở nhân vật + tiền cảnh che + hiệu ứng theo lời dẫn) hoặc ĐỘNG: parallax-song, tho-nhan-vat, tien-canh-che, canh-hoa, quet-sang, thanh-sang-thang-may, nhap-nhay-den, bui-sang, cua-mo, mua-roi.`;
}

function canhMoi() {
  return {
    loiDan: "", chu: "", hinh: "", nhan: [], vung: null, nguoiNoi: "", thoai: [],
    boiCanh: "", nhanVatCanh: [], trangPhucCanh: {},
    phongCachMau: "", preset: null, phongCachGoc: "",
    anh: "", anhMoTa: "", chuyenDongAnh: "", chuyenCanh: "", dong: [],
    so: null, the: [], cot: [], donVi: "", nguon: "", batDau: 0, thoiLuong: 0,
  };
}

// Trả về { data, loi: [chuỗi lỗi] }. data vẫn có thể dùng khi loi rỗng.
export function docKichBan(text) {
  const loi = [];
  const data = {
    ten: "", phongCach: "chu-dong", kho: "9:16", giong: "nam",
    nhac: "editorial_pulse", nguon: "", canh: [], tongThoiLuong: 0,
    // Giọng theo vai (2027-01-01): VAI: Bờm = Hải Đăng; Phú Ông = Thiện Minh
    giongVai: { "bom": "Hải Đăng", "phu ong": "Thiện Minh", "ke": "Thiền Tâm Đức",
      "nguoi dan": "Thiền Tâm Đức", "loi dan": "Thiền Tâm Đức" }, // Người dẫn Thiền Tâm Đức trầm ấm truyền cảm, cấm Mai Anh phóng sự/trùng Bờm (Bom 2027-01-02 21:43)
    // Panel Bờm Trạng Quỳnh (2027-01-02): NHÂN VẬT: Bờm, Phú Ông, Thị Nở
    // (thêm/bớt người xuất hiện) và TRANG PHỤC: Bờm = bà ba nâu vá; ...
    // Hai dòng đi vào dữ liệu phim + mã tạo; họ cảnh trang-quynh hiện vẽ
    // cứng Bờm/Phú Ông mọi beat và Thị Nở ở beat cho/bep-banh/bo-song,
    // trang phục chưa đổi màu áo thật (ghi rõ ở báo cáo, không giả vờ).
    nhanVat: [], trangPhuc: {},
    // Poster bìa RIÊNG kèm clip (Bom 2027-01-02 10:59, đính chính 11:00):
    // không chèn vào video, không thêm cảnh/thời lượng. Chỉ là thumbnail
    // hiển thị danh sách/web/metadata, QC riêng.
    poster: { anh: "", tieuDe: "", dongPhu: "" },
    // Bộ thẻ đăng 3 nền tảng (Bom 2027-01-02 11:06): mỗi video có
    // tiêu đề/mô tả/tag riêng FB, YouTube, TikTok để web hiện menu ẩn,
    // bấm từng mục là copy. Khai ở đầu mã lệnh, engine sinh metadata.json.
    metadata: { facebook:{tieuDe:"",moTa:"",tag:""}, youtube:{tieuDe:"",moTa:"",tag:""}, tiktok:{tieuDe:"",moTa:"",tag:""} },
  };
  let canh = null;
  const lines = String(text || "").split(/\r?\n/);

  lines.forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith("#")) return;
    const soDong = i + 1;

    if (/^canh\s*\d*\s*:?$/i.test(boDau(line))) {
      canh = canhMoi();
      data.canh.push(canh);
      return;
    }
    const m = line.match(/^([^:]{1,30}):\s*(.*)$/);
    if (!m) {
      // Dòng không có khóa: nối vào lời dẫn của cảnh hiện tại.
      if (canh) canh.loiDan = (canh.loiDan + " " + line).trim();
      else loi.push(`Dòng ${soDong}: chưa rõ thuộc mục nào: "${line}"`);
      return;
    }
    const khoa = boDau(m[1]);
    const giaTri = m[2].trim();

    if (!canh) {
      if (khoa === "ten") data.ten = giaTri;
      else if (khoa === "phong cach" && /^goc\//i.test(giaTri.trim())) {
        // Đường gốc nguyên trạng: PHONG CÁCH: goc/<slug thư viện explainer-video>.
        // Không preset, không họ mẫu tự chế; chuan-bi.mjs lấy demo gốc không sửa.
        const slug = boDau(giaTri.trim().slice(4)).replace(/\s+/g, "-");
        if (/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
          data.dungGoc = slug;
          data.phongCachGoc = slug;
          delete data.preset;
        } else loi.push(`Dòng ${soDong}: slug gốc "${giaTri}" không hợp lệ, dạng đúng: PHONG CÁCH: goc/<slug>`);
      }
      else if (khoa === "phong cach" || khoa === "phong cach canh") {
        const g = giaiPhongCach(giaTri);
        if (g) { data.phongCach = g.hoMau; if (g.preset) data.preset = g.preset; data.phongCachGoc = g.goc; }
        else loi.push(`Dòng ${soDong}: phong cách "${giaTri}" chưa có mẫu. Dùng họ mẫu (${PHONG_CACH.join(", ")}) hoặc slug phong cách đã có mẫu trong thư viện.`);
      } else if (khoa === "kho") {
        const k = giaTri.replace(/\s/g, "").replace("x", ":");
        if (k === "9:16" || k === "16:9") data.kho = k;
        else loi.push(`Dòng ${soDong}: khổ "${giaTri}" không hợp lệ, dùng 9:16 hoặc 16:9`);
      } else if (khoa === "giong") {
        const g = boDau(giaTri);
        if (g === "nam" || g === "nu") data.giong = g;
        else loi.push(`Dòng ${soDong}: giọng "${giaTri}" không hợp lệ, dùng nam hoặc nu`);
      } else if (khoa === "nhac") data.nhac = giaTri || "none";
      else if (khoa === "nguon") data.nguon = giaTri;
      else if (khoa === "poster" || khoa === "anh poster") data.poster.anh = giaTri;
      else if (khoa === "tieu de poster") data.poster.tieuDe = giaTri;
      else if (khoa === "dong phu poster" || khoa === "dong phu") data.poster.dongPhu = giaTri;
      else if (/^(fb|facebook|yt|youtube|tiktok) (tieu de|mo ta|tag)$/.test(khoa)) {
        const [nen, truong] = [khoa.split(" ")[0], khoa.split(" ").slice(1).join(" ")];
        const ma = nen === "fb" ? "facebook" : nen === "yt" ? "youtube" : nen;
        const tenTruong = truong === "tieu de" ? "tieuDe" : truong === "mo ta" ? "moTa" : "tag";
        data.metadata[ma][tenTruong] = giaTri.replace(/\\n/g, "\n");
      }
      // Cấu trúc định dạng kiểu studiovideo (repo gaconclub/video):
      // ĐỊNH DẠNG: <loại phim>, KIỂU: <kiểu kể>, VAI: Tên = mô tả; Tên khác = mô tả.
      else if (khoa === "dinh dang") data.dinhDang = giaTri;
      else if (khoa === "kieu") data.kieu = giaTri;
      else if (khoa === "nhan vat") {
        data.nhanVat = giaTri.split(/[,;]/).map((x) => x.trim()).filter(Boolean);
      }
      else if (khoa === "trang phuc") {
        for (const phan of giaTri.split(";")) {
          const [ten, tp] = phan.split("=").map((x) => (x || "").trim());
          if (ten && tp) data.trangPhuc[boDau(ten)] = tp;
        }
      }
      else if (khoa === "vai") {
        data.vai = giaTri;
        data.tenVai = giaTri.split(";").map((x) => x.split("=")[0].trim()).filter(Boolean);
        for (const phan of giaTri.split(";")) {
          const [ten, giong] = phan.split("=").map((x) => (x || "").trim());
          if (!ten || !giong) continue;
          const khoaVai = boDau(ten);
          if (["nguoi dan", "loi dan", "ke"].includes(khoaVai)) {
            // Người dẫn giọng riêng Mai Anh; kịch bản cũ ghi Hải Đăng
            // (trùng Bờm) bị ép về Mai Anh, không nhân vật nào đọc lời dẫn.
            const giongDan = ["Hải Đăng", "Thiện Minh", "Mai Anh"].includes(giong) ? "Thiền Tâm Đức" : giong;
            data.giongVai["nguoi dan"] = giongDan;
            data.giongVai["loi dan"] = giongDan;
            data.giongVai["ke"] = giongDan;
          } else data.giongVai[khoaVai] = giong;
        }
      }
      else loi.push(`Dòng ${soDong}: mục "${m[1]}" không nằm trong phần đầu kịch bản`);
      return;
    }

    // Thoại kiểu studiovideo: "Tên (biểu cảm): lời nói" hoặc "Tên: lời nói"
    // khi Tên nằm trong dòng VAI ở đầu kịch bản. Lời thoại nhập vào lời dẫn
    // để giọng đọc; tên vai + biểu cảm giữ ở canh.thoai cho lớp phụ đề.
    const thoai = line.match(/^([^:(]{1,30})(?:\(([^)]*)\))?\s*:\s*(.+)$/);
    const laTrangQuynh = data.phongCach === "trang-quynh" || data.phongCachGoc === "bom-trang-quynh";
    const laNguoiDan = thoai && ["nguoi dan", "loi dan", "ke"].includes(boDau(thoai[1]));
    if (thoai && giaTri && (thoai[2] !== undefined || laNguoiDan ||
        (data.tenVai || []).some((t) => boDau(t) === boDau(thoai[1])))) {
      // LỜI DẪN:/Người dẫn:/Kể: trong Trạng Quỳnh là đoạn người dẫn riêng
      // (giọng Mai Anh, không miệng nhân vật), không rơi vào LỜI DẪN thuần
      // rồi đọc bằng giọng mặc định Hải Đăng của Bờm.
      if (laNguoiDan && !laTrangQuynh) {
        canh.loiDan = (canh.loiDan + " " + giaTri).trim();
        return;
      }
      canh.loiDan = (canh.loiDan + " " + giaTri).trim();
      canh.thoai.push(laNguoiDan
        ? { ten: "Người dẫn", bieuCam: "", loi: giaTri, giong: data.giongVai["nguoi dan"] || "Thiền Tâm Đức" }
        : { ten: thoai[1].trim(), bieuCam: (thoai[2] || "").trim(),
            loi: giaTri, giong: data.giongVai[boDau(thoai[1])] || "" });
      return;
    }
    switch (khoa) {
      case "loi dan":
        canh.loiDan = (canh.loiDan + " " + giaTri).trim();
        break;
      case "nguoi noi":
      case "vai noi":
        // NGƯỜI NÓI: Bờm | Phú Ông — giọng cảnh theo bảng VAI ở đầu.
        canh.nguoiNoi = giaTri;
        if (!(data.tenVai || []).some((t) => boDau(t) === boDau(giaTri)))
          (data.tenVai = data.tenVai || []).push(giaTri);
        break;
      case "boi canh": {
        // BỐI CẢNH: chợ / sân đình / bếp... -> beat HÌNH tương ứng.
        canh.boiCanh = giaTri;
        const beat = BOI_CANH_TRANG_QUYNH[boDau(giaTri)] ||
          (HIEU_UNG["trang-quynh"].includes(boDau(giaTri).replace(/\s+/g, "-"))
            ? boDau(giaTri).replace(/\s+/g, "-") : "");
        if (beat) { canh.hinh = beat; canh._dongHinh = soDong; }
        else loi.push(`Dòng ${soDong}: BỐI CẢNH "${giaTri}" chưa có trong họ cảnh Trạng Quỳnh (${Object.keys(BOI_CANH_TRANG_QUYNH).join(", ")})`);
        break;
      }
      case "nhan vat":
        canh.nhanVatCanh = giaTri.split(/[,;]/).map((x) => x.trim()).filter(Boolean);
        break;
      case "trang phuc":
        for (const phan of giaTri.split(";")) {
          const [ten, tp] = phan.split("=").map((x) => (x || "").trim());
          if (ten && tp) canh.trangPhucCanh[boDau(ten)] = tp;
        }
        break;
      case "chu":
        canh.chu = giaTri;
        break;
      case "thoi luong": {
        // THỜI LƯỢNG: 35 = giây tối thiểu của cảnh (video dài trên 10 phút).
        const giay = docSo(giaTri);
        if (Number.isFinite(giay) && giay > 0) canh.thoiLuongGhi = giay;
        else loi.push(`Dòng ${soDong}: THỜI LƯỢNG cần số giây, ví dụ: THỜI LƯỢNG: 35`);
        break;
      }
      case "hinh":
        // Kiểm tra sau khi đọc hết cảnh (PHONG CÁCH CẢNH có thể nằm dưới HÌNH).
        canh.hinh = boDau(giaTri).replace(/\s+/g, "-");
        canh._dongHinh = soDong;
        break;
      case "phong cach":
      case "phong cach canh": {
        if (/^goc\//i.test(giaTri.trim())) {
          // Trộn gốc theo cảnh: PHONG CÁCH CẢNH: goc/<slug> dùng demo gốc
          // nguyên trạng cho riêng cảnh này, trộn với cảnh họ mẫu/ảnh khác
          // trong cùng video (sinh-canh.mjs ghép trang điều phối iframe).
          const slug = boDau(giaTri.trim().slice(4)).replace(/\s+/g, "-");
          if (/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
            canh.dungGocCanh = slug;
            canh.phongCachMau = ""; canh.preset = null; canh.phongCachGoc = slug;
          } else loi.push(`Dòng ${soDong}: slug gốc cảnh "${giaTri}" không hợp lệ, dạng đúng: PHONG CÁCH CẢNH: goc/<slug>`);
          break;
        }
        const g = giaiPhongCach(giaTri);
        if (g) { canh.phongCachMau = g.hoMau; canh.preset = g.preset; canh.phongCachGoc = g.goc; delete canh.dungGocCanh; }
        else loi.push(`Dòng ${soDong}: phong cách cảnh "${giaTri}" chưa có mẫu. Dùng họ mẫu (${PHONG_CACH.join(", ")}), slug phong cách đã có mẫu, hoặc PHONG CÁCH CẢNH: goc/<slug> cho demo gốc nguyên trạng.`);
        break;
      }
      case "anh": {
        // ẢNH: <https://... | duong/dan/anh.jpg> = ảnh đã tạo;
        // ẢNH: <mô tả dài có khoảng trắng> = mô tả để AI sinh ảnh (lưu anhMoTa).
        const v = giaTri.trim();
        const laTep = /^https?:\/\/\S+$/i.test(v) ||
          (!/\s/.test(v) && /\.(jpe?g|png|webp|gif|avif)(\?.*)?$/i.test(v));
        if (laTep) canh.anh = v; else canh.anhMoTa = v;
        break;
      }
      case "anh-mo-ta":
      case "anh mo ta":
        canh.anhMoTa = giaTri;
        break;
      case "chuyen dong": {
        // Nhận cả khai gộp "anime-sach, dien-anh-song": anime-sach là
        // phong cách, chuyển động thật là giá trị máy quay còn lại.
        const cacCd = giaTri.split(",").map((p) => boDau(p).replace(/[\s_]+/g, "-")).filter(Boolean);
        const cd = cacCd.find((p) => p !== "anime-sach") || cacCd[0] || "";
        const hopLe = ["zoom", "zoom-in", "phong-to", "zoom-out", "thu-nho",
          "pan", "pan-trai", "pan-phai", "pan-len", "pan-xuong", "lia-trai", "lia-phai", "tinh",
          "dien-anh-song", "parallax-song", "tracking", "tracking-nguoc",
          "dolly-in", "dolly-out", "parallax", "arc"];
        if (["dien-anh-song", "parallax-song", "tracking", "tracking-nguoc",
             "dolly-in", "dolly-out", "parallax", "arc"].includes(cd)) {
          // Ngôn ngữ máy quay điện ảnh: đều là dien-anh-song, giữ tên để
          // renderer chọn hướng/tốc độ parallax (không pan/zoom suông).
          canh.hinh = "dien-anh-song"; canh._dongHinh = soDong;
          canh.chuyenDongAnh = cd;
        } else if (hopLe.includes(cd)) canh.chuyenDongAnh = cd;
        else loi.push(`Dòng ${soDong}: CHUYỂN ĐỘNG "${giaTri}" chưa hỗ trợ (${hopLe.join(", ")})`);
        break;
      }
      case "dong": {
        // ĐỘNG: mưa rơi, vệt mùi... lớp chuyển động thật trong cảnh
        // (cổng chuyển động 2026-12-30), nhiều loại cách nhau dấu phẩy.
        const hopLeDong = ["mua-roi", "mua-nang", "mua-lat-phat", "vet-mui",
          "hoi-boc", "hat-dau", "nuoc-tham", "bao-tu", "tin-hieu", "set",
          "phan-tu", "net-ve", "mam-moc", "gio-quet", "la-bay", "tia-nang",
          "tien-canh", "aerosol", "hat-sang", ...DONG_DIEN_ANH_SONG];
        for (const phan of giaTri.split(",")) {
          let loai = boDau(phan).replace(/[\s_]+/g, "-");
          if (loai === "den-thang-may") loai = "thanh-sang-thang-may";
          if (loai === "suy-nghi" || loai === "bong-bong") loai = "bong-bong-suy-nghi";
          if (loai === "anime") loai = "anime-sach";
          if (!loai) continue;
          if (hopLeDong.includes(loai)) canh.dong.push(loai);
          else loi.push(`Dòng ${soDong}: ĐỘNG "${phan.trim()}" chưa hỗ trợ (${hopLeDong.join(", ")})`);
        }
        break;
      }
      case "chuyen canh": {
        const cc = boDau(giaTri).replace(/[\s_]+/g, "-");
        // Chuyển cảnh theo nội dung (điện ảnh sống): cua-mo = hai cánh cửa
        // mở ra lộ cảnh, quet-sang = vệt sáng quét qua, den-tat/den-bat =
        // nhúng tối rồi sáng lại, mua-tran = màn mưa quét ngang.
        const hopLeCC = ["cat-thang", "cat", "mo", "mo-dan", "lia", "lia-trai", "lia-phai", "zoom", "phong",
          "cua-mo", "quet-sang", "den-tat", "den-bat", "mua-tran"];
        if (hopLeCC.includes(cc)) canh.chuyenCanh = cc;
        else loi.push(`Dòng ${soDong}: CHUYỂN CẢNH "${giaTri}" chưa hỗ trợ (${hopLeCC.join(", ")})`);
        break;
      }
      case "nhan":
        for (const phan of giaTri.split(";")) {
          const mm = phan.trim().match(/^(.*?)@\s*(-?[\d.,]+)\s*,\s*(-?[\d.,]+)$/);
          if (!mm) { if (phan.trim()) loi.push(`Dòng ${soDong}: nhãn "${phan.trim()}" sai dạng, cần: Tên @ kinh độ,vĩ độ`); continue; }
          canh.nhan.push({ chu: mm[1].trim(), lon: docSo(mm[2]), vi: docSo(mm[3]) });
        }
        break;
      case "vung": {
        const so = giaTri.split(",").map(docSo);
        if (so.length === 4 && so.every(Number.isFinite)) {
          canh.vung = { lonMin: so[0], viMin: so[1], lonMax: so[2], viMax: so[3] };
        } else loi.push(`Dòng ${soDong}: VÙNG cần 4 số: kinh độ min,vĩ độ min,kinh độ max,vĩ độ max`);
        break;
      }
      case "so": {
        const mm = giaTri.match(/^(-?[\d.,]+)\s*([^|]*?)\s*(?:\|\s*(.*))?$/);
        if (mm && Number.isFinite(docSo(mm[1]))) {
          canh.so = { giaTri: docSo(mm[1]), donVi: (mm[2] || "").trim(), nhan: (mm[3] || "").trim() };
        } else loi.push(`Dòng ${soDong}: SỐ sai dạng, cần ví dụ: SỐ: 1.650 km | chiều dài đất nước`);
        break;
      }
      case "the":
        canh.the = giaTri.split(";").map((s) => s.trim()).filter(Boolean);
        break;
      case "cot":
        for (const phan of giaTri.split(";")) {
          // "Tên = giá trị" hoặc "Tên = A/B" (hai phía, dùng cho boc-tach-chi-phi).
          const mm = phan.trim().match(/^(.*?)\s*=\s*(-?[\d.,]+)(?:\s*\/\s*(-?[\d.,]+))?$/);
          if (!mm) { if (phan.trim()) loi.push(`Dòng ${soDong}: cột "${phan.trim()}" sai dạng, cần: Tên = giá trị (hoặc Tên = A/B)`); continue; }
          const mucCot = { ten: mm[1].trim(), giaTri: docSo(mm[2]) };
          if (mm[3] != null) mucCot.giaTriB = docSo(mm[3]);
          canh.cot.push(mucCot);
        }
        break;
      case "don vi":
        canh.donVi = giaTri;
        break;
      case "nguon":
        canh.nguon = giaTri;
        break;
      case "anh-popup":
        // ẢNH-POPUP: <đường dẫn ảnh thật> — ảnh thật internet popup góc nhỏ
        // (Bom 2026-12-30 12:58), kèm NGUỒN-POPUP credit, không full-frame.
        canh.anhPopup = giaTri.trim();
        break;
      case "nguon-popup":
        canh.nguonPopup = giaTri;
        break;
      case "ban-do-that":
      case "ban do that":
        // BẢN-ĐỒ-THẬT: <nguồn dữ liệu> — bắt buộc cho cảnh bản đồ.
        // Ảnh AI mô tả bản đồ/địa hình/ranh giới bị cấm (Bom 2026-12-30).
        canh.banDoThat = giaTri;
        break;
      case "ban-do-chia-cat":
      case "ban do chia cat":
        // BẢN-ĐỒ-CHIA-CẮT: co — CHỈ khai khi nội dung clip thật sự về chia cắt
        // hai miền (Bom 2026-12-30: mặc định bản đồ Việt Nam MỘT màu thống
        // nhất, không đỏ bắc/vàng nam; bản đồ hai miền chỉ dùng đúng nội dung).
        canh.banDoChiaCat = /^(co|có|yes|true|1)$/i.test(giaTri.trim());
        break;
      default:
        loi.push(`Dòng ${soDong}: mục "${m[1]}" không có trong định dạng kịch bản`);
    }
  });

  if (!data.ten) loi.push("Thiếu dòng TÊN: ở đầu kịch bản");
  if (!data.canh.length) loi.push("Kịch bản chưa có cảnh nào (bắt đầu bằng dòng CẢNH 1)");
  data.canh.forEach((c, i) => {
    if (!c.loiDan && !c.chu) loi.push(`Cảnh ${i + 1}: cần ít nhất LỜI DẪN hoặc CHỮ`);
    const mauCanh = c.phongCachMau || data.phongCach;
    // Cảnh có ẢNH vẽ theo lớp phủ hình-ảnh: nhận cả hiệu ứng của họ mẫu lẫn lớp phủ.
    const ds = [...(HIEU_UNG[mauCanh] || []), ...HIEU_UNG["hinh-anh"]];
    if (!data.dungGoc && !c.dungGocCanh && c.hinh && !ds.includes(c.hinh)) {
      loi.push(`Dòng ${c._dongHinh || "?"}: hiệu ứng "${c.hinh}" không thuộc phong cách ${mauCanh} (${[...new Set(ds)].join(", ") || "không có"})`);
    }
    delete c._dongHinh;
    if (c.hinh === "ban-do-that" && !c.banDoThat)
      loi.push(`Cảnh ${i + 1}: HÌNH ban-do-that cần dòng BẢN-ĐỒ-THẬT: <nguồn dữ liệu thật>`);
    // ẢNH-MÔ-TẢ một mình KHÔNG sinh được ảnh (engine chưa có bộ sinh ảnh):
    // trước đây bị bỏ qua im lặng, cảnh ra đồ họa chung chung. Chặn rõ để
    // thành viên tải ảnh từng cảnh ngay trên web (nút Tải ảnh của cảnh)
    // hoặc ghi ẢNH: <URL https> kèm mô tả.
    if (c.anhMoTa && !c.anh && !c.dungGocCanh)
      loi.push(`Cảnh ${i + 1}: có ẢNH-MÔ-TẢ nhưng chưa có ẢNH thật. Web chưa tự sinh ảnh từ mô tả — hãy tải ảnh của cảnh ngay trên trình duyệt (mục soạn phân cảnh) hoặc ghi ẢNH: <URL https của ảnh>, giữ ẢNH-MÔ-TẢ làm ghi chú.`);
    if (c.anh && !c.banDoThat && /bản đồ|ban do|địa hình|ranh giới/i.test(c.anhMoTa || ""))
      loi.push(`Cảnh ${i + 1}: cấm ảnh AI mô tả bản đồ/địa hình/ranh giới — dùng dữ liệu thật + BẢN-ĐỒ-THẬT`);
    if (!c.banDoChiaCat && /hai miền|chia cắt|đỏ bắc|vàng nam|miền bắc.*miền nam/i.test(c.anhMoTa || ""))
      loi.push(`Cảnh ${i + 1}: bản đồ Việt Nam mặc định một màu thống nhất; chỉ tô hai miền khi nội dung chia cắt và khai BẢN-ĐỒ-CHIA-CẮT: co`);
    if (data.phongCach === "bieu-do" && c.cot.length > 8) {
      loi.push(`Cảnh ${i + 1}: biểu đồ tối đa 8 cột, đang có ${c.cot.length}`);
    }
  });

  // Điện ảnh sống: cảnh dien-anh-song bắt buộc có ẢNH cảnh; hiệu ứng suy
  // từ lời dẫn tự gắn (mưa/thang máy/cửa/hoa...). Thể loại truyện: cảnh
  // ảnh chỉ zoom/pan thường tự nâng lên dien-anh-song (kịch bản cũ chạy
  // ngay, không còn Ken Burns suông); khai cứng CHUYỂN ĐỘNG: tinh hoặc
  // HÌNH: dien-anh/minh-hoa-day-khung thì cổng dưới đây chặn rõ.
  data.canh.forEach((c, i) => {
    if (c.hinh === "dien-anh-song" && !c.anh && !c.dungGocCanh)
      loi.push(`Cảnh ${i + 1}: HÌNH dien-anh-song cần ẢNH cảnh thật để dựng parallax 3 lớp. Ghi ẢNH: <đường dẫn/URL ảnh cảnh>.`);
    const dongDienAnh = (c.dong || []).some((d) => DONG_DIEN_ANH_SONG.includes(d));
    if (c.anh && dongDienAnh && (!c.hinh || ["toan-canh", "dien-anh"].includes(c.hinh)))
      c.hinh = "dien-anh-song";
    if (c.anh && laTheLoaiTruyen(data) && !coDongThat(c) &&
        c.chuyenDongAnh !== "tinh" &&
        (!c.hinh || ["toan-canh", "trich", "the", "cot", "so-lon", "ket"].includes(c.hinh)) &&
        c.hinh !== "ban-do-that" && c.hinh !== "nguyen-khung")
      c.hinh = "dien-anh-song";
    if (c.hinh === "dien-anh-song") {
      for (const d of suyDongDienAnh(c))
        if (!c.dong.includes(d)) c.dong.push(d);
      // Chuyển cảnh theo nội dung cảnh, không dập khuôn mờ/cắt.
      if (!c.chuyenCanh && i > 0)
        c.chuyenCanh = c.dong.includes("cua-mo") ? "cua-mo"
          : c.dong.includes("mua-roi") || c.dong.includes("mua-nang") ? "mua-tran"
          : c.dong.includes("nhap-nhay-den") || c.dong.includes("den-tat") ? "den-tat"
          : i % 3 === 0 ? "quet-sang" : i % 3 === 1 ? "mo" : "cat-thang";
    }
  });
  const loiCongDienAnh = kiemCongDienAnhSong(data);
  if (loiCongDienAnh) loi.push(loiCongDienAnh);

  // Cổng chống nhầm lẫn/độn dữ kiện (Bom 2027-01-02 10:40): parser sạch
  // chưa đủ đạt. Chặn SỐ là số thứ tự cảnh, THẺ placeholder, CỘT lặp y hệt
  // nhiều cảnh và ẢNH tên tệp trần không truy được thư viện.
  const demCotLap = new Map();
  data.canh.forEach((c, i) => {
    if (c.so && c.so.giaTri === i + 1 && !c.so.donVi && !c.so.nhan)
      loi.push(`Cảnh ${i + 1}: SỐ đang là số thứ tự cảnh, không phải dữ kiện. Ghi số thật của cảnh kèm đơn vị/nhãn, hoặc bỏ dòng SỐ.`);
    for (const t of c.the || []) {
      if (/^(du kien|dữ kiện)$/i.test(t.trim()) || new RegExp(`cảnh\\s*${i + 1}$`, "i").test(t.trim()))
        loi.push(`Cảnh ${i + 1}: THẺ "${t}" là dữ kiện độn. Ghi dữ kiện thật của cảnh hoặc bỏ THẺ.`);
    }
    if (c.anh && /^[a-z0-9_-]+\.(jpe?g|png|webp)$/i.test(c.anh.trim()))
      loi.push(`Cảnh ${i + 1}: ẢNH "${c.anh}" chỉ là tên tệp trần, web không truy được thư viện. Dùng ẢNH: thu-vien/tai-nguyen/<MA>/<phienBan>/<tep> từ gói đính kèm, hoặc đường dẫn anh-video/... đã tải lên web.`);
    if ((c.cot || []).length) {
      const khoa = c.cot.map((x) => `${x.ten}=${x.giaTri}/${x.giaTriB ?? ""}`).join(";");
      demCotLap.set(khoa, [...(demCotLap.get(khoa) || []), i + 1]);
    }
  });
  for (const [khoa, cacCanh] of demCotLap) {
    if (cacCanh.length >= 3)
      loi.push(`CỘT "${khoa}" lặp y hệt ở cảnh ${cacCanh.join(", ")}: dữ kiện độn/lặp sai ngữ cảnh. Mỗi cảnh ghi số đúng nội dung cảnh đó hoặc bỏ CỘT.`);
  }

  // Cổng poster bìa riêng (Bom 2027-01-02 10:59/11:00): mọi clip mới
  // phải có poster thumbnail riêng, không chèn vào video. Chặn thiếu,
  // tiêu đề tràn/sai nội dung, ảnh trần hoặc lặp nguyên ảnh cảnh 1.
  {
    const po = data.poster || {};
    if (!po.anh) loi.push("Thiếu POSTER: <đường dẫn ảnh bìa riêng kèm clip>. Poster không chèn vào video; ghi POSTER, TIÊU ĐỀ POSTER, DÒNG PHỤ POSTER ở đầu kịch bản.");
    if (!po.tieuDe) loi.push("Thiếu TIÊU ĐỀ POSTER: chữ tiêu đề lớn, đúng chủ đề/nội dung video.");
    if (!po.dongPhu) loi.push("Thiếu DÒNG PHỤ POSTER: dòng hook ngắn đúng nội dung, không câu khách sai sự thật.");
    if (po.tieuDe && (po.tieuDe.length > 72 || po.tieuDe.split(/\s+/).length > 12))
      loi.push(`TIÊU ĐỀ POSTER quá dài (${po.tieuDe.length} ký tự): tối đa 72 ký tự/12 từ để chữ lớn trọn khung, không tràn.`);
    if (po.dongPhu && (po.dongPhu.length > 90 || po.dongPhu.split(/\s+/).length > 16))
      loi.push(`DÒNG PHỤ POSTER quá dài (${po.dongPhu.length} ký tự): tối đa 90 ký tự/16 từ.`);
    if (po.anh && /^[a-z0-9_-]+\.(jpe?g|png|webp)$/i.test(po.anh.trim()))
      loi.push(`POSTER "${po.anh}" chỉ là tên tệp trần. Dùng thu-vien/tai-nguyen/<MA>/<phienBan>/<tep> hoặc anh-video/... đã tải lên web.`);
    if (po.anh && data.canh[0]?.anh && po.anh.trim() === data.canh[0].anh.trim())
      loi.push("POSTER lặp nguyên ảnh cảnh 1. Thiết kế ảnh bìa riêng hấp dẫn, khác cảnh mở đầu.");
    if (po.tieuDe && data.ten) {
      const dung = new Set(["va","la","cua","cho","trong","mot","nhung","khi","voi","khong","duoc","nay","do","sao","vi","the","nao","ai","gi"]);
      const tu = (x) => new Set(boDau(x).split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !dung.has(w)));
      const tuPoster = tu(po.tieuDe + " " + po.dongPhu);
      const tuNoiDung = tu(data.ten + " " + data.canh.slice(0, 4).map((c) => (c.chu || "") + " " + (c.loiDan || "")).join(" "));
      const chung = [...tuPoster].filter((w) => tuNoiDung.has(w));
      if (chung.length < 2)
        loi.push(`TIÊU ĐỀ/DÒNG PHỤ POSTER chưa khớp chủ đề/nội dung video (chỉ trùng ${chung.length} từ khóa với TÊN và 4 cảnh đầu). Viết lại đúng nội dung, không câu khách lệch clip.`);
    }
  }

  // Cổng metadata 3 nền tảng: thiếu/sai giới hạn/tag reup/mốc giờ bịa
  // đều trượt. Khai AI + nguồn được engine gắn vào mô tả khi sinh file,
  // không ghi trên khung hình.
  {
    const gioiHan = { facebook:{ten:"FB",tieuDe:90,moTa:2200}, youtube:{ten:"YT",tieuDe:90,moTa:5000}, tiktok:{ten:"TIKTOK",tieuDe:120,moTa:2200} };
    if (!data.nguon) loi.push("Thiếu NGUỒN: khai nguồn/credit thật (truyện hư cấu ghi rõ hư cấu) để gắn vào mô tả FB/YT/TikTok, không bịa nguồn.");
    {
      const moTa = ["facebook","youtube","tiktok"].map(ma => boDau(data.metadata[ma]?.moTa || "").replace(/\s+/g," ").trim()).filter(Boolean);
      if (moTa.length === 3 && new Set(moTa).size < 3) loi.push("MÔ TẢ FB/YT/TikTok đang copy giống nhau. Mỗi nền tảng viết riêng theo nội dung video và cách người xem nền tảng đó đọc, không dùng một đoạn mẫu cho cả ba.");
      const tieuDe = ["facebook","youtube","tiktok"].map(ma => boDau(data.metadata[ma]?.tieuDe || "").trim()).filter(Boolean);
      if (tieuDe.length === 3 && new Set(tieuDe).size < 2) loi.push("TIÊU ĐỀ FB/YT/TikTok giống hệt cả ba. Viết biến thể riêng vẫn đúng nội dung video, không copy máy móc.");
    }
    for (const [ma, gh] of Object.entries(gioiHan)) {
      const m = data.metadata[ma] || {};
      for (const [truong, nhan] of [["tieuDe","TIÊU ĐỀ"],["moTa","MÔ TẢ"],["tag","TAG"]])
        if (!m[truong]) loi.push(`Thiếu ${gh.ten} ${nhan}: mỗi video phải có bộ thẻ tiêu đề/mô tả/tag riêng cho Facebook, YouTube, TikTok.`);
      if (m.tieuDe && m.tieuDe.length > gh.tieuDe) loi.push(`${gh.ten} TIÊU ĐỀ quá dài (${m.tieuDe.length}/${gh.tieuDe} ký tự).`);
      if (m.moTa && m.moTa.length > gh.moTa) loi.push(`${gh.ten} MÔ TẢ quá dài (${m.moTa.length}/${gh.moTa} ký tự).`);
      if (m.moTa && m.moTa.length < 120) loi.push(`${gh.ten} MÔ TẢ quá ngắn/chung chung: viết riêng theo đúng nhân vật, sự kiện, dữ kiện và kết quả trong video này, tối thiểu 120 ký tự.`);
      {
        const dung = new Set(["va","la","cua","cho","trong","mot","nhung","khi","voi","khong","duoc","nay","do","sao","vi","the","nao","ai","gi","video","clip","kham","pha","kien","thuc","hay","moi","ngay"]);
        const tu = (x) => new Set(boDau(x || "").split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !dung.has(w)));
        const noiDung = tu([data.ten, data.poster?.tieuDe, data.poster?.dongPhu, ...data.canh.map((c) => [c.chu,c.loiDan,...(c.thoai||[]).map(t=>t.loi||t)].join(" "))].join(" "));
        const trung = (x) => [...tu(String(x || "").replace(/([a-z0-9])([A-Z])/g, "$1 $2"))].filter((w) => noiDung.has(w)).length;
        if (m.tieuDe && trung(m.tieuDe) < 2) loi.push(`${gh.ten} TIÊU ĐỀ chung chung/lệch nội dung: phải nêu đúng chủ thể hoặc xung đột/dữ kiện riêng của video này.`);
        if (m.moTa && trung(m.moTa) < 6) loi.push(`${gh.ten} MÔ TẢ chung chung: phải nhắc cụ thể ít nhất 6 từ khóa nội dung thật (nhân vật/địa danh/dữ kiện/diễn biến/kết quả), không viết mẫu dùng cho mọi video.`);
        if (m.tag && trung(m.tag) < 2) loi.push(`${gh.ten} TAG chung chung: tag phải chứa tên chủ thể/địa danh/chủ đề riêng của video, không chỉ #KhamPha #KienThuc #VideoHay.`);
        if (/(video hay|nội dung hấp dẫn|kiến thức bổ ích|đừng bỏ lỡ|theo dõi kênh|like và đăng ký)/i.test([m.tieuDe,m.moTa,m.tag].join(" ")))
          loi.push(`${gh.ten} metadata chứa câu mẫu chung chung. Viết lại bằng chi tiết riêng của video này.`);
      }
      if (m.moTa && /\b\d{1,2}:\d{2}(:\d{2})?\b/.test(m.moTa)) loi.push(`${gh.ten} MÔ TẢ có mốc giờ: không bịa timestamp, chỉ ghi mốc đã đo trên video thật sau QC.`);
      if (m.tag && /#?(reup|reupload|copy)\b/i.test(m.tag)) loi.push(`${gh.ten} TAG cấm #reup/#reupload/#copy.`);
      if (ma === "youtube") {
        const tags = (m.tag||"").split(",").map(x=>x.trim()).filter(Boolean);
        if (m.tag && (tags.length < 3 || tags.length > 15 || m.tag.length > 500)) loi.push(`YT TAG cần 3-15 tag cách nhau dấu phẩy, tổng tối đa 500 ký tự (đang ${tags.length} tag/${m.tag.length} ký tự).`);
      } else {
        const tags = (m.tag||"").split(/\s+/).filter(x=>x.startsWith("#"));
        if (m.tag && (tags.length < 3 || tags.length > 10)) loi.push(`${gh.ten} TAG cần 3-10 hashtag (đang ${tags.length}).`);
      }
    }
  }

  // Cổng thời lượng Trạng Quỳnh xét trên số cảnh gốc, trước khi chia nhịp.
  data.soCanhGoc = data.canh.length;
  const loiCongTrangQuynh = kiemCongTrangQuynh(data);
  if (loiCongTrangQuynh) loi.push(loiCongTrangQuynh);

  // Dựng gốc: nhịp cắt cố định theo demo gốc, không chia cảnh.
  if (!data.dungGoc) data.canh = chiaCanhDai(data.canh);
  tinhThoiGian(data);
  return { data, loi };
}

// Nhịp linh động (Bom 2026-12-30): KHÔNG mốc cố định dập khuôn.
// Cảnh dài chia theo câu/mệnh đề thật, độ dài nhịp con biến thiên theo
// nội dung (mục tiêu 13-29 từ, chọn theo băm nội dung + vị trí), cắt tại
// dấu câu; cảnh ngắn giữ nguyên. Thời lượng thật do giọng đo quyết định.
const HUONG_NHIP = ["zoom-in", "pan-phai", "zoom-out", "pan-trai", "pan-len", "zoom-in"];
const KIEU_CHUYEN = ["zoom", "cat-thang", "lia-phai", "mo", "cat-thang", "lia-trai", "zoom", "cat-thang"];
function bamChuoi(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
export function chiaCanhDai(canh) {
  const ra = [];
  for (const c of canh) {
    const tu = (c.loiDan || "").split(/\s+/).filter(Boolean);
    // Cảnh demo gốc nguyên trạng không chia nhịp con (tránh lặp demo gốc).
    // Cảnh điện ảnh sống giữ nguyên một nhịp ảnh (chia nhịp con sẽ mất ảnh
    // và rơi xuống đồ họa chữ, phá mạch truyện); giọng thật quyết định dài.
    if (tu.length <= 30 || c.dungGocCanh || c.hinh === "dien-anh-song" ||
        (c.thoai && c.thoai.length)) { ra.push(c); continue; }
    // Đơn vị cắt: câu, rồi mệnh đề theo dấu phẩy/chấm phẩy nếu câu dài.
    let donVi = (c.loiDan.match(/[^.!?…]+[.!?…]+["”']?\s*|[^.!?…]+$/g) || [c.loiDan])
      .flatMap((s) => s.split(/(?<=,|;)\s+/)).map((s) => s.trim()).filter(Boolean);
    const nhom = [];
    let cur = "", mucTieu = 13 + (bamChuoi(c.loiDan) % 17); // 13..29 từ, khác nhau theo nội dung
    for (const s of donVi) {
      const ghep = (cur + " " + s).trim();
      if (cur && ghep.split(/\s+/).length > mucTieu) {
        nhom.push(cur); cur = s;
        mucTieu = 13 + (bamChuoi(cur + nhom.length) % 17);
      } else cur = ghep;
      while (cur.split(/\s+/).length > 32) { // mệnh đề siêu dài mới cắt cứng, điểm cắt cũng biến thiên
        const w = cur.split(/\s+/); const cat = 15 + (bamChuoi(cur) % 14);
        nhom.push(w.slice(0, cat).join(" ")); cur = w.slice(cat).join(" ");
      }
    }
    if (cur) nhom.push(cur);
    // Nhịp cuối quá ngắn thì gộp vào nhịp trước, tránh cắt cụt máy móc.
    if (nhom.length > 1 && nhom[nhom.length - 1].split(/\s+/).length < 6)
      nhom[nhom.length - 2] += " " + nhom.pop();
    nhom.forEach((loiDan, i) => {
      const con = { ...c, loiDan, nhan: [...c.nhan], the: [...c.the], cot: [...c.cot] };
      if (i > 0) {
        // Nhịp con KHÔNG dùng lại ảnh cảnh mẹ (Bom 2026-12-30: ảnh lặp = 0 điểm).
        // Chuyển thành nhịp đồ họa vẽ code với ngôn ngữ hình khác nhịp trước;
        // muốn nhịp nào cũng có ảnh riêng thì viết kịch bản theo nhịp 13-29 từ.
        delete con.anh; delete con.anhMoTa; delete con.banDoThat;
        const doHoa = c.cot && c.cot.length ? ["bieu-do-cot", "trich-do-hoa", "the-do-hoa"]
          : c.the && c.the.length ? ["the-do-hoa", "dong-thoi-gian", "trich-do-hoa"]
          : c.so ? ["so-lon-do-hoa", "trich-do-hoa"]
          : ["trich-do-hoa", "the-do-hoa", "dong-thoi-gian"];
        con.hinh = doHoa[(i - 1) % doHoa.length];
        if (con.hinh === "trich-do-hoa")
          con.chu = loiDan.split(/\s+/).slice(0, 9).join(" ").replace(/[,;:]$/, "") + "…";
        if (con.hinh !== "bieu-do-cot") con.cot = [];
        if (con.hinh !== "the-do-hoa" && con.hinh !== "dong-thoi-gian") con.the = [];
        if (con.hinh !== "so-lon-do-hoa") con.so = null;
        con.chuyenDongAnh = HUONG_NHIP[(bamChuoi(loiDan) + i) % HUONG_NHIP.length];
        if (!con.chuyenCanh) con.chuyenCanh = KIEU_CHUYEN[(bamChuoi(loiDan) + i * 3) % KIEU_CHUYEN.length];
      }
      delete con.thoiLuongGhi;
      ra.push(con);
    });
  }
  // Gán kiểu chuyển cảnh đa dạng cho cảnh chưa chỉ định: theo hiệu ứng/nội dung,
  // không hai cảnh liên tiếp cùng một kiểu (trừ cắt thẳng có chủ ý).
  let truoc = "";
  ra.forEach((c, i) => {
    if (!c.chuyenCanh) {
      const h = String(c.hinh || "");
      c.chuyenCanh = i === 0 ? "mo"
        : /thang|gioi-thieu/.test(h) ? "zoom"
        : /tap-luyen/.test(h) ? "lia-phai"
        : /dau/.test(h) ? "cat-thang"
        : KIEU_CHUYEN[(bamChuoi((c.loiDan || "") + (c.chu || "")) + i) % KIEU_CHUYEN.length];
      if (c.chuyenCanh === truoc && c.chuyenCanh !== "cat-thang")
        c.chuyenCanh = KIEU_CHUYEN[(KIEU_CHUYEN.indexOf(c.chuyenCanh) + 3) % KIEU_CHUYEN.length];
    }
    truoc = c.chuyenCanh;
  });
  return ra;
}

// Ước lượng thời lượng cảnh (chỉ để xem trước; khi dựng thật, chuan-bi.mjs
// thay bằng thời lượng giọng đo thật + tối đa 0,4 giây đuôi, không kéo giãn).
// Giọng mặc định tăng tốc 1,12 lần nên ước theo ~15,5 ký tự/giây.
export function tinhThoiGian(data) {
  let t = 0;
  for (const c of data.canh) {
    const ngat = (c.loiDan.match(/[.!?…]/g) || []).length * 0.22
      + (c.loiDan.match(/[,;:]/g) || []).length * 0.1;
    const uoc = c.loiDan ? c.loiDan.length / 15.5 + 0.45 + ngat : 3.5;
    c.thoiLuong = Math.round(Math.max(1.6, uoc) * 10) / 10;
    c.batDau = Math.round(t * 10) / 10;
    t += c.thoiLuong;
  }
  data.tongThoiLuong = Math.round((t + 0.4) * 10) / 10;
  return data;
}
