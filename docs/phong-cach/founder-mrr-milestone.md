# Cột mốc doanh thu nhà sáng lập (`founder-mrr-milestone`)

- Nhóm: 01 Sản phẩm & ứng dụng · Tên gốc: Founder Revenue Milestone · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Cập nhật của founder, ra mắt sản phẩm thu phí thuê bao.

## Tổng quan hình ảnh

Doanh nghiệp đăng ký hư cấu kể năm đầu qua một con số: đồng xu tím mang dấu trang gấp Fieldnote, mép khía vọng dòng giấy sổ cái; số tiền sans trắng trên nền sapphire, mint dành cho tiền đến/vệt tăng trưởng/huy hiệu churn (nguồn không cho hex, bảng màu là đề xuất).

## Ngữ pháp chuyển động

5 nhịp × 4 giây: chồng xu đáp cạnh bộ đếm từ 0, $40 đầu tiên đăng ký ở 1,18s; hộp thư đăng ký, hai biên lai spring vào ô liên tiếp ($60 ở 4,45s, $100 ở 5,55s); vệt tăng trưởng vẽ qua hai chỗ lõm nhỏ rồi leo tới $32.000, đầu vệt và bộ đếm lấy mẫu cùng đường cong; bốn cung cohort đồng tâm mở dưới callout churn; chồng xu cao hơn đáp xuyên foil, chuông chạm $50.000 ở 18,6s.

## Chữ & màu

Trắng trên sapphire, mint nhấn; foil iris, vân guilloché và viền bevel động mang màu ra mép khung; nhạc editorial_pulse dưới tiếng pop thanh toán, chuông cuối theo tally; 4 cue phụ đề.

## Cấu trúc cảnh

0–4 chồng xu + đếm; 4–8 biên lai; 8–12 đường cong tới 32k; 12–16 cung giữ chân cohort; 16–20 mint, chốt 50k. Sửa receipts/growth/revenue() cùng nhau; đường cong bắt đầu từ tổng ba gói đầu.

## Hợp chủ đề nào

Hợp: kinh tế/tài chính, số liệu gây sốc, công nghệ/AI. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, SỐ, CỘT, ĐƠN VỊ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D: xu/biên lai/đường cong/cung cohort đều vẽ code, đồng bộ pop theo mốc số. Độ khó 3/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `bieu-do` · Bảng màu [nền, chính, nhấn]: #123B8F, #FFFFFF, #3DDC97 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Số đếm đồng bộ vật thể rơi/spring, đường cong vẽ theo đầu vệt, cung cohort mở.
- Bố cục riêng: Số lớn một phía, dụng cụ minh hoạ phía kia (dọc thì xếp chồng), làn biên lai tránh số.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; họ bieu-do cộng biến thể đếm tiền + đường cong là đủ.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/founder-mrr-milestone/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `founder-mrr-milestone`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
