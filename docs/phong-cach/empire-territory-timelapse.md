# Bản đồ chinh phục thị trường tua nhanh (`empire-territory-timelapse`)

- Tên gốc: Market Conquest Map Timelapse · Nhóm: kinh-doanh-ban-do · Số catalog: 61 · Benchmark: @RealLifeLore (7.93M) · Nhạc catalog: docu_drone
- Mô tả catalog: Vùng phủ thị trường lan rộng trên bản đồ theo thời gian tua nhanh. Dùng khi: Tập trung thị trường, lịch trình mở rộng theo vùng.

## Tổng quan hình ảnh
Tiêu đề trắng trên đen + dòng đen trên cam; nước teal, điểm đến chấm vàng, trung tâm vòng trắng lớn, vùng phủ cam minh hoạ. Nguồn không cho hex.

## Ngữ pháp chuyển động
6 cảnh 4 giây = 6 mốc năm: điểm sáng dọc bờ → tuyến qua núi → nhánh xuống phía nam → hai cung hội tụ, cẩu chuyển container trong thấu kính → hai nhánh nuôi nút đông nam → kéo rộng 6 trung tâm 8 liên kết. Năm/tỉ lệ nội suy giữa mốc.

## Chữ & màu
Tiêu đề, năm chạy, thị phần và tên thành phố gánh chuyện trên màn hình; phải nói rõ tỉ lệ là theo khối lượng, không phải diện tích/số chấm.
Bảng màu preset [nền, chính, nhấn]: #0B0B0B, #F2762E, #1F7A7A.

## Cấu trúc cảnh
Điểm đầu → mở rộng từng mốc (mỗi cảnh một nút) → hội tụ → toàn mạng + tỉ lệ cuối.

## Hợp chủ đề nào
kinh tế/tài chính; địa lý/lịch sử VN; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, SỐ, ĐỀ XUẤT: MỐC (năm | điểm | tỉ lệ).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js trực giao + Canvas (atlas nướng sẵn). Canvas 2D bản đồ + nút/tuyến/vùng phủ theo mốc là đủ, bỏ thấu kính máy móc. Cần dữ liệu mốc thật nếu kể chuyện thật. Độ khó 2/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Mỗi mốc một nút sáng lên, tuyến vẽ vào nút mới, vùng phủ lan, năm và tỉ lệ đếm theo. Bố cục riêng: Bản đồ chính, tiêu đề góc; 9:16 nhãn dưới tuyến, chừa khoảng dưới bản đồ.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/empire-territory-timelapse/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 61); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
