# Đối đầu chi phí SaaS và mã nguồn mở (`api-cost-showdown`)

- Nhóm: 03 AI & công nghệ · Tên gốc: SaaS vs. Open-Source Cost Breakdown · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Kiểm toán ngân sách phần mềm, đánh giá hệ thống tự host.

## Tổng quan hình ảnh

Hoá đơn răng cưa xoè thành bốn hoá đơn; mỗi lần thay thế mã vạch tách theo đường may tam giác, sọc in vẫn dính trên giấy rơi, vật thay thế hiện đúng chỗ hoá đơn cũ; đào theo phí cũ, mint theo tiết kiệm năm (nguồn không cho hex, bảng màu đề xuất).

## Ngữ pháp chuyển động

6 shot × 3,33 giây: mở stack mẫu $420/tháng $5.040/năm; từng mục bị xé thay thế, số dư chạy và tổng năm tiêu thụ cùng sổ: diagram $60→$720, automation $120→$2.160, data store $140→$3.840, dashboard $100→$5.040; đối chiếu bốn mục. Cắt giấy + cyber_grid cue mỗi chuyển giao.

## Chữ & màu

Giấy hoá đơn, đào/mint phân vai cũ/mới; glyph thay thế là hình học canvas, việc và tên dự án typeset trên làn sổ. Ví dụ giả định đội tự vận hành được; hosting/tích hợp/lao động là chi phí riêng.

## Cấu trúc cảnh

Excalidraw, Huginn, lowdb, Chart.js thay bốn thuê bao; đổi phí trong ITEMS cùng lúc, khớp headline/lời dẫn tổng mới; giấy phép từng dự án có link nguồn.

## Hợp chủ đề nào

Hợp: kinh tế/tài chính, công nghệ/AI, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, CỘT, SỐ, ĐƠN VỊ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D hoá đơn xé đường may tam giác, glyph thay thế, đếm tích luỹ. Độ khó 2/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `hoa-don` · Bảng màu [nền, chính, nhấn]: #FFF3E0, #FB923C, #34D399 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Hoá đơn xé theo đường may, vật thay thế hiện tại chỗ, tổng tiết kiệm nhảy bậc.
- Bố cục riêng: Hoá đơn xoè một phía, làn sổ/số dư phía kia.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; họ hoa-don biến thể thay thế từng khoản mẫu hoá nhanh.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/api-cost-showdown/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `api-cost-showdown`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
