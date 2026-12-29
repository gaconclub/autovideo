# Phim tài liệu đế chế công nghệ tối (`coldfusion-empire`)

- Tên gốc: Dark Tech Empire Documentary · Nhóm: dieu-tra · Số catalog: 40 · Benchmark: @ColdFusion (4.9M) · Nhạc catalog: docu_drone
- Mô tả catalog: Kể lịch sử một đế chế công nghệ bằng tông tài liệu trầm và dữ liệu lớn. Dùng khi: Lịch sử công nghệ, chuỗi cung ứng bán dẫn.

## Tổng quan hình ảnh
Nền than mòn, bóng phẳng sắc nét cho sơ đồ; phần cứng chụp nông trường nét, sáng hướng; chèn tư liệu ấm cận cảnh. Demo: chip NVIDIA, buồng lái CRT, lưới tính song song, chim bồ câu, dãy máy chủ.

## Ngữ pháp chuyển động
Cắt thẳng 5 cảnh/24 giây, mỗi cảnh 4,4–5,2 giây; máy quay kéo/lượn chậm, hé lộ xong mới giữ để đọc. Lưới 8 làn sáng song song, hổ phách dẫn trước cyan. Nhịp trầm, không giật.

## Chữ & màu
Phấn trên #343438, giấy #FEFEFE, nhấn đỏ men #C50035; phần cứng bóng #07111E, haze xanh. Ngày tháng viết phấn tay, nhãn giấy Georgia nghiêng, tên khắc Helvetica đậm.
Bảng màu preset [nền, chính, nhấn]: #343438, #FEFEFE, #C50035.

## Cấu trúc cảnh
Mở vật thể biểu tượng → ẩn dụ cơ chế → sơ đồ song song → tư liệu/nhân chứng → kéo rộng hệ thống + câu chốt.

## Hợp chủ đề nào
công nghệ/AI; kinh tế/tài chính; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, THẺ, ĐỀ XUẤT: MỐC (năm/sự kiện).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js + Canvas 2D. Bản gốc cần mô hình chip/máy chủ Three.js và plate vẽ sẵn. Mẫu hoá rút gọn: nền than + thẻ giấy + sơ đồ làn song song bằng Canvas 2D, bỏ mô hình phần cứng chi tiết. Độ khó mẫu hoá 4/5 (3/5 nếu rút gọn).
Preset đề xuất: họ mẫu `chu-dong`; chuyển động riêng: Chữ phấn/thẻ giấy trượt vào, làn dữ liệu sáng song song theo nhịp đọc, cắt thẳng giữa các thang đo. Bố cục riêng: Chữ một phía, hình/sơ đồ phía còn lại; 9:16 xếp thẻ giấy trên, sơ đồ cao ở dưới.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/coldfusion-empire/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 40); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
