# Phát lại tai nạn đua xe (`motorsport-crash-replay`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Motorsport Crash Replay · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid`
- Mô tả catalog: Dựng lại pha va chạm trên đường đua 3D kèm số liệu lực G. Dùng khi: Phân tích sự cố đua, giải thích luồng khí trượt

## Tổng quan hình ảnh
Xe đỏ 27 sơn bóng + xe xanh 08 trên nhựa đường xám hạt, lề đỏ-trắng làm mốc xoay, hàng rào xanh; sự cố hư cấu, đỉnh 4,8G minh hoạ.

## Ngữ pháp chuyển động
Chạy song song chậm lúc chạm (0–3s), tua lại 3,35s theo vệt khí đôi (3–7,5s), crane qua chicane (7,5–11,5s), thấp mặt trước tới 0,20s cuối (11,5–14s), đóng băng orbit hai thành lốp + mũi tên lực (14–18,2s), theo xe qua lề vào sỏi (18,2–24s); một hàm raceTime dùng chung xe/số liệu/mảnh vỡ.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Chữ hoa trắng nghiêng đậm trên mép tối dưới, gạch trắng ngăn dòng phụ; xanh nhạt = luồng khí, vàng = vector va chạm; telemetry dưới phải (ngang)/trên (dọc).
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Chạm trước (hook) → tua lại nguyên nhân → đóng băng phân tích → hậu quả: cấu trúc replay điều tra.

## Hợp chủ đề nào
số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, MỐC (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL mô hình xe/đường đua thủ tục + telemetry Canvas. Asset: mesh 2 xe có treo lộ, đường đua spline, vệt khí, mảnh vỡ gieo hạt. Độ khó 4/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `dong-thoi-gian`; bảng màu [nền #2B2F36, chính #D7263D, nhấn #FFD166]; chuyển động riêng: Đường đua nhìn từ trên 2D, hai chấm xe chạy theo quỹ đạo, đóng băng + mũi tên lực + số G. Bố cục riêng: Quỹ đạo chiếm khung, telemetry góc; dọc camera dọc đường đua.
Khả thi mẫu hoá nhanh: không — Mô hình xe 3D + va chạm thuyết phục nặng; bản 2D quỹ đạo chỉ giữ được phần số liệu.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa sẵn sàng mẫu hoá nhanh trung thực — Mô hình xe 3D + va chạm thuyết phục nặng; bản 2D quỹ đạo chỉ giữ được phần số liệu. Preset bên dưới chỉ là phương án rút gọn để cân nhắc sau. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/motorsport-crash-replay/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `motorsport-crash-replay`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `cat-lop-ky-thuat`, biến thể hình `dua-xe`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/motorsport-crash-replay.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: sơ đồ cắt lớp/quỹ đạo vẽ code thay mô hình 3D chi tiết gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
