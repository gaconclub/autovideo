# stickman-b8 — Thần thoại Hy Lạp (B8 Greek Mythology)

Nhóm: nguoi-que · Nguồn gốc: gaconclub/stickman-video-director (MIT) · Hex trong preset là quy đổi đề xuất từ mô tả màu của nguồn, trừ khi ghi rõ mã trong nguồn.

## Tổng quan hình ảnh
Cast cartoon 2D nhất quán: mặt biểu cảm, viền nâu sẫm, mảng sáng tối theo nhóm, texture vẽ, tay tròn gọn cổ tay hẹp, tay chân nét mảnh; đền/sân/cung điện painterly, sáng vàng ấm. Trang phục/kiến trúc/đạo cụ kể thế giới thần thoại.

## Ngữ pháp chuyển động
Chạm thường → biến đổi nhìn thấy → phản ứng; rộng/cận/chi tiết luân phiên, che khuất tiền cảnh lộ quan hệ, camera theo hành động rồi dừng đọc. Mỗi shot một mục tiêu nhìn chính; tiến triển ≤2,5 giây không ì.

## Chữ & màu
Phụ đề theo runtime B8 riêng (chưa đọc chi tiết); chữ không lấn cảnh. Màu cel giàu, sáng có hướng, nền mềm không bạc thành sương xám.

## Cấu trúc cảnh
Câu hỏi mở đầu nhìn thấy → từng shot thêm thông tin → tiếp xúc quyết định → ảnh hưởng lan tới mục tiêu → kết trả lời câu hỏi. Gốc: asset nhân vật/cảnh/đạo cụ tách lớp (sinh ảnh theo board) + code biên đạo, không phải video generation.

## Hợp chủ đề nào
- địa lý/lịch sử VN: hợp
- khoa học đời sống: không ưu tiên
- công nghệ/AI: không ưu tiên
- kinh tế/tài chính: hợp
- số liệu gây sốc: không ưu tiên
Hợp thần thoại/truyền thuyết và lịch sử kể chuyện (đổi gói bối cảnh sang VN được về nguyên tắc); tài chính hợp ẩn dụ tham vọng/giá phải trả kiểu Midas.

## Kịch bản cần trường nào
Định dạng hiện tại (mau/nguoi-que.txt): đầu `TÊN/PHONG CÁCH/KHỔ/GIỌNG`, mỗi cảnh `LỜI DẪN/CHỮ/HÌNH` (HÌNH hiện là tư thế: dung|di|chi-tay|noi|nhay|suy-nghi|chao). Style này cần thêm:
- `NHÂN VẬT: thần/vai + dấu hiệu` (đề xuất bổ sung)
- `QUYỀN NĂNG: quy tắc biến đổi` (đề xuất bổ sung)
- `HỆ QUẢ: ai chịu tác động` (đề xuất bổ sung)

## Ghi chú triển khai
Preset Canvas không đạt cast painterly + cảnh đền đài chi tiết; cần asset lớp sinh ảnh theo board + code biên đạo như gốc. Rút gọn phẳng sẽ mất nhận diện B8.
Độ khó mẫu hoá: 5/5 · Công nghệ: Asset lớp sinh ảnh + code biên đạo

## Preset đề xuất
- Họ mẫu: nguoi-que
- Bảng màu [nền, chính, nhấn]: #F3DFA7, #4A2F1D, #D9A441
- Chuyển động biến thể: chạm biến đổi, ảnh hưởng lan tới mục tiêu
- Bố cục: đền/cung điện painterly, sáng vàng
- Khả thi preset nhanh: không — Cast và cảnh painterly tách lớp là cốt lõi; cần asset sinh ảnh, code chỉ biên đạo.

## Trạng thái sẵn sàng
Chưa có mẫu; không preset code thuần trung thực.

## Nguồn đã đọc
- README mục B8
- references/b8-greek-mythology.md
- Chưa đọc/không kiểm chứng: Chưa đọc: b8-approved-standard.md, b8-installed-workflow.md, board Olympian, MP4 mẫu Midas. Ảnh/GIF/MP4 mẫu trong repo gốc chưa mở xem trực tiếp; mô tả hình dựa trên README + tài liệu reference đã liệt kê.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `tranh-ve`, biến thể hình `than-thoai`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/stickman-b8.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: hạt giấy/vệt cọ/lớp cảnh xấp xỉ painterly, không phải asset sinh ảnh gốc — muốn chất gốc vẫn cần mô hình tạo hình; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
