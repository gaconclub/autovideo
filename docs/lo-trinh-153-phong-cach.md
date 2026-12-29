# Lộ trình 160 phong cách — còn 33 chưa có mẫu

Cập nhật 2026-12-30. Đã có mẫu dựng ngay: **127/160** phong cách (119 khả thi từ dữ liệu học `engine/hoc/` + `ai-automation-pipeline` bản sơ đồ 2D rút gọn + 7 mẫu tham khảo thiên nhiên), ánh xạ qua preset lên 30 họ mẫu trong `engine/mau-canh/` (sổ: `engine/preset-phong-cach.mjs`, kịch bản mẫu: `mau/phong-cach/<slug>.txt`, kiểm chứng: `npm run kiem-tra`).

Mốc 50 và 100 đã vượt trong đợt gộp này. Phần còn lại đều là phong cách mà dữ liệu học đánh dấu chưa khả thi (`khaThi: false`): bản sắc nằm ở mô hình 3D/shader/asset vẽ riêng, preset 2D chung sẽ làm mất chất gốc. Lộ trình dưới đây đi theo độ khó tăng dần.

## Phân tầng độ khó

| Độ khó | Đã có mẫu | Chưa có mẫu | Cách xử lý |
|---|---|---|---|
| 1/5 | 4 | 0 | preset họ mẫu |
| 2/5 | 47 | 0 | preset họ mẫu |
| 3/5 | 54 | 0 | preset họ mẫu |
| 4/5 | 21 | 10 | bản 2D rút gọn hoặc asset dùng chung |
| 5/5 | 1 | 23 | mô hình/shader/asset riêng từng bài |

## Đợt tiếp theo tới ~140/160: bản 2D rút gọn cho nhóm độ khó 4

Chấp nhận mất chất 3D, giữ nhịp kể và số liệu bằng họ mẫu gần nhất; ghi rõ "bản rút gọn" trong tên hiển thị preset.

- `glb-3d-showcase` — Trưng bày mô hình 3D tự nạp: Phụ thuộc file .glb người dùng nạp và loader/đăng ký bounds riêng; không có asset thì không có phim.
- `kento-bento-blueprint` — Bản vẽ vụ trộm cắt giấy: Phụ thuộc bộ nhân vật/manh mối cắt giấy vẽ riêng từng vụ; preset người que chung không giữ được nhận diện mặt.
- `motorsport-crash-replay` — Phát lại tai nạn đua xe: Mô hình xe 3D + va chạm thuyết phục nặng; bản 2D quỹ đạo chỉ giữ được phần số liệu.
- `heritage-architecture-walk` — Dạo kiến trúc di sản: Cần mô hình 3D từng công trình; preset 2D parallax chỉ là phương án thay thế, không giữ chất dựng lại.
- `ancient-athens-3d` — Tái dựng đền cổ điển 3D: Phụ thuộc mô hình 3D từng di tích; không có asset dùng chung nhanh.
- `crash-physics-3d` — Quỹ đạo xe và vật lý va chạm 3D: Mô hình xe/hầm 3D + hư hại thuyết phục nặng; bản 2D chỉ còn sơ đồ quỹ đạo.
- `anatomy-orbit-tutorial` — Hướng dẫn giải phẫu xoay quanh 3D: Mesh giải phẫu orbit thật nặng; bản 2D lật mặt mất quan hệ không gian điểm bám.
- `canon-ship-turntable` — Bàn xoay tàu điện ảnh: Chất bàn xoay 3D + ánh sáng studio là cốt lõi; bản 2D mất giá trị phê bình tỉ lệ.
- `liquid-glass-manifesto` — Kính lỏng và tuyên ngôn serif: Khúc xạ kính thật là cốt lõi; bản 2D chỉ còn bố cục tuyên ngôn, nguồn cũng thiếu chi tiết màu/chữ.
- `stickman-b4` — Giật gân sinh tồn: Môi trường vẽ chi tiết + asset lớp khoá tham chiếu là cốt lõi; preset phẳng mất chất thriller gốc.

Nếu làm hết đợt này: 127+10 = 137/160.

## Đợt cuối tới 153/153 gốc và 160/160: nhóm độ khó 5

Cần đầu tư riêng từng họ: loader GLB + đăng ký bounds, shader GLSL, mesh giải phẫu/cơ khí, hoặc bộ asset vẽ tay (gouache/meme/thần thoại). Ưu tiên theo nhu cầu chủ đề thật của nhóm, không làm dàn trải.

