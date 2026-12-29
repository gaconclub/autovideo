# Tô sáng câu trích trong sách (`quote-highlighter-reel`)

- Nhóm: 02 Shorts viral & đếm ngược · Tên gốc: Editorial Book Quote Highlighter · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Thơ nguyên tác, trích nhật ký đọc sách.

## Tổng quan hình ảnh

Sổ bìa vải mở ra câu gốc viết cho demo; mực hổ phách đánh dấu cụm đầu, emerald mang phần còn lại của ý; chân dung khắc medallion của tác giả hư cấu Mara Vale (nguồn không cho hex, bảng màu đề xuất).

## Ngữ pháp chuyển động

5 nhịp × 4 giây: foil dập bắt sáng trước khi bìa quay cạnh; ngòi bút đi theo vệt hổ phách qua Leave a little light; hai vệt xanh vẽ phần còn lại xuống trang; chân dung khắc + tên + credit chiếm trang mở; câu đã đánh dấu trở lại đầy đủ với biểu tượng trao tay và Pass it on. Nhịp viết chỉnh bằng offsets, mực dùng bề rộng chữ đo thật.

## Chữ & màu

Serif hệ thống địa phương, sợi giấy sinh thủ tục; ngòi/chữ/giấy chung một phép chiếu nên ngòi luôn trên vệt; nhạc editorial_pulse.

## Cấu trúc cảnh

0–4 bìa/foil; 4–8 gạch hổ phách; 8–12 gạch xanh; 12–16 tác giả; 16–20 câu đầy đủ + trao tay. Thay QUOTE bằng 3 dòng trọn ý, khớp CAPTIONS.

## Hợp chủ đề nào

Hợp: khoa học đời sống, địa lý/lịch sử VN. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D: sách/giấy sợi, vệt dạ quang theo bề rộng chữ, ngòi bút bám vệt. Độ khó 2/5; chân dung khắc là phần tuỳ chọn.

## Preset đề xuất mẫu hoá

- Họ mẫu: `trich-dan` · Bảng màu [nền, chính, nhấn]: #F7EFE0, #D97706, #059669 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Vệt highlight vẽ theo ngòi bút, bìa quay cạnh, câu đầy đủ trở lại cuối.
- Bố cục riêng: Trang sách rộng nông (ngang) hoặc lá cao leading thoáng (dọc), câu giữa trang.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; họ trich-dan mẫu hoá nhanh cho thơ/câu hay/lịch sử.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/quote-highlighter-reel/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `quote-highlighter-reel`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
