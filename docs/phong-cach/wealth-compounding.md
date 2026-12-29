# Tài chính biên tập và lãi kép (`wealth-compounding`)

- Tên gốc: Editorial Finance & Compounding · Nhóm: kinh-doanh-ban-do · Số catalog: 56 · Benchmark: @HowMoneyWorks (1.77M) · Nhạc catalog: docu_drone
- Mô tả catalog: Giải thích xây dựng tài sản bằng đồ thị lãi kép tối giản, rõ ràng. Dùng khi: Tài chính cá nhân, tái đầu tư cổ tức, phân bổ tài sản.

## Tổng quan hình ảnh
Giấy xanh nhuộm #395E3D sợi thô, két sâu #051B14, vàng #F6C15A cho phần đầu tư, xanh xám #86BBA0 cho chi tiêu; chữ ngà #FFFDF7 bóng đen dày kiểu thumbnail.

## Ngữ pháp chuyển động
6 cảnh/24 giây: vết xé mở tờ tiền → hai dải ruy băng tỉ lệ 80/20 → tay két tăng tốc, mũi tên quay vòng → sổ xé, đường xanh vẽ lãi tích luỹ, bút đỏ khoanh điểm vượt gốc → 4 cột tiền mọc theo thập kỷ → khớp khung mắt tiền mở đầu. Số và hình dùng chung công thức 200×1,08^n.

## Chữ & màu
Chữ hoa nén vẽ tay; giả định (lãi suất, không phí/thuế/nộp thêm) giữ tới khung cuối — bắt buộc khi mẫu hoá.
Bảng màu preset [nền, chính, nhấn]: #395E3D, #FFFDF7, #F6C15A.

## Cấu trúc cảnh
Câu hỏi → xẻ lương → cơ chế lãi → đồ thị vượt gốc → cột theo thập kỷ → kết quả + giả định.

## Hợp chủ đề nào
kinh tế/tài chính; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, CỘT, ĐƠN VỊ, ĐỀ XUẤT: GỐC | LÃI SUẤT | NĂM.
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js + Canvas (giấy, két, sổ). Canvas 2D đủ: dải tiền, bánh đà, đường lãi, cột tiền; tính số tự động từ gốc/lãi/năm. Độ khó 2/5.
Preset đề xuất: họ mẫu `lai-kep`; chuyển động riêng: Dải tiền xẻ tỉ lệ, bánh đà quay tăng tốc, đường lãi vẽ và khoanh điểm vượt gốc, cột mọc theo mốc năm. Bố cục riêng: Vật thể một phía, số phía kia; 9:16 chia dọc, két trên số, cột cao trên băng chú thích.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/wealth-compounding/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 56); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
