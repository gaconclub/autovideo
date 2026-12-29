# Sơ đồ đường dẫn thần kinh (`dopamine-brain-spike`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Neural Pathway Medical Diagram · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Vẽ đường dẫn dopamine và phần thưởng trong não như sơ đồ y khoa. Dùng khi: Hệ phần thưởng, tiểu luận tâm lý thói quen

## Tổng quan hình ảnh
Nền đen, đầu tận cùng thần kinh cobalt trong suốt, màng nhận xanh sáng, chấm vàng = dopamine, protein xanh lá = đường quay về; tiêu đề trắng hai dòng.

## Ngữ pháp chuyển động
6 cảnh × 4s: orbit nông lộ synapse (0–4s), đẩy vào túi rồi theo phân tử xuống (4–8s), cắt thấp qua màng thụ thể (8–12s), đảo góc theo tái hấp thu (12–16s), kéo ra vẽ đường đáp ứng đào vọt/dip (16–20s), đường mint nỗ lực lên chậm bền hơn (20–24s).
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Nhãn anatomy leader trắng mảnh, tiêu đề DOPAMINE/Reward Pathway; bắt buộc giữ chữ 'mô hình minh hoạ' ở cảnh đồ thị. Màu: đen #000000/trắng, đầu tận #081478, màng #244BFF, dopamine #FFF576, transporter #48C474, thưởng #FFA36D, nỗ lực #81E6CA.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Một chu trình khép: chứa → giải phóng → gắn thụ thể → tái hấp thu → hệ quả theo thời gian (hai đường cong cùng trục).

## Hợp chủ đề nào
khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, CỘT (đề xuất: đường cong), NHÃN-CHI-TIẾT (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js chiếu phối cảnh + Canvas lớp trong suốt/hạt. Asset: mesh màng/protein, hệ hạt phân tử theo đường, đồ thị vẽ tay. Độ khó 4/5; bản 2D hạt + đồ thị khả thi hơn.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #000000, chính #244BFF, nhấn #FFF576]; chuyển động riêng: Chấm vàng rơi từ túi xuống màng, sáng tại thụ thể, quay lên qua cổng xanh; đồ thị vẽ dần. Bố cục riêng: Synapse giữa, tiêu đề trái (ngang)/trên (dọc), đồ thị dưới ở dọc.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/dopamine-brain-spike/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `dopamine-brain-spike`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
