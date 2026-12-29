# Bản đồ địa chính trị 3D (`geopolitics-chokepoint`)

- Tên gốc: 3D Geopolitical Map & Globe · Nhóm: kinh-doanh-ban-do · Số catalog: 55 · Benchmark: @johnnyharris (6.4M) · Nhạc catalog: docu_drone
- Mô tả catalog: Zoom vào điểm nghẽn hàng hải quyết định dòng dầu khí của thế giới. Dùng khi: Tài liệu địa chính trị thương mại biển, chuỗi dầu và LNG.

## Tổng quan hình ảnh
Đất giấy ochre dập nổi #DBC39A, biển đá phiến #0B2531; vàng #FFDA36 tàu dầu ra, cyan #71E9ED tàu vào/quét radar, đỏ #FF4A32 ghim và vòng đo; giấy kem #F4EBD4 cho phiếu số liệu.

## Ngữ pháp chuyển động
4 cảnh/24 giây một cú lao liên tục: xoay địa cầu, gạch chân xong mới lao → nghiêng trên bán đảo, 44 tàu theo spline hai chiều → chậm lại, thước cặp khép giữa tàu → kéo rộng, một tuyến tách ba nhánh, số liệu chốt. Khoảng cách máy quay nội suy logarit.

## Chữ & màu
Số lớn đọc trước, ghim đỏ dẫn mắt; phiếu giấy ghi độ rộng tối thiểu và nguồn/năm. Chữ luôn trong vùng an toàn, bản đồ xoay dưới chữ.
Bảng màu preset [nền, chính, nhấn]: #0B2531, #DBC39A, #FF4A32.

## Cấu trúc cảnh
Con số sốc + ghim → hai làn giao thông → đo độ hẹp → hệ quả toàn cầu (tỉ lệ + sản lượng/ngày).

## Hợp chủ đề nào
địa lý/lịch sử VN; kinh tế/tài chính; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, ĐỀ XUẤT: TUYẾN (hướng | tỉ lệ).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js (một mesh bản đồ) + shader. Cần polygon đất + relief; mẫu hoá dùng ban-do-vox mở rộng zoom vùng + tàu chấm chạy hai làn + thước đo. Số liệu phải ghi nguồn/năm như bản gốc (EIA). Độ khó 3/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Lao zoom logarit từ toàn cảnh xuống điểm nghẽn, tàu chạy hai làn ngược màu, thước cặp khép, tuyến tách nhánh. Bố cục riêng: Địa cầu/bản đồ lệch một phía, số lớn phía kia; 9:16 tiêu đề trên, phiếu số trên điểm nghẽn.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/geopolitics-chokepoint/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 55); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
