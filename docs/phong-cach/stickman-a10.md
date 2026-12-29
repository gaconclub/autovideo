# stickman-a10 — Hoạt hình giấy stop-motion (A10 Paper Stop Motion)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Diorama bàn giấy: bìa màu mờ, mép cắt, sợi giấy, lớp giấy chồng, bóng mềm giữa lớp. Đầu tròn ngà, tay chân giấy than mảnh, tay giấy nối với tay nhân vật. Đạo cụ/hiệu ứng cùng chất giấy.

## Ngữ pháp chuyển động
Động tác tay đặt từng pose kiểu stop-motion: gấp, nảy, mở ra; hành động của nhân vật là nguyên nhân cần thiết của bất ngờ (giũ khăn rơi mây, phong bì gấp thành chim). Mặc định không thoại/chữ/nhạc, Foley giấy đồng bộ.

## Chữ & màu
Không chữ trong cảnh; phụ đề tuỳ chọn hậu kỳ. Màu bìa ấm (nội thất) hoặc làng tuyết lạnh tuỳ truyện.

## Cấu trúc cảnh
Việc quen thuộc + một đạo cụ giấy làm điều bất ngờ → nhân vật xử lý → phản ứng. 15 giây: 2–3 nhịp lớn, mở ngay trong hành động, cận cảnh thấy tay–tiếp xúc–kết quả một shot.

## Hợp chủ đề nào
- địa lý/lịch sử VN: hợp
- khoa học đời sống: hợp
- công nghệ/AI: không ưu tiên
- kinh tế/tài chính: không ưu tiên
- số liệu gây sốc: không ưu tiên
Hợp ngụ ngôn đời thường, giải thích bằng đạo cụ; địa lý VN hợp kiểu mô hình giấy địa danh; yếu số liệu.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `ĐẠO CỤ GIẤY: vật biến hình` (đề xuất bổ sung)
- `HÀNH ĐỘNG: gấp/mở/treo` (đề xuất bổ sung)
- `KẾT QUẢ: bất ngờ nhìn thấy` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas khả thi: lớp giấy phẳng + bóng offset + chuyển động giật từng bước (step easing) mô phỏng stop-motion; texture sợi giấy thật thì cần asset. Nguồn gốc Model Engine.
Độ khó mẫu hoá: 3/5 · Công nghệ: Canvas 2D lớp giấy + step motion

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #F5EFE0, #33302B, #D96C4A
- Chuyển động biến thể: chuyển động giật stop-motion, đạo cụ gấp/mở
- Bố cục: diorama lớp giấy chồng, bóng mềm giữa lớp
- Khả thi preset nhanh: có — Lớp phẳng + bóng + step easing tái tạo được chất giấy bằng code.

## Trạng thái sẵn sàng
Chưa có mẫu; preset giấy làm được ngay.

## Nguồn đã đọc
- README mục A10
- references/a10-paper-stop-motion.md
- Chưa đọc/không kiểm chứng: Chưa đọc: a10-character.txt (câu nhân vật khoá), MP4 mẫu rain-cloud/letter. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
