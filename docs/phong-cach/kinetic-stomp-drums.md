# Chữ đập theo nhịp trống (`kinetic-stomp-drums`)

- Nhóm: 02 Shorts viral & đếm ngược · Tên gốc: Percussion Type Stomp · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `kinetic_drums` · Trạng thái catalog: `da-co-mau` · Mẫu tương đương: `chu-dong`
- Dùng khi (catalog): Teaser sản phẩm, mở đầu Shorts/TikTok cần gây chú ý ngay.

## Tổng quan hình ảnh

Chữ đập như bộ gõ kiểu Don't Blink: mỗi nhịp 2,25–2,5 giây toàn bộ nền tràn viền lật sang màu điện áp khác, chữ grotesk khổng lồ slam vào trên phiến xoay, con trỏ swoop và sunburst hình học quay.

## Ngữ pháp chuyển động

18 giây, 4 hồi × 4,5 giây, cắt shutter đen/lime ở 4,5/9/13,5s; trong mỗi hồi nền đảo màu cứng ở nhịp trống (lime→trắng, cobalt→đen, coral→lime). Chữ slam bằng spring phân tích, gạch chân và ngoặc nhịp ở góc; hồi cuối khoá nền đen + CTA. Cấm fade chậm, hộp dashboard tĩnh, màu muted.

## Chữ & màu

Lime #BEF264, đen #09090B, cobalt #2563EB, coral #FB7185, trắng #FFFFFF; Inter/SF 900 tracking -4,5px, mono cho pill CLI; phụ đề kinetic_pop tô từng từ; nhạc kinetic_drums + impact/sub_hit.

## Cấu trúc cảnh

STOP SCROLLING → WRITE ONE PROMPT (con trỏ click) → RENDER 60 FPS (sunburst 28 tia) → OWN YOUR STUDIO + CTA hai khổ.

## Hợp chủ đề nào

Hợp: số liệu gây sốc, công nghệ/AI, kinh tế/tài chính, khoa học đời sống, địa lý/lịch sử VN. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, HÌNH. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D thuần, chữ co theo maxWidth safe.w-84. Độ khó 1/5; catalog đã ghi da-co-mau tương đương chu-dong.

## Preset đề xuất mẫu hoá

- Họ mẫu: `chu-dong` · Bảng màu [nền, chính, nhấn]: #BEF264, #09090B, #FB7185 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Chữ slam spring + nền đảo màu cứng đúng nhịp, sunburst quay, con trỏ swoop click.
- Bố cục riêng: Chữ 2 dòng giữa khung trên phiến xoay, pill phụ dưới, phụ đề đáy.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Đã có mẫu tương đương chu-dong trong engine; chỉ cần biến thể đảo nền theo nhịp.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/kinetic-stomp-drums/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `kinetic-stomp-drums`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
