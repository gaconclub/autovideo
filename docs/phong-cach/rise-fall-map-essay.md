# Nhân vật lịch sử phẳng và bản đồ (`rise-fall-map-essay`)

- Tên gốc: Bold Flat History Character & Map · Nhóm: kinh-doanh-ban-do · Số catalog: 74 · Benchmark: @HistoryScope (573K) · Nhạc catalog: docu_drone
- Mô tả catalog: Nhân vật nét đậm kể chuyện ngoại giao trên bản đồ phẳng tối giản. Dùng khi: Lịch sử ngoại giao, thay đổi lãnh thổ.

## Tổng quan hình ảnh
Nét contour gần đen #181419 bo tròn, da đào một tông, mắt oval chấm sáng; nền hồng #F57783, xanh tiền #067447, cảng xanh đêm #010026; đỏ chỉ cho dấu sáp/dấu hỏi.

## Ngữ pháp chuyển động
5 cắt cứng/24 giây: sứ giả quay về văn tự, dấu sáp đáp đẩy máy vào → thuyền tới trạm, cờ mọc → người mua giơ tay, dấu hỏi đỏ giữa tiền vàng → dấu đóng, giá hiện sau một nhịp, punch-in nhẹ → năm đáp, cờ đổi, vàng lấp lãnh thổ, kéo rộng qua eo biển. Mắt đi trước đầu/tay, chân đứng yên.

## Chữ & màu
Chỉ giá, năm, địa danh cần chữ màn hình; số viền nặng.
Bảng màu preset [nền, chính, nhấn]: #F57783, #181419, #D9A62E.

## Cấu trúc cảnh
Văn tự + hình lãnh thổ → hiện trường → phản ứng giá → ký kết → bản đồ đổi chủ chốt.

## Hợp chủ đề nào
địa lý/lịch sử VN; kinh tế/tài chính; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, SỐ, ĐỀ XUẤT: NHÂN VẬT (phe | dấu hiệu).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D nhân vật phẳng + Three.js đường thuyền. Nhân vật phẳng mẫu hoá được (trang phục đổi dấu hiệu), bản đồ polygon + cờ. Độ khó 3/5.
Preset đề xuất: họ mẫu `nguoi-que`; chuyển động riêng: Nhân vật phẳng mắt dẫn chuyển động, dấu sáp đóng punch-in, lãnh thổ đổi màu/cờ tràn khung. Bố cục riêng: Giấy giữa hai nhân vật; 9:16 giấy dưới nhân vật, ba trường đàm phán xếp dọc.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/rise-fall-map-essay/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 74); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
