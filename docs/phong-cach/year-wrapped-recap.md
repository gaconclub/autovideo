# Tổng kết năm kiểu Wrapped (`year-wrapped-recap`)

- Nhóm: 02 Shorts viral & đếm ngược · Tên gốc: Annual Wrapped Reel · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `kinetic_drums` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Tổng kết năm cho sản phẩm, nhà sáng tạo, cộng đồng.

## Tổng quan hình ảnh

Tổng kết năm kiểu Spotify Wrapped: màu tràn viền 85–95% khung, viền neo-brutalist, hình Memphis bậc thang, chữ poster kinetic và foil hologram, thiết kế để chụp màn hình chia sẻ.

## Ngữ pháp chuyển động

4 hồi × 5 giây, cắt shutter lime/magenta 0,20s: starburst 16 múi quay sau chữ poster + đĩa hologram conic-gradient xoay; vòm Memphis đồng tâm đóng khung odometer cơ 7 ô lăn khoá số; 5 pill xếp hạng kẹo màu spring-stack kèm thanh chia sẻ; thẻ tarot hologram nghiêng 3D shimmer cầu vồng. Mọi thứ xác định theo t.

## Chữ & màu

Mận #1E0038, magenta #FF007F, lime acid #CCFF00, mint #00F5D4, cam #FF6D00; Inter 900 60–96px bóng khối cứng, mono cho odometer; phụ đề kinetic_pop pill lime; nhạc kinetic_drums.

## Cấu trúc cảnh

YOUR 2026 IN MOTION → odometer 184.920 phút top 0,2% → bảng xếp hạng 5 mục → thẻ archetype Builder kèm 3 chỉ số.

## Hợp chủ đề nào

Hợp: số liệu gây sốc, kinh tế/tài chính, công nghệ/AI, khoa học đời sống. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, SỐ, CỘT, THẺ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

3 lớp: canvas nền hình học thủ tục, DOM thẻ/odometer overflow hidden, Canvas overlay sparkle/phụ đề. Độ khó 3/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `bang-xep-hang` · Bảng màu [nền, chính, nhấn]: #1E0038, #FF007F, #CCFF00 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Starburst/đĩa quay, odometer lăn khoá số, pill spring-stack, thẻ nghiêng shimmer.
- Bố cục riêng: Poster tràn viền; số khổng lồ giữa vòm; pill xếp dọc; thẻ sưu tầm giữa khung.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; họ bang-xep-hang + odometer dùng lại được cho mọi tổng kết số liệu.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/year-wrapped-recap/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `year-wrapped-recap`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
