// PROTOTYPE - NOT FOR PRODUCTION
// Nội dung: lộ trình, các minigame, cẩm nang, cửa hàng, cấp độ. Kiến thức có cờ can_tham_dinh cần chuyên gia duyệt.
window.DATA = {
// Lộ trình theo đúng hành trình của tân sinh viên: chuẩn bị → tìm trọ → đi lại → đi làm thêm → khi ốm
chapters: [
  // 3 chương. art: cảnh nền dùng lại từ levels.js. spots: vị trí % của từng bài trên lộ trình (theo thứ tự).
  { id: 'ds', art: 'c2', name: 'Đời sống', place: 'Phòng trọ mới', intro: 'Tự lo cho mình ở thành phố mới: xếp vali, chia tiền, soi hợp đồng trọ, khai báo tạm trú, sắp lịch sinh hoạt, tự nấu ăn, dọn phòng gọn gàng, giao tiếp khéo léo và an toàn trên mạng.', color: '#9cc9a8', games: ['vali', 'can_3_hu', 'hop_dong', 'vneid', 'gio_24', 'nau_an', 'don_phong', 'giao_tiep', 'tham_tu_mang'], chest: 'den_day', spots: { vali: [8, 78], can_3_hu: [18.5, 52], hop_dong: [29, 76], vneid: [39.5, 50], gio_24: [50, 76], nau_an: [60.5, 52], don_phong: [71, 76], giao_tiep: [81.5, 52], tham_tu_mang: [92, 76] }, mochi: [3, 92] },
  { id: 'sk', art: 'c5', name: 'Sức khỏe', place: 'Bệnh viện', intro: 'Bạn cùng phòng bị sốt, rồi tới lượt Mochi ốm. Tự đi khám ở phòng khám và bệnh viện, ngủ đủ mùa thi, ăn uống an toàn và sơ cứu vết thương nhỏ.', color: '#f0a3a8', games: ['bac_si', 'chuyen_khoa', 'bhyt', 'phong_kham', 'benh_vien', 'ngu_thi', 'bung_on', 'so_cuu'], chest: 'vuong_mien', spots: { bac_si: [9, 76], chuyen_khoa: [21, 50], bhyt: [33, 76], phong_kham: [45, 50], benh_vien: [57, 76], ngu_thi: [69, 50], bung_on: [81, 76], so_cuu: [92, 50] }, mochi: [4, 92] },
  { id: 'dc', art: 'c3', name: 'Di chuyển', place: 'Phố Sài Gòn', intro: 'Thành phố rộng quá! Học đi xe buýt, Metro, giữ xe máy khỏe, bình tĩnh khi va chạm, lên lịch một ngày nhiều điểm đến, xử lý sự cố giữa đường, quản lý chi phí xe và nhận diện rủi ro giao thông.', color: '#8fb8de', games: ['lap_route', 'cong_tau', 'khoang_tau', 'xe_may', 'va_cham', 'toi_uu_lich', 'khung_hoang', 'quan_ly_xe', 'tham_tu_rui_ro'], chest: 'mu_bao_hiem', spots: { lap_route: [8, 78], cong_tau: [18.5, 52], khoang_tau: [29, 76], xe_may: [39.5, 50], va_cham: [50, 76], toi_uu_lich: [60.5, 52], khung_hoang: [71, 76], quan_ly_xe: [81.5, 52], tham_tu_rui_ro: [92, 76] }, mochi: [3, 92] },
],
games: {
  vali: { name: 'Vali Lên Phố', area: 'Sức khỏe & An sinh', verb: 'Ghép chữ + xếp lưới', badge: 'Sen Gói Ghém Thần Tốc', wear: { neck: 'khan' } },
  can_3_hu: { name: 'Chia 3 Quỹ Tiền', area: 'Tài chính & Đời sống', verb: 'Kéo tiền thật vào 3 quỹ', badge: 'Bậc Thầy Quản Lý Tài Chính', wear: {} },
  hop_dong: { name: 'Kính Lúp Thám Tử Hợp Đồng', area: 'Pháp lý & An toàn', verb: 'Soi kính lúp + cào bẫy', badge: 'Thám Tử Hợp Đồng', wear: { head: 'mu_tham_tu' } },
  vneid: { name: 'Khai Báo Cư Trú VNeID', area: 'Pháp lý & An toàn', verb: 'Hoàn thành biểu mẫu', badge: 'Công Dân Số', wear: {} },
  gio_24: { name: 'Biểu Đồ 24 Giờ', area: 'Tài chính & Đời sống', verb: 'Tô khối thời gian', badge: 'Chúa Tể Thời Gian', wear: {} },
  lap_route: { name: 'Thổ Địa Lập Route', area: 'Di chuyển & Giao thông', verb: 'Nối đường đi', badge: 'Thổ Địa Sài Gòn', wear: {} },
  cong_tau: { name: 'Check-in Cổng Tàu & Vẫy Xe', area: 'Di chuyển & Giao thông', verb: 'Căn thời gian', badge: 'Hành Khách Nhanh Tay', wear: {} },
  khoang_tau: { name: 'Khoang Tàu Văn Minh', area: 'Di chuyển & Giao thông', verb: 'Phản xạ nhanh', badge: 'Perfect Civic Sen', wear: {} },
  xe_may: { name: 'Bắt Bệnh Xe Máy', area: 'Tài chính & Đời sống', verb: 'Soi điểm hỏng', badge: 'Thợ Máy Tập Sự', wear: { face: 'kinh_bao_ho' } },
  va_cham: { name: 'Hiện Trường Va Chạm', area: 'Pháp lý & An toàn', verb: 'Xếp chuỗi hành động', badge: 'Sen Bình Tĩnh', wear: { head: 'mu_bao_hiem' } },
  nau_an: { name: 'Đầu Bếp Tập Sự', area: 'Tài chính & Đời sống', verb: 'Đi chợ, nấu ăn, bảo quản', badge: 'Đầu Bếp Tiết Kiệm', wear: {}, reward: { xp: 100, items: ['bo_bep'] } },
  don_phong: { name: 'Cứu Lấy Căn Phòng', area: 'Tài chính & Đời sống', verb: 'Dọn phòng an toàn, gọn gàng', badge: 'Thánh Dọn Nhà', wear: {}, reward: { xp: 120, items: ['cay_nho', 'den_hoc'] } },
  giao_tiep: { name: 'Chuyện Ở Khu Trọ', area: 'Tài chính & Đời sống', verb: 'Chọn cách phản hồi', badge: 'Hàng Xóm Thân Thiện', wear: {}, reward: { xp: 150, items: [] } },
  tham_tu_mang: { name: 'Thám Tử Mạng', area: 'Pháp lý & An toàn', verb: 'Soi tin nhắn, link, chuyển tiền', badge: 'Công Dân Số Thông Thái', wear: {}, reward: { xp: 150, items: [] } },
  toi_uu_lich: { name: 'Tối Ưu Hành Trình', area: 'Di chuyển & Giao thông', verb: 'Xếp lịch nhiều điểm đến', badge: 'Nhà Hoạch Định Hành Trình', wear: {} },
  khung_hoang: { name: 'Khủng Hoảng Giữa Hành Trình', area: 'Di chuyển & Giao thông', verb: 'Xử lý sự cố trên đường đi phỏng vấn', badge: 'Người Ứng Biến Bình Tĩnh', wear: {} },
  quan_ly_xe: { name: 'Quản Lý Phương Tiện', area: 'Di chuyển & Giao thông', verb: 'Quản lý chi phí và an toàn của xe', badge: 'Chủ Xe Có Trách Nhiệm', wear: {} },
  tham_tu_rui_ro: { name: 'Thám Tử Rủi Ro', area: 'Di chuyển & Giao thông', verb: 'Phân tích rủi ro trong tình huống', badge: 'Thám Tử Đường Phố', wear: {} },
  bac_si: { name: 'Bác Sĩ Mèo Tập Sự', area: 'Sức khỏe & An sinh', verb: 'Đo nhiệt + chọn đồ', badge: 'Bác Sĩ Phụ Tận Tâm', wear: { head: 'mu_bac_si' } },
  chuyen_khoa: { name: 'Chuyên Khoa Chuẩn Xác', area: 'Sức khỏe & An sinh', verb: 'Kéo vào đúng khoa', badge: 'La Bàn Bệnh Viện', wear: {} },
  bhyt: { name: '6 Bước Khám BHYT', area: 'Sức khỏe & An sinh', verb: 'Xếp thứ tự', badge: 'Sen Không Bị Mắng', wear: {} },
  // heal: qua bài (từ 1 sao) lúc Mochi đang yếu thì sức khỏe hồi đầy, coi như đã được khám
  phong_kham: { name: 'Đi Khám Ở Phòng Khám', area: 'Sức khỏe & An sinh', verb: 'Tìm quầy, khai bệnh, mua thuốc', badge: 'Bệnh Nhân Tự Tin', wear: {}, heal: true },
  benh_vien: { name: 'Đi Khám Ở Bệnh Viện', area: 'Sức khỏe & An sinh', verb: 'Chuẩn bị ví, tìm khoa, trả viện phí', badge: 'Thổ Địa Bệnh Viện', wear: {}, heal: true },
  // Bài 6–8 chương Sức khỏe (health2-games.js): đồ thưởng cố định lần đầu qua bài
  ngu_thi: { name: 'Mùa Thi Không Gục Ngã', area: 'Sức khỏe & An sinh', verb: 'Kéo thanh trượt: giờ ngủ, mức căng thẳng, nhịp thở', badge: 'Sen Ngủ Ngon Thi Tốt', wear: {}, reward: { xp: 120, items: ['den_ngu_sao'] } },
  bung_on: { name: 'Bụng Ơi Đừng Giận', area: 'Sức khỏe & An sinh', verb: 'Soi tìm điểm nguy trong tranh', badge: 'Thám Tử Bếp Trọ', wear: {}, reward: { xp: 120, items: ['hop_nuoc_loc'] } },
  so_cuu: { name: 'Sơ Cứu Nhanh Tay', area: 'Sức khỏe & An sinh', verb: 'Chọn hướng xử lý từng bước', badge: 'Sen Sơ Cứu Bình Tĩnh', wear: { head: 'mu_bac_si' }, reward: { xp: 150, items: ['hop_so_cuu'] } },
},
money: {
  allowance: 5000000, // chu cấp mỗi tháng, vào Ví dưới dạng "tiền chưa chia"
  // 3 quỹ: mọi khoản chi phải rút từ đúng quỹ của mục đích đó
  jars: [
    { id: 'E', name: 'Quỹ Thiết yếu', short: 'Thiết yếu', pct: 50, use: 'Tiền nhà, điện nước, đồ ăn, cát vệ sinh, sữa tắm cho Mochi' },
    { id: 'G', name: 'Quỹ Nhu cầu cá nhân', short: 'Cá nhân', pct: 30, use: 'Quần áo, đồ trang trí, đồ chơi, đi chơi' },
    { id: 'D', name: 'Quỹ Phòng hộ', short: 'Phòng hộ', pct: 20, use: 'Khám thú y, ốm đau, sự cố bất ngờ' },
  ],
  // Chi phí cố định trả từ Quỹ Thiết yếu ngay khi chia tiền tháng mới (số liệu game, không phải giá thật): tiền nhà + điện nước + ăn uống, đi lại của Sen
  power: 200000, living: 1000000,
  minPlays: 3, // số trạm KHÁC NHAU phải học trong tháng mới được sang tháng sau (chơi lại 1 trạm nhiều lần chỉ tính 1)
  // Trạm học không thưởng tiền: chỉ tặng quà nội thất/trang phục. Tiền chỉ đến từ chu cấp mỗi tháng.
  giftReplay: 0.35, // chơi lại mà không lên sao: 35% có quà
  moveFeeD: 0.1, // rút từ Quỹ Phòng hộ sang quỹ khác mất phí 10% (phí phá quỹ, minh họa)
  incidentChance: 0.4, // mỗi tháng (từ tháng 2) có 40% xảy ra một sự cố, trả từ Quỹ Phòng hộ
  vet: 200000, // khám thú y, rút từ Quỹ Phòng hộ
},
// Độ hiếm của quà. odds[sao] = % ra Thường / Hiếm / Quý / Huyền thoại. 3 sao ra đồ hiếm nhiều hơn.
rarity: [
  { name: 'Thường', color: '#55703f' }, { name: 'Hiếm', color: '#2b6ea9' },
  { name: 'Quý', color: '#8a4bbd' }, { name: 'Huyền thoại', color: '#8f5a00' },
],
giftOdds: { 1: [75, 20, 5, 0], 2: [55, 30, 13, 2], 3: [30, 38, 24, 8] },
// Sự cố bất ngờ trả từ Quỹ Phòng hộ (số liệu minh họa trong game, không phải giá thật)
incidents: [
  { id: 'meo_dau', name: 'Mochi bị đau bụng, phải đưa đi khám thú y', amt: 250000 },
  { id: 'thung_lop', name: 'Xe bị thủng săm giữa đường, phải vá', amt: 60000 },
  { id: 'vo_man', name: 'Điện thoại rơi vỡ màn hình', amt: 450000 },
  { id: 'sac_laptop', name: 'Sạc laptop hỏng, phải mua cái mới', amt: 300000 },
  { id: 'mat_vi', name: 'Làm rơi ví, phải mua ví mới và làm lại thẻ', amt: 150000 },
],
// Nuôi boss: đồ ăn và đồ chăm sóc. no/vui/sach là điểm cộng thêm (thang 100). Giá là số liệu trong game.
food: [
  { id: 'hat', name: 'Hạt khô', price: 40000, no: 30, vui: 2, jar: 'E', note: 'No lâu, rẻ' },
  { id: 'pate', name: 'Pate cá ngừ', price: 25000, no: 22, vui: 8, jar: 'E', note: 'Boss rất thích' },
  { id: 'ca', name: 'Cá hấp', price: 35000, no: 34, vui: 10, jar: 'E', note: 'Bữa chính' },
  { id: 'sua', name: 'Sữa cho mèo', price: 20000, no: 12, vui: 6, jar: 'E', note: 'Uống kèm' },
  { id: 'snack', name: 'Bánh thưởng', price: 15000, no: 6, vui: 14, jar: 'E', note: 'Ít no, nhiều vui' },
],
// Hai lựa chọn chỗ ở trong cốt truyện mở đầu (số liệu trong game, không phải giá thuê thật)
homes: [
  { id: 'nho', name: 'Nhà nhỏ', rent: 1500000, size: 'Phòng 12m²', perks: ['Trong hẻm, ở chung chủ', 'Đi học khoảng 20 phút', 'Dư nhiều tiền cho các quỹ'] },
  { id: 'lon', name: 'Nhà lớn', rent: 2800000, size: 'Phòng 25m² có cửa sổ lớn', perks: ['Rộng, có ghế sofa và cây xanh', 'Đi bộ tới trường 5 phút', 'Quỹ Thiết yếu sẽ rất chật'] },
],
care: [
  { id: 'cat_vs', name: 'Cát vệ sinh', price: 35000, jar: 'E', note: 'Thay khay cát 1 lần' },
  { id: 'sua_tam', name: 'Sữa tắm', price: 30000, jar: 'E', note: 'Dùng 1 lần tắm' },
  { id: 'can_cau', name: 'Cần câu mèo', price: 45000, jar: 'G', note: 'Đồ chơi dùng mãi', keep: true },
],
levels: [
  // Ngưỡng XP (26 bài: 1 sao mọi bài ≈ 840 XP, 3 sao mọi bài + 3 rương ≈ 2260 XP).
  // Qua hết bài 1 sao tới "Sen Tự Lập"; "Thổ Địa" cần khoảng 85% số sao; "Sen Bản Lĩnh" cần đủ sao và vài tuần ôn lại, làm nhiệm vụ tuần.
  { xp: 0, name: 'Tân Sen' }, { xp: 300, name: 'Sen Tập Sự' }, { xp: 800, name: 'Sen Tự Lập' },
  { xp: 1400, name: 'Sen Lão Luyện' }, { xp: 2000, name: 'Thổ Địa Sài Gòn' }, { xp: 2600, name: 'Sen Bản Lĩnh' },
],
shop: [
  { id: 'mu_len', name: 'Mũ len', slot: 'head', price: 120000, rar: 0 },
  { id: 'mu_bao_hiem', name: 'Mũ bảo hiểm', slot: 'head', price: 250000, rar: 1 },
  { id: 'mu_phi_hanh', name: 'Mũ phi hành gia', slot: 'head', price: 450000, rar: 2 },
  { id: 'vuong_mien', name: 'Vương miện', slot: 'head', price: 900000, rar: 3 },
  { id: 'kinh_ram', name: 'Kính râm', slot: 'face', price: 150000, rar: 1 },
  { id: 'khan', name: 'Khăn choàng', slot: 'neck', price: 120000, rar: 0 },
  { id: 'no_hong', name: 'Nơ hồng', slot: 'neck', price: 60000, rar: 0 },
  { id: 'ao_mua', name: 'Áo mưa', slot: 'neck', price: 80000, rar: 0 },
  { id: 'den_day', name: 'Đèn dây', slot: 'room', price: 150000, rar: 1 },
  { id: 'tham_len', name: 'Thảm len', slot: 'room', price: 250000, rar: 1 },
  { id: 'cay_xanh', name: 'Chậu cây', slot: 'room', price: 100000, rar: 0 },
  { id: 'ke_sach', name: 'Kệ sách', slot: 'room', price: 400000, rar: 2 },
  { id: 'thap_cao', name: 'Tháp cào móng', slot: 'room', price: 350000, rar: 2 },
  { id: 'tranh', name: 'Tranh treo tường', slot: 'room', price: 120000, rar: 0 },
  { id: 'dem_ngoi', name: 'Đệm ngồi', slot: 'room', price: 90000, rar: 0 },
  { id: 'den_ngu', name: 'Đèn ngủ', slot: 'room', price: 130000, rar: 0 },
  // Đồ thưởng bài học (lesson): chỉ nhận khi qua bài lần đầu, không rơi ngẫu nhiên, không bán
  { id: 'bo_bep', name: 'Bộ dụng cụ nhà bếp', slot: 'room', price: 350000, rar: 2, lesson: 'nau_an' },
  { id: 'cay_nho', name: 'Chậu cây xanh nhỏ', slot: 'room', price: 150000, rar: 1, lesson: 'don_phong' },
  { id: 'den_hoc', name: 'Đèn bàn học mới', slot: 'room', price: 200000, rar: 1, lesson: 'don_phong' },
  { id: 'den_ngu_sao', name: 'Đèn ngủ ánh sao', slot: 'room', price: 180000, rar: 1, lesson: 'ngu_thi' },
  { id: 'hop_nuoc_loc', name: 'Bình lọc nước', slot: 'room', price: 250000, rar: 1, lesson: 'bung_on' },
  { id: 'hop_so_cuu', name: 'Hộp sơ cứu', slot: 'room', price: 220000, rar: 1, lesson: 'so_cuu' },
],

// Cẩm nang mở 100%: mỗi game một trang, xem được mọi lúc
handbook: {
  vali: { can_tham_dinh: true, tips: [
    'Tủ thuốc cá nhân tối thiểu: thuốc hạ sốt giảm đau (Paracetamol), Oresol bù nước khi tiêu chảy, men/thuốc tiêu hóa thông dụng, dung dịch sát khuẩn, băng gạc, nhiệt kế.',
    'Liều dùng: luôn đọc nhãn và hỏi dược sĩ hoặc bác sĩ. Game không đưa liều cụ thể.',
    'Mang theo thẻ BHYT (hoặc ứng dụng VssID) và căn cước khi lên trọ.',
    'Đồ cồng kềnh như gấu bông to nên để ở nhà, ưu tiên chỗ cho túi thuốc và giấy tờ.'] },
  can_3_hu: { tips: [
    'Đầu mỗi tháng nhận 5.000.000đ vào Ví. Chia ngay vào 3 quỹ theo quy tắc 50/30/20: Thiết yếu (trọ, điện nước, ăn), Cá nhân (học tập, vui chơi, đồ đạc), Phòng hộ (dự phòng).',
    'Chi cho việc gì thì rút đúng quỹ đó: đồ ăn lấy từ Thiết yếu, quần áo và đồ trang trí lấy từ Cá nhân, khám bệnh bất ngờ lấy từ Phòng hộ.',
    'Quỹ nào hết tiền thì dừng chi khoản đó, hoặc cân nhắc chuyển từ quỹ khác và ghi lại lý do.',
    'Quỹ Phòng hộ dưới 10% thì một chiếc lốp thủng cũng làm vỡ kế hoạch cả tháng.',
    'Không vay nợ để mua vé concert hay đồ hiệu: khoản trả góp sẽ ăn vào tháng sau.',
    'Cắt sạch quỹ Cá nhân cũng không bền: thiếu niềm vui sẽ dễ chi tiêu bù cảm xúc.'] },
  hop_dong: { can_tham_dinh: true, tips: [
    'Giá thuê nên cố định trong thời hạn hợp đồng; nếu tăng phải ghi rõ mức tăng và báo trước.',
    'Đòi điều khoản hoàn cọc khi báo trước đúng hạn (thường 30 ngày).',
    'Giá điện nước phải ghi rõ bằng con số và tính theo công tơ riêng; giá điện cho người thuê trọ không được cao hơn giá bán lẻ điện sinh hoạt của nhà nước.',
    'Chủ trọ phải tạo điều kiện cho người thuê đăng ký tạm trú; không ký nếu hợp đồng cấm đăng ký tạm trú.',
    'Chụp ảnh phòng lúc nhận, giữ một bản hợp đồng và biên bản bàn giao.'] },
  vneid: { can_tham_dinh: true, tips: [
    'Sinh viên ở trọ cần đăng ký tạm trú. Có thể làm trực tuyến trên ứng dụng VNeID (tài khoản định danh mức 2) hoặc Cổng dịch vụ công.',
    'Chuẩn bị: số căn cước chủ nhà, địa chỉ chỗ ở, ảnh hợp đồng thuê nhà (hoặc giấy tờ chứng minh chỗ ở hợp pháp).',
    'Sau khi nộp, lưu lại mã hồ sơ để tra cứu tiến độ.'] },
  gio_24: { tips: [
    'Ngủ đủ 7 đến 9 tiếng mỗi đêm; dưới 5 tiếng thì năng lượng và trí nhớ tụt mạnh.',
    'Ca làm thêm không được đè lên giờ học trên lớp.',
    'Dành thời gian tự học, ăn uống và vận động nhẹ mỗi ngày.'] },
  lap_route: { can_tham_dinh: true, tips: [
    'Metro số 1 chạy Bến Thành – Suối Tiên; kết hợp xe buýt để đi từ làng đại học vào trung tâm.',
    'Xem kỹ chiều xe: trạm hai bên đường đi hai hướng ngược nhau.',
    'Tránh các điểm hay ngập và kẹt xe giờ cao điểm; tra ứng dụng bản đồ hoặc ứng dụng xe buýt trước khi đi.',
    'Bản đồ trong game là sơ đồ đơn giản hóa, không đúng tỉ lệ thật.'] },
  cong_tau: { tips: [
    'Đứng ở trạm, vẫy tay sớm khi xe còn cách một đoạn để tài xế kịp tấp vào.',
    'Chuẩn bị sẵn thẻ hoặc tiền lẻ; quét mã QR thì tăng độ sáng màn hình.',
    'Đếm lại tiền thối ngay tại chỗ.'] },
  khoang_tau: { tips: [
    'Nhường ghế ưu tiên cho người già, phụ nữ mang thai, người khuyết tật, trẻ nhỏ.',
    'Nơi đông người, đeo ba lô ra phía trước ngực và kéo khóa.',
    'Thấy móc túi: lên tiếng cảnh báo người bị hại và báo tài xế/nhân viên, không tự đuổi bắt nguy hiểm.',
    'Bấm chuông sớm khoảng một trạm ngắn trước khi tới nơi.'] },
  xe_may: { tips: [
    'Sên chùng, kêu cạch cạch: thường chỉ cần tăng sên và tra dầu mỡ.',
    'Phanh rít, bóp sâu: thay má phanh sớm, để mòn sẽ hỏng đĩa phanh và rất nguy hiểm.',
    'Nhớt đen, máy nóng: thay nhớt định kỳ theo sổ bảo dưỡng.',
    'Lốp nứt, mòn gai: thay lốp để tránh trượt ngã khi trời mưa.',
    'Tiệm báo "hỏng nặng phải thay cả bộ": hỏi rõ, xem tận mắt, có thể hỏi tiệm khác.'] },
  va_cham: { can_tham_dinh: true, tips: [
    'Dừng lại, dựng xe vào lề, bật đèn cảnh báo để tránh tai nạn tiếp theo.',
    'Hỏi thăm người kia; có người bị thương thì gọi 115.',
    'Chụp ảnh toàn cảnh, vị trí xe và biển số trước khi di chuyển xe.',
    'Thỏa thuận bình tĩnh; không thống nhất được thì gọi Cảnh sát giao thông (113).',
    'Không bỏ chạy khỏi hiện trường.'] },
  nau_an: { can_tham_dinh: true, tips: [
    'Bữa ăn đủ chất có 3 nhóm: chất đạm (thịt, trứng, đậu), tinh bột (cơm) và rau xanh.',
    'Đi chợ có danh sách và ngân sách trước; hạn chế đồ chế biến sẵn, mì gói và nước ngọt.',
    'Rửa tay trước khi nấu; rửa rau rồi mới cắt; dùng thớt riêng cho đồ sống và đồ chín.',
    'Thịt gà phải nấu chín kỹ. Nấu xong tắt bếp, khóa van gas hoặc ngắt điện bếp từ ngay.',
    'Thịt sống chưa dùng thì cấp đông; rau đã rửa, trứng để ngăn mát; hành khô, tỏi, gạo, nước mắm để kệ khô ráo.',
    'Rã đông trong ngăn mát, không để thịt ngoài bàn cả buổi. Giá trong game là số liệu mô phỏng.'] },
  don_phong: { can_tham_dinh: true, tips: [
    'Ổ cắm, dây điện để xa nước; lau khô ngay khi làm đổ nước gần ổ điện.',
    'Bàn ủi, máy sấy dùng xong rút điện ngay; không để đồ nóng gần chăn màn.',
    'Đồ ăn đã mốc thì bỏ; đồ ăn thừa còn tốt đậy kín, cất tủ lạnh.',
    'Dao kéo rửa xong cất vào giá hoặc ngăn kéo, không để ở mép bàn.',
    'Phân loại rác: rác thực phẩm (hữu cơ), rác tái chế (chai, lon, giấy sạch), rác còn lại; làm theo quy định nơi bạn ở.',
    'Mỗi đồ vật có một chỗ cố định: dọn 10 phút mỗi ngày dễ hơn dọn cả buổi cuối tuần.'] },
  giao_tiep: { can_tham_dinh: true, tips: [
    'Góp ý bằng câu "mình cảm thấy..." kèm một đề nghị cụ thể, thay vì trách móc.',
    'Chọn lúc cả hai bình tĩnh, nói chuyện riêng; không bóng gió hay cãi nhau trên mạng.',
    'Từ chối rõ ràng, lịch sự, nêu lý do ngắn gọn và gợi ý dịp khác. Đã uống rượu bia thì không lái xe.',
    'Khi bị hiểu lầm: bình tĩnh giải thích, cảm ơn người đã báo và cùng tìm nguyên nhân.',
    'Nhờ giúp đỡ là kỹ năng: nói rõ mình cần gì. Dấu hiệu nặng như khó thở, sốt cao không hạ, lơ mơ thì đi khám hoặc gọi 115.'] },
  tham_tu_mang: { can_tham_dinh: true, tips: [
    'Không ai có quyền hỏi mã OTP của bạn, kể cả nhân viên ngân hàng.',
    'Đừng bấm link trong tin nhắn lạ. Tự gõ địa chỉ hoặc mở app chính thức.',
    'Đọc kỹ phần đứng ngay trước đuôi tên miền (.vn, .com): đó mới là tên thật của trang.',
    'Tin nhắn hối thúc, dọa khóa tài khoản, tặng quà quá hời là dấu hiệu lừa đảo.',
    'Bạn bè nhắn mượn tiền, nhất là vào tài khoản người khác: gọi điện hoặc gọi video xác minh trước.',
    'Lỡ chuyển tiền: gọi ngay tổng đài chính thức của ngân hàng, giữ bằng chứng, trình báo công an phường; báo bạn bè nếu tài khoản bị chiếm.',
    'Mật khẩu mỗi tài khoản một khác, bật xác thực hai lớp; kiểm chứng thông tin trước khi chia sẻ.'] },
  khung_hoang: { can_tham_dinh: true, tips: [
    'Trước buổi hẹn quan trọng: xem dự báo thời tiết, lưu số điện thoại người hẹn, mang áo mưa và sạc dự phòng.',
    'Để dành một khoản tiền dự phòng cho chuyến đi, chỉ dùng khi có sự cố.',
    'Gặp mưa lớn hay đường ngập: trú ở nơi an toàn hoặc đổi sang phương tiện có mái che. Không cố đi nhanh để bù giờ.',
    'Thấy giờ đến dự kiến trễ hơn giờ hẹn: nhắn báo ngay, kèm giờ đến mới. Giờ đổi thì báo cập nhật.',
    'Tin thông báo chính thức (loa nhà ga, ứng dụng của hãng xe) hơn tin đồn trên đường.',
    'Không đi xuyên qua khu vực đang thi công hay có rào chắn. Giờ và giá trong game là số liệu mô phỏng.'] },
  quan_ly_xe: { can_tham_dinh: true, tips: [
    'Mỗi tuần dành vài phút kiểm tra đèn, còi, lốp, phanh và đèn báo trên đồng hồ.',
    'Thấy dấu hiệu bất thường (đèn chập chờn, lốp mòn nứt, phanh bóp sâu): ngừng dùng xe và nhờ thợ có chuyên môn kiểm tra.',
    'Trong lúc chờ sửa, đi xe buýt, Metro hoặc đi nhờ. Tiết kiệm tiền không phải lý do để đi xe mất an toàn.',
    'Xe điện: sạc ở nơi quy định, có người trông; không sạc qua đêm ở hành lang hay lối thoát hiểm.',
    'Gửi xe ở bãi có vé. Mũ bảo hiểm phải có tem hợp chuẩn và cài quai đúng.',
    'Lập ngân sách tháng gồm gửi xe, nhiên liệu, bảo dưỡng và một khoản dự phòng. Giá trong game là số liệu mô phỏng.'] },
  tham_tu_rui_ro: { can_tham_dinh: true, tips: [
    'Quan sát theo 5 nhóm: môi trường, hạ tầng, phương tiện, hành vi, điều kiện quan sát.',
    'Trời tối, mưa: giảm tốc, giữ khoảng cách xa hơn, bật đèn, mặc đồ sáng màu khi đi bộ.',
    'Xe buýt đang dừng và xe tải đang rẽ đều có điểm mù: giảm tốc, không đi sát bên.',
    'Đi bộ qua đường ở vạch hoặc nơi có đèn, không băng qua từ đầu xe buýt.',
    'Kiểm tra lốp, đèn, gương, mũ bảo hiểm trước chuyến đi xa.',
    'Thấy hạ tầng hỏng (đèn đường tắt, rào chắn thiếu đèn): phản ánh qua kênh của địa phương.'] },
  toi_uu_lich: { can_tham_dinh: true, tips: [
    'Ghi các giờ hẹn cố định trước, rồi mới xếp những việc có khung giờ mở cửa vào chỗ trống.',
    'Nơi làm giấy tờ thường nghỉ trưa: xem giờ làm việc trước khi đi.',
    'Chừa khoảng 15 phút đệm trước giờ hẹn quan trọng; giờ cao điểm thì chừa nhiều hơn.',
    'Nhanh nhất không phải lúc nào cũng hợp lý nhất: trả thêm tiền khi nó cứu được một giờ hẹn.',
    'Mưa lớn: ưu tiên phương tiện có mái che, hoặc chờ ở nơi an toàn. Không chạy nhanh để bù giờ.',
    'Biết sắp trễ thì nhắn trước cho người hẹn. Giờ và giá trong game là số liệu mô phỏng.'] },
  bac_si: { can_tham_dinh: true, tips: [
    'Đo nhiệt độ trước khi kết luận. Từ khoảng 39°C trở lên là sốt cao.',
    'Hạ sốt: lau người bằng khăn ấm (nách, bẹn), mặc thoáng, uống đủ nước hoặc Oresol pha đúng hướng dẫn.',
    'Thuốc hạ sốt như Paracetamol: đọc nhãn, hỏi dược sĩ về liều. Không tự dùng kháng sinh.',
    'Không chườm đá lạnh: gây co mạch, run, khó hạ sốt.',
    'Gọi 115 hoặc đi khám nếu lơ mơ, co giật, khó thở, hoặc sốt không giảm.',
    'Thuốc của người không cho thú cưng uống: Paracetamol rất độc với mèo. Thú cưng ốm thì đưa đi thú y.'] },
  chuyen_khoa: { can_tham_dinh: true, tips: [
    'Đau dữ dội, khó thở, ngất, đau ngực: đến khoa Cấp cứu ngay hoặc gọi 115.',
    'Ngứa, nổi mẩn: Da liễu. Đau họng, nghẹt mũi, đau tai: Tai Mũi Họng.',
    'Đau răng, sưng lợi: Răng Hàm Mặt. Đỏ mắt, mờ mắt: Mắt.',
    'Đau bụng âm ỉ, ợ chua: Nội tiêu hóa.',
    'Không chắc khoa nào: hỏi quầy tiếp nhận hoặc khám Nội tổng quát.'] },
  bhyt: { can_tham_dinh: true, tips: [
    'Đi sớm, lấy số thứ tự ở máy phát số.',
    'Quầy tiếp nhận: xuất trình căn cước hoặc VssID/thẻ BHYT.',
    'Khám chuyên khoa, làm xét nghiệm nếu bác sĩ chỉ định, quay lại nhận kết luận.',
    'Quầy giám định BHYT và thu phần đồng chi trả, rồi nhận thuốc ở quầy dược BHYT.',
    'Khám đúng tuyến (đúng nơi đăng ký ban đầu) hoặc có giấy chuyển tuyến để được hưởng đủ quyền lợi.'] },
  phong_kham: { can_tham_dinh: true, tips: [
    'Tới quầy tiếp nhận trước tiên để đăng ký và lấy số.',
    'Khai triệu chứng, bị bao lâu, dị ứng gì, đang uống thuốc gì. Nói thật, không tự chẩn đoán.',
    'Thứ tự khám và xét nghiệm mỗi nơi một khác. Nhiều nơi bác sĩ khám rồi mới chỉ định lấy máu.',
    'Chờ đúng số và đúng dòng phòng của mình trên bảng. Lỡ lượt thì báo y tá.',
    'Lấy máu xong ấn nhẹ bông vài phút, không xoa. Thấy choáng thì ngồi lại và báo nhân viên.',
    'Đọc đơn thuốc trước khi về, hỏi dược sĩ cách dùng, đếm tiền thối và giữ biên lai.',
    'Khó thở, đau ngực, co giật, lơ mơ: gọi 115 hoặc vào thẳng Cấp cứu, không chờ lấy số.'] },
  benh_vien: { can_tham_dinh: true, tips: [
    'Mang theo: tiền mặt (trong bài là trên 1 triệu đồng), thẻ BHYT, điện thoại, khẩu trang. Nên mang thêm căn cước.',
    'Thẻ BHYT điện tử trên VNeID hoặc VssID cũng dùng được khi làm thủ tục. Thẻ không có ảnh thì cần giấy tờ chứng minh nhân thân (Nghị định 188/2025/NĐ-CP).',
    'Đưa thẻ BHYT ngay ở quầy tiếp tân, rồi nói ngắn gọn: bị gì, ở đâu, bao lâu.',
    'Đọc kỹ khoa và số phòng trong sổ. Không chắc thì hỏi bảo vệ hoặc quầy hướng dẫn.',
    'Khám xong giữ đủ giấy bệnh án, đơn thuốc, biên lai. Lần tái khám sẽ cần.',
    'Phần BHYT trả tùy thẻ, nơi khám và dịch vụ. Con số 80% và giá tiền trong game là ví dụ mô phỏng.'] },
  ngu_thi: { can_tham_dinh: true, tips: [
    'Người trưởng thành nên ngủ khoảng 7–9 tiếng mỗi đêm.',
    'Cất điện thoại xa giường, giữ giờ thức gần giống nhau mỗi ngày.',
    'Thở chậm theo nhịp 4-4-4-4 giúp bình tĩnh trước giờ thi.',
    'Căng thẳng kéo dài vài tuần: tìm phòng tư vấn tâm lý của trường.',
    'Có ý nghĩ làm hại bản thân: gọi 115, ở cạnh người tin cậy.'] },
  bung_on: { can_tham_dinh: true, tips: [
    'Đồ ăn chín không để ngoài quá lâu; cất tủ lạnh sớm.',
    'Thịt sống ngăn dưới cùng, hộp kín; tách đồ sống và đồ chín.',
    'Tiêu chảy: bù nước, pha Oresol đúng hướng dẫn trên gói.',
    'Không tự uống kháng sinh. Đọc nhãn, hỏi dược sĩ hoặc bác sĩ.',
    'Ra máu, nôn liên tục, lả người: đi khám ngay hoặc gọi 115.'] },
  so_cuu: { can_tham_dinh: true, tips: [
    'Bỏng: xả nước mát khoảng 20 phút; không đá, không kem đánh răng.',
    'Chảy máu: ấn chặt vải sạch, giơ cao; thấm đẫm thì chồng thêm vải.',
    'Say nắng: đưa vào chỗ mát, nới áo, lau mát; lơ mơ thì gọi 115.',
    'Gọi 115: địa chỉ, chuyện gì xảy ra, tình trạng, số điện thoại.'] },
},
};

