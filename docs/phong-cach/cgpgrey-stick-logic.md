# Logic người que đơn sắc (`cgpgrey-stick-logic`)

- Nhóm: `tu-duy-tam-ly` · Tên gốc: Monochrome Stick-Figure Logic · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Người que đen trắng giải thích hệ bầu cử và lý thuyết trò chơi. Dùng khi: Hệ thống bầu cử, lý thuyết trò chơi

## Tổng quan hình ảnh
Đầu oval xám #D4D4D4 viền đen 11 đơn vị, hai mắt oval một nét miệng; đổi biểu cảm một động tác; dấu nhận diện giữ qua đổi trang phục (xanh vòng tròn, đỏ tam giác, xanh lá kim cương) lặp trắng trên phiếu.

## Ngữ pháp chuyển động
5 đoạn: mũ ba góc lủng lẳng ba ứng viên tự chỉ (0–4,5s), 9 người giơ phiếu theo thứ tự đọc (4,5–9s), phiếu rơi chỉ tăng đếm của nó 4-3-2, mũ đổi tay stamp 12,6s (9–14s), năm người bất đồng trở lại mũi tên chỉ người thắng (14–19s), 'bốn người chọn tôi' mở khung hai đối thủ chèo 'chèo đi' (19–24s); Foley lật phiếu/tick/stamp theo sự kiện.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Thoại Comic Sans đậm mixed-case bong bóng trắng viền đen đuôi nhọn; số đếm sans đậm viền trắng khớp màu giấy dưới. Màu: biển #487EA4, cỏ #6C8F59, đếm #B4B4B4, phản đối #393F49, nhận diện #183998/#C21223/#087458, vàng #F9CE49 viền.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Phần thưởng → bỏ phiếu → đếm nghịch lý → phản đối → hệ quả hài: luật chơi tự lộ qua số.

## Hợp chủ đề nào
kinh tế/tài chính; khoa học đời sống; số liệu gây sốc; địa lý/lịch sử VN. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, THẺ, CỘT.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas 2D, grain cel cố định, hạt cỏ gieo hạt. Asset: rig người que + dấu nhận diện, phiếu, thuyền/mũ vẽ code; mảng votes giữ thứ tự crew cho đếm+phản đối khớp. Độ khó 2/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `cau-do`; bảng màu [nền #BFE3F2, chính #050505, nhấn #C21223]; chuyển động riêng: Người que giơ phiếu, phiếu rơi tăng bộ đếm từng cột, mũi tên chỉ người thắng. Bố cục riêng: Ứng viên một hàng, cử tri hai hàng so le; dọc 3×3, đếm xếp hàng.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 2/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/cgpgrey-stick-logic/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `cgpgrey-stick-logic`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
