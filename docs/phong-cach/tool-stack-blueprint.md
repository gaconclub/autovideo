# Bản vẽ bộ công cụ một người (`tool-stack-blueprint`)

- Nhóm: 03 AI & công nghệ · Tên gốc: Solo Creator Tech Stack Layers · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Tham quan quy trình sáng tạo, giải thích pipeline sản xuất.

## Tổng quan hình ảnh

Bản vẽ lắp ráp nổ cho studio vừa một bàn: cùng ba phiếu nguồn thành bài viết, khung hình và hai định dạng giao; bốn lớp Research, Writing, Pure-Code Motion, Distribution (nguồn không cho hex, bảng màu đề xuất).

## Ngữ pháp chuyển động

5 shot × 4 giây: mở assembly đóng gói, rồi cô lập từng lớp ở bốn vị trí lens liên tiếp; phiến active trượt về trước trong lúc gói tin bắc cầu đầu nối lộ ra, beam luôn dính suốt chuyển động nhờ platePose cấp endpoint cho interconnect. Cùng phép chiếu kim cương mọi mặt.

## Chữ & màu

Bản vẽ kỹ thuật, khắc engraving riêng từng lớp khớp artifact thật; readout ASSEMBLY/INPUT/HANDOFF/BUILD/OUTPUT; ngang tiêu đề cạnh hình, dọc trên hình, giữ làn phụ đề; 4 cue phụ đề, Foley EVENTS, nhạc cyber_grid.

## Cấu trúc cảnh

Một studio bốn lớp → Research source notes → Writing script → Motion frame sequence → Distribution wide+vertical. LAYERS định thứ tự vật lý trên xuống.

## Hợp chủ đề nào

Hợp: công nghệ/AI, kinh tế/tài chính. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, THẺ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D phiến đẳng cự tách lớp + beam/gói nối đầu cuối. Độ khó 3/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `infographic` · Bảng màu [nền, chính, nhấn]: #10233F, #7DD3FC, #F8FAFC (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Lớp tách/trượt về trước lần lượt, beam bám đầu nối, gói chạy giữa lớp.
- Bố cục riêng: Chồng phiến đẳng cự giữa, tiêu đề cạnh/trên, readout lớp active.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; mẫu hoá infographic xếp lớp công cụ/quy trình.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/tool-stack-blueprint/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `tool-stack-blueprint`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
