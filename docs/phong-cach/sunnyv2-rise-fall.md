# Tài liệu thăng trầm nhà sáng tạo (`sunnyv2-rise-fall`)

- Tên gốc: Creator Rise & Fall Documentary · Nhóm: dieu-tra · Số catalog: 44 · Benchmark: @SunnyV2 (4.4M) · Nhạc catalog: docu_drone
- Mô tả catalog: Theo dõi một kênh lên đỉnh rồi sụp đổ qua số liệu khán giả theo năm. Dùng khi: Hồi cố nhà sáng tạo, câu chuyện phân tích khán giả.

## Tổng quan hình ảnh
Nền đen, chân dung mực đơn sắc tràn khung, cúp nút vàng đúc, đường tăng vàng và đường mất đỏ thẫm; nguồn không cho mã hex.

## Ngữ pháp chuyển động
6 nhịp/24 giây: tiêu đề + gạch đỏ bút chì → đường cong và bộ đếm leo cùng nhau → giữ số đỉnh → nút vỡ 8 mảnh ở giây 12 → đồng hồ 00:00→03:00, số âm chạy tới −4.200.000 → khớp khung mở đầu, ranh giới đỏ răng cưa bò qua mặt.

## Chữ & màu
Chữ hiển thị cực nặng kiểu thumbnail; số đếm và trục dùng chữ thường. Vàng = đỉnh cao, đỏ = mất mát. Bảng màu kèm theo là đề xuất suy từ mô tả, không phải hex của nguồn.
Bảng màu preset [nền, chính, nhấn]: #0B0B0B, #D4AF37, #D92323.

## Cấu trúc cảnh
Câu hỏi sốc → leo đỉnh (đường + đếm) → đỉnh giữ → vỡ → rơi có đồng hồ → câu chốt khớp mở đầu.

## Hợp chủ đề nào
số liệu gây sốc; kinh tế/tài chính; công nghệ/AI.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, CỘT, ĐỀ XUẤT: ĐỈNH | MỐC SỤP.
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D + Three.js (nút vàng vỡ). Chỉ cần chân dung bóng mực vẽ code, đường cong + bộ đếm dùng chung một giá trị nội suy, mảnh vỡ đơn giản. Độ khó 2/5.
Preset đề xuất: họ mẫu `bieu-do`; chuyển động riêng: Đường cong và bộ đếm leo/rơi đồng bộ, gạch đỏ chạy dưới chữ, vết nứt răng cưa lan ở cảnh chốt. Bố cục riêng: Chân dung một phía, tiêu đề/số phía kia; 9:16 chân dung trên, số lớn dưới.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/sunnyv2-rise-fall/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 44); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
