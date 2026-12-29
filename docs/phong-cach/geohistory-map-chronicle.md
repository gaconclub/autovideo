# Tập bản đồ phẳng tua nhanh biên giới (`geohistory-map-chronicle`)

- Tên gốc: Flat Atlas & Border Timelapse · Nhóm: kinh-doanh-ban-do · Số catalog: 83 · Benchmark: @GeoHistory (1.04M) · Nhạc catalog: docu_drone
- Mô tả catalog: Biên giới quốc gia thay đổi tua nhanh trên bản đồ phẳng sạch sẽ. Dùng khi: Thay đổi biên giới, lịch sử ngoại giao.

## Tổng quan hình ảnh
Nước Baltic #1585AB, đất trung #F2F2F2 hạt mịn, tây periwinkle #8EA2F9, đông san hô #F55464, quét orchid #F690F6 phủ biên nội bộ; sông xanh trầm, biên tóc xám, viền mận cho chủ thể.

## Ngữ pháp chuyển động
5 cảnh × 4,8 giây theo 5 mốc ngày: biểu tình điểm nến → đẩy vào thủ đô, hai nửa tường tách, đĩa cờ rời nhau → đồng tiền chung chạy cung chấm từ thành phố này sang kia → kéo rộng châu Âu, cờ các bên quanh văn kiện → một lãnh thổ, bỏ biên nội bộ, một cờ giữ khung. Chấm dưới ngày chỉ thời gian phim, vạch là cắt cảnh.

## Chữ & màu
Gill Sans/Trebuchet/Verdana; tên thị trấn trên chấm đen, sự kiện+ngày trắng trên chữ nhật than mờ, thẻ chương viền trắng cho thay đổi cuối; chú giải góc dưới khớp màu hiện tại.
Bảng màu preset [nền, chính, nhấn]: #1585AB, #F2F2F2, #F55464.

## Cấu trúc cảnh
Chia cắt + sự kiện đầu → biểu tượng sụp đổ → hợp nhất kinh tế → ngoại giao → một lãnh thổ chốt.

## Hợp chủ đề nào
địa lý/lịch sử VN; kinh tế/tài chính.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, THẺ, ĐỀ XUẤT: MỐC (ngày | sự kiện | toạ độ).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D atlas phẳng. Canvas 2D polygon + quét màu + đĩa biểu tượng; dữ liệu biên giới rút gọn Natural Earth. Độ khó 2/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Hai màu lãnh thổ, điểm sự kiện bật theo mốc ngày, quét màu phủ biên nội bộ, chú giải cập nhật. Bố cục riêng: Atlas tràn khung, ngày/chú giải theo vùng an toàn; 9:16 giảm lia ngang giữ hai thành phố chính.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/geohistory-map-chronicle/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 83); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
