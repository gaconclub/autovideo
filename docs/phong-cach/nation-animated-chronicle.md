# Biên niên sử quốc gia hoạt hình (`nation-animated-chronicle`)

- Tên gốc: Nation Animated Chronicle · Nhóm: kinh-doanh-ban-do · Số catalog: 73 · Benchmark: @Suibhne (686K) · Nhạc catalog: docu_drone
- Mô tả catalog: Kể lịch sử một quốc gia qua các lần chia cắt và tái hợp trên bản đồ. Dùng khi: Lịch sử quốc gia, biên giới dịch chuyển.

## Tổng quan hình ảnh
Rèm nhung gấp sâu, nhân vật tóc giả/mũ lông silhouette riêng; thủ đô neo cố định, xanh Phổ/xanh Nga/ochre Áo lan vào đỏ, mép sáng di động, nét đứt giữ biên cũ. Nguồn không cho hex.

## Ngữ pháp chuyển động
Mở 4,5 giây nhân vật liếc trước khi với tay, atlas nghiêng về người xem → ba mốc chia cắt cách đều trên thước chương, màu lan theo biên → quét trắng-đỏ tới cờ mọc trên thủ đô, parallax mái/tháp, giữ ngày độc lập.

## Chữ & màu
Chữ ngà nặng viền mực; 9:16 người nói trong khung mạ vàng trên bản đồ, chú thích hai dòng theo nghĩa.
Bảng màu preset [nền, chính, nhấn]: #3A0F1E, #B03040, #F5EFE0.

## Cấu trúc cảnh
Triều đình + bản đồ nguyên vẹn → từng lần chia cắt → biểu tượng hồi sinh + ngày chốt.

## Hợp chủ đề nào
địa lý/lịch sử VN.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, ĐỀ XUẤT: MỐC (năm | phe nhận | vùng).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D + chiếu phối cảnh Three.js. Canvas 2D polygon lãnh thổ ăn màu theo mốc + rèm/cờ đơn giản, bỏ nhân vật chi tiết hoặc bóng phẳng. Độ khó 3/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Màu các phe lan vào lãnh thổ theo mốc năm, mép sáng chạy, biên cũ nét đứt, cờ mọc chốt. Bố cục riêng: Bản đồ giữa rèm, người nói bên; 9:16 khung nhân vật trên, bản đồ dưới.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/nation-animated-chronicle/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 73); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
