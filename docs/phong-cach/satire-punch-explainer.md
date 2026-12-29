# Giải thích châm biếm đấm mạnh (`satire-punch-explainer`)

- Nhóm: 02 Shorts viral & đếm ngược · Tên gốc: Satire Punch Explainer · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Chủ đề khoa học hài hước, thói quen học tập, mẹo năng suất đáng ngờ.

## Tổng quan hình ảnh

Sân khấu kiểu @theangryexplainer: đường marker cyan bao trang đen, học sinh xanh đội mũ ngược đưa ý tồi, thầy cam nhận reaction shot; đầu rất to, chi mảnh, đạo cụ đọc được bằng silhouette, sáng ấm sau hành động (nguồn không cho hex đầy đủ, bảng màu đề xuất từ mô tả).

## Ngữ pháp chuyển động

24 giây 30fps, nhịp đấm: laptop rung tách hai mặt, học sinh bịt tai; punch-in công tắc, ngón tay chạm 3,2s quạt dừng dần; domino orthographic chạy xanh→đỏ mỗi cú đổ cách 12 frame; mỗi hậu quả một ô nhịp nhạc (chip đổ mồ hôi thành vỏ ốc sên, laptop chết, đồng hồ nhiệt nứt kính); 4 panel truyện quanh phán quyết Hot/Slow/Dead cách hai xung; về bố cục mở, thầy nhìn chằm chằm, học sinh giơ ngón cái với laptop im lặng.

## Chữ & màu

Chữ phấn trắng cho setup, từ màu lớn nhất dành cho câu đùa; xanh = tự tin của học sinh, đỏ ngắt; chữ vẽ path đầu tròn, baseline lệch, bong bóng thoại nhỏ, số đếm trên tab giấy xé; nhạc editorial_pulse.

## Cấu trúc cảnh

0–2,4 laptop rung; 2,4–5,6 công tắc; 5,6–8,8 sáu domino; 8,8–18,4 hậu quả theo ô nhịp; 18,4–20,8 phán quyết; 20,8–24 reaction chốt.

## Hợp chủ đề nào

Hợp: khoa học đời sống, công nghệ/AI. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, HÌNH, THẺ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Three.js chiếu khối bản lề/domino, Canvas vẽ mực nhân vật; mọi pose/camera là hàm của t. Asset nhân vật/đạo cụ vẽ riêng. Độ khó 5/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `nguoi-que` · Bảng màu [nền, chính, nhấn]: #000000, #22D3EE, #F97316 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Reaction shot, punch-in đạo cụ, domino đổ nhịp đều, panel phán quyết đập theo xung.
- Bố cục riêng: Hai nhân vật hai phía bàn (dọc: bàn tiền cảnh, domino nghiêng lên trang), chữ phấn trên.
- Khả thi mẫu hoá: không — Diễn xuất hai nhân vật đầu to, đạo cụ và gag theo khung hình riêng từng chủ đề; preset người que chỉ giữ được một phần.

## Trạng thái sẵn sàng

Chưa có mẫu; nguoi-que hiện có là họ gần nhất nhưng chưa có diễn xuất hai nhân vật.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/satire-punch-explainer/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `satire-punch-explainer`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `nhan-vat-bong`, biến thể hình `cham-biem`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/satire-punch-explainer.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: nhân vật phẳng/bóng vẽ code thay asset diễn xuất vẽ riêng gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
