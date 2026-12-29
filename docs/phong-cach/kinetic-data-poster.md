# Áp phích dữ liệu động (`kinetic-data-poster`)

- Nhóm: 03 AI & công nghệ · Tên gốc: Kinetic Data Poster · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Ra mắt xe điện và phần cứng, kết quả kinh doanh theo quý.

## Tổng quan hình ảnh

Áp phích dữ liệu kiểu Visual Capitalist: headline trắng condensed trên chủ thể vàng, takeaway khoá trong dải đen; sedan đỏ vẽ tay, nhà máy bạc lạnh, núi gỉ sét, trời tím lốm đốm, bóng mực cứng và mặt màu lớn (nguồn không cho hex, bảng màu đề xuất).

## Ngữ pháp chuyển động

24 giây, 5 poster: push qua địa cầu quay/mái solar, sedan vào làn gần; 4 cột mọc từ zero chung, quý cao nhất mực vàng; đĩa scale theo diện tích giao xe, nhãn nhóm nhỏ ngoài đĩa; tổng năm so bốn lần Q4, cột giả định gạch chéo, vạch hai triệu; nhịp giao xe quy ra giây mỗi xe, kim đồng hồ quét sau xe. Cắt trên vệt vạch đường lao.

## Chữ & màu

Trắng/vàng/đen phân cấp poster, đỏ sedan, bạc nhà máy; nhà máy/địa cầu chiếu Three.js rồi sơn mặt lên canvas, dolly artwork độc lập với chữ; nhạc cyber_grid + data_tick, chuông cuối 30fps.

## Cấu trúc cảnh

Tesla 2023: Q1–Q4 giao xe từ IR Tesla, run-rate giả định 4 quý như nhau, khoảng chốt = giây trong 365 ngày chia 1.808.581 xe.

## Hợp chủ đề nào

Hợp: số liệu gây sốc, kinh tế/tài chính, công nghệ/AI. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, CỘT, SỐ, ĐƠN VỊ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas poster + cột/đĩa + minh hoạ vẽ tay; Three.js chỉ chiếu nhà máy/địa cầu, bản rút gọn bỏ 3D. Độ khó 4/5, rút gọn 3/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `bieu-do` · Bảng màu [nền, chính, nhấn]: #3B2E5A, #F5C518, #DC2626 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Poster nối poster, cột mọc từ zero, đĩa scale diện tích, kim đồng hồ quét.
- Bố cục riêng: Headline trên, minh hoạ giữa, dải takeaway đen khoá đáy; dọc xếp ba tầng.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; họ bieu-do biến thể poster số liệu mẫu hoá được.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/kinetic-data-poster/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `kinetic-data-poster`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
