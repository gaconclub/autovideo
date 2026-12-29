# Cắt lớp mô y khoa 3D (`amerra-medical-3d`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Clinical 3D Tissue Cutaway · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `minimal_pad`
- Mô tả catalog: Theo giọt thuốc đi qua đường thở trong mô hình cơ quan 3D lâm sàng. Dùng khi: Giải phẫu đường thở, hoạt hình thiết bị dược phẩm

## Tổng quan hình ảnh
Cắt lớp mặt nghiêng sáng cao, mô ấm, phản chiếu lạnh trên kim loại/thuỷ tinh; giọt và tế bào phóng to minh hoạ, thuốc ở bề mặt còn hồng cầu trong mạch — hai chuyển động tách bạch.

## Ngữ pháp chuyển động
5 cảnh: quay mặt về mặt phẳng dọc theo dòng sáng sau khẩu cái (0–5,4s), orbit lọ xịt + chùm phun (5,4–9,6s), khớp vòi vào cận mặt (9,6–14s), camera+đèn đi xuống đường cong nội soi (14–18,6s), cắt qua bề mặt ướt theo giọt tới lông chuyển + mạch đỏ (18,6–24s).
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Một nhãn Arial/Helvetica trắng nhỏ góc dưới trái, bóng mềm; ?nocap=1 cho bản sạch. Màu nền mint #E4FFF6→#204C3D, cắt lớp #FDD0C5/#A7364F, nội soi #FCB3AA→#0B0F12.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Định vị cơ quan → sản phẩm → tiếp xúc → hành trình bên trong → đích ở cấp mô: một giọt nối mọi quy mô.

## Hợp chủ đề nào
khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN-CHI-TIẾT (đề xuất), MỤC (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL + ExplainerStage, texture/mesh gieo hạt. Asset: mesh đầu/mũi/lọ/nội soi/mô, spline dòng chảy, lông chuyển. Độ khó 5/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #E4FFF6, chính #F2ACA3, nhấn #A7364F]; chuyển động riêng: Sơ đồ cắt lớp 2D, giọt sáng chạy dọc đường cong, zoom tầng mô. Bố cục riêng: Mặt nghiêng trái, nhãn dưới trái; dọc kéo xa giữ đỉnh đầu-cổ.
Khả thi mẫu hoá nhanh: không — Mô hình đầu/mô 3D lâm sàng quá nặng cho mẫu hoá nhanh.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa sẵn sàng mẫu hoá nhanh trung thực — Mô hình đầu/mô 3D lâm sàng quá nặng cho mẫu hoá nhanh. Preset bên dưới chỉ là phương án rút gọn để cân nhắc sau. Độ khó mẫu hoá: 5/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/amerra-medical-3d/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `amerra-medical-3d`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `shader-nen`, biến thể hình `duong-tho`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/amerra-medical-3d.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: gradient/hạt/cung cong Canvas thay shader/mesh gốc, không mô phỏng vật lý thật; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
