# Sơ đồ bầy tác nhân AI (`agent-swarm-orch`)

- Nhóm: 03 AI & công nghệ · Tên gốc: Multi-Agent Topology · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Ra mắt framework đa tác nhân, demo pipeline tự động.

## Tổng quan hình ảnh

Trung tâm điều khiển bầy tác nhân lấp 88% khung: lõi lục giác Orchestrator phát sáng phân rã prompt thành 6 sandbox kính, cầu dữ liệu cyan/magenta bay theo ống Bezier, vòng tự sửa QA 0,4 giây, hợp nhất thành MP4 master.

## Ngữ pháp chuyển động

4 hồi × 5 giây, cắt flash 0,18s: prompt vào lõi, ống Bezier xoè tới 6 nút; 6 cửa sổ mini sống (code, shader plasma, cột audio, gauge) trong lúc cầu bay; QA chớp amber Text Overlap Caught, xung chẩn đoán bắn ngược về Coder, hot-patch 12,1s tách hộp va chạm, sóng emerald biến 6 nút thành 100% Verified; 6 luồng hội tụ vào thẻ Master MP4 kèm làn timeline/waveform.

## Chữ & màu

Nền #070B19, cyan #38BDF8, violet #A855F7, emerald #10B981, amber #F59E0B; headline Inter 900 hoa 50–66px, mono cho code/telemetry; phụ đề glass_spatial; nhạc cyber_grid + glitch.

## Cấu trúc cảnh

Phân rã 6 việc → 6 sandbox sống → QA bắt lỗi tự sửa → hợp nhất Master MP4 shipped 18s. Cấm node nhỏ giữa nền trống, cấm fillRect đục che domLayer.

## Hợp chủ đề nào

Hợp: công nghệ/AI, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, SỐ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

3 lớp: canvas nền lưới/ống Bezier, DOM kính blur(18px) cửa sổ mini + lõi SVG, Canvas overlay cầu bay/phụ đề. Độ khó 4/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `infographic` · Bảng màu [nền, chính, nhấn]: #070B19, #38BDF8, #10B981 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Cầu dữ liệu bay theo Bezier, nút đổi trạng thái theo sóng, xung lỗi bắn ngược.
- Bố cục riêng: Lõi giữa, nút hai bên (dọc: lõi trên, lưới 2×3 dưới), thẻ kết quả cuối.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; mẫu hoá infographic sơ đồ nút + ống nối, cửa sổ mini rút gọn thành thẻ trạng thái.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/agent-swarm-orch/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `agent-swarm-orch`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
