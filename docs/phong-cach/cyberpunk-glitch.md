# Giao diện glitch công nghiệp (`cyberpunk-glitch`)

- Nhóm: `dien-anh` · Tên gốc: Industrial Glitch HUD · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid`
- Mô tả catalog: Màn hình HUD nhiễu sóng tương phản cao cho hạ tầng AI và an ninh mạng. Dùng khi: Hạ tầng AI và GPU tốc độ cao, trailer an ninh mạng

## Tổng quan hình ảnh
Vàng cyber #FCEE0A / đen void #09090B đảo cực, cyan #00F0FF ma trận, đỏ #FF003C cảnh báo/xé RGB, trắng số đỉnh; mọi panel vát 45° chamferPath, sọc hazard chéo, barcode dọc; cấm bo tròn/pastel.

## Ngữ pháp chuyển động
4 hồi × 5s (20s): khung vàng sọc hazard cuộn barcode quét chữ chamfer khổng lồ (0–5s), đảo đen/cyan ma trận hex 5×4 khoá nút BD→E9→55→FF sóng sống '99,8%' (5–10s), hai khoang chamfer đối đầu đỏ 14,2 MB/s vs thanh overdrive 248 GB/s (17,5×) xé RGB (10–15s), giáp vàng khoá huy hiệu bát giác đen chevron đôi lockup (15–20s); chuyển glitch slice.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Grotesque công nghiệp hoa 900 + mono telemetry; caption swiss_brutal nền đen accent đỏ chữ vàng dưới floorY.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Cảnh báo → xâm nhập → số liệu đối đầu gây sốc → huy hiệu kết: trailer hạ tầng AI/an ninh.

## Hợp chủ đề nào
công nghệ/AI; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, THẺ, CỘT.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas 2D chamfer 45°, noise2D gieo hạt xé RGB. Asset: chamferPath, hazard/barcode, ma trận hex, sóng, xé slice noise2D deterministic. Độ khó 3/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `chu-dong`; bảng màu [nền #FCEE0A, chính #09090B, nhấn #00F0FF]; chuyển động riêng: Khung vàng/đen đảo cực, sọc hazard cuộn, ô hex khoá lần lượt, thanh thông lượng bùng + xé RGB. Bố cục riêng: Panel trong vùng an toàn trên caption; dọc ma trận + telemetry xếp dọc.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 3/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/cyberpunk-glitch/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `cyberpunk-glitch`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
