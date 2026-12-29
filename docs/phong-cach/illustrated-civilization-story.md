# Lịch sử bảng phấn vẽ tay (`illustrated-civilization-story`)

- Nhóm: `tu-duy-tam-ly` · Tên gốc: Hand-Drawn Chalkboard History · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Vẽ tay nền văn minh trên nền lưới tối như bảng phấn minh họa. Dùng khi: Lịch sử minh họa, giải thích khảo cổ

## Tổng quan hình ảnh
Lưới cong trên #232726, mực gần đen #171219 contour dài gấp đôi nét chi tiết, mặt góc cạnh bóng cắt phẳng; giấy sợi nhạt #DCDCDC cho aside truyện tranh; đỏ #BD2A3A/xanh #27728B/tím #614B78 vải-ký tự-trang sức, vàng #F3C441 lệnh/kết nối.

## Ngữ pháp chuyển động
5 đoạn: người khoanh tay cạnh dấu phóng to mũi tên vàng 'đọc đi' mày nhướn (0–4,6s), thợ gốm + phụ nữ nhập hàng vai kề vai mắt chuyền câu hỏi (4,6–9,2s), đá úp ấn vào đất sét punch-in tiếp xúc 10,8s so bản ngược (9,2–14s), bò khắc thành minh hoạ sống giấy nhạt tim đỏ (14–18,6s), cô lập dòng chữ mũi tên trắng 'vẫn chưa giải mã' (18,6–24s); glance/mày/đầu/cổ tay animate riêng theo nhịp đùa.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Ngày slab serif nặng gạch chân, địa danh dải đen, bong bóng thoại nhọn aside ngắn; serif Superclarendon/Rockwell/Georgia. Ký tự minh hoạ, trao đổi hư cấu.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Thách thức dễ tưởng → chuyền tay → thử nghiệm ấn dấu → tưởng tượng sống → sự thật chưa giải mã + punchline.

## Hợp chủ đề nào
địa lý/lịch sử VN; khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, THẺ, MỐC (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas 2D minh hoạ tay + Three.js orthographic xoay đá. Asset: 3 nhân vật trang phục, prop dấu dùng chung tay/cận/bản ấn (gương toàn mặt), bò/ký tự vẽ code. Độ khó 3/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `trich-dan`; bảng màu [nền #232726, chính #DCDCDC, nhấn #F3C441]; chuyển động riêng: Nhân vật minh hoạ phẳng trên lưới tối, prop phóng to, bong bóng thoại, mũi tên vàng. Bố cục riêng: Hàng nhân vật ngang so sánh cạnh nhau; dọc presenter dưới, chữ khắc trên tay.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 3/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/illustrated-civilization-story/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `illustrated-civilization-story`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
