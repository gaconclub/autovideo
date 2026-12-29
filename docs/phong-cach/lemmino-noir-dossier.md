# Hồ sơ bí ẩn tối giản đen (`lemmino-noir-dossier`)

- Tên gốc: Dark Minimalist Mystery Dossier · Nhóm: dieu-tra · Số catalog: 51 · Benchmark: @LEMMiNO (5.8M) · Nhạc catalog: docu_drone
- Mô tả catalog: Mở hồ sơ vụ án lịch sử trong không gian tối, chữ ít và căng thẳng. Dùng khi: Điều tra lịch sử, lời kể nhân chứng.

## Tổng quan hình ảnh
Giấy #EAE9E5, đỏ #D83D43 duy nhất, vòng khảo sát cyan mờ #98B7BA, đường tiếp cận hổ phách #C7AD79; thạch cao #C9CDD0, sáng xiên đổ bóng thật qua ô cửa.

## Ngữ pháp chuyển động
5 cảnh/24 giây rất chậm: bản khắc trượt, tên/ngày hiện dần → khảo sát xiên, đường hổ phách tới lối vào, mặt bằng nổi → bốn tầng tách ra, khoang cầu thang đỏ giữa → nhìn xuống cắt lớp, nhãn nhân chứng đổi theo giờ → trở lại bản khắc, báo cáo hiện từng dòng, cụm cuối đỏ nhạt.

## Chữ & màu
Tên sans nhẹ giãn chữ, nguồn serif nghiêng, chữ hoa La Mã trên khung, số typewriter cho lời khai. Rất ít chữ, nhiều khoảng đen.
Bảng màu preset [nền, chính, nhấn]: #101010, #EAE9E5, #D83D43.

## Cấu trúc cảnh
Danh tính → địa điểm mặt bằng → kiến trúc tách tầng → hai nhân chứng hai mốc giờ → trích báo cáo chốt.

## Hợp chủ đề nào
địa lý/lịch sử VN; ngoài 5 chủ đề: hồ sơ bí ẩn.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, ĐỀ XUẤT: TRÍCH (nguồn), ĐỀ XUẤT: MỐC (giờ nhân chứng).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js + Canvas (bản khắc, nhà cắt lớp). Mẫu hoá: thẻ hồ sơ + sơ đồ mặt bằng/cắt lớp đơn giản Canvas 2D, một màu nhấn xuyên suốt. Asset bản khắc phải có nguồn hợp lệ. Độ khó 3/5.
Preset đề xuất: họ mẫu `trich-dan`; chuyển động riêng: Một đường/điểm đỏ biến hình qua các cảnh, chữ hiện từng dòng, máy quay tiến rất chậm. Bố cục riêng: Bản khắc một phía, bằng chứng phía kia; 9:16 bản khắc trên, trích dẫn dưới, giờ trên cầu thang/sơ đồ.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/lemmino-noir-dossier/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 51); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
