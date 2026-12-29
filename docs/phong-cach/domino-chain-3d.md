# Chuỗi domino cấp số nhân (`domino-chain-3d`)

- Nhóm: `tu-duy-tam-ly` · Tên gốc: Exponential Domino Chain · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `minimal_pad`
- Mô tả catalog: Quân domino lớn dần đổ nối tiếp để minh họa lãi kép và đòn bẩy. Dùng khi: Thói quen tích lũy, chiến lược đòn bẩy, bánh đà tăng trưởng

## Tổng quan hình ảnh
Phiến đá nhạt nặng ngoài trời nắng chiều gắt, mặt gần bóng lạnh mép nắng ấm, pip cốc sâu viền sáng, thanh chìm ngăn hai nửa; người xem cầm điện thoại bóng đổ cho quy mô.

## Ngữ pháp chuyển động
6 cảnh cùng một cú đổ liên tục: cỏ bóng thép chạm 0,65s '5 cm' (0–3,35s), lên trên đá chồng '×1,30' (3,35–6,85s), giữ người xem trái tăng tốc (6,85–10,5s), dưới điểm chạm pip trời (10,5–14,65s), trên cao lộ khoảng cách tăng (14,65–18,1s), ba viên cuối trước thành phố '101 m', crane qua bụi (18,1–24s); viên cuối đổ 20,45s chạm đất 22,5s.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Mỗi dấu quy mô xuất hiện một mình trong vùng an toàn, cảnh sân trống không chữ. Hình học: cao n = 0,05×1,30^(n−1) m, rộng nửa cao, dày 13%, khe 54% cao viên trước, pivot asin(gap); khoảng đổ dài dần analytic, giải ngược từ viên cuối mỗi seek.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Một hệ số nhân duy nhất leo thang qua mốc người/đèn/toà nhà; số chỉ ở đầu, hệ số, cuối.

## Hợp chủ đề nào
kinh tế/tài chính; số liệu gây sốc; khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, ĐƠN VỊ, MỐC (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL, tiếp xúc analytic choreographed, cỏ/cây/nhà gieo hạt. Asset: domino instanced, sân/cỏ/thành phố gieo hạt, bụi phấn + xung camera theo thời điểm chạm. Độ khó 3/5; 2D còn dễ hơn.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `lai-kep`; bảng màu [nền #BFE3F2, chính #E8E2D4, nhấn #2E7D4F]; chuyển động riêng: Domino 2D lớn dần đổ nối tiếp, camera pan/zoom theo đầu đổ, mốc số 5cm→×1,3→101m. Bố cục riêng: Chuỗi chéo khung, dấu số một mình; dọc camera xa hơn dọc chuỗi.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 3/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/domino-chain-3d/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `domino-chain-3d`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
