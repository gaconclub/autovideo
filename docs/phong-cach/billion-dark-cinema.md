# Tiểu luận tài sản tối giản đen (`billion-dark-cinema`)

- Tên gốc: Dark Minimalist Wealth Essay · Nhóm: kinh-doanh-ban-do · Số catalog: 63 · Benchmark: @billioninspire (150K) · Nhạc catalog: docu_drone
- Mô tả catalog: Đường cong tích lũy lặng lẽ trong không gian đen cho bài luận tiết kiệm. Dùng khi: Tiểu luận ngắn về tiết kiệm, kiên nhẫn, tăng trưởng kép.

## Tổng quan hình ảnh
Nền than, thành phố mờ sau, vệt phản chiếu hẹp trên kim loại; chữ serif đậm, từ nhấn vàng cổ cùng màu vật thể, dòng phụ nghiêng ngà. Nguồn không cho hex.

## Ngữ pháp chuyển động
5 cảnh × 4,8 giây đúng một nhịp nhạc: đẩy vào vua cờ → tốt đi một ô → orbit đồng hồ cát → vương miện đúc xoay vào sáng, hai cột mọc → kéo rộng năm cột, đường cong bắt kịp. Chậm, thiền, ít cắt.

## Chữ & màu
Mỗi cảnh tối đa hai dòng ngắn; số là chiều cao cột 1,2,4,8,16 — ghi rõ giả định gấp đôi, không hàm ý lãi suất/kỳ hạn.
Bảng màu preset [nền, chính, nhấn]: #171717, #C9A227, #F5EFE0.

## Cấu trúc cảnh
Kỷ luật lặng → để dành 1 → thời gian → cả hai đồng sinh lời → bốn lần gấp đôi chốt.

## Hợp chủ đề nào
kinh tế/tài chính; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, CỘT, ĐỀ XUẤT: BƯỚC GẤP ĐÔI.
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js/Canvas (quân cờ, đồng hồ cát, cột). Canvas 2D quân cờ/cột/đường cong là đủ, asset gần như không. Độ khó 1/5 — dễ nhất nhóm.
Preset đề xuất: họ mẫu `lai-kep`; chuyển động riêng: Một vật thể biểu tượng mỗi cảnh, cột mọc chậm, đường cong vàng vẽ đuổi theo đỉnh cột. Bố cục riêng: Vật thể và chữ luân phiên hai phía; 9:16 tiêu đề trên, hành động dưới.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/billion-dark-cinema/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 63); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
