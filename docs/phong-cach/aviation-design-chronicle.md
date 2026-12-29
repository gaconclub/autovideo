# Cắt lớp hàng không điện ảnh 3D (`aviation-design-chronicle`)

- Tên gốc: Cinematic 3D Aviation Cutaway · Nhóm: dieu-tra · Số catalog: 49 · Benchmark: @MustardChannel (2.4M) · Nhạc catalog: docu_drone
- Mô tả catalog: Kể lịch sử thiết kế máy bay bằng cảnh cắt lớp 3D như phim điện ảnh. Dùng khi: Lịch sử thiết kế máy bay dân dụng, cắt lớp kỹ thuật.

## Tổng quan hình ảnh
Nền băng giá tối, mũi bạc mờ và sườn cabin nét căng, đỏ son chỉ cho dấu nhận dạng, vàng cho phần bằng chứng/thay đổi. Nguồn không cho hex.

## Ngữ pháp chuyển động
Orbit dưới cánh → trượt dọc thân, đường dẫn nối yêu cầu tới ghế → hai mặt bằng cùng tỉ lệ, sải cánh 38→46 m → biểu đồ cực xoay, vòng tầm bay 4.000 km nét đứt giữ lại, vòng mới 5.600 km → trở lại vỏ kín.

## Chữ & màu
Chữ hoa trắng lớn căn trái trong vùng an toàn, gạch vàng dưới tiêu đề; nhãn luôn nằm ngang kể cả khi máy bay nghiêng ở khổ dọc.
Bảng màu preset [nền, chính, nhấn]: #101820, #C0C6CC, #D7A94A.

## Cấu trúc cảnh
Toàn cảnh máy + tiêu đề → chi tiết yêu cầu → so sánh mặt bằng → biểu đồ tầm bay → vỏ hoàn thiện chốt.

## Hợp chủ đề nào
khoa học đời sống; công nghệ/AI; ngoài 5 chủ đề: lịch sử thiết kế máy bay.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, NHÃN, ĐỀ XUẤT: THÔNG SỐ (trước | sau).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js (loft thân/cánh, texture Canvas). Cần loft thân/cánh, texture cửa sổ/đinh tán/cánh quạt mờ riêng từng máy bay. Độ khó 5/5.
Preset đề xuất: họ mẫu `so-sanh`; chuyển động riêng: So sánh hai mặt bằng cùng tỉ lệ, phần mở rộng tô vàng, vòng tầm bay cũ nét đứt/mới liền. Bố cục riêng: Máy bay chéo khung, chữ trái; 9:16 xếp chồng hai mặt bằng, nhãn ngang.
Khả thi mẫu hoá nhanh: không — Chất cốt lõi là mô hình máy bay cắt lớp điện ảnh vẽ riêng từng loại; preset so sánh 2D chỉ giữ được phần biểu đồ.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu; chưa khả thi mẫu hoá nhanh (xem lý do trong nhom-2.json).

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/aviation-design-chronicle/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 49); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `cat-lop-ky-thuat`, biến thể hình `may-bay`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/aviation-design-chronicle.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: sơ đồ cắt lớp/quỹ đạo vẽ code thay mô hình 3D chi tiết gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
