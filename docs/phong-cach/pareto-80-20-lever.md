# Năng suất tối giản và đòn bẩy (`pareto-80-20-lever`)

- Nhóm: `tu-duy-tam-ly` · Tên gốc: Minimalist Productivity & Lever Diagram · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `minimal_pad`
- Mô tả catalog: Dùng đòn bẩy và sơ đồ 80/20 để làm nhiều hơn với ít việc hơn. Dùng khi: Phân tích tập trung doanh số, kiểm toán thời gian cá nhân

## Tổng quan hình ảnh
Bảng trắng tâm sáng góc shaded, mực đen quanh chữ/mép bánh/máy; đỏ đầu vào nhỏ, xanh kết quả lớn, phần không dùng của bánh xám; mỗi phần trăm một bánh riêng vì tổng khác nhau.

## Ngữ pháp chuyển động
6 đoạn: 'làm nhiều hơn bằng làm ít hơn' bánh nghiêng sector đỏ 72° bật spring (0–4s), cặp bánh mũi tên 20% việc→80% kết quả (4–8,5s), cận tay ngắn 4 tạ rơi 8,8/9,4/10/10,6s ổ trục rocking (8,5–12s), bóng vàng lăn hai ray đồng (12–15,5s), toàn đòn bẩy bóng tới chặn 17,9s tải nâng beam settle (15,5–20s), trở lại sector đỏ 'tìm 20% của bạn' (20–24s).
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Chữ tay từng glyph path SVG cap-height 100, helper label fit cả dòng đăng ký bounds; dọc tách hook, so sánh xếp dọc, nhìn dọc beam.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Hook nghịch lý → số liệu cặp bánh → cơ cấu đòn bẩy vận hành → lời kêu gọi quay lại hình đầu.

## Hợp chủ đề nào
kinh tế/tài chính; khoa học đời sống; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, CỘT, THẺ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js orthographic chiếu + Canvas mực/hand-lettered glyph SVG. Asset: bánh/đòn bẩy/tạ/bóng vẽ code, glyph tay (thiếu chữ phải bổ sung). Độ khó 2/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `bieu-do`; bảng màu [nền #FFFFFF, chính #1B2A6B, nhấn #E63B2E]; chuyển động riêng: Bánh tròn sector bật ra, đòn bẩy nghiêng nâng tải, mũi tên 20→80 vẽ dần. Bố cục riêng: Hook trên, bánh/máy giữa; dọc xếp chồng so sánh.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 2/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/pareto-80-20-lever/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `pareto-80-20-lever`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
