# Bảng chiến thuật thể thao 3D (`sports-telestrator`)

- Nhóm: `dien-anh` · Tên gốc: 3D Sports Tactical Telestrator · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `minimal_pad`
- Mô tả catalog: Đóng băng trận đấu và vẽ mũi tên chiến thuật trên sân 3D. Dùng khi: Phân tích chiến thuật bóng đá và bóng rổ, ẩn dụ cạnh tranh

## Tổng quan hình ảnh
Bìa minh hoạ huấn luyện viên mặt phẳng hồng/umber/mauve, trời mint, biển vàng; sân ngọc lục bảo #2BCE7D bóng #128455 vạch phấn #FFFEF2; navy tấn công, đỏ #ED3651 thủ, số áo đứng, bóng đen-trắng bóng riêng.

## Ngữ pháp chuyển động
6 đoạn: bìa đầy đủ stamp chữ settle (0–3,2s), bám 10 cầu thủ khoanh số 7 vẽ chuyền bị chặn 10→5 (3,2–7,2s), shutter cắt đóng băng 4 người vẽ chạy 7/phản ứng 5/khoảng sau (7,2–11,4s), toàn cảnh 7 dẫn 5 theo 10 thả bóng 14,4s (11,4–15,6s), sau số 9 về khán đài sút 17,2s lưới flex 18,15s khán giả nâng (15,6–20,4s), trên cao phát lại hai đường đứt giữ nguyên sáng về 7 (20,4–24s); đóng băng cỏ tối sáng từng cầu thủ.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Một chỉ dẫn ngắn đen trên dải vàng vuông #FFDA59, hoa cao nặng; bút đứt lime #F5FF40 đường chạy, đứt đỏ người kèm, liền lime chuyền, nêm mờ làn; không bảng điểm/thẻ số liệu/chapter rail.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Câu hỏi → chặn → vẽ mồi → làn mở → dứt điểm → phát lại trên cao chứng minh.

## Hợp chủ đề nào
số liệu gây sốc; khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, THẺ, MỤC (đề xuất).
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Three.js chiếu sân mét + Canvas mực/chữ outline, lưới khán đài. Asset: sân/cầu thủ token số/lưới/khán đài vẽ code, đường bút. Độ khó 3/5; ngoài thể thao chuyển sang sơ đồ vị trí chung.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #2BCE7D, chính #128455, nhấn #FFDA59]; chuyển động riêng: Sân nhìn xiên token số di chuyển, đóng băng vẽ đường đứt/mũi tên, phát lại trên cao. Bố cục riêng: Bìa trái tiêu đề phải (ngang); dọc tiêu đề trên, sân quay tấn công lên.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 3/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/sports-telestrator/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `sports-telestrator`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
