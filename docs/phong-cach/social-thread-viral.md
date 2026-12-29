# Bóc tách chuỗi bài và đoạn chat (`social-thread-viral`)

- Nhóm: 02 Shorts viral & đếm ngược · Tên gốc: Thread & Chat Breakdown · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `kinetic_drums` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Kể chuyện xây dựng công khai, phân tích ROI SaaS.

## Tổng quan hình ảnh

Phim tài liệu xã hội 60fps: bài đăng X nghiêng 3D 4,8M view, chat rò rỉ, hoá đơn zoom quang học và công thức tăng trưởng 3 thẻ; hero chiếm 82–88% khung, chú thích bút marker vẽ tay trên Canvas phủ trên DOM.

## Ngữ pháp chuyển động

4 hồi × 5 giây, cắt flash: bài X rotateX(9deg) rotateY(-10deg) với chỉ số view/like/bookmark dâng; cuộn 3D nối reply vào cửa sổ chat 4 bong bóng + pill reaction; zoom 1,35× vào thẻ audit, vòng tròn sketch đỏ và mũi tên vàng vẽ quanh bằng chứng; 3 trụ Hook+Proof+Open Source tổng hợp thành thanh công thức = 4,8M Reach.

## Chữ & màu

Nền #090D16, xanh verified #1D9BF0, đỏ receipt #F43F5E, vàng highlighter #FACC15, emerald #10B981; sans 900 + mono tabular; phụ đề kinetic_pop; nhạc kinetic_drums + highlighter SFX.

## Cấu trúc cảnh

0–5 bài X hero; 5–10 reply + chat 4 bong bóng; 10–15 zoom hoá đơn $0 Agency Bill; 15–20 giải phẫu công thức viral.

## Hợp chủ đề nào

Hợp: công nghệ/AI, kinh tế/tài chính, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, SỐ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

DOM cho UI xã hội (avatar gradient, tick SVG), Canvas trong suốt cho marker/hạt spark xác định. Độ khó 3/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `infographic` · Bảng màu [nền, chính, nhấn]: #090D16, #1D9BF0, #F43F5E (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Thẻ nghiêng 3D, cuộn nối cảnh, zoom quang học, vòng marker vẽ quanh số bằng chứng.
- Bố cục riêng: Thẻ bài đăng/chat lớn giữa khung, chỉ số dưới thẻ, phụ đề pop đáy.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; mẫu hoá dạng infographic thẻ bài đăng/chat, bỏ nghiêng 3D vẫn giữ chất.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/social-thread-viral/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `social-thread-viral`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
