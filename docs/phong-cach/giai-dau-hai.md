# Đại chiến võ đài 2.5D (`giai-dau-hai`)

- Nhóm: Mẫu tham khảo (video mẫu) · Trạng thái catalog: `da-co-mau` · Mẫu dựng: `engine/mau-canh/giai-dau-hai.mjs` · Kịch bản mẫu: `mau/giai-dau-hai.txt` (Hầu Khí đối đầu Dũng Long)
- Nguồn mẫu: https://www.facebook.com/reel/2193246737952226 (Phạm Hồng Vĩ (@phamhongviIT), đăng 2026-12-28). Chỉ phân tích kỹ thuật dựng, không sao chép hình ảnh, lời thoại hay nhân vật của video mẫu; nhân vật trong mẫu là tự tạo.

## Nâng cấp 30/12/2026 (Bom chê bản cũ quá tệ so với gốc)

Bản cũ: hai người que bé giữa nền tím trống, đấm qua lại máy móc, chữ chiêu bị thanh máu đè. Bản mới là võ đài 2.5D nhiều lớp parallax:

- **Võ đài**: giàn truss + 4 đèn spotlight quét, khán đài 4 tầng khán giả nhún nhảy/vẫy tay/flash máy ảnh, banner hai đội, dây đài sau và dây đài trước (lớp gần), sàn phối cảnh ván hội tụ + vòng tròn trung tâm + **phản chiếu đấu thủ trên sàn**, bụi sáng, tối góc.
- **Đấu thủ vẽ code chi tiết**: áo võ có vạt chéo/đai/dải bay, mặt biểu cảm (dữ, hét, nghiến răng, mắt X khi K.O., cười khi thắng), băng đầu dải bay; bên trái nhỏ nhanh có đuôi + tai khỉ, bên phải to lực có giáp vai + sừng rồng.
- **Biên đạo thật** theo chu kỳ 1,5 giây/đòn, lệch pha theo cảnh: lao vào → lấy đà → đấm/đá → bên kia trúng đòn giật người, đỡ tóe lửa xanh, hoặc né sát mặt; bóng dư tốc độ, vệt gió.
- **Hiệu ứng va chạm**: nổ sao, tia lửa, vòng xung, lõi trắng, số sát thương bay, combo, rung màn hình, zoom giật lúc trúng đòn, đấu thủ chớp trắng.
- **Thanh máu kiểu game đối kháng**: bảng tên nghiêng, máu vàng→cam→đỏ theo mức, lớp máu trắng tụt chậm, giảm đúng theo từng đòn trúng và giảm dần theo tiến trình phim; đồng hồ hiệp ở giữa.
- **Bốn beat**: `gioi-thieu` (hai đấu thủ lao vào, chữ VS slam nổ), `tap-luyen` (đấm cọc gỗ + đá bao cát, đếm combo), `dau` (biên đạo trên), `thang` (cước K.O. bay người ngã sàn, sao quay đầu, pháo giấy, chữ K.O.! slam).
- Chữ ít: CHỮ slam to rồi tắt trong ~1,25 giây, không chiếm khung.

## Kịch bản cần trường nào

Đầu kịch bản TÊN/PHONG CÁCH/KHỔ/GIỌNG (NGUỒN tuỳ chọn). Mỗi CẢNH: LỜI DẪN ngắn (cắt nhanh 3–5 giây/cảnh), CHỮ tiêu đề ngắn; THẺ hai đấu thủ "Tên | chiêu"; HÌNH gioi-thieu/tap-luyen/dau/thang. Cảnh `dau` lặp nhiều lần được, biên đạo tự đổi theo chỉ số cảnh; cảnh cuối nên là `thang` để máu tụt hết đúng lúc K.O.

## Còn kém gốc (nói thẳng)

- Nhân vật vẫn là hoạt hình phẳng vẽ code, không có độ chi tiết/đổ bóng như video gốc dựng bằng phần mềm hoạt hình; khớp tay chân còn đơn giản, một số khung chuyển thế có thể hơi cứng.
- Chưa có âm thanh đòn đánh riêng (chỉ whoosh chuyển cảnh của khung chung), chưa có chuyển động máy quay lia theo đấu thủ.
- Hai họ preset dùng chung mẫu này (`oversimplified-history-stage`, `sports-telestrator`) sẽ cũng hiện võ đài — đó là ánh xạ cũ của thư viện, không phải lỗi của mẫu này.

## Trạng thái sẵn sàng

Đã có mẫu điền kịch bản trực tiếp, qua `node engine/kiem-tra.mjs`; video mẫu Hầu Khí vs Dũng Long dựng tại máy và kiểm khung hình trực tiếp khi nâng cấp.
