# Lưới Bento kiểu keynote (`bento-keynote`)

- Nhóm: 01 Sản phẩm & ứng dụng · Tên gốc: Keynote Bento Grid · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Ra mắt phần cứng, tổng kết năng lực và điểm chuẩn mô hình AI.

## Tổng quan hình ảnh

Lưới 6 ô bento trắng satin trên sân bạc kiến trúc sáng #ECEFF4 kiểu keynote Apple Park, đường kẻ drafting mảnh; mỗi ô là một thông số sống: die thần kinh 16 lõi, đồng hồ 120 FPS, thanh pin 22×, $0 API, hai khổ hình, phổ âm -14 LUFS.

## Ngữ pháp chuyển động

Camera ảo biến lưới thành set vật lý: 6 thẻ snap-in springStagger; dive zoom 2,3× vào ô die với 24 vệt mạch PCB và gói sáng chạy, ô phụ mờ alpha 0,24 tắt chữ; whip-pan ngang 0,55s easeInOutQuart từ ô 120 FPS sang ô pin ở zoom 1,82; pull-back zoom 1,0, vệt sheen titan chéo. Cắt shutter ở 5/10/15s.

## Chữ & màu

Mực đá #0F172A, cobalt #2563EB, violet #7C3AED, cam titan #F97316; chữ keynote sắc, phụ đề swiss_brutal; nhạc editorial_pulse.

## Cấu trúc cảnh

0–5s 6 ô snap-in; 5–10s macro die 48 TOPS; 10–15s whip-pan 120 FPS→22×; 15–20s tường thông số đầy đủ + thesis.

## Hợp chủ đề nào

Hợp: công nghệ/AI, số liệu gây sốc, kinh tế/tài chính. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, SỐ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D thuần + useCamera (zoom/pan), mỗi ô một hàm vẽ mini (tachometer, thanh segment, spectrum). Không asset ngoài. Độ khó 3/5, chủ yếu ở kỷ luật mờ ô phụ khi zoom.

## Preset đề xuất mẫu hoá

- Họ mẫu: `infographic` · Bảng màu [nền, chính, nhấn]: #ECEFF4, #2563EB, #F97316 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Thẻ snap-in stagger, camera dive vào ô, whip-pan giữa hai ô, pull-back toàn lưới.
- Bố cục riêng: Lưới 3×2 (16:9) hoặc 2×3 (9:16), headline trên, phụ đề đáy.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; rất hợp mẫu hoá infographic 6 ô, THẺ hiện có chứa đủ dữ liệu ô.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/bento-keynote/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `bento-keynote`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
