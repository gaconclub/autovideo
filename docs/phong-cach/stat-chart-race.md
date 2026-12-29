# Đua biểu đồ cột theo thời gian (`stat-chart-race`)

- Nhóm: 03 AI & công nghệ · Tên gốc: Animated Bar Chart Race · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid` · Trạng thái catalog: `da-co-mau` · Mẫu tương đương: `bieu-do`
- Dùng khi (catalog): Xếp hạng dài hạn, mức độ phổ biến công nghệ theo thời gian.

## Tổng quan hình ảnh

Đua biểu đồ cột kiểu Data Is Beautiful: camera khoá, đường zero và thang phần trăm cố định, mỗi nguyên nhân một màu và một pictogram vẽ tay đi cùng đầu cột; nền trắng, câu hỏi ba màu, sticker năm xanh, sọ đường đội hoa cúc vạn thọ quay 3D nông orthographic.

## Ngữ pháp chuyển động

24 giây 30fps: mỗi nhịp 1,5 giây tiến một mẫu có ngày, nội suy tỉ lệ, vượt hạng theo chiều dọc được ease, con trỏ tick trên nền cyber_grid; timeline mở rộng lịch sử gần, mỗi mẫu một khoảng đều, khoảng năm ngắn dần cuối; giữ 2026 từ 22,5–24s. Dải tối dưới là cách đọc thứ hai: băng màu xếp cố định theo thời gian, con trỏ phát sáng tách quá khứ khỏi preview mờ.

## Chữ & màu

Trắng, mỗi chuỗi một màu riêng, chữ sống trong safe area; ngang cột trái câu hỏi phải, dọc minh hoạ/câu hỏi/năm trên plot đầy rộng. Dữ liệu demo là tỉ lệ mô phỏng mười nguyên nhân, không có thẩm quyền lịch sử/y tế.

## Cấu trúc cảnh

Đua xếp hạng qua các mẫu năm, ngôi đầu đổi chủ; giữ khung cuối. Adapt: cột samples khớp causes, chuẩn hoá 100% mỗi mẫu, đăng số thật phải kiểm mẫu số và trích nguồn trên khung.

## Hợp chủ đề nào

Hợp: số liệu gây sốc, kinh tế/tài chính, địa lý/lịch sử VN, khoa học đời sống, công nghệ/AI. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, CỘT, SỐ, ĐƠN VỊ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D nội suy mẫu theo thời gian + xếp hạng lại mỗi frame; pictogram tuỳ chọn. Độ khó 2/5; catalog ghi da-co-mau tương đương bieu-do.

## Preset đề xuất mẫu hoá

- Họ mẫu: `bieu-do` · Bảng màu [nền, chính, nhấn]: #FFFFFF, #2563EB, #111827 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Nội suy giữa các mẫu năm, cột vượt nhau ease dọc, con trỏ thời gian tick.
- Bố cục riêng: Plot cột chính, câu hỏi/năm một phía; dải tối dưới cho băng tỉ lệ.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Đã có họ bieu-do; cần biến thể đua theo năm với mẫu nhiều kỳ.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/stat-chart-race/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `stat-chart-race`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
