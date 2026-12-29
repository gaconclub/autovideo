# Câu đố đếm ngược 5 giây (`quiz-countdown-hook`)

- Nhóm: 02 Shorts viral & đếm ngược · Tên gốc: 5-Second Brain-Teaser Quiz Reel · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Đố vui tư duy, khởi động lớp học, Shorts tương tác.

## Tổng quan hình ảnh

Mô hình giấy kem gấp được giữ dễ đọc trên mặt đồng hồ đếm giờ tím; emerald xuất hiện khi dấu đáp án mở (nguồn không cho hex, bảng màu đề xuất từ mô tả).

## Ngữ pháp chuyển động

5 nhịp × 4 giây: gấp thử, chọn đáp án, chạy đua đồng hồ, phá dấu, mở gấp chứng minh. Gấp/mở dùng chuyển động gương nhau để người xem tự dựng lại kết quả; đếm ngược đúng 5 giây thật trải qua shot hai và ba.

## Chữ & màu

Giấy kem, dial tím, emerald cho đáp án đúng; câu hỏi có dải riêng ở khổ dọc; 4 cue phụ đề là lời dẫn; Foley trên nền cyber_grid.

## Cấu trúc cảnh

0–4 gấp; 4–8 chọn; 8–12 đếm ngược; 12–16 phá dấu; 16–20 mở chứng minh. Sửa số lần gấp/chứng minh/lựa chọn cùng nhau; lỗ đục tránh mọi nếp gấp; 91% là poll giả phải thay số thật khi đăng.

## Hợp chủ đề nào

Hợp: khoa học đời sống, số liệu gây sốc, địa lý/lịch sử VN, công nghệ/AI. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, SỐ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D: mô hình giấy gấp (hình học phẳng), dial đếm ngược, thẻ đáp án, dấu niêm phong. Độ khó 2/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `cau-do` · Bảng màu [nền, chính, nhấn]: #3B2E7A, #FFF6E5, #10B981 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Gấp/mở gương nhau, dial đếm ngược 5s, dấu đáp án bung emerald.
- Bố cục riêng: Mô hình giấy giữa, dial + đáp án hai bên (dọc xếp chồng), dải câu hỏi riêng.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; họ cau-do mẫu hoá nhanh, dùng mọi chủ đề đố vui.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/quiz-countdown-hook/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `quiz-countdown-hook`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
