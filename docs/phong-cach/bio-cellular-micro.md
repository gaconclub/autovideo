# Cắt lớp giải phẫu và tế bào (`bio-cellular-micro`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Clinical Anatomy & Cellular Cutaways · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Đi vào trong cơ quan và tế bào bằng hình cắt lớp y khoa rõ nét. Dùng khi: Giải phẫu lâm sàng, sinh lý tế bào

## Tổng quan hình ảnh
Mở bằng gan đỏ nâu, dạ dày hồng, tụy vàng nhạt thùy nhỏ, tá tràng cong quanh đầu tụy trên nền xanh nhạt; ánh sáng ấm, điểm sáng ướt trên mô.

## Ngữ pháp chuyển động
6 cảnh: đẩy vào đầu tụy (0–4,5s), trượt dọc thân tới thùy (4,5–8,5s), cắt nang tuyến vòng quanh lòng (8,5–13,5s), theo ống tụy hạt vàng hội tụ (13,5–18,5s), tới tá tràng (18,5–21,5s), kéo ra toàn cảnh (21,5–24s); cắt cứng đổi quy mô.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
1,45s đầu không chữ, sau đó mỗi lúc một cấu trúc: sans đậm trắng + leader mảnh. Màu: nền #CDE7FA, gan #9F4225, dạ dày #F2ACA3, tụy #EBC184, lách/mạch #922E48, mạch sâu #414990; vàng truy vết chất tiết.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Toàn cảnh cơ quan → phóng vào mô → tế bào → theo dòng chảy ra đích → quay lại toàn cảnh (vòng khép kín, giữ hướng đầu tụy bên trái).

## Hợp chủ đề nào
khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN-CHI-TIẾT (đề xuất), MỤC (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL (quét vòng elip dọc spline) + nhãn Canvas. Asset: mesh cơ quan quét spline, texture lỗ/thùy gieo hạt, hạt tracer, bóng đổ hướng. Độ khó 5/5; cần kiểm chứng giải phẫu.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #CDE7FA, chính #EBC184, nhấn #922E48]; chuyển động riêng: Sơ đồ cơ quan 2D, điểm sáng vàng chạy dọc đường ống, zoom giả lập bằng scale. Bố cục riêng: Cơ quan giữa khung, nhãn từng cấu trúc một với leader.
Khả thi mẫu hoá nhanh: không — Mesh giải phẫu 3D + đổi quy mô liên tục quá nặng; preset 2D mất chất cắt lớp.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa sẵn sàng mẫu hoá nhanh trung thực — Mesh giải phẫu 3D + đổi quy mô liên tục quá nặng; preset 2D mất chất cắt lớp. Preset bên dưới chỉ là phương án rút gọn để cân nhắc sau. Độ khó mẫu hoá: 5/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/bio-cellular-micro/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `bio-cellular-micro`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `shader-nen`, biến thể hình `co-quan-te-bao`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/bio-cellular-micro.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: gradient/hạt/cung cong Canvas thay shader/mesh gốc, không mô phỏng vật lý thật; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
