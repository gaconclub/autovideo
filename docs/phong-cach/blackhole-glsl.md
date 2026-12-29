# Hố đen tương đối tính (`blackhole-glsl`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Relativistic Black Hole · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Mô phỏng thấu kính hấp dẫn quanh hố đen bằng shader thời gian thực. Dùng khi: Vật lý thiên văn, khoa học cứng, ra mắt công cụ tính toán

## Tổng quan hình ảnh
Góc nhìn trong mũ phi hành gia: ủng/găng tay trôi trước đĩa bồi tụ sáng chéo, bóng hố đen tím sâu viền trắng; demo 24s/30fps dựng toàn bộ bằng hình học + shader.

## Ngữ pháp chuyển động
5 cảnh cắt cứng: trôi chân-trước (0–5s), lên trên mặt đĩa (5–11s), xiên qua đĩa (11–16s), xuống dưới mặt phẳng (16–19s), lao tăng tốc vào bóng (19–24s); ngón tay trôi độc lập, camera roll/bank chậm rồi tăng tốc cuối.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Chỉ chữ REC trắng + đèn đỏ ở cảnh mũ; nhãn đặc điểm trắng Arial/Helvetica đậm 50px ngang/61px dọc. Màu: bóng #090519, trái ember #FF5321/amber #FFBF52, phải cobalt #3865FC→cyan #8EEBFF→trắng.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Hook cơ thể người cho quy mô → lộ đĩa hai phía → giải thích Doppler màu → bóng → lao vào kết. Nhãn bám bán kính đĩa; không gọi biên bóng là chân trời sự kiện.

## Hợp chủ đề nào
khoa học đời sống; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN-CHI-TIẾT (đề xuất), SỐ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: WebGL/GLSL fragment shader + Three.js (bộ đồ phi hành gia). Asset: shader thấu kính (u''=1.5u²−u, RK4 bước 0.126 rad, tối đa 3 lần cắt mặt phẳng), mesh bộ đồ có nếp/găng 5 ngón, trường sao. Độ khó 5/5; bản preset chỉ giữ đĩa + bóng + sao bằng Canvas/WebGL nhẹ.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `chu-dong`; bảng màu [nền #090519, chính #FFBF52, nhấn #8EEBFF]; chuyển động riêng: Đĩa elip phát sáng quay chậm, bóng đen trung tâm lớn dần theo cảnh, sao bị bẻ cong quanh viền (xấp xỉ 2D). Bố cục riêng: Chữ lớn góc trên, đĩa chiếm 2/3 khung dưới (dọc) / lệch phải (ngang); nhãn hai góc đối diện.
Khả thi mẫu hoá nhanh: không — Shader thấu kính thật + mesh bộ đồ quá nặng cho mẫu hoá nhanh; chỉ khả thi bản minh hoạ 2D rút gọn.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa sẵn sàng mẫu hoá nhanh trung thực — Shader thấu kính thật + mesh bộ đồ quá nặng cho mẫu hoá nhanh; chỉ khả thi bản minh hoạ 2D rút gọn. Preset bên dưới chỉ là phương án rút gọn để cân nhắc sau. Độ khó mẫu hoá: 5/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/blackhole-glsl/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `blackhole-glsl`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `shader-nen`, biến thể hình `ho-den`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/blackhole-glsl.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: gradient/hạt/cung cong Canvas thay shader/mesh gốc, không mô phỏng vật lý thật; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
