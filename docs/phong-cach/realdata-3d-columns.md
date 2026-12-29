# So chiều cao tượng đài 3D (`realdata-3d-columns`)

- Tên gốc: 3D Monument Scale Comparison · Nhóm: kinh-doanh-ban-do · Số catalog: 80 · Benchmark: @RealDatacomparison (529K) · Nhạc catalog: editorial_pulse
- Mô tả catalog: Xếp các tượng đài khổng lồ cạnh nhau trong không gian 3D đúng tỉ lệ. Dùng khi: Chiều cao tượng đài, xếp hạng quốc tế.

## Tổng quan hình ảnh
Trời cyan nhạt #DDF9FA, sân #899FB2, bảng đen-xanh #10151D, chữ vàng #F9D525 viền đùn tối; nền cam-đỏ sau chân dung tháp, tab nước xanh trong ảnh.

## Ngữ pháp chuyển động
5 nhịp/24 giây: kéo khỏi người thang đo → trượt qua ba tượng đầu, ống kính nâng → ba tượng sau, giao thông cắt mép dưới → trên mây, xếp hạng lại trên tháp, cờ/số đi cùng toà → đảo góc đẩy vào tượng dẫn đầu 115 m, cờ vẫn bay. 9:16 đi xa hơn, chậm trên từng tháp.

## Chữ & màu
Tên trắng trên lanh đen, số trên kính, đơn vị vàng; số phải kiểm cùng quy ước đo (bệ hay không) trước khi xếp hạng thật.
Bảng màu preset [nền, chính, nhấn]: #DDF9FA, #10151D, #F9D525.

## Cấu trúc cảnh
Thang người → duyệt tượng tăng dần → xếp hạng tháp → dẫn đầu chốt.

## Hợp chủ đề nào
số liệu gây sốc; địa lý/lịch sử VN.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, CỘT, ĐƠN VỊ, ĐỀ XUẤT: MỤC (tên | nước | chiều cao).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js (tượng, tháp kính, cờ). Bỏ tượng điêu khắc, giữ cột/tháp đúng tỉ lệ + cờ + số bằng Canvas/Three.js đơn giản. Độ khó 3/5 (2/5 bản cột).
Preset đề xuất: họ mẫu `bang-xep-hang`; chuyển động riêng: Máy trượt dọc hàng cột tăng dần, số và cờ đi cùng cột, đẩy vào cột dẫn đầu cuối. Bố cục riêng: Hàng ngang trượt máy; 9:16 đi dọc hàng, tiêu đề ba dòng, bảng tên mờ ở biên an toàn.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/realdata-3d-columns/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 80); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
