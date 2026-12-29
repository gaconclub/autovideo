# Hành trình vũ trụ ambient (`cosmos-ambient-odyssey`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Ambient Cosmos Odyssey · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Trôi chậm qua vũ trụ quan sát được với lời dẫn thiên văn trầm. Dùng khi: Tài liệu thiên văn có lời dẫn, so sánh khoảng cách vũ trụ

## Tổng quan hình ảnh
Vỏ trong mờ rim trên xanh mang hầu hết sáng, bán cầu dưới gần tan vào đen, glint đồng ngắn — giữ mất cân bằng này suốt chuyến; lưới xanh cong dưới vỏ.

## Ngữ pháp chuyển động
4 đoạn: trôi về vỏ trên lưới, hàng sáng gần/xa quay qua nhau (0–5,5s), khớp tâm vào bulge thiên hà ấm, bank dọc hai tay xoắn xanh nút hồng (5,5–13s), bay giữa cụm vàng dọc sợi, khoảng tối giãn (13–20s), kéo ra toàn vỏ, lưới mềm, đo đường kính khớp limb chiếu (20–24s).
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Ba dòng trắng nặng xếp trên trái (dọc vỏ dưới tiêu đề); leader mảnh ghim tay xoắn, nhãn cụm rồi khoảng trống mờ trước nhãn sau; thanh đường kính khớp đầu mút limb.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Một vật neo (vỏ/tâm) qua mọi quy mô, kết bằng con số đo được.

## Hợp chủ đề nào
khoa học đời sống; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, NHÃN-CHI-TIẾT (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js chiếu + 2 buffer Canvas (sao sắc + lớp sáng 1/4). Asset: sao/cụm gieo hạt, buffer glow, lưới cong. Độ khó 3/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `chu-dong`; bảng màu [nền #02040A, chính #2E6BFF, nhấn #FFC98A]; chuyển động riêng: Trường sao trôi chậm, vỏ cầu rim xanh, sợi cụm vàng, thanh đo hiện cuối. Bố cục riêng: Tiêu đề trên trái, vỏ giữa-dưới (dọc).
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 3/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/cosmos-ambient-odyssey/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `cosmos-ambient-odyssey`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
