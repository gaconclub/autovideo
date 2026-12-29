# Bản đồ trận đánh giấy da (`bazbattles-war-parchment`)

- Tên gốc: Parchment Heraldry Battle Map · Nhóm: kinh-doanh-ban-do · Số catalog: 81 · Benchmark: @BazBattles (724K) · Nhạc catalog: docu_drone
- Mô tả catalog: Quân đội và huy hiệu di chuyển trên bản đồ cổ như giấy da vẽ tay. Dùng khi: Lịch sử chiến dịch, bản đồ biên giới.

## Tổng quan hình ảnh
Đất #681B20, nước xanh-xám #485D5B, ngoài biên umber #181509; gờ Alps nhạt từ trường độ cao hạt, sợi giấy/vết tối; chân dung ngà trên xúc xắc năm cạnh, bảng tên men.

## Ngữ pháp chuyển động
5 cảnh/24 giây máy thẳng trên đầu: lia bắc tới ba mũi tên vàng lệch, dải năm → hai cột tiến về sông → đẩy vào hai cờ hiệu, chỉ huy khung đội hình → khúc sông, hàng thứ hai hiện, khe khép, loé chạm, hàng xanh tách → kéo từ cờ đỏ lộ tên sông/thành/cột rút. Đội hình co theo bản đồ, chữ bù zoom giữ đọc được.

## Chữ & màu
Địa danh vàng gilt serif cổ điển viền tối trên đỏ; dải giấy da xé chỉ cho năm, tên trận chỉ ở cắt gần nhất.
Bảng màu preset [nền, chính, nhấn]: #681B20, #485D5B, #D7AB64.

## Cấu trúc cảnh
Mũi tên chiến dịch → hai quân tiến → đối đầu chỉ huy → chạm trán tại sông → ai giữ điểm qua chốt.

## Hợp chủ đề nào
địa lý/lịch sử VN.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, ĐỀ XUẤT: PHE (chỉ huy | tuyến), ĐỀ XUẤT: MỐC (năm).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas atlas + spline Three.js. Canvas 2D atlas giấy da + khối quân + mũi tên + huy hiệu đơn giản. Độ khó 3/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Mũi tên vàng vẽ qua biên giới, khối quân trượt theo tuyến, loé tại điểm chạm, kéo rộng chốt thế giữ. Bố cục riêng: Chỉ huy hai phía sông; 9:16 chỉ huy trên/dưới hành động.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/bazbattles-war-parchment/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 81); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
