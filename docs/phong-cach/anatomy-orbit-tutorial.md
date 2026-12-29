# Hướng dẫn giải phẫu xoay quanh 3D (`anatomy-orbit-tutorial`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: 3D Anatomy Orbit Tutorial · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Xoay quanh khớp vai 3D để học bốn cơ chóp xoay và điểm bám. Dùng khi: Giải phẫu cơ xương, hướng dẫn điểm bám cơ

## Tổng quan hình ảnh
Nền slate #343C46→xanh xám #B6C3D8, tiêu đề sans hình học nhẹ halo trắng, teal sâu cho dấu atlas/chấm leader; bụng cơ đỏ dẹt thành gân nhạt ở xương cánh tay, xương ngà ấm, sụn lạnh hơn, vàng đánh dấu khớp rồi cơ đang học.

## Ngữ pháp chuyển động
6 đoạn: sau-ngoài tan lớp nông/vòm xương (0–3,4s), lên trên theo supraspinatus qua chỏm (3,4–7,4s), ngang lộ quạt infraspinatus (7,4–11,5s), xuống dưới tách teres minor (11,5–15,6s), vòng quanh tay lộ subscapularis mặt trước (15,6–20,5s), cắt về sau khôi phục vòm cả chóp (20,5–24s); key/rim đi theo orbit.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Marker bám chiếu từ đỉnh mesh qua cùng camera orthographic, chữ ngang Canvas; ngang cột trái tên cơ + hai leader, dọc điểm bám trên/gốc dưới, đáy một ý nói.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Mỗi góc một cơ, kết khôi phục toàn thể: orbit là giáo trình.

## Hợp chủ đề nào
khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN-CHI-TIẾT (đề xuất), MỤC (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL orthographic, quét elip dọc sợi cơ, nhãn Canvas. Asset: mesh vai/cơ/gân/xương, texture thớ dọc màu+bump, sheath trong mờ. Độ khó 4/5, cần đúng giải phẫu.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #343C46, chính #B6C3D8, nhấn #C0392B]; chuyển động riêng: Sơ đồ khớp 2D xoay giả lập (lật mặt trước/sau), cơ đang học tô vàng, leader điểm bám. Bố cục riêng: Mô hình giữa, tên cơ cột trái (ngang)/trên-dưới (dọc).
Khả thi mẫu hoá nhanh: không — Mesh giải phẫu orbit thật nặng; bản 2D lật mặt mất quan hệ không gian điểm bám.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa sẵn sàng mẫu hoá nhanh trung thực — Mesh giải phẫu orbit thật nặng; bản 2D lật mặt mất quan hệ không gian điểm bám. Preset bên dưới chỉ là phương án rút gọn để cân nhắc sau. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/anatomy-orbit-tutorial/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `anatomy-orbit-tutorial`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `cat-lop-ky-thuat`, biến thể hình `khop-vai`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/anatomy-orbit-tutorial.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: sơ đồ cắt lớp/quỹ đạo vẽ code thay mô hình 3D chi tiết gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
