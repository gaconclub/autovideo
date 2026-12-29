# stickman-a6 — Noir hổ phách (A6 Amber Noir)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Đầu tròn đen mờ nhỏ gọn, cổ đen ngắn, mắt trắng kem nhỏ, miệng một nét; tay/chân đen đơn giản, silhouette rõ. Cảnh nhiều lớp: sáng hổ phách/vàng ấm trên bóng mận sâu, cel-shading tiết chế. Hoodie cam đỏ là của nhân vật mẫu, không bắt buộc mọi truyện.

## Ngữ pháp chuyển động
Diễn xuất kiềm chế, camera ít di chuyển; nhân vật hành động chứ không thuyết trình, miệng khép yên (lời dẫn độc lập hậu kỳ). Mỗi shot một hành động chính + phản ứng; giữ điểm chạm tay–đạo cụ và hướng màn hình.

## Chữ & màu
Phụ đề động chữ hoa + tiêu đề trắng góc trên trái là mặc định hoàn thiện của gốc; màu chữ trắng trên nền tối. Bảng màu hổ phách–mận–đen.

## Cấu trúc cảnh
Giả định 'nếu như…' → cám dỗ/hệ quả → bước ngoặt. Storyboard duyệt trước, prompt từng shot kèm first-frame tham chiếu; clip mẫu Flow Veo 3.1 Fast tối đa 8 giây (xuất xứ mẫu, không phải giới hạn cứng).

## Hợp chủ đề nào
- địa lý/lịch sử VN: không ưu tiên
- khoa học đời sống: hợp
- công nghệ/AI: không ưu tiên
- kinh tế/tài chính: hợp
- số liệu gây sốc: hợp
Hợp giả định tiền bạc/giá cả, tâm lý, cú twist; kém hợp số liệu cần đọc chính xác và địa lý tư liệu.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `GIẢ ĐỊNH: điều kiện 'nếu'` (đề xuất bổ sung)
- `BỐI CẢNH: lớp cảnh đêm` (đề xuất bổ sung)
- `ĐẠO CỤ: vật gây hệ quả` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas khả thi: silhouette đen + gradient hổ phách/mận + lớp cảnh phẳng vẽ code được; ánh sáng điện ảnh nhiều lớp của bản gốc cần asset nền/mô hình tạo hình. Nguồn gốc Model Engine (Flow/Veo hoặc Renoise).
Độ khó mẫu hoá: 3/5 · Công nghệ: Canvas 2D (silhouette + gradient)

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #2B1836, #0E0B12, #F2A541
- Chuyển động biến thể: diễn kiềm chế, silhouette đi qua lớp cảnh
- Bố cục: cảnh đêm nhiều lớp, sáng hổ phách rọi nhân vật
- Khả thi preset nhanh: có — Silhouette + gradient + parallax lớp phẳng tái tạo được nhận diện chính bằng code.

## Trạng thái sẵn sàng
Chưa có mẫu; preset silhouette đêm làm được ngay.

## Nguồn đã đọc
- README mục A6
- references/amber-noir.md
- references/a6-reference-prompts.md (tiêu đề/mục lục)
- Chưa đọc/không kiểm chứng: Chưa đọc: a6-finishing.md, assets/a6/reference-manifest.json và ảnh tham chiếu, MP4 mẫu. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
