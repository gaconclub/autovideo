# Sức mua và hàng hóa teo nhỏ (`inflation-basket-shrink`)

- Tên gốc: Purchasing Power & Shrinkflation · Nhóm: kinh-doanh-ban-do · Số catalog: 59 · Benchmark: @EconomicsExplained (2.9M) · Nhạc catalog: docu_drone
- Mô tả catalog: Cùng một tờ tiền mua giỏ hàng ngày càng ít qua các năm lạm phát. Dùng khi: So sánh CPI, sản phẩm bị giảm dung lượng.

## Tổng quan hình ảnh
Vàng ấm #FFCF36, mực #101116, giấy #FFF6DE, đỏ thanh toán #C42021, đồng #AB732B; chữ nén DIN/Impact, con dấu giá vàng nghiêng, giấy xé lộ sợi.

## Ngữ pháp chuyển động
6 cảnh/24 giây: đẩy thấp qua giỏ đầy + đồng vàng → ngày đổi, tia quét qua, phía phải giỏ trống dần → đồng xu bị sector tối phủ phần mất → gói yến mạch co lại trên cân, kim 500→450 g, dấu giá đứng yên → hai gói cùng tỉ lệ, giá/g tăng 11,1% → biểu đồ tiền mặt thật vs phòng hộ CPI.

## Chữ & màu
Nhãn số liệu đứng thẳng; nguồn CPI và cách tính phải ghi (gốc dùng CPI-U BLS, 150,3/325,252×100=46,21).
Bảng màu preset [nền, chính, nhấn]: #101116, #FFCF36, #C42021.

## Cấu trúc cảnh
Thử nghiệm số tiền cố định → giỏ vơi → phần sức mua mất → teo dung lượng → giá đơn vị → biểu đồ dài hạn.

## Hợp chủ đề nào
kinh tế/tài chính; số liệu gây sốc; khoa học đời sống.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, CỘT, ĐƠN VỊ, ĐỀ XUẤT: GIÁ | TRỌNG LƯỢNG CŨ | MỚI.
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js + Canvas (giỏ hàng, cân, biểu đồ). Canvas 2D: giỏ/gói hàng co giãn, cân kim, biểu đồ đường. Cần chuỗi số liệu có nguồn. Độ khó 2/5.
Preset đề xuất: họ mẫu `hoa-don`; chuyển động riêng: Giỏ hàng vơi theo tia quét ngày tháng, gói co trên cân, con dấu giá cố định, biểu đồ hai đường vẽ dần. Bố cục riêng: Đạo cụ giữa, tiêu đề trên; 9:16 tiêu đề trên đạo cụ, băng chú thích riêng, biểu đồ có lề nhãn.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/inflation-basket-shrink/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 59); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
