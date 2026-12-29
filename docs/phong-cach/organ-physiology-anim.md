# Giải phẫu lâm sàng và dòng máu (`organ-physiology-anim`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Clean Clinical Anatomy & Bloodflow · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `minimal_pad`
- Mô tả catalog: Theo dòng máu trở về tim trong hình giải phẫu sạch, dễ theo dõi. Dùng khi: Thành phần máu, mốc giải phẫu

## Tổng quan hình ảnh
Ba sân khấu: trang trắng specimen đơn, trường than→cobalt cho số liệu, studio lưới định hướng giải phẫu; CGI y khoa mềm sáng sớm, không gian quanh yên.

## Ngữ pháp chuyển động
4 cảnh × 6s cắt đổi quy mô: nhìn vào mạch tối trên trang trắng, đĩa trôi qua vành sợi (0–6s), cốc thuỷ tinh mẫu tách lớp đứng yên (6–12s), chân nghiêng vẽ mạch xanh mắt cá→gối (12–18s), cắt dọc tĩnh mạch lá van mở khi tế bào lên rồi khép (18–24s); đọc nhãn trong lúc vật chuyển động.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Arial/Helvetica mixed-case; trang trắng chữ đen thường, nhãn qua cơ thể trắng nặng bóng tối. Màu: hốc mạch #0D0306, sợi #81413E, đỏ #AA060D; nền mẫu #101010→#213EB2, huyết tương #D9B078, khối tế bào #BE2443; da #FEAA9C, sàn #4D767A.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Một tế bào nối bốn quy mô; mỗi cảnh một con số/nhãn, kết ở cơ chế van.

## Hợp chủ đề nào
khoa học đời sống; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, CỘT, NHÃN-CHI-TIẾT (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL + đĩa hồng cầu mô hình hai mặt. Asset: mesh mạch/cốc/chân/van biến dạng, hạt tế bào. Độ khó 4/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #FFFFFF, chính #AA060D, nhấn #213EB2]; chuyển động riêng: Mạch cắt dọc 2D tế bào đĩa trôi, cốc tách lớp %, van lá mở/khép. Bố cục riêng: Vật trái chữ phải (ngang); dọc vật trên, nhãn dưới.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/organ-physiology-anim/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `organ-physiology-anim`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
