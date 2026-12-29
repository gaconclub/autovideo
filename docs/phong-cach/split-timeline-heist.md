# Vụ trộm hai dòng thời gian (`split-timeline-heist`)

- Tên gốc: Split Timeline Heist · Nhóm: dieu-tra · Số catalog: 43 · Benchmark: @primalspace (1.95M) · Nhạc catalog: docu_drone
- Mô tả catalog: Chạy song song hai dòng thời gian để dựng lại vụ trốn thoát từng giây. Dùng khi: Dựng lại vụ trộm và đào tẩu, lời kể nhân chứng song song.

## Tổng quan hình ảnh
Phố đá vôi nhạt #C5B8A4, cửa sổ gần đen #17232B, một nhân vật cam #FF560B duy nhất mang hành động; bố cục chéo, vệt phản chiếu chạy trên nóc xe/kính.

## Ngữ pháp chuyển động
Mở quay chậm cực độ quanh nhân vật lơ lửng → flashback '10 giây trước' → chia đôi khung, đồng hồ đếm ngược phần mười giây → hợp nhất cú rơi → tẩu thoát không chữ → crane lên cửa sổ trống.

## Chữ & màu
Chữ hoa trắng nặng trên hai dải đỏ son #F32809 cắt vừa độ dài dòng; mũi tên cong trắng chỉ nhân vật rồi chỉ ô cửa trống.
Bảng màu preset [nền, chính, nhấn]: #C5B8A4, #17232B, #FF560B.

## Cấu trúc cảnh
Kết cục trước → quay lại trước đó → song song hai góc + đồng hồ → hợp nhất → hệ quả → khung trống chốt.

## Hợp chủ đề nào
ngoài 5 chủ đề: dựng lại vụ trốn thoát; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, ĐỀ XUẤT: MỐC (giây đếm ngược), ĐỀ XUẤT: GÓC A | GÓC B.
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js trực giao (một thế giới, hai máy quay). Gốc: một thế giới Three.js, hai viewport đồng bộ. Mẫu hoá: chia đôi khung Canvas với bóng người/xe phẳng + đồng hồ đếm ngược, bỏ mô hình phố 3D. Độ khó 3/5.
Preset đề xuất: họ mẫu `dong-thoi-gian`; chuyển động riêng: Chia đôi khung hai góc đồng bộ, đồng hồ đếm ngược chạy, rồi hợp nhất đúng khoảnh khắc chạm đất. Bố cục riêng: 16:9 chia trái/phải, 9:16 chia trên/dưới, đồng hồ nằm trên đường nối; tiêu đề dải đỏ ở mở đầu.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/split-timeline-heist/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 43); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
