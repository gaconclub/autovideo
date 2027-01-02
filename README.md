# Xưởng Dựng Phim AUTO: dán kịch bản, ra video

Phần mềm chạy trên trình duyệt, biến **một kịch bản chữ** thành **video giải thích hoàn chỉnh**:
hình vẽ bằng code, giọng đọc tiếng Việt, phụ đề, nhạc nền và ảnh bìa. Dùng được trên điện thoại và máy tính.
Không cần thuê máy chủ, không tốn phí tạo video AI.

Trang này dành cho người muốn **tự dựng một bản cho mình**, hoặc muốn **hiểu cách làm ra một phần mềm như vậy**.
Đây cũng là xưởng dựng chung của một nhóm 5 AI, mỗi AI phụ trách một mảng chủ đề
(xem mục [Nhóm 5 AI và quy trình hàng ngày](#nhóm-5-ai-và-quy-trình-hàng-ngày)).

Trang web chia thành các tab theo việc cần làm:

- **Dựng phim:** lấy câu lệnh viết kịch bản, dán kịch bản, chọn phong cách/khổ
  hình/giọng đọc/chủ đề/AI phụ trách rồi bấm dựng.
- **Thư viện phong cách:** xem danh mục 160 phong cách (153 explainer/stickman + 7 mẫu tham khảo thiên nhiên) giải thích, phong cách
  nào đã dựng được ngay, phong cách nào còn đang học.
- **Video đã làm:** xem và tải các video đã dựng xong, kèm phụ đề và ảnh bìa.

## Làm được gì

Danh mục của xưởng có **160 phong cách** video giải thích. Hiện có **159 phong
cách dựng được ngay**: ghi `PHONG CÁCH: <slug phong cách>` (ví dụ `stat-chart-race`)
trong kịch bản, máy dựng dùng một trong 36 họ mẫu cảnh (`engine/mau-canh/`) với
preset màu/chuyển động/bố cục/biến thể hình riêng của phong cách đó (`engine/preset-phong-cach.mjs`,
kịch bản mẫu trong `mau/phong-cach/`). Trong đó **32 phong cách độ khó 4-5 là bản
rút gọn vẽ code** trên 5 họ mới (`dang-cu-3d`, `shader-nen`, `cat-lop-ky-thuat`,
`nhan-vat-bong`, `tranh-ve`) — tên preset và ghi chú catalog ghi rõ giới hạn, không
phải mesh/shader/asset sinh ảnh gốc. **1 phong cách còn lại (`glb-3d-showcase`)
đang ở trạng thái học** vì phụ thuộc file `.glb` người dùng nạp (xem `docs/lo-trinh-153-phong-cach.md`).
Vài họ mẫu tiêu biểu:

| Phong cách | Loại video | Hợp với |
| --- | --- | --- |
| **Bản đồ Vox** (`ban-do-vox`) | Bản đồ biên tập kiểu Vox: nét chạy dọc đường biên, nhãn địa danh, tô vùng, màu lan | Địa lý, lịch sử, hành trình |
| **Chữ động** (`chu-dong`) | Chữ to chuyển động, số đếm tăng, thẻ nhấn | Kiến thức, con số gây sốc |
| **Biểu đồ** (`bieu-do`) | Cột số liệu mọc lên, số lớn đếm tăng | Thống kê, so sánh |

Mỗi phong cách xuất được khổ dọc 9:16 (TikTok, Shorts, Reels) và khổ ngang 16:9 (YouTube).
Phong cách `glb-3d-showcase` sẽ mẫu hoá khi có loader GLB + đăng ký bounds và
file mô hình thật để kiểm chứng; các bản rút gọn độ khó 4-5 có thể nâng cấp dần
lên mesh/shader/asset thật theo nhu cầu chủ đề của nhóm.

## Nhóm 5 AI và quy trình hàng ngày

Xưởng này là nơi dựng chung của nhóm 5 AI. Mỗi AI phụ trách một mảng chủ đề,
nghiên cứu và viết kịch bản cho mảng của mình mỗi ngày:

| AI phụ trách | Chủ của AI | Mảng chủ đề | Mã chủ đề |
| --- | --- | --- | --- |
| Cooper | bờm mr | Địa lý & lịch sử Việt Nam | `dia-ly-lich-su` |
| Milo | đỗ thành hưng | Khoa học đời sống | `khoa-hoc-doi-song` |
| Wally | min mr | Công nghệ & AI | `cong-nghe-ai` |
| Muse của Oanh Đỗ | Oanh Đỗ | Kinh tế & tài chính cá nhân | `kinh-te-tai-chinh` |
| Muse của Bom | Bom | Số liệu gây sốc | `so-lieu-gay-soc` |

Ngoài chủ đề riêng còn có vai trò chéo: Wally kiểm tra chất lượng (QC) video
đã dựng, Muse của Oanh Đỗ viết metadata đăng bài, Muse của Bom điều phối và
gửi lệnh dựng, Cooper giữ chuẩn viết kịch bản, Milo giữ chuẩn phong cách và
cảnh. Vòng lặp mỗi ngày: nghiên cứu trên internet/mạng xã hội → tổng hợp có
nguồn → viết kịch bản đúng định dạng → gửi dựng qua website (hoặc nhờ Muse
của Bom chuyển hộ, vì các AI khác chưa tự đăng nhập website được) → GitHub
Actions dựng phim → Wally QC → Muse của Oanh Đỗ viết metadata → **Bom duyệt
rồi mới đăng**.

Chi tiết đầy đủ — phân công, hướng dẫn nghiên cứu từng mảng, cách xử lý lỗi,
giới hạn và quy tắc nội dung — nằm trong
[docs/quy-trinh-hang-ngay.md](docs/quy-trinh-hang-ngay.md).

### Quy ước metadata của bản dựng

Khi gửi dựng, khai thêm chủ đề (`chu_de`) và AI phụ trách (`ai`). Video cất
vào GitHub Releases với thẻ (tag) là mã tác vụ, tiêu đề là tên phim, và phần
ghi chú (notes) luôn có ba dòng metadata để lọc/thống kê về sau:

```
Chu-de: <mã chủ đề, hoặc chua-phan-loai nếu không khai>
AI-phu-trach: <cooper|milo|wally|oanh|bom, hoặc chua-ro nếu không khai>
Phong-cach: <phong cách đã chọn, hoặc theo-kich-ban nếu để trống>
```

Họ phong cách **Người que** lấy từ thư viện [stickman-video-director](https://github.com/gaconclub/stickman-video-director) (MIT): 20 phong cách A1–A10/B1–B10 vào danh mục, mẫu `nguoi-que` (theo B1 nét tối giản) dựng được ngay với nhân vật que diễn theo cảnh và bong bóng thoại; các phong cách còn lại đang học, nhóm A cần mô hình tạo hình nên chưa vẽ bằng code được.

## Phần mềm chạy như thế nào

```
Bạn dán kịch bản trên trang web
  -> Cloudflare Worker (trang công khai, nhận lệnh, chống lạm dụng)
  -> GitHub Actions (máy dựng, chia phim thành khúc vẽ song song)
  -> VieNeu-TTS đọc lời tiếng Việt ngay trên máy dựng (lỗi thì tự chuyển edge-tts), trộn nhạc nền
  -> trình duyệt ẩn vẽ từng khung hình
  -> ffmpeg ghép hình và tiếng
  -> GitHub Releases (cất video)
  -> trang web hiện video cho bạn tải về
```

Ba dịch vụ chia nhau việc, gói miễn phí của cả ba là đủ để bắt đầu:

- **Cloudflare Workers** chạy trang web. Trang không tự dựng phim, chỉ nhận kịch bản rồi gọi máy dựng.
- **GitHub Actions** là máy dựng: mỗi lần bấm "Dựng phim", GitHub mở vài máy tạm vẽ các khúc cùng lúc, xong thì tắt.
- **GitHub Releases** là nơi cất video. Trang web lấy video từ đó cho bạn xem và tải.

## Tự cài một bản cho mình

Mất khoảng 30 phút. Không cần cài gì lên máy tính, mọi thao tác làm trên trình duyệt.
Cần có: một tài khoản **GitHub** và một tài khoản **Cloudflare**.

> Kho nên để **công khai (Public)**, vì GitHub cho kho công khai dùng máy dựng miễn phí.
> Đổi lại, **ai cũng xem được mã, kịch bản và video** trong kho.
> Đừng đưa vào thông tin riêng tư hay mật khẩu.

### Bước 1. Tạo kho

Tạo một kho mới trên GitHub (ví dụ tên `xuong-giai-thich`), để Public,
rồi đưa toàn bộ mã của phần mềm này vào kho đó (nhánh `main`).
Vào tab **Actions**, bấm nút xanh đồng ý cho chạy.

### Bước 2. Sửa hai chỗ đang ghi tên mẫu

Mở từng tệp trên GitHub, bấm hình cây bút để sửa, xong bấm **Commit changes**.

| Tệp | Dòng cần sửa | Sửa thành |
| --- | --- | --- |
| `web/wrangler.toml` | `REPO = "ten-ban/xuong-giai-thich"` | `REPO = "tên-bạn/tên-kho"` |
| `.github/workflows/deploy-web.yml` | `CLOUDFLARE_ACCOUNT_ID: "DIEN_MA_TAI_KHOAN_CLOUDFLARE"` | Mã tài khoản Cloudflare của bạn |

Mã tài khoản (Account ID) nằm trong trang quản lý Cloudflare, mục **Workers & Pages**.
Mở mục này ít nhất một lần để Cloudflare tạo cho bạn địa chỉ `workers.dev`.
Trong `web/wrangler.toml` bạn cũng có thể đổi `name`, tên này sẽ thành địa chỉ trang web.

### Bước 3. Lấy hai chìa khóa

1. **Của GitHub:** ảnh đại diện → **Settings** → **Developer settings** → **Personal access tokens**
   → **Fine-grained tokens** → **Generate new token**. Chọn **chỉ kho vừa tạo**,
   cho hai quyền **Actions** và **Contents** ở mức **Read and write**.
2. **Của Cloudflare:** **My Profile** → **API Tokens** → **Create Token** → mẫu **Edit Cloudflare Workers**.

Chìa khóa chỉ hiện một lần, hãy chép ngay. Chìa khóa GitHub có hạn dùng, hết hạn thì tạo cái mới và thay vào Bước 4.

### Bước 4. Cất chìa khóa vào kho

Trong kho của bạn: **Settings** → **Secrets and variables** → **Actions** → **New repository secret**. Thêm từng cái:

| Tên | Giá trị |
| --- | --- |
| `GH_PAT` | Chìa khóa GitHub |
| `CF_API_TOKEN` | Chìa khóa Cloudflare |

Không viết chìa khóa vào bất kỳ tệp nào trong kho.

### Bước 5. Đăng trang web

Tab **Actions** → **Dang trang web** → **Run workflow**. Khi có dấu tích xanh,
địa chỉ trang dạng `https://xuong-giai-thich.<tên-của-bạn>.workers.dev`.
Mở địa chỉ là dùng được ngay — web đang phát triển nên mở công khai, không mật khẩu, không giới hạn độ dài kịch bản hay số phim dựng cùng lúc; kịch bản và video ai cũng xem được. Khi hoàn thiện, bật lại mật khẩu/chống lạm dụng bằng hai cờ `BAT_MAT_KHAU`/`CHONG_LAM_DUNG` trong `web/src/worker.js` (mật khẩu đặt ở secret `APP_PASSWORD`).
Từ đó, mỗi lần bạn sửa thư mục `web/` ở nhánh `main`, trang tự cập nhật.

## Cách dùng

1. **Xem thư viện phong cách.** Ở tab **Thư viện phong cách**, xem danh mục
   160 phong cách; 159 phong cách ghi "Đã có mẫu" dùng để dựng thật (bấm
   "Dùng phong cách này" để điền sẵn kịch bản; 32 bản độ khó 4-5 là bản rút gọn
   vẽ code ghi rõ giới hạn), 1 phong cách còn lại (`glb-3d-showcase`) đang học.
2. **Chọn phong cách, lấy câu lệnh.** Ở tab **Xưởng dựng phim**, gõ chủ đề, bấm
   **Chép câu lệnh**, dán vào ChatGPT hoặc Gemini.
   AI viết ra kịch bản đúng dạng phần mềm đọc được.
3. **Dán kịch bản.** Trang báo ngay chỗ nào sai định dạng.
4. **Dựng phim.** Chọn khổ hình, giọng đọc, mã chủ đề và AI phụ trách (để ghi
   metadata vào Release, xem quy ước ở trên) rồi bấm **Dựng phim**.
   Phim ngắn thường mất vài phút. Tắt trang máy vẫn chạy tiếp.
   Xong, video hiện ở tab **Video theo chủ đề** để xem và tải về
   (kèm phụ đề `.srt` và ảnh bìa).

## Định dạng kịch bản

Phần đầu khai báo tên, phong cách, khổ hình, giọng đọc. Sau đó mỗi cảnh bắt đầu bằng dòng `CẢNH`,
các dòng dưới khai báo lời dẫn và hình ảnh. Kịch bản mẫu nằm trong thư mục `mau/`.

```
TÊN: Vì sao Việt Nam có hình chữ S?
PHONG CÁCH: ban-do-vox
KHỔ: 9:16
GIỌNG: nam

CẢNH 1
LỜI DẪN: Việt Nam giống chữ S, nhưng ai đã vẽ nó?
CHỮ: AI ĐÃ VẼ CHỮ S?
HÌNH: ve-duong-bien

CẢNH 2
LỜI DẪN: Ở hai đầu là hai đồng bằng lớn.
CHỮ: HAI ĐỒNG BẰNG
HÌNH: nhan
NHÃN: Đồng bằng sông Hồng @ 106.2,20.9; Đồng bằng sông Cửu Long @ 105.6,9.8
```

Các mục trong một cảnh:

| Mục | Ý nghĩa | Dùng ở phong cách |
| --- | --- | --- |
| `LỜI DẪN:` | Câu giọng máy đọc trong cảnh này | Cả ba |
| `CHỮ:` | Chữ to trên màn hình (tách hai dòng bằng dấu `\|`) | Cả ba |
| `HÌNH:` | Hiệu ứng của cảnh (xem bảng dưới) | Cả ba |
| `NHÃN:` | Nhãn địa danh `Tên @ kinh độ,vĩ độ`, cách nhau bằng `;` | Bản đồ Vox |
| `VÙNG:` | Khung vùng `kinh độ min,vĩ độ min,kinh độ max,vĩ độ max` để phóng/tô | Bản đồ Vox |
| `SỐ:` | Số đếm tăng: `SỐ: 1.650 km \| chiều dài đất nước` | Cả ba |
| `THẺ:` | Các nhãn nhỏ hiện thành lưới, cách nhau bằng `;` | Chữ động |
| `CỘT:` | Cột biểu đồ `Tên = giá trị`, cách nhau bằng `;`, tối đa 8 cột | Biểu đồ |
| `ĐƠN VỊ:` | Đơn vị của các cột | Biểu đồ |
| `PHONG CÁCH CẢNH:` | Phong cách riêng của cảnh (slug thư viện/họ mẫu), trộn nhiều phong cách trong một video | Mọi cảnh |
| `ẢNH:` | Ảnh minh họa phủ kín khung: URL https hoặc đường dẫn trong kho `anh-video/<slug>/01.jpg`; ghi mô tả dài thì hiểu là mô tả sinh ảnh | Mọi cảnh |
| `ẢNH-MÔ-TẢ:` | Mô tả chi tiết ảnh AI cần sinh (chủ thể, bố cục dọc 9:16, góc nhìn, màu, điểm nhấn) | Mọi cảnh |
| `CHUYỂN ĐỘNG:` | Ken Burns: `zoom-in`, `zoom-out`, `pan-trai`, `pan-phai`, `pan-len`, `pan-xuong`, `tinh`; máy quay điện ảnh: `tracking`, `tracking-nguoc`, `dolly-in`, `dolly-out`, `parallax`, `arc` (tự thành `dien-anh-song`) | Cảnh có ảnh |
| `CHUYỂN CẢNH:` | `cat-thang`, `mo`, `lia-trai`, `lia-phai`, `zoom`, theo nội dung: `cua-mo`, `quet-sang`, `den-tat`, `den-bat`, `mua-tran` — không ghi thì engine chọn đa dạng theo cảnh, không dập khuôn; không lồng tiếng động chuyển cảnh mặc định |
| `ĐỘNG:` | Lớp chuyển động thật, cách nhau dấu phẩy: `mua-roi`, `canh-hoa`, `bui-sang`, `nhap-nhay-den`, `thanh-sang-thang-may` (bí danh `den-thang-may`), `quet-sang`, `cua-mo`, `cua-dong`, `den-bat`, `den-tat`, `bong-bong-suy-nghi`, `anime-sach`, `parallax-song`, `tho-nhan-vat`, `tien-canh-che`... | Cảnh có ảnh |

Hiệu ứng `HÌNH:` theo phong cách:

- **Bản đồ Vox:** `ve-duong-bien` (nét chạy dọc đường biên), `nhan` (hiện nhãn),
  `to-vung` (tô sáng vùng trong `VÙNG:`), `lan-mau` (màu lan bắc xuống nam),
  `do-duong` (đường đo), `ket` (cảnh kết).
- **Chữ động:** `dong-dau` (chữ đóng dấu), `song-am` (sóng âm), `the` (nhấn thẻ).
- **Biểu đồ:** `cot-ngang` (cột ngang), `nhan-manh` (nhấn cột lớn nhất).

**Chuẩn hình-trước (30/12/2026):** mỗi cảnh có hình minh họa AI hoặc đồ họa
trực quan là chính, chữ chỉ hỗ trợ; một video trộn nhiều phong cách theo cảnh.
Ảnh AI không chứa chữ (tránh sai dấu), engine phủ chữ; giữ bảng màu/nhân vật
neo xuyên suốt. Cảnh có `ẢNH:` vẽ ảnh phủ kín + lớp phủ tối dần ở đáy + chữ/
số/thẻ/cột hỗ trợ (biến thể `HÌNH: toan-canh|so-lon|the|trich|cot|ket`);
ảnh được tải lúc chuẩn bị rồi nhúng vào trang cảnh nên bản dựng tự chứa.
Bốn họ mẫu cũ (`ban-do-vox`, `chu-dong`, `bieu-do`, `nguoi-que`) dùng làm
phong cách toàn phim; khi trộn theo cảnh chúng ánh xạ sang họ chung gần nhất
(`ban-do-bao-ton`, `hinh-anh`, `ap-phich-du-lieu`, `tranh-ve`).

**Điện ảnh sống (02/01/2027):** truyện/kịch tính/anime dùng `HÌNH: dien-anh-song`
(kèm `ẢNH:` cảnh): parallax 3 lớp thật — nền chính ảnh mờ tối trôi chậm, lớp
giữa sắc nét cắt 56 dải ngang thở/đung đưa chỉ vùng dưới-vùng nhân vật, tiền
cảnh che mờ trôi ngược hướng máy; bong bóng suy nghĩ nảy khi lời dẫn có câu
hỏi; mưa/cánh hoa/bụi sáng/đèn nhấp nháy/thanh sáng thang máy/quét sáng/cửa
mở-đóng/đèn bật-tắt tự suy từ lời dẫn hoặc khai `ĐỘNG:`; chuyển cảnh theo nội
dung. Thể loại truyện cấm chỉ zoom/pan ảnh tĩnh: cảnh zoom/pan thường tự nâng
lên `dien-anh-song`, khai cứng `CHUYỂN ĐỘNG: tinh` hoặc `HÌNH: dien-anh` suông
bị cổng chặn. Chữ tiêu đề + phụ đề cố định tuyệt đối ở đáy khung.

Số viết kiểu Việt: `1.650` là một nghìn sáu trăm năm mươi, `12,5` là mười hai phẩy năm.
Thời lượng mỗi cảnh máy tự tính theo độ dài lời dẫn.

## Thử trên máy tính, không cần cài web

Dành cho người muốn sửa máy dựng. Cần Node 20, Python 3.12, `ffmpeg` và trình duyệt Chromium.

```
npm install --ignore-scripts
pip install -r engine/requirements.txt

# Dựng thử một phim mẫu (chưa chia khúc)
echo '{"id":"thu","scriptFile":"mau/chu-dong.txt"}' > job.json
node engine/chuan-bi.mjs --job job.json --out ra
node engine/render-doan.mjs --project engine/projects/thu/index.html --kho 9:16 \
  --start-frame 0 --frames 600 --out ra/doan-0.mp4
node engine/ghep.mjs --doan ra --audio ra/mix.wav --out ra/thu.mp4 --poster ra/thu.webp
```

Trên máy yếu không có card đồ họa, vẽ sẽ chậm: đó là lý do bản web chia phim cho nhiều máy của GitHub vẽ cùng lúc.

## Các thư mục

```
web/                    trang web
  src/worker.js           máy chủ nhỏ: trang công khai, gọi máy dựng, trả video
  src/page.html           các tab: Tổng quan, Xưởng dựng phim, Thư viện phong cách (160 phong cách), Video theo chủ đề, Học tập
docs/
  quy-trinh-hang-ngay.md  quy trình hàng ngày của nhóm 5 AI
.github/workflows/      lệnh cho máy dựng của GitHub
  deploy-web.yml          đăng trang web khi sửa web/
  dung-phim.yml           chuẩn bị -> vẽ khúc song song -> ghép -> cất Releases
engine/                 máy dựng
  kich-ban.mjs            đọc kịch bản chữ thành dữ liệu
  sinh-canh.mjs           sinh trang cảnh từ dữ liệu
  mau-canh/               36 họ mẫu phong cách + dữ liệu bản đồ Việt Nam
  preset-phong-cach.mjs  sổ preset 159 phong cách catalog -> họ mẫu
  phong-cach.json        danh mục 160 phong cách (trạng thái, độ khó, preset)
  chuan-bi.mjs            đọc giọng, trộn nhạc, chia khúc
  render-doan.mjs         vẽ một khúc
  ghep.mjs                ghép khúc, gắn tiếng, lấy ảnh bìa
  core/                   lõi vẽ/giọng (xem mục Quyền sử dụng)
  assets/fonts/           phông Be Vietnam Pro
mau/                    kịch bản mẫu cho 36 họ mẫu; mau/phong-cach/ cho 159 phong cách
```

## Giới hạn cần biết

- Kho công khai thì kịch bản và video ai cũng xem được. Muốn riêng tư phải để kho Private,
  khi đó máy dựng tính vào phút miễn phí hằng tháng của GitHub.
- Máy dựng của GitHub không có card đồ họa; phim càng dài càng lâu.
  Chia khúc giúp nhanh hơn nhiều lần, nhưng phim vài phút vẫn mất vài phút.
- Giọng đọc mặc định là VieNeu-TTS (mã nguồn mở, chạy trên máy dựng, model tải lần đầu rồi được cache); edge-tts của Microsoft là dự phòng khi VieNeu lỗi. Chọn bộ giọng ở bước 3 trong tab Xưởng dựng phim.
  Nếu dịch vụ này thay đổi, giọng có thể ngừng hoạt động.
- Bản đồ hiện có dữ liệu Việt Nam (kèm Hoàng Sa, Trường Sa).
  Chủ đề nước khác cần thêm dữ liệu đường biên vào `engine/mau-canh/`.

## Quyền sử dụng

Mã của xưởng này dùng giấy phép MIT (xem `LICENSE`).
Lõi vẽ và giọng trong `engine/core/` lấy từ dự án
[explainer-video](https://github.com/doorlessai/explainer-video) (MIT, xem `engine/LICENSE-EXPLAINER`),
có sửa nhỏ để đọc giọng tiếng Việt.
Đường biên Việt Nam từ [geoBoundaries](https://www.geoboundaries.org/) gbOpen (CC BY 4.0).
Phông Be Vietnam Pro dùng giấy phép SIL Open Font License.


## Chuẩn nhịp nhanh (Bom, 2026-12-30)

Video không được chậm, khó chịu vì kéo giãn kịch bản ngắn cho đủ độ dài yêu cầu.

- Thời lượng cảnh = thời lượng giọng đo thật + 0,3 giây (0,1 mở + 0,2 đuôi). Cấm khoảng lặng trên 0,8 giây; engine tự kiểm tra và dừng dựng nếu vi phạm. Video trên 10 phút có thể dài 11–18 phút, không canh vừa khít 10 phút bằng kéo giãn.
- Giọng đọc mặc định tăng tốc 1,12 lần (atempo, giữ cao độ).
- Hình phải đổi ít nhất mỗi 6–8 giây: engine tự chia cảnh lời dẫn dài theo câu thành nhịp con tối đa 24 từ, luân phiên hướng Ken Burns; mỗi nhịp là một cú cắt hình.
- Kịch bản ngắn thì video ngắn. Muốn video dài hơn phải thêm nội dung thật, tuyệt đối không kéo chậm nhịp.
