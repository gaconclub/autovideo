# Bản đồ địa hình báo chí Vox (`vox-halftone`)

- Tên gốc: Editorial Halftone & Relief Map · Nhóm: dieu-tra · Số catalog: 41 · Benchmark: @Vox (12.7M) · Nhạc catalog: editorial_pulse
- Mô tả catalog: Bản đồ nổi hạt halftone kèm chú thích bút dạ quang kiểu báo chí giải thích. Dùng khi: Quy hoạch đô thị, kiến trúc, so sánh địa lý.

## Tổng quan hình ảnh
Địa hình nổi từ ảnh vệ tinh + độ cao, giấy kem #E9DBBE, biển #183953; ảnh chụp viền trắng, kính lúp tròn, mô hình tháp 3D, cung đường trên địa cầu đêm.

## Ngữ pháp chuyển động
5 cảnh/24 giây, một ý đi qua năm thang đo: nghiêng→bình đồ→đẩy vào bờ biển→quét vàng vùng đô thị→cắt ảnh→mô hình→kéo ra địa cầu. Dải vàng chạy trước chữ vài khung hình.

## Chữ & màu
Vàng #FFDB26 chỉ cho điểm chú ý hiện tại; mực #131313, giấy #FFFDF7. Địa danh Georgia nghiêng, chú thích Helvetica/Arial đậm trên dải vuông góc, thẻ đen bo góc cho tên đất.
Bảng màu preset [nền, chính, nhấn]: #E9DBBE, #183953, #FFDB26.

## Cấu trúc cảnh
Toàn cảnh vùng → khoanh khu vực → ảnh/tư liệu cận → mô hình/cắt lớp → so sánh/kết nối xa.

## Hợp chủ đề nào
địa lý/lịch sử VN; khoa học đời sống; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ.
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D + Three.js (bản đồ nổi, inset kiến trúc). Đã mẫu hoá thành ban-do-vox (đường biên Việt Nam nhúng sẵn, hiệu ứng ve-duong-bien/nhan/to-vung/lan-mau/do-duong/ket). Mở rộng cần dữ liệu địa hình/ảnh vệ tinh nếu muốn đúng chất nổi. Độ khó 2/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Vẽ đường biên, tô vùng, quét dải vàng chú thích, đo đường — đúng bộ hiệu ứng ban-do-vox hiện có. Bố cục riêng: Bản đồ chiếm khung, chữ lớn trên/dưới, nhãn có đường dẫn mảnh tới điểm; 9:16 hợp lãnh thổ dài.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã có mẫu (da-co-mau): điền kịch bản ban-do-vox dựng được ngay; dossier này ghi chất gốc Vox để nâng cấp sau.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/vox-halftone/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 41); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
