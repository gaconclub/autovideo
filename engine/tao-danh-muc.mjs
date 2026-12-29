#!/usr/bin/env node
// Tao phong-cach.json tu styles/INDEX.md cua repo explainer-video.
// Dung: node tao-danh-muc.mjs [duong-dan-INDEX.md] [duong-dan-output.json]
// Mac dinh INDEX: ../../explainer-video/styles/INDEX.md (tu thu muc engine nay,
// tuc repo explainer-video nam canh repo explainer-website trong cung thu muc cha).
// Ban dich tieng Viet (ten / moTa / dungKhi) nam trong bang DICH ben duoi, khoa theo slug.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const thuMucEngine = dirname(fileURLToPath(import.meta.url));
const duongDanIndex = process.argv[2]
  ? resolve(process.cwd(), process.argv[2])
  : resolve(thuMucEngine, '../../explainer-video/styles/INDEX.md');
const duongDanOutput = process.argv[3]
  ? resolve(process.cwd(), process.argv[3])
  : resolve(thuMucEngine, 'phong-cach.json');

const NHOM = [
  { so: '01', slug: 'san-pham', ten: '01 Sản phẩm & ứng dụng' },
  { so: '02', slug: 'shorts-viral', ten: '02 Shorts viral & đếm ngược' },
  { so: '03', slug: 'ai-cong-nghe', ten: '03 AI & công nghệ' },
  { so: '04', slug: 'dieu-tra', ten: '04 Điều tra & tội phạm thật' },
  { so: '05', slug: 'kinh-doanh-ban-do', ten: '05 Kinh doanh, tiền & bản đồ thế giới' },
  { so: '06', slug: 'nguyen-ly-3d', ten: '06 Nguyên lý hoạt động & cắt lớp 3D' },
  { so: '07', slug: 'tu-duy-tam-ly', ten: '07 Tư duy, tâm lý & sách' },
  { so: '08', slug: 'dien-anh', ten: '08 Tiểu luận điện ảnh & nghệ thuật hình ảnh' },
];

// Chi 3 phong cach da co mau canh noi bo dien duoc bang kich ban (engine/mau-canh).
const MAU_TUONG_DUONG = {
  'vox-halftone': 'ban-do-vox',
  'kinetic-stomp-drums': 'chu-dong',
  'stat-chart-race': 'bieu-do',
};

