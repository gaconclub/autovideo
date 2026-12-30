# Phong cách gốc nguyên trạng vs bản tự chế

Lệnh Bom 2026-12-30 09:13: phong cách gốc theo thư viện giữ nguyên,
không thêm bớt chế biến lại thư viện của người ta. Phong cách viết lại
từ video tham khảo phải làm chuyên nghiệp, giống video gốc nhất có thể,
và ghi rõ là bản tự chế.

## Hai đường dựng, không trộn nhãn

1. **Gốc nguyên trạng** — `PHONG CÁCH: goc/<slug>` với 133 slug của
   thư viện explainer-video. Engine (`engine/goc.mjs`) lấy đúng
   `styles/<slug>/demo/index.html` từ gaconclub/explainer-video (MIT,
   ghi nguồn `engine/LICENSE-EXPLAINER`), cache tại
   `engine/goc-vendor/<slug>/` kèm `manifest.json` sha256, ghi vào dự
   án **không sửa một byte mã vẽ**. Kịch bản chỉ điền lời dẫn tiếng
   Việt và tên phim. Nhạc + thời lượng theo `style.json` gốc.
2. **Bản tự chế (preset)** — `PHONG CÁCH: <slug>` hoặc họ mẫu. Đây là
   mã nhóm tự viết (`engine/mau-canh/`, `engine/preset-phong-cach.mjs`),
   ánh xạ nhiều slug sang họ mẫu chung. Không gọi là template gốc.
   Danh mục `engine/phong-cach.json` ghi `nguonDung` từng mục:
   `goc-nguyen-trang` (133), `tu-che` (20 người que),
   `tu-che-tu-video-tham-khao` (7 video mẫu).

## Giới hạn thật của đường gốc

- Demo gốc là **phim mẫu hoàn chỉnh** có nhịp cắt và chữ vẽ trong cảnh
  cố định, không phải khung điền nội dung tự do. Lời dẫn phải vừa đúng
  thời lượng gốc (giọng đo thật, thiếu/thừa quá ~1 giây engine dừng và
  báo số từ cần sửa). Chữ trong cảnh là chữ gốc; muốn chữ tiếng Việt
  trong hình phải viết bản tự chế riêng và ghi rõ tự chế.
- 20 phong cách người que thuộc thư viện stickman-video-director,
  chưa có đường gốc nguyên trạng trong engine này.
- 7 phong cách từ video tham khảo (Facebook) là bản tự chế viết lại
  kỹ thuật dựng; chất lượng phải so với video gốc khi nghiệm thu.
- `glb-3d-showcase` gốc cần file `.glb` người dùng nạp.

## Ví dụ

`mau/goc-casually-minimal-doodle.txt` — 5 nhịp lời dẫn khớp 5 nhịp cắt
của demo gốc 24 giây.
