# Radar chuyến bay và hộp đen (`aviation-blackbox-radar`)

- Tên gốc: Flight Radar & Black-Box Timeline · Nhóm: dieu-tra · Số catalog: 45 · Benchmark: @MiniAirCrashInvestigation (238K) · Nhạc catalog: docu_drone
- Mô tả catalog: Dựng lại đường bay trên radar kèm dòng thời gian hộp đen. Dùng khi: Tái hiện dữ liệu bay, trực quan hóa vệt kiểm soát không lưu.

## Tổng quan hình ảnh
Máy bay trắng ấm dưới nắng gắt, chân mây chéo; biểu đồ bờ biển, vòng quét radar, vỏ hộp đen cam cận cảnh. Nguồn không cho hex.

## Ngữ pháp chuyển động
6 cảnh/24 giây: trích dẫn radio → đẩy vào biểu đồ ATC, vòng quét qua ký hiệu → ký hiệu thành dấu chéo đỏ, số liệu đóng băng trong khi đồng hồ chạy → sóng CVR + độ cao FDR cùng nhịp → con trỏ chạy trên 3 đồ thị → góc ngược chốt. Phát lại 6× rồi 3×.

## Chữ & màu
Chữ trắng nặng trên đỏ son kiểu thumbnail, số hiệu chuyến bay khối riêng. Bảng màu kèm theo là đề xuất suy từ mô tả.
Bảng màu preset [nền, chính, nhấn]: #7FB2D9, #FFFFFF, #E63A1E.

## Cấu trúc cảnh
Lời gọi cuối → phát lại radar → điểm mất dấu → dữ liệu hộp đen → cận cảnh thiết bị → câu chốt độ dài bản ghi còn lại.

## Hợp chủ đề nào
khoa học đời sống; số liệu gây sốc; ngoài 5 chủ đề: tai nạn hàng không.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, ĐỀ XUẤT: MỐC (thời gian ghi), ĐỀ XUẤT: DỮ LIỆU (độ cao | tốc độ).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Three.js (máy bay, mây) + Canvas (radar/đồ thị). Gốc cần mô hình máy bay loft + mây hạt. Mẫu hoá bỏ máy bay 3D, giữ biểu đồ radar + đồ thị hai trục + con trỏ chung bằng Canvas 2D. Độ khó 3/5.
Preset đề xuất: họ mẫu `dong-thoi-gian`; chuyển động riêng: Vòng quét radar, vệt bay vẽ dần, điểm đóng băng thành dấu chéo, con trỏ đồ thị chạy theo đồng hồ phát lại. Bố cục riêng: Biểu đồ chiếm khung, khối số liệu một góc; 9:16 đồ thị xếp dưới thiết bị/biểu đồ.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/aviation-blackbox-radar/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 45); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
