# Tham quan terminal kính mờ (`cli-terminal-launch`)

- Nhóm: 03 AI & công nghệ · Tên gốc: Frosted CLI Walkthrough · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Ra mắt CLI mã nguồn mở, trailer cho README GitHub.

## Tổng quan hình ảnh

Terminal kính mờ Warp/Ghostty blur(28px) trên wallpaper aurora indigo/cyan/fuchsia kiểu macOS Sonoma; cửa sổ lấp 84% khung thay cho quay màn hình đen phẳng.

## Ngữ pháp chuyển động

4 hồi × 5 giây: cửa sổ nghiêng spring perspective 1400px, banner khối gradient, gõ lệnh tô màu nhanh, 3 thẻ pre-flight; thanh tiến trình khối song song vọt 100% (140/90/55ms), sparkline SVG CPU/GPU/jitter cập nhật mỗi frame; chia workspace, cửa sổ Preview Player pop spring lộ render chip/rocket + banner đã lưu MP4; thẻ cài đặt hero npm i -g + sao GitHub/MIT/hai khổ. Gõ/tiến trình/tilt đều hàm thuần của t.

## Chữ & màu

Nền kính #0B1021 alpha 78–86%, cyan #22D3EE, tím #A855F7, emerald #4ADE80, vàng #FACC15 cho dấu $/latency/sao; mono 27–34px khổ dọc; phụ đề terminal_cli, cắt flash; SFX theo bảng mốc (whoosh 0,2s, type_tick 0,65s, chime 6,4s...).

## Cấu trúc cảnh

Gõ lệnh render → pipeline đa luồng + sparkline → split preview → thẻ cài đặt. Đổi CMD_FULL, 3 hàng benchmark, cảnh preview SVG là đổi sản phẩm.

## Hợp chủ đề nào

Hợp: công nghệ/AI, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, SỐ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

DOM kính backdrop-filter + SVG inline; Canvas trong suốt cho chữ/phụ đề/cắt. Độ khó 3/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `infographic` · Bảng màu [nền, chính, nhấn]: #0B1021, #22D3EE, #4ADE80 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Gõ từng ký tự tô màu, thanh khối vọt 100%, cửa sổ chia/pop spring.
- Bố cục riêng: Cửa sổ terminal lớn giữa; dọc xếp thẻ telemetry, split trên/dưới.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; mẫu hoá infographic terminal gõ lệnh dùng mọi công cụ dòng lệnh.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/cli-terminal-launch/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `cli-terminal-launch`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
