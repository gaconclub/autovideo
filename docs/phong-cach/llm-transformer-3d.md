# Ma trận thần kinh và toán 3D (`llm-transformer-3d`)

- Nhóm: 03 AI & công nghệ · Tên gốc: 3D Neural & Math Matrix · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Giải thích LLM, tóm tắt bài báo nghiên cứu AI.

## Tổng quan hình ảnh

Theo một prompt qua mô hình kiểu 3Blue1Brown: 4 từ thành 4 cột số, một đường attention nổi bật nối river tới its, camera quay lộ các lớp lặp, phân phối khả năng tiếp nối, câu hoàn thành. Năm sống bạc sau slab tối, 9 panel kẻ chứa hệ số đỏ/teal, vector cột nhạt, một hàng vàng mỗi panel.

## Ngữ pháp chuyển động

24 giây 30fps, 6 shot: bìa đầy đủ trôi về chính diện, xoá tiêu đề, push vào ma trận; 4 khối token lắng, mũi tên xuống vector ngoặc, ripple tô thành phần liên tiếp; khối hạ thấp, 3 bộ ống Bezier vẽ kết nối sớm→muộn, đường phụ mờ khi mũi tên vàng tới its; cắt 6 lớp tách, 21 sợi mang lát sáng qua mặt phẳng in; logits tách/chuẩn hoá/chiếu phần trăm trên tháp; về góc mở, câu The river broke its + banks vàng, gạch chân vẽ trái→phải.

## Chữ & màu

Nền gần đen #080808, serif Times #FAF9F5, LLM lớn gấp 1,75 lần; token cyan #58C4DD, xanh #83C167, vàng #FFE36A; hệ số dương lạnh/âm coral có dấu; nhạc editorial_pulse, không badge/rail/phụ đề panel.

## Cấu trúc cảnh

Bìa → token/vector → attention → 6 lớp → softmax 72/14/9/5% → hoàn thành câu. Giữ 4 token ngắn; weights/logits minh hoạ bịa, ứng viên thắng để đầu.

## Hợp chủ đề nào

Hợp: công nghệ/AI, khoa học đời sống, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ, CỘT. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Three.js, 3 canvas texture gieo hạt cho mặt ma trận, expose() ghép WebGL lên stage rồi vẽ nhãn; seek đặt camera/transform/draw range theo t. Độ khó 5/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `lai-kep` · Bảng màu [nền, chính, nhấn]: #080808, #58C4DD, #FFE36A (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Camera push/orbit giữa các lớp, ống Bezier attention vẽ dần, tháp xác suất mọc.
- Bố cục riêng: Slab ma trận lệch một phía, tiêu đề phía kia; dọc tiêu đề dưới stack, cung cao hơn.
- Khả thi mẫu hoá: không — Ma trận/vector/attention 3D và camera theo từng lớp transformer là dựng cảnh riêng; preset chung không truyền đạt được.

## Trạng thái sẵn sàng

Chưa có mẫu; hoãn, chỉ dựng riêng khi làm loạt giải thích LLM.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/llm-transformer-3d/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `llm-transformer-3d`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `cat-lop-ky-thuat`, biến thể hình `transformer`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/llm-transformer-3d.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: sơ đồ cắt lớp/quỹ đạo vẽ code thay mô hình 3D chi tiết gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