// slug: [ten tieng Viet, moTa 1 cau, dungKhi]
const DICH = {
  // 01 San pham & ung dung
  'macbook-3d-showcase': ['Ra mắt laptop titan 3D', 'Giới thiệu laptop bằng cảnh 3D trong studio sáng, hợp ra mắt SaaS và công cụ lập trình.', 'Ra mắt sản phẩm, đăng Product Hunt, thông báo trên X'],
  'saas-spatial-tour': ['Tham quan giao diện kính không gian', 'Dẫn người xem đi qua giao diện SaaS dạng kính mờ trong không gian 3D.', 'Giới thiệu SaaS B2B, không gian làm việc AI, tính năng đám mây'],
  'iphone-spatial-reel': ['Studio 3D cho ứng dụng di động', 'Trưng bày ứng dụng điện thoại trong studio 3D ấm áp như quảng cáo ra mắt.', 'Ra mắt app iOS/Android, trợ lý giọng nói AI, fintech'],
  'spatial-command-k': ['Thanh lệnh Command-K phát sáng', 'Đặt thanh lệnh tắt ở trung tâm để khoe tốc độ của công cụ lập trình và hạ tầng.', 'Công cụ năng suất cho dev, CLI/IDE AI, nền tảng API'],
  'github-3d-skyline': ['Đường chân trời commit 3D', 'Biến lịch sử commit thành dãy cột 3D như đường chân trời thành phố.', 'Thông báo repo mã nguồn mở, tổng kết năm của lập trình viên'],
  'bento-keynote': ['Lưới Bento kiểu keynote', 'Xếp sáu thông số nổi bật vào lưới ô vuông như buổi ra mắt của Apple.', 'Ra mắt phần cứng, tổng kết năng lực và điểm chuẩn mô hình AI'],
  'product-hunt-teaser': ['Phim ngắn ngày ra mắt', 'Trailer ngắn đi từ vấn đề tới giải pháp cho ngày lên sóng Product Hunt.', 'Chiến dịch Product Hunt, giới thiệu SaaS độc lập'],
  'before-after-ux-slider': ['Thanh trượt trước và sau', 'Kéo thanh chia màn hình để so sánh giao diện cũ và mới.', 'Ra mắt bản thiết kế lại, case study UX, tối ưu thanh toán'],
  'pricing-tier-magnet': ['Đèn rọi gói giá SaaS', 'Chiếu sáng gói Pro trong bảng giá để dẫn mắt tới lựa chọn muốn bán.', 'Ra mắt bảng giá SaaS, giải thích chu kỳ thanh toán'],
  'founder-mrr-milestone': ['Cột mốc doanh thu nhà sáng lập', 'Kể cột mốc doanh thu đầu tiên của sản phẩm đăng ký theo tháng.', 'Cập nhật của founder, ra mắt sản phẩm thu phí thuê bao'],
  'glb-3d-showcase': ['Trưng bày mô hình 3D tự nạp', 'Đặt mô hình .glb của riêng bạn lên sân khấu 3D xoay quanh vật thể.', 'Khoe sản phẩm Blender, cắt lớp cơ khí, phần cứng viễn tưởng'],
  // 02 Shorts viral & dem nguoc
  'kinetic-stomp-drums': ['Chữ đập theo nhịp trống', 'Chữ lớn tràn màn hình đập theo nhịp trống, dừng ngón tay người lướt.', 'Teaser sản phẩm, mở đầu Shorts/TikTok cần gây chú ý ngay'],
  'social-thread-viral': ['Bóc tách chuỗi bài và đoạn chat', 'Mổ xẻ một chuỗi bài viral hoặc đoạn chat bị rò rỉ thành từng ý rõ ràng.', 'Kể chuyện xây dựng công khai, phân tích ROI SaaS'],
  'year-wrapped-recap': ['Tổng kết năm kiểu Wrapped', 'Tóm tắt một năm bằng các thẻ hình học rực rỡ như Spotify Wrapped.', 'Tổng kết năm cho sản phẩm, nhà sáng tạo, cộng đồng'],
  'satire-punch-explainer': ['Giải thích châm biếm đấm mạnh', 'Giải thích khoa học công nghệ bằng giọng mỉa mai, nhịp nhanh và câu chốt gắt.', 'Chủ đề khoa học hài hước, thói quen học tập, mẹo năng suất đáng ngờ'],
  'quiz-countdown-hook': ['Câu đố đếm ngược 5 giây', 'Đặt câu đố không gian rồi đếm ngược để người xem kịp đoán đáp án.', 'Đố vui tư duy, khởi động lớp học, Shorts tương tác'],
  'receipt-expose-scroll': ['Cuộn hóa đơn bóc chi phí', 'Cuộn dài một hóa đơn liệt kê từng khoản để lộ tổng chi phí gây sốc.', 'Bóc tách phí thanh toán, ngân sách du lịch'],
  'day30-challenge-tracker': ['Bảng điểm thử thách 30 ngày', 'Theo dõi kết quả từng ngày của một thử thách kiếm tiền hoặc thói quen.', 'Thử nghiệm nghề tay trái, tổng kết thói quen theo tháng'],
  'quote-highlighter-reel': ['Tô sáng câu trích trong sách', 'Dùng bút dạ quang gạch dưới câu hay trên trang sách in đẹp.', 'Thơ nguyên tác, trích nhật ký đọc sách'],
  'viral-retention-hook': ['Móc giữ chân 3 giây đầu', 'Mổ xẻ cú ngắt nhịp trong 3 giây đầu khiến người xem không lướt đi.', 'Dạy dựng video ngắn, phân tích hook giữ chân'],
  'casually-minimal-doodle': ['Người que vẽ nguệch ngoạc tỉnh bơ', 'Kể chuyện bằng nét vẽ người que tối giản và giọng hài khô.', 'Châm biếm nơi làm việc, tâm lý xã hội'],
  'infographics-flat-motion': ['Infographic phẳng màu đậm', 'Kể chuyện kinh tế và chính sách bằng hình phẳng chuyển động bão hòa màu.', 'Giải thích kinh tế, câu chuyện chính sách công'],
  // 03 AI & cong nghe
  'agent-swarm-orch': ['Sơ đồ bầy tác nhân AI', 'Vẽ mạng lưới nhiều tác nhân AI phối hợp như một dàn nhạc điều phối.', 'Ra mắt framework đa tác nhân, demo pipeline tự động'],
  'cinema-code-diff': ['So sánh mã và biểu đồ lửa', 'Cho thấy đoạn mã trước và sau tối ưu kèm biểu đồ lửa hiệu năng.', 'Ghi chú phát hành công cụ dev, case study tăng tốc độ'],
  'cli-terminal-launch': ['Tham quan terminal kính mờ', 'Gõ lệnh trong terminal kính mờ để khoe công cụ dòng lệnh từ số 0.', 'Ra mắt CLI mã nguồn mở, trailer cho README GitHub'],
  'llm-transformer-3d': ['Ma trận thần kinh và toán 3D', 'Trực quan hóa kiến trúc mô hình ngôn ngữ lớn bằng ma trận 3D.', 'Giải thích LLM, tóm tắt bài báo nghiên cứu AI'],
  'system-arch-iso': ['Sơ đồ đám mây đẳng cự', 'Vẽ kiến trúc hệ thống dạng khối đẳng cự dễ theo dõi từng thành phần.', 'Thiết kế hệ thống, hạ tầng đám mây, hậu kiểm sự cố'],
  'algorithm-manim-canvas': ['Trực quan hóa thuật toán', 'Cho các sóng tìm kiếm chạy đua trên canvas để so sánh thuật toán.', 'Đường đi ngắn nhất, so sánh thuật toán tìm kiếm'],
  'intuitive-3d-physics': ['Vật lý 3D trực quan', 'Mô phỏng điện trường và dòng điện trong linh kiện bằng hình 3D dễ hiểu.', 'Transistor và mạch điện, điện tích và trường điện'],
  'kinetic-data-poster': ['Áp phích dữ liệu động', 'Biến số liệu quý thành áp phích chuyển động giàu năng lượng.', 'Ra mắt xe điện và phần cứng, kết quả kinh doanh theo quý'],
  'stat-chart-race': ['Đua biểu đồ cột theo thời gian', 'Các cột xếp hạng chạy đua qua nhiều năm để thấy ngôi đầu đổi chủ.', 'Xếp hạng dài hạn, mức độ phổ biến công nghệ theo thời gian'],
  'ai-risk-creature-fable': ['Ngụ ngôn thí nghiệm tư duy AI', 'Kể rủi ro AI bằng truyện ngụ ngôn minh họa các sinh vật dễ thương.', 'Căn chỉnh AI, hack phần thưởng, quyền lực và giám sát'],
  'ai-automation-pipeline': ['Đường ống tự động hóa AI', 'Cho thấy quy trình nội dung và khách hàng tiềm năng chạy tự động đầu cuối.', 'Tự động hóa xuất bản, demo tạo khách hàng tiềm năng'],
  'old-vs-new-workflow': ['So sánh thủ công và AI chia đôi', 'Chia màn hình đặt cách làm tay cạnh cách làm bằng AI trên cùng một việc.', 'So sánh quy trình dựng, đo thời gian của nhà sáng tạo'],
  'prompt-to-profit-loop': ['Bánh đà nội dung đa kênh', 'Một ý tưởng quay vòng thành nhiều phiên bản cho nhiều nền tảng.', 'Tái sử dụng nội dung, ra mắt bản tin'],
  'side-hustle-scoreboard': ['Bảng điểm lợi tức nghề tay trái', 'Chấm điểm và xếp hạng các mô hình kiếm tiền trên cùng một bảng.', 'So sánh kinh doanh của nhà sáng tạo, case study ROI'],
  'api-cost-showdown': ['Đối đầu chi phí SaaS và mã nguồn mở', 'So chi phí thuê bao trả phí với tự vận hành mã nguồn mở từng khoản.', 'Kiểm toán ngân sách phần mềm, đánh giá hệ thống tự host'],
  'local-vs-cloud-stack': ['Kiến trúc AI đám mây và tại máy', 'Lần theo prompt của bạn đi lên đám mây hay ở lại máy cá nhân.', 'Demo suy luận ngoại tuyến, giải thích chi phí đám mây'],
  'tool-stack-blueprint': ['Bản vẽ bộ công cụ một người', 'Xếp lớp toàn bộ công cụ của một studio một người như bản vẽ kỹ thuật.', 'Tham quan quy trình sáng tạo, giải thích pipeline sản xuất'],
  'branch-hardware-3d': ['Cắt lớp vi mạch 3D', 'Đi vào trong bộ xử lý, từ cấp nguồn tới một công tắc bóng bán dẫn.', 'Kiến trúc CPU và điện tử, mổ xẻ sản phẩm'],
  // 04 Dieu tra & toi pham that
  'coldfusion-empire': ['Phim tài liệu đế chế công nghệ tối', 'Kể lịch sử một đế chế công nghệ bằng tông tài liệu trầm và dữ liệu lớn.', 'Lịch sử công nghệ, chuỗi cung ứng bán dẫn'],
  'vox-halftone': ['Bản đồ địa hình báo chí Vox', 'Bản đồ nổi hạt halftone kèm chú thích bút dạ quang kiểu báo chí giải thích.', 'Quy hoạch đô thị, kiến trúc, so sánh địa lý'],
  'magnates-corkboard': ['Bảng bằng chứng điều tra', 'Ghim tài liệu, ảnh và dây nối trên bảng bần để lần theo dòng tiền.', 'Điều tra sở hữu offshore, kế toán pháp y, chuyển khoản'],
  'split-timeline-heist': ['Vụ trộm hai dòng thời gian', 'Chạy song song hai dòng thời gian để dựng lại vụ trốn thoát từng giây.', 'Dựng lại vụ trộm và đào tẩu, lời kể nhân chứng song song'],
  'sunnyv2-rise-fall': ['Tài liệu thăng trầm nhà sáng tạo', 'Theo dõi một kênh lên đỉnh rồi sụp đổ qua số liệu khán giả theo năm.', 'Hồi cố nhà sáng tạo, câu chuyện phân tích khán giả'],
  'aviation-blackbox-radar': ['Radar chuyến bay và hộp đen', 'Dựng lại đường bay trên radar kèm dòng thời gian hộp đen.', 'Tái hiện dữ liệu bay, trực quan hóa vệt kiểm soát không lưu'],
  'fern-3d-crime-room': ['Hiện trường tội phạm 3D đẳng cự', 'Dựng căn phòng vụ án dạng khối 3D để lần theo vị trí từng người.', 'Điều tra không gian, dòng thời gian nhân chứng'],
  'ponzi-pyramid-collapse': ['Kim tự tháp Ponzi sụp đổ 3D', 'Cho dòng tiền của mô hình Ponzi chảy rồi cạn khiến tháp đổ sập.', 'Giải thích lừa đảo Ponzi, minh họa căng thẳng thanh khoản'],
  'dayone-docu-essay': ['Tiểu luận mực đơn sắc điểm đỏ', 'Nét vẽ xám lạnh với một điểm đỏ duy nhất cho bài luận cá nhân sâu lắng.', 'Tiểu luận về sự chú ý và giấc ngủ, chi phí ẩn'],
  'aviation-design-chronicle': ['Cắt lớp hàng không điện ảnh 3D', 'Kể lịch sử thiết kế máy bay bằng cảnh cắt lớp 3D như phim điện ảnh.', 'Lịch sử thiết kế máy bay dân dụng, cắt lớp kỹ thuật'],
  'kento-bento-blueprint': ['Bản vẽ vụ trộm cắt giấy', 'Kể vụ án bằng nhân vật cắt giấy như bảng phân cảnh truyện tranh.', 'Dựng lại vụ trộm, lời kể nhân chứng'],
  'lemmino-noir-dossier': ['Hồ sơ bí ẩn tối giản đen', 'Mở hồ sơ vụ án lịch sử trong không gian tối, chữ ít và căng thẳng.', 'Điều tra lịch sử, lời kể nhân chứng'],
  'epichistory-3d-campaign': ['Chiến dịch lịch sử 3D khí quyển', 'Đưa quân đội cổ đại di chuyển trên địa hình 3D đầy sương khói.', 'Chiến dịch cổ đại, lịch sử hải quân'],
  'macmave-3d-mystery': ['Cảnh bí ẩn đêm 3D noir', 'Dựng cảnh tìm kiếm ban đêm 3D u ám như phim noir.', 'Tìm kiếm ban đêm, dựng lại lời kể nhân chứng'],
  // 05 Kinh doanh, tien & ban do the gioi
  '3d-globe-network': ['Mạng cáp biển và quỹ đạo 3D', 'Theo tín hiệu vượt đại dương qua cáp biển và vệ tinh trên quả địa cầu 3D.', 'Hạ tầng đám mây toàn cầu, cáp biển và vệ tinh'],
  'geopolitics-chokepoint': ['Bản đồ địa chính trị 3D', 'Zoom vào điểm nghẽn hàng hải quyết định dòng dầu khí của thế giới.', 'Tài liệu địa chính trị thương mại biển, chuỗi dầu và LNG'],
  'wealth-compounding': ['Tài chính biên tập và lãi kép', 'Giải thích xây dựng tài sản bằng đồ thị lãi kép tối giản, rõ ràng.', 'Tài chính cá nhân, tái đầu tư cổ tức, phân bổ tài sản'],
  'macro-cycle-clock': ['Bánh răng chu kỳ kinh tế vĩ mô', 'Cho các bánh răng tín dụng, lãi suất và lạm phát ăn khớp quay vòng.', 'Chu kỳ kinh tế vĩ mô, ngân hàng trung ương, thanh khoản'],
  'rich-vs-broke-cashflow': ['Sơ đồ dòng tiền hai con đường', 'Đặt hai cách tiêu cùng một đồng lương cạnh nhau để thấy kết cục khác nhau.', 'Dòng tiền hộ gia đình, mô hình thu nhập nhà sáng tạo'],
  'inflation-basket-shrink': ['Sức mua và hàng hóa teo nhỏ', 'Cùng một tờ tiền mua giỏ hàng ngày càng ít qua các năm lạm phát.', 'So sánh CPI, sản phẩm bị giảm dung lượng'],
  'spotlight-map-flyover': ['Bản đồ địa hình tối rọi đèn', 'Bay qua bản đồ địa hình tối với vệt đèn rọi vào điểm câu chuyện.', 'Hậu cần đảo, trung chuyển cảng biển'],
  'empire-territory-timelapse': ['Bản đồ chinh phục thị trường tua nhanh', 'Vùng phủ thị trường lan rộng trên bản đồ theo thời gian tua nhanh.', 'Tập trung thị trường, lịch trình mở rộng theo vùng'],
  'battle-map-tactics': ['Bản đồ chiến thuật trận đánh', 'Mổ xẻ một trận đánh cổ điển bằng mũi tên bao vây trên bản đồ nổi.', 'Tài liệu lịch sử cổ đại, dựng lại chiến trường'],
  'billion-dark-cinema': ['Tiểu luận tài sản tối giản đen', 'Đường cong tích lũy lặng lẽ trong không gian đen cho bài luận tiết kiệm.', 'Tiểu luận ngắn về tiết kiệm, kiên nhẫn, tăng trưởng kép'],
  'metro-line-growth': ['Mạng tàu điện ngầm lớn dần', 'Các tuyến metro mọc thêm theo từng thập kỷ trên bản đồ thành phố.', 'Lịch sử metro, kế hoạch mở rộng đường sắt'],
  'ops-room-track': ['Vệt radar chiến thuật hải quân', 'Chấm vị trí hạm đội và máy bay theo thời gian thực như phòng tác chiến.', 'Lịch sử hàng hải hoạt hình, dòng thời gian di chuyển lực lượng'],
  'military-toe-cards': ['Thẻ biên chế quân sự', 'Xếp quân số và trang bị của một đơn vị thành bộ thẻ dễ so sánh.', 'Sơ đồ tổ chức đơn vị, kiểm kê trang bị minh họa'],
  'siege-fortress-diagram': ['Sơ đồ pháo đài bị vây hãm', 'Cắt lớp pháo đài cảng và dòng thời gian cuộc vây hãm kéo dài.', 'Biên niên vây hãm, thành phố cảng kiên cố'],
  'naval-convoy-chart': ['Biểu đồ đoàn tàu hộ tống', 'Vẽ đường đi của đoàn tàu buôn và tàu hộ tống trong trận hải chiến.', 'Tài liệu lịch sử hải quân, tuyến vận tải biển'],
  'polity-year-morph': ['Tập bản đồ chính trị từng năm', 'Biên giới các đế chế biến hình năm này qua năm khác trên bản đồ.', 'Địa lý chính trị, thay đổi biên giới lịch sử'],
  'empire-rank-timeline': ['Dòng thời gian xếp hạng đế chế', 'So diện tích các đế chế lớn nhất qua các đỉnh cao lịch sử.', 'Địa lý lịch sử, so sánh lãnh thổ'],
  'border-microcartography': ['Vi bản đồ biên giới', 'Zoom sát các vùng đất lọt thỏm và exclave kỳ lạ giữa các nước.', 'Vùng đất lọt trong nước khác, địa lý chính trị'],
  'geo-puzzle-diagram': ['Câu đố địa lý', 'Giải thích những nghịch lý địa lý như cảng cổ nay nằm sâu trong đất liền.', 'Đường bờ biển cổ và cảng thất lạc, nước không giáp biển'],
  'nation-animated-chronicle': ['Biên niên sử quốc gia hoạt hình', 'Kể lịch sử một quốc gia qua các lần chia cắt và tái hợp trên bản đồ.', 'Lịch sử quốc gia, biên giới dịch chuyển'],
  'rise-fall-map-essay': ['Nhân vật lịch sử phẳng và bản đồ', 'Nhân vật nét đậm kể chuyện ngoại giao trên bản đồ phẳng tối giản.', 'Lịch sử ngoại giao, thay đổi lãnh thổ'],
  'ancient-civ-mapboard': ['Bảng bản đồ văn minh cổ', 'Đặt các nền văn minh cổ lên bảng bản đồ để lần theo di cư và định cư.', 'Giải thích lịch sử cổ đại, bản đồ di cư'],
  'token-senate-diagram': ['Sơ đồ quân cờ nghị viện', 'Dùng quân cờ trên mặt phẳng để cho thấy phe phái bỏ phiếu và đổi phe.', 'Bỏ phiếu nghị viện, tái sắp xếp phe phái'],
  'flotilla-track-diagram': ['Sơ đồ vệt hạm đội', 'Theo hai dòng sự kiện hải chiến song song bằng vệt đường đi của tàu.', 'Lịch sử hải quân, dòng thời gian sự kiện song song'],
  'finance-diorama-3d': ['Sa bàn lịch sử tài chính 3D', 'Dựng cảnh thị trường chứng khoán xưa thành sa bàn thu nhỏ sống động.', 'Lịch sử thị trường chứng khoán, điều tra ngân hàng'],
  'polymatter-vector-econ': ['Kinh tế vector màu pastel', 'Giải thích giá bán lẻ và hậu cần bằng hình vector dịu màu, ít chữ.', 'Định giá bán lẻ, hậu cần chặng cuối'],
  'realdata-3d-columns': ['So chiều cao tượng đài 3D', 'Xếp các tượng đài khổng lồ cạnh nhau trong không gian 3D đúng tỉ lệ.', 'Chiều cao tượng đài, xếp hạng quốc tế'],
  'bazbattles-war-parchment': ['Bản đồ trận đánh giấy da', 'Quân đội và huy hiệu di chuyển trên bản đồ cổ như giấy da vẽ tay.', 'Lịch sử chiến dịch, bản đồ biên giới'],
  'eastory-frontline-map': ['Bản đồ mặt trận chuyển động', 'Chiến tuyến và các tập đoàn quân tiến lùi trên bản đồ theo từng ngày.', 'Bản đồ chiến dịch lịch sử, lãnh thổ thay đổi theo thời gian'],
  'geohistory-map-chronicle': ['Tập bản đồ phẳng tua nhanh biên giới', 'Biên giới quốc gia thay đổi tua nhanh trên bản đồ phẳng sạch sẽ.', 'Thay đổi biên giới, lịch sử ngoại giao'],
  'oversimplified-history-stage': ['Lịch sử truyện tranh và bản đồ', 'Nhân vật hoạt hình ngộ nghĩnh diễn lại chiến dịch lịch sử trên bản đồ.', 'Hài hước lịch sử, bản đồ chiến dịch hoạt hình'],
  // 06 Nguyen ly hoat dong & cat lop 3D
  'blackhole-glsl': ['Hố đen tương đối tính', 'Mô phỏng thấu kính hấp dẫn quanh hố đen bằng shader thời gian thực.', 'Vật lý thiên văn, khoa học cứng, ra mắt công cụ tính toán'],
  'exploded-3d': ['Cắt lớp nút tính toán 3D', 'Tháo rời siêu chip AI và hệ làm mát lỏng thành từng lớp 3D.', 'Bộ tăng tốc AI, đóng gói tiên tiến, thiết kế tản nhiệt'],
  'kurzgesagt-cosmos': ['Vũ trụ khoa học vector phẳng', 'Kể chuyện khoa học bằng nhân vật vector phẳng màu rực và cảnh vũ trụ.', 'Thí nghiệm ánh sáng và màu sắc, truyện khoa học có nhân vật'],
  'bio-cellular-micro': ['Cắt lớp giải phẫu và tế bào', 'Đi vào trong cơ quan và tế bào bằng hình cắt lớp y khoa rõ nét.', 'Giải phẫu lâm sàng, sinh lý tế bào'],
  'wealth-scale-skyscraper': ['So kích thước quy mô thành phố 3D', 'Xếp các khối tiền thành tòa nhà để cảm nhận triệu và tỷ khác nhau ra sao.', 'So sánh triệu với tỷ, bậc độ lớn'],
  'dopamine-brain-spike': ['Sơ đồ đường dẫn thần kinh', 'Vẽ đường dẫn dopamine và phần thưởng trong não như sơ đồ y khoa.', 'Hệ phần thưởng, tiểu luận tâm lý thói quen'],
  'clean-vector-explainer': ['Giải thích vector sạch', 'Giải thích vòng lặp thói quen bằng hình vector tối giản, chuyển động êm.', 'Hình thành thói quen, khoa học hành vi, vòng phản hồi'],
  'motorsport-crash-replay': ['Phát lại tai nạn đua xe', 'Dựng lại pha va chạm trên đường đua 3D kèm số liệu lực G.', 'Phân tích sự cố đua, giải thích luồng khí trượt'],
  'heritage-architecture-walk': ['Dạo kiến trúc di sản', 'Đi bộ ảo qua công trình cổ được dựng lại từng viên đá.', 'Tham quan di sản ảo, tái dựng kiến trúc'],
  'amerra-medical-3d': ['Cắt lớp mô y khoa 3D', 'Theo giọt thuốc đi qua đường thở trong mô hình cơ quan 3D lâm sàng.', 'Giải phẫu đường thở, hoạt hình thiết bị dược phẩm'],
  'ancient-athens-3d': ['Tái dựng đền cổ điển 3D', 'Bay qua đền Parthenon và cổng thành Athens dựng hoàn toàn bằng 3D.', 'Kiến trúc cổ điển, tham quan di chỉ khảo cổ'],
  'astrum-space-odyssey': ['Bay ngang hành tinh không gian sâu', 'Bay cùng tàu vũ trụ qua các hành tinh ra ngoài hệ mặt trời.', 'Bay ngang hành tinh, giải phẫu tàu vũ trụ'],
  'cellular-bio-3d': ['Sinh học hiển vi 3D phát sáng', 'Vào trong tế bào xem động cơ ATP và phân tử hoạt động phát sáng.', 'Sinh học tế bào, cơ chế tác dụng phân tử'],
  'crash-physics-3d': ['Quỹ đạo xe và vật lý va chạm 3D', 'Mô phỏng quỹ đạo và cú va chạm của xe để phân tích động lực học.', 'Động lực học xe, phát lại va chạm'],
  'evolution-agent-blobs': ['Tác nhân giọt tiến hóa', 'Các giọt mô phỏng tiến hóa qua nhiều thế hệ để thấy hợp tác nảy sinh.', 'Lý thuyết trò chơi tiến hóa, mô phỏng dựa trên tác nhân'],
  'hoog-3d-monolith': ['Kỹ thuật dân dụng 3D cách điệu', 'Công trình cầu đường chuyển động như khối kiến trúc điện ảnh.', 'Kỹ thuật dân dụng, kiến trúc chuyển động'],
  'lesics-engineering-3d': ['Cắt lớp điện cơ 3D', 'Tháo động cơ không chổi than để xem nó quay quạt như thế nào.', 'Máy điện và truyền động, điện từ học'],
  'science-scale-journeys': ['Quy mô hàng không vũ trụ 3D', 'Leo từ mặt đất lên tầng mây rồi ra quy mô vũ trụ theo từng bậc.', 'Tài liệu hàng không, vật lý mặt trời'],
  'pharma-moa-whiteboard': ['Bảng trắng cơ chế thuốc', 'Vẽ cơ chế tác dụng của thuốc trên bảng trắng từng bước rõ ràng.', 'Cơ chế thuốc, dược lý thụ thể'],
  'machine-cutaway-3d': ['Cắt lớp kỹ thuật 3D', 'Mở thân máy xúc ủi để xem thủy lực nâng lưỡi gạt ra sao.', 'Thiết bị xây dựng, hệ thủy lực'],
  'engineering-force-diagram': ['Sơ đồ lực kỹ thuật', 'Vẽ lực và cân bằng trên vật thể để giải thích phương trình cơ học.', 'Cơ học chất lưu và thủy lực, sơ đồ vật tự do'],
  'civic-infra-exploded': ['Tháo rời hạ tầng đô thị', 'Nổ tung lớp cáp quang biển và mạng lưới đô thị thành từng tầng.', 'Cáp quang biển và băng thông đô thị, sưởi quận và ống nước'],
  'structural-load-sketch': ['Phác thảo tải trọng kết cấu', 'Vẽ tay cách tường chắn đất đứng vững dưới áp lực đất.', 'Bài giảng kỹ thuật dân dụng, ôn thi cơ học kết cấu'],
  'industrial-flow-cutaway': ['Cắt lớp dòng chảy công nghiệp', 'Đi qua tháp chưng cất nhà máy lọc dầu để xem tách dầu thô.', 'Tham quan nhà máy hóa chất, đào tạo quy trình công nghiệp'],
  'nautical-diagram-cutaway': ['Cắt lớp kỹ thuật hàng hải', 'Cắt ngang thân tàu để giải thích nổi và ổn định trên biển.', 'Thiết kế tàu và kiến trúc hải quân, bài học sức nổi'],
  'anatomy-orbit-tutorial': ['Hướng dẫn giải phẫu xoay quanh 3D', 'Xoay quanh khớp vai 3D để học bốn cơ chóp xoay và điểm bám.', 'Giải phẫu cơ xương, hướng dẫn điểm bám cơ'],
  'organ-physiology-anim': ['Giải phẫu lâm sàng và dòng máu', 'Theo dòng máu trở về tim trong hình giải phẫu sạch, dễ theo dõi.', 'Thành phần máu, mốc giải phẫu'],
  'clinical-procedure-3d': ['Thủ thuật lâm sàng và sinh nở 3D', 'Minh họa phẫu thuật và sinh mổ bằng mô hình 3D cho bệnh nhân.', 'Giáo dục sinh nở, hướng dẫn phẫu thuật cho bệnh nhân'],
  'cosmos-ambient-odyssey': ['Hành trình vũ trụ ambient', 'Trôi chậm qua vũ trụ quan sát được với lời dẫn thiên văn trầm.', 'Tài liệu thiên văn có lời dẫn, so sánh khoảng cách vũ trụ'],
  'speculative-ship-systems': ['Hệ thống tàu viễn tưởng', 'Cắt lớp hệ đẩy và hệ thống của tàu vũ trụ hư cấu.', 'Tham quan tàu viễn tưởng, cắt lớp hệ đẩy'],
  'canon-ship-turntable': ['Bàn xoay tàu điện ảnh', 'Xoay tàu viễn tưởng trên bàn xoay để phê bình thiết kế và tỉ lệ.', 'Phê bình thiết kế tàu viễn tưởng, so kích thước phương tiện'],
  'globaldata-3d-scale': ['Đấu trường so kích thước 3D tối', 'Xếp các thế giới và vật thể cạnh nhau trong studio đen đúng tỉ lệ.', 'Đường kính mặt trăng và hành tinh, mẫu vật lịch sử tự nhiên'],
  'nasa-cosmos-sim': ['Mô phỏng quỹ đạo khoa học', 'Mô phỏng ánh sáng quanh hố đen và đài quan sát không gian chuẩn khoa học.', 'Đài quan sát không gian, dòng chảy sao'],
  // 07 Tu duy, tam ly & sach
  'domino-chain-3d': ['Chuỗi domino cấp số nhân', 'Quân domino lớn dần đổ nối tiếp để minh họa lãi kép và đòn bẩy.', 'Thói quen tích lũy, chiến lược đòn bẩy, bánh đà tăng trưởng'],
  'pareto-80-20-lever': ['Năng suất tối giản và đòn bẩy', 'Dùng đòn bẩy và sơ đồ 80/20 để làm nhiều hơn với ít việc hơn.', 'Phân tích tập trung doanh số, kiểm toán thời gian cá nhân'],
  'desktop-stickman-studio': ['Người que trên màn hình máy tính', 'Người que tương tác với con trỏ và cửa sổ phần mềm như sân khấu.', 'Hài thể chất không lời, demo phần mềm sáng tạo'],
  'mindset-minimal-ink': ['Tiểu luận tư duy mực tối giản', 'Nét mực tối giản kể chuyện chú ý, thói quen và tâm lý thường ngày.', 'Giải thích chú ý và thói quen, truyện tâm lý đời thường'],
  'stick-qa-history': ['Hỏi đáp lịch sử người que', 'Người que hỏi đáp nhanh các câu lịch sử kèm bản đồ đơn giản.', 'Tài liệu lịch sử ngắn, giải thích bằng bản đồ'],
  'illustrated-civilization-story': ['Lịch sử bảng phấn vẽ tay', 'Vẽ tay nền văn minh trên nền lưới tối như bảng phấn minh họa.', 'Lịch sử minh họa, giải thích khảo cổ'],
  'domain-knowledge-poster': ['Bản đồ môn học và áp phích tri thức', 'Trải toàn bộ một môn học thành bản đồ tri thức một trang.', 'Tổng quan môn học, tóm tắt sách minh họa'],
  'cgpgrey-stick-logic': ['Logic người que đơn sắc', 'Người que đen trắng giải thích hệ bầu cử và lý thuyết trò chơi.', 'Hệ thống bầu cử, lý thuyết trò chơi'],
  'schooloflife-vintage-collage': ['Tiểu luận cắt dán giấy cổ điển', 'Cắt dán tranh cổ điển kể chuyện hẹn hò, gắn bó và triết học đời sống.', 'Hẹn hò và gắn bó, câu hỏi triết học'],
  // 08 Tieu luan dien anh & nghe thuat hinh anh
  'quantum-fluid-shader': ['Trường sóng óng ánh', 'Sóng giao thoa chảy như chất lỏng phát sáng cho thương hiệu công nghệ biên.', 'Ra mắt AI biên, điện toán lượng tử, keynote nghiên cứu'],
  'swiss-kinetic': ['Chữ lưới Thụy Sĩ', 'Chữ chạy trên lưới Thụy Sĩ nghiêm ngặt như tuyên ngôn thiết kế.', 'Hệ thiết kế và tuyên ngôn chữ, kiến trúc, nhận diện thương hiệu'],
  'cyberpunk-glitch': ['Giao diện glitch công nghiệp', 'Màn hình HUD nhiễu sóng tương phản cao cho hạ tầng AI và an ninh mạng.', 'Hạ tầng AI và GPU tốc độ cao, trailer an ninh mạng'],
  'liquid-glass-manifesto': ['Kính lỏng và tuyên ngôn serif', 'Kính lỏng trong suốt cùng chữ serif cho màn ra mắt vật thể xa xỉ.', 'Tuyên ngôn thiết kế, ra mắt vật thể cao cấp'],
  'teded-editorial-cutout': ['Hoạt hình cắt giấy truyện tranh', 'Nhân vật cắt giấy như sách tranh kể chuyện tự nhiên không lời.', 'Lịch sử tự nhiên, truyện khoa học không lời'],
  'sports-telestrator': ['Bảng chiến thuật thể thao 3D', 'Đóng băng trận đấu và vẽ mũi tên chiến thuật trên sân 3D.', 'Phân tích chiến thuật bóng đá và bóng rổ, ẩn dụ cạnh tranh'],
};

