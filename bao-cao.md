# Báo cáo tập 2 — Vịt vào ruộng, ốc ra đi

Ngày dựng: 30/12/2026. Trạng thái: chưa đăng kênh, chờ QC độc lập và Bom duyệt đúng video/kênh.

## Sản phẩm
- Video: `bom-phu-ong-tap2-vit-ruong-20261230.mp4` — 1080×1920, 30fps, 90,0 giây, 65.188.936 byte (bản nhẹ CRF27: 31.824.556 byte).
- Bảng khung: `contact-sheet-14-nhip.jpg` trích từ video thật.
- Gói: `GOI-BOM-PHU-ONG-TAP-2-VIT-RUONG.md`, 14 nhịp, đúng lời thoại trong gói, chốt “Đuổi bạn tốt khỏi ruộng, sâu ở lại ăn cơm”.
- Khoa học khóa theo gói: chỉ thả vịt khi lúa cứng cây, số lượng vừa, quây bờ; vịt ăn ốc non/sâu, quẫy nước, để lại phân; thả sớm/quá đông hại lúa non. Nguồn IRRI và Teo (2001) ghi trong metadata/mô tả khi đăng theo gói, không dòng nguồn trên khung.

## Cách dựng
- Nhân vật vector code khóa cứng Bờm/Phú Ông như pilot, thêm bà hàng xóm nón lá ôm thúng.
- Nền AI riêng 4 cảnh ruộng lúa Việt Nam ba lớp không chữ: ruộng sáng ven kênh, ruộng chiều cổng tre, ruộng đêm trăng, ruộng gần lúa non. Đạo cụ code: đàn vịt đớp ốc, ốc bươu trứng hồng, rào/cổng tre mở đóng, cọc đếm cây, giỏ ốc, giỏ trứng.
- Giọng VieNeu: Phú Ông Thiện Minh hạ tông 0,82; Bờm Hải Đăng nâng tông 1,28 (VieNeu không có giọng trẻ con, đây là giới hạn thật); bà hàng xóm Trúc Ly.
- Phụ đề cụm lời trắng đậm viền đen nửa dưới. Không nhãn AI, không dòng nguồn trên khung.
- Nhạc pizzicato và hiệu ứng tổng hợp: vịt quạc, nước bì bõm, cổng tre, dế đêm, lúa gãy.

## Đo kiểm chứng trên video thật
- Chuyển động mẫu khung 0,5 giây: trung bình 18,75; nhỏ nhất 6,29 tại 33,0 giây; cặp gần tĩnh dưới 1,0: 0; đoạn gần tĩnh dài nhất 0,0 giây.
- Lặng silencedetect −42dB từ 0,4 giây: 0 đoạn.
- Đã mở bảng khung video thật: đúng nhân vật, vịt/ốc/cổng tre rõ, nền không lặp nghèo, phụ đề đọc được, không nhãn AI/dòng nguồn.
