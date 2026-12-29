# Kim tự tháp Ponzi sụp đổ 3D (`ponzi-pyramid-collapse`)

- Tên gốc: 3D Ponzi Liquidity Collapse · Nhóm: dieu-tra · Số catalog: 47 · Benchmark: @Explains101 (354K) · Nhạc catalog: docu_drone
- Mô tả catalog: Cho dòng tiền của mô hình Ponzi chảy rồi cạn khiến tháp đổ sập. Dùng khi: Giải thích lừa đảo Ponzi, minh họa căng thẳng thanh khoản.

## Tổng quan hình ảnh
Giấy trắng bo góc trong viền đỏ đậm, kẻ quảng bá áo cam, đám đông nét đen, đống tiền xanh tiền cảnh; tháp kính 4 tầng vàng–xanh lá–xanh dương–đỏ. Nguồn không cho hex.

## Ngữ pháp chuyển động
6 nhịp 4 giây: đẩy vào đám đông → tiền của người mới vào móng → cùng cọc tiền leo góc tháp, loé vàng ở đỉnh, bay tới người cũ → phát lại một đường thẳng lộ nguồn chi trả → đống tiền cạn, vết nứt đỏ theo đường nối → mảnh vỡ tung, nắp đỏ rơi.

## Chữ & màu
Tiêu đề Trebuchet đậm, một từ nhấn đỏ; biển hứa lợi nhuận 100% trên gỗ nghiêng. Hai nhân vật giữ màu xanh lá/xanh dương xuyên cắt cảnh.
Bảng màu preset [nền, chính, nhấn]: #FFF8EC, #3E9B4F, #C1272D.

## Cấu trúc cảnh
Lời hứa → tiền mới vào → chi trả cho người cũ → lộ nguồn tiền → cạn thanh khoản → sụp đổ.

## Hợp chủ đề nào
kinh tế/tài chính; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, THẺ, ĐỀ XUẤT: NGƯỜI MỚI | NGƯỜI CŨ.
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js (kim tự tháp kính vỡ) + Canvas. Canvas 2D vẽ tháp tầng màu + cọc tiền chạy đường cong + nứt/vỡ mảnh đơn giản là đủ; gốc vỡ 16/9/4/1 mảnh có nảy. Độ khó 3/5.
Preset đề xuất: họ mẫu `infographic`; chuyển động riêng: Cọc tiền chạy từ người mới lên đỉnh tháp rồi sang người cũ, vết nứt lan, tầng tháp tách và rơi. Bố cục riêng: Tháp giữa, hai nhân vật hai phía; 9:16 tháp trên, dàn nhân vật dưới.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/ponzi-pyramid-collapse/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 47); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
