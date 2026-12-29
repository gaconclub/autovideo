# stickman-b6 — Truyện meme động (B6 Dynamic Meme Story)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Đầu lớn hơi dẹt/bất đối xứng, mí trên nặng, con ngươi thấp, mày lệch, miệng lệch tâm, răng đơn giản; thân áo vẽ hơi cong, tay nét mực đậm hơn mẫu 1, cảnh vẽ tay nhiều lớp màu mềm, sáng dịu. Ưu tiên dọc 9:16.

## Ngữ pháp chuyển động
Camera động: kéo rộng thiết lập → bám nhân vật qua không gian (foreground quét qua) → đẩy cận manh mối → giữ reaction. Pose toàn thân đọc từ xa, nhướn mày chốt joke ở cận cảnh.

## Chữ & màu
Phụ đề Archivo Black theo gốc cross-platform, không badge số liệu nổi, không thanh phụ đề đen đáy. Màu mềm, mực nâu sẫm #2B1D19 cho tay.

## Cấu trúc cảnh
Câu chuyện phi lý/lừa đảo/lỗ hổng: thiết lập không gian → di chuyển qua lớp cảnh → manh mối → twist. Gốc: tranh matte-gouache sinh ảnh (nhân vật + stage 2K) + code camera/rig; tài liệu dynamic-meme ghi là legacy, bản mới B6 Studio 62 (chưa đọc).

## Hợp chủ đề nào
- địa lý/lịch sử VN: hợp
- khoa học đời sống: hợp
- công nghệ/AI: không ưu tiên
- kinh tế/tài chính: hợp
- số liệu gây sốc: hợp
Hợp chuyện lạ lịch sử, lừa đảo tài chính, thí nghiệm tâm lý, số liệu phi lý; công nghệ hợp khi có twist.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `KHÔNG GIAN: chuỗi địa điểm` (đề xuất bổ sung)
- `MANH MỐI: vật đẩy cận` (đề xuất bổ sung)
- `REACTION: biểu cảm chốt` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas không đạt tranh gouache nhiều lớp + mặt meme vẽ tay; rút gọn vector sẽ thành style khác. Cần asset tranh sinh ảnh + rig/camera code như gốc.
Độ khó mẫu hoá: 5/5 · Công nghệ: Asset tranh sinh ảnh + code camera/rig

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #F2E8D8, #2B1D19, #C96F4A
- Chuyển động biến thể: camera bám qua lớp cảnh, đẩy cận reaction meme
- Bố cục: cảnh vẽ nhiều lớp, đầu lớn meme
- Khả thi preset nhanh: không — Tranh matte-gouache + mặt meme vẽ tay là cốt lõi; cần asset sinh ảnh, code chỉ lo camera/rig.

## Trạng thái sẵn sàng
Chưa có mẫu; không preset code thuần trung thực.

## Nguồn đã đọc
- README mục B6
- references/b6-dynamic-meme.md
- references/b6-art-direction.md
- Chưa đọc/không kiểm chứng: Chưa đọc: b6-studio.md (bản Studio 62 hiện hành), b6-puppet-api.md, MP4 mẫu dandelion/magician. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `tranh-ve`, biến thể hình `meme`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/stickman-b6.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: hạt giấy/vệt cọ/lớp cảnh xấp xỉ painterly, không phải asset sinh ảnh gốc — muốn chất gốc vẫn cần mô hình tạo hình; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
