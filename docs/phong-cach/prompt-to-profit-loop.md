# Bánh đà nội dung đa kênh (`prompt-to-profit-loop`)

- Nhóm: 03 AI & công nghệ · Tên gốc: Multi-Channel Content Flywheel · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Tái sử dụng nội dung, ra mắt bản tin.

## Tổng quan hình ảnh

Ý tưởng nguồn là chồng năm phiến khắc; mặt trên vàng thành màu gói chuyển động; mỗi đích giữ silhouette riêng khi kéo xa, video dài và short phân biệt được cả ở cỡ thumbnail quỹ đạo (nguồn không cho hex, bảng màu đề xuất).

## Ngữ pháp chuyển động

6 shot × 3,33 giây: vòng ripple lan từ trụ đẳng cự; monitor rộng nối khung phone cao, tách nguồn thành YouTube/Shorts; bốn dấu reply nối viết xuống màn hình thành thread X; phong bì giao gói tới kho sản phẩm, xuất bản thư/workbook; năm glyph kênh quanh trụ, tổng impression ấn bản đầu; ống dẫn đảo chiều, gói trở về trụ, câu hỏi độc giả nuôi ấn bản sau. Iris đánh dấu đổi ấn bản.

## Chữ & màu

Vàng cho gói/trụ, glyph kênh silhouette riêng; dọc khoá biên tập dưới trường quang; nhạc editorial_pulse giữ nhịp.

## Cấu trúc cảnh

Ấn bản đầu 12.000 impression (YouTube 3.600, Shorts 5.200, X 1.800, newsletter 950, product 450), ấn bản hai +18% thành 14.160, tích luỹ 26.160; impression có thể trùng người giữa kênh. Thay EDITIONS/feedback, thêm kênh phải khớp silhouette icon.

## Hợp chủ đề nào

Hợp: công nghệ/AI, kinh tế/tài chính, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, SỐ, CỘT. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D đẳng cự: trụ phiến, ống nối, gói chạy hai chiều, glyph kênh, đếm tích luỹ. Độ khó 3/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `infographic` · Bảng màu [nền, chính, nhấn]: #141B2E, #F5C518, #38BDF8 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Gói chạy từ trụ ra kênh rồi đảo chiều trở về, đếm tích luỹ qua ấn bản.
- Bố cục riêng: Trụ trung tâm, glyph kênh quanh quỹ đạo, khoá số một phía.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; mẫu hoá infographic bánh đà một nguồn nhiều kênh.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/prompt-to-profit-loop/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `prompt-to-profit-loop`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
