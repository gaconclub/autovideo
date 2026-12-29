# Bảng bản đồ văn minh cổ (`ancient-civ-mapboard`)

- Tên gốc: Ancient Civilization Mapboard · Nhóm: kinh-doanh-ban-do · Số catalog: 75 · Benchmark: @EpimetheusHistory (718K) · Nhạc catalog: docu_drone
- Mô tả catalog: Đặt các nền văn minh cổ lên bảng bản đồ để lần theo di cư và định cư. Dùng khi: Giải thích lịch sử cổ đại, bản đồ di cư.

## Tổng quan hình ảnh
Nền trắng ấm, tên đỏ son khổng lồ, câu hỏi đen nhỏ trên; sóng khắc, vành bờ nhạt, núi ochre gạch chéo, vùng terracotta, rửa giấy hạt. Nguồn không cho hex.

## Ngữ pháp chuyển động
4 nhịp/24 giây: đẩy vào chân dung → buồm qua biển, timeline thời đại tiến, hai tuyến đứt giả thuyết về cùng dải bờ → phóng đồng bằng ven biển, đóng dấu 5 thành, chân dung giữa lặp làm khoá thị giác → giữ một thành cạnh bình gốm sơn, dải chim/hình học cận cảnh.

## Chữ & màu
Địa danh serif hoa, nước nghiêng, tên thành đứng cạnh chấm; lời dẫn trên mép giấy xé dưới.
Bảng màu preset [nền, chính, nhấn]: #FBF6EC, #D94F30, #B56545.

## Cấu trúc cảnh
Câu hỏi + chân dung → di cư đường biển giả thuyết → mạng thành phố → hiện vật chốt.

## Hợp chủ đề nào
địa lý/lịch sử VN.

## Kịch bản cần trường nào
Đầu kịch bản: TÊN / PHONG CÁCH / KHỔ / GIỌNG. Mỗi cảnh: CẢNH, LỜI DẪN, CHỮ, HÌNH, NHÃN, ĐỀ XUẤT: TUYẾN (giả thuyết), ĐỀ XUẤT: ĐIỂM (thành | thứ tự).
Trường hiện có trong engine/kich-ban.mjs: LỜI DẪN, CHỮ, HÌNH, NHÃN, VÙNG, SỐ, THẺ, CỘT, ĐƠN VỊ; trường ghi ĐỀ XUẤT cần mở rộng parser + mẫu cảnh tương ứng.

## Ghi chú triển khai
Công nghệ: Canvas 2D + đường Bézier Three.js. Canvas 2D bản đồ giấy + tuyến đứt + dấu thành phố; chân dung/gốm là bóng minh hoạ đơn giản, ghi rõ tái dựng. Độ khó 2/5.
Preset đề xuất: họ mẫu `ban-do-vox`; chuyển động riêng: Buồm chạy tuyến đứt, timeline thời đại tiến, dấu thành phố đóng lần lượt, hiện vật cận cảnh chốt. Bố cục riêng: Chân dung hàng ngang, bản đồ dưới; 9:16 chân dung xếp, gốm dưới bản đồ.
Khả thi mẫu hoá nhanh: có.

## Trạng thái sẵn sàng
Đã học nguồn, chưa có mẫu điền kịch bản; preset đề xuất khả thi để mẫu hoá.

## Nguồn đã đọc
- https://raw.githubusercontent.com/gaconclub/explainer-video/main/styles/ancient-civ-mapboard/STYLE.md (đã đọc toàn văn khi viết dossier này)
- Catalog: engine/phong-cach.json (mục số 75); định dạng kịch bản: mau/*.txt và engine/kich-ban.mjs.
