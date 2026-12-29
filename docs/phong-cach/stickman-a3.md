# stickman-a3 — Người que hang động tiền sử (A3 Prehistoric Cave)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Nét tay thô, đầu tròn trắng tô đặc, mặt cartoon biểu cảm, tay chân que đen, trang phục da thú; cảnh đất nâu/ochre, lửa ấm điểm nhấn, texture giấy nhẹ. Không khoá một khuôn mặt: dàn cast theo truyện, mỗi vai có thẻ nhân vật (tuổi, tóc, mày/mắt, trang phục, phụ kiện).

## Ngữ pháp chuyển động
Tương tác nhân vật + reaction shot + khoảng lặng hài 0,5–2 giây là payoff; hành động vật lý rõ, theo dõi quyền sở hữu đạo cụ, hướng màn hình ổn định; tránh kéo rộng lộ mép giấy (full-bleed).

## Chữ & màu
Cấm chữ/phụ đề/logo/bong bóng trong hình gốc; phụ đề hậu kỳ. Màu đất: ochre, nâu, lửa cam trên nền hang/rừng/bờ sông.

## Cấu trúc cảnh
Tiền đề/xung đột → giải pháp cám dỗ/leo thang → đảo ngược/callback. Vấn đề hiện đại dịch thành việc tay chân thời tiền sử (việc làm, lửa, áp lực xã hội) nhưng không giả danh lịch sử thật.

## Hợp chủ đề nào
- địa lý/lịch sử VN: hợp
- khoa học đời sống: hợp
- công nghệ/AI: không ưu tiên
- kinh tế/tài chính: hợp
- số liệu gây sốc: không ưu tiên
Hợp châm biếm đời sống/lao động và giả định tiền sử; với lịch sử VN chỉ dùng như ẩn dụ hài, không thay tư liệu.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `NHÂN VẬT: vai + dấu hiệu nhận diện` (đề xuất bổ sung)
- `BỐI CẢNH: hang|trại|rừng|sông` (đề xuất bổ sung)
- `ĐẠO CỤ: vật trao tay` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas khả thi: nhân vật đầu trắng + trang phục da thú đơn giản + phông hang/lửa vẽ phẳng; mất texture giấy/nét thô tay của bản gốc. Nguồn gốc Model Engine; bản preset không cần mô hình tạo hình.
Độ khó mẫu hoá: 3/5 · Công nghệ: Canvas 2D (preset họ nguoi-que)

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #E8DCC3, #3B2F2F, #E4572E
- Chuyển động biến thể: mặt biểu cảm phóng đại, reaction giữ nhịp, trao đạo cụ
- Bố cục: phông hang/trại lửa phẳng, nhân vật 1–3 người
- Khả thi preset nhanh: có — Nhân vật và phông đều là hình phẳng đơn giản; chỉ mất nét thô tay/texture giấy.

## Trạng thái sẵn sàng
Chưa có mẫu; preset hoá được với kho phông tiền sử phẳng.

## Nguồn đã đọc
- README mục A3
- references/prehistoric-dark-comedy.md
- references/style-catalog.md (bảng tổng)
- references/a1-a5-direction.md
- Chưa đọc/không kiểm chứng: Chưa đọc: voice-continuity.md, GIF mẫu, tests/reports liên quan. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
