# stickman-a8 — Màu gouache kiểu Ghibli (A8 Studio Ghibli Gouache)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Nền gouache có texture cọ khô, khối màu giàu, bóng cứng có hướng; nhân vật cel phẳng: mặt tròn ngà nhạt, hai mắt chấm đen, miệng một nét, thân/tay chân nét đen mảnh. Tiền–trung–hậu cảnh rõ lớp, gió làm sống cảnh (mái bạt, phong bì, vạt áo).

## Ngữ pháp chuyển động
Hành động theo chuỗi kích hoạt → phát lực → tiếp xúc → kết quả → thu thế; môi trường phản ứng cùng nhân vật (gió cuốn thư rồi tay với bắt). Nối clip bằng khung cuối đạt chuẩn làm first-frame; tránh cắt cứng giữa clip 15 giây khi tương tác hai mặt phẳng.

## Chữ & màu
Chữ không thuộc cảnh gốc; phụ đề hậu kỳ. Màu: trời/biển xanh sâu, mây trắng lớn, tường đá nắng ấm; mưa/đêm/nội thất có bảng riêng.

## Cấu trúc cảnh
Việc nhỏ đời thường thành phiêu lưu: nhiệm vụ → biến cố môi trường → đuổi/bắt/xử lý → lắng lại. Prompt 4 khối: nhân vật → nét/cảnh → vị trí/tiếp xúc → hành động/camera.

## Hợp chủ đề nào
- địa lý/lịch sử VN: hợp
- khoa học đời sống: hợp
- công nghệ/AI: không ưu tiên
- kinh tế/tài chính: không ưu tiên
- số liệu gây sốc: không ưu tiên
Hợp hành trình địa lý VN, đời sống lao động, ngụ ngôn nhẹ; không hợp số liệu/công nghệ khô.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `BỐI CẢNH: địa danh/cảnh vẽ` (đề xuất bổ sung)
- `ĐẠO CỤ: vật bị gió/môi trường tác động` (đề xuất bổ sung)
- `HÀNH ĐỘNG: chuỗi tiếp xúc` (đề xuất bổ sung)

## Ghi chú triển khai
Vẽ code Canvas không đạt chất gouache vẽ tay: chỉ rút gọn thành phông phẳng xanh trời sẽ mất nhận diện. Nguồn gốc Model Engine (Flow, nạp ảnh mẫu dạng Ingredients để giữ xương nét mảnh); cần mô hình tạo hình/asset tranh vẽ sẵn.
Độ khó mẫu hoá: 5/5 · Công nghệ: Mô hình tạo hình (video model) / asset tranh

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #7FB2D9, #1D2433, #E4572E
- Chuyển động biến thể: gió/môi trường tác động đạo cụ, nhân vật đuổi theo
- Bố cục: phông trời mây lớn, lớp cảnh sâu
- Khả thi preset nhanh: không — Chất gouache texture cọ và cảnh vẽ tay là cốt lõi; Canvas phẳng không tái tạo trung thực, cần mô hình tạo hình.

## Trạng thái sẵn sàng
Chưa có mẫu; không preset hoá trung thực bằng code thuần.

## Nguồn đã đọc
- README mục A8
- references/a8-production-guide.md
- Chưa đọc/không kiểm chứng: Chưa đọc: a8-summer-two-roles-prompts.md, ảnh mẫu coastal-courier/mountain-workshop, MP4 mẫu. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `tranh-ve`, biến thể hình `gouache`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/stickman-a8.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: hạt giấy/vệt cọ/lớp cảnh xấp xỉ painterly, không phải asset sinh ảnh gốc — muốn chất gốc vẫn cần mô hình tạo hình; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
