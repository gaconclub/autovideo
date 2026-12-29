# Tái dựng đền cổ điển 3D (`ancient-athens-3d`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: 3D Classical Temple Reconstruction · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `minimal_pad`
- Mô tả catalog: Bay qua đền Parthenon và cổng thành Athens dựng hoàn toàn bằng 3D. Dùng khi: Kiến trúc cổ điển, tham quan di chỉ khảo cổ

## Tổng quan hình ảnh
Đá cẩm thạch trắng #EEF2F5 nắng ấm, trời #C4DBF2, đồi tím sương, frieze xanh/đỏ, vàng-vermilion cho relief; bố cục/màu minh hoạ, không khẳng định chính xác khảo cổ.

## Ngữ pháp chuyển động
5 cảnh cắt thẳng: hạ dọc sườn đền (0–5s), đẩy vào pediment đối xứng (5–9,5s), xuyên sảnh mát tới tượng đồng trên trục quang (9,5–14,5s), trượt qua cây ô liu tới 6 tượng porch (14,5–19s), hạ xuống cổng thành (19–24s); nội suy eye/aim/FOV linear+smoothstep, kiến trúc đứng yên.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Tên địa điểm: dòng Hy Lạp trên dòng Anh, Arial đậm trắng bóng tối, neo dưới trái vùng an toàn; mặt tiền/sảnh không chữ.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Mỗi cảnh một địa điểm + một cú máy; quy mô tăng dần ngói→đền→thành phố.

## Hợp chủ đề nào
địa lý/lịch sử VN. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN-CHI-TIẾT (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL instanced geometry, shadow map. Asset: mesh đền/cổng/tượng instanced theo vật liệu, sky sphere, sương. Độ khó 4/5 (dựng mô hình là chính).
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `ban-do-vox`; bảng màu [nền #C4DBF2, chính #EEF2F5, nhấn #B3392E]; chuyển động riêng: Parallax lớp kiến trúc 2D + pan chậm, tên địa điểm hai dòng dưới trái. Bố cục riêng: Kiến trúc tràn khung; dọc nhìn dọc trục dài từ cao hơn.
Khả thi mẫu hoá nhanh: không — Phụ thuộc mô hình 3D từng di tích; không có asset dùng chung nhanh.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa sẵn sàng mẫu hoá nhanh trung thực — Phụ thuộc mô hình 3D từng di tích; không có asset dùng chung nhanh. Preset bên dưới chỉ là phương án rút gọn để cân nhắc sau. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/ancient-athens-3d/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `ancient-athens-3d`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `dang-cu-3d`, biến thể hình `den-co`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/ancient-athens-3d.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: khối đẳng cự vẽ code thay mesh 3D/asset gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
