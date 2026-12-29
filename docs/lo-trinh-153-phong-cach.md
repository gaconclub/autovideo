# Lộ trình 160 phong cách — còn 1 chưa có mẫu

Cập nhật 2026-12-30. Đã có mẫu dựng ngay: **159/160** phong cách, ánh xạ qua preset lên 35 họ mẫu trong `engine/mau-canh/` (sổ: `engine/preset-phong-cach.mjs`, kịch bản mẫu: `mau/phong-cach/<slug>.txt`, kiểm chứng: `npm run kiem-tra`).

Đợt 2026-12-30 chuyển thêm **32/33** phong cách độ khó 4-5 còn lại thành **bản rút gọn vẽ code** trên 5 họ mẫu mới, mỗi phong cách có biến thể hình riêng (`bienThe` trong preset), bảng màu lấy từ dữ liệu học `engine/hoc/`, tên hiển thị preset ghi rõ "bản rút gọn" và catalog ghi `ghiChuRutGon` nêu giới hạn. Đây là bản chuyển thể giữ nhịp kể/bố cục/màu/số liệu — **không phải** mesh 3D, shader GLSL hay asset sinh ảnh gốc, và không được quảng bá như bản sao trung thực của kênh gốc.

## Phân tầng độ khó

| Độ khó | Đã có mẫu | Chưa có mẫu | Cách xử lý |
|---|---|---|---|
| 1/5 | 4 | 0 | preset họ mẫu |
| 2/5 | 47 | 0 | preset họ mẫu |
| 3/5 | 54 | 0 | preset họ mẫu |
| 4/5 | 30 | 1 | bản rút gọn vẽ code (đợt 2026-12-30: 9 phong cách); còn `glb-3d-showcase` |
| 5/5 | 24 | 0 | bản rút gọn vẽ code (đợt 2026-12-30: 23 phong cách; trước đó `ai-automation-pipeline` sơ đồ 2D) |

Tổng: 159 đã có mẫu + 1 chưa = 160 (4+47+54+31+24 theo độ khó trong dữ liệu học).

## Năm họ mẫu mới của đợt rút gọn

- `dang-cu-3d` — khối đẳng cự vẽ code (bệ xoay, hộp đẳng cự, mặt phẳng phối cảnh giả lập): `macbook-3d-showcase` (laptop mở nắp, màn hình UI sống), `iphone-spatial-reel` (điện thoại, Dynamic Island, thẻ UI), `canon-ship-turntable` (tàu cao chân, pod trượt vào khoang, lưới đo), `fern-3d-crime-room` (phòng cắt lớp, nhân vật đi, tia đỏ, ghim bằng chứng), `finance-diorama-3d` (sa bàn ngân hàng, đám đông, đường giá, dấu đóng), `heritage-architecture-walk` (đền mái chồng), `ancient-athens-3d` (đền cột Doric, cột gãy), `epichistory-3d-campaign` (hải đồ, tuyến cong, thuyền buồm, tháp canh). Giới hạn: không mesh/GLB, không orbit 3D thật, không mô hình từng công trình/vụ án.
- `shader-nen` — gradient/sóng/hạt/cung cong kiểu GLSL bằng Canvas 2D: `blackhole-glsl` (đĩa bồi tụ Doppler hai màu, vòng photon, cung quấn bóng), `nasa-cosmos-sim` (rìa Trái Đất, vòng quỹ đạo, kính thiên văn, dòng vật chất), `cellular-bio-3d` (màng tế bào gợn, động cơ ATP quay), `bio-cellular-micro` (vòng zoom cấp, ống dịch tiết), `amerra-medical-3d` (đường thở phân nhánh, giọt thuốc), `liquid-glass-manifesto` (mobile thấu kính, vệt sáng lệch xấp xỉ khúc xạ). Giới hạn: không tích phân đường sáng, không ray-tracing, không mô phỏng vật lý/khúc xạ thật.
- `cat-lop-ky-thuat` — sơ đồ cắt lớp/tách lớp/quỹ đạo vẽ code: `llm-transformer-3d` (token, ma trận vector, cung attention, chồng lớp, softmax từ `CỘT`), `intuitive-3d-physics` (transistor, kênh dẫn mở theo điện áp, electron), `branch-hardware-3d` (năm thang tỉ lệ, thang m→nm), `exploded-3d` (chồng lớp tách trục, ống coolant), `aviation-design-chronicle` (profile máy bay cắt khoang, vòng tầm bay), `motorsport-crash-replay` + `crash-physics-3d` (quỹ đạo nhìn từ trên, đóng băng, vector lực, mảnh vỡ), `anatomy-orbit-tutorial` (khớp vai, 4 cơ chóp xoay, lật mặt trước/sau), `clinical-procedure-3d` (timeline 4 bước trừu tượng, cố ý không mô phỏng cơ thể). Giới hạn: không mesh cơ khí/giải phẫu, số liệu lực G/kích thước là minh họa phải thay bằng nguồn kiểm chứng.
- `nhan-vat-bong` — nhân vật phẳng/bóng vẽ code: `satire-punch-explainer` (hai nhân vật đầu to, domino hậu quả, panel phán quyết), `infographics-flat-motion` (bối cảnh ngân hàng/lớp học/chợ theo `boCuc`, dial quét số), `ai-risk-creature-fable` (cú máy + thỏ, thanh điểm an toàn, song sắt sập), `kento-bento-blueprint` (nhân vật cắt giấy viền trắng, sợi chỉ đỏ, ảnh bằng chứng), `macmave-3d-mystery` (hồ núi đêm, trực thăng quét đèn, cửa sổ hổ phách). Giới hạn: không asset diễn xuất/đạo cụ/gag vẽ riêng từng chủ đề; thoại và gag vẫn cần biên kịch riêng.
- `tranh-ve` — hạt giấy/noise xác định + vệt cọ khô + lớp cảnh painterly xấp xỉ: `stickman-a8` (đồi gouache, mây vệt cọ, đuổi giấy bay), `stickman-b4` (rừng đêm nhiều lớp, lửa trại, găng trắng, bóng đe doạ, đếm ngược), `stickman-b6` (đầu lớn meme bất đối xứng, mí nặng, đẩy cận reaction), `stickman-b8` (đền painterly, vòng nguyệt quế, tia quyền năng hoá vàng). Giới hạn rõ nhất trong đợt này: **không phải tranh gouache/matte-gouache/cast thần thoại sinh ảnh gốc**; muốn chất gốc vẫn cần mô hình tạo hình/asset vẽ tay, bản này chỉ giữ bố cục, nhịp và nhận diện nhân vật ở mức hình cel vẽ code.

