# Sơ đồ đám mây đẳng cự (`system-arch-iso`)

- Nhóm: 03 AI & công nghệ · Tên gốc: Isometric Cloud Diagram · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Thiết kế hệ thống, hạ tầng đám mây, hậu kiểm sự cố.

## Tổng quan hình ảnh

Bản đồ kiến trúc hệ thống kiểu ByteByteGo trên giấy trắng: bắt đầu bằng bản đồ đầy đủ dễ đọc, theo một request qua vài chi tiết phóng to, rồi về cùng bản đồ để thấy việc nào biến mất; demo theo hai lượt đọc cùng hồ sơ người dùng.

## Ngữ pháp chuyển động

24 giây 30fps, 5 shot: bản đồ đầy đủ trace Client→NGINX→API 2→Redis, xem trước miss; cắt cận load balancer, theo GET /users/42 nhánh giữa, mờ hai mũi tên kia; API 2 đối diện hai kho, lớp cache tách khi miss, đường database chỉ kích hoạt sau khi miss trả về, đĩa nâng khi hồ sơ về; push cận ghi cache, icon hồ sơ bay vào Redis, đóng stack đánh dấu cached; về bản đồ, lượt hai hit Redis, mũi tên đảo về client, nhánh database nằm im.

## Chữ & màu

Dải tiêu đề đen #050505, rule mint #71E1BE 16px, sans đậm; mũi tên mảnh tối, outline chấm nhóm API; Redis stack đỏ 3 lớp, PostgreSQL trụ xanh, viền vàng #EED48B cho công nghệ; xanh đi ra, đỏ miss, xanh lá response, luôn kèm chữ trạng thái; nhạc editorial_pulse, click/ping/chime theo gói tin.

## Cấu trúc cảnh

Bản đồ → load balancer → miss cache/database → ghi cache → hit lượt hai. Phần cứng chiếu góc khối đẳng cự orthographic vào Canvas, bóng tiếp xúc ở lại board khi tách; tên dịch vụ ngang ngoài khối.

## Hợp chủ đề nào

Hợp: công nghệ/AI, khoa học đời sống. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, NHÃN (đề xuất: nút sơ đồ). Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D screen-space + Three.js orthographic chiếu khối server/kho; gói tin theo arc length, seek tái lập chính xác. Độ khó 4/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `infographic` · Bảng màu [nền, chính, nhấn]: #FFFFFF, #71E1BE, #050505 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Gói tin chạy theo mũi tên, chi tiết phóng to tách lớp, về bản đồ toàn cảnh so sánh.
- Bố cục riêng: Dải tiêu đề cố định trên, dòng chảy trái→phải; dọc xếp client/balancer trên, kho cạnh nhau.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; mẫu hoá infographic sơ đồ nút-mũi tên, khối đẳng cự là nâng cấp sau.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/system-arch-iso/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `system-arch-iso`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
