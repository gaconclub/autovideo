# Trưng bày mô hình 3D tự nạp (`glb-3d-showcase`)

- Nhóm: 01 Sản phẩm & ứng dụng · Tên gốc: Showcase Your Own 3D Model · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Khoe sản phẩm Blender, cắt lớp cơ khí, phần cứng viễn tưởng.

## Tổng quan hình ảnh

Mô hình .glb có rig/animation đặt trên bệ kim loại xước tối trong studio navy; đèn lạnh trên cao và rim cyan bắt vòng máy, pod đồng và ba dải plasma skinned trong lúc camera vòng quanh (nguồn không cho hex, bảng màu đề xuất).

## Ngữ pháp chuyển động

4 shot × 4 giây, rig camera 5 key liên tục: push-in thấp lộ lõi phát sáng; orbit qua vòng con quay và dải skinned; góc cao đóng khung pod quay; pull-back toàn cảnh. Animation mô hình scrub xác định bằng setTime(t), là hàm thuần của t.

## Chữ & màu

Chữ cột trái ở 16:9, dải trên/dưới ở 9:16, luôn tránh vùng chiếu bounds mô hình; headline giới thiệu thả .glb, giải thích scrub xác định và Box3/readcheck, chốt hai khổ.

## Cấu trúc cảnh

0–4 push-in hero; 4–8 orbit vòng/dải; 8–12 góc cao pod; 12–16 pull-back. Quy ước: để .glb (Draco được) vào demo/assets, loadGLB targetSize 4,1 anchor bottom, tự scale/center/ground, registerBounds cho readcheck.

## Hợp chủ đề nào

Hợp: công nghệ/AI, khoa học đời sống. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ (đề xuất: đường dẫn .glb). Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Three.js + GLTFLoader/Draco, starfield thủ tục, đèn studio, chiếu Box3 sang 2D tránh chữ. Asset mẫu orbital-relay.glb gốc của repo, MIT. Độ khó 4/5 và phụ thuộc asset ngoài.

## Preset đề xuất mẫu hoá

- Họ mẫu: `lai-kep` · Bảng màu [nền, chính, nhấn]: #0A1628, #22D3EE, #F59E0B (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Camera orbit/push-in/pull-back quanh vật thể, mô hình tự animate theo t.
- Bố cục riêng: Mô hình trung tâm trên bệ, chữ cột trái hoặc dải trên/dưới.
- Khả thi mẫu hoá: không — Phụ thuộc file .glb người dùng nạp và loader/đăng ký bounds riêng; không có asset thì không có phim.

## Trạng thái sẵn sàng

Chưa có mẫu; chỉ khả thi khi kịch bản được phép nạp file mô hình.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/glb-3d-showcase/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `glb-3d-showcase`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
