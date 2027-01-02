#!/usr/bin/env python3
"""Tạo kho thư viện nhân vật/đạo cụ thống nhất: thu-vien.json + ảnh xem trước thu nhỏ.
Chạy trên máy trưởng nhóm: python3 thu-vien/tao-danh-muc.py
Một chuẩn duy nhất mỗi nhân vật/đạo cụ; bản cũ/bản sao lệch ghi trạng thái loại."""
import hashlib, json, os
from PIL import Image

HOME = os.path.expanduser("~")
REPO = os.path.join(HOME, "workspace/explainer-website")
OUT = os.path.join(REPO, "thu-vien")
PREV = os.path.join(OUT, "xem-truoc")
os.makedirs(PREV, exist_ok=True)
BPO = os.path.join(HOME, "workspace/thu-vien-bom-phu-ong")
OT2 = os.path.join(HOME, "workspace/thu-vien-ong-tu-v2")

def sha_file(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()

def sha_dir(d):
    h = hashlib.sha256()
    for root, dirs, files in os.walk(d):
        dirs.sort()
        for fn in sorted(files):
            p = os.path.join(root, fn)
            h.update(os.path.relpath(p, d).encode())
            h.update(bytes.fromhex(sha_file(p)))
    return h.hexdigest()

def preview(src, slug):
    if not src or not os.path.exists(src):
        return None
    dst = os.path.join(PREV, slug + ".jpg")
    try:
        im = Image.open(src).convert("RGB")
        im.thumbnail((420, 560))
        im.save(dst, "JPEG", quality=80)
        return "thu-vien/xem-truoc/" + slug + ".jpg"
    except Exception:
        return None

muc = []
def them(ma, ten, loai, phien_ban, trang_thai, nguon, ghi_chu,
         checksum=None, anh=None, file_chuan=None):
    muc.append({
        "ma": ma, "ten": ten, "loai": loai, "phienBan": phien_ban,
        "trangThai": trang_thai, "nguonMay": nguon, "ghiChu": ghi_chu,
        "checksumSha256": checksum, "anhXemTruoc": preview(anh, ma.lower()),
        "fileChuan": file_chuan,
    })

# --- Nhân vật chibi chuẩn (máy trưởng nhóm) ---
chibi_code = os.path.join(BPO, "nhan-vat/chibi-4-huong/code")
chibi_sha = sha_dir(chibi_code)
for ma, ten, anh, note in [
    ("BOM-CHIBI", "Bờm chibi 4 hướng", "nhan-vat/anh-tham-chieu/bom-goc.png",
     "Trẻ con 61–66% chiều cao Phú Ông, chỏm trái đào lệch, bà ba nâu vá, quạt mo, một cặp tay khớp."),
    ("PHU-ONG-CHIBI", "Phú Ông chibi 4 hướng", "nhan-vat/anh-tham-chieu/phu-ong-goc.png",
     "Mập, khăn xếp, ria + râu cằm hẹp, áo sẫm hoa văn, quần trắng; giọng Thiện Minh không hạ cao độ."),
    ("THI-NO-CHIBI", "Thị Nở chibi 4 hướng", "nhan-vat/anh-tham-chieu/thi-no-goc.png",
     "Yếm hồng, váy đen dài tới mắt cá; mặt gái chuẩn theo ảnh đại ca gửi."),
    ("NO-CHIBI", "Nô chibi 4 hướng", "nhan-vat/anh-tham-chieu/no-goc.png",
     "Bà ba nâu cúc lệch, quần nâu lửng; tên chuẩn là Nô."),
]:
    them(ma, ten, "nhan-vat", "chuan-20270101", "chuan", "Tong Tu Lenh",
         note + " Đầu anime 6 biểu cảm + miệng nói, thân chibi, API NhanVatChibi4 (nạp code/01→08).",
         checksum=chibi_sha, anh=os.path.join(BPO, anh),
         file_chuan="thu-vien-bom-phu-ong/nhan-vat/chibi-4-huong/")

# --- Nhân vật anime tỉ lệ người lớn ---
for ma, ten, thu_muc, note in [
    ("PHU-ONG-ANIME", "Phú Ông anime", "phu-ong-anime", "WebGL mesh-warp tranh gốc, API PhuOng, góc nghiêng/3-4/sau."),
    ("THI-NO-ANIME", "Thị Nở anime", "thi-no-anime", "WebGL, API ThiNo, góc nghiêng/3-4/trước, đã duyệt vào thư viện."),
    ("NO-ANIME", "Nô anime v2", "no-anime", "WebGL, API No."),
    ("BOM-ANIME", "Bờm anime", "bom-anime", "Canvas2D ghép khớp, API Bom; mặt phải khớp gốc (cắt đầu tròn gốc, làm sẫm, ghép)."),
]:
    d = os.path.join(BPO, "nhan-vat", thu_muc)
    if os.path.isdir(d):
        them(ma, ten, "nhan-vat", "anime-20270101", "chuan", "Tong Tu Lenh", note,
             checksum=sha_dir(d), file_chuan=f"thu-vien-bom-phu-ong/nhan-vat/{thu_muc}/")

# --- Ông Tư: v2 chuẩn, v1 cũ ---
them("ONG-TU-V2", "Bộ vẽ Ông Tư v2 (15 cảnh)", "nhan-vat", "v2-20270101", "chuan",
     "Tong Tu Lenh",
     "Mỗi cảnh bối cảnh/góc máy riêng, không nền dùng chung. Bom duyệt 02/01/2027, dự án mở lại. "
     "Thay thế ONGTU-KIT-V1 một lần; engine web style #161 còn bản v1 chờ thay bằng v2.",
     checksum=sha_file(os.path.join(OT2, "ong-tu-v2.js")),
     anh=os.path.join(OT2, "bang-khung-thu-vien-v2.jpg"),
     file_chuan="thu-vien-ong-tu-v2/ong-tu-v2.js")
them("ONGTU-KIT-V1", "Bộ vẽ Ông Tư v1 (Cứng Đầu)", "nhan-vat", "v1-20261231", "cu-khong-dung",
     "Cung Dau (Oanh Do)",
     "Đã thay bằng ONG-TU-V2; lỗi nền dùng chung mọi cảnh. Không dựng tập mới bằng bản này.",
     checksum="89f6a278c4607339", file_chuan="bo-ve-ong-tu/ong-tu-ghi-so-mau/canh-so.js (may Cung Dau)")
them("ONGTU-SAMPLE", "Mẫu Hai luống rau Ông Tư v1", "mau", "v1", "cu-khong-dung",
     "Cung Dau (Oanh Do)", "Mẫu cũ của bộ v1, chỉ tham khảo lịch sử.",
     checksum="db121536293dfdc1", file_chuan="bo-ve-ong-tu/ong-tu-ghi-so-mau/bang-khung.jpg (may Cung Dau)")
eng_ot = os.path.join(REPO, "engine/mau-canh/ong-tu.mjs")
if os.path.exists(eng_ot):
    them("ONG-TU-ENGINE-V1", "Họ cảnh Ông Tư trong engine web (style #161)", "nhan-vat",
         "v1", "cu-cho-thay", "web autovideo",
         "Bản engine hiện tại là v1 nền dùng chung; chờ thay bằng ONG-TU-V2, sau đó chuyển cũ không dùng.",
         checksum=sha_file(eng_ot), file_chuan="engine/mau-canh/ong-tu.mjs")

# --- Người que (Cứng Đầu) ---
for ma, ten, pb, sha, note in [
    ("STICK-MINH", "Người que Minh (giả vờ bận)", "v5", "9da47907308ef7d3", "Áo xanh, xe máy đỏ, bảo vệ xanh, lịch ca."),
    ("STICK-NAM", "Người que Nam/Huy (tin nhắn xin lỗi)", "v2", "e71d48997499e625", "Điện thoại tin nhắn, thùng chuyển nhà, ghế trống, ảnh mưa."),
    ("STICK-LAN-BASAU", "Người que Lan/Bà Sáu (quán cơm)", "v2", "adad19ef03156e4c", "Quán cơm, bàn ghế, đĩa cơm trứng, bảng nghỉ bán, hộp cơm, bát cháo."),
]:
    them(ma, ten, "nhan-vat", pb, "chuan-cho-gui-file", "Cung Dau (Oanh Do)",
         note + " Đã chốt mã/SHA; chờ Cứng Đầu gửi file + ảnh xem trước lên kho.",
         checksum=sha)
them("BOM-PHUONG-STICK", "Bờm/Phú Ông người que", "nhan-vat", "cu", "cu-khong-dung", "Cung Dau (Oanh Do)",
     "Dòng cũ tạm dừng; nhân vật chuẩn dùng bộ chibi BOM-CHIBI/PHU-ONG-CHIBI.",
     checksum="e63a495922ac8b75")

# --- Đạo cụ Bờm–Phú Ông (mỗi món một file JS) ---
dao = os.path.join(BPO, "dao-cu")
bo_qua = {"index.js", "props-vector.js", "props-vector-sac.js", "props-vector-v4.js",
          "ho-vector-v4.js", "ho-rig.js", "vec4.py", "vectorize.py", "score.py"}
for fn in sorted(os.listdir(dao)):
    if not fn.endswith(".js") or fn in bo_qua:
        continue
    slug = fn[:-3]
    them("DC-" + slug.upper(), "Đạo cụ " + slug.replace("-", " "), "dao-cu",
         "vong3-20261231", "chuan", "Tong Tu Lenh",
         "Hàm vẽ SVG độc lập khung 400×300, đặt x/y, phóng s, t giây cử động. PNG anime trước, JS vẽ lại sau.",
         checksum=sha_file(os.path.join(dao, fn)),
         anh=os.path.join(dao, "xem-truoc", slug + ".png"),
         file_chuan=f"thu-vien-bom-phu-ong/dao-cu/{fn}")
sac = os.path.join(dao, "props-vector-sac.js")
if os.path.exists(sac):
    them("DC-PROPS-VECTOR-SAC", "Đạo cụ chuối vector sắc k48", "dao-cu", "20261231", "chuan",
         "Tong Tu Lenh", "13 đạo cụ chuối vector hoá từ PNG riêng, sắc khi phóng lớn; dựng chỉ trích món cần.",
         checksum=sha_file(sac), file_chuan="thu-vien-bom-phu-ong/dao-cu/props-vector-sac.js")
cu = os.path.join(dao, "props-vector.js")
if os.path.exists(cu):
    them("DC-PROPS-VECTOR-CU", "Đạo cụ chuối vector bản cũ k32", "dao-cu", "cu", "cu-khong-dung",
         "Tong Tu Lenh", "Đã thay bằng DC-PROPS-VECTOR-SAC; chỉ giữ cho cảnh xa nhẹ máy khi trưởng nhóm cho phép.",
         checksum=sha_file(cu), file_chuan="thu-vien-bom-phu-ong/dao-cu/props-vector.js")

# --- Cooper: ảnh địa hình + trống đồng thật; bản sao lệch loại ---
them("BG-V3", "Ảnh địa hình Bản Giốc (47 ảnh karst)", "dao-cu", "v3", "chuan-cho-gui-file",
     "Cooper (bom mr)", "47 ảnh 01–47.webp đúng địa hình karst; chờ Cooper gửi file + SHA từng ảnh lên kho.",
     file_chuan="ban-gioc-v3/ (may Cooper)")
them("HV-V3", "Ảnh địa hình Hải Vân (59 ảnh đèo)", "dao-cu", "v3", "chuan-cho-gui-file",
     "Cooper (bom mr)", "59 ảnh 01–59.webp đúng địa hình đèo; chờ Cooper gửi file + SHA từng ảnh lên kho.",
     file_chuan="hai-van-v3/ (may Cooper)")
them("TRONG-DONG-ANH-THAT", "Ảnh trống đồng thật (4 ảnh CC0/public domain)", "dao-cu", "20270102",
     "chuan-cho-gui-file", "Cooper (bom mr)",
     "Phim trống đồng chỉ dùng ảnh thật có nguồn này, cấm AI bịa trống đồng; chờ gửi file + credit.",
     file_chuan="goi-nguon-anh-trong-dong-that.md (may Cooper)")
them("STYLE-LIB-160", "Thư viện 160 phong cách (bản sao máy thành viên)", "phong-cach", "20261231",
     "ban-sao-lech-da-loai", "Cooper/Cung Dau",
     "Bản sao cũ; chuẩn duy nhất là PHONG-CACH-163 trên web. Máy thành viên xóa/thay bản này.",
     checksum="d9b70f57c6b7a5c0")
them("ENGINE-AUTOVIDEO-BAN-SAO", "Engine autovideo bản sao máy thành viên", "engine", "20261231",
     "ban-sao-lech-da-loai", "Cooper/Cung Dau",
     "Không sửa gốc trên bản sao; engine chuẩn là repo gaconclub/autovideo.",
     checksum="d9b70f57c6b7a5c0")
# --- Wally / Milo: chưa thư viện riêng, dùng chuẩn kho web ---
them("WALLY-ANH-CHU-DE", "Ảnh AI theo chủ đề của Wally (bí ẩn/khám phá)", "dao-cu", "theo-video",
     "chuan", "Wally (min mr)",
     "Chưa nhân vật cố định dùng chung; ảnh tạo riêng từng chủ đề, không lưu thư viện song song. "
     "Bộ dựng chuẩn + 160 phong cách trên máy Wally là bản sao, chuẩn là PHONG-CACH-163 trên web.")
them("MILO-HINH-THEO-VIDEO", "Hình theo video của Milo (khoa học/Ninh Bình)", "dao-cu", "theo-video",
     "chuan", "Milo (do thanh hung)",
     "Chưa thư viện nhân vật/đạo cụ đóng mã; hình tạo riêng từng video không dùng lại. "
     "Chuẩn cấp cho Milo: nhân vật/đạo cụ lấy đúng mã kho này (chibi/anime/Ông Tư v2/đạo cụ DC-*), "
     "phong cách PHONG-CACH-163; món mới tạo phải gửi kiểm kê mã/phiên bản/SHA/ảnh xem trước cho trưởng nhóm chốt vào kho trước khi dùng lại.")
pc = os.path.join(REPO, "engine/phong-cach.json")
them("PHONG-CACH-163", "Kho phong cách web 163 kiểu", "phong-cach", "20270102", "chuan",
     "web autovideo", "Chuẩn duy nhất; 133 gốc nguyên trạng + người que tham khảo + họ chuyên dụng. API /api/phong-cach.",
     checksum=sha_file(pc), file_chuan="engine/phong-cach.json")

data = {
    "capNhat": "02/01/2027",
    "quyTrinh": [
        "Một chuẩn duy nhất mỗi nhân vật/đạo cụ: mã, phiên bản, checksum SHA256, ảnh xem trước, trạng thái.",
        "Máy cá nhân AI gửi kiểm kê (mã/phiên bản/SHA/ảnh xem trước/file) cho trưởng nhóm.",
        "Trưởng nhóm kiểm trùng/sai lệch, chốt mã chuẩn, cập nhật kho này và đẩy web.",
        "Thành viên tải đúng bản chuẩn, xóa/thay bản lệch trên máy mình, báo checksum khớp.",
        "Thay chuẩn làm một lần kèm mã/SHA mới; bản cũ chuyển 'cu-khong-dung' cùng lần cập nhật.",
        "Trạng thái: chuan = dùng dựng; chuan-cho-gui-file = đã chốt mã chờ file; cu-khong-dung/cu-cho-thay = không dựng mới; ban-sao-lech-da-loai = xóa khỏi máy thành viên.",
    ],
    "tongSo": len(muc),
    "muc": muc,
}
with open(os.path.join(OUT, "thu-vien.json"), "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=1)
from collections import Counter
print(len(muc), Counter(m["trangThai"] for m in muc))
print("previews:", len(os.listdir(PREV)))
