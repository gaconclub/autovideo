# Mạng tàu điện ngầm lớn dần (`metro-line-growth`)

- Tên gốc: Metro Line Growth · Nhóm: kinh-doanh-ban-do · Số catalog: 64 · Benchmark: @MetroLiner (69K) · Nhạc catalog: editorial_pulse
- Mô tả catalog: Các tuyến metro mọc thêm theo từng thập kỷ trên bản đồ thành phố. Dùng khi: Lịch sử metro, kế hoạch mở rộng đường sắt.

## Tổng quan hình ảnh
Đại lộ trắng, sân xám nhạt, công viên mờ, nước xanh; tuyến bão hoà, ga chấm trắng viền màu, ga trung chuyển vòng đen lớn + xung qua nút. Nguồn không cho hex.

## Ngữ pháp chuyển động
5 nhịp/24 giây: 12 ga, tuyến xanh cắt đỏ ở trung tâm → hầm đỏ tới cảng, vòng vàng khép → tím nối bờ đông, bản đồ rộng ra nhãn ga mờ dần → hồng cắt vòng trong, cam ra sân bay → nhánh ngoài xong ở 22,6 giây, giữ 2026: 10 tuyến, 298 ga, 367,7 km. Đầu tuyến và tổng km dùng chung spline đo độ dài.

## Chữ & màu
Năm chữ đen nặng nhất; tên thành phố, thang lịch, tổng số đặt trên mặt nước trống.
Bảng màu preset [nền, chính, nhấn]: #F4F4F0, #2456C8, #D93A3A.

## Cấu trúc cảnh
Mạng ban đầu → từng tuyến mở theo mốc → trung chuyển nhân lên → toàn mạng + tổng số chốt.

## Hợp chủ đề nào
địa lý/lịch sử VN; số liệu gây sốc; khoa học đời sống.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, SỐ, ĐỀ XUẤT: TUYẾN (màu | năm mở | điểm dừng).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D + spline Three.js. Canvas 2D đường cong + ga + bộ đếm; dữ liệu tuyến là danh sách điểm. Rất hợp metro Hà Nội/TP.HCM theo năm. Độ khó 2/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Đầu tuyến mọc dọc spline, ga bật sáng, xung qua ga trung chuyển, năm và tổng số đếm theo. Bố cục riêng: Bản đồ phố tràn khung, năm góc dưới/trên; 9:16 xoay bản đồ dọc, năm góc trên trái.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/metro-line-growth/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 64); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
