# So sánh thủ công và AI chia đôi (`old-vs-new-workflow`)

- Nhóm: 03 AI & công nghệ · Tên gốc: Manual vs. AI Split Comparison · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `kinetic_drums` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): So sánh quy trình dựng, đo thời gian của nhà sáng tạo.

## Tổng quan hình ảnh

Băng đỏ quấn sáu spool dựng trong khi gói cyan chạy giữa terminal và export hoàn thành; hai phương tiện chở cùng một brief, chung vạch đích cạnh nhau ở ngang, hai sàn riêng ở dọc với sàn thủ công trên (nguồn không cho hex, bảng màu đề xuất).

## Ngữ pháp chuyển động

6 shot × 3,33 giây đồng bộ cùng khoảng elapsed: sáu roller căng 8,5 giờ/$450 đối đường thẳng 4 phút/$0; macro index từng cut ingest→export đối một preset nạp sẵn; dial elapsed đầy 510 phút đối kim nhích 4 phút cùng thang; khối cut/làn audio trượt dưới playhead đối một lệnh; marker thủ công vẫn ở ingest trong lúc export tự động qua checkerboard; 34 ô quarter-hour đầy đối 4 phút chiếm một phần ô đầu.

## Chữ & màu

Chữ trắng ấm ngoài khẩu độ chuyển động; giữ gốc đồng hồ, vạch đích, bề rộng ô quarter-hour đồng bộ để hai làn so cùng khoảng; shutter cắt + kinetic_drums theo nhịp operator.

## Cấu trúc cảnh

STEPS sáu bàn giao cộng 510 phút, AI_MIN 4, còn 506 phút tiết kiệm; phí thủ công và phí lệnh tăng thêm 0 là dự án mẫu, đổi ví dụ đổi giá mở/lời dẫn/số cuối cùng dữ liệu.

## Hợp chủ đề nào

Hợp: công nghệ/AI, kinh tế/tài chính, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, SỐ, ĐƠN VỊ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D hai làn đồng bộ thang thời gian, spool/gói/dial/ô lưới. Độ khó 2/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `so-sanh` · Bảng màu [nền, chính, nhấn]: #1F2937, #EF4444, #22D3EE (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Hai làn chạy đồng bộ một đồng hồ, dial/ô thời gian đầy lệch nhau cực đoan.
- Bố cục riêng: Hai sàn cạnh nhau chung vạch đích; dọc sàn thủ công trên, AI dưới.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; họ so-sanh hai làn mẫu hoá rất nhanh cho mọi thủ công vs AI.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/old-vs-new-workflow/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `old-vs-new-workflow`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