function tachHang(line) {
  // Tach cot bang dau |, giu nguyen \| trong noi dung (vi du ten demo co dau gach).
  const cells = [];
  let cur = '';
  for (let i = 0; i < line.length; i++) {
    if (line[i] === '\\' && line[i + 1] === '|') { cur += '|'; i++; }
    else if (line[i] === '|') { cells.push(cur.trim()); cur = ''; }
    else cur += line[i];
  }
  cells.push(cur.trim());
  return cells.filter((c, idx) => !(idx === 0 && c === '') && !(idx === cells.length - 1 && c === ''));
}

const noiDung = readFileSync(duongDanIndex, 'utf8');
const nhomTheoSo = new Map(NHOM.map((n) => [n.so, n]));
let nhomHienTai = null;
const phongCach = [];

for (const line of noiDung.split(/\r?\n/)) {
  const tieuDe = line.match(/^##\s+(\d{2})\s+·/);
  if (tieuDe) {
    nhomHienTai = nhomTheoSo.get(tieuDe[1]);
    if (!nhomHienTai) throw new Error(`Nhom khong biet trong INDEX: ${tieuDe[1]}`);
    continue;
  }
  if (!line.startsWith('|') || !nhomHienTai) continue;
  const cells = tachHang(line);
  if (cells.length !== 7 || !/^\d+$/.test(cells[0])) continue; // bo hang tieu de va hang gach
  const [soChu, slugCell, styleCell, , , bgmCell, benchmarkCell] = cells;
  const slugMatch = slugCell.match(/\[`([^`]+)`\]/);
  const tenGocMatch = styleCell.match(/\*\*([^*]+)\*\*/);
  if (!slugMatch || !tenGocMatch) throw new Error(`Khong doc duoc hang: ${line}`);
  const slug = slugMatch[1];
  const dich = DICH[slug];
  if (!dich) throw new Error(`Thieu ban dich tieng Viet cho slug: ${slug}`);
  const [ten, moTa, dungKhi] = dich;
  const benchmark = benchmarkCell === '-' || benchmarkCell === '' ? null : benchmarkCell;
  const entry = {
    so: Number(soChu),
    slug,
    ten,
    tenGoc: tenGocMatch[1].trim(),
    nhom: nhomHienTai.slug,
    moTa,
    dungKhi,
    bgm: bgmCell.replace(/`/g, '').trim(),
    benchmark,
    kho: ['9:16', '16:9'],
    trangThai: MAU_TUONG_DUONG[slug] ? 'da-co-mau' : 'dang-hoc',
  };
  if (MAU_TUONG_DUONG[slug]) entry.mauTuongDuong = MAU_TUONG_DUONG[slug];
  entry.lienKetNguon = `https://github.com/gaconclub/explainer-video/blob/main/styles/${slug}/STYLE.md`;
  phongCach.push(entry);
}

