# stickman-a7 — Hoạt hình ống cao su thập niên 1930 (A7 Rubber Hose Animation)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Mặt tròn trắng giấy, hai lọn tóc cong mảnh, mắt oval đen, mày/miệng nhỏ; cổ/thân/tay chân nét mực mảnh, tay nhỏ nối liền, chân cong đen ngắn. Cảnh vintage vẽ kỹ: sage xám, xám ngọc, taupe, ngà, điểm đỏ gạch phai; màu dịu chứ không đen trắng/sepia.

## Ngữ pháp chuyển động
Diễn hài sân khấu đàn hồi: tay chân cong như ống cao su, biểu cảm lớn, tương tác đạo cụ liên tục, cắt phản ứng; nhạc dẫn nhịp. Prompt 4 khối: nhân vật khoá → nét/bảng màu khoá → cảnh biến thiên → hành động+camera theo thời gian.

## Chữ & màu
Không mặc định lời dẫn/lời bài hát; chữ hậu kỳ tuỳ chọn. Màu chữ nên mực sẫm trên ngà để giữ chất kỳ.

## Cấu trúc cảnh
Mishap đời thường → leo thang đàn hồi → gag kết. Dùng ảnh tham chiếu vẽ (kitchen.jpg đóng gói) nạp vào model dạng material, không phải first-frame; mẫu chấp nhận Flow Omni 720p 10 giây 16:9.

## Hợp chủ đề nào
- địa lý/lịch sử VN: hợp
- khoa học đời sống: hợp
- công nghệ/AI: không ưu tiên
- kinh tế/tài chính: không ưu tiên
- số liệu gây sốc: không ưu tiên
Hợp hài vô lý, ngụ ngôn đời thường, lịch sử kể kiểu sân khấu xưa; yếu với công nghệ/số liệu cần chính xác.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `BỐI CẢNH: cảnh vintage` (đề xuất bổ sung)
- `ĐẠO CỤ: vật gây gag` (đề xuất bổ sung)
- `NHỊP: điểm nhấn nhạc/gag` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas khả thi một phần: tay chân Bezier cong đàn hồi + phông sage/ngà phẳng vẽ code được; cảnh vintage vẽ tay chi tiết và diễn xuất liên tục của bản gốc cần mô hình tạo hình. Nguồn gốc Model Engine.
Độ khó mẫu hoá: 4/5 · Công nghệ: Canvas 2D (Bezier đàn hồi) + phông phẳng

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #F2EDE0, #2E2A26, #B5544A
- Chuyển động biến thể: tay chân Bezier cong đàn hồi, biểu cảm sân khấu
- Bố cục: phông vintage sage/ngà, nhân vật trung tâm diễn gag
- Khả thi preset nhanh: có — Đàn hồi ống cao su là đường cong code được; chỉ cảnh vẽ kỹ phải rút gọn phẳng.

## Trạng thái sẵn sàng
Chưa có mẫu; preset ống cao su làm được, phông cần kho vintage phẳng.

## Nguồn đã đọc
- README mục A7
- references/rubber-hose.md
- references/a7-prompt-contract.md (mục lục)
- Chưa đọc/không kiểm chứng: Chưa đọc: a7-acceptance.md, assets/a7/reference-manifest.json, ảnh kitchen/courtyard/attic, MP4 mẫu. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
