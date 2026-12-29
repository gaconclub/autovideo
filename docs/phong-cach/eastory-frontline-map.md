# Bản đồ mặt trận chuyển động (`eastory-frontline-map`)

- Tên gốc: Animated Frontline War Map · Nhóm: kinh-doanh-ban-do · Số catalog: 82 · Benchmark: @eastory · Nhạc catalog: docu_drone
- Mô tả catalog: Chiến tuyến và các tập đoàn quân tiến lùi trên bản đồ theo từng ngày. Dùng khi: Bản đồ chiến dịch lịch sử, lãnh thổ thay đổi theo thời gian.

## Tổng quan hình ảnh
Vùng olive xám #736E5B, sienna cháy #B56548, nước nhạt #E9EDED; bản đồ vùng xám ấm phủ đỏ #D3675E, túi vây xanh đá #557093; bàn giấy đào #E8B598, quân đỏ oxide/xanh, số vàng.

## Ngữ pháp chuyển động
5 cảnh/24 giây: đẩy từ hai biển vào tâm mặt trận, ba mũi tên mọc lần lượt → vùng A, ký hiệu chéo theo đường bao, dải chiếm đóng rộng dần → thang sông, máy trực giao nghiêng trên quân cờ tiến → trên cao túi xanh co lại, máy về thành phố tiếp → kéo dọc đà tiến, so tuyến đỏ với nét đứt gốc ngày chốt. Cùng toạ độ bản đồ xuyên cắt.

## Chữ & màu
Ngày serif vàng nặng góc trên trái bản đồ rộng; tuần/ngày Courier vàng nhạt viền, khoá màn hình; tên thị trấn serif, tên trọng tâm sans kem viền rượu, bỏ tên phụ khi chật.
Bảng màu preset [nền, chính, nhấn]: #E9EDED, #736E5B, #D3675E.

## Cấu trúc cảnh
Toàn mặt trận + mũi tên → vùng đột phá → thang quân cờ → túi vây → so tuyến đầu/cuối.

## Hợp chủ đề nào
địa lý/lịch sử VN; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, ĐỀ XUẤT: MỐC (ngày | vị trí tuyến), ĐỀ XUẤT: MŨI TÊN (hướng).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D atlas + quân cờ nổi trực giao. Canvas 2D polygon mặt trận morph theo mốc ngày + mũi tên cong + quân cờ. Vị trí phải ghi minh hoạ nếu không có dữ liệu gốc. Độ khó 3/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Tuyến mặt trận morph theo ngày, mũi tên đỏ mọc cong, túi vây co, tuyến gốc nét đứt giữ để so. Bố cục riêng: Bản đồ tràn khung không thẻ tiêu đề; 9:16 theo mặt trận bắc–nam, ngày chừa khoảng.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/eastory-frontline-map/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 82); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
