# Bảng trắng cơ chế thuốc (`pharma-moa-whiteboard`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Pharmacology MOA Whiteboard · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Vẽ cơ chế tác dụng của thuốc trên bảng trắng từng bước rõ ràng. Dùng khi: Cơ chế thuốc, dược lý thụ thể

## Tổng quan hình ảnh
Trắng tinh, camera phẳng, cắt lớp hồng, não nhỏ ăn sô-cô-la, tay áo tối + bút là điểm nhấn; mở đầu nêm cyan chữ câu hỏi trắng/đen.

## Ngữ pháp chuyển động
4 đoạn: câu hỏi + mũi tên khoanh 'axit dạ dày' (0–4s), mẫu mô→2 tế bào phóng to, chấm vàng histamine tới H2 (4–10s), tín hiệu qua cAMP tới bơm proton, thuốc xanh ngồi vào túi, vạch đỏ ức chế, dòng H+ chậm (10–18s), trở lại cắt lớp đầu, mức axit hạ (18–24s); bút và đường vẽ dùng chung một curve.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Arial Rounded đậm cho câu hỏi/mục đánh số; nhãn tay Chalkboard/Comic Sans ngang kể cả sơ đồ xoay. Màu: cyan #39B7F6/xanh thuốc #0876B5, dạ dày #F3B4A7, tế bào #247E55, túi H2 #8346B5, histamine #FFCA25, đỏ ức chế #C82B39.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Một tín hiệu, một đích, một hệ quả nhìn thấy; before/after đăng ký cùng khung. Đơn giản hoá cạnh tranh, không liều/thời gian khởi phát.

## Hợp chủ đề nào
khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, THẺ, MỤC (đề xuất), NHÃN-CHI-TIẾT (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas 2D bảng trắng + Three.js Vector cho phân tử, marker theo curve. Asset: hình cơ quan/tế bào/phân tử vẽ code, tay+bút, curve marker. Độ khó 2/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #FFFFFF, chính #131315, nhấn #0876B5]; chuyển động riêng: Bút vẽ đường tín hiệu, chấm vàng chạy tới thụ thể, khoá xanh chặn, vạch đỏ + mức dịch hạ. Bố cục riêng: Cơ quan trái, tế bào phải (ngang); dọc xếp chồng, tín hiệu chạy xuống.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 2/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/pharma-moa-whiteboard/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `pharma-moa-whiteboard`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
