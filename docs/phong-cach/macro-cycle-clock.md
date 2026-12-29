# Bánh răng chu kỳ kinh tế vĩ mô (`macro-cycle-clock`)

- Tên gốc: Macroeconomic Gear Train · Nhóm: kinh-doanh-ban-do · Số catalog: 57 · Benchmark: @principlesbyraydalio (3.21M) · Nhạc catalog: docu_drone
- Mô tả catalog: Cho các bánh răng tín dụng, lãi suất và lạm phát ăn khớp quay vòng. Dùng khi: Chu kỳ kinh tế vĩ mô, ngân hàng trung ương, thanh khoản.

## Tổng quan hình ảnh
Nền mực navy #030921 hạt vải, chữ ngà #FBF8EE, bánh răng đồng thau phản chiếu vàng nhạt, ổ bi men xanh; lạm phát vành đồng đỏ, men oxblood. Hex đồng là đề xuất, nguồn không cho.

## Ngữ pháp chuyển động
6 cảnh/24 giây: trang tiêu đề đồng hồ quét → lãi suất giảm, truyền động tăng tốc → tín dụng nở, lia từ tiền tới mái hiên → giá leo, phản chiếu chạm thẻ giá và nhà → lãi suất tăng, dừng ở 17 giây rồi đảo chiều → vuông góc cả 5 bánh, vẽ lại hai nhánh. Pha răng giữ nguyên khi seek.

## Chữ & màu
Chữ hiển thị nét đơn cao, phụ đề Georgia nghiêng đậm; biểu tượng khắc trên ổ bi đứng yên khi vành quay.
Bảng màu preset [nền, chính, nhấn]: #030921, #FBF8EE, #B87333.

## Cấu trúc cảnh
Tiêu đề cơ chế → nới lỏng → tín dụng → chi tiêu/giá → thắt chặt đảo chiều → toàn hệ thống chốt.

## Hợp chủ đề nào
kinh tế/tài chính; khoa học đời sống.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, THẺ, ĐỀ XUẤT: MẮT XÍCH (từ | tới | chiều).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js extrude bánh răng + Canvas. Canvas 2D vẽ bánh răng răng cưa ăn khớp đúng tỉ số răng là đủ; không cần extrude 3D. Độ khó 3/5.
Preset đề xuất: họ mẫu `infographic`; chuyển động riêng: Bánh răng ăn khớp quay đúng tỉ số, tia sáng truyền theo chuỗi nhân quả, dừng rồi đảo chiều. Bố cục riêng: Cơ cấu giữa, chữ cột bên luân phiên; 9:16 xoay truyền động dọc, biểu tượng giữ thẳng, chữ dưới.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/macro-cycle-clock/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 57); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
