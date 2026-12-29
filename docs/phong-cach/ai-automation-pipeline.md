# Đường ống tự động hóa AI (`ai-automation-pipeline`)

- Nhóm: 03 AI & công nghệ · Tên gốc: Autonomous Content & Lead Pipeline · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Tự động hóa xuất bản, demo tạo khách hàng tiềm năng.

## Tổng quan hình ảnh

Máy bi tự động dưới nắng xiên: bi graphite lớn đủ theo qua ba vòng đồng thau indexed, lăng kính giấu đổi tỉ lệ, hạt vàng nhỏ đến nhanh ở tiếp tuyến bánh đà, bàn travertine (nguồn không cho hex, bảng màu đề xuất).

## Ngữ pháp chuyển động

4 shot × 5 giây: ba phần tư thiết lập độ rơi ray, One input; nhìn xuống máng, sector xanh đánh dấu quay ba vòng phân loại, Sort; giữ lăng kính, dòng vàng dày hơn, casting mở của bánh; kéo ra máy dưới tải, 80× trên dòng Build the machine once. Let the loop compound. Góc ray quyết định tiếp tuyến vành; vị trí hạt vàng và quay bánh chung một hàm khoảng cách để đồng bộ.

## Chữ & màu

Chữ tối thiểu từng shot, lockup cuối chừa trời trên máy ở khổ dọc; 80× là copy minh hoạ. Dọc nhìn dọc ray, giữ view qua vòng đầu.

## Cấu trúc cảnh

Một đầu vào → phân loại → dòng dày qua lăng kính → máy dưới tải 80×. Ẩn dụ đường ống tự động hoá nội dung/khách hàng chạy đầu cuối.

## Hợp chủ đề nào

Hợp: công nghệ/AI, kinh tế/tài chính, số liệu gây sốc. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, SỐ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Three.js máy bi/ray/vòng/bánh đà, đồng bộ một hàm khoảng cách. Asset dựng riêng. Độ khó 5/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `lai-kep` · Bảng màu [nền, chính, nhấn]: #E8DFD0, #2563EB, #F5C518 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Bi lăn qua vòng phân loại, dòng hạt dày dần, bánh đà tăng tốc đồng bộ.
- Bố cục riêng: Máy chiếm khung, chữ ngắn một góc, lockup trên trời trống khổ dọc.
- Khả thi mẫu hoá: không — Máy bi đồng thau 3D với ray/vòng/bánh đà đồng bộ vật lý là cảnh dựng riêng, không rút thành sơ đồ preset mà giữ được ẩn dụ.

## Trạng thái sẵn sàng

Chưa có mẫu; hoãn, ẩn dụ pipeline nên làm bằng infographic nút ống rẻ hơn.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/ai-automation-pipeline/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `ai-automation-pipeline`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
