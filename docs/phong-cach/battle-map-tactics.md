# Bản đồ chiến thuật trận đánh (`battle-map-tactics`)

- Tên gốc: Tactical Battle Maps · Nhóm: kinh-doanh-ban-do · Số catalog: 62 · Benchmark: @KingsandGenerals (3.4M) · Nhạc catalog: docu_drone
- Mô tả catalog: Mổ xẻ một trận đánh cổ điển bằng mũi tên bao vây trên bản đồ nổi. Dùng khi: Tài liệu lịch sử cổ đại, dựng lại chiến trường.

## Tổng quan hình ảnh
Giấy ấm, đường đồng mức khắc, sông ngọc lam; đỏ thẫm và xanh cobalt cho hai phe, vàng/ngà cho biểu tượng; khối quân đế vát bóng mềm.

## Ngữ pháp chuyển động
4 hồi/24 giây: hai quân đối mặt bên sông → quân đỏ tiến, trung tâm xanh lùi dần, vòng vàng điểm chạm → bộ binh cánh gập vào, kỵ binh vòng sau, hai cung mũi tên rộng → khe cuối khép, quân nén trong oval xanh, số liệu hiện, mũi tên mờ đi.

## Chữ & màu
Góc trên: địa điểm, ngày, hoa gió; hồi dùng Georgia, câu phụ sans thường. So sánh cuối cùng trang với bản đồ, thanh tỉ lệ.
Bảng màu preset [nền, chính, nhấn]: #EFE3C8, #B03030, #2456A6.

## Cấu trúc cảnh
Thế trận mở → dụ vào túi → bao vây hai cánh → khép vòng + số liệu so sánh (ghi nguồn cổ sử).

## Hợp chủ đề nào
địa lý/lịch sử VN; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, SỐ, ĐỀ XUẤT: PHE A | PHE B, ĐỀ XUẤT: MŨI TÊN (hướng).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js (địa hình, khối quân) + Canvas. Canvas 2D khối chữ nhật quân + mũi tên cong + địa hình giấy là đủ; số liệu thương vong phải ghi nguồn và độ không chắc chắn. Độ khó 3/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Khối quân trượt theo thế trận, mũi tên cong vẽ theo hướng tiến, vòng vây khép dần, số liệu chốt cuối. Bố cục riêng: Bản đồ giấy tràn khung, địa điểm/ngày góc trên; 9:16 máy cao hơn, so sánh xếp chồng dưới.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/battle-map-tactics/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 62); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
