# stickman-b4 — Giật gân sinh tồn (B4 Survival Thriller)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Đầu tròn trắng, mặt đen tối thiểu, thân/tay chân que đen không quần áo, găng tay cartoon trắng tròn gọn; môi trường 2D màu đầy đủ chi tiết, viền đen hơi organic, mảng màu vẽ rộng, cel-shadow tiết chế, tiền–trung–hậu cảnh.

## Ngữ pháp chuyển động
Suspense bằng thay đổi nhỏ: biểu cảm, ánh sáng, đạo cụ, mối đe doạ lộ từ tối; hình phải tự kể được mối nguy khi tắt tiếng/bỏ phụ đề. Chuyển cảnh trạng thái sạch, không dissolve nhân đôi mắt/miệng/tay chân.

## Chữ & màu
Typography poster tác động mạnh, chữ nhóm theo nhịp; phụ đề theo thời gian lời dẫn. Âm thanh: ambient trầm liên tục + SFX theo truyện (ngoài phạm vi hình).

## Cấu trúc cảnh
Countdown/cuộc gọi đêm/quy tắc cấm phá → leo thang bằng chứng thị giác → lựa chọn cliffhanger/twist. Gốc: asset lớp sinh ảnh theo 5 ảnh tham chiếu khoá + code animate; không thay bằng icon vector rỗng.

## Hợp chủ đề nào
- địa lý/lịch sử VN: hợp
- khoa học đời sống: hợp
- công nghệ/AI: không ưu tiên
- kinh tế/tài chính: không ưu tiên
- số liệu gây sốc: hợp
Hợp luật sinh tồn, truyền thuyết đô thị, số liệu kiểu đếm ngược; lịch sử VN hợp khi kể như hồ sơ bí ẩn, phải giữ đúng sự kiện.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `QUY TẮC/ĐE DOẠ: điều cấm phá` (đề xuất bổ sung)
- `BẰNG CHỨNG: dấu hiệu nhìn thấy` (đề xuất bổ sung)
- `ĐẾM NGƯỢC: mốc thời gian` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas chỉ rút gọn được silhouette/găng trắng/nền tối; môi trường vẽ chi tiết và asset lớp theo tham chiếu của gốc cần mô hình tạo hình/asset vẽ sẵn. Đánh dấu không khả thi trung thực ở mức preset nhanh.
Độ khó mẫu hoá: 4/5 · Công nghệ: Asset lớp sinh ảnh + code animate

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #141A26, #FFFFFF, #E4572E
- Chuyển động biến thể: đe doạ lộ từ tối, biểu cảm/trạng thái đổi sạch
- Bố cục: cảnh đêm chi tiết, găng trắng, chữ poster lớn
- Khả thi preset nhanh: không — Môi trường vẽ chi tiết + asset lớp khoá tham chiếu là cốt lõi; preset phẳng mất chất thriller gốc.

## Trạng thái sẵn sàng
Chưa có mẫu; cần pipeline asset, không preset code thuần.

## Nguồn đã đọc
- README mục B4
- references/b4-survival-storytelling.md
- references/b4-picture-animation.md (mục lục)
- Chưa đọc/không kiểm chứng: Chưa đọc: b4-typography-acceptance.md, b4-opening-direction.md, assets/b4/ 5 ảnh tham chiếu + style-lock.txt, MP4 mẫu. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `tranh-ve`, biến thể hình `sinh-ton`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/stickman-b4.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: hạt giấy/vệt cọ/lớp cảnh xấp xỉ painterly, không phải asset sinh ảnh gốc — muốn chất gốc vẫn cần mô hình tạo hình; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
