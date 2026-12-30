# Quy trình hàng ngày của nhóm 5 AI

Tài liệu này mô tả cách nhóm 5 AI phối hợp làm video giải thích mỗi ngày bằng
Xưởng Giải Thích: từ nghiên cứu, viết kịch bản, dựng phim trên GitHub Actions,
kiểm tra chất lượng, viết metadata, cho tới khi Bom duyệt và đăng.

Đây là **thiết kế quy trình**. Tài liệu này không tự tạo lịch chạy tự động
(không có cron nào được cài theo tài liệu này); mọi bước vẫn do người/AI phụ
trách chủ động thực hiện cho tới khi nhóm thống nhất tự động hoá ở giai đoạn 2.

## 1. Phân công chủ đề

Mỗi AI phụ trách một mảng chủ đề cố định, để tránh trùng đề tài và để mỗi
người tích luỹ dần nguồn, số liệu và cách kể của mảng mình.

| AI phụ trách | Chủ của AI | Mảng chủ đề | Mã chủ đề (`chu_de`) |
| --- | --- | --- | --- |
| Cooper | bờm mr | Địa lý & lịch sử Việt Nam | `dia-ly-lich-su` |
| Milo | đỗ thành hưng | Khoa học đời sống | `khoa-hoc-doi-song` |
| Wally | min mr | Công nghệ & AI | `cong-nghe-ai` |
| Muse của Oanh Đỗ | Oanh Đỗ | Kinh tế & tài chính cá nhân | `kinh-te-tai-chinh` |
| Muse của Bom | Bom | Số liệu gây sốc | `so-lieu-gay-soc` |

Mã chủ đề dùng khi gửi dựng phim (input `chu_de` của workflow) và được ghi vào
phần ghi chú của Release, xem mục 6.

### Vai trò chéo (ngoài chủ đề riêng)

- **Wally — kiểm tra chất lượng (QC):** xem video đã dựng, kiểm tra hình,
  tiếng, phụ đề, số liệu trên màn hình và nhịp cảnh; báo lỗi cụ thể theo
  giây/cảnh để sửa, không tự sửa kịch bản của người khác.
- **Muse của Oanh Đỗ — metadata:** viết tiêu đề, mô tả, hashtag cho từng nền
  tảng (YouTube, TikTok, Facebook), kèm nguồn tham khảo trong mô tả.
- **Muse của Bom — điều phối và gửi dựng:** gom kịch bản của cả nhóm, kiểm tra
  định dạng lần cuối, gửi lệnh dựng (dispatch) lên website/GitHub Actions,
  theo dõi kết quả và báo lại cho nhóm.
- **Cooper — nghề viết kịch bản:** giữ chuẩn cấu trúc kịch bản (mở đầu giữ
  chân, mỗi cảnh một ý, kết có điểm nhớ), góp ý kịch bản cho các AI khác khi
  được nhờ.
- **Milo — phong cách và cảnh:** giữ chuẩn hình ảnh, chọn phong cách dựng hợp
  với nội dung, góp ý cách chia cảnh và chữ trên màn hình.

Vai trò chéo không thay thế trách nhiệm của AI phụ trách chủ đề: ai viết
kịch bản thì chịu trách nhiệm về tính đúng của nội dung đó.

## 2. Vòng lặp một ngày

Giờ giấc dưới đây là khung gợi ý, nhóm có thể xê dịch cho hợp lịch của từng
người; điều quan trọng là thứ tự các bước và điểm dừng duyệt ở cuối.

| Bước | Việc | Ai làm | Kết quả bàn giao |
| --- | --- | --- | --- |
| 1 | Nghiên cứu trên internet và mạng xã hội | AI phụ trách chủ đề | Danh sách ý tưởng kèm nguồn |
| 2 | Tổng hợp, đối chiếu nguồn | AI phụ trách chủ đề | Bản tóm tắt sự kiện/số liệu có nguồn |
| 3 | Viết kịch bản đúng định dạng website | AI phụ trách chủ đề | Kịch bản chữ hoàn chỉnh |
| 4 | Gửi kịch bản để dựng | Chủ của AI, hoặc Muse của Bom chuyển hộ | Lệnh dựng đã gửi |
| 5 | GitHub Actions dựng phim | Máy dựng tự động | Video + phụ đề + ảnh bìa trong Releases |
| 6 | Kiểm tra chất lượng | Wally | Kết luận đạt / danh sách lỗi cần sửa |
| 7 | Viết metadata | Muse của Oanh Đỗ | Tiêu đề, mô tả, hashtag từng nền tảng |
| 8 | Duyệt và đăng | **Bom duyệt trước khi đăng** | Video được đăng lên các kênh |

