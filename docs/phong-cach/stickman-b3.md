# stickman-b3 — Ti vi CRT hoài cổ (B3 Retro TV)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Nền tối sâu, nhân vật trắng/xám bo tròn phát sáng nhẹ, đầu tròn trống không ngũ quan (thú cưng có ngữ pháp mặt riêng), bloom mờ, scanline tinh tế, viền trái mát/phải ấm. Ít màu: trắng lõi, xám chồng lớp, khoảng đen lớn.

## Ngữ pháp chuyển động
Chuyển động cục bộ có nghĩa: quan hệ thay đổi, vật/ màn hình đổi trạng thái, chèn khung giám sát, nhiễu tín hiệu ngắn có động cơ. Không pan toàn cục hay nhiễu CRT thay hành động; tiến triển hình chính ≤2,5 giây không ì.

## Chữ & màu
Chữ trắng sạch, typography hoa gọn; phụ đề phát sáng cùng trường hình. Cảnh báo đỏ chỉ khi truyện cần.

## Cấu trúc cảnh
Thiết lập quan hệ → tách chi tiết → lộ lựa chọn → gom thành giải thích → quay lại cảnh hành động. Gốc tuyên bố zero AI raster: silhouette vẽ code, lớp animate, lớp hoàn thiện televisionFinish áp một lần/frame.

## Hợp chủ đề nào
- địa lý/lịch sử VN: hợp
- khoa học đời sống: hợp
- công nghệ/AI: hợp
- kinh tế/tài chính: không ưu tiên
- số liệu gây sốc: hợp
Hợp khoa học đời thường, bí ẩn ngắn, hành vi động vật; số liệu hợp dạng tín hiệu/màn hình; địa lý hợp kiểu 'phát sóng đêm'.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `TRẠNG THÁI: trước → sau` (đề xuất bổ sung)
- `KHUNG CHÈN: giám sát/màn hình (tuỳ chọn)` (đề xuất bổ sung)
- `NHIỄU: điểm tín hiệu` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas khả thi tốt: silhouette trắng/xám + scanline/bloom giả lập bằng overlay code; gốc cũng vẽ code thuần. Không cần asset/mô hình tạo hình.
Độ khó mẫu hoá: 2/5 · Công nghệ: Canvas 2D + lớp CRT overlay

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #0B0E14, #F5F7FA, #E4572E
- Chuyển động biến thể: silhouette đổi trạng thái, nhiễu tín hiệu ngắn
- Bố cục: nền đen, nhân vật phát sáng, scanline phủ toàn khung
- Khả thi preset nhanh: có — Gốc là code thuần zero raster; overlay CRT + silhouette tái tạo trực tiếp.

## Trạng thái sẵn sàng
Chưa có mẫu; preset hoá nhanh từ nguoi-que đổi nền tối + overlay CRT.

## Nguồn đã đọc
- README mục B3
- references/b3-television.md
- Chưa đọc/không kiểm chứng: Chưa đọc: b3-semantic-motion.md, assets/b3/ board/MP4 mẫu, scripts/b3-graphics.mjs. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
