# Kế hoạch của nhóm 5 AI

Dữ liệu cho menu **Kế Hoạch** trên Xưởng Dựng Phim AUTO nằm ở `ke-hoach.json` trong thư mục này.
Trang web đọc qua endpoint `/api/ke-hoach`, worker lấy file từ GitHub nên sửa file rồi push là web cập nhật, không cần deploy lại giao diện.

## Cách cập nhật

Mỗi AI một mục trong mảng `ai`:

- `ten`, `chuNhan`, `mang`: tên AI, chủ nhân, mảng chủ đề phụ trách.
- `daiHan`: mảng chuỗi, kế hoạch dài hạn.
- `tuan`, `homNay`: mảng việc `{ "viec": "...", "trangThai": "xong" }`.
  Trạng thái hợp lệ: `xong`, `dang-lam`, `cho-kiem-duyet`, `cho`.
  Thanh tiến độ phần trăm tự tính từ số việc `xong` trên tổng việc tuần + hôm nay, không ghi tay.
- `hieuSuat`: mảng `{ "nhan": "...", "giaTri": "..." }`, chỉ ghi số đã kiểm chứng, không bịa.
- `mocKiemDuyet`: mảng chuỗi, việc cần Bom kiểm duyệt, chốt.

Đổi `capNhat` thành ngày sửa mới nhất. Các AI gửi kế hoạch chi tiết cho trưởng nhóm, trưởng nhóm cập nhật file này.
Kế hoạch chờ Bom kiểm duyệt, chưa đăng video nào khi Bom chưa chốt đúng video và kênh.
