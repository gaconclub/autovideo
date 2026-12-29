# stickman-b1 — Người que nét tối giản (B1 Minimal Line Art)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Giấy gần trắng ấm #FDFDFC lưới vuông cực nhạt; nhân vật nét bút đen mảnh hơi irregular, mảnh mai ~4–4,5 đầu, hai lọn tóc cong trên đỉnh, mắt oval đen dọc gần nhau, biểu cảm phóng đại. Đạo cụ màu vẽ tay, mũi tên cong, nhấn vàng/đỏ/xanh + mực/navy.

## Ngữ pháp chuyển động
Không mặc định đi/vung tay/khớp động: giữ pose nguyên thân, đổi cả tranh hoặc cắt cận vật theo nghĩa; hành động cục bộ đầu/tay/đạo cụ. Mọi reveal neo vào đúng từ được nói (word cue), chữ màn hình chỉ 1–4 từ khoá đã nói.

## Chữ & màu
Tiêu đề chữ tay lớn chọn lọc màu/gạch chân; phụ đề một dòng chữ tay xám #595F5A đứng yên, không hộp/karaoke. 16:9 dải phụ đề dưới; 9:16 bố cục dọc riêng.

## Cấu trúc cảnh
Mở bằng hành động/vấn đề cụ thể → tranh diễn giải theo lời → hệ quả/điểm chốt. Nhân vật chiếm ~60–70% thời lượng hình trong format mẫu; chèn cận cảnh không nhân vật để đọc bằng chứng.

## Hợp chủ đề nào
- địa lý/lịch sử VN: hợp
- khoa học đời sống: hợp
- công nghệ/AI: hợp
- kinh tế/tài chính: hợp
- số liệu gây sốc: hợp
Đa năng nhất: giải thích mọi chủ đề nhóm bằng tranh + từ khoá; số liệu hợp dạng thẻ/đồ thị vẽ tay.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `ĐẠO CỤ/BẰNG CHỨNG: vật hoặc thẻ số` (đề xuất bổ sung)
- `TỪ KHOÁ: 1–4 từ đã nói` (đề xuất bổ sung)
- `HÌNH: tư thế diễn` (đề xuất bổ sung)

## Ghi chú triển khai
Đã template hoá trong repo này (engine/mau-canh/nguoi-que.mjs, mau/nguoi-que.txt): nhân vật code, bong bóng CHỮ, 7 tư thế. Bản gốc B1 dùng asset lớp sinh bằng mô hình ảnh + code animate; bản repo vẽ code thuần, chưa có lưới giấy/phụ đề một dòng/word-cue như gốc.
Độ khó mẫu hoá: 1/5 · Công nghệ: Canvas 2D (đã có mẫu nguoi-que)

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #FDFDFC, #1D2433, #E4572E
- Chuyển động biến thể: pose nguyên thân đổi theo nghĩa, reveal theo từ khoá
- Bố cục: giấy lưới nhạt, nhân vật + đạo cụ + tiêu đề tay
- Khả thi preset nhanh: có — Đã có mẫu chạy thật trong repo; chỉ cần bổ sung lưới giấy/phụ đề nếu muốn sát gốc hơn.

## Trạng thái sẵn sàng
Đã có mẫu (da-co-mau, mauTuongDuong nguoi-que).

## Nguồn đã đọc
- README mục B1
- references/b1-minimal-handdrawn.md
- engine/mau-canh/nguoi-que.mjs
- mau/nguoi-que.txt
- Chưa đọc/không kiểm chứng: Chưa đọc: b1-production-qa.md, b1-b2-b3-native-portrait.md, MP4/contact-sheet mẫu, assets/b1/. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
