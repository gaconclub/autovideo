# Dòng thời gian xếp hạng đế chế (`empire-rank-timeline`)

- Tên gốc: Empire Rank Timeline · Nhóm: kinh-doanh-ban-do · Số catalog: 70 · Benchmark: @Cottereau1 (291K) · Nhạc catalog: docu_drone
- Mô tả catalog: So diện tích các đế chế lớn nhất qua các đỉnh cao lịch sử. Dùng khi: Địa lý lịch sử, so sánh lãnh thổ.

## Tổng quan hình ảnh
Than, đại dương xanh liền, bờ nhạt, lãnh thổ san hô/màu riêng từng đế chế khớp màu thanh. Nguồn không cho hex.

## Ngữ pháp chuyển động
5 mốc ở 2,0/5,8/10,2/14,6/19,2 giây: lia/đẩy máy tới vùng, mở ô xếp hạng, đóng dấu tên + tuổi thọ cạnh giá trị, thanh kéo dài; rail năm tiến theo quan sát, khoảng đều mỗi mốc. Whoosh dẫn, impact mốc năm, stamp khi thanh lắng.

## Chữ & màu
Chữ hoa trắng nặng mở đầu; tên địa phương neo địa lý mỗi cảnh; đơn vị triệu km² thang cố định.
Bảng màu preset [nền, chính, nhấn]: #222222, #2A6FBF, #FF7A66.

## Cấu trúc cảnh
Câu hỏi lớn nhất → từng đỉnh theo thời gian (bản đồ + thanh) → bảng xếp hạng đầy đủ chốt.

## Hợp chủ đề nào
địa lý/lịch sử VN; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, CỘT, ĐƠN VỊ, ĐỀ XUẤT: MỐC (năm đỉnh | diện tích).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D bản đồ + Three.js trực giao. Canvas 2D: polygon lãnh thổ đơn giản + thanh xếp hạng chèn dần; số diện tích ghi nguồn ước tính. Độ khó 2/5.
Preset đề xuất: họ mẫu `bang-xep-hang`; chuyển động riêng: Mỗi mốc một lãnh thổ sáng màu, ô xếp hạng mở, tên đóng dấu, thanh kéo dài đúng thang. Bố cục riêng: Bản đồ trái, bảng xếp hạng phải, rail năm dưới; 9:16 bản đồ trên, bảng dưới ngắn dần khi list dài.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/empire-rank-timeline/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 70); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
