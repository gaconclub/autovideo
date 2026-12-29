# Thanh trượt trước và sau (`before-after-ux-slider`)

- Nhóm: 01 Sản phẩm & ứng dụng · Tên gốc: Before & After Split Wipe · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Ra mắt bản thiết kế lại, case study UX, tối ưu thanh toán.

## Tổng quan hình ảnh

Sổ tay dã ngoại minh hoạ làm neo chung cho hai thiết kế thanh toán đặt đúng cùng vị trí; tay cầm laser mở dần bố cục mới trên nền #101322, tím #B7AAFF và xanh #ACF3AE.

## Ngữ pháp chuyển động

6 shot × 3,34 giây trong 20 giây: thanh chia quét qua so sánh, quét ngược lại qua form cũ bận rộn rồi mới lộ hai tỉ lệ chuyển đổi. Hai bố cục giữ register tuyệt đối qua cả hai lượt quét; bản live kéo chuột/phím mũi tên được, phát tiếp từ vị trí đó. Nhịp đều, điểm nhấn là seam di chuyển.

## Chữ & màu

Bảng màu nguồn: #101322, #B7AAFF, #ACF3AE, #444661, #F5F3FC; chữ ngữ cảnh trên khung (Field Notes, Legacy/Revised checkout), 4 cue phụ đề ở dải dưới riêng cả hai khổ; nhạc editorial_pulse.

## Cấu trúc cảnh

Một đơn hai luồng → quá nhiều lựa chọn → trượt để so → một hành động rõ → kiểm lại seam → +214% chuyển đổi (lift tương đối A/B minh hoạ).

## Hợp chủ đề nào

Hợp: công nghệ/AI, kinh tế/tài chính, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, SỐ, THẺ (đề xuất: nhãn trái/phải). Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D: vẽ hai bố cục, clip theo vị trí tay cầm, tay cầm laser + nhãn hai phía. Asset là hình minh hoạ dùng chung vẽ bằng code. Độ khó 2/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `so-sanh` · Bảng màu [nền, chính, nhấn]: #101322, #B7AAFF, #ACF3AE (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Seam quét qua rồi quét ngược kiểm chứng, số kết quả bật ở cuối.
- Bố cục riêng: Một khung sản phẩm trung tâm bị chia đôi bởi tay cầm dọc, nhãn hai phía, phụ đề dải dưới.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; ứng viên mẫu hoá sớm nhất nhóm sản phẩm, họ so-sanh.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/before-after-ux-slider/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `before-after-ux-slider`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
