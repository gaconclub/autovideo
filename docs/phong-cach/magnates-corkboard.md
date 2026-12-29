# Bảng bằng chứng điều tra (`magnates-corkboard`)

- Tên gốc: Investigative Evidence Board · Nhóm: dieu-tra · Số catalog: 42 · Benchmark: @MagnatesMedia (1.86M) · Nhạc catalog: docu_drone
- Mô tả catalog: Ghim tài liệu, ảnh và dây nối trên bảng bần để lần theo dòng tiền. Dùng khi: Điều tra sở hữu offshore, kế toán pháp y, chuyển khoản.

## Tổng quan hình ảnh
Bàn gỗ sồi tối chạm bảng bần #855736, đèn tungsten di động, ảnh viền ngà, sổ đăng ký, bảng cân đối, phiếu chuyển tiền, báo buổi sáng; cùng một toà nhà lặp lại đầu–cuối.

## Ngữ pháp chuyển động
Một cú máy liên tục 24 giây qua 4 hồi 6 giây: dây len chạy tới ghim, bút chì khoanh địa chỉ/dòng chữ ký trống, dấu POSTED đóng, biểu đồ đỏ rơi, kéo rộng. Easing mượt kiểu dolly, đèn đi trước ống kính.

## Chữ & màu
Ngà #FFF4DC cho tiêu đề/số, đỏ #F32238 chỉ cho dây, dấu khoanh và số 0 cuối. Chữ trên đạo cụ là chữ in của bằng chứng; kết luận chính ở lower-third luôn đọc được.
Bảng màu preset [nền, chính, nhấn]: #855736, #FFF4DC, #F32238.

## Cấu trúc cảnh
Manh mối mở đầu → tài liệu thiếu chữ ký → giao dịch nửa đêm → sụp đổ/số 0, kéo rộng toàn bảng.

## Hợp chủ đề nào
kinh tế/tài chính; số liệu gây sốc; ngoài 5 chủ đề: điều tra lừa đảo.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, THẺ, ĐỀ XUẤT: BẰNG CHỨNG (tên tài liệu | số tiền).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js (bảng bần 3D) / Canvas 2D rút gọn. Gốc là set Three.js có tiêu điểm/depth. Mẫu hoá Canvas 2D: thẻ giấy ghim lệch góc + dây đỏ vẽ dần + đóng dấu + số đếm — giữ được 90% chất. Asset: ảnh/tài liệu giả lập vẽ code. Độ khó 3/5.
Preset đề xuất: họ mẫu `infographic`; chuyển động riêng: Dây đỏ nối các thẻ theo thứ tự lời dẫn, bút khoanh tròn, dấu đóng nảy nhẹ, số tiền đếm/chạy. Bố cục riêng: Bảng bần toàn khung, thẻ rải lệch, lower-third kết luận + số tiền; 9:16 thẻ xếp dọc theo dây.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/magnates-corkboard/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 42); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
