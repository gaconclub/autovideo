# Người que vẽ nguệch ngoạc tỉnh bơ (`casually-minimal-doodle`)

- Nhóm: 02 Shorts viral & đếm ngược · Tên gốc: Deadpan Minimalist Stick Doodle · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `minimal_pad` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Châm biếm nơi làm việc, tâm lý xã hội.

## Tổng quan hình ảnh

Nét vẽ MS-Paint tỉnh bơ trên trắng: mắt chấm, miệng ngắn ngang, đầu quá khổ hơi lệch; cà vạt đỏ chỉ thẳng xuống kể cả khi tay giơ cao; mỗi outline vẽ một lần và giữ yên qua khoảng lặng, một cái chớp mắt phải nhìn thấy.

## Ngữ pháp chuyển động

24 giây 30fps, hài khô bằng giữ hình và cắt cứng sang hình ồn hơn: lịch bị vòng đỏ lấp ngày thường tràn sang thứ Bảy, push-in ở dấu cuối; sếp đề xuất thêm họp, đổi đầu ảnh chụp khi high-five ở 5,7s rồi punch-in giữ lâu; kim tự tháp agenda dựng từ đáy, tip đỏ Work tí hon chỉ ra ở 11,4s; sếp cưỡi đường đỏ đi lên, quyết định duy nhất Same time next week lộ ở 17,3s; Dave xin lỗi, lý do bị thay I was in a meeting ở 21,8s, giữ tới cắt.

## Chữ & màu

Trắng/đen, áo #79C9FF cà vạt #F40000, màn chiếu vàng #F7BA61, kim tự tháp cầu vồng 5 tầng; thoại Comic Sans MS/Chalkboard SE, nhãn xoay theo mặt phẳng; nhạc minimal_pad chừa chỗ marker/lật giấy/pop high-five.

## Cấu trúc cảnh

0–4 lịch họp; 4–8,5 giải pháp của sếp; 8,5–14 agenda; 14–19,5 biểu đồ hai đường; 19,5–24 Dave chốt. High-five dùng sprite đầu ảnh từ frame nguồn, thay bằng chân dung được phép hoặc giữ mặt vẽ.

## Hợp chủ đề nào

Hợp: khoa học đời sống, kinh tế/tài chính, công nghệ/AI. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, HÌNH, THẺ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D nét 4–7px, fill phẳng, pose theo frame 30fps; sprite đầu ảnh tuỳ chọn. Độ khó 4/5 do diễn xuất/gag, nhưng họ nguoi-que đã có nền.

## Preset đề xuất mẫu hoá

- Họ mẫu: `nguoi-que` · Bảng màu [nền, chính, nhấn]: #FFFFFF, #000000, #F40000 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Giữ hình tĩnh qua khoảng lặng, chớp mắt, cắt cứng, push-in ở dấu cuối, biểu đồ dựng dần.
- Bố cục riêng: Nhân vật + đạo cụ/biểu đồ ít nét, nhiều trắng; dọc lịch trên bàn, thoại tách cụm.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Có họ nguoi-que tương gần; cần biến thể đầu to/mặt tỉnh + biểu đồ doodle.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/casually-minimal-doodle/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `casually-minimal-doodle`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
