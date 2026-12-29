# stickman-a2 — Người que pop hiện đại (A2 Modern Pop)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Nhân vật khoá nhận diện: mũ len đỏ không pom-pom, áo thun vàng, tay chân que đen, đầu tròn trắng. Hai nhánh: 2A Minimal Tech (studio trắng, lưới phối cảnh xám nhạt, UI kính cyan phát sáng) và 2B Colorful Story (bối cảnh màu đầy đủ, ánh sáng điện ảnh).

## Ngữ pháp chuyển động
Tương tác vật lý với UI/bối cảnh: chạm panel kính, vẽ cầu sáng bằng bút, nhảy chạm trần kính, đẩy cửa kho; tránh morph lỏng gây nhấp nháy. Nhân vật không đứng nhìn camera nhiều giây.

## Chữ & màu
Cấm bong bóng thoại/hộp chữ trong hình gốc; phụ đề hậu kỳ. 2A: trắng + cyan/xanh điện; 2B: màu bão hoà theo cảnh, nhân vật vẫn vector phẳng.

## Cấu trúc cảnh
Nhân vật dẫn dắt qua không gian: vấn đề → tương tác công cụ/bối cảnh → bước ngoặt. Mỗi clip lặp nguyên văn neo nhân vật; có ảnh tham chiếu zeke-2a/2b-style.jpg trong repo gốc (chưa đọc).

## Hợp chủ đề nào
- địa lý/lịch sử VN: không ưu tiên
- khoa học đời sống: hợp
- công nghệ/AI: hợp
- kinh tế/tài chính: hợp
- số liệu gây sốc: hợp
Sinh ra cho AI/công cụ công nghệ và tutorial; cũng hợp tăng trưởng cá nhân, tiền bạc kiểu hành trình nhân vật.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `BIẾN THỂ: tech|mau` (đề xuất bổ sung)
- `BỐI CẢNH: studio|địa điểm` (đề xuất bổ sung)
- `ĐẠO CỤ/UI: vật tương tác` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas khả thi ở mức rút gọn: nhân vật mũ đỏ/áo vàng + lưới sàn + panel kính cyan vẽ code được; nhánh 2B bối cảnh điện ảnh giàu chi tiết thì cần asset nền vẽ sẵn hoặc mô hình tạo hình để đạt chất gốc. Nguồn gốc Model Engine.
Độ khó mẫu hoá: 3/5 · Công nghệ: Canvas 2D + asset nền (nhánh màu)

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #FFFFFF, #E63946, #00B4D8
- Chuyển động biến thể: nhân vật mũ len đỏ áo vàng; chạm/vẽ/đẩy vật thể UI
- Bố cục: studio trắng lưới phối cảnh, panel kính nổi quanh nhân vật
- Khả thi preset nhanh: có — Nhánh Minimal Tech vẽ code trọn vẹn; nhánh Colorful Story rút gọn bằng nền phẳng theo cảnh.

## Trạng thái sẵn sàng
Chưa có mẫu; nhánh tech preset hoá được ngay, nhánh màu cần kho nền.

## Nguồn đã đọc
- README mục A2
- references/style-catalog.md §3
- references/a1-a5-direction.md
- Chưa đọc/không kiểm chứng: Chưa đọc: ảnh tham chiếu assets/a2/, examples.md, GIF mẫu. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
