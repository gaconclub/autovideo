# Sa bàn lịch sử tài chính 3D (`finance-diorama-3d`)

- Tên gốc: Stylized Finance History Diorama · Nhóm: kinh-doanh-ban-do · Số catalog: 78 · Benchmark: @DOK_io (10K) · Nhạc catalog: editorial_pulse
- Mô tả catalog: Dựng cảnh thị trường chứng khoán xưa thành sa bàn thu nhỏ sống động. Dùng khi: Lịch sử thị trường chứng khoán, điều tra ngân hàng.

## Tổng quan hình ảnh
Nét umber mảnh, bóng góc trên ve áo, sợi giấy; mực/đêm #19191F/#1C2335, gỗ tếch/đồng #614136/#AB7954, ngà/xanh #F9F2D9/#45635D, số trắng chữ số cuối đỏ #C95356.

## Ngữ pháp chuyển động
5 cắt/24 giây: ga tàu, 4 chữ số năm hiện lần lượt → sàn giao dịch, đường xanh vẽ tới tay giơ, giữ đỉnh sau chime → giao dịch riêng chàm, dolly đèn treo tới bắt tay/giấy → biên nhận trên bàn, dấu từ phải đóng ở 16 giây, nhấc lộ mực → họp sáng, cử chỉ chủ tịch chỉ môi giới, giữ câu hỏi.

## Chữ & màu
Sans nặng cho ngày/câu hỏi chốt, serif khắc cho tiêu đề ngân hàng, ticker trong diềm; đèn báo giá là mũi tên.
Bảng màu preset [nền, chính, nhấn]: #1C2335, #F9F2D9, #C95356.

## Cấu trúc cảnh
Năm/thời điểm → thị trường leo → giao dịch kín → biên nhận bị vô hiệu → câu hỏi điều tra chốt.

## Hợp chủ đề nào
kinh tế/tài chính; ngoài 5 chủ đề: điều tra ngân hàng.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, ĐỀ XUẤT: TRÍCH (câu hỏi chốt).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js phối cảnh nhiều lớp + 5 ảnh WebP nhúng. Phụ thuộc 5 artwork WebP vẽ riêng (nhân vật, ga, thành phố); thay chuyện là vẽ lại. Độ khó 5/5.
Preset đề xuất: họ mẫu `trich-dan`; chuyển động riêng: Chữ số năm hiện lần lượt, đường giá vẽ tới đỉnh, dấu đóng vô hiệu giấy, câu hỏi giữ cuối. Bố cục riêng: Khẩu độ điện ảnh matte ngang; 9:16 mở toàn chiều cao, ngày trên, câu hỏi vùng an toàn dưới.
Khả thi mẫu hoá nhanh: không — Cần bộ tranh nhân vật/bối cảnh vẽ riêng từng vụ; preset trích dẫn chỉ giữ được nhịp dấu đóng và câu hỏi.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu; chưa khả thi mẫu hoá nhanh (xem lý do trong nhom-2.json).

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/finance-diorama-3d/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 78); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `dang-cu-3d`, biến thể hình `sa-ban-tai-chinh`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/finance-diorama-3d.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: khối đẳng cự vẽ code thay mesh 3D/asset gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
