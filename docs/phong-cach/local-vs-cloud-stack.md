# Kiến trúc AI đám mây và tại máy (`local-vs-cloud-stack`)

- Nhóm: 03 AI & công nghệ · Tên gốc: Cloud vs. Local AI Architecture · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Demo suy luận ngoại tuyến, giải thích chi phí đám mây.

## Tổng quan hình ảnh

Vệt gói tin mint và đỏ oxy hoá; rack và GPU chung một bus vật lý để theo cùng request qua mỗi cắt; cloud trái, local phải ở cả hai khổ (nguồn không cho hex, bảng màu đề xuất từ mô tả).

## Ngữ pháp chuyển động

5 shot × 4 giây: cả hai đích trong khung, Một prompt; push trái vào hàng đợi bão hoà Queue full/Retry after 8s; nghiêng focus lên bản sao thoát, Egress trace 1 copy; kéo hoá đơn răng cưa khỏi đồng hồ đo Token ledger metered; cắt qua bus tới GPU khi khiên đóng, 0ms Queue, 100% Private, $0/tok. Số chốt là GPU cô lập rảnh: queue delay không gồm inference, giá token là phí API, phần cứng/điện riêng.

## Chữ & màu

Mint cho local/gói, đỏ oxy hoá cho cloud/cảnh báo; readout mono trên khung; ngang tiêu đề cạnh hình, dọc tiêu đề trên hình, giữ làn phụ đề dưới; 4 cue phụ đề là lời dẫn, Foley EVENTS, nhạc cyber_grid.

## Cấu trúc cảnh

Một prompt → hàng đợi đầy → bản sao thoát → đồng hồ token → ở lại thiết bị. requestBus vẽ hàng đợi, drawEgress theo bản sao, tokenReceipt lộ usage, gpuDie đổi silhouette phần cứng.

## Hợp chủ đề nào

Hợp: công nghệ/AI, kinh tế/tài chính, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, SỐ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D bus/gói/rack/GPU/khiên/hoá đơn token. Độ khó 3/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `so-sanh` · Bảng màu [nền, chính, nhấn]: #0E1A24, #34D399, #B4552D (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Gói chạy trên bus chung, hàng đợi bão hoà, hoá đơn kéo ra, khiên GPU đóng.
- Bố cục riêng: Cloud trái local phải cố định, tiêu đề cạnh/trên tuỳ khổ.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; họ so-sanh trái-phải mẫu hoá được cho mọi cloud vs local.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/local-vs-cloud-stack/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `local-vs-cloud-stack`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
