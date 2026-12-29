# stickman-b9 — Bảng trắng vẽ từng nét (B9 Stroke-by-Stroke Whiteboard)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Canvas trắng sạch, nét bút đen organic, chi tiết trong nhạt hơn, người que đầu tròn biểu cảm, nhãn viết tay, nhấn đỏ/xám tiết chế. Người/vật/mũi tên/ghi chú cùng một cách xử lý bút.

## Ngữ pháp chuyển động
Quá trình vẽ là hành động chính: một cây bút duy nhất toàn canvas, nét mọc theo đường thật, nhấc bút/nghỉ có chủ đích, thứ tự ngữ nghĩa (viền/hành động → chi tiết → nhãn). Thêm thao tác editor: chọn/kéo/căn/thả vật, sửa chữ, hộp chọn 8 tay nắm.

## Chữ & màu
Nhãn viết tay sát vật được chỉ; phụ đề chữ tay xám một dòng tách khỏi nét vẽ trực tiếp. Chữ hình thành theo nét đọc được.

## Cấu trúc cảnh
Ý tưởng dựng dần thành sơ đồ: giữ mực cũ, thêm hành động/hỗ trợ/so sánh/nhân quả/kết quả; ít nhất một drag editor thật mỗi phim. Ngang: tiến triển ngang; dọc: tiến triển dọc/cặp cục bộ.

## Hợp chủ đề nào
- địa lý/lịch sử VN: hợp
- khoa học đời sống: hợp
- công nghệ/AI: hợp
- kinh tế/tài chính: hợp
- số liệu gây sốc: hợp
Hợp mọi giải thích quy trình/so sánh/nhân quả, số liệu dựng dần; địa lý hợp vẽ bản đồ/sơ đồ từng nét.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `NÉT VẼ: thứ tự dựng hình` (đề xuất bổ sung)
- `NHÃN: chữ viết tay sát vật` (đề xuất bổ sung)
- `THAO TÁC: kéo/căn/sửa (tuỳ chọn)` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas khả thi tốt: stroke path animation một bút + nhãn viết tay (font tay) + drag giả lập; gốc cũng là code renderer với stroke ledger. Cần kho hình nét (người, vật, mũi tên) dạng path.
Độ khó mẫu hoá: 2/5 · Công nghệ: Canvas 2D stroke animation

## Preset đề xuất
- Họ mẫu: infographic
- Bảng màu [nền, chính, nhấn]: #FEFEFC, #1A1A1A, #D93A2B
- Chuyển động biến thể: một bút vẽ từng nét, kéo/căn vật kiểu editor
- Bố cục: bảng trắng, sơ đồ dựng dần, nhãn viết tay
- Khả thi preset nhanh: có — Stroke animation là code thuần; chỉ cần kho path và lịch một-bút.

## Trạng thái sẵn sàng
Chưa có mẫu; preset hoá được với kho path nét vẽ.

## Nguồn đã đọc
- README mục B9
- references/b9-live-sketch.md
- Chưa đọc/không kiểm chứng: Chưa đọc: b9-live-sketch-acceptance.md, MP4 mẫu bridge/umbrella, scripts/b9_sketch_kit.py. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.
