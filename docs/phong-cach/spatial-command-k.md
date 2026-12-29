# Thanh lệnh Command-K phát sáng (`spatial-command-k`)

- Nhóm: 01 Sản phẩm & ứng dụng · Tên gốc: Command-K Spotlight · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Công cụ năng suất cho dev, CLI/IDE AI, nền tảng API.

## Tổng quan hình ảnh

Thanh lệnh ⌘K kính mờ nổi trên nền aurora GLSL sống: dải lụa cyan #38BDF8, violet #C084FC, rose #F43F5E cuộn domain-warp trên nền mận #120826; panel kính có viền specular, phím keycap xúc giác.

## Ngữ pháp chuyển động

4 hồi × 5 giây, cắt flash: thanh tìm kiếm spring vào giữa, gõ từng ký tự xác định kèm vòng xung keycap và caret nhấp nháy; thanh dock lên, 4 dòng kết quả xoè springStagger, vạch chọn chạy 0→3 rồi snap; con trỏ click lúc 10,72s phát sóng xung đồng thời trên HUD 2D và uniform shader; kết bằng 3 thẻ bento kính.

## Chữ & màu

Chữ trắng sương #F8FAFC alpha ≥0,92, cyan cho con trỏ/⌘K, rose cho deploy; phụ đề glass_spatial; nhạc cyber_grid, SFX type_tick/click/pop.

## Cấu trúc cảnh

0–5s gõ Deploy global edge cluster; 5–10s 4 kết quả + điều hướng bàn phím; 10–15s click Ship in 80ms, bản đồ thế giới 6 cung tuyến + 80ms/310 PoPs/1,4M req/s; 15–20s bento + headline Ship At The Speed Of ⌘K.

## Hợp chủ đề nào

Hợp: công nghệ/AI, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, SỐ, NHÃN (đề xuất: cung tuyến bản đồ). Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

WebGL1 fragment shader fbm domain-warp với u_params [bán kính sóng, biên độ, năng lượng, khổ]; lớp kính Canvas 2D trong suốt, cấm fillRect đục che shader. Độ khó 4/5; bản rút gọn thay shader bằng gradient động Canvas.

## Preset đề xuất mẫu hoá

- Họ mẫu: `infographic` · Bảng màu [nền, chính, nhấn]: #120826, #38BDF8, #F43F5E (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Gõ chữ từng ký tự, kết quả xoè stagger, click phát vòng sóng, số đếm chạy.
- Bố cục riêng: Thanh lệnh trung tâm, kết quả xếp dưới; bản đồ/bento chiếm dải giữa, phụ đề đáy.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; mẫu hoá được dạng infographic thanh lệnh, shader aurora là phần tuỳ chọn.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/spatial-command-k/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `spatial-command-k`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
