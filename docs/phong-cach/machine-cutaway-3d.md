# Cắt lớp kỹ thuật 3D (`machine-cutaway-3d`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: 3D Engineering Cutaway · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Mở thân máy xúc ủi để xem thủy lực nâng lưỡi gạt ra sao. Dùng khi: Thiết bị xây dựng, hệ thủy lực

## Tổng quan hình ảnh
Góc ba phần tư, kim loại trung tính, chân trời đen, vạch đất xanh lá; men bóng rộng, thép phản chiếu lạnh, mặt cắt đục cạnh vỏ ghost trong suốt.

## Ngữ pháp chuyển động
5 đoạn: orbit lưỡi cắt tới xích (0–3,9s), theo xi-lanh khung rơi đi, nửa trước trong suốt (3,9–6,55s), tách thanh+piston/dẫn hướng/nòng/nắp dọc lỗ rồi lắp lại (6,55–10,85s), đổi áp hai buồng, nhãn vào/ra hoán đổi, mũi tên đảo (10,85–18,75s), đóng vỏ kéo hai thanh nâng lưỡi (18,75–24s); độ dài thanh tính lại từ hai pivot mỗi seek.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Tiêu đề trắng condensed + lead-in xanh lá, sau đó tên bộ phận ghim hai phía; tên + cụm hành động ngắn trên màn hình.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Toàn máy → cô lập bộ phận → tháo → vận hành hai chiều → trở lại toàn máy làm việc.

## Hợp chủ đề nào
công nghệ/AI; khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN-CHI-TIẾT (đề xuất), MỤC (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL, shell trong suốt ghost, leader chiếu local. Asset: mesh máy ủi/xi-lanh, ghost shell, pivot kinematics. Độ khó 4/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #101418, chính #C7D4DE, nhấn #2ECC71]; chuyển động riêng: Mặt cắt xi-lanh 2D: piston trượt, buồng đỏ/xanh đổi màu theo chiều, lưỡi nâng. Bố cục riêng: Máy giữa, nhãn mép an toàn; dọc chồng tiêu đề, cụm chéo.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/machine-cutaway-3d/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `machine-cutaway-3d`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
