# Cắt lớp kỹ thuật hàng hải (`nautical-diagram-cutaway`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Nautical Engineering Cutaways · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Cắt ngang thân tàu để giải thích nổi và ổn định trên biển. Dùng khi: Thiết kế tàu và kiến trúc hải quân, bài học sức nổi

## Tổng quan hình ảnh
Mở đầu chữ cam/trắng nghiêng nặng trên lưới biển xanh sâu, tàu kéo/phà gạch đỏ, trimaran lime; thân loft từ trạm keel, boong trắng, sơn dưới nước đỏ, kính quấn tối.

## Ngữ pháp chuyển động
6 đoạn: chọn tàu ba thân (0–4s), vẽ thân chính + hai phao qua boong (4–8s), bóc vỏ lộ buồng máy đánh dấu cắt (8–12s), theo phao ngập lực nổi tăng (12–16s), dời cùng lực nổi xa trục lăn (16–20,5s), tàu chạy ba vệt bọt (20,5–24s); camera trôi nhẹ, mặt nước luôn ngang khi tàu quay.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Nhãn đứng leader ngắn; cam = thân chính/trọng lượng, lime = phao/lực nâng/tay đòn ngang. Mũi tên so sánh giữ bằng nhau để cô lập khoảng cách.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Nhận diện → cấu tạo → cắt lớp → nguyên lý nổi → đòn bẩy → vận hành.

## Hợp chủ đề nào
khoa học đời sống; công nghệ/AI; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, NHÃN-CHI-TIẾT (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js orthographic chiếu lên Canvas 2D. Asset: thân tàu loft, mặt cắt ngang/dọc/bằng, mũi tên lực. Độ khó 3/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #0A2E4F, chính #FFFFFF, nhấn #B6E34D]; chuyển động riêng: Mặt cắt ngang tàu 2D nghiêng quanh mặt nước cố định, mũi tên lực trượt xa trục. Bố cục riêng: Tàu giữa, nhãn leader ngắn; dọc hero trên, so sánh xếp dọc.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 3/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/nautical-diagram-cutaway/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `nautical-diagram-cutaway`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
