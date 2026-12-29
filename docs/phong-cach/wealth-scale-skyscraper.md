# So kích thước quy mô thành phố 3D (`wealth-scale-skyscraper`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: 3D City-Scale Size Comparison · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Xếp các khối tiền thành tòa nhà để cảm nhận triệu và tỷ khác nhau ra sao. Dùng khi: So sánh triệu với tỷ, bậc độ lớn

## Tổng quan hình ảnh
Tháp khối vàng mọc trên lát cắt thành phố lơ lửng trên Trái Đất; mỗi khối = 1 triệu USD, 1 đơn vị cảnh = 4m; người quan sát áo cam cho quy mô.

## Ngữ pháp chuyển động
Camera ngân hàng về lát cắt (0–3,2s), dolly ngang người + thước đo khối (3,2–6,8s), nâng theo 5 cặp khối mọc (6,8–10,1s), vòng lộ hàng sau (10,1–13,8s), cưỡi tháp đang lớn (13,8–18,6s), cắt về skyline 25 tầng (18,6–24s); khối mọc từ mặt đường theo thứ tự instance nóc→đáy.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Số tiền vàng, mũi tên đỏ, số đếm trắng nghiêng, thước đo; chữ qua registry sân khấu. Dọc: tiêu đề trên tháp, số đếm dưới chủ thể.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Hỏi tổng → đơn vị 1 khối → nhân theo chiều (2×1×5=10 → 100 → 40/tầng → 40×25=1.000): mỗi cảnh một phép nhân.

## Hợp chủ đề nào
kinh tế/tài chính; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, CỘT, ĐƠN VỊ, MỐC (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL instancing khối + thành phố thủ tục. Asset: khối instanced có dấu đô la dập nổi, thành phố/Trái Đất thủ tục gieo hạt, thước + mũi tên. Độ khó 3/5; bản 2D xếp khối còn dễ hơn.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `so-sanh`; bảng màu [nền #0B1E3A, chính #FFD349, nhấn #FF3B30]; chuyển động riêng: Khối vàng mọc từng hàng/tầng theo số đếm, camera pan lên, thước tầng chạy cạnh. Bố cục riêng: Tháp lệch trái, số tiền phải (ngang); dọc tiêu đề trên, đếm dưới.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 3/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/wealth-scale-skyscraper/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `wealth-scale-skyscraper`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
