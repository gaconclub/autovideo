# Hệ thống tàu viễn tưởng (`speculative-ship-systems`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Speculative Ship Systems · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Cắt lớp hệ đẩy và hệ thống của tàu vũ trụ hư cấu. Dùng khi: Tham quan tàu viễn tưởng, cắt lớp hệ đẩy

## Tổng quan hình ảnh
Tàu Kestrel vỏ ngà faceted trên seam graphite, vây quét, cầu kính, chuông động cơ đôi; đồng cho cuộn, xanh băng cho điện sống; nền nhật thực đen, vệt quỹ đạo mảnh, mây đỏ tươi.

## Ngữ pháp chuyển động
5 đoạn: orbit vỏ kín câu hỏi chỉ khoang lái (0–4,6s), mở panel lưng rút ống kiểm tra, vẽ chạc lõi→cuộn A/B ba click (4,6–9,4s), đẩy về đuôi luân phiên đèn/trạng thái/jet mỗi 0,8s (9,4–14,4s), bắn cả hai jet, vẽ thanh cruise/boost cùng thang (14,4–19,6s), đóng giáp kéo ra giữ đánh đổi bền (19,6–24s).
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Chữ hoa rộng góc cạnh trên băng đen dưới, một cụm vàng tín hiệu; dọc sống tàu roll dọc nhãn dưới, ngang nhãn cạnh đuôi.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Câu hỏi → mở hệ thống → từng cuộn → cả hai + số liệu đánh đổi → đóng vỏ kết luận.

## Hợp chủ đề nào
công nghệ/AI; khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, CỘT, NHÃN-CHI-TIẾT (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL mesh tàu hư cấu + đồ thị thanh. Asset: mesh tàu/panel/cuộn/jet, thanh so sánh. Độ khó 4/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `so-sanh`; bảng màu [nền #05070D, chính #EDE6D6, nhấn #7FD4FF]; chuyển động riêng: Sơ đồ tàu mặt bên 2D panel mở, hai cuộn sáng luân phiên, thanh lực đẩy/bền đối nghịch. Bố cục riêng: Tàu ngang khung, băng chữ dưới; dọc sống tàu dọc.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/speculative-ship-systems/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `speculative-ship-systems`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
