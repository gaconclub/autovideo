# stickman-b7 — Sân khấu pixel (B7 Pixel Theater)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Pixel art sắc nét không mờ: nhân vật que trắng nét mảnh, đầu tròn trắng, mặt đen đơn giản, 1–2 phụ kiện nghề nghiệp nhỏ. Canvas logic thấp (320×180 phóng nguyên 6×; dọc 180×320), dithering tiết chế, bảng màu theo cảnh.

## Ngữ pháp chuyển động
Game-like: lựa chọn → hệ quả; reach/hesitate/offer/turn/recoil/press rõ nhân quả, đi profile chân bám đất, cận vật điều khiển rồi trả về hệ quả. Kết reflective: trời chạng vạng + chữ typewriter + tiếng phím.

## Chữ & màu
Chữ bitmap 7 hàng, kem #fff0cc, nhấn teal #71c4c0, bóng lệch (1,1); phụ đề một dòng giới hạn bề rộng, dọc tối đa ~65% khung. Font Latin đóng gói không đủ tiếng Việt — cần glyph map/font pixel có dấu.

## Cấu trúc cảnh
Mục tiêu nhìn thấy → chướng ngại leo thang → payoff/đổi trạng thái → kết suy ngẫm. Gốc vẽ hoàn toàn bằng code (primitives Python/Pillow), cấm thay bằng mô hình sinh ảnh.

## Hợp chủ đề nào
- địa lý/lịch sử VN: không ưu tiên
- khoa học đời sống: hợp
- công nghệ/AI: hợp
- kinh tế/tài chính: hợp
- số liệu gây sốc: hợp
Hợp lựa chọn/hệ quả, tài chính kiểu game, công nghệ, số liệu dạng tài nguyên; lịch sử hợp kiểu màn chơi.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `LỰA CHỌN: A/B/C` (đề xuất bổ sung)
- `HỆ QUẢ: trạng thái đổi` (đề xuất bổ sung)
- `KẾT: câu suy ngẫm typewriter` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas khả thi tốt: vẽ ở độ phân giải logic thấp, phóng nearest-neighbor, nhân vật que trắng + phụ kiện; việc chính là font pixel tiếng Việt và kho cảnh pixel.
Độ khó mẫu hoá: 2/5 · Công nghệ: Canvas 2D pixel (nearest-neighbor)

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #1B2A4A, #FFFFFF, #71C4C0
- Chuyển động biến thể: lựa chọn–hệ quả kiểu game, kết typewriter
- Bố cục: sân khấu pixel 320×180 phóng nguyên, phụ kiện nghề
- Khả thi preset nhanh: có — Gốc là code thuần; pixel grid + nhân vật trắng tái tạo trực tiếp bằng Canvas.

## Trạng thái sẵn sàng
Chưa có mẫu; preset hoá được, cần font pixel Việt.

## Nguồn đã đọc
- README mục B7
- references/b7-pixel-theater.md
- Chưa đọc/không kiểm chứng: Chưa đọc: b7-native-portrait.md, b7-review.md, MP4 mẫu Paths/Fast Forward, scripts/b7_pixel_primitives.py. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
