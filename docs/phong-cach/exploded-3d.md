# Cắt lớp nút tính toán 3D (`exploded-3d`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: 3D Compute Node Cutaway · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Tháo rời siêu chip AI và hệ làm mát lỏng thành từng lớp 3D. Dùng khi: Bộ tăng tốc AI, đóng gói tiên tiến, thiết kế tản nhiệt

## Tổng quan hình ảnh
Studio tối #101C29, vỏ nhôm anod hoá hai lỗ quạt, cánh đồng, chip + 8 chồng HBM3e; demo 24s, thiết kế lai minh hoạ, không phải thông số sản phẩm.

## Ngữ pháp chuyển động
4 chương: tiến vào mặt trước quạt quay (0–3,7s), cắt vỏ theo dòng coolant xanh→cam (3,7–8s), nâng từng tầng quạt/bộ làm mát/gói chip (8–18,5s), lắp lại + cắt mặt tiền (18,5–24s); camera crane/dolly liên tục, rotor quay đều.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Nhãn linh kiện hai cột hai bên (ngang) / hai hàng trên-dưới (dọc), một câu giải thích ở lề dưới. Màu: nhôm #C7D4DE, đồng #E58649, coolant #42D7FF→#FF9957, khí #9BD6FE, dữ liệu #63F5BD, vàng #FFC266.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Câu hỏi mở (sao cần quạt?) → theo dòng nhiệt/dòng lỏng → tháo lớp tới interposer → lắp lại truy vết đường nhiệt về die.

## Hợp chủ đề nào
công nghệ/AI; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, MỤC (đề xuất), NHÃN-CHI-TIẾT (đề xuất), SỐ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL + texture Canvas gieo hạt, instancing. Asset: mô hình 3D nhiều tầng (rotor 21 cánh, fins đồng, via 31×15 instanced), clipping/cắt mặt, leader chiếu từ điểm 3D. Độ khó 5/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #101C29, chính #C7D4DE, nhấn #42D7FF]; chuyển động riêng: Các thẻ lớp xếp chồng tách ra theo trục dọc, xung màu chạy dọc đường ống vẽ sẵn. Bố cục riêng: Stack lớp ở giữa, nhãn hai cột; dọc: nhãn hàng trên/dưới.
Khả thi mẫu hoá nhanh: không — Mô hình cơ khí 3D chi tiết + cắt mặt thật không mẫu hoá nhanh được; preset chỉ là sơ đồ lớp 2D.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa sẵn sàng mẫu hoá nhanh trung thực — Mô hình cơ khí 3D chi tiết + cắt mặt thật không mẫu hoá nhanh được; preset chỉ là sơ đồ lớp 2D. Preset bên dưới chỉ là phương án rút gọn để cân nhắc sau. Độ khó mẫu hoá: 5/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/exploded-3d/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `exploded-3d`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `cat-lop-ky-thuat`, biến thể hình `lop-no`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/exploded-3d.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: sơ đồ cắt lớp/quỹ đạo vẽ code thay mô hình 3D chi tiết gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
