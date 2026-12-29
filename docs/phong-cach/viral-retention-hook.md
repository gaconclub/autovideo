# Móc giữ chân 3 giây đầu (`viral-retention-hook`)

- Nhóm: 02 Shorts viral & đếm ngược · Tên gốc: 3-Second Pattern-Interrupt Hook · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `cyber_grid` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): Dạy dựng video ngắn, phân tích hook giữ chân.

## Tổng quan hình ảnh

Một pipette là chủ thể toàn phim: hook chuyển động ngược có setup nhìn thấy được, bất ngờ chính xác và payoff chạy xuôi; phần phân tích dùng vệt giữ chân dựng sẵn (nguồn không cho hex, bảng màu đề xuất).

## Ngữ pháp chuyển động

6 shot × 3,33 giây: phơi sáng phim đua qua cổng, trước giây 3 feed phanh và giọt đảo ngược (shockwave đầu ở 2,88s, trước cắt cảnh); replay punch-in làm quỹ đạo lên không thể nhầm; khe hở mở trong dial tò mò, giọt treo giữa; take xuôi thả giọt vào bể trả lời câu hỏi; đường cong giữ chân vẽ khắp clip, diện tích tô cho % xem trung bình; đồ thị nén trên thước 20 giây, đầy tới 16,8s.

## Chữ & màu

Dial mở và chevron băng giữ phân biệt câu hỏi treo với reveal; dọc: ghi chú dựng trên cổng; nhạc cyber_grid; RETENTION tích phân hình thang cho đúng 84% ví dụ.

## Cấu trúc cảnh

Hook ngược → replay → dial tò mò → payoff xuôi → đường cong giữ chân → thước 20s/16,8s trung bình. Đổi vệt phải đổi số trên khung, tiêu đề metadata và phụ đề cuối.

## Hợp chủ đề nào

Hợp: công nghệ/AI, số liệu gây sốc, khoa học đời sống. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, SỐ, CỘT. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D: cổng phim, giọt/pipette, dial, đường cong + tích phân diện tích. Độ khó 3/5; bản rút gọn giữ hook ngược + đường cong.

## Preset đề xuất mẫu hoá

- Họ mẫu: `infographic` · Bảng màu [nền, chính, nhấn]: #0B1021, #FACC15, #38BDF8 (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Chuyển động ngược phanh gấp, replay punch-in, giọt treo, đường cong vẽ + tô diện tích.
- Bố cục riêng: Chủ thể giữa cổng phim; đồ thị chiếm khung cuối trên thước thời gian.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; mẫu hoá dạng infographic phân tích hook/retention.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/viral-retention-hook/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `viral-retention-hook`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
