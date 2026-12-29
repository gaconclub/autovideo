# Trực quan hóa thuật toán (`algorithm-manim-canvas`)

- Nhóm: 03 AI & công nghệ · Tên gốc: Animated Algorithm Visualizer · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `minimal_pad` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Đường đi ngắn nhất, so sánh thuật toán tìm kiếm.

## Tổng quan hình ảnh

Hai sóng tìm kiếm đua trên bản đồ thành phố kiểu Reducible: đường mảnh lavender trên nền tím hạt rơi vào đá phiến sâu, kênh tối giữa hai bờ, camera trên cao để so hai cây cầu; chữ serif lớn, dấu vàng phát sáng (nguồn không cho hex, bảng màu đề xuất).

## Ngữ pháp chuyển động

24 giây 30fps: tuyến vàng qua cầu dưới, tách hai vệt rồi rút về S; mỗi thuật toán settle một node mỗi 5 frame, Dijkstra lan bờ gần, A* vươn tới G; A* dừng 39 visit, tuyến sáng lên trong lúc Dijkstra đi tiếp tới 80; thành phố lùi, hai đường trùng nhau, phố trở lại, 12 chi phí cạnh hiện lần lượt. Đường viền chuyển động theo node đã settle, nét đứt tới G là ước lượng thẳng.

## Chữ & màu

Periwinkle cho Dijkstra, vàng chanh cho A*, vòng rỗng sáng = node trong hàng đợi, điểm đầy = đã thăm; số trên đường là chi phí; nhạc minimal_pad. Dijkstra xếp theo g, A* theo g+h, h là khoảng cách thẳng chia 18.

## Cấu trúc cảnh

Tuyến mẫu → đua settle node → A* xong trước → so chi phí: cả hai 72, A* thăm ít hơn 41 node. Cùng toạ độ/trọng số hai khổ; ngang hai bản đồ cạnh nhau, dọc xếp chồng, cùng nhịp mở rộng.

## Hợp chủ đề nào

Hợp: công nghệ/AI, khoa học đời sống, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, SỐ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D: đồ thị thành phố, Dijkstra/A* thật chạy theo frame, đường viền sóng, đếm visit. Độ khó 3/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `infographic` · Bảng màu [nền, chính, nhấn]: #2A2440, #B8B5E8, #FDE74C (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Sóng settle từng node nhịp đều, tuyến thắng sáng lên, đếm visit chạy song song.
- Bố cục riêng: Hai bản đồ cạnh nhau (dọc xếp chồng), công thức cạnh tiêu đề mỗi phía.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; mẫu hoá infographic đồ thị đua thuật toán, dữ liệu cạnh cần trường riêng.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/algorithm-manim-canvas/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `algorithm-manim-canvas`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
