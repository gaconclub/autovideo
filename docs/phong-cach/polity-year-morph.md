# Tập bản đồ chính trị từng năm (`polity-year-morph`)

- Tên gốc: Year-by-Year Political Atlas · Nhóm: kinh-doanh-ban-do · Số catalog: 69 · Benchmark: @OllieBye (377K) · Nhạc catalog: docu_drone
- Mô tả catalog: Biên giới các đế chế biến hình năm này qua năm khác trên bản đồ. Dùng khi: Địa lý chính trị, thay đổi biên giới lịch sử.

## Tổng quan hình ảnh
Nước than, đất xám trung, lãnh thổ bão hoà, biên tóc, sông mờ, địa danh viền nhỏ; màu lãnh thổ giữ nguyên khi triều đại đổi. Nguồn không cho hex.

## Ngữ pháp chuyển động
24 giây, ngày tiến mỗi 8 khung kèm tick mềm, 90 mốc năm, 8 khung cuối giữ năm chốt; máy đẩy chậm về vùng trọng tâm, inset cắt giữa các địa điểm trước mỗi sự kiện, vòng duy nhất đánh dấu ngày. Cả hai bản đồ dùng chung năm phân số.

## Chữ & màu
Ngày và khoá màu cố định vị trí; phần ba dưới trống giữa các chú thích.
Bảng màu preset [nền, chính, nhấn]: #222222, #2E9E5B, #FFFFFF.

## Cấu trúc cảnh
Lãnh thổ khởi điểm → tiến từng năm + inset sự kiện → đổi triều giữ màu → năm chốt giữ khung.

## Hợp chủ đề nào
địa lý/lịch sử VN; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, ĐỀ XUẤT: MỐC (năm | sự kiện | toạ độ).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D (polygon biên giới nội suy). Cần chuỗi polygon biên giới theo năm (điểm tương ứng, nội suy); dữ liệu là khâu khó nhất, vẽ thì dễ. Ghi rõ biên minh hoạ nếu không có dataset. Độ khó 3/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Biên giới morph theo năm phân số, ngày nhảy từng mốc kèm tick, inset tròn đổi địa điểm sự kiện. Bố cục riêng: Bản đồ bắc hướng lên, ngày/chú giải cố định; 9:16 theo mặt trận, inset lớn dưới bản đồ.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/polity-year-morph/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 69); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
