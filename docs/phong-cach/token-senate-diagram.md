# Sơ đồ quân cờ nghị viện (`token-senate-diagram`)

- Tên gốc: Senate Token Diagram · Nhóm: kinh-doanh-ban-do · Số catalog: 76 · Benchmark: @HistoriaCivilis (1.09M) · Nhạc catalog: docu_drone
- Mô tả catalog: Dùng quân cờ trên mặt phẳng để cho thấy phe phái bỏ phiếu và đổi phe. Dùng khi: Bỏ phiếu nghị viện, tái sắp xếp phe phái.

## Tổng quan hình ảnh
Tham chiếu Historia Civilis: sao xanh, chữ vàng viền đen, khắc tròn; ghế/cột/mosaic lùi sau quân cờ. Nguồn không cho hex, bảng màu là đề xuất.

## Ngữ pháp chuyển động
4 nhịp/24 giây: tiêu đề ba bông lúa khắc → cảng ba hàng lúa đối ba tàu trống → nghị viện dài 12 giây, click khô mỗi hàng quân, im lặng trên drone lúc do dự → lúa chất lên tàu, máy theo tàu ra khơi. Máy vuông góc mặt phẳng, cắt cứng, chuyển động ngắn dứt khoát.

## Chữ & màu
Tên, tổng số, ngày, chú thích luôn đứng thẳng; viền nặng nhất cho quân và tiêu đề.
Bảng màu preset [nền, chính, nhấn]: #F2E8D0, #2456A6, #C1272D.

## Cấu trúc cảnh
Vấn đề (hàng hoá) → bối cảnh cảng → bỏ phiếu hoà + đổi phe → hệ quả thực thi.

## Hợp chủ đề nào
địa lý/lịch sử VN; số liệu gây sốc; ngoài 5 chủ đề: bỏ phiếu/phe phái.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, THẺ, SỐ, ĐỀ XUẤT: PHE (tên | số quân), ĐỀ XUẤT: NGƯỜI ĐỔI PHE.
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D (quân cờ mặt phẳng). Canvas 2D lưới quân cờ + đếm + một quân di chuyển; gần như không asset. Độ khó 1/5.
Preset đề xuất: họ mẫu `infographic`; chuyển động riêng: Quân cờ bật theo hàng kèm click, tổng số cập nhật, một quân viền vàng dừng rồi bước qua phe kia. Bố cục riêng: Mặt phẳng vuông góc, hai phe hai phía; 9:16 mỗi phe 2 cột × 6, cảng xoay dọc.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/token-senate-diagram/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 76); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