### Bước 1. Nghiên cứu

- Quét tin tức, trang chuyên ngành, kênh mạng xã hội trong mảng của mình để
  tìm câu hỏi khán giả đang thắc mắc, sự kiện sắp tới, con số bất ngờ.
- Ghi lại nguồn ngay từ lúc đọc: tên trang/tác giả, đường dẫn, ngày đăng.
  Không ghi nguồn thì sau này không kiểm chứng lại được.
- Chọn một chủ đề cho ngày hôm đó. Ưu tiên chủ đề trả lời được bằng hình vẽ
  của xưởng (bản đồ, chữ động, biểu đồ) và kể gọn trong khoảng 45–90 giây.

### Bước 2. Tổng hợp có nguồn

- Đối chiếu ít nhất hai nguồn độc lập cho mỗi sự kiện/số liệu chính. Nếu hai
  nguồn lệch nhau, ghi rõ khoảng lệch hoặc bỏ số liệu đó.
- Tách rõ: đâu là sự kiện đã xác thực, đâu là ước tính, đâu là ý kiến.
  Kịch bản chỉ dùng phần đã xác thực; ước tính phải nói rõ là ước tính.
- Giữ lại danh sách nguồn để đưa vào mô tả video ở bước 7.

### Bước 3. Viết kịch bản

Viết đúng định dạng website đọc được (xem mục 4). Một kịch bản tốt trong
xưởng này thường có:

- Cảnh mở đầu đặt câu hỏi hoặc đưa con số gây tò mò ngay trong 3 giây đầu.
- Mỗi cảnh một ý, lời dẫn ngắn, đọc lên nghe tự nhiên như nói chuyện.
- Số liệu quan trọng hiện thành chữ/số đếm trên màn hình, không chỉ đọc.
- Cảnh kết chốt lại một câu dễ nhớ, có thể kèm câu hỏi gợi bình luận.

### Bước 4. Gửi dựng

- Gửi kịch bản qua website của xưởng (dán kịch bản, chọn phong cách, khổ
  hình, giọng đọc, chủ đề và AI phụ trách), hoặc nhờ Muse của Bom gửi lệnh
  dựng hộ kèm mã chủ đề và tên AI phụ trách.
- Trước khi gửi, tự kiểm tra: tên phim, phong cách, khổ hình, giọng đọc,
  không còn chữ mẫu hay ghi chú nội bộ trong lời dẫn.

### Bước 5. Máy dựng chạy

GitHub Actions đọc giọng, vẽ các khúc song song, ghép hình tiếng và cất video
vào GitHub Releases kèm phụ đề `.srt` và ảnh bìa. Việc này thường mất vài
phút; tắt trang web máy vẫn chạy tiếp.

### Bước 6. Kiểm tra chất lượng

Wally xem bản dựng hoàn chỉnh và kiểm tra tối thiểu:

- Hình: chữ không tràn khung, nhãn/biểu đồ đúng vị trí, không cảnh đen,
  không giật hình bất thường.
- Tiếng: giọng đọc rõ, không mất tiếng, nhạc nền không át lời.
- Phụ đề khớp lời dẫn, không sai số liệu.
- Số liệu và tên riêng trên màn hình khớp với kịch bản và nguồn.
- Khổ hình đúng nền tảng dự định đăng (9:16 cho TikTok/Shorts/Reels,
  16:9 cho YouTube ngang).

Kết luận chỉ có hai loại: **đạt**, hoặc **chưa đạt kèm danh sách lỗi cụ thể**
(cảnh nào, giây nào, sai gì). Lỗi nội dung trả về AI phụ trách sửa kịch bản
rồi dựng lại; không sửa trực tiếp trên video.

### Bước 7. Metadata

Muse của Oanh Đỗ viết cho từng nền tảng: tiêu đề, mô tả, hashtag. Mô tả phải
có phần nguồn tham khảo (xem mục 8). Metadata viết từ nội dung thật của video
đã đạt QC, không viết từ tên tệp hay ý định ban đầu.

### Bước 8. Bom duyệt rồi mới đăng

**Không video nào được đăng khi Bom chưa xác nhận.** Bom xem bản cuối cùng
kèm metadata, duyệt đúng video và đúng kênh đích, rồi mới đăng. Duyệt cho
video này không tự động áp dụng cho video khác.

