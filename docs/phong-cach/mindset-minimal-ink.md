# Tiểu luận tư duy mực tối giản (`mindset-minimal-ink`)

- Nhóm: `tu-duy-tam-ly` · Tên gốc: Minimal Ink Mindset Essays · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `minimal_pad`
- Mô tả catalog: Nét mực tối giản kể chuyện chú ý, thói quen và tâm lý thường ngày. Dùng khi: Giải thích chú ý và thói quen, truyện tâm lý đời thường

## Tổng quan hình ảnh
Trường than phẳng, nét trắng ấm đầu tròn trên grain giấy cố định, contour dài hơi wobble; san hô chỉ cho gián đoạn + quyết định giải quyết, mang sang route + ruy băng sách; sách/chuông/người đọc nhận diện mọi quy mô.

## Ngữ pháp chuyển động
6 đoạn: điện thoại rung cạnh sách mở mất dòng (0–3,6s), cận mặt bối rối tin nhắn qua trước/sau (3,6–7,5s), chuông đáp đối diện sách cân nghiêng đĩa settle (7,5–11,6s), tắt tiếng gạch đỏ cắt dấu rung (11,6–15,8s), vẽ mê cung xoá tường kéo route thẳng về sách (15,8–20,1s), trở lại bàn mắt theo chữ lật trang yên (20,1–24s); camera nhỏ đủ thấy ánh mắt đổi, mày/đầu/tay kể chuyện không cần phụ đề.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Hoa marker lớn không đều + sans yên setup + serif nghiêng reply; mỗi ý một mảng than trống riêng.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Gián đoạn → hệ quả → cân nhắc → hành động trừ → đường thẳng hoá → yên tĩnh trở lại cùng khung đầu.

## Hợp chủ đề nào
khoa học đời sống; kinh tế/tài chính. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, THẺ.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas 2D nét mực, grain giấy cố định. Asset: nhân vật/sách/điện thoại/chuông/mê cung nét vẽ code. Độ khó 2/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `nguoi-que`; bảng màu [nền #2B2B2E, chính #F5EFE4, nhấn #FF6B57]; chuyển động riêng: Nét mực trắng vẽ dần, một điểm san hô, mê cung xoá tường thành đường thẳng. Bố cục riêng: Hình và chữ cạnh nhau (ngang); dọc chữ dưới, mê cung dựng dưới→trên.
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 2/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/mindset-minimal-ink/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `mindset-minimal-ink`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
