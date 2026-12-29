# Phim ngắn ngày ra mắt (`product-hunt-teaser`)

- Nhóm: 01 Sản phẩm & ứng dụng · Tên gốc: Launch Day Reel · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Chiến dịch Product Hunt, giới thiệu SaaS độc lập.

## Tổng quan hình ảnh

Trailer ngày ra mắt trên nền kem ấm #FFF7F4, san hô Product Hunt #FF6154 và chrome đen #111827; hero chiếm 82–90% khung, bóng brutalist cứng, chấm lưới ấm.

## Ngữ pháp chuyển động

Cung hook–shatter–proof–trophy 4 hồi × 5 giây, cắt shutter san hô/đen: 6 thẻ hoá đơn/lỗi viền đỏ chất đống nhanh rồi bị đóng dấu STOP PAYING THE TOOL TAX trước 1,0s, đóng băng poster lúc 1,6s; thẻ nổ văng hướng tâm, thẻ flagship lật 180° perspective 1400px lộ UI studio; tường review 2×2 + hộp upvote ▲1.940 đập theo spring; cúp nguyệt quế vàng #1 Product of the Day giữa confetti xác định.

## Chữ & màu

San hô #FF6154, vàng laurel #F59E0B, emerald #10B981; sans 900 tracking -0,03em + monospace cho hoá đơn/CLI; phụ đề swiss_brutal; nhạc editorial_pulse, SFX stamp/shutter.

## Cấu trúc cảnh

0–5s chồng hoá đơn SaaS + dấu STOP; 5–10s nổ tung + lật thẻ UI 100% Free MIT; 10–15s review 5 sao + upvote; 15–20s cúp #1 + URL npx.

## Hợp chủ đề nào

Hợp: công nghệ/AI, kinh tế/tài chính, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, SỐ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

DOM 3D cho thẻ lật/chất đống, Canvas trong suốt cho sóng xung/confetti/phụ đề; quỹ đạo nổ gieo hạt. Độ khó 3/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `infographic` · Bảng màu [nền, chính, nhấn]: #FFF7F4, #FF6154, #111827 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Thẻ chất đống rồi nổ văng, thẻ chính lật 3D, hộp số đập spring, confetti rơi.
- Bố cục riêng: Hero card giữa khung chiếm gần hết, dấu đóng chéo, cúp chính giữa hồi cuối.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; mẫu hoá tốt dạng infographic ra mắt (vấn đề→giải pháp→bằng chứng→cúp).

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/product-hunt-teaser/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `product-hunt-teaser`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
