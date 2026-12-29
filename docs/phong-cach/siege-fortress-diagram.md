# Sơ đồ pháo đài bị vây hãm (`siege-fortress-diagram`)

- Tên gốc: Siege Fortress Diagram · Nhóm: kinh-doanh-ban-do · Số catalog: 67 · Benchmark: @SandRhomanHistory (528K) · Nhạc catalog: docu_drone
- Mô tả catalog: Cắt lớp pháo đài cảng và dòng thời gian cuộc vây hãm kéo dài. Dùng khi: Biên niên vây hãm, thành phố cảng kiên cố.

## Tổng quan hình ảnh
Biển azure, mái terracotta, đá buff, cờ đỏ, đất ô-liu; nhân vật mũ lông và mèo đen trắng làm thang đo. Nguồn không cho hex.

## Ngữ pháp chuyển động
5 cảnh/24 giây: tiêu đề số năm trên biển → nâng thành mặt bằng, đánh dấu hai phe và bảy pháo đài lần lượt → hạ máy orbit, mặt cắt tiến qua mũi pháo đài, đường dẫn nhãn đi theo → kéo rộng, 4 vạch/giây lấp 21 vạch đếm, năm chạy → đổi cờ, minh hoạ mở đầu trở lại dưới năm sụp đổ.

## Chữ & màu
Chữ hoa Georgia đen trên nước, viền ngà + quầng trắng; dải giấy da cho tên và chú giải vạch đếm.
Bảng màu preset [nền, chính, nhấn]: #3E7CB1, #E3D3AC, #B03030.

## Cấu trúc cảnh
Số năm sốc → mặt bằng + điểm mạnh → mặt cắt cấu tạo → đếm thời gian → đổi chủ chốt.

## Hợp chủ đề nào
địa lý/lịch sử VN; số liệu gây sốc.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, SỐ, ĐỀ XUẤT: MỐC (năm bắt đầu | kết thúc).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js trực giao + Canvas mặt cắt. Canvas 2D mặt bằng thành + mặt cắt trượt + vạch đếm; bỏ nhân vật/mèo hoặc giữ bóng đơn giản. Độ khó 3/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Điểm mạnh đánh dấu lần lượt, mặt cắt quét qua tường, vạch đếm năm lấp dần đồng bộ số năm. Bố cục riêng: Nhân vật/bản đồ trái, tiêu đề trên biển; 9:16 xếp dọc tiêu đề–cảng–hình, la bàn đối diện.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/siege-fortress-diagram/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 67); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