## Còn lại: `glb-3d-showcase` — Trưng bày mô hình 3D tự nạp

Chưa chuyển, và không vẽ vật thay thế để giả vờ đã chuyển: bản sắc của phong cách là **file `.glb` của chính người dùng** đặt lên sân khấu xoay. Không có asset thì không có phim; một khối hộp đẳng cự dựng sẵn sẽ là phong cách khác đội tên này. Việc cần làm để mở thật:

1. Loader GLB (Three.js `GLTFLoader` đã có trong `node_modules/three`) + đăng ký bounds mô hình để chữ tránh vùng chiếu.
2. Trường kịch bản nạp đường dẫn/URL `.glb`, kiểm tra file tồn tại và giới hạn dung lượng.
3. Ít nhất một file `.glb` mẫu thật (tự dựng, giấy phép rõ) để kiểm chứng render đầu-cuối trước khi chuyển `trangThai` sang `da-co-mau`.

## Ghi chú trung thực

- Preset giữ bảng màu/chuyển động/bố cục/tên riêng và biến thể hình của từng phong cách, nhưng hình học là của họ mẫu rút gọn: đây là bản chuyển thể, không phải bản sao 3D/shader/asset của kênh gốc. Tên preset, `ghiChuRutGon` trong catalog, hồ sơ `docs/phong-cach/<slug>.md` và trang web đều ghi rõ giới hạn này.
- `ai-automation-pipeline` (độ khó 5) đã có từ trước dưới dạng sơ đồ đường ống 2D trên họ `duong-ong-tu-dong`, không phải máy bi đồng thau 3D gốc.
- Số liệu trong kịch bản mẫu là minh họa; khi đăng phải thay bằng nguồn kiểm chứng và ghi NGUỒN. Riêng số liệu va chạm/giải phẫu/y khoa của họ `cat-lop-ky-thuat` và `shader-nen` không được trình bày như dữ liệu đo thật.
- Nâng cấp sau này theo nhu cầu chủ đề thật: mesh/shader thật cho từng phong cách độ khó 5, asset sinh ảnh cho nhóm `tranh-ve`, loader GLB cho `glb-3d-showcase`. Không làm dàn trải.
