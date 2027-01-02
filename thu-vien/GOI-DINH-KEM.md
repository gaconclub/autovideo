# Gói tài nguyên đính kèm — lệnh Bom 2027-01-02 09:31

Bối cảnh/đạo cụ/nhân vật mới hoặc chưa có trên tài nguyên web: tạo trên máy,
QC trên máy, đóng gói kèm mã lệnh; trên web bấm **Gửi tệp đính kèm** ở bước
Dựng phim, chọn zip, xem tên/dung lượng/SHA256/danh sách tệp/manifest, rồi
bấm Dựng phim. Web đọc gói, dùng đúng tài nguyên đó và cập nhật luôn vào thư
viện web (menu **Tài nguyên**) để lần sau dùng lại bằng mã, không đính kèm lại.

## Định dạng gói (zip, tối đa ~15MB gửi từ web)

```
manifest.json
nhan-vat/bom.png        (png/jpg/webp/gif/svg/json/js/txt/md)
boi-canh/san-dinh.png
```

`manifest.json`:

```json
{
  "nguonMay": "Wally",
  "taiNguyen": [{
    "ma": "BOM-MAU-01",
    "ten": "Bờm mẫu nguyên trạng",
    "loai": "nhan-vat",
    "phienBan": "v1-20270102",
    "moTa": "Nhân vật tạo trên máy, QC đạt",
    "cachDung": "ẢNH: thu-vien/tai-nguyen/BOM-MAU-01/v1-20270102/bom.png",
    "xemTruoc": "nhan-vat/bom.png",
    "tep": [{"duongDan": "nhan-vat/bom.png", "sha256": "<sha256 của tệp>"}]
  }]
}
```

- `loai`: `nhan-vat | boi-canh | dao-cu | trang-phuc | bieu-cam | hanh-dong | anh-canh | khac`.
- Mã lệnh tham chiếu đúng đường dẫn sau khi nạp:
  `ẢNH: thu-vien/tai-nguyen/<MA>/<phienBan>/<tên-tệp>` — engine nhúng nguyên
  file đó vào khung. **Tài nguyên đính kèm là nguồn sự thật nguyên trạng:
  web/engine không vẽ lại, không thay nhân vật khác** (tránh lỗi Bờm–Trạng
  Quỳnh web vẽ khác bản máy). Thiếu tệp/sai checksum/không đọc được thì máy
  dựng dừng và báo rõ, không fallback nhân vật generic.
- Trùng mã + trùng checksum: không nhân bản. Trùng mã, khác checksum, cùng
  phiên bản: chặn xung đột — tăng `phienBan` để tạo bản mới, không ghi đè
  lặng lẽ bản chuẩn.
- Giải nén an toàn: chặn `../`, đường dẫn tuyệt đối, loại tệp ngoài danh sách,
  >200 tệp, tệp >15MB, tổng >40MB. File `.js` chỉ lưu vào thư viện, không tự
  chạy; mã vẽ nhân vật chỉ nạp qua cơ chế họ cảnh (scene-family) trong engine
  sau khi trưởng nhóm duyệt — giới hạn này ghi rõ, không chạy code tùy tiện.
- Xem Mã Tạo của video ghi đường dẫn gói + SHA256 gói + mã tài nguyên đã nạp.

## Quy trình nhóm

Máy tạo tài nguyên mới → QC kịch bản/bối cảnh/phong cách trên máy → đóng gói
manifest + checksum + mã lệnh tham chiếu mã/đường dẫn → nút **Gửi tệp đính
kèm** trên web → web dựng + cập nhật thư viện → lần sau dùng lại bằng mã
trong menu Tài nguyên.
