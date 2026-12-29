# Sơ đồ vệt hạm đội (`flotilla-track-diagram`)

- Tên gốc: Flotilla Track Diagram · Nhóm: kinh-doanh-ban-do · Số catalog: 77 · Benchmark: @historigraph (530K) · Nhạc catalog: docu_drone
- Mô tả catalog: Theo hai dòng sự kiện hải chiến song song bằng vệt đường đi của tàu. Dùng khi: Lịch sử hải quân, dòng thời gian sự kiện song song.

## Tổng quan hình ảnh
Viền xanh cỏ, tiêu đề vàng nặng, cờ hiệu màu đầy đủ, silhouette hai thang đo; bọt nhạt tách boong vàng/thân cyan khỏi nước, trắng sáng nhất cho vệt đứt. Nguồn không cho hex.

## Ngữ pháp chuyển động
5 nhịp/24 giây: hai trận cùng lúc, đồng hồ quay về sáng → gần tàu A, một dấu trên boong → sang tàu B, bốn vệt mở quạt → B mờ trước, chớp thứ hai kéo mắt về A → đếm tổn thất thứ hai, trở lại khung mở so hai lịch sử. Chỉ chìm mới tăng bộ đếm.

## Chữ & màu
Ngày, tiêu đề, chú thích, rail thời gian ở lớp màn hình; đồng hồ và số tổn thất đọc cùng nhau.
Bảng màu preset [nền, chính, nhấn]: #0B2A5B, #FFD21F, #FFFFFF.

## Cấu trúc cảnh
Toàn cảnh hai trận + quay thời gian → trận A → trận B → tổn thất thứ hai → so sánh chốt.

## Hợp chủ đề nào
địa lý/lịch sử VN; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, ĐỀ XUẤT: ĐƠN VỊ (tên | vệt), ĐỀ XUẤT: MỐC (giờ | sự kiện).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js trực giao + Canvas biểu đồ. Canvas 2D silhouette tàu + vệt đứt + đồng hồ/bộ đếm. Độ khó 2/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Vệt đứt vẽ sau tàu, chớp cam tại điểm trúng, tàu mờ dần khi chìm, bộ đếm tăng, đồng hồ chạy. Bố cục riêng: Tiêu đề góc trên phải trống; 9:16 hai trận xếp dưới tiêu đề.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/flotilla-track-diagram/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 77); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
