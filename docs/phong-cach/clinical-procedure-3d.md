# Thủ thuật lâm sàng và sinh nở 3D (`clinical-procedure-3d`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Clinical Procedures & Childbirth in 3D · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Minh họa phẫu thuật và sinh mổ bằng mô hình 3D cho bệnh nhân. Dùng khi: Giáo dục sinh nở, hướng dẫn phẫu thuật cho bệnh nhân

## Tổng quan hình ảnh
Giải phẫu đào/hồng mềm, hông phủ vải gấp, găng kem tách khỏi drape teal bằng bóng tiếp xúc/vân vải/rim lạnh; highlight chỉ mép thép + kẹp, dải matte lồng nhau cho cắt lớp.

## Ngữ pháp chuyển động
4 đoạn: đẩy qua đường mở ngang, banh thép tách lớp mô mã màu (0–5s), theo đầu qua mở rộng nâng đỡ, roll camera giữ bé thẳng dọc (5–14s), tới dây rốn kẹp turquoise đóng rút tay (14–19s), đảo góc đường mở hẹp dần kim khâu dọc đường chỉ (19–24s).
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Tiêu đề trắng trên lề shaded; rail mint 4 đoạn theo thời gian màn hình; 5 cue đọc bình tĩnh, click nhỏ khi kẹp đóng.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Mở → lấy bé → xử lý rốn → đóng: trình tự thủ thuật tuyến tính, một trường mổ duy nhất.

## Hợp chủ đề nào
khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, MỤC (đề xuất), NHÃN-CHI-TIẾT (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL mô hình thủ thuật, tay/găng/dụng cụ. Asset: mesh cơ thể/tay găng/dụng cụ/bé, vải. Độ khó 5/5 + nhạy cảm y khoa.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `dong-thoi-gian`; bảng màu [nền #0E4F4A, chính #F2ACA3, nhấn #2EC4B6]; chuyển động riêng: Timeline 4 bước icon phẳng + rail tiến trình, không mô phỏng cơ thể. Bố cục riêng: Bước giữa, rail dưới; dọc giữ chủ thể thẳng.
Khả thi mẫu hoá nhanh: không — Mô hình cơ thể/tay 3D nhạy cảm và nặng; chỉ nên làm timeline bước trừu tượng.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa sẵn sàng mẫu hoá nhanh trung thực — Mô hình cơ thể/tay 3D nhạy cảm và nặng; chỉ nên làm timeline bước trừu tượng. Preset bên dưới chỉ là phương án rút gọn để cân nhắc sau. Độ khó mẫu hoá: 5/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/clinical-procedure-3d/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `clinical-procedure-3d`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `cat-lop-ky-thuat`, biến thể hình `thu-thuat`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/clinical-procedure-3d.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: sơ đồ cắt lớp/quỹ đạo vẽ code thay mô hình 3D chi tiết gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
