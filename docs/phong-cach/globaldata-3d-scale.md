# Đấu trường so kích thước 3D tối (`globaldata-3d-scale`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Dark Studio 3D Scale Arena · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `docu_drone`
- Mô tả catalog: Xếp các thế giới và vật thể cạnh nhau trong studio đen đúng tỉ lệ. Dùng khi: Đường kính mặt trăng và hành tinh, mẫu vật lịch sử tự nhiên

## Tổng quan hình ảnh
Nền đen #000000, sàn xám #545454→#343434 hạt mịn bóng tiếp xúc, phản chiếu gương mờ dần; đá matte #C0B9B3, băng #BABDC4, khoáng ấm #C3B09C, mốc riêng (tim Pluto, đồng bằng tối Mặt Trăng, đốm lưu huỳnh Io).

## Ngữ pháp chuyển động
5 cảnh × 4,8s cắt đổi khoảng cách, trong cảnh trượt tốc độ không đổi: Hyperion→Ceres (0–4,8s), Ceres→Rhea, Rhea→Pluto (Eris/Pluto lệch 51km), Pluto→Io qua Mặt Trăng, Io→Ganymede; bán kính = đường kính km/2000, tâm cùng đường sâu, chân chạm sàn.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Ba dòng không hộp trên đỉnh chiếu: tên đậm #F4F4F4, phân loại nhỏ #DADADA, đường kính+đơn vị; Helvetica Neue Bold. Ngang FOV 26° chân trời 30–36%, dọc 35° chân trời ~38%.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Sắp xếp tăng dần, mỗi cảnh 4 vật chồng 1 vật thước; số liệu nguồn JPL/NASA ghi rõ lựa chọn làm tròn.

## Hợp chủ đề nào
số liệu gây sốc; khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, ĐƠN VỊ, MỤC (đề xuất), CỘT.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL cầu thủ tục + phản chiếu gương dưới sàn. Asset: cầu terrain gieo hạt crater, sàn phản chiếu mip. Độ khó 3/5; bản 2D vòng tròn đúng tỉ lệ rất dễ.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `so-sanh`; bảng màu [nền #000000, chính #C0B9B3, nhấn #F4F4F4]; chuyển động riêng: Vòng tròn/vật thể đúng tỉ lệ trượt ngang trên sàn đen, nhãn 3 dòng trên đỉnh, vật thước giữ qua cắt. Bố cục riêng: Hàng vật chân sàn ~78–86% chiều cao, nhãn trên đỉnh.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 3/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/globaldata-3d-scale/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `globaldata-3d-scale`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
