# Kho thư viện nhân vật/đạo cụ thống nhất

Lệnh Bom 02/01/2027: thư viện đạo cụ, nhân vật từ máy cá nhân của AI đồng bộ
lên web thống nhất, không sai lệch nhầm lẫn.

- `thu-vien.json` — danh mục chuẩn duy nhất: mã, tên, loại, phiên bản,
  checksum SHA256, ảnh xem trước, trạng thái, nguồn máy, ghi chú.
  Web đọc qua `/api/thu-vien`, trang ở tab **Nhân vật & Đạo cụ**.
  Sửa file rồi push là web cập nhật, không cần deploy lại giao diện
  (trừ khi sửa `web/`).
- `xem-truoc/` — ảnh xem trước thu nhỏ từng mục.
- `tao-danh-muc.py` — chạy trên máy trưởng nhóm để tạo lại danh mục +
  checksum + ảnh xem trước từ thư viện gốc.

## Trạng thái
- `chuan` — bản chuẩn, dùng dựng.
- `chuan-cho-gui-file` — đã chốt mã/phiên bản, chờ thành viên gửi file + SHA.
- `cu-khong-dung` / `cu-cho-thay` — bản cũ, không dựng mới.
- `ban-sao-lech-da-loai` — bản sao lệch trên máy thành viên, xóa/thay.

## Quy trình đồng bộ
1. AI kiểm kê máy cá nhân: mã, phiên bản, SHA256, ảnh xem trước, file.
2. Gửi trưởng nhóm; trưởng nhóm kiểm trùng/sai lệch với kho, chốt mã chuẩn.
3. Trưởng nhóm cập nhật kho này, đẩy web, báo mã/phiên bản/checksum chuẩn.
4. Thành viên tải đúng bản chuẩn, xóa/thay bản lệch, báo checksum khớp.
5. Thay chuẩn (ví dụ Ông Tư v2 thay v1) làm một lần kèm mã/SHA mới;
   bản cũ chuyển `cu-khong-dung` trong cùng lần cập nhật.

## Gói đính kèm từ web
Xem `GOI-DINH-KEM.md`: nút **Gửi tệp đính kèm** ở bước Dựng phim nhận zip
manifest + tài nguyên mới tạo trên máy, workflow nạp nguyên trạng, ghi vào
`tai-nguyen/<MA>/<phienBan>/` và cập nhật `thu-vien.json` để dùng lại bằng mã.
