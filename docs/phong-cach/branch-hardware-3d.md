# Cắt lớp vi mạch 3D (`branch-hardware-3d`)

- Nhóm: 03 AI & công nghệ · Tên gốc: 3D Microchip & Silicon Cutaway · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Kiến trúc CPU và điện tử, mổ xẻ sản phẩm.

## Tổng quan hình ảnh

Từ bộ điều áp quanh socket CPU tới kênh dẫn dưới cổng transistor, cắt cuối lộ bộ xử lý nằm trong máy cầm tay; tham chiếu Branch Education, mô hình/timing gốc. Studio than #1E1E1E, bàn sáng #BEBFBA, PCB xanh rêu, đồng #C77B4E, nhấn vàng #FBEC65/cyan #30D7F4.

## Ngữ pháp chuyển động

24 giây 30fps, 5 cắt × 4,8 giây (144 frame): crane về bo mạch xiên, hai bank sáng lần lượt quanh socket; cắt package board nhỏ, tách lớp board/substrate/die/lid, hạ góc push về die; track điểm chạy dọc đường đồng cong qua via đứng, nhìn xuyên khe tới lớp kim loại giao; arc về mặt cắt transistor phẳng, cổng sáng, kênh mỏng hình thành dưới cách điện, hạt mang điện qua kênh; cắt bàn sáng, giữ linh kiện tách, hạ board/màn hình vào vỏ, nghiêng lên cảnh sáng. Khe/độ dày/hạt phóng đại cho dễ đọc, chuyển động hạt không đo tốc độ electron.

## Chữ & màu

ACES, key ấm, rim lạnh, bóng mềm, phản chiếu studio equirect; pin/bóng hàn/linh kiện nhỏ instanced, vệt PCB/chữ khắc trên mặt tương ứng; nhãn 1–2 tên linh kiện semibold Trebuchet 53px ngang/58px dọc, leader chiếu kết thúc trên chi tiết thật; nhạc editorial_pulse, không rail/logo/title card/letterbox.

## Cấu trúc cảnh

VRM/socket → tách package/die → đường đồng/via → kênh transistor → lắp handheld. Socketed và soldered là hai cách gắn khác nhau, shot cuối ứng dụng khác cùng nguyên lý.

## Hợp chủ đề nào

Hợp: công nghệ/AI, khoa học đời sống, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Three.js mô hình bo mạch/package/transistor/handheld, instancing, shadow map, nhãn leader chiếu. Độ khó 5/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `lai-kep` · Bảng màu [nền, chính, nhấn]: #1E1E1E, #C77B4E, #30D7F4 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Crane/push/arc qua năm thang tỉ lệ, lớp tách nổ, hạt mang điện chạy đường đồng.
- Bố cục riêng: Mô hình macro tràn khung, nhãn leader ngang cạnh chi tiết, dọc nhãn trên/dưới.
- Khả thi mẫu hoá: không — Bo mạch/socket/die/transistor/handheld 3D năm thang tỉ lệ là mô hình phần cứng riêng, không preset hoá chung được.

## Trạng thái sẵn sàng

Chưa có mẫu; hoãn, chỉ dựng riêng cho loạt phần cứng.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/branch-hardware-3d/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `branch-hardware-3d`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `cat-lop-ky-thuat`, biến thể hình `vi-mach`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/branch-hardware-3d.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: sơ đồ cắt lớp/quỹ đạo vẽ code thay mô hình 3D chi tiết gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
