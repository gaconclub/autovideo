# Giải thích vector sạch (`clean-vector-explainer`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Clean Vector Explainer · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `bento_warm`
- Mô tả catalog: Giải thích vòng lặp thói quen bằng hình vector tối giản, chuyển động êm. Dùng khi: Hình thành thói quen, khoa học hành vi, vòng phản hồi

## Tổng quan hình ảnh
Nhân vật trắng viền midnight, khăn vermilion chỉ hướng/tốc độ; núi nắng, hồ, trời trống dành cho một tiêu đề + một câu; thẻ cam (thời gian), xanh (bước chạy), xanh lá (hạ cánh).

## Ngữ pháp chuyển động
6 cảnh: đẩy trượt rồi đẩy đồng hồ (0–3,6s), chuông reo tín hiệu rời ổ (3,6–7s), chevron xanh sáng dưới chân (7–10,4s), nhảy hạ cánh thẻ xanh lá cười (10,4–14s), ba vật thành mạch, mỗi vòng công tắc đóng nhanh hơn (14–20,4s), quay lại đường mòn tự động (20,4–24s); khớp chuyển động qua cắt, công tắc settle bằng spring.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Một tiêu đề uppercase tracked + một câu ở vùng trời trống; màu thẻ nhất quán qua mọi quy mô, bevel nông + bóng tiếp xúc.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Nỗ lực ban đầu → từng mắt xích vòng lặp → mạch khép tăng tốc → tự động hoá (trở lại cảnh đầu nhưng dễ dàng).

## Hợp chủ đề nào
khoa học đời sống; kinh tế/tài chính. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, THẺ, MỤC (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas 2D vector. Asset: nhân vật chạy khớp tròn, 3 thẻ vật thể, cảnh nền lớp. Toàn Canvas 2D, không ảnh ngoài. Độ khó 2/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `nguoi-que`; bảng màu [nền #EAF6FF, chính #1B2A4A, nhấn #E63B2E]; chuyển động riêng: Nhân vật que/vec tơ chạy qua 3 thẻ, đường mạch sáng dần, công tắc nảy spring. Bố cục riêng: Trời trống trên cho chữ, hành động dải giữa-dưới; dọc thẻ xếp vòng kim đồng hồ.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 2/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/clean-vector-explainer/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `clean-vector-explainer`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
