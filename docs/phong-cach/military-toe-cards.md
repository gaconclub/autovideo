# Thẻ biên chế quân sự (`military-toe-cards`)

- Tên gốc: Military TO&E Cards · Nhóm: kinh-doanh-ban-do · Số catalog: 66 · Benchmark: @BattleOrder (540K) · Nhạc catalog: docu_drone
- Mô tả catalog: Xếp quân số và trang bị của một đơn vị thành bộ thẻ dễ so sánh. Dùng khi: Sơ đồ tổ chức đơn vị, kiểm kê trang bị minh họa.

## Tổng quan hình ảnh
Mực #101913, bản đồ tối #0B3531, giấy ấm #F8EBC7, ô-liu #697345, cam #F6A435 cho nhánh đang xét/thay đổi, đỏ #C33922 cho dấu y tế/thiếu xe. Thẻ vuông góc, lớp giấy lệch sau.

## Ngữ pháp chuyển động
4 nhịp/24 giây: đẩy vào xe, mũi tên tay vẽ trên nóc → cây tách Alpha/Bravo/Charlie, tiêu điểm chạy dọc danh sách → thẻ Charlie đáp xuống bản đồ, xe lấp ô trống, thẻ +1 lắng xuống → xe đóng dấu thành hai hàng, gạch chân dưới quân số không đổi. Lò xo nhẹ khi thẻ đáp.

## Chữ & màu
Câu hỏi hoa nặng, tên đơn vị hoa, số hẹp đậm, hai ghi chú viết tay; ô trống đứt nét luôn cùng vị trí vật thay thế.
Bảng màu preset [nền, chính, nhấn]: #0B3531, #F8EBC7, #F6A435.

## Cấu trúc cảnh
Câu hỏi vì sao thêm một → cây tổ chức lộ ô trống → lấp ô trên thẻ phóng to → kiểm đếm biểu tượng trước/sau.

## Hợp chủ đề nào
số liệu gây sốc; ngoài 5 chủ đề: sơ đồ tổ chức.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, THẺ, SỐ, ĐỀ XUẤT: NHÁNH (tên | quân số | trang bị).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js trực giao + Canvas thẻ. Canvas 2D thẻ + cây nối + biểu tượng lặp; kiểm tra tổng quân số tự động. Hợp sơ đồ tổ chức/doanh nghiệp/đội nhóm ngoài quân sự. Độ khó 2/5.
Preset đề xuất: họ mẫu `infographic`; chuyển động riêng: Cây nhánh vẽ dần, thẻ phóng to, vật phẩm lấp ô trống đứt nét, biểu tượng đóng dấu thành hàng so sánh. Bố cục riêng: Câu hỏi một phía, cây ngang trên ba thẻ cao; 9:16 cây dọc lề trái, ba thẻ rộng xếp chồng.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/military-toe-cards/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 66); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
