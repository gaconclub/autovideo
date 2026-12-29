# Đường chân trời commit 3D (`github-3d-skyline`)

- Nhóm: 01 Sản phẩm & ứng dụng · Tên gốc: Commit Skyline · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Thông báo repo mã nguồn mở, tổng kết năm của lập trình viên.

## Tổng quan hình ảnh

Heatmap đóng góp GitHub thành thành phố 3D 16×7 = 112 toà tháp commit phát sáng trên bệ đá phiến đêm #060D14, sương mũ; mỗi tháp có nắp neon, chiều cao gieo hạt xác định createRng(20261204).

## Ngữ pháp chuyển động

4 hồi × 5 giây, cắt flash mint: tháp spring mọc sóng trái→phải theo tuần/ngày; drone bay thấp y=2,65 dọc đại lộ ngọc lục bảo, 2 callout leader-line bám tháp mốc; tháp (13,3) hoá vàng #FACC15 vọt 4× (1,65→6,60m) kèm vòng sóng mặt đất và đếm sao 0→30.000; pull-back toàn cảnh dưới cửa sổ terminal git clone.

## Chữ & màu

Ngọc lục bảo #10B981, mint #34D399, vàng viral #FACC15, chữ băng #E2E8F0 monospace; phụ đề terminal_cli; nhạc cyber_grid.

## Cấu trúc cảnh

0–5s skyline mọc; 5–10s drone fly-through + PR #412/#508; 10–15s cột vàng 4× + 30.000 sao + #1 Trending; 15–20s lockup terminal git clone/npx.

## Hợp chủ đề nào

Hợp: công nghệ/AI, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, CỘT, SỐ, THẺ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Three.js instanced towers 4 mức cường độ, fog, PointLight vàng, RingGeometry sóng; callout chiếu three.project(). Dữ liệu cột map thẳng sang CỘT. Độ khó 4/5; bản 2D đẳng cự rút gọn khả thi.

## Preset đề xuất mẫu hoá

- Họ mẫu: `bieu-do` · Bảng màu [nền, chính, nhấn]: #060D14, #10B981, #FACC15 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Cột mọc sóng theo thời gian, camera bay dọc hàng cột, cột thắng cuộc vọt cao + vòng sóng.
- Bố cục riêng: Lưới cột chiếm nửa dưới, headline/terminal ở trên, callout hai làn tránh nhau.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu 3D; họ bieu-do hiện có là nền để làm biến thể cột đẳng cự.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/github-3d-skyline/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `github-3d-skyline`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