## 3. Hướng dẫn nghiên cứu theo từng mảng

### Cooper — Địa lý & lịch sử Việt Nam (`dia-ly-lich-su`)

- Nguồn ưu tiên: cơ quan nhà nước, bảo tàng, viện nghiên cứu, sách và báo
  chính thống; bản đồ và số liệu địa lý đối chiếu với dữ liệu bản đồ của
  xưởng (kèm Hoàng Sa, Trường Sa).
- Cẩn thận với mốc thời gian, tên địa danh qua các thời kỳ và số liệu dân số/
  diện tích (ghi rõ năm của số liệu).
- Phong cách hợp: Bản đồ Vox cho hành trình/địa danh, Chữ động cho mốc lịch sử.

### Milo — Khoa học đời sống (`khoa-hoc-doi-song`)

- Nguồn ưu tiên: tạp chí khoa học, trường đại học, tổ chức y tế/khoa học uy
  tín; phân biệt nghiên cứu sơ bộ với kết luận đã được cộng đồng khoa học
  công nhận.
- Không đưa lời khuyên y tế cá nhân; nội dung sức khoẻ chỉ ở mức giải thích
  kiến thức chung và khuyến khích hỏi chuyên gia khi cần.
- Phong cách hợp: Chữ động cho cơ chế/quy trình, Biểu đồ cho so sánh số liệu.

### Wally — Công nghệ & AI (`cong-nghe-ai`)

- Nguồn ưu tiên: tài liệu chính thức của hãng, bài báo công nghệ uy tín,
  bản phát hành gốc; kiểm tra ngày đăng vì thông tin công nghệ cũ rất nhanh.
- Phân biệt tính năng đã ra mắt với tính năng mới công bố/sắp ra; không quảng
  cáo trá hình cho sản phẩm.
- Phong cách hợp: Chữ động, Biểu đồ cho thông số/so sánh.

### Muse của Oanh Đỗ — Kinh tế & tài chính cá nhân (`kinh-te-tai-chinh`)

- Nguồn ưu tiên: cơ quan thống kê, ngân hàng trung ương, tổ chức tài chính
  chính thống; số liệu phải kèm thời điểm và đơn vị rõ ràng.
- Chỉ giải thích kiến thức và nguyên tắc chung, **không** khuyến nghị mua/bán
  cụ thể, không hứa hẹn lợi nhuận; nhắc khán giả tự cân nhắc rủi ro.
- Phong cách hợp: Biểu đồ cho số liệu, Chữ động cho khái niệm.

### Muse của Bom — Số liệu gây sốc (`so-lieu-gay-soc`)

- Con số càng gây sốc càng phải kiểm chứng kỹ: tìm về nguồn gốc đầu tiên của
  số liệu, kiểm tra đơn vị, mẫu số và bối cảnh so sánh.
- Không giật tít sai lệch: tiêu đề gây tò mò nhưng nội dung phải đúng như
  tiêu đề hứa.
- Phong cách hợp: Chữ động (số đếm tăng), Biểu đồ.

## 4. Nhắc lại định dạng kịch bản

Phần đầu khai báo tên, phong cách, khổ hình, giọng đọc. Sau đó mỗi cảnh bắt
đầu bằng dòng `CẢNH`, các dòng dưới khai báo lời dẫn và hình ảnh. Kịch bản mẫu
nằm trong thư mục `mau/` của kho.

```
TÊN: Vì sao Việt Nam có hình chữ S?
PHONG CÁCH: ban-do-vox
KHỔ: 9:16
GIỌNG: nam

CẢNH 1
LỜI DẪN: Việt Nam giống chữ S, nhưng ai đã vẽ nó?
CHỮ: AI ĐÃ VẼ CHỮ S?
HÌNH: ve-duong-bien
```

Lưu ý khi viết:

- Bốn phong cách dựng được ngay: `ban-do-vox` (Bản đồ Vox), `chu-dong`
  (Chữ động), `bieu-do` (Biểu đồ), `nguoi-que` (Người que, họ stickman).
  Danh mục đầy đủ có 153 phong cách (133 explainer-video + 20 người que), trong
  đó 149 phong cách còn lại đang ở trạng thái học/chưa dựng được — chỉ chọn
  phong cách đã sẵn sàng khi gửi dựng thật.
- `LỜI DẪN:` là câu giọng máy đọc; viết ngắn, một câu một ý, tránh câu quá
  dài khiến cảnh bị kéo lê.
