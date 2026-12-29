# Vệt radar chiến thuật hải quân (`ops-room-track`)

- Tên gốc: Tactical Radar & Naval Unit Tracks · Nhóm: kinh-doanh-ban-do · Số catalog: 65 · Benchmark: @TheOperationsRoom (1.45M) · Nhạc catalog: docu_drone
- Mô tả catalog: Chấm vị trí hạm đội và máy bay theo thời gian thực như phòng tác chiến. Dùng khi: Lịch sử hàng hải hoạt hình, dòng thời gian di chuyển lực lượng.

## Tổng quan hình ảnh
Biển xanh sâu, sườn ô-liu sáng xiên, bờ cát/turquoise, lưới toạ độ mảnh, vệt quét mint mờ; đỏ ấm cho không quân, cyan cho tàu, hình vòm/tròn phân biệt không cần màu. Nguồn không cho hex.

## Ngữ pháp chuyển động
Một biểu đồ 24 giây, máy quay: mở toàn kênh → theo cánh bay qua đảo, đóng dần → giữ cú rẽ hạm đội và vệt sóng cong → hai nhóm giao nhau lúc đồng hồ GMT tròn giờ → theo máy bay nghiêng ra → rộng ra hai vệt trọn. Đơn vị sau lấy mẫu cùng spline theo khoảng cách.

## Chữ & màu
Chữ trắng ấm bo góc, viền đen mạnh; đồng hồ GMT chạy liên tục, giờ góc dưới là mốc nhật ký cuối.
Bảng màu preset [nền, chính, nhấn]: #0B2A4A, #9FE8D0, #E04A3A.

## Cấu trúc cảnh
Toàn cảnh hai lực lượng → theo từng đội → giao điểm → tách ra → hai vệt hoàn chỉnh so sánh.

## Hợp chủ đề nào
địa lý/lịch sử VN; ngoài 5 chủ đề: lịch sử hải quân.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, ĐỀ XUẤT: ĐƠN VỊ (tên | tuyến), ĐỀ XUẤT: MỐC (giờ nhật ký).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js spline + Canvas (biểu đồ đêm). Canvas 2D biểu đồ + spline vệt + ký hiệu tàu/máy bay nhìn từ trên. Độ khó 2/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Vệt liền vẽ sau đơn vị, mũi tên đứt phía trước, chấm thời gian và vòng mốc nhật ký bật theo giờ. Bố cục riêng: Biểu đồ tràn khung bắc hướng lên; 9:16 kênh xoay dọc, la bàn xoay theo, chữ giữ thẳng.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/ops-room-track/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 65); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
