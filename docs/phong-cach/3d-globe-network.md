# Mạng cáp biển và quỹ đạo 3D (`3d-globe-network`)

- Tên gốc: 3D Subsea & Orbital Network · Nhóm: kinh-doanh-ban-do · Số catalog: 54 · Benchmark: @neoexplains (3.05M) · Nhạc catalog: docu_drone
- Mô tả catalog: Theo tín hiệu vượt đại dương qua cáp biển và vệ tinh trên quả địa cầu 3D. Dùng khi: Hạ tầng đám mây toàn cầu, cáp biển và vệ tinh.

## Tổng quan hình ảnh
Studio #142235→#344A61, vỏ sứ #ECF2F6, sọc men #1761AB lặp trên cáp/trạm lặp, radio cyan #65CEDD, đường quang cam #FFAD52 lõi sáng chạy.

## Ngữ pháp chuyển động
6 cắt 4 giây: trôi qua đại dương, xung đầu tiên → vệt nối hai thành phố → vỏ cáp/armor trượt lùi khác tốc độ lộ sợi → xung mờ vào trạm, sáng lên, ra tiếp → vệ tinh, tín hiệu lên/xuống → kéo rộng mạng tuyến lan ra.

## Chữ & màu
Serif cho mở đầu/tiêu đề quỹ đạo, sans nặng cho từ đích; nhãn ngắn quanh mô hình, đường tóc chạm chi tiết.
Bảng màu preset [nền, chính, nhấn]: #142235, #ECF2F6, #FFAD52.

## Cấu trúc cảnh
Tuyến toàn cảnh → hai đầu mối → cắt lớp cáp → trạm lặp → vệ tinh → mạng lưới chốt.

## Hợp chủ đề nào
công nghệ/AI; địa lý/lịch sử VN; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, ĐỀ XUẤT: TUYẾN (điểm đi | điểm đến).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js (địa cầu shader) + Canvas nhãn. Địa cầu cần polygon đất Natural Earth rút gọn + shader; mẫu hoá Canvas: vòng tròn địa cầu phẳng + cung tuyến + xung chạy, cảnh cắt lớp cáp vẽ 2D. Độ khó 3/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Cung tuyến vẽ dần, xung sáng chạy dọc tuyến, lớp cáp tách ra, tín hiệu lên/xuống vệ tinh. Bố cục riêng: Địa cầu một phía, tiêu đề phía kia; 9:16 tiêu đề trên địa cầu, cặp thành phố nghiêng chéo.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/3d-globe-network/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 54); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
