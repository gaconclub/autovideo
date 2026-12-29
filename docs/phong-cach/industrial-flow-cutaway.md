# Cắt lớp dòng chảy công nghiệp (`industrial-flow-cutaway`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Industrial Flow Cutaway · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Đi qua tháp chưng cất nhà máy lọc dầu để xem tách dầu thô. Dùng khi: Tham quan nhà máy hóa chất, đào tạo quy trình công nghiệp

## Tổng quan hình ảnh
Thép chải/mặt bích bóng/thuỷ tinh phản chiếu đèn studio dài, nền trên gần đen, sàn cyan, giá ống xa mờ nhẹ; highlight amber ấm trong vết cắt tách khay khỏi vỏ.

## Ngữ pháp chuyển động
6 đoạn: tháp + hai mẫu mũi tên nối (0–3,6s), vòi nạp lỏng/hơi nóng vào (3,6–7,6s), khay sàng bong bóng qua lỗ (7,6–11,6s), khay trên hơi ngưng tụ hồi lưu (11,6–15,8s), xung amber rẽ ống ra (15,8–19,9s), toàn mặt cắt hai mẫu trở lại (19,9–24s); dải sáng chạy ống cong, mặt lỏng gợn.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Chữ hoa vàng nghiêng, mũi tên trắng cong, một leader tracked mỗi cận cảnh, giá trị vận hành gắn đường nạp (ví dụ 360°C, 3 bar), phụ đề trắng sentence-case trên fade dưới. 5 khay nén cả tháp cho dạy học.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Đầu vào/đầu ra đặt cạnh nhau từ đầu; hành trình dòng chảy giải thích quan hệ, kết quay lại cặp mẫu.

## Hợp chủ đề nào
công nghệ/AI; khoa học đời sống; kinh tế/tài chính. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, NHÃN-CHI-TIẾT (đề xuất), ĐƠN VỊ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL thép/thuỷ tinh, hạt dòng chảy. Asset: mesh tháp/khay/ống/ly, hạt hơi-lỏng, defocus nhẹ. Độ khó 4/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #05070A, chính #9FB6C4, nhấn #FFB35C]; chuyển động riêng: Mặt cắt tháp 2D nhiều khay, bong bóng lên/lỏng xuống, xung màu ra ống bên. Bố cục riêng: Tháp giữa, hai mẫu hai phía; dọc mẫu xếp chéo, camera lùi.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/industrial-flow-cutaway/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `industrial-flow-cutaway`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
