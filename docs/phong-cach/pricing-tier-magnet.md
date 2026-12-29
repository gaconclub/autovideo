# Đèn rọi gói giá SaaS (`pricing-tier-magnet`)

- Nhóm: 01 Sản phẩm & ứng dụng · Tên gốc: SaaS Pricing & Pro-Tier Spotlight · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `bento_warm` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Ra mắt bảng giá SaaS, giải thích chu kỳ thanh toán.

## Tổng quan hình ảnh

Ba gói giá xoè như phiến kính chiếu trên nền #0B1421; đường trường lực kéo gói Pro ở giữa về phía ống kính, công tắc thanh toán vật lý gạt sang năm, rồi hoá đơn, đếm ghế và MRR mô hình.

## Ngữ pháp chuyển động

6 shot × 3,34 giây: ba gói xoè ra, trọng lực ưu ái Pro (phóng to/tiến gần), gạt switch sang annual tiết kiệm 20%, cận cảnh giá mỗi ghế, đếm ghế mới, chốt More seats. More MRR. Cận cảnh Pro/hoá đơn/tổng doanh thu đảo ngược bố cục; khổ dọc spotlight nằm trên headline.

## Chữ & màu

Bảng màu nguồn: #0B1421, #B4EADA, #FFC279, #485B7B, #F3F8EF; chữ ngữ cảnh gói giá/hoá đơn; 4 cue phụ đề dải dưới; nhạc bento_warm.

## Cấu trúc cảnh

Ba lối vào → trọng lực chọn Pro → gạt annual → giá mỗi ghế → đếm ghế → thêm ghế thêm MRR. BILLING đặt giá tháng, chiết khấu năm, ghế đầu/cuối; hoá đơn năm chuẩn hoá về một tháng.

## Hợp chủ đề nào

Hợp: kinh tế/tài chính, công nghệ/AI, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, SỐ, ĐƠN VỊ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D giả phối cảnh phiến kính + đường trường lực + switch; số liệu suy từ một cấu hình BILLING duy nhất. Độ khó 3/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `bang-xep-hang` · Bảng màu [nền, chính, nhấn]: #0B1421, #B4EADA, #FFC279 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Ba thẻ xoè, thẻ giữa tiến gần, công tắc gạt, số ghế/MRR đếm lên.
- Bố cục riêng: Ba cột giá, cột giữa nổi bật; cận cảnh hoá đơn đảo phía, phụ đề dải dưới.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; mẫu hoá dạng bảng giá 3 cột, gói giữa phóng to.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/pricing-tier-magnet/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `pricing-tier-magnet`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
