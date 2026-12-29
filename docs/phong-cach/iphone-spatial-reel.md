# Studio 3D cho ứng dụng di động (`iphone-spatial-reel`)

- Nhóm: 01 Sản phẩm & ứng dụng · Tên gốc: Mobile Studio Reel · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `bento_warm` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Ra mắt app iOS/Android, trợ lý giọng nói AI, fintech.

## Tổng quan hình ảnh

Điện thoại titan sa mạc trong cyclorama kiến trúc ấm #F5EFE6→#EAE2D3, khác hẳn render phòng tối; màn hình sống 540×1120: Dynamic Island nở thành viên nang trợ lý AI với sóng giọng 22 cột, vòng doanh thu nhiều đoạn, thẻ fintech trượt ngang.

## Ngữ pháp chuyển động

4 hồi × 5 giây, cắt shutter ở 5/10/15s: máy trồi lên kèm xoay giảm chấn -1,25π→0,26 rad; dolly sát bezel trên khi Dynamic Island bung bằng spring, đường dẫn vector bám neo 3D; nghiêng compound pitch/yaw giữa 4 thẻ chỉ số kính mờ; crane pull-back về lockup biên tập bất đối xứng.

## Chữ & màu

Mực than #111827, cobalt #2563EB, magenta #EC4899, mint #10B981 trên nền kem ấm; chữ Swiss đậm, phụ đề swiss_brutal nền than; nhạc bento_warm, 9 cue SFX.

## Cấu trúc cảnh

0–5s máy xoay trồi lên; 5–10s macro Dynamic Island + sóng giọng; 10–15s nghiêng hai góc + quỹ đạo 4 chỉ số (+38,4%, 12ms, 60FPS, $0 API); 15–20s lockup hero.

## Hợp chủ đề nào

Hợp: công nghệ/AI, kinh tế/tài chính. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, SỐ, THẺ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Three.js build3DPhone: slab PBR metalness 0,9 roughness 0,18, CanvasTexture 60fps, rig 3 đèn (hemisphere, key, rim cobalt quay, fill magenta). Asset dựng bằng code. Độ khó 5/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `lai-kep` · Bảng màu [nền, chính, nhấn]: #F5EFE6, #2563EB, #EC4899 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Máy trồi-xoay giảm chấn, dolly macro, nghiêng compound, crane pull-back; thẻ chỉ số bay quanh.
- Bố cục riêng: Điện thoại lệch phải (16:9) hoặc hạ thấp giữa khung (9:16), khối chữ biên tập đối diện.
- Khả thi mẫu hoá: không — Cần chassis điện thoại PBR 3D và màn hình sống 540×1120 riêng; preset 2D không giữ được chất studio 3D.

## Trạng thái sẵn sàng

Chưa có mẫu; hoãn, chỉ làm khi có nhu cầu ra mắt app thật.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/iphone-spatial-reel/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `iphone-spatial-reel`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `dang-cu-3d`, biến thể hình `dien-thoai`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/iphone-spatial-reel.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: khối đẳng cự vẽ code thay mesh 3D/asset gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
