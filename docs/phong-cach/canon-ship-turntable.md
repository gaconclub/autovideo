# Bàn xoay tàu điện ảnh (`canon-ship-turntable`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Cinematic Ship Turntable · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Xoay tàu viễn tưởng trên bàn xoay để phê bình thiết kế và tỉ lệ. Dùng khi: Phê bình thiết kế tàu viễn tưởng, so kích thước phương tiện

## Tổng quan hình ảnh
Góc thấp, xám thép, rim đỏ tách, mũi kính tù, drives ống đôi, đệm hạ cánh rộng, sọc vermilion xuyên cowl/vây/piston, vàng chỉ hàng + chốt; núi mờ sau hangar tối, xà ngang che 3 cắt đầu.

## Ngữ pháp chuyển động
5 đoạn: orbit mũi→mạn, bốn chân đọc rõ trước câu hỏi (0–5,6s), hạ ngang đệm bám chốt amber click leader (5,6–10s), khớp tàu/người/pod lưới 1m lộ khe 40cm (10–15,6s), hộp trượt từ phía xa, thân lún lên hàng, chốt kêu (15,6–20,4s), cắt đuôi tàu rời sàn dưới exhaust sáng (20,4–24s).
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Kích thước ngoài profile (ngang)/dưới chân (dọc), câu hỏi dài xếp chồng, phụ đề vùng an toàn dưới; ?nocap=1 giữ tiêu đề+chú thích.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Một câu hỏi hình bóng trả lời được → đo → chứng minh bằng lắp hàng → rời đi.

## Hợp chủ đề nào
công nghệ/AI; số liệu gây sốc. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, NHÃN-CHI-TIẾT (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js/WebGL studio environment thủ tục, lưới orthographic 1m. Asset: mesh tàu/pod/người, hangar, lưới đo. Độ khó 4/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `so-sanh`; bảng màu [nền #1A1E24, chính #EDE6D6, nhấn #E63B2E]; chuyển động riêng: Profile tàu 2D xoay giả lập (lật mặt), lưới mét + kích thước, hộp trượt vào khoang. Bố cục riêng: Profile giữa, kích thước ngoài/dưới chân.
Khả thi mẫu hoá nhanh: không — Chất bàn xoay 3D + ánh sáng studio là cốt lõi; bản 2D mất giá trị phê bình tỉ lệ.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa sẵn sàng mẫu hoá nhanh trung thực — Chất bàn xoay 3D + ánh sáng studio là cốt lõi; bản 2D mất giá trị phê bình tỉ lệ. Preset bên dưới chỉ là phương án rút gọn để cân nhắc sau. Độ khó mẫu hoá: 4/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/canon-ship-turntable/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `canon-ship-turntable`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `dang-cu-3d`, biến thể hình `tau-vu-tru`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/canon-ship-turntable.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: khối đẳng cự vẽ code thay mesh 3D/asset gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
