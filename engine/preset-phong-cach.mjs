// Sổ preset phong cách catalog -> họ mẫu cảnh (engine/mau-canh/<hoMau>.mjs).
// Sinh từ dữ liệu học engine/hoc/nhom-1..4.json (presetDeXuat của các phong cách
// khaThi) + 7 mẫu tham khảo thiên nhiên (slug trùng họ mẫu, bảng màu mặc định của
// mẫu). Riêng ai-automation-pipeline: bản gốc 3D không mẫu hoá trung thực được
// (xem hoc), preset này là bản sơ đồ 2D rút gọn trên họ duong-ong-tu-dong.
// Kịch bản ghi PHONG CÁCH: <slug catalog> sẽ dựng bằng họ hoMau với preset
// {bangMau, chuyenDong, boCuc, tenPhongCach} riêng của phong cách đó.
// Đợt 2026-12-30: thêm 32 phong cách độ khó 4-5 dưới dạng bản rút gọn vẽ code
// trên 5 họ mới (dang-cu-3d, shader-nen, cat-lop-ky-thuat, nhan-vat-bong,
// tranh-ve) với bienThe hình riêng từng phong cách; tenPhongCach ghi rõ
// "bản rút gọn" — không phải mesh/shader/asset sinh ảnh gốc. Chỉ còn
// glb-3d-showcase chưa có mẫu vì phụ thuộc file .glb người dùng nạp.
// chuyenDong họ cũ (ban-do-vox/chu-dong/bieu-do/nguoi-que): mem|nay|truot;
// họ mới thêm phong|nhanh. boCuc họ mới: 1|2|3; họ cũ: tên biến thể của từng mẫu.
export const PRESET_PHONG_CACH = {
 "saas-spatial-tour": {
  "hoMau": "lop-cong-cu",
  "bangMau": [
   "#0B0720",
   "#6366F1",
   "#38BDF8"
  ],
  "chuyenDong": "nay",
  "boCuc": 3,
  "tenPhongCach": "Tham quan giao diện kính không gian"
 },
 "spatial-command-k": {
  "hoMau": "huong-dan-dong-lenh",
  "bangMau": [
   "#120826",
   "#38BDF8",
   "#F43F5E"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Thanh lệnh Command-K phát sáng"
 },
 "github-3d-skyline": {
  "hoMau": "dua-cot",
  "bangMau": [
   "#060D14",
   "#10B981",
   "#FACC15"
  ],
  "chuyenDong": "nay",
  "boCuc": 3,
  "tenPhongCach": "Đường chân trời commit 3D"
 },
 "bento-keynote": {
  "hoMau": "infographic",
  "bangMau": [
   "#ECEFF4",
   "#2563EB",
   "#F97316"
  ],
  "chuyenDong": "phong",
  "boCuc": 2,
  "tenPhongCach": "Lưới Bento kiểu keynote"
 },
 "product-hunt-teaser": {
  "hoMau": "chu-dong",
  "bangMau": [
   "#FFF7F4",
   "#FF6154",
   "#111827"
  ],
  "chuyenDong": "nay",
  "boCuc": "neo-tren",
  "tenPhongCach": "Phim ngắn ngày ra mắt"
 },
 "before-after-ux-slider": {
  "hoMau": "so-sanh",
  "bangMau": [
   "#101322",
   "#B7AAFF",
   "#ACF3AE"
  ],
  "chuyenDong": "nay",
  "boCuc": 2,
  "tenPhongCach": "Thanh trượt trước và sau"
 },
 "pricing-tier-magnet": {
  "hoMau": "boc-tach-chi-phi",
  "bangMau": [
   "#0B1421",
   "#B4EADA",
   "#FFC279"
  ],
  "chuyenDong": "mem",
  "boCuc": 2,
  "tenPhongCach": "Đèn rọi gói giá SaaS"
 },
 "founder-mrr-milestone": {
  "hoMau": "ap-phich-du-lieu",
  "bangMau": [
   "#123B8F",
   "#FFFFFF",
   "#3DDC97"
  ],
  "chuyenDong": "nay",
  "boCuc": 3,
  "tenPhongCach": "Cột mốc doanh thu nhà sáng lập"
 },
 "kinetic-stomp-drums": {
  "hoMau": "chu-dong",
  "bangMau": [
   "#BEF264",
   "#09090B",
   "#FB7185"
  ],
  "chuyenDong": "nay",
  "boCuc": "neo-duoi",
  "tenPhongCach": "Chữ đập theo nhịp trống"
 },
 "social-thread-viral": {
  "hoMau": "infographic",
  "bangMau": [
   "#090D16",
   "#1D9BF0",
   "#F43F5E"
  ],
  "chuyenDong": "phong",
  "boCuc": 3,
  "tenPhongCach": "Bóc tách chuỗi bài và đoạn chat"
 },
 "year-wrapped-recap": {
  "hoMau": "ap-phich-du-lieu",
  "bangMau": [
   "#1E0038",
   "#FF007F",
   "#CCFF00"
  ],
  "chuyenDong": "nay",
  "boCuc": 3,
  "tenPhongCach": "Tổng kết năm kiểu Wrapped"
 },
 "quiz-countdown-hook": {
  "hoMau": "cau-do",
  "bangMau": [
   "#3B2E7A",
   "#FFF6E5",
   "#10B981"
  ],
  "chuyenDong": "nay",
  "boCuc": 3,
  "tenPhongCach": "Câu đố đếm ngược 5 giây"
 },
 "receipt-expose-scroll": {
  "hoMau": "hoa-don",
  "bangMau": [
   "#FFF3E0",
   "#1F2937",
   "#DC2626"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Cuộn hóa đơn bóc chi phí"
 },
 "day30-challenge-tracker": {
  "hoMau": "dong-thoi-gian",
  "bangMau": [
   "#FFF6E5",
   "#84CC16",
   "#FB7185"
  ],
  "chuyenDong": "mem",
  "boCuc": 3,
  "tenPhongCach": "Bảng điểm thử thách 30 ngày"
 },
 "quote-highlighter-reel": {
  "hoMau": "trich-dan",
  "bangMau": [
   "#F7EFE0",
   "#D97706",
   "#059669"
  ],
  "chuyenDong": "mem",
  "boCuc": 3,
  "tenPhongCach": "Tô sáng câu trích trong sách"
 },
 "viral-retention-hook": {
  "hoMau": "ap-phich-du-lieu",
  "bangMau": [
   "#0B1021",
   "#FACC15",
   "#38BDF8"
  ],
  "chuyenDong": "phong",
  "boCuc": 3,
  "tenPhongCach": "Móc giữ chân 3 giây đầu"
 },
 "casually-minimal-doodle": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#FFFFFF",
   "#000000",
   "#F40000"
  ],
  "chuyenDong": "truot",
  "boCuc": "mac-dinh",
  "tenPhongCach": "Người que vẽ nguệch ngoạc tỉnh bơ"
 },
 "agent-swarm-orch": {
  "hoMau": "duong-ong-tu-dong",
  "bangMau": [
   "#070B19",
   "#38BDF8",
   "#10B981"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Sơ đồ bầy tác nhân AI"
 },
 "cinema-code-diff": {
  "hoMau": "so-sanh",
  "bangMau": [
   "#0D1117",
   "#F85149",
   "#3FB950"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "So sánh mã và biểu đồ lửa"
 },
 "cli-terminal-launch": {
  "hoMau": "huong-dan-dong-lenh",
  "bangMau": [
   "#0B1021",
   "#22D3EE",
   "#4ADE80"
  ],
  "chuyenDong": "nay",
  "boCuc": 3,
  "tenPhongCach": "Tham quan terminal kính mờ"
 },
 "system-arch-iso": {
  "hoMau": "so-do-dam-may",
  "bangMau": [
   "#FFFFFF",
   "#71E1BE",
   "#050505"
  ],
  "chuyenDong": "phong",
  "boCuc": 2,
  "tenPhongCach": "Sơ đồ đám mây đẳng cự"
 },
 "algorithm-manim-canvas": {
  "hoMau": "mo-phong-thuat-toan",
  "bangMau": [
   "#2A2440",
   "#B8B5E8",
   "#FDE74C"
  ],
  "chuyenDong": "truot",
  "boCuc": 2,
  "tenPhongCach": "Trực quan hóa thuật toán"
 },
 "kinetic-data-poster": {
  "hoMau": "ap-phich-du-lieu",
  "bangMau": [
   "#3B2E5A",
   "#F5C518",
   "#DC2626"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Áp phích dữ liệu động"
 },
 "stat-chart-race": {
  "hoMau": "dua-cot",
  "bangMau": [
   "#FFFFFF",
   "#2563EB",
   "#111827"
  ],
  "chuyenDong": "mem",
  "boCuc": 3,
  "tenPhongCach": "Đua biểu đồ cột theo thời gian"
 },
 "ai-automation-pipeline": {
  "hoMau": "duong-ong-tu-dong",
  "bangMau": [
   "#E8DFD0",
   "#2563EB",
   "#F5C518"
  ],
  "chuyenDong": "mem",
  "boCuc": 1,
  "tenPhongCach": "Đường ống tự động hóa AI"
 },
 "old-vs-new-workflow": {
  "hoMau": "thu-cong-vs-ai",
  "bangMau": [
   "#1F2937",
   "#EF4444",
   "#22D3EE"
  ],
  "chuyenDong": "truot",
  "boCuc": 1,
  "tenPhongCach": "So sánh thủ công và AI chia đôi"
 },
 "prompt-to-profit-loop": {
  "hoMau": "banh-da-noi-dung",
  "bangMau": [
   "#141B2E",
   "#F5C518",
   "#38BDF8"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Bánh đà nội dung đa kênh"
 },
 "side-hustle-scoreboard": {
  "hoMau": "bang-xep-hang",
  "bangMau": [
   "#FFF8EC",
   "#1F2937",
   "#F59E0B"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Bảng điểm lợi tức nghề tay trái"
 },
 "api-cost-showdown": {
  "hoMau": "boc-tach-chi-phi",
  "bangMau": [
   "#FFF3E0",
   "#FB923C",
   "#34D399"
  ],
  "chuyenDong": "mem",
  "boCuc": 3,
  "tenPhongCach": "Đối đầu chi phí SaaS và mã nguồn mở"
 },
 "local-vs-cloud-stack": {
  "hoMau": "dam-may-vs-tai-may",
  "bangMau": [
   "#0E1A24",
   "#34D399",
   "#B4552D"
  ],
  "chuyenDong": "truot",
  "boCuc": 2,
  "tenPhongCach": "Kiến trúc AI đám mây và tại máy"
 },
 "tool-stack-blueprint": {
  "hoMau": "lop-cong-cu",
  "bangMau": [
   "#10233F",
   "#7DD3FC",
   "#F8FAFC"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Bản vẽ bộ công cụ một người"
 },
 "coldfusion-empire": {
  "hoMau": "chu-dong",
  "bangMau": [
   "#343438",
   "#FEFEFE",
   "#C50035"
  ],
  "chuyenDong": "truot",
  "boCuc": "neo-duoi",
  "tenPhongCach": "Phim tài liệu đế chế công nghệ tối"
 },
 "vox-halftone": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#E9DBBE",
   "#183953",
   "#FFDB26"
  ],
  "chuyenDong": "truot",
  "boCuc": "tieu-de-duoi",
  "tenPhongCach": "Bản đồ địa hình báo chí Vox"
 },
 "magnates-corkboard": {
  "hoMau": "infographic",
  "bangMau": [
   "#855736",
   "#FFF4DC",
   "#F32238"
  ],
  "chuyenDong": "nay",
  "boCuc": 3,
  "tenPhongCach": "Bảng bằng chứng điều tra"
 },
 "split-timeline-heist": {
  "hoMau": "dong-thoi-gian",
  "bangMau": [
   "#C5B8A4",
   "#17232B",
   "#FF560B"
  ],
  "chuyenDong": "nhanh",
  "boCuc": 2,
  "tenPhongCach": "Vụ trộm hai dòng thời gian"
 },
 "sunnyv2-rise-fall": {
  "hoMau": "dua-cot",
  "bangMau": [
   "#0B0B0B",
   "#D4AF37",
   "#D92323"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Tài liệu thăng trầm nhà sáng tạo"
 },
 "aviation-blackbox-radar": {
  "hoMau": "dong-thoi-gian",
  "bangMau": [
   "#7FB2D9",
   "#FFFFFF",
   "#E63A1E"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Radar chuyến bay và hộp đen"
 },
 "ponzi-pyramid-collapse": {
  "hoMau": "infographic",
  "bangMau": [
   "#FFF8EC",
   "#3E9B4F",
   "#C1272D"
  ],
  "chuyenDong": "truot",
  "boCuc": 2,
  "tenPhongCach": "Kim tự tháp Ponzi sụp đổ 3D"
 },
 "dayone-docu-essay": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#0C0C0C",
   "#DFDECD",
   "#CF2D32"
  ],
  "chuyenDong": "mem",
  "boCuc": "phai",
  "tenPhongCach": "Tiểu luận mực đơn sắc điểm đỏ"
 },
 "lemmino-noir-dossier": {
  "hoMau": "trich-dan",
  "bangMau": [
   "#101010",
   "#EAE9E5",
   "#D83D43"
  ],
  "chuyenDong": "mem",
  "boCuc": 3,
  "tenPhongCach": "Hồ sơ bí ẩn tối giản đen"
 },
 "3d-globe-network": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#142235",
   "#ECF2F6",
   "#FFAD52"
  ],
  "chuyenDong": "truot",
  "boCuc": "can-giua",
  "tenPhongCach": "Mạng cáp biển và quỹ đạo 3D"
 },
 "geopolitics-chokepoint": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#0B2531",
   "#DBC39A",
   "#FF4A32"
  ],
  "chuyenDong": "nay",
  "boCuc": "can-trai",
  "tenPhongCach": "Bản đồ địa chính trị 3D"
 },
 "wealth-compounding": {
  "hoMau": "lai-kep",
  "bangMau": [
   "#395E3D",
   "#FFFDF7",
   "#F6C15A"
  ],
  "chuyenDong": "mem",
  "boCuc": 3,
  "tenPhongCach": "Tài chính biên tập và lãi kép"
 },
 "macro-cycle-clock": {
  "hoMau": "infographic",
  "bangMau": [
   "#030921",
   "#FBF8EE",
   "#B87333"
  ],
  "chuyenDong": "mem",
  "boCuc": 3,
  "tenPhongCach": "Bánh răng chu kỳ kinh tế vĩ mô"
 },
 "rich-vs-broke-cashflow": {
  "hoMau": "so-sanh",
  "bangMau": [
   "#3B2A5D",
   "#E8A0A8",
   "#F2C230"
  ],
  "chuyenDong": "truot",
  "boCuc": 2,
  "tenPhongCach": "Sơ đồ dòng tiền hai con đường"
 },
 "inflation-basket-shrink": {
  "hoMau": "boc-tach-chi-phi",
  "bangMau": [
   "#101116",
   "#FFCF36",
   "#C42021"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Sức mua và hàng hóa teo nhỏ"
 },
 "spotlight-map-flyover": {
  "hoMau": "vlog-dia-diem",
  "bangMau": [
   "#0A2A4A",
   "#F2C230",
   "#FFFFFF"
  ],
  "chuyenDong": "mem",
  "boCuc": 2,
  "tenPhongCach": "Bản đồ địa hình tối rọi đèn"
 },
 "empire-territory-timelapse": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#0B0B0B",
   "#F2762E",
   "#1F7A7A"
  ],
  "chuyenDong": "truot",
  "boCuc": "tieu-de-duoi",
  "tenPhongCach": "Bản đồ chinh phục thị trường tua nhanh"
 },
 "battle-map-tactics": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#EFE3C8",
   "#B03030",
   "#2456A6"
  ],
  "chuyenDong": "truot",
  "boCuc": "tieu-de-duoi",
  "tenPhongCach": "Bản đồ chiến thuật trận đánh"
 },
 "billion-dark-cinema": {
  "hoMau": "lai-kep",
  "bangMau": [
   "#171717",
   "#C9A227",
   "#F5EFE0"
  ],
  "chuyenDong": "mem",
  "boCuc": 2,
  "tenPhongCach": "Tiểu luận tài sản tối giản đen"
 },
 "metro-line-growth": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#F4F4F0",
   "#2456C8",
   "#D93A3A"
  ],
  "chuyenDong": "nay",
  "boCuc": "tieu-de-duoi",
  "tenPhongCach": "Mạng tàu điện ngầm lớn dần"
 },
 "ops-room-track": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#0B2A4A",
   "#9FE8D0",
   "#E04A3A"
  ],
  "chuyenDong": "nay",
  "boCuc": "tieu-de-duoi",
  "tenPhongCach": "Vệt radar chiến thuật hải quân"
 },
 "military-toe-cards": {
  "hoMau": "infographic",
  "bangMau": [
   "#0B3531",
   "#F8EBC7",
   "#F6A435"
  ],
  "chuyenDong": "phong",
  "boCuc": 3,
  "tenPhongCach": "Thẻ biên chế quân sự"
 },
 "siege-fortress-diagram": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#3E7CB1",
   "#E3D3AC",
   "#B03030"
  ],
  "chuyenDong": "truot",
  "boCuc": "can-trai",
  "tenPhongCach": "Sơ đồ pháo đài bị vây hãm"
 },
 "naval-convoy-chart": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#454F65",
   "#F4EDDA",
   "#AB3026"
  ],
  "chuyenDong": "mem",
  "boCuc": "tieu-de-duoi",
  "tenPhongCach": "Biểu đồ đoàn tàu hộ tống"
 },
 "polity-year-morph": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#222222",
   "#2E9E5B",
   "#FFFFFF"
  ],
  "chuyenDong": "truot",
  "boCuc": "tieu-de-duoi",
  "tenPhongCach": "Tập bản đồ chính trị từng năm"
 },
 "empire-rank-timeline": {
  "hoMau": "dua-cot",
  "bangMau": [
   "#222222",
   "#2A6FBF",
   "#FF7A66"
  ],
  "chuyenDong": "mem",
  "boCuc": 2,
  "tenPhongCach": "Dòng thời gian xếp hạng đế chế"
 },
 "border-microcartography": {
  "hoMau": "cau-do",
  "bangMau": [
   "#0B3D91",
   "#C1272D",
   "#FFFFFF"
  ],
  "chuyenDong": "phong",
  "boCuc": 2,
  "tenPhongCach": "Vi bản đồ biên giới"
 },
 "geo-puzzle-diagram": {
  "hoMau": "cau-do",
  "bangMau": [
   "#E8D29A",
   "#2A7FBF",
   "#FFD21F"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Câu đố địa lý"
 },
 "nation-animated-chronicle": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#3A0F1E",
   "#B03040",
   "#F5EFE0"
  ],
  "chuyenDong": "truot",
  "boCuc": "tieu-de-duoi",
  "tenPhongCach": "Biên niên sử quốc gia hoạt hình"
 },
 "rise-fall-map-essay": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#F57783",
   "#181419",
   "#D9A62E"
  ],
  "chuyenDong": "nay",
  "boCuc": "phai",
  "tenPhongCach": "Nhân vật lịch sử phẳng và bản đồ"
 },
 "ancient-civ-mapboard": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#FBF6EC",
   "#D94F30",
   "#B56545"
  ],
  "chuyenDong": "truot",
  "boCuc": "tieu-de-duoi",
  "tenPhongCach": "Bảng bản đồ văn minh cổ"
 },
 "token-senate-diagram": {
  "hoMau": "bang-xep-hang",
  "bangMau": [
   "#F2E8D0",
   "#2456A6",
   "#C1272D"
  ],
  "chuyenDong": "nay",
  "boCuc": 2,
  "tenPhongCach": "Sơ đồ quân cờ nghị viện"
 },
 "flotilla-track-diagram": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#0B2A5B",
   "#FFD21F",
   "#FFFFFF"
  ],
  "chuyenDong": "truot",
  "boCuc": "tieu-de-duoi",
  "tenPhongCach": "Sơ đồ vệt hạm đội"
 },
 "polymatter-vector-econ": {
  "hoMau": "boc-tach-chi-phi",
  "bangMau": [
   "#F9F4E8",
   "#64AEA5",
   "#D56242"
  ],
  "chuyenDong": "nay",
  "boCuc": 2,
  "tenPhongCach": "Kinh tế vector màu pastel"
 },
 "realdata-3d-columns": {
  "hoMau": "dua-cot",
  "bangMau": [
   "#DDF9FA",
   "#10151D",
   "#F9D525"
  ],
  "chuyenDong": "truot",
  "boCuc": 1,
  "tenPhongCach": "So chiều cao tượng đài 3D"
 },
 "bazbattles-war-parchment": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#681B20",
   "#485D5B",
   "#D7AB64"
  ],
  "chuyenDong": "truot",
  "boCuc": "tieu-de-duoi",
  "tenPhongCach": "Bản đồ trận đánh giấy da"
 },
 "eastory-frontline-map": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#E9EDED",
   "#736E5B",
   "#D3675E"
  ],
  "chuyenDong": "truot",
  "boCuc": "mac-dinh",
  "tenPhongCach": "Bản đồ mặt trận chuyển động"
 },
 "geohistory-map-chronicle": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#1585AB",
   "#F2F2F2",
   "#F55464"
  ],
  "chuyenDong": "nay",
  "boCuc": "tieu-de-duoi",
  "tenPhongCach": "Tập bản đồ phẳng tua nhanh biên giới"
 },
 "oversimplified-history-stage": {
  "hoMau": "giai-dau-hai",
  "bangMau": [
   "#5DAA2A",
   "#FAF0E7",
   "#C1272D"
  ],
  "chuyenDong": "phong",
  "boCuc": 2,
  "tenPhongCach": "Lịch sử truyện tranh và bản đồ"
 },
 "kurzgesagt-cosmos": {
  "hoMau": "chu-dong",
  "bangMau": [
   "#78EBF9",
   "#12547A",
   "#FF5770"
  ],
  "chuyenDong": "nay",
  "boCuc": "neo-tren",
  "tenPhongCach": "Vũ trụ khoa học vector phẳng"
 },
 "wealth-scale-skyscraper": {
  "hoMau": "ap-phich-du-lieu",
  "bangMau": [
   "#0B1E3A",
   "#FFD349",
   "#FF3B30"
  ],
  "chuyenDong": "truot",
  "boCuc": 2,
  "tenPhongCach": "So kích thước quy mô thành phố 3D"
 },
 "dopamine-brain-spike": {
  "hoMau": "infographic",
  "bangMau": [
   "#000000",
   "#244BFF",
   "#FFF576"
  ],
  "chuyenDong": "mem",
  "boCuc": 3,
  "tenPhongCach": "Sơ đồ đường dẫn thần kinh"
 },
 "clean-vector-explainer": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#EAF6FF",
   "#1B2A4A",
   "#E63B2E"
  ],
  "chuyenDong": "nay",
  "boCuc": "phai",
  "tenPhongCach": "Giải thích vector sạch"
 },
 "astrum-space-odyssey": {
  "hoMau": "tai-lieu-thien-nhien",
  "bangMau": [
   "#04060A",
   "#828377",
   "#D5EEFD"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Bay ngang hành tinh không gian sâu"
 },
 "evolution-agent-blobs": {
  "hoMau": "ho-so-loai",
  "bangMau": [
   "#2B2B30",
   "#4A90D9",
   "#FF7A66"
  ],
  "chuyenDong": "mem",
  "boCuc": 2,
  "tenPhongCach": "Tác nhân giọt tiến hóa"
 },
 "hoog-3d-monolith": {
  "hoMau": "lia-chi-tiet",
  "bangMau": [
   "#DEDBCD",
   "#944347",
   "#C98A37"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Kỹ thuật dân dụng 3D cách điệu"
 },
 "lesics-engineering-3d": {
  "hoMau": "lia-chi-tiet",
  "bangMau": [
   "#FCFCFC",
   "#35363A",
   "#00C848"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Cắt lớp điện cơ 3D"
 },
 "science-scale-journeys": {
  "hoMau": "so-sanh",
  "bangMau": [
   "#05070D",
   "#E87F36",
   "#3D84B2"
  ],
  "chuyenDong": "phong",
  "boCuc": 3,
  "tenPhongCach": "Quy mô hàng không vũ trụ 3D"
 },
 "pharma-moa-whiteboard": {
  "hoMau": "infographic",
  "bangMau": [
   "#FFFFFF",
   "#131315",
   "#0876B5"
  ],
  "chuyenDong": "truot",
  "boCuc": 2,
  "tenPhongCach": "Bảng trắng cơ chế thuốc"
 },
 "machine-cutaway-3d": {
  "hoMau": "lia-chi-tiet",
  "bangMau": [
   "#101418",
   "#C7D4DE",
   "#2ECC71"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Cắt lớp kỹ thuật 3D"
 },
 "engineering-force-diagram": {
  "hoMau": "bieu-do",
  "bangMau": [
   "#1B2340",
   "#2EA8FF",
   "#FFC94D"
  ],
  "chuyenDong": "mem",
  "boCuc": "mac-dinh",
  "tenPhongCach": "Sơ đồ lực kỹ thuật"
 },
 "civic-infra-exploded": {
  "hoMau": "ban-do-vox",
  "bangMau": [
   "#06121F",
   "#2EA8FF",
   "#FFB35C"
  ],
  "chuyenDong": "truot",
  "boCuc": "tieu-de-duoi",
  "tenPhongCach": "Tháo rời hạ tầng đô thị"
 },
 "structural-load-sketch": {
  "hoMau": "infographic",
  "bangMau": [
   "#1D4E6B",
   "#FFFFFF",
   "#E63B2E"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Phác thảo tải trọng kết cấu"
 },
 "industrial-flow-cutaway": {
  "hoMau": "duong-ong-tu-dong",
  "bangMau": [
   "#05070A",
   "#9FB6C4",
   "#FFB35C"
  ],
  "chuyenDong": "mem",
  "boCuc": 2,
  "tenPhongCach": "Cắt lớp dòng chảy công nghiệp"
 },
 "nautical-diagram-cutaway": {
  "hoMau": "lia-chi-tiet",
  "bangMau": [
   "#0A2E4F",
   "#FFFFFF",
   "#B6E34D"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Cắt lớp kỹ thuật hàng hải"
 },
 "organ-physiology-anim": {
  "hoMau": "infographic",
  "bangMau": [
   "#FFFFFF",
   "#AA060D",
   "#213EB2"
  ],
  "chuyenDong": "mem",
  "boCuc": 2,
  "tenPhongCach": "Giải phẫu lâm sàng và dòng máu"
 },
 "cosmos-ambient-odyssey": {
  "hoMau": "tai-lieu-thien-nhien",
  "bangMau": [
   "#02040A",
   "#2E6BFF",
   "#FFC98A"
  ],
  "chuyenDong": "mem",
  "boCuc": 3,
  "tenPhongCach": "Hành trình vũ trụ ambient"
 },
 "speculative-ship-systems": {
  "hoMau": "so-sanh",
  "bangMau": [
   "#05070D",
   "#EDE6D6",
   "#7FD4FF"
  ],
  "chuyenDong": "truot",
  "boCuc": 1,
  "tenPhongCach": "Hệ thống tàu viễn tưởng"
 },
 "globaldata-3d-scale": {
  "hoMau": "ap-phich-du-lieu",
  "bangMau": [
   "#000000",
   "#C0B9B3",
   "#F4F4F4"
  ],
  "chuyenDong": "truot",
  "boCuc": 3,
  "tenPhongCach": "Đấu trường so kích thước 3D tối"
 },
 "domino-chain-3d": {
  "hoMau": "duong-ong-tu-dong",
  "bangMau": [
   "#BFE3F2",
   "#E8E2D4",
   "#2E7D4F"
  ],
  "chuyenDong": "phong",
  "boCuc": 3,
  "tenPhongCach": "Chuỗi domino cấp số nhân"
 },
 "pareto-80-20-lever": {
  "hoMau": "ap-phich-du-lieu",
  "bangMau": [
   "#FFFFFF",
   "#1B2A6B",
   "#E63B2E"
  ],
  "chuyenDong": "nay",
  "boCuc": 3,
  "tenPhongCach": "Năng suất tối giản và đòn bẩy"
 },
 "desktop-stickman-studio": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#F5EFE4",
   "#E67E22",
   "#1E6BFF"
  ],
  "chuyenDong": "truot",
  "boCuc": "phai",
  "tenPhongCach": "Người que trên màn hình máy tính"
 },
 "mindset-minimal-ink": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#2B2B2E",
   "#F5EFE4",
   "#FF6B57"
  ],
  "chuyenDong": "mem",
  "boCuc": "mac-dinh",
  "tenPhongCach": "Tiểu luận tư duy mực tối giản"
 },
 "stick-qa-history": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#3E5C7A",
   "#FFFFFF",
   "#2EC4B6"
  ],
  "chuyenDong": "nay",
  "boCuc": "san-khau",
  "tenPhongCach": "Hỏi đáp lịch sử người que"
 },
 "illustrated-civilization-story": {
  "hoMau": "vlog-dia-diem",
  "bangMau": [
   "#232726",
   "#DCDCDC",
   "#F3C441"
  ],
  "chuyenDong": "phong",
  "boCuc": 2,
  "tenPhongCach": "Lịch sử bảng phấn vẽ tay"
 },
 "domain-knowledge-poster": {
  "hoMau": "ap-phich-du-lieu",
  "bangMau": [
   "#7FB069",
   "#F6C6A5",
   "#E63B2E"
  ],
  "chuyenDong": "phong",
  "boCuc": 3,
  "tenPhongCach": "Bản đồ môn học và áp phích tri thức"
 },
 "cgpgrey-stick-logic": {
  "hoMau": "cau-do",
  "bangMau": [
   "#BFE3F2",
   "#050505",
   "#C21223"
  ],
  "chuyenDong": "mem",
  "boCuc": 3,
  "tenPhongCach": "Logic người que đơn sắc"
 },
 "schooloflife-vintage-collage": {
  "hoMau": "trich-dan",
  "bangMau": [
   "#CE9E54",
   "#F8D5B5",
   "#F74F0E"
  ],
  "chuyenDong": "truot",
  "boCuc": 1,
  "tenPhongCach": "Tiểu luận cắt dán giấy cổ điển"
 },
 "quantum-fluid-shader": {
  "hoMau": "chu-dong",
  "bangMau": [
   "#050816",
   "#00F5D4",
   "#FF007F"
  ],
  "chuyenDong": "truot",
  "boCuc": "neo-tren",
  "tenPhongCach": "Trường sóng óng ánh"
 },
 "swiss-kinetic": {
  "hoMau": "chu-dong",
  "bangMau": [
   "#F4F1EA",
   "#0D0D0D",
   "#FF3B00"
  ],
  "chuyenDong": "truot",
  "boCuc": "neo-tren",
  "tenPhongCach": "Chữ lưới Thụy Sĩ"
 },
 "cyberpunk-glitch": {
  "hoMau": "chu-dong",
  "bangMau": [
   "#FCEE0A",
   "#09090B",
   "#00F0FF"
  ],
  "chuyenDong": "truot",
  "boCuc": "neo-tren",
  "tenPhongCach": "Giao diện glitch công nghiệp"
 },
 "teded-editorial-cutout": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#A5AF9D",
   "#5FB7A5",
   "#F3AF45"
  ],
  "chuyenDong": "truot",
  "boCuc": "trai",
  "tenPhongCach": "Hoạt hình cắt giấy truyện tranh"
 },
 "sports-telestrator": {
  "hoMau": "giai-dau-hai",
  "bangMau": [
   "#2BCE7D",
   "#128455",
   "#FFDA59"
  ],
  "chuyenDong": "mem",
  "boCuc": 2,
  "tenPhongCach": "Bảng chiến thuật thể thao 3D"
 },
 "stickman-a1": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#FFFFFF",
   "#111111",
   "#E4572E"
  ],
  "chuyenDong": "mem",
  "boCuc": "trai",
  "tenPhongCach": "Người que đen trắng cổ điển"
 },
 "stickman-a2": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#FFFFFF",
   "#E63946",
   "#00B4D8"
  ],
  "chuyenDong": "mem",
  "boCuc": "san-khau",
  "tenPhongCach": "Người que pop hiện đại"
 },
 "stickman-a3": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#E8DCC3",
   "#3B2F2F",
   "#E4572E"
  ],
  "chuyenDong": "nay",
  "boCuc": "trai",
  "tenPhongCach": "Người que hang động tiền sử"
 },
 "stickman-a4": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#F6EBDD",
   "#4A3F35",
   "#C96F4A"
  ],
  "chuyenDong": "mem",
  "boCuc": "phai",
  "tenPhongCach": "Kể chuyện ấm cúng"
 },
 "stickman-a5": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#F3E5C3",
   "#1D2433",
   "#B33A3A"
  ],
  "chuyenDong": "mem",
  "boCuc": "phai",
  "tenPhongCach": "Hoạt hình lịch sử"
 },
 "stickman-a6": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#2B1836",
   "#0E0B12",
   "#F2A541"
  ],
  "chuyenDong": "mem",
  "boCuc": "san-khau",
  "tenPhongCach": "Noir hổ phách"
 },
 "stickman-a7": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#F2EDE0",
   "#2E2A26",
   "#B5544A"
  ],
  "chuyenDong": "mem",
  "boCuc": "trai",
  "tenPhongCach": "Hoạt hình ống cao su thập niên 1930"
 },
 "stickman-a9": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#A8D8EA",
   "#FFFFFF",
   "#2A9D8F"
  ],
  "chuyenDong": "truot",
  "boCuc": "trai",
  "tenPhongCach": "Hộp cát voxel"
 },
 "stickman-a10": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#F5EFE0",
   "#33302B",
   "#D96C4A"
  ],
  "chuyenDong": "truot",
  "boCuc": "phai",
  "tenPhongCach": "Hoạt hình giấy stop-motion"
 },
 "stickman-b1": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#FDFDFC",
   "#1D2433",
   "#E4572E"
  ],
  "chuyenDong": "mem",
  "boCuc": "trai",
  "tenPhongCach": "Người que nét tối giản"
 },
 "stickman-b2": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#F4EFE4",
   "#2B2622",
   "#C96F4A"
  ],
  "chuyenDong": "mem",
  "boCuc": "san-khau",
  "tenPhongCach": "Vẽ tay nhiều màu"
 },
 "stickman-b3": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#0B0E14",
   "#F5F7FA",
   "#E4572E"
  ],
  "chuyenDong": "mem",
  "boCuc": "mac-dinh",
  "tenPhongCach": "Ti vi CRT hoài cổ"
 },
 "stickman-b5": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#F7F0E1",
   "#1D2433",
   "#D93A2B"
  ],
  "chuyenDong": "mem",
  "boCuc": "trai",
  "tenPhongCach": "Nhân vật dẫn chương trình"
 },
 "stickman-b7": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#1B2A4A",
   "#FFFFFF",
   "#71C4C0"
  ],
  "chuyenDong": "mem",
  "boCuc": "san-khau",
  "tenPhongCach": "Sân khấu pixel"
 },
 "stickman-b9": {
  "hoMau": "infographic",
  "bangMau": [
   "#FEFEFC",
   "#1A1A1A",
   "#D93A2B"
  ],
  "chuyenDong": "mem",
  "boCuc": 1,
  "tenPhongCach": "Bảng trắng vẽ từng nét"
 },
 "stickman-b10": {
  "hoMau": "nguoi-que",
  "bangMau": [
   "#16233F",
   "#F7FAFF",
   "#7FD4E6"
  ],
  "chuyenDong": "mem",
  "boCuc": "trai",
  "tenPhongCach": "Đời thường"
 },
 "ruot-duoi-hai": {
  "hoMau": "ruot-duoi-hai",
  "bangMau": [
   "#101B3C",
   "#FFF3D6",
   "#FFC531"
  ],
  "chuyenDong": "nay",
  "boCuc": 1,
  "tenPhongCach": "Rượt đuổi hài 2D"
 },
 "giai-dau-hai": {
  "hoMau": "giai-dau-hai",
  "bangMau": [
   "#22143D",
   "#FFF6E5",
   "#FFC531"
  ],
  "chuyenDong": "nay",
  "boCuc": 1,
  "tenPhongCach": "Giải đấu võ hài"
 },
 "ho-so-loai": {
  "hoMau": "ho-so-loai",
  "bangMau": [
   "#F7EFDC",
   "#22301F",
   "#E4572E"
  ],
  "chuyenDong": "mem",
  "boCuc": 1,
  "tenPhongCach": "Hồ sơ loài infographic"
 },
 "ban-do-bao-ton": {
  "hoMau": "ban-do-bao-ton",
  "bangMau": [
   "#0E2A33",
   "#EAF6F2",
   "#FFC531"
  ],
  "chuyenDong": "mem",
  "boCuc": 1,
  "tenPhongCach": "Bản đồ bảo tồn số lượng"
 },
 "tai-lieu-thien-nhien": {
  "hoMau": "tai-lieu-thien-nhien",
  "bangMau": [
   "#0B2418",
   "#F2F7E9",
   "#FFD166"
  ],
  "chuyenDong": "mem",
  "boCuc": 1,
  "tenPhongCach": "Tài liệu thiên nhiên điện ảnh"
 },
 "vlog-dia-diem": {
  "hoMau": "vlog-dia-diem",
  "bangMau": [
   "#87B5C9",
   "#1D2A33",
   "#E4572E"
  ],
  "chuyenDong": "mem",
  "boCuc": 1,
  "tenPhongCach": "Vlog địa điểm du lịch"
 },
 "lia-chi-tiet": {
  "hoMau": "lia-chi-tiet",
  "bangMau": [
   "#BFD9E2",
   "#2A2118",
   "#B45309"
  ],
  "chuyenDong": "mem",
  "boCuc": 1,
  "tenPhongCach": "Lia máy chi tiết thủ công"
 },
 "macbook-3d-showcase": {
  "hoMau": "dang-cu-3d",
  "bangMau": ["#E8EDF2", "#2F6FED", "#111827"],
  "chuyenDong": "phong",
  "boCuc": 1,
  "bienThe": "laptop",
  "tenPhongCach": "Ra mắt laptop titan 3D (bản rút gọn vẽ code)"
 },
 "iphone-spatial-reel": {
  "hoMau": "dang-cu-3d",
  "bangMau": ["#F5EFE6", "#2563EB", "#EC4899"],
  "chuyenDong": "nay",
  "boCuc": 2,
  "bienThe": "dien-thoai",
  "tenPhongCach": "Studio ứng dụng di động (bản rút gọn vẽ code)"
 },
 "canon-ship-turntable": {
  "hoMau": "dang-cu-3d",
  "bangMau": ["#1A1E24", "#EDE6D6", "#E63B2E"],
  "chuyenDong": "mem",
  "boCuc": 1,
  "bienThe": "tau-vu-tru",
  "tenPhongCach": "Bàn xoay tàu điện ảnh (bản rút gọn vẽ code)"
 },
 "fern-3d-crime-room": {
  "hoMau": "dang-cu-3d",
  "bangMau": ["#2B343B", "#8A97A3", "#D83A3A"],
  "chuyenDong": "mem",
  "boCuc": 1,
  "bienThe": "phong-vu-an",
  "tenPhongCach": "Hiện trường đẳng cự (bản rút gọn vẽ code)"
 },
 "finance-diorama-3d": {
  "hoMau": "dang-cu-3d",
  "bangMau": ["#1C2335", "#F9F2D9", "#C95356"],
  "chuyenDong": "mem",
  "boCuc": 2,
  "bienThe": "sa-ban-tai-chinh",
  "tenPhongCach": "Sa bàn tài chính (bản rút gọn vẽ code)"
 },
 "heritage-architecture-walk": {
  "hoMau": "dang-cu-3d",
  "bangMau": ["#F2E3C9", "#8C4A2F", "#B3392E"],
  "chuyenDong": "mem",
  "boCuc": 1,
  "bienThe": "di-san",
  "tenPhongCach": "Dạo kiến trúc di sản (bản rút gọn vẽ code)"
 },
 "ancient-athens-3d": {
  "hoMau": "dang-cu-3d",
  "bangMau": ["#C4DBF2", "#EEF2F5", "#B3392E"],
  "chuyenDong": "mem",
  "boCuc": 3,
  "bienThe": "den-co",
  "tenPhongCach": "Đền cổ điển (bản rút gọn vẽ code)"
 },
 "epichistory-3d-campaign": {
  "hoMau": "dang-cu-3d",
  "bangMau": ["#535660", "#420F45", "#D7AB64"],
  "chuyenDong": "mem",
  "boCuc": 2,
  "bienThe": "chien-dich",
  "tenPhongCach": "Chiến dịch lịch sử (bản rút gọn vẽ code)"
 },
 "blackhole-glsl": {
  "hoMau": "shader-nen",
  "bangMau": ["#090519", "#FFBF52", "#8EEBFF"],
  "chuyenDong": "mem",
  "boCuc": 1,
  "bienThe": "ho-den",
  "tenPhongCach": "Hố đen tương đối tính (bản minh hoạ 2D rút gọn)"
 },
 "nasa-cosmos-sim": {
  "hoMau": "shader-nen",
  "bangMau": ["#060606", "#F67720", "#F9D972"],
  "chuyenDong": "mem",
  "boCuc": 2,
  "bienThe": "quy-dao",
  "tenPhongCach": "Mô phỏng quỹ đạo (bản minh hoạ 2D rút gọn)"
 },
 "cellular-bio-3d": {
  "hoMau": "shader-nen",
  "bangMau": ["#032B34", "#176864", "#FFD349"],
  "chuyenDong": "mem",
  "boCuc": 1,
  "bienThe": "te-bao-sang",
  "tenPhongCach": "Tế bào phát sáng (bản minh hoạ 2D rút gọn)"
 },
 "bio-cellular-micro": {
  "hoMau": "shader-nen",
  "bangMau": ["#CDE7FA", "#EBC184", "#922E48"],
  "chuyenDong": "mem",
  "boCuc": 2,
  "bienThe": "co-quan-te-bao",
  "tenPhongCach": "Cắt lớp tế bào (bản minh hoạ 2D rút gọn)"
 },
 "amerra-medical-3d": {
  "hoMau": "shader-nen",
  "bangMau": ["#E4FFF6", "#F2ACA3", "#A7364F"],
  "chuyenDong": "mem",
  "boCuc": 3,
  "bienThe": "duong-tho",
  "tenPhongCach": "Đường thở y khoa (bản minh hoạ 2D rút gọn)"
 },
 "liquid-glass-manifesto": {
  "hoMau": "shader-nen",
  "bangMau": ["#F4F1EA", "#C0392B", "#7FB3D5"],
  "chuyenDong": "mem",
  "boCuc": 1,
  "bienThe": "kinh-long",
  "tenPhongCach": "Kính lỏng tuyên ngôn (bản xấp xỉ 2D rút gọn)"
 },
 "llm-transformer-3d": {
  "hoMau": "cat-lop-ky-thuat",
  "bangMau": ["#080808", "#58C4DD", "#FFE36A"],
  "chuyenDong": "mem",
  "boCuc": 1,
  "bienThe": "transformer",
  "tenPhongCach": "Transformer (bản sơ đồ rút gọn vẽ code)"
 },
 "intuitive-3d-physics": {
  "hoMau": "cat-lop-ky-thuat",
  "bangMau": ["#000000", "#2563EB", "#EF4444"],
  "chuyenDong": "mem",
  "boCuc": 2,
  "bienThe": "transistor",
  "tenPhongCach": "Vật lý transistor (bản sơ đồ rút gọn vẽ code)"
 },
 "branch-hardware-3d": {
  "hoMau": "cat-lop-ky-thuat",
  "bangMau": ["#1E1E1E", "#C77B4E", "#30D7F4"],
  "chuyenDong": "mem",
  "boCuc": 3,
  "bienThe": "vi-mach",
  "tenPhongCach": "Cắt lớp vi mạch (bản sơ đồ rút gọn vẽ code)"
 },
 "exploded-3d": {
  "hoMau": "cat-lop-ky-thuat",
  "bangMau": ["#101C29", "#C7D4DE", "#42D7FF"],
  "chuyenDong": "truot",
  "boCuc": 1,
  "bienThe": "lop-no",
  "tenPhongCach": "Tháo lớp nút tính toán (bản sơ đồ rút gọn vẽ code)"
 },
 "aviation-design-chronicle": {
  "hoMau": "cat-lop-ky-thuat",
  "bangMau": ["#101820", "#C0C6CC", "#D7A94A"],
  "chuyenDong": "mem",
  "boCuc": 2,
  "bienThe": "may-bay",
  "tenPhongCach": "Cắt lớp hàng không (bản sơ đồ rút gọn vẽ code)"
 },
 "motorsport-crash-replay": {
  "hoMau": "cat-lop-ky-thuat",
  "bangMau": ["#2B2F36", "#D7263D", "#FFD166"],
  "chuyenDong": "nhanh",
  "boCuc": 1,
  "bienThe": "dua-xe",
  "tenPhongCach": "Phát lại va chạm đua xe (bản quỹ đạo 2D rút gọn)"
 },
 "crash-physics-3d": {
  "hoMau": "cat-lop-ky-thuat",
  "bangMau": ["#24272B", "#D8E233", "#A0E9CF"],
  "chuyenDong": "mem",
  "boCuc": 2,
  "bienThe": "va-cham",
  "tenPhongCach": "Vật lý va chạm xe (bản quỹ đạo 2D rút gọn)"
 },
 "anatomy-orbit-tutorial": {
  "hoMau": "cat-lop-ky-thuat",
  "bangMau": ["#343C46", "#B6C3D8", "#C0392B"],
  "chuyenDong": "mem",
  "boCuc": 3,
  "bienThe": "khop-vai",
  "tenPhongCach": "Giải phẫu khớp vai (bản sơ đồ rút gọn vẽ code)"
 },
 "clinical-procedure-3d": {
  "hoMau": "cat-lop-ky-thuat",
  "bangMau": ["#0E4F4A", "#F2ACA3", "#2EC4B6"],
  "chuyenDong": "mem",
  "boCuc": 1,
  "bienThe": "thu-thuat",
  "tenPhongCach": "Thủ thuật lâm sàng (bản timeline bước trừu tượng)"
 },
 "satire-punch-explainer": {
  "hoMau": "nhan-vat-bong",
  "bangMau": ["#000000", "#22D3EE", "#F97316"],
  "chuyenDong": "nay",
  "boCuc": 1,
  "bienThe": "cham-biem",
  "tenPhongCach": "Châm biếm đấm mạnh (bản nhân vật phẳng rút gọn)"
 },
 "infographics-flat-motion": {
  "hoMau": "nhan-vat-bong",
  "bangMau": ["#97CED1", "#D9A947", "#2DC9B3"],
  "chuyenDong": "nay",
  "boCuc": 2,
  "bienThe": "phang-mau-dam",
  "tenPhongCach": "Infographic phẳng màu đậm (bản rút gọn vẽ code)"
 },
 "ai-risk-creature-fable": {
  "hoMau": "nhan-vat-bong",
  "bangMau": ["#1A0505", "#DC2626", "#F5EFE0"],
  "chuyenDong": "mem",
  "boCuc": 1,
  "bienThe": "ngu-ngon",
  "tenPhongCach": "Ngụ ngôn cú và thỏ (bản nhân vật phẳng rút gọn)"
 },
 "kento-bento-blueprint": {
  "hoMau": "nhan-vat-bong",
  "bangMau": ["#10070A", "#FAF3ED", "#B53031"],
  "chuyenDong": "mem",
  "boCuc": 2,
  "bienThe": "cat-giay",
  "tenPhongCach": "Vụ trộm cắt giấy (bản rút gọn vẽ code)"
 },
 "macmave-3d-mystery": {
  "hoMau": "nhan-vat-bong",
  "bangMau": ["#021627", "#82A1B9", "#CC8C48"],
  "chuyenDong": "mem",
  "boCuc": 3,
  "bienThe": "noir-dem",
  "tenPhongCach": "Bí ẩn đêm noir (bản bóng 2D rút gọn)"
 },
 "stickman-a8": {
  "hoMau": "tranh-ve",
  "bangMau": ["#7FB2D9", "#1D2433", "#E4572E"],
  "chuyenDong": "mem",
  "boCuc": 1,
  "bienThe": "gouache",
  "tenPhongCach": "Gouache kiểu Ghibli (bản vẽ code rút gọn, không phải asset sinh ảnh)"
 },
 "stickman-b4": {
  "hoMau": "tranh-ve",
  "bangMau": ["#141A26", "#FFFFFF", "#E4572E"],
  "chuyenDong": "mem",
  "boCuc": 2,
  "bienThe": "sinh-ton",
  "tenPhongCach": "Giật gân sinh tồn (bản vẽ code rút gọn)"
 },
 "stickman-b6": {
  "hoMau": "tranh-ve",
  "bangMau": ["#F2E8D8", "#2B1D19", "#C96F4A"],
  "chuyenDong": "nay",
  "boCuc": 3,
  "bienThe": "meme",
  "tenPhongCach": "Truyện meme động (bản vẽ code rút gọn, không phải asset sinh ảnh)"
 },
 "stickman-b8": {
  "hoMau": "tranh-ve",
  "bangMau": ["#F3DFA7", "#4A2F1D", "#D9A441"],
  "chuyenDong": "mem",
  "boCuc": 1,
  "bienThe": "than-thoai",
  "tenPhongCach": "Thần thoại Hy Lạp (bản vẽ code rút gọn, không phải asset sinh ảnh)"
 },
 "ong-tu-ghi-so": {
  "hoMau": "ong-tu",
  "bangMau": [
   "#79C8F2",
   "#123524",
   "#FFD93D"
  ],
  "chuyenDong": "nay",
  "boCuc": 1,
  "tenPhongCach": "Ông Tư ghi sổ mùa vụ (bộ vẽ riêng của nhóm)"
 },
 "bom-phu-ong-lang-que": {
  "hoMau": "lang-que",
  "bangMau": ["#79C8F2", "#123524", "#FFD93D"],
  "chuyenDong": "nay",
  "boCuc": 1,
  "tenPhongCach": "Bờm và Phú Ông làng quê (thư viện làng quê của Bom)"
 },
 "bom-trang-quynh": {
  "hoMau": "trang-quynh",
  "bangMau": ["#8FD4F7", "#3A2410", "#FFD93D"],
  "chuyenDong": "nay",
  "boCuc": 1,
  "tenPhongCach": "Bờm Trạng Quỳnh (quy trình 2,5D của nhóm)"
 }
};
export function timPreset(slug) {
  return PRESET_PHONG_CACH[slug] || null;
}
