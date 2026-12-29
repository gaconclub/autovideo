# Vi bản đồ biên giới (`border-microcartography`)

- Tên gốc: Border Microcartography · Nhóm: kinh-doanh-ban-do · Số catalog: 71 · Benchmark: @WonderWhy (849K) · Nhạc catalog: docu_drone
- Mô tả catalog: Zoom sát các vùng đất lọt thỏm và exclave kỳ lạ giữa các nước. Dùng khi: Vùng đất lọt trong nước khác, địa lý chính trị.

## Tổng quan hình ảnh
Biển xanh sâu, đất xanh/cát/tuyết; chữ trắng nặng trên dải đỏ thẫm và đen xen kẽ, dải tràn mép trái, cắt ngay sau chữ cuối. Nguồn không cho hex.

## Ngữ pháp chuyển động
5 nhịp/24 giây: hai locator nhấp nháy trên thế giới → nước đỏ trong nước lớn, mũi tên cong tới thấu kính, chu vi vẽ trắng → cắt vùng khác, nước nhỏ nở trong thấu kính → đổi hillshade thành phố quanh enclave → tối thế giới, so hai hình cùng thang, hiện phép chia rồi tỉ lệ làm tròn.

## Chữ & màu
Dải chữ đỏ/đen là chữ ký; nhãn địa danh nhỏ trên bản đồ, số diện tích nguồn UN nếu dùng thật.
Bảng màu preset [nền, chính, nhấn]: #0B3D91, #C1272D, #FFFFFF.

## Cấu trúc cảnh
Câu đố thế giới → zoom từng trường hợp qua thấu kính → trường hợp cực đoan nhất → so sánh diện tích chốt.

## Hợp chủ đề nào
địa lý/lịch sử VN; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, SỐ, ĐỀ XUẤT: ĐIỂM (tên | toạ độ | diện tích).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js trực giao + Canvas (thấu kính). Canvas 2D polygon nước + clip tròn phóng đại + chuẩn hoá diện tích polygon. Độ khó 2/5.
Preset đề xuất: họ mẫu `cau-do`; chuyển động riêng: Locator nhấp nháy, lao zoom, thấu kính tròn phóng đại chu vi vẽ dần, hai silhouette so cùng thang. Bố cục riêng: Thấu kính phải của ghim; 9:16 thấu kính dưới ghim, dải chữ trên.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/border-microcartography/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 71); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
