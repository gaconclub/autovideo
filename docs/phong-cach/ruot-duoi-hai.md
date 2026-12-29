# Rượt đuổi hài 2D (`ruot-duoi-hai`)

- Nhóm: Mẫu tham khảo (video mẫu) · Trạng thái catalog: `da-co-mau` · Mẫu dựng: `engine/mau-canh/ruot-duoi-hai.mjs` · Kịch bản mẫu: `mau/ruot-duoi-hai.txt`
- Nguồn mẫu: https://www.facebook.com/reel/1861002211612390 (Đức Animate (@Ducanimate), đăng 2026-12-28). Đọc qua bản tóm tắt công khai của trang (Facebook connector chưa kết nối nên không lấy được file video/khung hình trực tiếp); chỉ phân tích kỹ thuật dựng, không sao chép hình ảnh, lời thoại hay nhân vật của video mẫu.

## Video mẫu dựng thế nào

Hoạt hình 2D đêm quê: hai cậu bé đi xe đạp bị chó xích đuổi, biểu cảm hoảng phóng đại, chân đạp cận cảnh, qua cầu, phanh hỏng, thêm ông lão nhập cuộc, chạy xa dần. Không phụ đề thoại; hài tình huống + hoài niệm tuổi thơ quê.

## Kỹ thuật rút ra và cách mẫu hoá

Hook gặp nạn ngay, nhịp đuổi nhanh, leo thang bằng sự cố mới (phanh hỏng, thêm nhân vật), kết chạy vào xa. Mẫu code: cảnh đêm thị sai, nhân vật + thú đuổi vẽ gốc, vệt tốc độ, dấu chấm than, chú thích gag trên thẻ mờ.

## Kịch bản cần trường nào

Đầu kịch bản TÊN/PHONG CÁCH/KHỔ/GIỌNG (NGUỒN tuỳ chọn). Mỗi CẢNH: LỜI DẪN, CHỮ chú thích gag; THẺ nhãn hai nhân vật; HÌNH bat-gap/duoi/leo-thang/ket.

## Trạng thái sẵn sàng

Đã có mẫu điền kịch bản trực tiếp, qua `node engine/kiem-tra.mjs`. Nội dung ví dụ trong `mau/ruot-duoi-hai.txt` là tự viết; số liệu thật khi đăng phải thay bằng nguồn kiểm chứng.
