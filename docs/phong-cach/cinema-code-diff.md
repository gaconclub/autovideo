# So sánh mã và biểu đồ lửa (`cinema-code-diff`)

- Nhóm: 03 AI & công nghệ · Tên gốc: Code Diff & Flamegraph · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Ghi chú phát hành công cụ dev, case study tăng tốc độ.

## Tổng quan hình ảnh

Refactor code thành điện ảnh kiểu GitHub Dark/Tokyo Night: code tô màu cú pháp sắc nét cặp telemetry profiler, hotspot đỏ đập, hàng diff trừ/cộng sụp vật lý, flamegraph CPU nén, ma trận CI 148 test.

## Ngữ pháp chuyển động

4 hồi × 5 giây, cắt shutter xanh: IDE hero lộ vòng lặp lồng O(n²), dải nhiệt đỏ đập sau dòng 14–18, latency P99 840ms vọt; diff hợp nhất, hàng đỏ nén mờ, hàng xanh HashMap trượt vào sau tia laser quét; flamegraph sụp 98,4% thành lát 0,45%, đếm latency 840→3,8ms (220×), heap 412→18MB; thẻ CI 148 chấm sáng sóng emerald.

## Chữ & màu

Nền #0D1117, pane #161B22, đỏ #F85149, xanh #3FB950, xanh dương #58A6FF, orchid #D2A8FF; mono 600–700 pitch 46px, code giữ 21–25px tối đa 7–8 dòng; phụ đề terminal_cli; nhạc editorial_pulse + type_tick.

## Cấu trúc cảnh

Hotspot O(n²) → diff trừ/cộng → flamegraph + speedup → CI 148/148. Token hoá mỗi dòng thành cặp [chữ, màu]; số thật thay vào counter/ma trận.

## Hợp chủ đề nào

Hợp: công nghệ/AI, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, SỐ, CỘT. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas/DOM vẽ cửa sổ IDE, token màu, diff, flamegraph, chấm CI; mọi jitter xác định theo t. Độ khó 3/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `so-sanh` · Bảng màu [nền, chính, nhấn]: #0D1117, #F85149, #3FB950 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Hàng diff nén/trượt, laser quét, flamegraph nén, số đếm tụt, chấm CI sáng sóng.
- Bố cục riêng: Cửa sổ IDE rộng; dọc code trên thẻ telemetry dưới, chừa thanh terminal đáy.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; họ so-sanh biến thể code diff dùng lại cho mọi tối ưu/hiệu năng.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/cinema-code-diff/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `cinema-code-diff`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
