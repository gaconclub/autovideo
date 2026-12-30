# Báo cáo dựng — Bếp Hoàng Cầm (video đầu dòng nhân vật bộ đội sáng kiến)

Ưu tiên theo lệnh Bom 15:39 ngày 30/12/2026, dựng trước các video khác để Bom xem kết quả. **Chưa đăng YouTube/Facebook/TikTok, không xóa video nào.**

- Gói dựng: `~/workspace/goi-kiem-chung/goi-video-bep-hoang-cam-53s.md` (Milo duyệt phong cách/khóa nhân vật, Wally kiểm chứng lịch sử — ĐẠT cả hai cổng trước dựng).
- Gói nhân vật: `~/workspace/goi-kiem-chung/goi-nhan-vat-bo-doi-sang-kien.md`.
- File: `bep-hoang-cam-20261230.mp4`, 1080×1920 (9:16), 30fps, **52,57 giây**, 13 nhịp đúng 242 từ lời dẫn trong gói, giọng **VieNeu** (Hải Đăng, 1,12x, đo thật từng nhịp, cảnh = giọng + ~0,3 giây).
- Hình: hoạt hình 2D vẽ code gốc (`dung.py`), không sao chép kênh Bộ Đội Ngày Xưa. Nhân vật nhất quán đúng khóa: Ba Lửa (nốt ruồi dưới mắt trái, ruột tượng chéo vai phải–hông trái, gậy tre đầu quấn dây đỏ nâu, dép cao su đen), Sáu Gùi (bím tóc sau vai trái, khăn rằn, gùi tre phủ lá chuối, sẹo mảnh má trái), Tí Tre (mái lệch phải, cuộn dây mây hông trái, thước tre). Trang phục đúng kỳ đầu thập niên 1950: mũ nan/khăn, không mũ cối giai đoạn sau, không sao/phù hiệu/quân hàm.
- Mỗi nhịp một bố cục/ảnh riêng, chuyển động thật trong cảnh: lửa liếm + tàn lửa bay, khói cột/làn mỏng là là mặt đất/rỉ qua khe lá, đào rãnh đất văng, lớp cành–lá–đất ẩm phủ dần, mặt cắt khói chạy trong rãnh, hơi cơm, mở nắp nồi, võng đung đưa, dép cao su bước qua rãnh, lá rơi, gật đầu. Chữ nhấn lớn từng nhịp, không dòng nguồn trên khung, chỉ nhãn nhỏ “Ảnh AI minh họa” góc dưới phải.
- Nội dung đúng gói: niên đại “đầu thập niên một nghìn chín trăm năm mươi”, khói tản thành làn mỏng không biến mất hoàn toàn, không bịa thoại/quân hàm/địa danh/số liệu.

## Số đo thật (đo trên video cuối)

- Chuyển động: lấy mẫu khung mỗi 0,5 giây (105 khung, xám 270×480): lệch tuyệt đối trung bình **6,75**, thấp nhất **3,03**, đoạn gần tĩnh (lệch < 1,0) dài nhất **0,0 giây** — không đoạn gần tĩnh từ 3 giây. Lệch trung bình từng nhịp: 5,89 / 6,07 / 6,43 / 4,78 / 9,46 / 3,69 / 9,30 / 5,66 / 5,68 / 7,22 / 11,56 / 7,68 / 7,45.
- Lặng: silencedetect −32dB, khoảng lặng lớn nhất **0,585 giây**, khoảng > 0,8 giây = **0**.
- Bảng khung 13 nhịp trích từ video thật: `contact-sheet-13-nhip.jpg`, đã mở soi: nhân vật nhất quán, chữ đọc rõ, không tràn khung, nhãn Ảnh AI minh họa góc dưới, không dòng nguồn.

## Metadata / nguồn hai lớp

- Tiêu đề: Nấu ăn không khói bằng cách nào? Bếp Hoàng Cầm
- Mô tả: Ba Lửa, Sáu Gùi và Tí Tre là nhân vật minh họa hư cấu. Hình ảnh là minh họa AI, không phải ảnh lưu trữ. Bếp Hoàng Cầm dùng rãnh dẫn khói cùng lớp cành lá, đất ẩm để tản khói và giảm lộ vị trí nấu ăn; niên đại trong video nói đầu thập niên 1950.
- Nguồn lớp 1: Cục Di sản văn hóa — https://dsvh.gov.vn/di-tich-lich-su-can-cu-bo-chi-huy-quan-giai-phong-mien-nam-viet-nam-1328
- Nguồn lớp 2: Sở Văn hóa, Thể thao và Du lịch Điện Biên — https://svhttdl.dienbien.gov.vn/ditich/pages/2014/BEP-HOANG-CAM-TRONG-CHIEN-DICH-DIEN-BIEN-PHU-8126.aspx
- Credit ảnh thật popup: không dùng ảnh lưu trữ trong video này.
- Hashtag: #BepHoangCam #HauCanThoiChien #SangKienVietNam #LichSuVietNam

## Giới hạn thật thà

- Hình là hoạt hình 2D vẽ code giản lược (nét viền, mảng màu phẳng theo khóa gói nhân vật), chưa phải tranh minh họa giàu chất liệu hạt giấy như mô tả gói nhân vật; biểu cảm/tư thế đúng khóa nhưng đơn giản. Engine hoạt hình nhân vật riêng này là bản tự chế cho dòng bộ đội sáng kiến, chưa tích hợp vào engine thư viện 150+ phong cách.
- Chưa qua QC độc lập của Wally trên video thật và metadata cuối của Oanh; chờ Bom xem kết quả và duyệt đúng video/kênh trước khi đăng.
