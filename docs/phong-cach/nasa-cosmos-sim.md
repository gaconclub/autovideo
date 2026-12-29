# Mô phỏng quỹ đạo khoa học (`nasa-cosmos-sim`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Scientific Orbital & Space Simulation · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `docu_drone`
- Mô tả catalog: Mô phỏng ánh sáng quanh hố đen và đài quan sát không gian chuẩn khoa học. Dùng khi: Đài quan sát không gian, dòng chảy sao

## Tổng quan hình ảnh
Trời trung tính #060606, bóng đen tuyệt đối, hoàng hôn Trái Đất #1B1C30, bụi thiên hà #80604E; outflow tím #9991B8/#E1D6E7; đĩa đỏ sẫm ngoài, filament #F67720/#F9D972/#FDF8B1 tự phát sáng.

## Ngữ pháp chuyển động
5 cảnh: bám kính vòng cung tới khẩu độ mở, hai cánh mặt trời trong khung (0–4s), cắt vào outflow hạt tracer qua khung (4–9s), đẩy về đĩa góc nhìn 5°→11° trên mặt phẳng (9–14s), trên bóng theo mặt xa đĩa qua vòng trong mỏng, dải đen giữa hai cung (14–19s), đảo từ trong hốc đĩa roll về trường sao (19–24s).
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Helvetica/Arial mixed-case, một chủ thể + một dòng đọc ngắn, mờ trước cắt; 10s cuối sạch chữ; ?nocap=1 bản sạch.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Quan sát → hiện tượng → đĩa xa → ánh sáng quấn → bên trong: leo dần độ trừu tượng.

## Hợp chủ đề nào
khoa học đời sống; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN-CHI-TIẾT (đề xuất), SỐ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL + bảng quỹ đạo Schwarzschild trong shader. Asset: mesh kính, shader tra bảng 2 lần cắt mặt phẳng xích đạo, hạt gieo hạt. Độ khó 5/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `chu-dong`; bảng màu [nền #060606, chính #F67720, nhấn #F9D972]; chuyển động riêng: Đĩa elip + cung trên quấn bóng đen 2D, hạt tracer, chữ mờ dần rồi biến mất. Bố cục riêng: Đĩa tràn góc khung, chữ vùng an toàn một dòng.
Khả thi mẫu hoá nhanh: không — Shader quỹ đạo ánh sáng chuẩn khoa học là cốt lõi, không mẫu hoá nhanh trung thực.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa sẵn sàng mẫu hoá nhanh trung thực — Shader quỹ đạo ánh sáng chuẩn khoa học là cốt lõi, không mẫu hoá nhanh trung thực. Preset bên dưới chỉ là phương án rút gọn để cân nhắc sau. Độ khó mẫu hoá: 5/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/nasa-cosmos-sim/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `nasa-cosmos-sim`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `shader-nen`, biến thể hình `quy-dao`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/nasa-cosmos-sim.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: gradient/hạt/cung cong Canvas thay shader/mesh gốc, không mô phỏng vật lý thật; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
