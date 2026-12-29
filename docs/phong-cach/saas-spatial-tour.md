# Tham quan giao diện kính không gian (`saas-spatial-tour`)

- Nhóm: 01 Sản phẩm & ứng dụng · Tên gốc: Spatial Glass Walkthrough · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Giới thiệu SaaS B2B, không gian làm việc AI, tính năng đám mây.

## Tổng quan hình ảnh

Tham quan SaaS B2B như phim keynote: cửa sổ kính mờ 3D khổng lồ chiếm 80–88% khung hình trên nền tím than #0B0720, ba quầng sáng thể tích trôi và lưới kiến trúc mờ; giao diện có sidebar, thẻ workflow AI, pill trạng thái, sparkline SVG.

## Ngữ pháp chuyển động

4 hồi × 5 giây, cắt flash cyan-tím ở 5/10/15s. Cửa sổ nghiêng rotateX(14deg) rotateY(-16deg); con trỏ lướt và click lúc 5,8s tạo vòng sóng; modal ⌘K bật translateZ(90px) bằng spring; camera zoom/tilt sang cánh phân tích, toast đăng ký nổi translateZ(120px); cuối là bộ ba thẻ kính đối xứng. Mọi chuyển động là hàm xác định của t, cấm Math.random.

## Chữ & màu

Indigo #6366F1, cyan #38BDF8, magenta #EC4899, chữ trắng #F8FAFC; headline sans 900, tracking -0,03em, 56–64px, pill eyebrow phát sáng; phụ đề glass_spatial; nhạc cyber_grid.

## Cấu trúc cảnh

0–5s workspace kính 3D; 5–10s con trỏ click Auto-Ship + bảng lệnh ⌘K 4 hành động; 10–15s MRR $12.400→$94.800 (+664%) trên 12 cột + 3 toast; 15–20s triptych thẻ kính + CTA Start Free.

## Hợp chủ đề nào

Hợp: công nghệ/AI, kinh tế/tài chính, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, SỐ, THẺ, CỘT, ĐƠN VỊ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

DOM/CSS3 perspective 1300px + backdrop-filter blur(24px) trong domLayer, Canvas trong suốt phía trên cho phụ đề; SVG inline cho sparkline. Không cần asset ngoài. Độ khó 4/5 vì nhiều lớp 3D và hai bố cục khổ.

## Preset đề xuất mẫu hoá

- Họ mẫu: `infographic` · Bảng màu [nền, chính, nhấn]: #0B0720, #6366F1, #38BDF8 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Thẻ kính nghiêng 3D, con trỏ click phát vòng sóng, modal bật về phía người xem bằng spring.
- Bố cục riêng: Một cửa sổ kính lớn chiếm gần hết khung, headline trên, phụ đề viên nang kính ở đáy.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; mẫu hoá được dạng infographic kính mờ rút gọn (bỏ bớt lớp translateZ).

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/saas-spatial-tour/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `saas-spatial-tour`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
