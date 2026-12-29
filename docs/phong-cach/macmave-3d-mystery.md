# Cảnh bí ẩn đêm 3D noir (`macmave-3d-mystery`)

- Tên gốc: Noir 3D Night Mystery Scene · Nhóm: dieu-tra · Số catalog: 53 · Benchmark: @MacMaveStudios (173K) · Nhạc catalog: docu_drone
- Mô tả catalog: Dựng cảnh tìm kiếm ban đêm 3D u ám như phim noir. Dùng khi: Tìm kiếm ban đêm, dựng lại lời kể nhân chứng.

## Tổng quan hình ảnh
Xanh đêm #021627→#82A1B9 từ mặt nước tới quầng trăng, rừng #062024; hổ phách #CC8C48/#E5CF99 chỉ cho cuộc gặp.

## Ngữ pháp chuyển động
5 cảnh/24 giây: bám trực thăng dưới trăng → cận động cơ/kính, đèn gimbal quét → qua vai nhân chứng, lấy nét, sương chuyển hổ phách → rộng ra lộ đĩa bay, sườn xoay khác tốc độ vành → lạnh trở lại, đèn chết ở 20,06 giây, giữ tiêu đề.

## Chữ & màu
Gần như không chữ: giờ và tiêu đề chữ nhạt giãn rộng, ba cảnh giữa sạch chữ.
Bảng màu preset [nền, chính, nhấn]: #021627, #82A1B9, #CC8C48.

## Cấu trúc cảnh
Thiết lập đêm → đèn quét → nhân chứng thấy sáng lạ → lộ nguồn → dư âm/tắt đèn.

## Hợp chủ đề nào
ngoài 5 chủ đề: bí ẩn ban đêm; khoa học đời sống.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, ĐỀ XUẤT: MỐC (giờ sự kiện).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js + tích phân ánh sáng thể tích (depth texture). Cần mô hình trực thăng/đĩa, đèn thể tích khớp mặt nước. Độ khó 5/5.
Preset đề xuất: họ mẫu `chu-dong`; chuyển động riêng: Đèn quét thể tích, ánh ấm lan trước khi lộ nguồn, cắt về lạnh và tắt đèn đúng nhịp. Bố cục riêng: Chủ thể chéo khung đêm, giờ/tiêu đề thưa; 9:16 nhân chứng và vật thể hai cao độ riêng.
Khả thi mẫu hoá nhanh: không — Chất cốt lõi là cảnh 3D đêm + đèn thể tích; preset chữ động 2D không thay được.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu; chưa khả thi mẫu hoá nhanh (xem lý do trong nhom-2.json).

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/macmave-3d-mystery/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 53); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `nhan-vat-bong`, biến thể hình `noir-dem`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/macmave-3d-mystery.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: nhân vật phẳng/bóng vẽ code thay asset diễn xuất vẽ riêng gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
