# Câu đố địa lý (`geo-puzzle-diagram`)

- Tên gốc: Geography Puzzles · Nhóm: kinh-doanh-ban-do · Số catalog: 72 · Benchmark: @KhAnubis (312K) · Nhạc catalog: docu_drone
- Mô tả catalog: Giải thích những nghịch lý địa lý như cảng cổ nay nằm sâu trong đất liền. Dùng khi: Đường bờ biển cổ và cảng thất lạc, nước không giáp biển.

## Tổng quan hình ảnh
Cát ấm, bóng đồi hướng, vịnh xanh shelf ngọc lam, sông xanh mép; nét đứt trắng hành trình, chấm vàng trầm tích; ngày Impact vàng khổng lồ viền mực, la bàn trên góc giấy gấp vàng. Nguồn không cho hex.

## Ngữ pháp chuyển động
5 nhịp/24 giây: so hai thời điểm, ghim nhấp nháy cùng lúc → thuyền buồm tới cảng, vệt sóng thành tuyến đứt → lia dọc sông, hạt trầm tích chạy hai kênh → orbit cắt lớp nông, hạt lắng, lớp trầm tích tiến ra nước → trở lại cặp bản đồ, vẽ bờ xưa trên bản đồ nay. Chime khi tới nơi/chốt.

## Chữ & màu
Câu hỏi chừa khoảng trên ghim đầu; nhãn gắn địa lý, chú thích trắng ngắn vùng an toàn; giữ nhãn 'tái dựng' cho bờ cổ không chắc chắn.
Bảng màu preset [nền, chính, nhấn]: #E8D29A, #2A7FBF, #FFD21F.

## Cấu trúc cảnh
Hai bản đồ + câu hỏi → hành trình xưa → cơ chế trầm tích → cắt lớp → bờ xưa trên nay chốt.

## Hợp chủ đề nào
địa lý/lịch sử VN; khoa học đời sống; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, ĐỀ XUẤT: MỐC (năm xưa | nay), ĐỀ XUẤT: ĐIỂM (tên | toạ độ).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D + chiếu cắt lớp Three.js (không WebGL). Canvas 2D hai lớp bờ biển + hạt chạy sông + cắt lớp phẳng. Độ khó 2/5.
Preset đề xuất: họ mẫu `cau-do`; chuyển động riêng: Ghim đứng yên hai bản đồ, tuyến đứt vẽ, hạt trầm tích chạy sông và lắng thành lớp, bờ xưa trace lên nay. Bố cục riêng: Hai bản đồ cạnh nhau, quy tắc đen giữa; 9:16 xếp chồng, ngày đứng thẳng.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/geo-puzzle-diagram/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 72); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
