# Kỹ thuật dân dụng 3D cách điệu (`hoog-3d-monolith`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Stylized 3D Civil Engineering · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `docu_drone`
- Mô tả catalog: Công trình cầu đường chuyển động như khối kiến trúc điện ảnh. Dùng khi: Kỹ thuật dân dụng, kiến trúc chuyển động

## Tổng quan hình ảnh
Cảng hư cấu, bê tông phấn #DEDBCD, đỏ oxide #944347, ochre #C98A37, than #12181E; nắng ấm tách mặt tháp hẹp, rim lạnh, bóng liên tục qua giàn+nước; chi tiết nhỏ (seam ván khuôn, cọc neo, vạch làn) cho quy mô.

## Ngữ pháp chuyển động
5 cảnh: quét sau tàu về trục kênh, cổng sọc hạ (0–4,5s), orbit bánh xe cáp nắng (4,5–9s), theo đối trọng đỏ xuống thì giàn lên (9–14s), ngang mặt nước lùi trước mũi tàu (14–19s), crane cao tàu qua, cầu hạ, xe qua (19–24s); cáp hai phía đổi dài bằng nhau, góc bánh = travel/bán kính rãnh.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Một nhãn sentence-case Helvetica/Arial mỗi cảnh + leader pin hai tông chiếu từ mô hình; cảnh cuối không nhãn tới khi mặt cầu gần yên. Trắng #F3F6F5 cho ray/sơn/chữ.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Vấn đề (cột buồm cao hơn cầu) → cơ cấu cáp/đối trọng → khoảng trống mở → giao thông trở lại.

## Hợp chủ đề nào
địa lý/lịch sử VN; khoa học đời sống; công nghệ/AI. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN-CHI-TIẾT (đề xuất), SỐ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL, nước phản chiếu camera nửa độ phân giải. Asset: mesh tàu/cầu/tháp/xe, nước phản chiếu, grain cố định khung dừng. Độ khó 4/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #DEDBCD, chính #944347, nhấn #C98A37]; chuyển động riêng: Sơ đồ mặt cắt cầu 2D: đối trọng xuống-mặt cầu lên đồng bộ, tàu trượt qua. Bố cục riêng: Mặt cắt ngang khung, nhãn trên; dọc trục kênh + trời cho nhãn.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/hoog-3d-monolith/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `hoog-3d-monolith`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
