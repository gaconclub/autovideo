# Vật lý 3D trực quan (`intuitive-3d-physics`)

- Nhóm: 03 AI & công nghệ · Tên gốc: Intuitive 3D Physics · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Transistor và mạch điện, điện tích và trường điện.

## Tổng quan hình ảnh

Mạch lơ lửng trong không gian đen kiểu Eugene Khutoryansky: giảm điều khiển xanh thì mũi tên đỏ biến mất dù điện áp pin giữ nguyên; cắt qua transistor xanh lộ lý do. Dải vàng đánh bóng, ký hiệu cobalt, pin trụ sọc, highlight hẹp trên thân mũi tên.

## Ngữ pháp chuyển động

24 giây 30fps, camera orbit chậm orthographic ba phần tư bậc thang: trace vòng dẫn, hạ điện áp cổng tới khi dòng máng dừng; phóng MOSFET, tách cổng/lớp cách điện khỏi silicon; nâng điện áp cổng, trường hút electron về bề mặt; theo kênh source→drain, so trôi electron với dòng quy ước; về cùng điện áp nguồn, nâng điều khiển, dòng máng tăng. Khoảng cách/tốc độ/cường độ trường là định tính.

## Chữ & màu

Mũi tên đỏ = dòng quy ước, mũi tên hai đầu xanh = điện áp pin, vector xanh từ cổng dương về silicon, electron xanh trôi ngược đỏ; nhãn italic ngắn cạnh vật, chữ giải thích xám nhạt trên đen; nhạc cyber_grid lặng, click mềm khi đổi điều khiển.

## Cấu trúc cảnh

Vòng dẫn tắt → phóng transistor → trường hút electron → kênh dẫn → bật lại mạnh hơn. Nguồn phải, cổng trái; dọc kéo dài nhánh đứng, giải thích trên thiết bị.

## Hợp chủ đề nào

Hợp: khoa học đời sống, công nghệ/AI. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Three.js orthographic, vật liệu kim loại/mũi tên vector, hạt electron. Asset mạch dựng riêng. Độ khó 5/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `lai-kep` · Bảng màu [nền, chính, nhấn]: #000000, #2563EB, #EF4444 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Orbit chậm, tách lớp linh kiện, hạt electron trôi ngược mũi tên dòng.
- Bố cục riêng: Thiết bị giữa khung đen, nguồn phải cổng trái, nhãn italic cạnh vật.
- Khả thi mẫu hoá: không — Mạch/transistor 3D cắt lớp với trường điện và electron là mô hình vật lý riêng từng bài.

## Trạng thái sẵn sàng

Chưa có mẫu; hoãn, chỉ dựng riêng cho bài vật lý/điện tử.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/intuitive-3d-physics/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `intuitive-3d-physics`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `cat-lop-ky-thuat`, biến thể hình `transistor`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/intuitive-3d-physics.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: sơ đồ cắt lớp/quỹ đạo vẽ code thay mô hình 3D chi tiết gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
