# stickman-a9 — Hộp cát voxel (A9 Voxel Sandbox)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Đầu khối lập phương trắng mờ, hai lọn tóc đen ngắn, hai mắt vuông đen phẳng trên mặt trước, không mũi/miệng; thân/tay/chân thanh đen tiết diện vuông mảnh. Thế giới khối hộp: địa hình, vật thể, cơ chế đều dựng bằng block.

## Ngữ pháp chuyển động
Chạy/nhảy/vận hành cơ chế với payoff nhìn thấy: tiếp cận–hạ cánh → vận hành–lộ kết quả; cơ chế quan trọng giữ một shot liên tục thấy tay–điều khiển–kết quả. Biểu cảm qua nghiêng đầu/tư thế.

## Chữ & màu
Chữ không thuộc cảnh gốc; phụ đề hậu kỳ. Màu theo địa điểm (rừng nấm phát sáng, mái nhà nắng chiều), nhân vật trắng/đen cố định.

## Cấu trúc cảnh
Mục tiêu rõ từ đầu → chướng ngại/cơ chế → thao tác → trạng thái hoàn thành chứng minh được (cầu hạ, đèn sáng, nước chảy). Cắt cảnh giữ pha tiếp xúc/hướng đi/điểm mốc.

## Hợp chủ đề nào
- địa lý/lịch sử VN: không ưu tiên
- khoa học đời sống: hợp
- công nghệ/AI: hợp
- kinh tế/tài chính: không ưu tiên
- số liệu gây sốc: hợp
Hợp giải thích cơ chế/hệ thống, bài toán xây dựng, số liệu kiểu 'lắp đủ khối'; yếu với lịch sử/cảm xúc.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `MỤC TIÊU: việc phải hoàn thành` (đề xuất bổ sung)
- `CƠ CHẾ: đòn bẩy/cầu/công tắc` (đề xuất bổ sung)
- `KẾT QUẢ: trạng thái cuối` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas khả thi tốt: khối isometric/2.5D vẽ code, nhân vật đầu hộp, cơ chế đổi trạng thái theo kịch bản. Nguồn gốc Model Engine nhưng ngữ pháp khối rất hợp code; không cần mô hình tạo hình cho bản preset.
Độ khó mẫu hoá: 3/5 · Công nghệ: Canvas 2D isometric (preset)

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #A8D8EA, #FFFFFF, #2A9D8F
- Chuyển động biến thể: chạy/nhảy/ấn cơ chế, khối đổi trạng thái
- Bố cục: thế giới block isometric, nhân vật đầu hộp
- Khả thi preset nhanh: có — Khối hộp và cơ chế trạng thái là hình học code thuần.

## Trạng thái sẵn sàng
Chưa có mẫu; preset voxel làm được với kho block/cơ chế.

## Nguồn đã đọc
- README mục A9
- references/a9-voxel-sandbox.md
- Chưa đọc/không kiểm chứng: Chưa đọc: GIF/MP4 mẫu rooftop/mushroom, mode-execution-boundaries.md (chỉ lướt mục lục). Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
