# stickman-a4 — Kể chuyện ấm cúng (A4 Cozy Storytelling)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Đầu tròn trắng tô đặc, thân thon trắng viền đậm, tay chân nét sẫm; nền cartoon màu đầy đủ, sáng dịu, bảng màu pastel Morandi ít bão hoà (sage, kem yến mạch, terracotta, ochre), viền nâu than mềm. 'Ấm' là chất hình, không ép nội dung vui.

## Ngữ pháp chuyển động
Cử chỉ tiết chế: nhấp ngụm, do dự, phản ứng nhỏ; đổi góc máy có chủ đích mỗi 2–3 giây, tracking ngang, cận hành động; mỗi đoạn một địa điểm nhận diện được, một đạo cụ chính.

## Chữ & màu
Không chữ/nhãn kỹ thuật trong cảnh gốc; phụ đề hậu kỳ. Chữ trên màn hình (nếu preset) nên nhỏ, ấm, không lấn cảnh.

## Cấu trúc cảnh
Hook → xung đột → thấu hiểu → callback, đi qua nhiều địa điểm (văn phòng → đi lại → quán ngoài trời là ví dụ, không bắt buộc). Liên tục nhờ nhân vật/đạo cụ/hướng đi, không cần sao chép nội thất.

## Hợp chủ đề nào
- địa lý/lịch sử VN: không ưu tiên
- khoa học đời sống: hợp
- công nghệ/AI: không ưu tiên
- kinh tế/tài chính: hợp
- số liệu gây sốc: không ưu tiên
Hợp cảm xúc đời thường, thói quen, tiền bạc cá nhân kiểu câu chuyện; yếu với số liệu khô và công nghệ thuần tuý.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `BỐI CẢNH: địa điểm mỗi cảnh` (đề xuất bổ sung)
- `ĐẠO CỤ: một vật chính` (đề xuất bổ sung)
- `CẢM XÚC: trạng thái nhân vật` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas khả thi mức rút gọn: nhân vật trắng + phông địa điểm phẳng pastel; chất watercolor-gouache và ánh sáng dịu của bản gốc cần asset nền vẽ sẵn/mô hình tạo hình. Nguồn gốc Model Engine.
Độ khó mẫu hoá: 3/5 · Công nghệ: Canvas 2D + asset nền pastel

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #F6EBDD, #4A3F35, #C96F4A
- Chuyển động biến thể: cử chỉ nhỏ, do dự/phản ứng, đi qua địa điểm
- Bố cục: phông pastel từng địa điểm, nhân vật trung cảnh
- Khả thi preset nhanh: có — Rút gọn thành phông phẳng pastel + nhân vật trắng là giữ được nhận diện cốt lõi.

## Trạng thái sẵn sàng
Chưa có mẫu; cần kho phông địa điểm (quán, ga, phòng) dạng phẳng.

## Nguồn đã đọc
- README mục A4
- references/cozy-storytelling.md
- references/style-catalog.md §4
- Chưa đọc/không kiểm chứng: Chưa đọc: tests/reports/style-4.md, GIF mẫu. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
