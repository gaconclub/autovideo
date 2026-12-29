# Bản đồ địa hình tối rọi đèn (`spotlight-map-flyover`)

- Tên gốc: Dark Topographic Spotlight Map · Nhóm: kinh-doanh-ban-do · Số catalog: 60 · Benchmark: @Wendoverproductions (4.92M) · Nhạc catalog: docu_drone
- Mô tả catalog: Bay qua bản đồ địa hình tối với vệt đèn rọi vào điểm câu chuyện. Dùng khi: Hậu cần đảo, trung chuyển cảng biển.

## Tổng quan hình ảnh
Mở đầu nắng: tàu chéo nước ngọc lam, mũi núi lửa; bản đồ nước xanh sâu, thềm sáng, ánh ấm di động; thẻ đen cho nhịp chuyện/cảng. Nguồn không cho hex, bảng màu là đề xuất.

## Ngữ pháp chuyển động
5 cảnh/24 giây: đẩy vào mũi tàu → hạ xuống cảng đầu, tuyến vào vòng bờ → container qua cẩu xuống sà lan → tàu kéo qua đảo, vũng sáng đi cùng → nâng cao thấy cả hai cảng, giữ tuyến trọn. Tuyến/đèn/tàu dùng chung tỉ lệ độ dài cung.

## Chữ & màu
Chữ trắng nặng 3 dòng chặt trên chữ nhật đen bậc thang; tên đảo nhỏ chạy trực tiếp trên địa hình.
Bảng màu preset [nền, chính, nhấn]: #0A2A4A, #F2C230, #FFFFFF.

## Cấu trúc cảnh
Hàng hoá + câu hỏi → chặng một → trung chuyển → chặng hai → toàn tuyến chốt 'một hộp, hai chuyến'.

## Hợp chủ đề nào
địa lý/lịch sử VN; kinh tế/tài chính.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, ĐỀ XUẤT: TUYẾN (chặng 1 | chặng 2), ĐỀ XUẤT: HÀNG HOÁ.
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js (địa hình, tàu, cẩu). Mẫu hoá ban-do-vox tối màu: tuyến sáng vẽ dần + điểm hàng hoá + vũng đèn radial; bỏ tàu/cẩu 3D. Độ khó 3/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Một tuyến sáng duy nhất vẽ dần, vũng đèn bám vật thể, các tuyến còn lại mờ tối. Bố cục riêng: Bản đồ tràn khung, thẻ đen nhịp chuyện; 9:16 chuỗi đảo xoay dọc, tàu trên tiêu đề.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/spotlight-map-flyover/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 60); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
