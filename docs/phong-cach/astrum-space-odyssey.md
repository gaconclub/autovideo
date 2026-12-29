# Bay ngang hành tinh không gian sâu (`astrum-space-odyssey`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Deep Space Planetary Flyby · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `docu_drone`
- Mô tả catalog: Bay cùng tàu vũ trụ qua các hành tinh ra ngoài hệ mặt trời. Dùng khi: Bay ngang hành tinh, giải phẫu tàu vũ trụ

## Tổng quan hình ảnh
Trời đen #04060A, bụi lạnh/xỉ, vành Sao Thổ, đĩa anten bạc phản chiếu; mặt đêm tối vừa đủ đọc limb, chỉ mép nắng có highlight khí quyển.

## Ngữ pháp chuyển động
5 cảnh: đẩy về Sao Mộc, Io cắt mép sáng (0–5s), cắt vành Sao Thổ kéo ra Voyager lướt gần (5–10s), orbit đĩa anten (10–15s), đảo góc 4 mặt sóng rời đĩa (15–19,5s), trường ấm tiêu đề VOYAGER 1 (19,5–24s); vật sáng dẫn mắt qua cắt cứng.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Nhãn tên chủ thể Avenir Next mỏng viền tối; tiêu đề Optima tracking rộng; chỉ tên + tiêu đề cuối. Màu: #141C35, #828377, #D5EEFD, #563A3C, #F5FCFD.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Hành tinh → tàu lộ diện → anten → tín hiệu thành chủ thể cuối → tiêu đề: thu nhỏ con người trước vũ trụ.

## Hợp chủ đề nào
khoa học đời sống; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN-CHI-TIẾT (đề xuất), SỐ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL shader toàn khung + mô hình tàu, texture gieo hạt. Asset: shader hành tinh/vành, mesh tàu, texture mây/tinh vân gieo hạt theo cảnh. Độ khó 4/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `chu-dong`; bảng màu [nền #04060A, chính #828377, nhấn #D5EEFD]; chuyển động riêng: Hành tinh tròn gradient trôi ngang, chấm tàu + vòng sóng tín hiệu lan, chữ mỏng. Bố cục riêng: Chủ thể lệch, nhãn dưới trái/trên; dọc vành dốc hơn, tàu chéo lên.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/astrum-space-odyssey/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `astrum-space-odyssey`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
