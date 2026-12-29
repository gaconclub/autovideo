# Sinh học hiển vi 3D phát sáng (`cellular-bio-3d`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Bioluminescent Microscopic 3D Biology · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `minimal_pad`
- Mô tả catalog: Vào trong tế bào xem động cơ ATP và phân tử hoạt động phát sáng. Dùng khi: Sinh học tế bào, cơ chế tác dụng phân tử

## Tổng quan hình ảnh
Mao mạch hồng ướt → tế bào trong suốt trong dịch teal → màng cắt ngang đường tối trên dịch xanh nhạt; vàng cho cụm bề mặt, đỏ vermilion cho sản phẩm ATP.

## Ngữ pháp chuyển động
5 cảnh cắt đổi quy mô: theo tế bào dọc mao mạch mở (0–4,5s), orbit nông theo cụm vàng tới màng (4,5–10s), đẩy vào ti thể (10–14,5s), dọc màng tới phức hợp quay (14,5–19,5s), qua trục quay 3 bước + ATP đỏ rời (19,5–24s); hạt nhiều độ sâu cho đổi nét.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
10s đầu không chữ; sau đó một nhãn serif thường 33px ngang/39px dọc + leader mảnh chiếu. Màu: máu #4F0A1E/#A85268, dịch #032B34/#176864/#95C9C2, trường sáng #C8ECF4.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Mạch → tế bào → bào quan → màng → phân tử: mỗi cắt sâu một cấp, sản phẩm cuối là payoff.

## Hợp chủ đề nào
khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN-CHI-TIẾT (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL mesh biến dạng + composite khúc xạ/defocus. Asset: mesh biến dạng, lipid đầu+đuôi đôi instanced, pass khúc xạ + defocus. Độ khó 5/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #032B34, chính #176864, nhấn #FFD349]; chuyển động riêng: Vòng tế bào trong suốt 2D, hạt trôi nhiều lớp, động cơ quay đơn giản + nhãn. Bố cục riêng: Chủ thể giữa, nhãn dưới (dọc)/phải (ngang).
Khả thi mẫu hoá nhanh: không — Composite khúc xạ/defocus + mesh sinh học quá nặng; preset 2D chỉ giữ ý zoom cấp.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa sẵn sàng mẫu hoá nhanh trung thực — Composite khúc xạ/defocus + mesh sinh học quá nặng; preset 2D chỉ giữ ý zoom cấp. Preset bên dưới chỉ là phương án rút gọn để cân nhắc sau. Độ khó mẫu hoá: 5/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/cellular-bio-3d/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `cellular-bio-3d`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `shader-nen`, biến thể hình `te-bao-sang`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/cellular-bio-3d.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: gradient/hạt/cung cong Canvas thay shader/mesh gốc, không mô phỏng vật lý thật; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
