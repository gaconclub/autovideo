# Chữ lưới Thụy Sĩ (`swiss-kinetic`)

- Nhóm: `dien-anh` · Tên gốc: Swiss Grid Typography · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Chữ chạy trên lưới Thụy Sĩ nghiêm ngặt như tuyên ngôn thiết kế. Dùng khi: Hệ thiết kế và tuyên ngôn chữ, kiến trúc, nhận diện thương hiệu

## Tổng quan hình ảnh
Giấy triển lãm ấm #F4F1EA sợi giấy, mực #0D0D0D, cam quốc tế #FF3B00, cobalt Zurich #2563EB, đá drafting #78716C hairline lưới 12/6 cột; cấm nền tối/glass bo tròn/neon mờ.

## Ngữ pháp chuyển động
4 hồi × 5s (20s): số 01 khổng lồ cắt cúp slab snap, 'khách quan/thị giác/trật tự' (0–5s), ba băng chữ counter-glide trong slab đen/cam/cobalt (5–10s), ma trận tỉ lệ 80% tín hiệu vòng vàng 1:1,618 vs cột mực 20% (10–15s), thanh nghiêng −45° bề rộng 1:2:3:5:8 nhịp cạnh 'hình thức tuân nhịp' (15–20s); chuyển shutter lưỡi máy in góc.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Grotesk Inter/Helvetica 900 tracking −3→−5px flush-left; folio/spec mono hoa; caption thanh đen tab cam; số cắt cúp + folio decorative, giãn dòng ≥1,55×, maxWidth mọi drawText.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Mỗi hồi một luận điểm hình thức: lưới → băng chữ → tỉ lệ số → nhịp chéo.

## Hợp chủ đề nào
kinh tế/tài chính; công nghệ/AI; số liệu gây sốc; khoa học đời sống. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, THẺ, SỐ, CỘT.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas 2D lưới cột + giấy sợi, chữ grotesk. Asset: lưới, slab, vòng tỉ lệ, thanh harmonic vẽ code; font hệ thống. Độ khó 2/5, dễ nhất nhóm điện ảnh.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `chu-dong`; bảng màu [nền #F4F1EA, chính #0D0D0D, nhấn #FF3B00]; chuyển động riêng: Khối màu snap lưới, băng chữ trượt ngược, vòng tỉ lệ nở, thanh chéo nhịp. Bố cục riêng: Ngang 12 cột chữ trái hình phải; dọc 6 cột khối trên tiêu đề flush-left.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 2/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/swiss-kinetic/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `swiss-kinetic`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
