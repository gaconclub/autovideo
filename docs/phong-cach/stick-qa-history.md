# Hỏi đáp lịch sử người que (`stick-qa-history`)

- Nhóm: `tu-duy-tam-ly` · Tên gốc: Stick-Figure History Q&A · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Người que hỏi đáp nhanh các câu lịch sử kèm bản đồ đơn giản. Dùng khi: Tài liệu lịch sử ngắn, giải thích bằng bản đồ

## Tổng quan hình ảnh
Trường slate-blue, câu hỏi trắng viền mực, bờ biển màu cờ; quan chức mặt chữ nhật rộng tóc xoăn không đều tua vàng ít biểu cảm, một chuyển mắt thay lời; turquoise + sét dành cho đe doạ chiến tranh.

## Ngữ pháp chuyển động
6 cắt × 4s: ba cờ nhỏ bật khỏi Pháp tam tài (0–4s), tàu qua bến sứ giả đưa giấy nhỏ (4–8s), xích đứt hoàng hôn Caribe (8–12s), sét lộ buồm Anh, dòng tiền đáp muộn (12–16s), lãnh thổ lấp khoảng hai nhà đàm phán ghim cảng (16–20s), match cut lãnh thổ→túi tiền xu chồng (20–24s); camera gần đứng yên, trượt cả người/xoay đầu/đổi mắt.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Câu hỏi treo trên đầu trái (ngang), dọc xếp câu hỏi-bản đồ-cận; chữ turquoise cho chiến tranh. Phạm vi: cảng là shorthand, bản đồ schematic không so biên giới chính xác, phản ứng nhân vật hư cấu.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Câu hỏi → động cơ → biến cố → áp lực tiền → đề nghị bất ngờ (giữ nhịp) → con số kết.

## Hợp chủ đề nào
địa lý/lịch sử VN; kinh tế/tài chính; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, THẺ, SỐ, MỐC (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas 2D + Three.js Vector chiếu cờ sóng. Asset: người que 2 nhân vật, bản đồ/cờ/tàu/tiền vẽ code. Độ khó 2/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `nguoi-que`; bảng màu [nền #3E5C7A, chính #FFFFFF, nhấn #2EC4B6]; chuyển động riêng: Người que hỏi đáp, bản đồ phóng to lấp khung, match cut sang túi tiền/xu chồng. Bố cục riêng: Câu hỏi trên, trò đùa hình ảnh giữa hai nhân vật; dọc xếp chồng.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 2/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/stick-qa-history/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `stick-qa-history`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
