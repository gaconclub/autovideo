# Tiểu luận mực đơn sắc điểm đỏ (`dayone-docu-essay`)

- Tên gốc: Monochrome Ink & Crimson Essay · Nhóm: dieu-tra · Số catalog: 48 · Benchmark: @dayonefilmsofficial (200K) · Nhạc catalog: docu_drone
- Mô tả catalog: Nét vẽ xám lạnh với một điểm đỏ duy nhất cho bài luận cá nhân sâu lắng. Dùng khi: Tiểu luận về sự chú ý và giấc ngủ, chi phí ẩn.

## Tổng quan hình ảnh
Mặt cắt ngang căn phòng một đường sàn mảnh; tường #0C0C0C, bóng #040404, nét xám #646470, chăn #2B2C3E, nhân vật ngà #DFDECD, đỏ duy nhất #CF2D32.

## Ngữ pháp chuyển động
5 cảnh/24 giây chậm, ít chuyển động: bóng nghiêng vào, pin tụt 7% → ánh sáng chạy trên dây sạc, bóng 100%/người 0% → bút gạch giá viết FREE, ngòi nhấc giữa nét → với tay úp điện thoại lúc 2:07 → kéo rộng bình minh 6:59. Mắt nhìn trước tay.

## Chữ & màu
Chữ chú thích từng câu ngắn, baseline hơi lệch như viết tay; đồng hồ 7 đoạn. Đỏ chỉ cho mắt bóng, số và dây sạc.
Bảng màu preset [nền, chính, nhấn]: #0C0C0C, #DFDECD, #CF2D32.

## Cấu trúc cảnh
Mệt mỏi/bị hút → trao đổi năng lượng → ẩn dụ giá trị → hành động nhỏ đổi chiều → bình minh hồi phục.

## Hợp chủ đề nào
khoa học đời sống; ngoài 5 chủ đề: tiểu luận chú ý/giấc ngủ.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, SỐ, ĐỀ XUẤT: TRÍCH (câu thì thầm).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D (nét mực) + đường cong Three.js phụ. Toàn bộ nét vẽ Canvas 2D, hạt grain cố định; nhân vật bóng đơn giản tái dùng được. Độ khó 2/5.
Preset đề xuất: họ mẫu `nguoi-que`; chuyển động riêng: Nét mực tối giản, một điểm đỏ di chuyển theo vật thể chú ý, chuyển động chậm và ít, giữ lâu. Bố cục riêng: Nhân vật/phòng trải ngang theo đường sàn; 9:16 nâng cửa sổ, dây sạc chạy dọc.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/dayone-docu-essay/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 48); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
