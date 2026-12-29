# Trường sóng óng ánh (`quantum-fluid-shader`)

- Nhóm: `dien-anh` · Tên gốc: Iridescent Wavefield · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `minimal_zen`
- Mô tả catalog: Sóng giao thoa chảy như chất lỏng phát sáng cho thương hiệu công nghệ biên. Dùng khi: Ra mắt AI biên, điện toán lượng tử, keynote nghiên cứu

## Tổng quan hình ảnh
Màng kim loại toàn khung thở: abyss #050816, cyan #00F5D4 đỉnh sóng, violet #7B2CBF sườn, magenta #FF007F rim Fresnel, pearl #F8FAFC specular/chữ; khoảng âm rộng, thẻ kính mờ, caption serif nhẹ.

## Ngữ pháp chuyển động
4 hồi × 5s (20s): lụa lỏng thức dậy morph 0→0,14 tiêu đề khoá (0–5s), giao thoa hai nguồn morph 0,18→0,96 reticle Ψ1/Ψ2 khoá đúng UV bộ phát, số token sống (5–10s), mạng nút sóng đứng morph 0,72 ba thẻ benchmark thanh cyan-magenta (10–15s), trường dịu thành sóng gương ngang lockup + pill API (15–20s); chuyển flash cyan-pearl.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Sans hình học 900 tracking −2,5px + mono số liệu; caption minimal_whisper trên scrim gradient dưới. Cấm: phủ mờ đục lên shader, WebGL2-only (tanh/round), random.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Thức dậy → nguyên lý hai nguồn → bằng chứng số → lockup yên: ra mắt sản phẩm 4 hồi.

## Hợp chủ đề nào
công nghệ/AI; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, THẺ, CỘT.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: WebGL/GLSL FBM domain-warp + giao thoa hai nguồn, thẻ kính Canvas. Asset: fragment shader FBM/giao thoa, reticle 2D khoá UV, thẻ kính rgba(5,8,22,0.68). Độ khó 4/5; bản Canvas sóng sin đơn giản hoá khả thi.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `chu-dong`; bảng màu [nền #050816, chính #00F5D4, nhấn #FF007F]; chuyển động riêng: Nền sóng giao thoa hai tâm phát sáng, thẻ kính số liệu trượt lên, flash chuyển cảnh. Bố cục riêng: Tiêu đề giữa, thẻ 3 cột ngang/3 hàng dọc trên vùng caption.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/quantum-fluid-shader/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `quantum-fluid-shader`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
