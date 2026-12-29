# stickman-b5 — Nhân vật dẫn chương trình (B5 Avatar Presenter Explainer)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Giấy ấm, mực sẫm, nhấn đỏ tiết chế, tiêu đề editorial lớn đen–đỏ. Người dẫn (avatar trừu tượng nhận diện được) ở góc dưới phải nói; sân khấu trái là người que ẩn danh + vật quá khổ diễn ẩn dụ.

## Ngữ pháp chuyển động
Presenter nhép miệng/chớp mắt/cử chỉ theo giọng; sân khấu trái: hài vật lý nhân quả, vật biến hình, trọng lượng/bật lại phóng đại, gag thị giác nối tiếp, lead visual bàn giao rõ ràng.

## Chữ & màu
Tiêu đề lớn đen–đỏ; phụ đề neo giọng nói. Chữ là một phần bố cục editorial, không lấn sân khấu.

## Cấu trúc cảnh
Ý trừu tượng → chuỗi ẩn dụ thị giác trên sân khấu trái → punchline/kết theo nghĩa hiện tại, không recap ép. Presenter thật/IP phức tạp cần mô hình ảnh + duyệt tĩnh; nhân vật hình học gốc đơn giản mới được SVG/code.

## Hợp chủ đề nào
- địa lý/lịch sử VN: không ưu tiên
- khoa học đời sống: hợp
- công nghệ/AI: hợp
- kinh tế/tài chính: hợp
- số liệu gây sốc: hợp
Hợp giải thích công nghệ/tài chính có gương mặt dẫn, bình luận dí dỏm; số liệu hợp vật quá khổ đè nhân vật.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `NGƯỜI DẪN: avatar góc phải` (đề xuất bổ sung)
- `ẨN DỤ: vật/hành động sân khấu trái` (đề xuất bổ sung)
- `TIÊU ĐỀ: chữ editorial` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas khả thi với presenter người que gốc đơn giản (đầu tròn + dấu hiệu riêng) + sân khấu trái dùng lại nguoi-que; presenter người thật/IP nhận diện được cần mô hình tạo hình/asset duyệt riêng.
Độ khó mẫu hoá: 3/5 · Công nghệ: Canvas 2D (presenter đơn giản) / mô hình ảnh (IP thật)

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #F7F0E1, #1D2433, #D93A2B
- Chuyển động biến thể: presenter nói góc phải, sân khấu trái diễn ẩn dụ vật lý
- Bố cục: sân khấu trái rộng + presenter dưới phải + tiêu đề lớn
- Khả thi preset nhanh: có — Với presenter gốc đơn giản vẽ code được; IP/người thật là ngoại lệ cần asset riêng.

## Trạng thái sẵn sàng
Chưa có mẫu; bản presenter gốc đơn giản preset hoá được.

## Nguồn đã đọc
- README mục B5
- references/b5-character-explainer.md
- references/b5-avatar-motion.md
- Chưa đọc/không kiểm chứng: Chưa đọc: b5-left-stage-motion.md, b5-visual-acceptance.md, MP4 mẫu CrazyMei/Spider. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
