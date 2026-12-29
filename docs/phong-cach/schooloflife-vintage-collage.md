# Tiểu luận cắt dán giấy cổ điển (`schooloflife-vintage-collage`)

- Nhóm: `tu-duy-tam-ly` · Tên gốc: Vintage Paper-Collage Essay · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `minimal_pad`
- Mô tả catalog: Cắt dán tranh cổ điển kể chuyện hẹn hò, gắn bó và triết học đời sống. Dùng khi: Hẹn hò và gắn bó, câu hỏi triết học

## Tổng quan hình ảnh
Giấy mù tạt #CE9E54, đào #F8D5B5, oxblood #8C4845, olive #8A6F42, cocoa #60493B, lavender #C8ACDD nội thất mềm, vermilion #F74F0E mặt/tay; bóng ngắn xuống-phải, mép ngoài không mực; đoạn ý nghĩ turquoise #13E3CB/mực/trắng viền lệch fill vài px.

## Ngữ pháp chuyển động
5 đoạn: album nét chì qua giấy mù tạt chân dung rơi vào chỗ góc Eva nhấc (0–4,6s), sofa Leo quay đi trước Eva quay lại khoảng trống giữ nguyên camera vào (4,6–9,4s), hộp hai nắp mở đèn treo dấu hỏi hai đợt đĩa đen lên (9,4–13,8s), cắt cung đĩa sang đĩa turquoise đầy kim vấp hai lần nốt nhạc lặp (13,8–18,6s), trở lại phòng gần hơn 'em nhớ anh' trên tường tay chạm giữ (18,6–24s).
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Georgia đậm + tên tay nhỏ hơi nghiêng; cụm chính trực tiếp trên mảng giấy trống; italic nửa sau tên đĩa.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Mẫu lặp vật thể (đĩa vấp) = mẫu tâm lý; kết đổi một lựa chọn nhìn thấy trong cùng phòng.

## Hợp chủ đề nào
khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, THẺ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas 2D cắt dán giấy, Three.js lấy mẫu contour cong, sợi giấy gieo hạt. Asset: cast 6 chân dung + phòng dùng lại, đĩa/máy quay, texture sợi/mép rách gieo hạt cố định khi hình chuyển. Độ khó 3/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `trich-dan`; bảng màu [nền #CE9E54, chính #F8D5B5, nhấn #F74F0E]; chuyển động riêng: Mảnh giấy cắt dán rơi/trượt vào chỗ, đĩa quay vấp, câu chữ hiện trên tường, tay chạm. Bố cục riêng: Tiêu đề cạnh album 3 cột (ngang); dọc tiêu đề trên album 2 cột.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 3/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/schooloflife-vintage-collage/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `schooloflife-vintage-collage`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