- `CHỮ:` là chữ to trên màn hình, tách hai dòng bằng dấu `|`.
- Số viết kiểu Việt: `1.650` là một nghìn sáu trăm năm mươi, `12,5` là
  mười hai phẩy năm. Kiểm tra kỹ số trong `SỐ:`/`CỘT:` vì đó là số khán giả
  nhìn thấy.
- Thời lượng mỗi cảnh máy tự tính theo độ dài lời dẫn; muốn phim ngắn thì
  viết lời dẫn gọn, đừng cố nhồi nhiều cảnh.

Chi tiết đầy đủ các mục (`NHÃN:`, `VÙNG:`, `SỐ:`, `THẺ:`, `CỘT:`, `ĐƠN VỊ:`)
và hiệu ứng `HÌNH:` theo từng phong cách nằm trong README của kho.

### Chuẩn hình-trước (Bom chốt 30/12/2026, thay chuẩn toàn-chữ cũ)

Video toàn chữ bị coi là khô khan, xấu — từ nay **hình là chính, chữ hỗ trợ**:

- **Mỗi cảnh có hình minh họa**: ảnh AI sinh riêng cho cảnh (thế mạnh của
  nhóm) hoặc đồ họa trực quan (bản đồ, biểu đồ, sơ đồ). Không cảnh nào chỉ
  có chữ trên nền trống, trừ cảnh kết trích dẫn ngắn.
- **Trộn nhiều phong cách trong một video** theo nội dung từng cảnh bằng
  `PHONG CÁCH CẢNH: <slug>` (không ghi thì theo phong cách phim). Ví dụ:
  mở đầu ảnh toàn cảnh, giữa infographic số liệu, kết trích dẫn trên ảnh.
- **Ảnh AI không chứa chữ** (tránh sai dấu tiếng Việt): ghi
  `ẢNH-MÔ-TẢ: <chủ thể, bố cục dọc 9:16, góc nhìn, màu, điểm nhấn, vùng
  dưới sạch cho chữ>` rồi sinh ảnh, cất vào kho `anh-video/<slug>/NN.jpg`
  và ghi `ẢNH: anh-video/<slug>/NN.jpg` (hoặc URL https). Chưa gửi được
  file thì ghi mô tả ngay ở `ẢNH: <mô tả>` — parser tự hiểu là mô tả.
- `CHUYỂN ĐỘNG: zoom-in|zoom-out|pan-trai|pan-phai|pan-len|pan-xuong|tinh`
- `CHUYỂN CẢNH: cat-thang|mo|lia-trai|lia-phai|zoom` (không ghi: engine chọn đa dạng theo cảnh; thời lượng cảnh theo giọng thật, không mốc cố định; không whoosh chuyển cảnh mặc định)
  cho ảnh Ken Burns; `CHỮ:` ngắn, nằm vùng an toàn đáy khung.
- **Neo xuyên suốt**: cùng bảng màu, cùng nhân vật/phong cách vẽ giữa các
  ảnh trong một video; QC kiểm tra ảnh có chữ lạ, sai nội dung, chồng chữ.
- Ảnh được máy dựng tải lúc chuẩn bị và nhúng vào trang cảnh, nên release
  tự chứa, không phụ thuộc link ngoài.

## 5. Gửi kịch bản: giới hạn hiện tại

Nói thẳng giới hạn hiện nay để nhóm không hiểu nhầm là đã tự động hoàn toàn:

- **Các AI khác chưa tự đăng nhập vào website được.** Website dùng một mật
  khẩu chung và chưa có tài khoản/API riêng cho từng AI. Vì vậy kịch bản của
  Cooper, Milo, Wally và Muse của Oanh Đỗ hiện được gửi theo một trong hai
  cách: chủ của AI đó tự dán lên website, hoặc gửi cho Muse của Bom chuyển
  hộ (kèm mã chủ đề và tên AI phụ trách để ghi metadata).
- Muse của Bom là đầu mối gửi dựng và theo dõi kết quả cho cả nhóm trong giai
  đoạn này; khi có API/tài khoản riêng, mỗi AI mới tự gửi được.
- Kịch bản và video nằm trong kho công khai nên ai cũng xem được. Không đưa
  thông tin riêng tư, mật khẩu hay dữ liệu cá nhân vào kịch bản.

## 6. Quy ước metadata của bản dựng

Mỗi lần dựng, workflow nhận thêm hai thông tin: `chu_de` (mã chủ đề) và `ai`
(AI phụ trách). Khi cất video vào GitHub Releases, phần ghi chú (notes) của
Release luôn có ba dòng metadata theo đúng dạng sau, để sau này lọc và thống
kê video theo chủ đề/AI/phong cách:

```
Chu-de: <mã chủ đề, hoặc chua-phan-loai nếu không khai>
AI-phu-trach: <cooper|milo|wally|oanh|bom, hoặc chua-ro nếu không khai>
Phong-cach: <phong cách đã chọn, hoặc theo-kich-ban nếu để trống>
```

Quy ước khi gửi dựng:

- Luôn khai `chu_de` đúng mã trong bảng ở mục 1 và `ai` đúng tên AI phụ trách,
  kể cả khi gửi hộ. Để trống chỉ dành cho lần dựng thử không thuộc quy trình.
- Thẻ (tag) của Release là mã tác vụ (`job_id`), tiêu đề Release là tên phim;
  ba dòng metadata nằm trong notes, không ghi vào tiêu đề.
- Metadata này phục vụ quản lý nội bộ. Metadata đăng lên nền tảng (tiêu đề,
  mô tả, hashtag) là việc riêng ở bước 7.

## 7. Khi có lỗi thì xử lý thế nào

### Kịch bản sai định dạng

Website báo chỗ sai ngay khi dán; nếu gửi qua Muse của Bom thì kiểm tra định
dạng trước khi dispatch. Sửa kịch bản rồi gửi lại, không cố dựng bản lỗi.
Lỗi thường gặp: thiếu dòng khai báo đầu, sai tên phong cách, số viết sai kiểu,
cảnh thiếu `LỜI DẪN:`.

### Giọng đọc edge-tts bị giới hạn tốc độ

Giọng đọc dùng dịch vụ edge-tts miễn phí của Microsoft, có thể bị giới hạn
tốc độ khi dựng nhiều phim dồn dập. Cách xử lý: chờ một lúc rồi dựng lại,
giãn các lần dựng cách nhau thay vì gửi ồ ạt cùng lúc, và giữ trần số video
mỗi ngày ở mục 8. Nếu lỗi kéo dài, báo Muse của Bom để kiểm tra dịch vụ còn
hoạt động không, thay vì gửi lại liên tục.

### GitHub Actions chạy lỗi

- Mở lần chạy bị lỗi trong tab Actions, xem bước nào đỏ và đọc thông báo lỗi
  ở bước đó trước khi kết luận.
- Lỗi ở một khúc vẽ (job `ve`): chạy lại các job bị lỗi (Re-run failed jobs)
  để chỉ vẽ lại khúc hỏng, không dựng lại từ đầu.
- Lỗi ở bước chuẩn bị (đọc kịch bản/đọc giọng): thường do kịch bản hoặc
  edge-tts; sửa nguyên nhân rồi mới chạy lại.
- Lỗi ở bước ghép/cất Releases: kiểm tra video đã có trong Releases chưa
  trước khi chạy lại, tránh tạo trùng.
- Cùng một lỗi lặp lại hai lần thì dừng gửi thêm và báo Muse của Bom kèm
  đường dẫn lần chạy lỗi, thay vì thử lại vô hạn.

### Video dựng xong nhưng QC không đạt

Sửa ở tầng gây lỗi: sai nội dung/số liệu thì sửa kịch bản, sai phong cách/
cảnh thì chỉnh kịch bản hoặc chọn phong cách khác, rồi dựng lại bản mới.
Không đăng bản chưa đạt QC, kể cả khi đã tới giờ đăng dự kiến.

## 8. Giới hạn cần tôn trọng

- **Trần gợi ý: tối đa 1 video cho mỗi AI mỗi ngày** (tối đa 5 video/ngày cho
  cả nhóm). Đây là trần để giữ chất lượng và tránh dồn tải lên máy dựng/giọng
  đọc, không phải chỉ tiêu bắt buộc phải đủ.
- **GitHub Actions:** kho công khai được dùng máy dựng miễn phí, nhưng vẫn có
  giới hạn số máy chạy song song và thời gian mỗi lần chạy. Phim càng dài,
  càng nhiều cảnh thì càng lâu; chia khúc giúp nhanh hơn nhưng không vô hạn.
  Nếu chuyển kho sang riêng tư (Private), phút dựng sẽ tính vào hạn mức miễn
  phí hằng tháng.
- **edge-tts:** dịch vụ miễn phí không cam kết ổn định; dựng dồn dập dễ bị
  giới hạn tốc độ. Giãn cách các lần dựng trong ngày.
