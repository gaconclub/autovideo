# Phác thảo tải trọng kết cấu (`structural-load-sketch`)

- Nhóm: `nguyen-ly-3d` · Tên gốc: Structural Load Sketches · Khổ catalog: 9:16, 16:9 · Nhạc catalog: `editorial_pulse`
- Mô tả catalog: Vẽ tay cách tường chắn đất đứng vững dưới áp lực đất. Dùng khi: Bài giảng kỹ thuật dân dụng, ôn thi cơ học kết cấu

## Tổng quan hình ảnh
Giấy kẻ ô cyan mịn trên wash xanh biển, tiêu đề khối trắng, tường cắt qua dải đất ấm, mép cỏ xanh mỏng, cốt thép cong trên mặt cắt; mũi chân trái, đất giữ phải, datum móng cố định.

## Ngữ pháp chuyển động
6 đoạn × 4s: quay cắt lớp gọi tên thân/mũi/gót (0–4s), vẽ tam giác áp lực, hợp lực ở 1/3 chiều cao (4–8s), theo một độ sâu qua biểu đồ cắt/mô-men (8–12s), trượt cứng dọc đáy để lại nét đứt chứng (12–16s), quay quanh mũi gót nhấc (16–20s), đất đắp ngồi lên gót vẽ mô-men khôi phục (20–24s); mỗi lúc một phá hoại, nét đứt = vị trí gốc.
Nhịp chung của demo nguồn: cảnh ngắn cắt cứng/match cut, chuyển động suy từ thời gian tuyệt đối của sân khấu (seek tái lập cùng khung), easing/spring dùng thư viện motion sẵn có của engine khi mẫu hoá; giữ một vật neo/điểm sáng dẫn mắt qua cắt.

## Chữ & màu
Chữ trắng trên tờ giấy, leader kỹ thuật, phụ đề bài giảng ở chân. Đỏ áp lực ngang, vàng trọng lực, xanh lá kháng đáy. Giả thiết đất khô đồng nhất, không phụ tải; cắt ∝ u², mô-men ∝ u³.
Chữ tiếng Việt khi mẫu hoá phải qua registry đo chữ của sân khấu, nằm trong vùng an toàn, tránh vùng phụ đề dưới; font hiển thị ưu tiên Be Vietnam Pro sẵn có nếu style không bắt buộc serif/mono riêng.

## Cấu trúc cảnh
Nhận diện → tải → nội lực → trượt → lật → giải pháp: một mặt cắt không đổi, chỉ dấu vẽ thay đổi.

## Hợp chủ đề nào
khoa học đời sống; công nghệ/AI. Ngoài các chủ đề trên chỉ nên dùng khi cấu trúc cảnh ở mục trên khớp tự nhiên, tránh ép hình vào nội dung không có quan hệ nguyên nhân/quy mô/số liệu tương ứng.

## Kịch bản cần trường nào
Đầu kịch bản giữ nguyên: TÊN / PHONG CÁCH / KHỔ / GIỌNG (thêm NHẠC nếu cần, engine đã đọc). Mỗi CẢNH dùng: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, MỤC (đề xuất), CỘT.
Trường ghi "(đề xuất)" chưa có trong `engine/kich-ban.mjs` hiện tại (hiện đọc LỜI DẪN, CHỮ, HÌNH, NHÃN theo kinh/vĩ độ, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ) — cần bổ sung parser + hiệu ứng HÌNH tương ứng khi làm mẫu; các trường còn lại dùng ngay được.

## Ghi chú triển khai
Công nghệ: Canvas 2D giấy kẻ ô + mô hình bê tông quay nhẹ. Asset: mặt cắt vẽ code, biểu đồ, mũi tên lực. Độ khó 2/5.
Preset đề xuất cho mục tiêu 50 mẫu: họ mẫu `infographic`; bảng màu [nền #1D4E6B, chính #FFFFFF, nhấn #E63B2E]; chuyển động riêng: Mặt cắt tường trên giấy ô, tam giác áp lực vẽ dần, tường trượt/lật nét đứt bóng ma. Bố cục riêng: Mặt cắt chính giữa, nghiên cứu phụ dưới tiêu đề (ngang)/dưới chính (dọc).
Khả thi mẫu hoá nhanh: có — hình/chuyển động rút gọn được bằng Canvas 2D + dữ liệu kịch bản, không cần asset ngoài.

## Trạng thái sẵn sàng
Đã đọc nguồn thật; chưa có mẫu dựng riêng trong engine (hiện chỉ có ban-do-vox, chu-dong, bieu-do, nguoi-que). Khả thi mẫu hoá nhanh theo preset đề xuất bên dưới. Độ khó mẫu hoá: 2/5.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/structural-load-sketch/STYLE.md (đã tải và đọc toàn văn khi lập hồ sơ này)
- Catalog: `engine/phong-cach.json` mục `structural-load-sketch`; định dạng kịch bản: `mau/*.txt` và `engine/kich-ban.mjs`.
