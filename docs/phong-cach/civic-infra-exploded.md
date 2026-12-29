# Tháo rời hạ tầng đô thị (`civic-infra-exploded`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Civic Infrastructure Exploded · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Nổ tung lớp cáp quang biển và mạng lưới đô thị thành từng tầng. Dùng khi: Cáp quang biển và băng thông đô thị, sưởi quận và ống nước

## Tổng quan hình ảnh
Trái Đất xa viền xanh, cáp tiền cảnh tối mép cắt ấm, chữ trắng xếp chặt; highlight lạnh tách cao su/thép, bloom nóng nhất trên tín hiệu chạy.

## Ngữ pháp chuyển động
5 đoạn: đẩy vào cắt lớp ánh sáng chạy giữa ổ đồng, globe quay (0–4s), orbit khu ven biển nâng đường/hạ đất lộ cáp chôn (4–9s), ống lồng vỏ/áo giáp/ống đồng dọc trục, leader trượt từ dây xoắn tới thuỷ tinh (9–14s), vết cắt Bắc Đại Tây Dương trắng trên mạng amber yên (14–19s), tín hiệu ngược qua khu nhận, hạ đường xuống (19–24s).
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Tiêu đề cân chủ thể (ngang)/trên chủ thể (dọc, cáp chéo dốc hơn, đường mở rộng hơn); một ý nói mỗi cue phụ đề dưới.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Hành trình một xung: phố → chôn ngầm → cấu tạo cáp → vượt biển → đích, khép vòng hạ đường.

## Hợp chủ đề nào
công nghệ/AI; địa lý/lịch sử VN; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN-CHI-TIẾT (đề xuất), MỐC (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL, atlas thủ tục, globe schematic. Asset: mesh cáp nhiều lớp, khu phố mini, globe + mạng tuyến schematic. Độ khó 4/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `ban-do-vox`; bảng màu [nền #06121F, chính #2EA8FF, nhấn #FFB35C]; chuyển động riêng: Bản đồ tuyến sáng chạy qua biển + mặt cắt lớp cáp tách dọc trục 2D. Bố cục riêng: Tuyến/cáp chéo khung, chữ trên (dọc).
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/civic-infra-exploded/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `civic-infra-exploded`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
