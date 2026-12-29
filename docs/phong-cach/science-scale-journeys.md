# Quy mô hàng không vũ trụ 3D (`science-scale-journeys`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: 3D Aerospace & Cosmic Scale · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `docu_drone`
- Mô tả catalog: Leo từ mặt đất lên tầng mây rồi ra quy mô vũ trụ theo từng bậc. Dùng khi: Tài liệu hàng không, vật lý mặt trời

## Tổng quan hình ảnh
Máy bay bạc nắng trên biển mây xám #525E69/#CFD4C4; limb Mặt Trời đỏ #B1110C/cam #E87F36 trên đen; trường rộng tím #483C6C/xanh #3D84B2, vỏ cuối rim mờ #112732.

## Ngữ pháp chuyển động
5 cảnh: bám máy bay cánh quét mây (0–4,4s), orbit mũi quét cắt cyan + wipe ấm (4,4–8,8s), kéo ra vòng plasma + Trái Đất nhãn (8,8–14s), xuyên đĩa sao tới hai vỏ (14–19,4s), chân trời xanh mờ gần đứng yên (19,4–24s); cắt sắc đầu, hai light wipe dành cho đổi quy mô.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Sans nhẹ tracking cạnh Trái Đất; câu kết trắng condensed nặng; không panel nền/tiêu đề thường trực.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Mỗi cảnh nhảy một cấp quy mô, vật quen thuộc làm thước trước khi rời đi; kết tối ở giữa cho so sánh.

## Hợp chủ đề nào
khoa học đời sống; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, NHÃN-CHI-TIẾT (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js chiếu + depth buffer phần mềm, texture thủ tục. Asset: mesh máy bay, plasma/sao thủ tục, zoom chung Mặt Trời-Trái Đất. Độ khó 4/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `so-sanh`; bảng màu [nền #05070D, chính #E87F36, nhấn #3D84B2]; chuyển động riêng: Zoom-out liên tục qua các lớp quy mô vẽ 2D, vật thước nhỏ dần, số tỉ lệ hiện. Bố cục riêng: Chủ thể giữa, nhãn cạnh vật thước; dọc Trái Đất trên plasma.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/science-scale-journeys/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `science-scale-journeys`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
