# Sơ đồ dòng tiền hai con đường (`rich-vs-broke-cashflow`)

- Tên gốc: Dual-Path Cashflow Diagram · Nhóm: kinh-doanh-ban-do · Số catalog: 58 · Benchmark: @escaping.ordinary (1.76M) · Nhạc catalog: docu_drone
- Mô tả catalog: Đặt hai cách tiêu cùng một đồng lương cạnh nhau để thấy kết cục khác nhau. Dùng khi: Dòng tiền hộ gia đình, mô hình thu nhập nhà sáng tạo.

## Tổng quan hình ảnh
Hai chân dung đối mặt: vest/kính trắng/cà vạt vàng trên cao ốc tím; mũ len đỏ/mặt buồn trên cao ốc hồng; đường nối kem mảnh giữa hai skyline. Nguồn không cho hex.

## Ngữ pháp chuyển động
6 cảnh/24 giây: đẩy vào hai hồ sơ → phong bì nuôi bánh xe trái và xe phải → xu theo ray đỏ xuống xe → nhà máy đứng yên, bánh quay, xu vòng về cổ đông → cận hai chiều tiền → trở lại phố chia đôi so sánh. Xu chỉ chỉ hướng, không hứa tỉ suất.

## Chữ & màu
Dải mận toàn bề rộng, chữ hoa vàng nặng + trắng mảnh cùng bộ chữ hình học; mũi tên xanh vòng quanh nhà máy, ray đỏ mang tiền đi.
Bảng màu preset [nền, chính, nhấn]: #3B2A5D, #E8A0A8, #F2C230.

## Cấu trúc cảnh
Hai nhân vật → một lương hai đường → tiền ra (vay) → tiền vào (cổ tức) → tái đầu tư → tài sản/nợ chốt.

## Hợp chủ đề nào
kinh tế/tài chính; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, ĐỀ XUẤT: ĐƯỜNG A | ĐƯỜNG B.
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D + chiếu nổi Three.js. Nhân vật phẳng vẽ code tái dùng, ray cong lấy mẫu cho cả nét và vị trí xu. Độ khó 2/5.
Preset đề xuất: họ mẫu `so-sanh`; chuyển động riêng: Hai phía đối xứng, xu chạy ray đỏ ra ngoài một phía và vòng xanh trở về phía kia, đồng bộ pha bánh xe. Bố cục riêng: Chia đôi trái/phải; 9:16 xếp chồng hai phía, vòng tái đầu tư chạy dọc.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/rich-vs-broke-cashflow/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 58); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
