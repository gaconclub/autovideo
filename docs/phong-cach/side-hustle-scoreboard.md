# Bảng điểm lợi tức nghề tay trái (`side-hustle-scoreboard`)

- Nhóm: 03 AI & công nghệ · Tên gốc: ROI Tier & Ranking Scoreboard · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse` · Trạng thái catalog: `dang-hoc`
- Dùng khi (catalog): So sánh kinh doanh của nhà sáng tạo, case study ROI.

## Tổng quan hình ảnh

Năm mô hình kiếm tiền chung một worksheet 90 ngày và mục tiêu $1.000 đầu tiên; ma trận mở giữ thứ tự đầu vào trong lúc xét từng chỉ số, chỉ bảng chốt mới đổi thứ tự khi phép tính lợi tức cho lý do xếp hạng (nguồn không cho hex, bảng màu đề xuất).

## Ngữ pháp chuyển động

6 shot × 3,33 giây: năm hàng bullet bar mini + khoá cột; chồng xu mọc cạnh vốn khởi đầu; lịch chấm 90 ngày lộ ngày mốc $1K; vòng đồng tâm/đoạn thanh bù tách margin khỏi chi phí trực tiếp; nhánh nhân bản và chỉ báo giao hàng 5 mức đầy; hàng phân giải giảm dần theo lợi tức ròng, thanh có dấu và spotlight thắng cuộc. Shutter theo đổi cột.

## Chữ & màu

Worksheet giấy, số đô/mốc ngày/margin/scale; ngang cận cảnh và worksheet luân phiên hai phía, dọc dụng cụ trên năm hàng; nhạc editorial_pulse. Số minh hoạ: lao động $25/giờ, đầu tư = vốn + lao động, lợi tức ròng = lãi gộp/đầu tư − 1.

## Cấu trúc cảnh

Freelance edits, newsletter, khoá học, affiliate, template xếp theo vốn/ngày/margin/scale/doanh thu 90 ngày/giờ; template +109% thắng. Thay MODELS một cohort, đặt HOUR_RATE, khớp lời chốt với xếp hạng.

## Hợp chủ đề nào

Hợp: kinh tế/tài chính, số liệu gây sốc, công nghệ/AI. Ngoài các chủ đề trên chỉ dùng khi nội dung thật sự có cấu trúc tương ứng (so sánh, đếm ngược, xếp hạng, hoá đơn, sơ đồ hoặc số liệu) như mô tả ở cấu trúc cảnh.

## Kịch bản cần trường nào

Đầu kịch bản dùng TÊN/PHONG CÁCH/KHỔ/GIỌNG (NHẠC tuỳ chọn) như `mau/*.txt`; mỗi CẢNH dùng: TÊN, PHONG CÁCH, KHỔ, GIỌNG, LỜI DẪN, CHỮ, CỘT, SỐ, ĐƠN VỊ. Trường ghi “đề xuất” chưa có trong `engine/kich-ban.mjs` hiện tại (hiện chỉ có LỜI DẪN/CHỮ/HÌNH/NHÃN/VÙNG/SỐ/THẺ/CỘT/ĐƠN VỊ) và cần bổ sung parser + mẫu cảnh trước khi điền thật.

## Ghi chú triển khai

Canvas 2D bảng 5 hàng × 4 chỉ số, bullet bar/xu/lịch chấm/vòng margin, sắp xếp lại cuối. Độ khó 2/5.

## Preset đề xuất mẫu hoá

- Họ mẫu: `bang-xep-hang` · Bảng màu [nền, chính, nhấn]: #FFF8EC, #1F2937, #F59E0B (hex lấy từ STYLE.md khi nguồn có cho; nếu mục Chữ & màu ghi nguồn không cho hex thì đây là đề xuất).
- Biến thể chuyển động: Xét từng cột chỉ số, dụng cụ minh hoạ đổi theo cột, hàng trượt xếp lại cuối.
- Bố cục riêng: Bảng năm hàng chiếm khung, dụng cụ chỉ số một phía hoặc trên bảng.
- Khả thi mẫu hoá: có

## Trạng thái sẵn sàng

Chưa có mẫu; họ bang-xep-hang mẫu hoá nhanh, CỘT chứa điểm từng mô hình.

## Nguồn đã đọc

- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/side-hustle-scoreboard/STYLE.md (đã tải và đọc toàn văn khi viết hồ sơ này).
- Catalog: `engine/phong-cach.json` mục `side-hustle-scoreboard`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
