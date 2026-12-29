# stickman-a5 — Hoạt hình lịch sử (A5 Historical Cartoon)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Đầu tròn trắng nối cổ trắng ngắn, mắt oval đen đặc, mày/miệng biểu cảm, tay chân que đen mảnh, bàn tay đen tròn kiểu mitten một khối không ngón; trang phục/kiến trúc/đạo cụ đúng thời đại, nền vẽ màu cel-shading.

## Ngữ pháp chuyển động
Hành động đọc rõ với đạo cụ thời đại, reaction cận mặt tiết chế (mày/miệng + nghiêng đầu), cắt rộng thiết lập bối cảnh; giữ kết nối đầu–cổ–trang phục mọi góc.

## Chữ & màu
Chữ trong hình gốc bị cấm theo hợp đồng A1–A5; phụ đề hậu kỳ. Màu: nền lịch sử giàu màu, nhân vật trắng/đen nổi bật.

## Cấu trúc cảnh
Chi tiết lịch sử thành việc nhân vật phải xử lý: thiết lập thời đại → va chạm đời thường hài → phản ứng/kết. Đổi 'gói thời đại' (trang phục, kiến trúc, đạo cụ), giữ nguyên ngữ pháp vẽ.

## Hợp chủ đề nào
- địa lý/lịch sử VN: hợp
- khoa học đời sống: hợp
- công nghệ/AI: không ưu tiên
- kinh tế/tài chính: không ưu tiên
- số liệu gây sốc: hợp
Mạnh nhất cho lịch sử/địa lý VN nếu dựng gói thời đại Việt (áo dài khăn xếp, đình làng, phố cổ…); số liệu hợp khi gắn vào đời sống xưa.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `THỜI ĐẠI: gói bối cảnh` (đề xuất bổ sung)
- `NHÂN VẬT: vai + trang phục` (đề xuất bổ sung)
- `ĐẠO CỤ: vật thời đại` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas khả thi một phần: nhân vật + trang phục phẳng + phông kiến trúc đơn giản hoá vẽ code được, nhưng nền painterly và đa dạng thời đại cần thư viện asset theo thời kỳ hoặc mô hình tạo hình. Nguồn gốc Model Engine.
Độ khó mẫu hoá: 4/5 · Công nghệ: Canvas 2D + thư viện asset thời đại

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #F3E5C3, #1D2433, #B33A3A
- Chuyển động biến thể: reaction cận mặt, dùng đạo cụ thời đại
- Bố cục: phông kiến trúc thời đại phẳng, nhân vật trang phục khoá
- Khả thi preset nhanh: có — Preset hoá được nếu chấp nhận phông phẳng; chất painterly đầy đủ cần asset/mô hình.

## Trạng thái sẵn sàng
Chưa có mẫu; cần gói asset thời đại VN trước khi dùng thật.

## Nguồn đã đọc
- README mục A5
- references/historical-cartoon.md
- references/style-catalog.md §5
- Chưa đọc/không kiểm chứng: Chưa đọc: getting-started.md (hướng dẫn A5), GIF mẫu Edo/Ai Cập. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
