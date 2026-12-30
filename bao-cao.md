# Báo cáo pilot Bờm và Phú Ông — Dưa nặng nước, nhẹ lòng tin

Ngày dựng: 30/12/2026. Trạng thái: chưa đăng kênh, chờ Bom duyệt đúng video/kênh và QC độc lập.

## Sản phẩm
- Video: `stickman-karma-dua-pilot-20261230.mp4` — 1080×1920, 30fps, 90,0 giây, H.264 + AAC, 81.386.941 byte (bản nhẹ CRF23: `stickman-karma-dua-pilot-20261230-nhe.mp4`, 49.235.413 byte).
- Bảng khung: `contact-sheet-14-nhip.jpg` (trích từ video thật, giữa mỗi nhịp).
- Gói kịch bản: `GOI-PILOT-BOM-PHU-ONG-DOI-DAP.md` của Oanh, 14 nhịp đối đáp, đúng lời thoại trong gói, gồm “Dưa cháu bé, nhưng ruột thật”, “Nặng ruột hay nặng nước?”, chốt “Cân gian được một buổi, mất khách cả mùa”.
- Bộ nhận diện Bom duyệt 16:14 ngày 30/12/2026: Phú Ông bụng to, búi tóc khăn nâu, ria dài rủ, râu dê, áo dài nâu hoa văn, quần trắng, guốc gỗ; Bờm bé xíu, chỏm tóc, bà ba nâu vá, chân trần, quạt nan. Nhận diện lặp lại: quạt nan, lá dưa xoăn trái tim, bơm tre của Phú Ông. Không chó vàng.

## Cách dựng
- Nhân vật vector vẽ code khóa cứng đúng nhận diện (mặt, tóc, trang phục, quạt nan), diễn khớp tay/biểu cảm phóng đại: cười nhạo, tham mắt xu, sốc, khóc, đắc thắng.
- Nền AI riêng 4 cảnh làng quê Việt Nam ba lớp, không người, không chữ: ruộng dưa sáng ven kênh, ruộng dưa chiều có võng tre, ruộng dưa đêm trăng có chòi đèn dầu, chợ quê sạp bạt/đèn lồng/xe đạp. Máy lia/zoom nhẹ, lá bay, đom đóm đêm.
- Đạo cụ code: bơm tre, thúng tre, cân đĩa, dao bổ, dưa phồng/nứt/xẹp, tia nước phun, mây mùi, ruồi, tiền xu, tim nhỏ, khách chợ.
- Giảm chia đôi lặp: chỉ nhịp đối lập chăm sóc dùng hai phía trong cùng một ruộng, còn lại đổi góc/cận cảnh/chợ/đêm.
- Giọng VieNeu: Phú Ông Thiện Minh hạ tông 0,82 cho trầm khàn; Bờm Hải Đăng nâng tông 1,28 cho trẻ lém; thương lái Quang Sơn tông gốc. Giới hạn thật: VieNeu không có giọng trẻ con, giọng Bờm là giọng nam trẻ nhất nâng tông, không phải giọng trẻ em thật.
- Phụ đề cụm lời 2–5 từ, chữ trắng đậm viền đen ở nửa dưới, chỉ hiện khi đang nói. Không nhãn AI, không dòng nguồn, không chữ quảng cáo trên khung; khai báo AI trong mô tả/metadata khi đăng.
- Nhạc pizzicato tổng hợp và hiệu ứng tổng hợp: bơm phì phì, nứt rắc, phun nước, xu, tõm, dế đêm, ong vo ve, cười ngắn. Bơm nước chỉ kể gian dối trả giá, không hướng dẫn chi tiết.
- Bám sát nông thôn Việt Nam: ruộng, mương, chợ quê, cân đĩa, thúng tre, quạt nan, guốc gỗ, lời đối đáp dân dã; nhịp/hook/phụ đề/biểu cảm theo kiểu video mẫu, không sao chép tình tiết/lời thoại.

## Đo kiểm chứng trên video thật
- Chuyển động lấy mẫu khung mỗi 0,5 giây (180 khung, 179 cặp): trung bình 16,39; nhỏ nhất 7,37 tại 40,5 giây; cặp gần tĩnh dưới ngưỡng 1,0: 0; đoạn gần tĩnh dài nhất: 0,0 giây. Đạt cổng chuyển động, không nhịp tĩnh.
- Lặng: silencedetect ngưỡng −42dB, đoạn lặng từ 0,4 giây: không có đoạn nào (nhạc/hiệu ứng chạy liên tục dưới thoại). Đạt lặng ≤0,8 giây.
- Đã mở bảng khung trích từ video thật: đúng Bờm/Phú Ông mọi nhịp, nền đẹp không lặp nghèo, phụ đề đọc được, không nhãn AI/dòng nguồn.
- Hạn chế trung thực: nhân vật vector code phẳng hơn bản mẫu AI Bom duyệt; biểu cảm/dáng đơn giản hơn tranh mẫu, nhưng khóa nhận diện không trôi mặt. Thoại mỗi nhịp khoảng 2 giây trong nhịp 5–8 giây, phần còn lại là hành động, nhạc và hiệu ứng theo khung thời gian của gói.
