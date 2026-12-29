# stickman-a1 — Người que đen trắng cổ điển (A1 Classic Black & White)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Đầu tròn rỗng, thân/tay/chân một nét đều, không quần áo; hai biến thể mực đen trên trắng tinh hoặc nét trắng trên đen tuyền, tối đa 3 màu nhấn bão hoà chỉ cho đạo cụ/hiệu ứng. Không texture giấy, gradient, bóng đổ hay chiều sâu 3D.

## Ngữ pháp chuyển động
Nhân vật tự diễn ẩn dụ thị giác: đẩy, kéo, leo, biến đạo cụ thành cầu/lồng/pin; mỗi nhịp một hành động chính, cắt cận điểm chạm rồi cắt rộng lộ kết quả; nhịp cuối phải có hệ quả nhìn thấy, không đứng yên.

## Chữ & màu
Chữ không nằm trong hình sinh ra (cấm chữ/bong bóng trong prompt gốc); phụ đề thêm hậu kỳ. Màu: đen–trắng cực đoan + nhấn đỏ/xanh/vàng có chức năng kể chuyện.

## Cấu trúc cảnh
Mở bằng tình huống/đạo cụ khoá → chuỗi biến đổi ẩn dụ nối tiếp (mỗi nhịp đổi trạng thái) → payoff/handoff. Prompt gốc: STYLE → TIMED SEQUENCE → AUDIO → CONSTRAINTS.

## Hợp chủ đề nào
- địa lý/lịch sử VN: không ưu tiên
- khoa học đời sống: hợp
- công nghệ/AI: hợp
- kinh tế/tài chính: hợp
- số liệu gây sốc: hợp
Ẩn dụ một nét hợp khái niệm trừu tượng, mô hình tư duy, con số; lịch sử VN thiếu bối cảnh nên chỉ hợp khi kể bằng ẩn dụ.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `BIẾN THỂ: trang|den` (đề xuất bổ sung)
- `ĐẠO CỤ: tên vật ẩn dụ mỗi cảnh` (đề xuất bổ sung)
- `HÀNH ĐỘNG: động từ + kết quả` (đề xuất bổ sung)

## Ghi chú triển khai
Vẽ code Canvas rất khả thi: đây gần như là mẫu nguoi-que hiện tại bỏ bong bóng, đổi nền/màu và thêm đạo cụ nét. Nguồn gốc là Model Engine (video model, vd Google Flow) nhưng hình học đủ đơn giản để tái tạo bằng code; không cần asset/mô hình tạo hình cho bản preset.
Độ khó mẫu hoá: 2/5 · Công nghệ: Canvas 2D (preset họ nguoi-que)

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #FFFFFF, #111111, #E4572E
- Chuyển động biến thể: nét đều, đầu rỗng, không mặt/quần áo; đạo cụ đổi trạng thái theo nhịp
- Bố cục: nhân vật giữa khung, nhiều khoảng trống, đạo cụ là điểm nhấn duy nhất
- Khả thi preset nhanh: có — Hình học một nét vẽ code trực tiếp; chỉ cần thêm biến thể nền đen/trắng và kho đạo cụ nét.

## Trạng thái sẵn sàng
Chưa có mẫu riêng; preset hoá được ngay từ nguoi-que (b1).

## Nguồn đã đọc
- README mục A1
- references/style-catalog.md §2
- references/a1-prompt-structure.md
- references/a1-a5-direction.md
- Chưa đọc/không kiểm chứng: Chưa đọc: omni-flash-prompt-contract.md, a-production-and-review.md, ảnh/GIF mẫu. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