window.DATA.posters = [
 {
  "id": "ngat",
  "keys": [
   "ngất",
   "ngat",
   "xỉu",
   "xiu",
   "bất tỉnh",
   "mất ý thức",
   "ngã quỵ"
  ],
  "muc": "do",
  "title": "Người bị ngất, mất ý thức",
  "steps": [
   [
    "Gọi 115 ngay",
    "Nói rõ địa chỉ, tình trạng; giữ máy và làm theo hướng dẫn của tổng đài."
   ],
   [
    "Đặt nằm nghiêng an toàn",
    "Kiểm tra phản ứng và hơi thở. Nếu còn thở: nằm nghiêng, nới lỏng quần áo chật, không cho ăn uống."
   ],
   [
    "Theo dõi hơi thở đến khi cấp cứu tới",
    "Nếu ngừng thở, ép tim theo hướng dẫn của tổng đài 115."
   ]
  ],
  "call": "115",
  "map": "bệnh viện có khoa cấp cứu gần đây",
  "can_tham_dinh": true
 },
 {
  "id": "sot",
  "keys": [
   "sốt",
   "sot",
   "nóng người",
   "nhiệt độ"
  ],
  "muc": "vang",
  "title": "Sốt cao khi ở một mình",
  "steps": [
   [
    "Đo nhiệt độ, ghi lại",
    "Ghi giờ và con số để theo dõi và báo cho bác sĩ."
   ],
   [
    "Hạ nhiệt nhẹ nhàng",
    "Lau khăn nước ấm, mặc đồ thoáng, uống đủ nước. Thuốc hạ sốt: đọc nhãn, hỏi dược sĩ."
   ],
   [
    "Biết khi nào cần đi viện",
    "Gọi 115 hoặc đi khám ngay nếu lơ mơ, co giật, khó thở, phát ban, hoặc sốt không giảm."
   ]
  ],
  "call": "115",
  "map": "phòng khám gần đây",
  "can_tham_dinh": true
 },
 {
  "id": "bong",
  "keys": [
   "bỏng",
   "bong",
   "phỏng",
   "nước sôi",
   "dầu sôi"
  ],
  "muc": "vang",
  "title": "Bỏng nhẹ do nhiệt",
  "steps": [
   [
    "Làm mát vết bỏng",
    "Xả dưới vòi nước mát sạch khoảng 20 phút. Không dùng đá, kem đánh răng."
   ],
   [
    "Tháo đồ chật, che sạch",
    "Tháo nhẫn, đồng hồ. Che nhẹ bằng gạc sạch, không chọc bóng nước."
   ],
   [
    "Đi khám khi cần",
    "Bỏng rộng, ở mặt, khớp, do hóa chất hay điện: gọi 115 hoặc đến cơ sở y tế."
   ]
  ],
  "call": "115",
  "map": "bệnh viện gần đây",
  "can_tham_dinh": true
 },
 {
  "id": "otp",
  "keys": [
   "otp",
   "lừa",
   "lua dao",
   "link lạ",
   "chuyển nhầm",
   "mất tiền",
   "hack"
  ],
  "muc": "do",
  "title": "Lỡ đưa mã OTP hoặc bấm link lạ",
  "steps": [
   [
    "Khóa tài khoản ngay",
    "Gọi tổng đài chính thức của ngân hàng (in sau thẻ hoặc trong app) để khóa thẻ, tài khoản."
   ],
   [
    "Đổi mật khẩu",
    "Đổi mật khẩu app ngân hàng, email, mạng xã hội; đăng xuất khỏi thiết bị lạ."
   ],
   [
    "Trình báo, giữ bằng chứng",
    "Chụp lại tin nhắn, số tài khoản nhận tiền; trình báo công an phường nơi gần nhất."
   ]
  ],
  "call": "113",
  "map": "công an phường gần đây"
 },
 {
  "id": "vi",
  "keys": [
   "mất ví",
   "mat vi",
   "cccd",
   "căn cước",
   "mất thẻ",
   "mất giấy tờ",
   "móc túi"
  ],
  "muc": "vang",
  "title": "Mất ví, căn cước, thẻ ngân hàng",
  "steps": [
   [
    "Khóa thẻ ngân hàng",
    "Khóa thẻ qua app hoặc tổng đài ngân hàng càng sớm càng tốt."
   ],
   [
    "Báo công an phường",
    "Trình báo mất giấy tờ để được xác nhận và hướng dẫn làm lại."
   ],
   [
    "Làm lại căn cước",
    "Làm theo hướng dẫn của cơ quan công an; cảnh giác người gọi tự xưng nhặt được ví đòi tiền."
   ]
  ],
  "call": "113",
  "map": "công an phường gần đây"
 },
 {
  "id": "coc",
  "keys": [
   "cọc",
   "coc",
   "chủ trọ",
   "chu tro",
   "hợp đồng",
   "thuê trọ",
   "đuổi"
  ],
  "muc": "xanh",
  "title": "Chủ trọ giữ cọc, tranh chấp phòng trọ",
  "steps": [
   [
    "Đọc lại hợp đồng",
    "Tìm điều khoản về cọc, báo trước và hư hỏng. Ghi chú điều có lợi cho bạn."
   ],
   [
    "Gom bằng chứng",
    "Ảnh chụp phòng lúc nhận và trả, tin nhắn, biên lai chuyển tiền."
   ],
   [
    "Thương lượng, nhờ hòa giải",
    "Trao đổi bằng văn bản; nếu không xong, nhờ tổ dân phố hoặc UBND phường hòa giải."
   ]
  ],
  "map": "ủy ban nhân dân phường gần đây"
 },
 {
  "id": "chay",
  "keys": [
   "cháy",
   "chay",
   "chập điện",
   "chap dien",
   "khói",
   "điện giật",
   "dien giat"
  ],
  "muc": "do",
  "title": "Chập điện, cháy nhỏ",
  "steps": [
   [
    "Ngắt điện nếu an toàn",
    "Ngắt cầu dao tổng. Không dùng nước dập lửa do điện."
   ],
   [
    "Rời khỏi phòng",
    "Cúi thấp tránh khói, đi theo lối thoát hiểm, không dùng thang máy."
   ],
   [
    "Gọi 114",
    "Báo địa chỉ cho lực lượng cứu hỏa. Có người bị điện giật: gọi thêm 115."
   ]
  ],
  "call": "114",
  "map": "đội phòng cháy chữa cháy gần đây"
 }
];
