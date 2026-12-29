# Hoạt hình cắt giấy truyện tranh (`teded-editorial-cutout`)

- Nhóm: `dien-anh` · Tên gốc: Storybook Paper-Cut Animation · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `minimal_pad`
- Mô tả catalog: Nhân vật cắt giấy như sách tranh kể chuyện tự nhiên không lời. Dùng khi: Lịch sử tự nhiên, truyện khoa học không lời

## Tổng quan hình ảnh
Contour mảnh không đều, profile biểu cảm, pigment phẳng mảng màu dài; vườn sage #A5AF9D/#5C6D45, cận hạt celadon #86AEA2/teal #5FB7A5 sợi kem, làng đào #F4AC9C/terracotta #D76343, én xanh bột #B5DAE3/bóng chàm #272849, hạ cánh rơm #DACD7E/hổ phách #F3AF45; texture giấy noise cố định khi camera chuyển.

## Ngữ pháp chuyển động
5 đoạn: đẩy về người làm vườn má phồng mắt nhắm hạt tách đợt (0–4,6s), cắt ngang hạt quạt trắng mở 7 panel sọc ease lùi hoa rơi (4,6–9,4s), bám trên làng mặt trời gần đứng ba sườn trượt tốc độ khác (9,4–14,6s), cắt xanh én bank mở mỏ lao dưới vali mắt ngoái (14,6–19,2s), hạ đồng cỏ nén chạm đất tuft trở lại vẫy (19,2–24s); sail 0→1 mở tán, wind kéo tay/khăn, alarm biểu cảm.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Không chữ nhìn thấy; cử chỉ + tán sọc kể chuyện. Nếu thêm nhãn: một cụm ngắn trời trống, đo trong vùng an toàn cả hai khổ.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Một nhân vật nhỏ xuyên năm bối cảnh màu; mỗi cảnh một tương tác gió/sinh vật.

## Hợp chủ đề nào
khoa học đời sống; địa lý/lịch sử VN. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, THẺ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas 2D cắt giấy + Three.js Bézier đường bay, texture giấy 3 thang. Asset: nhân vật traveler dùng chung 5 cảnh, bối cảnh lớp parallax, hạt/tán. Độ khó 3/5 (vẽ minh hoạ).
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `nguoi-que`; bảng màu [nền #A5AF9D, chính #5FB7A5, nhấn #F3AF45]; chuyển động riêng: Nhân vật cắt giấy nhỏ bay qua lớp cảnh parallax đổi màu từng cảnh, tán mở/gập. Bố cục riêng: Nhân vật neo vùng an toàn, cảnh lớp trượt; dọc hoa dưới người, horizon hạ.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 3/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/teded-editorial-cutout/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `teded-editorial-cutout`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
