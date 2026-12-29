# Cuộn hóa đơn bóc chi phí (`receipt-expose-scroll`)

- Nhóm: 02 Shorts viral & đếm ngược · Tên gốc: Itemized Cost Receipt Unroll · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Bóc tách phí thanh toán, ngân sách du lịch.

## Tổng quan hình ảnh

Cuộn hoá đơn ấm sáng chạy qua thân máy cộng; một bút marker đỏ duy nhất bình luận chạy, vòng oval vẽ lại không hoàn hảo như bút dạ thật (nguồn không cho hex, bảng màu đề xuất).

## Ngữ pháp chuyển động

5 nhịp × 4 giây: báo giá, phí đặt chỗ, phí khăn, phí vệ sinh, phần đội giá. Mục đang xét trượt vào giữa khẩu độ trước khi marker hoàn thành vòng khoanh; tổng chạy và phần trăm đội giá cập nhật theo từng khoản được khoanh.

## Chữ & màu

Giấy hoá đơn sáng, máy cộng tối, marker đỏ; số tiền hiện hành cạnh hoá đơn (ngang) hoặc dưới hoá đơn treo (dọc); 4 cue phụ đề; nhạc editorial_pulse.

## Cấu trúc cảnh

0–4 báo giá gốc; 4–16 ba khoản phí lần lượt bị khoanh; 16–20 tổng đội giá. Đổi giá gốc và FEES là đổi ví dụ; cabin là ví dụ minh hoạ.

## Hợp chủ đề nào

Hợp: kinh tế/tài chính, số liệu gây sốc, khoa học đời sống. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, CỘT, SỐ, ĐƠN VỊ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D: cuộn giấy, máy cộng, marker khoanh tay, tổng chạy suy từ danh sách phí. Độ khó 2/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `hoa-don` · Bảng màu [nền, chính, nhấn]: #FFF3E0, #1F2937, #DC2626 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Giấy cuộn qua khẩu độ, mục active vào giữa, marker khoanh oval, tổng nhảy số.
- Bố cục riêng: Hoá đơn một phía, số tiền hiện hành phía kia; dọc hoá đơn treo trên số.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; họ hoa-don dùng CỘT làm danh sách khoản phí, mẫu hoá rất nhanh.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/receipt-expose-scroll/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `receipt-expose-scroll`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
