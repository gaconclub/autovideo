# Bản vẽ vụ trộm cắt giấy (`kento-bento-blueprint`)

- Tên gốc: Paper-Cut Heist Blueprint · Nhóm: dieu-tra · Số catalog: 50 · Benchmark: @KentoBento (1.3M) · Nhạc catalog: docu_drone
- Mô tả catalog: Kể vụ án bằng nhân vật cắt giấy như bảng phân cảnh truyện tranh. Dùng khi: Dựng lại vụ trộm, lời kể nhân chứng.

## Tổng quan hình ảnh
Da hổ phách #EEB474 trên đồng phục ô-liu #38452B; cửa lạnh da #CECCDA, áo mận #4E2B4B; mặt nạ ngà #FAF3ED, ruy băng đỏ #B53031 trên nền burgundy gần đen #10070A. Grain giấy đứng yên.

## Ngữ pháp chuyển động
5 cắt/24 giây: đẩy vào phản ứng mắt→hàm → nhóm người bước ra, liếc ngang → đường bút chì đỏ lần qua sơ đồ → hai ảnh chụp, khoanh mặt nạ → khớp mặt nạ cận cảnh, nhấc lên lộ mắt, giữ nụ cười. Ánh mắt tới trước miệng.

## Chữ & màu
Tranh chân dung không chữ; chữ duy nhất là giờ monospace đậm ở mép dưới hai ảnh.
Bảng màu preset [nền, chính, nhấn]: #10070A, #FAF3ED, #B53031.

## Cấu trúc cảnh
Phát hiện manh mối → nghi phạm → lần đường đi → bằng chứng ảnh hai mốc giờ → lật mặt chốt.

## Hợp chủ đề nào
ngoài 5 chủ đề: vụ án truyện tranh; địa lý/lịch sử VN.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, ĐỀ XUẤT: MỐC (giờ trên ảnh), ĐỀ XUẤT: MANH MỐI.
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D (nhân vật cắt giấy). Mỗi vụ cần bộ mặt/trang phục/manh mối vẽ riêng (hàm fox() thay một chỗ nhưng vẫn là vẽ tay). Độ khó 4/5.
Preset đề xuất: họ mẫu `nguoi-que`; chuyển động riêng: Nhân vật cắt giấy phản ứng mắt trước miệng, đường đỏ lần sơ đồ, ảnh bằng chứng khoanh tròn. Bố cục riêng: Nhân vật hai phía, ảnh cạnh nhau; 9:16 ảnh xếp chồng, sơ đồ xoay dọc.
Khả thi mẫu hoá nhanh: không — Phụ thuộc bộ nhân vật/manh mối cắt giấy vẽ riêng từng vụ; preset người que chung không giữ được nhận diện mặt.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu; chưa khả thi mẫu hoá nhanh (xem lý do trong nhom-2.json).

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/kento-bento-blueprint/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 50); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.

## Cập nhật 2026-12-30 — bản rút gọn đã có mẫu

Đã chuyển thành mẫu dựng ngay dạng **bản rút gọn vẽ code**: họ mẫu `nhan-vat-bong`, biến thể hình `cat-giay`, preset trong `engine/preset-phong-cach.mjs`, kịch bản mẫu `mau/phong-cach/kento-bento-blueprint.txt`, catalog `trangThai: da-co-mau` kèm `ghiChuRutGon`. Giới hạn trung thực: nhân vật phẳng/bóng vẽ code thay asset diễn xuất vẽ riêng gốc; giữ nhịp kể, bố cục, màu và số liệu của phong cách, không phải bản sao trung thực của bản gốc. Phần "Trạng thái sẵn sàng" phía trên là đánh giá trước khi làm bản rút gọn này.
