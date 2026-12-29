# Infographic phẳng màu đậm (`infographics-flat-motion`)

- Nhóm: 02 Shorts viral & đếm ngược · Tên gốc: Bold Flat Motion Infographic · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Giải thích kinh tế, câu chuyện chính sách công.

## Tổng quan hình ảnh

Infographic phẳng bão hoà kiểu The Infographics Show: màu tràn viền, silhouette rộng, mặt đơn giản; chiều sâu bằng hàng nhân vật nhỏ sau bàn, vai chồng tiền cảnh, bóng oval ngắn dưới giày; trời/tường lớn giữ sạch.

## Ngữ pháp chuyển động

24 giây 30fps, 5 shot bắt đầu frame 0/138/276/420/570, mở giữa cử chỉ: kéo ra nhóm, cắt cận chủ toạ, pan qua chợ, push về bảng khi giá thấp hiện, giữ phép tính cuối tới frame 719. Mắt chớp riêng miệng; tay hai đoạn gặp khuỷu tính toán, cổ tay theo toạ độ tương đối đầu, vật cầm vẽ giữa tay áo và bàn tay.

## Chữ & màu

Mỗi set một bảng: bậc ngân hàng đá vôi #F5F3E7/trời #97CED1/cỏ #CADB73; phòng họp ochre #D9A947; chợ turquoise #2DC9B3; lớp sage #6C8782; cận cảnh đỏ #AD3131/kem #FFFAE3. Chữ sans trắng đậm bóng lệch trên biển hiệu, số tối trên giấy kem; nhạc editorial_pulse.

## Cấu trúc cảnh

Trái phiếu 4 đô: môi giới giơ coupon, dial lợi suất 4%→8% khi giá halved, mũi tên đối nghịch ở chợ, thầy so 10 xu với 5 xu, cận cảnh chứng chỉ tính toán. Đổi ví dụ phải đổi giá/coupon/dial/xu/nhãn/phân số/lời dẫn cùng lúc.

## Hợp chủ đề nào

Hợp: kinh tế/tài chính, khoa học đời sống, công nghệ/AI, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, SỐ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D + Vector2 cho hình học tay; nhân vật nhận diện bằng tóc/áo/phụ kiện nhất quán. Asset nhân vật/bối cảnh vẽ riêng từng chủ đề. Độ khó 5/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `infographic` · Bảng màu [nền, chính, nhấn]: #97CED1, #D9A947, #2DC9B3 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Mở giữa cử chỉ, pan/push theo shot, tay hai đoạn cầm đạo cụ, dial quét số.
- Bố cục riêng: Nhân vật + đạo cụ ngang khung; dọc dial trên chủ toạ, thầy dưới bảng.
- Khả thi mẫu hoá: không — Năm bối cảnh nhân vật phẳng riêng (ngân hàng, phòng họp, chợ, lớp học, cận cảnh) với diễn xuất tay hai đoạn; không rút thành preset chung nhanh được.

## Trạng thái sẵn sàng

Chưa có mẫu; hoãn, chỉ làm khi có loạt kinh tế dài hơi.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/infographics-flat-motion/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `infographics-flat-motion`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `nhan-vat-bong`, biến thể hình `phang-mau-dam`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/infographics-flat-motion.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: nhân vật phẳng/bóng vẽ code thay asset diễn xuất vẽ riêng gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
