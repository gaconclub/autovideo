# Vũ trụ khoa học vector phẳng (`kurzgesagt-cosmos`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Flat Vector Science Cosmos · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Kể chuyện khoa học bằng nhân vật vector phẳng màu rực và cảnh vũ trụ. Dùng khi: Thí nghiệm ánh sáng và màu sắc, truyện khoa học có nhân vật

## Tổng quan hình ảnh
Phi công + robot và lăng kính tím nhạt là neo hình ảnh; hình khối Bézier tròn, bóng tối chạm mảng sáng không viền đen đồng nhất; demo 24s/30fps.

## Ngữ pháp chuyển động
5 cảnh cắt cứng, chuyển động khớp nhau: xuồng máy đuổi theo (0–4,5s), lab tia sáng vào lăng kính ảo (4,5–9s), cận mặt phản chiếu quét qua visor (9–13s), tay nâng/xoay tinh thể tách màu (13–18,5s), kéo ra hành tinh vòng (18,5–24s); mắt dẫn đầu quay đầu.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Rất ít chữ: chỉ 2 nhãn (ánh sáng trắng / tán sắc) sans hình học 800, nâng vào rồi biến mất trước cắt. Bảng màu rực: trời #78EBF9, nước #56FFE8, thân tàu #12547A, lab #153E32, magenta #ED278F, san hô #FF5770, vàng #FFD349.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Một vật neo + một thí nghiệm: nâng vật → thử trong lab → cận phản ứng → hiện tượng rõ → mở rộng quy mô vũ trụ.

## Hợp chủ đề nào
khoa học đời sống; công nghệ/AI. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, THẺ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas 2D (Bézier) + Three.js Vector2 cho tia sáng. Asset: bộ nhân vật/hình khối vector vẽ code (mặt, cánh, giáp), bảng màu cố định, tia 7 dải màu. Không cần ảnh ngoài. Độ khó 3/5 (công vẽ nhân vật).
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `chu-dong`; bảng màu [nền #78EBF9, chính #12547A, nhấn #FF5770]; chuyển động riêng: Hình khối phẳng trượt/nảy spring nhẹ, tia sáng tách dải màu, nhân vật tròn đơn giản hoá (không sao chép nhân vật gốc). Bố cục riêng: Mảng màu lớn tràn khung, nhãn góc trên phải (ngang) / giữa trên (dọc).
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 3/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/kurzgesagt-cosmos/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `kurzgesagt-cosmos`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
