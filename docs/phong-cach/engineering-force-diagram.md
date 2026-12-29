# Sơ đồ lực kỹ thuật (`engineering-force-diagram`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Engineering Force Diagram · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Vẽ lực và cân bằng trên vật thể để giải thích phương trình cơ học. Dùng khi: Cơ học chất lưu và thủy lực, sơ đồ vật tự do

## Tổng quan hình ảnh
Đường dòng trắng qua ống xanh phát sáng, khớp bạc chải, nền cobalt/rượu loang bóng sâu sau phương trình; view orthographic khoá, cửa vào luôn bên trái.

## Ngữ pháp chuyển động
5 đoạn: vẽ đường dòng trạm 1→2 (0–4s), duỗi thẳng ống, diện tích giảm nửa tốc độ 2→4 m/s (4–9s), lực đầu ống + áp tĩnh qua co thắt (9–14,5s), nâng cửa ra 1m đo chiều cao (14,5–19,5s), cộng hai số hạng thu hồi sụt áp (19,5–24s); hình trung gian là đổi hình ví dụ, không phải quá độ.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Lead-in vàng nhỏ trên sans trắng nặng; biến serif nghiêng, đơn vị đứng, đường gióng mảnh; cyan nước/vận tốc, vàng áp suất, san hô cao độ. Giả thiết: ổn định, không nén, bỏ tổn thất.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Một biến đổi mỗi đoạn, phương trình tích luỹ dần tới kết quả số cuối.

## Hợp chủ đề nào
khoa học đời sống; công nghệ/AI; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, CỘT, ĐƠN VỊ, MỤC (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas 2D orthographic + phương trình/đồ thị. Asset: ống/mũi tên/đồ thị vẽ code, bộ chữ phương trình. Độ khó 2/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `bieu-do`; bảng màu [nền #1B2340, chính #2EA8FF, nhấn #FFC94D]; chuyển động riêng: Ống cong duỗi/nâng theo cảnh, mũi tên áp suất co giãn, phương trình hiện từng số hạng. Bố cục riêng: Ống trên, phương trình dưới (dọc tách băng riêng cho đồ thị/kết luận).
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 2/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/engineering-force-diagram/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `engineering-force-diagram`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
