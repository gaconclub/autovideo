# Dạo kiến trúc di sản (`heritage-architecture-walk`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Heritage Architecture Walk · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `docu_drone`
- Mô tả catalog: Đi bộ ảo qua công trình cổ được dựng lại từng viên đá. Dùng khi: Tham quan di sản ảo, tái dựng kiến trúc

## Tổng quan hình ảnh
Góc aerial xiên, mái ngói terracotta dày, đền 6 cột + sân khảm + cờ đỏ làm mốc; nắng tây thấp bóng dài, tiêu đề serif trắng viền tối.

## Ngữ pháp chuyển động
5 chuyển động camera theo nhịp 4,8s của nhạc docu_drone: hạ xuống phố ngói (0–4,8s), trượt dọc hành lang đo 4m trục cột (4,8–9,6s), đo lỗ mở 3m rồi chui vòm (9,6–14,4s), 10 vì kèo gỗ dựng lần lượt + ngói trở lại đo 8m (14,4–19,2s), tiến 15 bậc trục đền xoá chữ (19,2–24s).
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Serif trắng viền tối; heading + giải thích ngắn vùng an toàn dưới; vạch mét chiếu từ mô hình, nén theo khoảng cách.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Toàn cảnh → chi tiết đo được → dựng lại cấu trúc → trục chính kết: mỗi cảnh một con số kích thước.

## Hợp chủ đề nào
địa lý/lịch sử VN; khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN-CHI-TIẾT (đề xuất), SỐ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL instanced stonework + texture gieo hạt. Asset: mô hình kiến trúc instanced (cột, ngói, vì kèo), bản đồ bề mặt gieo hạt; công trình thật cần dữ liệu khảo sát. Độ khó 4/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `ban-do-vox`; bảng màu [nền #F2E3C9, chính #8C4A2F, nhấn #B3392E]; chuyển động riêng: Pan/zoom qua tranh kiến trúc 2 lớp parallax, vạch đo + nhãn mét hiện dần, mái/vì kèo lắp từng mảnh. Bố cục riêng: Công trình giữa, chữ dưới; dọc dùng key camera riêng giữ chủ thể.
Khả thi mẫu hoá nhanh: không — Cần mô hình 3D từng công trình; preset 2D parallax chỉ là phương án thay thế, không giữ chất dựng lại.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa sẵn sàng mẫu hoá nhanh trung thực — Cần mô hình 3D từng công trình; preset 2D parallax chỉ là phương án thay thế, không giữ chất dựng lại. Preset bên dưới chỉ là phương án rút gọn để cân nhắc sau. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/heritage-architecture-walk/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `heritage-architecture-walk`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `dang-cu-3d`, biến thể hình `di-san`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/heritage-architecture-walk.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: khối đẳng cự vẽ code thay mesh 3D/asset gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
