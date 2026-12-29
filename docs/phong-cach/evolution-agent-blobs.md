# Tác nhân giọt tiến hóa (`evolution-agent-blobs`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Evolutionary Blob Agents · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `bento_warm`
- Mô tả catalog: Các giọt mô phỏng tiến hóa qua nhiều thế hệ để thấy hợp tác nảy sinh. Dùng khi: Lý thuyết trò chơi tiến hóa, mô phỏng dựa trên tác nhân

## Tổng quan hình ảnh
Nền than, sân ngà viền cuộn, giọt xanh bóng mắt long lanh miệng cười, diều hâu san hô mày góc; vàng chanh chỉ cho từ khoá; slab serif thường.

## Ngữ pháp chuyển động
6 cảnh: hai miệng hai viên, sân toàn diều hâu (0–2,65s), diều hâu ăn cả hai (2,65–5,65s), hai diều hâu va squash/recoil mất năng lượng (5,65–8,65s), hai bồ câu chia nhau (8,65–11,65s), crane lên tăng tốc đồng hồ thế hệ qua điểm giao hai đường (11,65–18s), thăm lại rồi kết thế hệ 50: 48 bồ câu/24 diều hâu (18–24s).
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Câu hỏi + đồ thị trái (ngang)/trên-dưới (dọc); xanh/san hô nhất quán legend-đường cong-điểm cuối. Mô hình: 72 agent (14 bồ câu/58 diều hâu), 7 năng lượng, payoff +1/+1, +2/0, −2/−2.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Ví dụ payoff từng cặp → quần thể tăng tốc → đường cong giao → kết quả số: từ vi mô tới vĩ mô.

## Hợp chủ đề nào
khoa học đời sống; số liệu gây sốc; kinh tế/tài chính. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, CỘT, THẺ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas/Three.js orthographic, mô phỏng agent gieo hạt (seed 9). Asset: giọt 2 trạng thái biểu cảm, sân, đồ thị monotone cubic, bộ đếm. Mô phỏng gieo hạt tái lập. Độ khó 3/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `bieu-do`; bảng màu [nền #2B2B30, chính #4A90D9, nhấn #FF7A66]; chuyển động riêng: Giọt tròn hai màu va/chia viên, đồ thị hai đường vẽ dần + bộ đếm thế hệ. Bố cục riêng: Câu hỏi+đồ thị một phía, sân phía kia; dọc xếp chồng.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 3/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/evolution-agent-blobs/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `evolution-agent-blobs`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
