# Quỹ đạo xe và vật lý va chạm 3D (`crash-physics-3d`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: 3D Vehicle Trajectory & Impact Physics · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Mô phỏng quỹ đạo và cú va chạm của xe để phân tích động lực học. Dùng khi: Động lực học xe, phát lại va chạm

## Tổng quan hình ảnh
Coupe vàng lưu huỳnh #D8E233 sơn bóng, trời #A8D3EA/bê tông ấm, hầm than #24272B đèn huỳnh quang + vệt đỏ đèn phanh; tia lửa #FBF3B7, mũi tên lực mint #A0E9CF.

## Ngữ pháp chuyển động
5 cảnh: bám bánh trước qua chevron (0–4,4s), đối đầu thấp xe tuần tra (4,4–8,4s), vào hầm chạm rào 11,1s chậm lại (8,4–12,4s), trên cao hai ribbon vàng vẽ đường + mũi tên mint mọc từ điểm chạm 14,4s (12,4–18,4s), phát lại chạm 19,6s ngang mặt đường (18,4–24s); simulationTime ánh xạ mọi cảnh về giây từ va chạm, u=0 chung.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Bản gốc không tiêu đề/telemetry/phụ đề; biển hướng dùng ký hiệu mũi tên. Nếu thêm nhãn: một dòng sans ngắn trong vùng an toàn.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Chạy → chạm → nhìn từ trên vẽ quỹ đạo+vector → phát lại thấp: cùng một khoảnh khắc ba cách đọc.

## Hợp chủ đề nào
số liệu gây sốc; khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, MỐC (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL mô hình thủ tục, ribbon quỹ đạo, mảnh vỡ ballistic gieo hạt. Asset: mesh xe/đường/hầm, hàm path(u) dùng chung ribbon+mũi tên, hư hại art-directed. Độ khó 4/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `dong-thoi-gian`; bảng màu [nền #24272B, chính #D8E233, nhấn #A0E9CF]; chuyển động riêng: Sơ đồ đường từ trên, chấm xe theo quỹ đạo cong, đóng băng điểm chạm + mũi tên phản lực. Bố cục riêng: Quỹ đạo chéo khung, số liệu góc; dọc đổi khoảng cách/FOV.
Khả thi mẫu hoá nhanh: không — Mô hình xe/hầm 3D + hư hại thuyết phục nặng; bản 2D chỉ còn sơ đồ quỹ đạo.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa sẵn sàng mẫu hoá nhanh trung thực — Mô hình xe/hầm 3D + hư hại thuyết phục nặng; bản 2D chỉ còn sơ đồ quỹ đạo. Preset bên dưới chỉ là phương án rút gọn để cân nhắc sau. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/crash-physics-3d/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `crash-physics-3d`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `cat-lop-ky-thuat`, biến thể hình `va-cham`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/crash-physics-3d.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: sơ đồ cắt lớp/quỹ đạo vẽ code thay mô hình 3D chi tiết gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
