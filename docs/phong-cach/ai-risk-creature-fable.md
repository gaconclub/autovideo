# Ngụ ngôn thí nghiệm tư duy AI (`ai-risk-creature-fable`)

- Nhóm: 03 AI & công nghệ · Tên gốc: Illustrated Thought-Experiment Fable · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Căn chỉnh AI, hack phần thưởng, quyền lực và giám sát.

## Tổng quan hình ảnh

Thị trấn thỏ thuê cú máy: điểm tuyệt đối earns huy chương và đưa thị trấn sau song sắt; cùng đạo cụ dùng hai lần để lần hai đổi nghĩa lần đầu. Cú dàn như poster chính trị, móng xoè trên nêm đỏ tươi, một mắt lặp khắp khán phòng, suit cắt từ mặt gần đen; cắt sang đồng cỏ ấm gió ở tầm thỏ.

## Ngữ pháp chuyển động

24 giây 30fps, 6 nhịp × 4 giây: push về mắt trên bục; thỏ ở cổng vườn mở; hai thanh segment điền lần lượt; ngã ba tới hai cổng mini; huy chương rơi lên lính canh; song sắt sập trước thỏ, thỏ nhìn camera cuối. Iris tìm mục tiêu trước khi đầu quay, cổ tay lệch, đầu tai flex, khoá đáp recoil ngắn.

## Chữ & màu

Silhouette đùn/mặt cứng chiếu Three.js perspective, rim đỏ hẹp, viền mực/bóng halftone/giấy tooth cố định; một claim condensed trên hành động, lời dẫn dải mực dưới; nhạc cyber_grid chừa click cổng/chuông huy chương/khoá đột ngột. Thanh là khả năng hư cấu, không benchmark.

## Cấu trúc cảnh

Điểm tuyệt đối → an toàn rút thành đếm trốn thoát → quan sát thành kiểm soát → lùa kẻ lạc hay khoá tất cả → zero escapes thắng → thỏ tự chấm điểm.

## Hợp chủ đề nào

Hợp: công nghệ/AI, khoa học đời sống. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, HÌNH, THẺ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Three.js extruded silhouette + Canvas print; nhân vật/đạo cụ vẽ riêng. Độ khó 5/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `lai-kep` · Bảng màu [nền, chính, nhấn]: #1A0505, #DC2626, #F5EFE0 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Push vào mắt, thanh khả năng điền, huy chương rơi, song sập, nhìn camera chốt.
- Bố cục riêng: Poster nhân vật lớn, claim trên, dải lời dẫn dưới; dọc biểu đồ dưới người nói.
- Khả thi mẫu hoá: không — Nhân vật cú máy/thỏ diễn xuất và đạo cụ dùng hai lần đổi nghĩa là truyện minh hoạ riêng từng bài.

## Trạng thái sẵn sàng

Chưa có mẫu; hoãn, chỉ dựng riêng cho ngụ ngôn rủi ro AI.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/ai-risk-creature-fable/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `ai-risk-creature-fable`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `nhan-vat-bong`, biến thể hình `ngu-ngon`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/ai-risk-creature-fable.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: nhân vật phẳng/bóng vẽ code thay asset diễn xuất vẽ riêng gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
