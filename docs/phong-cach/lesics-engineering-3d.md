# Cắt lớp điện cơ 3D (`lesics-engineering-3d`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: 3D Electromechanical Cutaway · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Tháo động cơ không chổi than để xem nó quay quạt như thế nào. Dùng khi: Máy điện và truyền động, điện từ học

## Tổng quan hình ảnh
Studio xám trắng vignette, vỏ/magnet than #35363A, đồng #CB733B hai lớp 11 vòng mỗi răng, pha A/B/C cam #F4AC19/xanh #00C848/vàng #FFED16 dùng chung cuộn-chữ-đồ thị; cyan dòng, vàng từ trường, xanh lá quay, xanh dương khí xả.

## Ngữ pháp chuyển động
5 cảnh cắt thẳng: trong chuông mở orbit 48°→23° (0–4,2s), trắng trượt chuông/stator ngược nhau dừng giữ (4,2–8,8s), lắp lại dòng pha chạy đủ chu kỳ (8,8–14,2s), qua trục lộ đường từ + mũi tên quay tăng tốc (14,2–19,4s), cắt dọc trục tới quạt orbit 66°→49° (19,4–24s); mô hình 6 bước, 2 pha dẫn mỗi lúc, mức +1/+1/0/−1/−1/0 lệch bước.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Nhãn Arial/Helvetica 41–52px, tên linh kiện trắng đậm hoa trên dải cyan ngắn, cực N/S viền cyan; dọc trục chạy dọc, đồ thị xếp dưới.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Lắp nguyên → tách hai cụm → nguyên lý dòng/từ → ứng dụng quạt: tháo để hiểu rồi vận hành.

## Hợp chủ đề nào
công nghệ/AI; khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN-CHI-TIẾT (đề xuất), MỤC (đề xuất), SỐ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL, texture/reflection thủ tục, ACES. Asset: mesh motor chi tiết (răng, vòng dây, magnet, quạt), đồ thị pha, mũi tên trường. Độ khó 4/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #FCFCFC, chính #35363A, nhấn #00C848]; chuyển động riêng: Sơ đồ motor mặt cắt 2D, cuộn 3 màu sáng theo pha, rotor quay, đồ thị bậc thang dưới. Bố cục riêng: Motor một phía, nhãn/đồ thị phía kia; dọc xếp chồng.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/lesics-engineering-3d/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `lesics-engineering-3d`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
