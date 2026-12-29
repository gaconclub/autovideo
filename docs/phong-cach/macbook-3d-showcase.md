# Ra mắt laptop titan 3D (`macbook-3d-showcase`)

- Nhóm: 01 Sản phẩm & ứng dụng · Tên gốc: Titanium Laptop Reveal · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `minimal_pad` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Ra mắt sản phẩm, đăng Product Hunt, thông báo trên X.

## Tổng quan hình ảnh

Laptop kim loại có bản lề đặt trên bệ sứ trong studio sweep liên tục, ánh sáng ban ngày bắt vát cạnh máy, từng phím và mép màn hình; màn hình là dải ruy-băng xanh gấp nếp vẽ trực tiếp trên CanvasTexture 2304×1404.

## Ngữ pháp chuyển động

Một cú máy liên tục 20 giây, 4 nhịp 5 giây: máy quay rời cạnh máy khi nắp mở, orbit quanh tới gần nếp gấp trên màn hình, qua phía bên kia bàn phím, rồi pull-back về chính diện. Không cắt cảnh; chuyển động camera mượt kiểu quảng cáo phần cứng.

## Chữ & màu

Nguồn không cho mã hex; màu chủ đạo là kim loại sáng, sứ trắng, ruy-băng xanh dương trên màn hình (bảng màu kèm theo là đề xuất). Chữ là tên repo, tagline, số sao và lệnh cài đặt giữ trên một dòng, co vừa cả hai khổ.

## Cấu trúc cảnh

0–5s mở nắp + giới thiệu tên/tagline; 5–10s orbit sát màn hình; 10–15s qua bàn phím, hiện số sao kèm tên owner/repo; 15–20s pull-back, lệnh cài đặt phía trên màn hình.

## Hợp chủ đề nào

Hợp: công nghệ/AI. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, SỐ, THẺ (đề xuất: tên repo; lệnh cài đặt). Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Three.js: builder laptop dùng chung (thân, trục bản lề, viền, canvas màn hình) cộng bo góc, cổng, lưới loa, bàn phím instanced; binder nhận payload mã hoá. Asset: mô hình laptop dựng bằng code. Độ khó mẫu hoá 5/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `lai-kep` · Bảng màu [nền, chính, nhấn]: #E8EDF2, #2F6FED, #111827 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Orbit một cú máy liên tục quanh vật thể, nắp mở ở nhịp đầu, chữ bám theo nhịp camera.
- Bố cục riêng: Vật thể 3D chính giữa trên bệ, chữ ở dải trên/dưới tránh vùng chiếu của mô hình.
- Khả thi mẫu hoá: không — Cần dựng laptop 3D có bản lề/bàn phím instanced riêng; không rút thành preset 2D mà giữ được bản sắc.

## Trạng thái sẵn sàng

Chưa có mẫu trong engine (chỉ có ban-do-vox/chu-dong/bieu-do/nguoi-que); hoãn mẫu hoá.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/macbook-3d-showcase/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `macbook-3d-showcase`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `dang-cu-3d`, biến thể hình `laptop`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/macbook-3d-showcase.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: khối đẳng cự vẽ code thay mesh 3D/asset gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
