# Chiến dịch lịch sử 3D khí quyển (`epichistory-3d-campaign`)

- Tên gốc: Atmospheric 3D Historical Campaign · Nhóm: dieu-tra · Số catalog: 52 · Benchmark: @EpichistoryTv · Nhạc catalog: docu_drone
- Mô tả catalog: Đưa quân đội cổ đại di chuyển trên địa hình 3D đầy sương khói. Dùng khi: Chiến dịch cổ đại, lịch sử hải quân.

## Tổng quan hình ảnh
Trời đá phiến #535660 tới bạc #DCECF4, áo choàng tím #420F45, đỏ thẫm #661D26 và vàng cũ #D7AB64 cho chi tiết lặp; nước hải đồ #1A303C→#457267 theo thềm.

## Ngữ pháp chuyển động
5 cắt/24 giây: đẩy qua áo choàng tới mắt, ánh nhìn đổi trước khi tên hiện → chỉ tay vào sáng → theo hạm đội, mũi tên nhạt cong + mũi tên gió xanh → truck qua hàng quân, cờ chuyển động → qua mũi tàu, vệt sóng mang câu cuối.

## Chữ & màu
Georgia nghiêng ngà ấm, bóng mềm; chỉ hướng gió dùng chữ hoa giãn. Tên cạnh mặt (ngang) hoặc trên mặt (dọc).
Bảng màu preset [nền, chính, nhấn]: #535660, #420F45, #D7AB64.

## Cấu trúc cảnh
Chân dung → mệnh lệnh → hải đồ tuyến → hàng quân → biểu tượng chốt trên buồm/sóng.

## Hợp chủ đề nào
địa lý/lịch sử VN; ngoài 5 chủ đề: chiến dịch cổ đại.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, ĐỀ XUẤT: TUYẾN (điểm đi | điểm đến).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas cel khớp khớp + chiếu phối cảnh Three.js. Nhân vật sơn cel khớp khớp, tàu cong, buồm chia lưới — vẽ riêng từng chiến dịch. Độ khó 5/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Mũi tên tuyến cong vẽ dần trên hải đồ nổi, cờ/vệt sóng chuyển động, chân dung mở đầu. Bố cục riêng: Chân dung/hải đồ tràn khung; 9:16 tên trên mặt, nhãn eo biển dưới tuyến.
Khả thi mẫu hoá nhanh: không — Cần chân dung sơn và hạm đội 3D vẽ riêng; preset bản đồ chỉ giữ được cảnh hải đồ.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu; chưa khả thi mẫu hoá nhanh (xem lý do trong nhom-2.json).

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/epichistory-3d-campaign/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 52); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `dang-cu-3d`, biến thể hình `chien-dich`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/epichistory-3d-campaign.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: khối đẳng cự vẽ code thay mesh 3D/asset gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
