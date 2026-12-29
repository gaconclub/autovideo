# Kính lỏng và tuyên ngôn serif (`liquid-glass-manifesto`)

- Nhóm: `dien-anh` · Tên gốc: Liquid Glass & Serif Manifesto · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `minimal_pad`
- Mô tả catalog: Kính lỏng trong suốt cùng chữ serif cho màn ra mắt vật thể xa xỉ. Dùng khi: Tuyên ngôn thiết kế, ra mắt vật thể cao cấp

## Tổng quan hình ảnh
Kính trong suốt đọc được nhờ mép xanh, cửa sổ phản chiếu, kẹp giữ ngắn — kể cả khi quay gần như cạnh; đối trọng đỏ sau đĩa; độ sâu kính-trọng giữ nguyên, bán kính vành trên/dưới khác nhau.

## Ngữ pháp chuyển động
4 đoạn × 5s (20s): 'Rõ ràng.' tiêu đề serif cân mobile toàn thể (0–5s), 'Ít khung hơn.' trọng đỏ sau đĩa lồi optic thứ hai hẹp thành cạnh (5–10s), gần đủ thấu kính cắt cầu đỏ giữ đổi khúc xạ (10–15s), 'Ý tưởng thuần.' ease về đối trọng/mép kính/bóng (15–20s); mỗi mặt cắt quang lathe quanh trục riêng.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Serif headline ít chữ, mỗi đoạn một cụm; dọc chữ treo trên cantilever, ngang chữ trái khối quay. Nguồn ngắn nhất nhóm (không bảng màu hex/chữ chi tiết).
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Ba tuyên ngôn một hình vật: toàn thể → bớt khung → cận khúc xạ → thuần ý.

## Hợp chủ đề nào
công nghệ/AI. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, THẺ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL kính khúc xạ lathe, bóng đổ. Asset: mesh kính lathe + khúc xạ/phản chiếu, cantilever lò xo, đối trọng. Độ khó 4/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `trich-dan`; bảng màu [nền #F4F1EA, chính #C0392B, nhấn #7FB3D5]; chuyển động riêng: Vòng kính trong suốt quay chậm trên nền sáng, cầu đỏ sau thấu kính, serif ít chữ (xấp xỉ 2D, mất khúc xạ thật). Bố cục riêng: Chữ trên (dọc)/trái (ngang), mobile giữa-phải.
Khả thi mẫu hoá nhanh: không — Khúc xạ kính thật là cốt lõi; bản 2D chỉ còn bố cục tuyên ngôn, nguồn cũng thiếu chi tiết màu/chữ.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa sẵn sàng mẫu hoá nhanh trung thực — Khúc xạ kính thật là cốt lõi; bản 2D chỉ còn bố cục tuyên ngôn, nguồn cũng thiếu chi tiết màu/chữ. Preset bên dưới chỉ là phương án rút gọn để cân nhắc sau. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/liquid-glass-manifesto/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `liquid-glass-manifesto`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `shader-nen`, biến thể hình `kinh-long`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/liquid-glass-manifesto.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: gradient/hạt/cung cong Canvas thay shader/mesh gốc, không mô phỏng vật lý thật; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
