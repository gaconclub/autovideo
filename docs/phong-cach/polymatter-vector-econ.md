# Kinh tế vector màu pastel (`polymatter-vector-econ`)

- Tên gốc: Pastel Vector Economics · Nhóm: kinh-doanh-ban-do · Số catalog: 79 · Benchmark: @PolyMatter (1.9M) · Nhạc catalog: editorial_pulse
- Mô tả catalog: Giải thích giá bán lẻ và hậu cần bằng hình vector dịu màu, ít chữ. Dùng khi: Định giá bán lẻ, hậu cần chặng cuối.

## Tổng quan hình ảnh
Mái nhà nổi, gói viền trắng; địa hình đen-xanh #191F18, số trắng ấm #F0F7EF monospace nặng, dấu xanh #64C66A; phố kem #F9F4E8, hàng terracotta #D56242, cab teal #64AEA5, bóng navy #192D49.

## Ngữ pháp chuyển động
5 nhịp/24 giây: kéo từ mái nhà, gói đáp, listing giao hàng hiện → địa hình chia đôi, hai giá hiện theo thứ tự đọc → kéo rộng quận, đường xanh theo van quanh cua tới nhà → van nghiêng, chênh 82¢ hiện, đẩy vào bánh trước → trục bánh thành xu, phần trăm markup. Số tính từ cent nguyên.

## Chữ & màu
Số monospace nặng, chú giải nhỏ giãn trên; ít chữ, giá là nhân vật chính.
Bảng màu preset [nền, chính, nhấn]: #F9F4E8, #64AEA5, #D56242.

## Cấu trúc cảnh
Sản phẩm tại chỗ → hai giá đối đầu → hành trình giao → chênh lệch tuyệt đối → chênh tương đối chốt.

## Hợp chủ đề nào
kinh tế/tài chính; khoa học đời sống; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, ĐỀ XUẤT: GIÁ TẠI CHỖ | GIÁ GIAO, ĐỀ XUẤT: TUYẾN GIAO.
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D vector + spline Three.js. Canvas 2D vector gói/van/nhà + tuyến cong; tính chênh tự động. Độ khó 2/5.
Preset đề xuất: họ mẫu `hoa-don`; chuyển động riêng: Gói hàng đáp hai bối cảnh, hai giá bật đối đầu, tuyến van vẽ, bánh xe morph thành xu phần chênh. Bố cục riêng: Listing cạnh bản đồ; 9:16 listing dải ngang dưới, số xếp chồng, xu trên phần trăm.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/polymatter-vector-econ/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 79); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
