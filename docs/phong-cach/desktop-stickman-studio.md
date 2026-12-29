# Người que trên màn hình máy tính (`desktop-stickman-studio`)

- Nhóm: `tu-duy-tam-ly` · Tên gốc: Desktop Stickman Animation · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Người que tương tác với con trỏ và cửa sổ phần mềm như sân khấu. Dùng khi: Hài thể chất không lời, demo phần mềm sáng tạo

## Tổng quan hình ảnh
Đầu tròn không mặt, sống lưng nghiêng/chân trồng/khăn turquoise trễ nhịp cho thái độ người chạy cam; mặt vẽ nhạt + editor mực tối chung wallpaper núi hoàng hôn, xanh điện chỉ cho hình học chọn, handles góc lặp lại ở tù/công cụ/bắt cuối.

## Ngữ pháp chuyển động
6 đoạn: con trỏ ép nhân vật hộp vỡ (0–3s), né quệt chạy bắt mép cửa sổ (3–7s), icon marquee tuột ra nở bắt click sau (7–12s), nhảy vào editor (12–15s), con trỏ lao, đỡ đòn đóng hộp chọn quanh nó (15–20s), thu nhỏ con trỏ hoà bình (20–24s); mỗi đòn lõi trắng vòng lan + mảnh vỡ, silhouette settle trước động tác sau.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Chữ chỉ trong chrome cửa sổ + code chạy được; không thoại, click/impact cue sự kiện.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Truy đuổi đổi vai kiểm soát: bị chọn → trộm công cụ → chọn ngược → hoà: một vật neo hộp chọn.

## Hợp chủ đề nào
công nghệ/AI; khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, THẺ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas 2D nhân vật que + cửa sổ phần mềm/con trỏ. Asset: rig người que pose, cửa sổ/toolbar/code vẽ code, con trỏ. Độ khó 3/5 (diễn pose).
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `nguoi-que`; bảng màu [nền #F5EFE4, chính #E67E22, nhấn #1E6BFF]; chuyển động riêng: Người que chạy/nhảy giữa hai cửa sổ, hộp chọn xanh đóng/mở, con trỏ đuổi. Bố cục riêng: Ngang chạy qua khe cửa sổ; dọc editor trên, nhảy cung cao.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 3/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/desktop-stickman-studio/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `desktop-stickman-studio`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
