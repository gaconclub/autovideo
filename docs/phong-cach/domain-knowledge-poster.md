# Bản đồ môn học và áp phích tri thức (`domain-knowledge-poster`)

- Nhóm: `tu-duy-tam-ly` · Tên gốc: Subject Map & Knowledge Poster · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Trải toàn bộ một môn học thành bản đồ tri thức một trang. Dùng khi: Tổng quan môn học, tóm tắt sách minh họa

## Tổng quan hình ảnh
Đất đào/xanh trời/tím nhạt trên nền xanh lá, bờ biển gần đen, mây kem triết học, bờ mauve câu hỏi mở; grain cố định theo giấy; mỗi nhánh một demo lớn + bốn sketch nhỏ nhãn mực hẹp + phiếu phương trình kem.

## Ngữ pháp chuyển động
5 đoạn: giữ tiêu đề bút trắng giấy mờ bản đồ nở nhẹ (0–2,55s), đẩy vùng đào táo rơi khoanh F=ma 5,2s (2,55–7,9s), đường chấm cắt sang xanh Trái Đất qua Mặt Trời khoanh E=mc² 10,6s (7,9–13,5s), sang tím electron qua trước/sau hạt nhân khoanh E=hf 16,4s (13,5–19,7s), kéo ra cả ba phương trình + hai đường cắt, 2s cuối settle (19,7–24s); dấu đỏ giữ lại ghi hành trình.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Heading hoa tròn vẽ tay baseline/góc/độ rộng bút hơi lệch; trắng chỉ bìa; nhãn chủ đề/phương trình qua drawText. Sơ đồ mnemonic, quỹ đạo/giếng trọng lực schematic.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Toàn cảnh → từng nhánh một demo + một phương trình → toàn cảnh có dấu hành trình: poster tự nó là mục lục.

## Hợp chủ đề nào
khoa học đời sống; công nghệ/AI; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, THẺ, MỤC (đề xuất), SỐ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas 2D áp phích + Three.js xoay vector đường cong. Asset: bờ biển/landmass, 12 sketch nhỏ hộp ~110×80, demo táo/quỹ đạo/nguyên tử, alphabet vẽ tay. Độ khó 3/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #7FB069, chính #F6C6A5, nhấn #E63B2E]; chuyển động riêng: Pan/zoom trên áp phích một trang, khoanh đỏ phương trình, đường chấm nối nhánh vẽ dần. Bố cục riêng: Áp phích tràn khung; dọc ba vùng xếp so le xuống trang.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 3/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/domain-knowledge-poster/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `domain-knowledge-poster`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
