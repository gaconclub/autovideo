# Biểu đồ đoàn tàu hộ tống (`naval-convoy-chart`)

- Tên gốc: Naval Convoy Chart · Nhóm: kinh-doanh-ban-do · Số catalog: 68 · Benchmark: @HoH (367K) · Nhạc catalog: docu_drone
- Mô tả catalog: Vẽ đường đi của đoàn tàu buôn và tàu hộ tống trong trận hải chiến. Dùng khi: Tài liệu lịch sử hải quân, tuyến vận tải biển.

## Tổng quan hình ảnh
Biển #454F65 tới gần đen, thép #B6B9C2, ngà #F4EDDA, đỏ #AB3026 cho vòng tròn/cảng, hổ phách #EBA755 cho tuyến/trọng tải/lửa. Mã hiệu bạc khối 3D góc trên phải.

## Ngữ pháp chuyển động
4 cảnh/24 giây: nghiêng trên đội hình, chân trời trôi → trên cao, thân tàu theo vệt vàng, nét đứt tới đích, số hộ tống đổi theo mốc → đẩy vào tàu trong mưa, xung sáng, khói trôi, phản chiếu vỡ → góc mở đầu ánh thấp, hướng tàu phân kỳ. Khoảng trống vệt sóng kể chuyện.

## Chữ & màu
Chữ hoa nén ngà giãn rộng; ngày cạnh la bàn, nhãn biểu đồ đứng thẳng, số hộ tống gắn đường tóc.
Bảng màu preset [nền, chính, nhấn]: #454F65, #F4EDDA, #AB3026.

## Cấu trúc cảnh
Mã hiệu + đe doạ → hành trình biểu đồ + thay đổi hộ tống → một tàu mất mát cận cảnh → đoàn tản ra chốt.

## Hợp chủ đề nào
địa lý/lịch sử VN; ngoài 5 chủ đề: đoàn tàu hộ tống.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, SỐ, ĐỀ XUẤT: MỐC (ngày | sự kiện), ĐỀ XUẤT: ĐƠN VỊ (tên | số hộ tống).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js (máy bay) + Canvas biểu đồ. Bỏ máy bay 3D, giữ biểu đồ vệt + thân tàu nhìn trên + mốc ngày bằng Canvas 2D. Độ khó 3/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Vệt vàng vẽ theo đoàn tàu, nét đứt phần chưa đi, số hộ tống đổi tại mốc, hướng tàu phân kỳ cuối. Bố cục riêng: Mã hiệu góc trên phải, đội hình trái; 9:16 chữ lớn dưới ngày, cột đoàn tàu kéo dài dọc.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/naval-convoy-chart/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 68); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
