# stickman-b2 — Vẽ tay nhiều màu (B2 Colorful Hand-Drawn)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Giấy ấm #EFE9DC/#F4EFE4, nét mực mảnh #2B2622 hơi không đều, màu muted sage/terracotta/slate, sàn/bàn gỗ ấm. Nhân vật đầu tròn trắng, mắt chấm, miệng nét ngắn; không khoá một trang phục/mascot.

## Ngữ pháp chuyển động
Pose ổn định, ánh mắt + phản ứng nhỏ, cận vật diễn giải; không cần đi/vẫy liên tục. Reveal neo word cue; tối đa 1 chủ thể chính + 1 đạo cụ/thẻ sạch mỗi nhịp, chừa ≥55% khoảng thở.

## Chữ & màu
Tiêu đề chữ tay đứng; phụ đề sans đậm trên nhãn giấy ngà bo tròn (drawB2CaptionPill), cụm nghĩa ngắn theo timestamp thật, không karaoke/all-caps nhấp nháy.

## Cấu trúc cảnh
Câu chuyện đời thường → ẩn dụ minh hoạ (thuyền giấy trên sông…) → payoff cụ thể. Mỗi truyện tự thiết kế không gian/góc nhìn, không tái dùng phòng–cửa–đồng hồ mẫu.

## Hợp chủ đề nào
- địa lý/lịch sử VN: không ưu tiên
- khoa học đời sống: hợp
- công nghệ/AI: hợp
- kinh tế/tài chính: hợp
- số liệu gây sốc: không ưu tiên
Hợp tâm lý đời thường, giấc ngủ, thói quen, tiền bạc cá nhân; công nghệ hợp khi kể qua hành vi dùng thiết bị.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `BỐI CẢNH: không gian truyện` (đề xuất bổ sung)
- `ĐẠO CỤ: một vật chính` (đề xuất bổ sung)
- `ẨN DỤ: hình minh hoạ` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas khả thi: nhân vật code (gốc có drawB2Stickman) + phông phòng/bàn phẳng ấm; bản gốc tách nền không người (sinh ảnh) khỏi nhân vật code. Cần kho phông ấm; không cần mô hình tạo hình cho bản rút gọn.
Độ khó mẫu hoá: 3/5 · Công nghệ: Canvas 2D + asset nền ấm

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #F4EFE4, #2B2622, #C96F4A
- Chuyển động biến thể: pose ổn định, ánh mắt/phản ứng nhỏ, cận đạo cụ
- Bố cục: phòng/bàn gỗ ấm phẳng, nhãn phụ đề ngà
- Khả thi preset nhanh: có — Nhân vật code + phông phẳng ấm giữ được nhận diện; mất wash màu nước chi tiết.

## Trạng thái sẵn sàng
Chưa có mẫu; preset hoá từ nguoi-que thêm phông ấm + nhãn phụ đề ngà.

## Nguồn đã đọc
- README mục B2
- references/b2-colorful-handdrawn.md
- Chưa đọc/không kiểm chứng: Chưa đọc: assets/b2/approved-style-board.jpg, MP4 mẫu sleep/phone, b-code-motion-kit.mjs. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