// Kiem tra truoc khi ghi: du 133, slug duy nhat, khong thua ban dich, khong chu Han.
const slugs = phongCach.map((p) => p.slug);
if (phongCach.length !== 133) throw new Error(`Ky vong 133 phong cach, doc duoc ${phongCach.length}`);
if (new Set(slugs).size !== slugs.length) throw new Error('Co slug trung lap trong INDEX');
const thua = Object.keys(DICH).filter((s) => !slugs.includes(s));
if (thua.length) throw new Error(`Ban dich thua khong co trong INDEX: ${thua.join(', ')}`);
const daCoMau = phongCach.filter((p) => p.trangThai === 'da-co-mau');
if (daCoMau.length !== 3) throw new Error(`Ky vong dung 3 phong cach da-co-mau, co ${daCoMau.length}`);

const danhMuc = {
  tongSo: phongCach.length,
  nguon: 'gaconclub/explainer-video styles/INDEX.md',
  capNhat: '2026-12-29',
  ghiChu: 'Chỉ 3 phong cách có mẫu cảnh nội bộ điền được bằng kịch bản (ban-do-vox, chu-dong, bieu-do trong engine/mau-canh); 130 phong cách còn lại mới được đưa vào danh mục để học và tham khảo, chưa có mẫu nội bộ tương đương.',
  nhom: NHOM.map(({ slug, ten }) => ({ slug, ten })),
  phongCach,
};

const chuoiJson = JSON.stringify(danhMuc, null, 2) + '\n';
if (/[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/.test(chuoiJson)) {
  throw new Error('JSON con chua ky tu Han, khong ghi file');
}
writeFileSync(duongDanOutput, chuoiJson);

const demTheoNhom = {};
for (const p of phongCach) demTheoNhom[p.nhom] = (demTheoNhom[p.nhom] || 0) + 1;
console.log(`Da ghi ${duongDanOutput}`);
console.log(`Tong: ${phongCach.length} | da-co-mau: ${daCoMau.length} (${daCoMau.map((p) => `${p.slug} -> ${p.mauTuongDuong}`).join(', ')}) | dang-hoc: ${phongCach.length - daCoMau.length}`);
for (const n of NHOM) console.log(`  ${n.ten}: ${demTheoNhom[n.slug] || 0}`);
