# stickman-b10 — Đời thường (B10 Slice of Life)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Nhân vật trắng đặc bo tròn không mặt, tỉ lệ đầu/thân/tay ổn định, khớp cong tự nhiên, hào quang tiết chế. Hai biến thể ngang hàng: đêm lạnh (xanh sâu/gần đen, trắng lạnh, viền cyan mềm) và ấm đời thường (tường ấm, gỗ, trắng mềm, sáng ấm). Ưu tiên dọc.

## Ngữ pháp chuyển động
Diễn toàn thân nhân quả: kích hoạt → chuẩn bị → tiếp xúc/dùng lực → hệ quả → phản ứng/lựa chọn → hồi vị; đi bộ là quá trình chịu lực liên tục, chân bám, cuộn bàn chân. Mặc định không lời dẫn; nhạc + Foley + ambient đồng bộ.

## Chữ & màu
Phụ đề ngắn tối đa hai dòng, đậm, viền/bóng, từ khoá màu/phát sáng tiết chế, vào ngắn rồi ổn định; thông tin trạng thái (giờ/ngày/pin) làm lớn rõ khi quyết định cốt truyện.

## Cấu trúc cảnh
0–1 giây vào ngay ham muốn/xung đột đang diễn ra → hành vi và cái giá → phóng đại hệ quả → nhân vật lựa chọn → kết giữ cảnh + chữ đủ đọc (~3 giây nhịp mẫu). Một nhân vật, một không gian, ít đạo cụ.

## Hợp chủ đề nào
- địa lý/lịch sử VN: không ưu tiên
- khoa học đời sống: hợp
- công nghệ/AI: không ưu tiên
- kinh tế/tài chính: hợp
- số liệu gây sốc: hợp
Hợp thói quen, chú ý, trì hoãn, tiền bạc đời thường, số liệu trạng thái (giờ/pin/ngày); yếu địa lý/công nghệ thuần thông tin.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `HÀNH VI: việc đang làm` (đề xuất bổ sung)
- `CÁI GIÁ: hệ quả phóng đại` (đề xuất bổ sung)
- `LỰA CHỌN: quyết định cuối` (đề xuất bổ sung)
- `TRẠNG THÁI: giờ/ngày/pin (tuỳ chọn)` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas khả thi: nhân vật trắng đặc rig khớp đơn giản + phông phòng phẳng hai tông lạnh/ấm + phụ đề hai dòng; gait/contact chuẩn gốc rất chặt nên bản preset cần rig chân/tay cẩn thận. Gốc là code/lớp 2D, không lời dẫn mặc định — kịch bản hiện tại có LỜI DẪN nên cần tuỳ chọn tắt giọng.
Độ khó mẫu hoá: 3/5 · Công nghệ: Canvas 2D rig nhân vật trắng

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #16233F, #F7FAFF, #7FD4E6
- Chuyển động biến thể: diễn toàn thân nhân quả, đi bộ chịu lực, không lời dẫn
- Bố cục: phòng lớp sâu tông lạnh hoặc ấm, phụ đề hai dòng
- Khả thi preset nhanh: có — Nhân vật trắng đặc + phông phẳng vẽ code được; khó nhất là rig gait/tiếp xúc.

## Trạng thái sẵn sàng
Chưa có mẫu; preset hoá được, cần rig đi/tiếp xúc tốt.

## Nguồn đã đọc
- README mục B10
- references/b10-scene-storytelling.md
- references/b10-performance-direction.md
- Chưa đọc/không kiểm chứng: Chưa đọc: b10-installed-workflow.md, b10-scene-storytelling-acceptance.md, MP4 mẫu dark-night/warm-dinner. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