- `macbook-3d-showcase` — Ra mắt laptop titan 3D: Cần dựng laptop 3D có bản lề/bàn phím instanced riêng; không rút thành preset 2D mà giữ được bản sắc.
- `iphone-spatial-reel` — Studio 3D cho ứng dụng di động: Cần chassis điện thoại PBR 3D và màn hình sống 540×1120 riêng; preset 2D không giữ được chất studio 3D.
- `satire-punch-explainer` — Giải thích châm biếm đấm mạnh: Diễn xuất hai nhân vật đầu to, đạo cụ và gag theo khung hình riêng từng chủ đề; preset người que chỉ giữ được một phần.
- `infographics-flat-motion` — Infographic phẳng màu đậm: Năm bối cảnh nhân vật phẳng riêng (ngân hàng, phòng họp, chợ, lớp học, cận cảnh) với diễn xuất tay hai đoạn; không rút thành preset chung nhanh được.
- `llm-transformer-3d` — Ma trận thần kinh và toán 3D: Ma trận/vector/attention 3D và camera theo từng lớp transformer là dựng cảnh riêng; preset chung không truyền đạt được.
- `intuitive-3d-physics` — Vật lý 3D trực quan: Mạch/transistor 3D cắt lớp với trường điện và electron là mô hình vật lý riêng từng bài.
- `ai-risk-creature-fable` — Ngụ ngôn thí nghiệm tư duy AI: Nhân vật cú máy/thỏ diễn xuất và đạo cụ dùng hai lần đổi nghĩa là truyện minh hoạ riêng từng bài.
- `branch-hardware-3d` — Cắt lớp vi mạch 3D: Bo mạch/socket/die/transistor/handheld 3D năm thang tỉ lệ là mô hình phần cứng riêng, không preset hoá chung được.
- `fern-3d-crime-room` — Hiện trường tội phạm 3D đẳng cự: Cần mô hình phòng 3D + nhân vật đi bộ IK + mặt bằng đo đạc riêng từng vụ; không mẫu hoá nhanh bằng preset 2D mà không mất chất cốt lõi.
- `aviation-design-chronicle` — Cắt lớp hàng không điện ảnh 3D: Chất cốt lõi là mô hình máy bay cắt lớp điện ảnh vẽ riêng từng loại; preset so sánh 2D chỉ giữ được phần biểu đồ.
- `epichistory-3d-campaign` — Chiến dịch lịch sử 3D khí quyển: Cần chân dung sơn và hạm đội 3D vẽ riêng; preset bản đồ chỉ giữ được cảnh hải đồ.
- `macmave-3d-mystery` — Cảnh bí ẩn đêm 3D noir: Chất cốt lõi là cảnh 3D đêm + đèn thể tích; preset chữ động 2D không thay được.
- `finance-diorama-3d` — Sa bàn lịch sử tài chính 3D: Cần bộ tranh nhân vật/bối cảnh vẽ riêng từng vụ; preset trích dẫn chỉ giữ được nhịp dấu đóng và câu hỏi.
- `blackhole-glsl` — Hố đen tương đối tính: Shader thấu kính thật + mesh bộ đồ quá nặng cho mẫu hoá nhanh; chỉ khả thi bản minh hoạ 2D rút gọn.
- `exploded-3d` — Cắt lớp nút tính toán 3D: Mô hình cơ khí 3D chi tiết + cắt mặt thật không mẫu hoá nhanh được; preset chỉ là sơ đồ lớp 2D.
- `bio-cellular-micro` — Cắt lớp giải phẫu và tế bào: Mesh giải phẫu 3D + đổi quy mô liên tục quá nặng; preset 2D mất chất cắt lớp.
- `amerra-medical-3d` — Cắt lớp mô y khoa 3D: Mô hình đầu/mô 3D lâm sàng quá nặng cho mẫu hoá nhanh.
- `cellular-bio-3d` — Sinh học hiển vi 3D phát sáng: Composite khúc xạ/defocus + mesh sinh học quá nặng; preset 2D chỉ giữ ý zoom cấp.
- `clinical-procedure-3d` — Thủ thuật lâm sàng và sinh nở 3D: Mô hình cơ thể/tay 3D nhạy cảm và nặng; chỉ nên làm timeline bước trừu tượng.
- `nasa-cosmos-sim` — Mô phỏng quỹ đạo khoa học: Shader quỹ đạo ánh sáng chuẩn khoa học là cốt lõi, không mẫu hoá nhanh trung thực.
- `stickman-a8` — Màu gouache kiểu Ghibli: Chất gouache texture cọ và cảnh vẽ tay là cốt lõi; Canvas phẳng không tái tạo trung thực, cần mô hình tạo hình.
- `stickman-b6` — Truyện meme động: Tranh matte-gouache + mặt meme vẽ tay là cốt lõi; cần asset sinh ảnh, code chỉ lo camera/rig.
- `stickman-b8` — Thần thoại Hy Lạp: Cast và cảnh painterly tách lớp là cốt lõi; cần asset sinh ảnh, code chỉ biên đạo.

## Ghi chú trung thực

- Preset giữ bảng màu/chuyển động/bố cục/tên riêng của từng phong cách, nhưng hình học là của họ mẫu: đây là bản chuyển thể 2D, không phải bản sao 3D của kênh gốc.
- `ai-automation-pipeline` thuộc nhóm độ khó 5 trong dữ liệu học; bản hiện có là sơ đồ đường ống 2D trên họ `duong-ong-tu-dong`, không phải máy bi đồng thau 3D gốc.
- Số liệu trong kịch bản mẫu là minh họa; khi đăng phải thay bằng nguồn kiểm chứng và ghi NGUỒN.