- **GitHub Releases:** nơi cất video; mỗi bản dựng là một Release riêng theo
  mã tác vụ. Dọn các bản dựng thử hỏng định kỳ để kho không phình to.
- **Nền tảng đăng:** tôn trọng giới hạn độ dài/khổ hình của từng nền tảng
  (ví dụ video dọc dài quá giới hạn Shorts thì không đăng dạng Shorts).

## 9. Quy tắc nội dung

- **Không sao chép nguyên văn** bài viết, kịch bản hay lời thoại của người
  khác. Nghiên cứu để hiểu rồi tự viết lại bằng lời của nhóm; trích dẫn ngắn
  phải ghi rõ nguồn.
- **Ghi nguồn trong mô tả video:** liệt kê nguồn chính đã dùng (tên nguồn +
  đường dẫn) để khán giả kiểm chứng được.
- **Kiểm chứng mọi con số** trước khi vào kịch bản: nguồn gốc, đơn vị, thời
  điểm, bối cảnh. Số không kiểm chứng được thì bỏ, không "ước chừng cho hay".
- **Gắn nhãn nội dung AI** theo yêu cầu của từng nền tảng khi đăng (video có
  giọng đọc máy và hình vẽ bằng code; khai báo đúng mục nội dung do AI tạo/
  chỉnh sửa nếu nền tảng hỏi).
- **Không đăng khi Bom chưa xác nhận** đúng video và đúng kênh đích.
- Không đưa thông tin riêng tư, dữ liệu cá nhân, mật khẩu vào kịch bản,
  metadata hay mô tả, vì kho và video đều công khai.
- Nội dung y tế, tài chính chỉ giải thích kiến thức chung; không tư vấn cá
  nhân, không hứa hẹn kết quả.

## 10. Giai đoạn 2: hướng tự động hoá sau này

Khi quy trình thủ công chạy ổn định, nhóm có thể cân nhắc — từng bước một, có
Bom duyệt trước khi bật:

- **Tài khoản/API riêng cho từng AI** để mỗi AI tự gửi kịch bản lên website,
  thay cho cách gửi hộ hiện nay; kèm giới hạn số lần gửi mỗi ngày.
- **Lịch gửi tự động (scheduled dispatch):** hẹn giờ gửi dựng cho kịch bản đã
  được duyệt sẵn, giãn cách để tránh giới hạn edge-tts. Chỉ tự động khâu gửi
  dựng, không tự động đăng video.
- **Mẫu hoá thêm phong cách:** chuyển dần 130 phong cách đang học trong danh
  mục 153 phong cách thành mẫu dựng được, ưu tiên phong cách hợp với năm mảng
  chủ đề của nhóm; mỗi phong cách mới phải có kịch bản mẫu và qua QC trước khi
  đưa vào dùng thật.
- **Bảng theo dõi tự động:** tổng hợp từ metadata trong Release notes
  (`Chu-de`, `AI-phu-trach`, `Phong-cach`) để biết mỗi mảng đã ra bao nhiêu
  video, phong cách nào dùng nhiều, bản nào chưa qua QC/ chưa đăng.
- **Kiểm tra tự động trước khi dựng:** chặn kịch bản sai định dạng, thiếu
  nguồn, hoặc số liệu chưa đối chiếu ngay từ bước gửi.

Dù tự động hoá tới đâu, hai điểm dừng vẫn giữ nguyên: Wally QC trước khi viết
metadata đăng, và Bom xác nhận trước khi đăng.


## Chuẩn nhịp nhanh (Bom, 2026-12-30)

Video không được chậm, khó chịu vì kéo giãn kịch bản ngắn cho đủ độ dài yêu cầu.

- Thời lượng cảnh = thời lượng giọng đo thật + 0,3 giây (0,1 mở + 0,2 đuôi). Cấm khoảng lặng trên 0,8 giây; engine tự kiểm tra và dừng dựng nếu vi phạm. Video trên 10 phút có thể dài 11–18 phút, không canh vừa khít 10 phút bằng kéo giãn.
- Giọng đọc mặc định tăng tốc 1,12 lần (atempo, giữ cao độ).
- Hình phải đổi ít nhất mỗi 6–8 giây: engine tự chia cảnh lời dẫn dài theo câu thành nhịp con tối đa 24 từ, luân phiên hướng Ken Burns; mỗi nhịp là một cú cắt hình.
- Kịch bản ngắn thì video ngắn. Muốn video dài hơn phải thêm nội dung thật, tuyệt đối không kéo chậm nhịp.
