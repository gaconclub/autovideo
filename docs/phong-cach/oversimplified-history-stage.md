# Lịch sử truyện tranh và bản đồ (`oversimplified-history-stage`)

- Tên gốc: Comic Character & Map History · Nhóm: kinh-doanh-ban-do · Số catalog: 84 · Benchmark: @OverSimplified (9.71M) · Nhạc catalog: editorial_pulse
- Mô tả catalog: Nhân vật hoạt hình ngộ nghĩnh diễn lại chiến dịch lịch sử trên bản đồ. Dùng khi: Hài hước lịch sử, bản đồ chiến dịch hoạt hình.

## Tổng quan hình ảnh
Mặt oval kem #FAF0E7, mắt chấm, miệng nhỏ, một nét đen mỗi tay, áo hẹp hơn đầu; râu/dải/huy hiệu/lông vũ nhận diện ở thang bản đồ; cỏ #5DAA2A→#538B34, grain hạt cố định.

## Ngữ pháp chuyển động
5 nhịp/24 giây: giới thiệu mục tiêu + nhân vật trước thoại, đẩy vào câu lệnh → trên cao bản đồ, tuyến đỏ/xanh vẽ, mục tiêu thay bằng vật phẩm → đường làng hai phía hành quân, cử chỉ chuyền tay → cận cảnh biến cố, mắt trắng to, punch-in mặt sững, giữ câu cụt → kéo rộng cờ, vương miện rơi, hai sĩ quan cúi chào. Lông mày/miệng đổi theo cắt, thân đứng yên khi đáp.

## Chữ & màu
Thoại Comic Sans đậm ngắn; lời ngoài trắng viền tối; mệnh lệnh bong bóng trắng hình bàn tay.
Bảng màu preset [nền, chính, nhấn]: #5DAA2A, #FAF0E7, #C1272D.

## Cấu trúc cảnh
Giới thiệu + lệnh → bản đồ hai phe → đối thoại hành quân → biến cố hài → lễ chốt.

## Hợp chủ đề nào
địa lý/lịch sử VN; ngoài 5 chủ đề: hài lịch sử.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, ĐỀ XUẤT: THOẠI (nhân vật | câu ngắn), ĐỀ XUẤT: PHE (màu | tuyến).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D nhân vật chibi + bản đồ. Nhân vật chibi mẫu hoá từ nguoi-que (đầu to, phụ kiện đổi), bản đồ tuyến màu đơn giản. Độ khó 2/5.
Preset đề xuất: họ mẫu `nguoi-que`; chuyển động riêng: Nhân vật chibi biểu cảm cắt cảnh, tuyến phe vẽ trên bản đồ, punch-in phản ứng, vật phẩm rơi chốt. Bố cục riêng: Chỉ huy hai bờ đối diện; 9:16 xếp trên/dưới tuyến, mặt nhân vật dưới bàn ở cảnh cận.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/oversimplified-history-stage/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 84); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
