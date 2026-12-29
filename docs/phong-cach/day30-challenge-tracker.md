# Bảng điểm thử thách 30 ngày (`day30-challenge-tracker`)

- Nhóm: 02 Shorts viral & đếm ngược · Tên gốc: 30-Day Experiment Scoreboard · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `bento_warm` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Thử nghiệm nghề tay trái, tổng kết thói quen theo tháng.

## Tổng quan hình ảnh

Giấy kem và phong cảnh in nổi nhận diện người làm; lime là ngày có bán, coral là ngày trống, dấu tick/cross giữ phân biệt không cần màu (nguồn không cho hex, bảng màu đề xuất).

## Ngữ pháp chuyển động

5 nhịp × 4 giây: mở shop, đơn đầu, ngày yên, khách quay lại, ngày 30. Số ngày, ma trận lịch và đường doanh thu cùng một đồng hồ; lịch điền dần theo thời gian thật của thử thách.

## Chữ & màu

Kem, lime/coral; ngang: lịch và sổ cái kề nhau; dọc: lịch 6 cột trên vệt doanh thu; 4 cue phụ đề; nhạc bento_warm.

## Cấu trúc cảnh

0–4 mở shop; 4–8 đơn đầu; 8–12 ngày trống; 12–16 khách quay lại; 16–20 ngày 30. Sửa 30 mục ORDERS và PRICE; headline là doanh thu gộp trước chi phí, log minh hoạ.

## Hợp chủ đề nào

Hợp: kinh tế/tài chính, số liệu gây sốc, khoa học đời sống. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, CỘT, SỐ, ĐƠN VỊ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D: ma trận 30 ô, tick/cross, đường doanh thu tích luỹ. Độ khó 2/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `dong-thoi-gian` · Bảng màu [nền, chính, nhấn]: #FFF6E5, #84CC16, #FB7185 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Ô lịch điền dần theo ngày, đường doanh thu vẽ theo, số tổng cập nhật.
- Bố cục riêng: Lịch một phía sổ cái phía kia; dọc lịch trên đường doanh thu dưới.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; họ dong-thoi-gian dạng lịch 30 ngày mẫu hoá nhanh.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/day30-challenge-tracker/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `day30-challenge-tracker`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
