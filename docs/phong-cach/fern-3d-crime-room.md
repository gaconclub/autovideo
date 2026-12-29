# Hiện trường tội phạm 3D đẳng cự (`fern-3d-crime-room`)

- Tên gốc: 3D Isometric Crime Scene · Nhóm: dieu-tra · Số catalog: 46 · Benchmark: @fern-tv (5.77M) · Nhạc catalog: docu_drone
- Mô tả catalog: Dựng căn phòng vụ án dạng khối 3D để lần theo vị trí từng người. Dùng khi: Điều tra không gian, dòng thời gian nhân chứng.

## Tổng quan hình ảnh
Thép/bê tông lạnh, hổ phách cho bàn, cyan cho vệt camera, đỏ thẫm cho điểm cắt tia; thẻ bằng chứng gấp mở. Nguồn không cho hex.

## Ngữ pháp chuyển động
Máy quay orbit→đẩy→theo nhân vật→nâng thành mặt bằng đo đạc, các chuyển cảnh chồng lấn easing 2–5 giây, khoảng cách máy quay nội suy logarit. Ba mốc: bước đầu, cắt tia, dáng cuối.

## Chữ & màu
Đồng hồ cảnh trên cùng (giờ:phút:giây:khung), thước dưới 44 vạch × 15 cm. Thẻ bằng chứng chỉ ở cảnh rộng, băng chú thích tránh tia đỏ.
Bảng màu preset [nền, chính, nhấn]: #2B343B, #8A97A3, #D83A3A.

## Cấu trúc cảnh
Toàn phòng + thẻ → cửa mở, nhân vật xuất hiện → đi qua tia → mặt bằng từ trên + kết luận đo đạc.

## Hợp chủ đề nào
ngoài 5 chủ đề: hiện trường tội phạm; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, ĐỀ XUẤT: MỐC (thời gian hiện trường), ĐỀ XUẤT: KHOẢNG CÁCH.
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js (phòng đẳng cự, IK chân, thẻ bằng chứng). Cần mô hình phòng, cửa/bánh xe có pivot riêng, đi bộ IK hai khớp, mặt bằng cùng máy quay. Không rút gọn mà vẫn giữ chất được trong đợt mẫu hoá nhanh. Độ khó 5/5.
Preset đề xuất: họ mẫu `infographic`; chuyển động riêng: Nhân vật đi qua phòng cắt lớp, tia đỏ loé khi bị cắt, thước và đồng hồ chạy đồng bộ, kết bằng mặt bằng. Bố cục riêng: Phòng đẳng cự giữa khung, đồng hồ trên, thước dưới; 9:16 tiêu đề trên phòng, thước hàng riêng.
Khả thi mẫu hoá nhanh: không — Cần mô hình phòng 3D + nhân vật đi bộ IK + mặt bằng đo đạc riêng từng vụ; không mẫu hoá nhanh bằng preset 2D mà không mất chất cốt lõi.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu; chưa khả thi mẫu hoá nhanh (xem lý do trong nhom-2.json).

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/fern-3d-crime-room/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 46); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `dang-cu-3d`, biến thể hình `phong-vu-an`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/fern-3d-crime-room.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: khối đẳng cự vẽ code thay mesh 3D/asset gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
