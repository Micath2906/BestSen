// PROTOTYPE - NOT FOR PRODUCTION
// Dữ liệu Bài 6 "Đầu bếp tập sự" và Bài 7 "Cứu lấy căn phòng của Mochi" (chương Đời sống).
// Nhóm sửa nội dung ở file này. Giá tiền là SỐ LIỆU MÔ PHỎNG để luyện tập, không phải giá chợ thật.
// Kiến thức an toàn thực phẩm, điện, phân loại rác có cờ can_tham_dinh: cần chuyên gia duyệt trước khi khảo sát.
window.LIFE = {
// ============ BÀI 6 · ĐẦU BẾP TẬP SỰ ============
nau_an: {
  budget: 50000,
  story: 'Cuối tuần, Mochi vừa đi chợ về, bụng đói cồn cào mà ngân sách tuần này chỉ còn 50.000đ. Giúp Mochi chọn món trưa đủ chất, vừa túi tiền, nấu an toàn và cất phần đồ ăn còn dư nhé!',
  // g: nhóm chất (dam = chất đạm, tb = tinh bột, rau = rau xanh). bad: lý do nên tránh cho bữa chính.
  market: [
    { id: 'uc_ga', name: 'Ức gà', unit: '300g', price: 30000, g: 'dam' },
    { id: 'trung', name: 'Trứng gà', unit: '4 quả', price: 12000, g: 'dam' },
    { id: 'dau_phu', name: 'Đậu phụ', unit: '2 bìa', price: 6000, g: 'dam' },
    { id: 'gao', name: 'Gạo', unit: 'nửa ký', price: 10000, g: 'tb' },
    { id: 'rau_cai', name: 'Rau cải', unit: '1 bó', price: 8000, g: 'rau' },
    { id: 'ca_chua', name: 'Cà chua', unit: '3 quả', price: 6000, g: 'rau' },
    { id: 'mi_goi', name: 'Mì gói', unit: '1 gói', price: 5000, g: 'tb', bad: 'Mì gói nhiều muối, ít chất. Thỉnh thoảng thì được, nhưng bữa chính nên dùng cơm.' },
    { id: 'xuc_xich', name: 'Xúc xích ăn liền', unit: '1 gói', price: 15000, g: 'dam', bad: 'Xúc xích là đồ chế biến sẵn, nhiều muối và chất béo. Thịt, trứng, đậu tươi tốt hơn.' },
    { id: 'tra_sua', name: 'Trà sữa', unit: '1 ly', price: 30000, g: null, bad: 'Trà sữa nhiều đường, không phải bữa ăn, lại ngốn hơn nửa ngân sách.' },
  ],
  groups: { dam: 'Chất đạm', tb: 'Tinh bột', rau: 'Rau xanh' },
  // Đúng thứ tự. safe: bước liên quan an toàn (đặt sai vị trí bị trừ điểm an toàn).
  steps: [
    { id: 'tay', t: 'Rửa tay bằng xà phòng', why: 'Tay sạch trước khi chạm vào thực phẩm.', safe: true },
    { id: 'so_che', t: 'Rửa sạch rau củ rồi mới cắt; dùng thớt riêng cho đồ sống', why: 'Rửa trước khi cắt để rau không mất chất; tách đồ sống và đồ chín để tránh nhiễm khuẩn.', safe: true },
    { id: 'nau', t: 'Bật bếp, nấu chín kỹ thịt gà và luộc rau', why: 'Thịt gà phải chín kỹ, không còn màu hồng bên trong.' },
    { id: 'nem', t: 'Nêm nếm vừa ăn, bày ra đĩa', why: 'Nêm nhạt một chút sẽ tốt cho sức khỏe.' },
    { id: 'tat', t: 'Tắt bếp, khóa van gas hoặc ngắt điện bếp từ', why: 'Quên tắt bếp là nguyên nhân hay gặp của cháy phòng trọ.', safe: true },
  ],
  zones: { dong: 'Ngăn đông', mat: 'Ngăn mát', ke: 'Kệ bếp' },
  store: [
    { id: 'ga_song', name: 'Thịt gà tươi sống còn dư', z: 'dong', why: 'Chưa nấu ngay thì cấp đông. Rã đông trong ngăn mát, không để ngoài bàn.' },
    { id: 'rau_rua', name: 'Rau cải đã rửa', z: 'mat', why: 'Để ráo nước, cho vào hộp hoặc túi rồi để ngăn mát.' },
    { id: 'trung_le', name: 'Trứng gà còn lại', z: 'mat', why: 'Ngăn mát giữ trứng tươi lâu hơn; để phần đầu to quay lên.' },
    { id: 'hanh_kho', name: 'Hành khô', z: 'ke', why: 'Để nơi khô ráo, thoáng mát; vào tủ lạnh dễ ẩm mốc.' },
    { id: 'toi', name: 'Tỏi', z: 'ke', why: 'Tỏi nguyên củ để ở kệ khô, thoáng.' },
    { id: 'gao_con', name: 'Gạo còn lại', z: 'ke', why: 'Đựng hũ kín, để nơi khô ráo để tránh mọt.' },
    { id: 'nuoc_mam', name: 'Nước mắm', z: 'ke', why: 'Đậy kín nắp, để kệ bếp tránh nắng.' },
  ],
  lesson: 'Nấu ăn ở nhà vừa tiết kiệm chi phí sinh hoạt, vừa đủ chất và sạch sẽ hơn.',
},
// ============ BÀI 7 · CỨU LẤY CĂN PHÒNG CỦA MOCHI ============
don_phong: {
  seconds: 30,
  story: 'Nấu ăn xong, Mochi nhìn lại căn phòng trọ: quần áo vắt lung tung, rác nấu ăn chưa đổ, bàn học bừa bộn, và vài mối nguy nhỏ đang rình rập. Cùng Mochi dọn phòng nào!',
  // Mối nguy: hit là vùng bấm theo % trên tranh 800×450.
  hazards: [
    { id: 'o_cam', label: 'Ổ cắm dưới gầm bàn', name: 'Ổ cắm điện sát vũng nước', hit: [37, 85, 18, 11], risk: 'Nước chạm ổ cắm có thể gây chập điện, điện giật.', fix: 'Lau khô nước, đặt ổ cắm lên cao, tránh xa chỗ ẩm ướt.' },
    { id: 'ban_ui', label: 'Bàn ủi', name: 'Bàn ủi vẫn cắm điện, không ai dùng', hit: [70, 48, 17, 12], risk: 'Bàn ủi nóng để quên có thể gây cháy.', fix: 'Ủi xong rút điện ngay, để bàn ủi nguội ở chỗ không bắt lửa.' },
    { id: 'hop_com', label: 'Hộp thức ăn trên bàn học', name: 'Hộp thức ăn thừa lên mốc, có kiến', hit: [44, 44, 10, 9], risk: 'Đồ ăn mốc gây ngộ độc thực phẩm và kéo côn trùng tới.', fix: 'Bỏ ngay đồ ăn đã mốc; đồ ăn thừa còn tốt thì đậy kín, cất tủ lạnh.' },
    { id: 'dao', label: 'Con dao trên bàn bếp', name: 'Dao để chênh vênh ở mép bàn bếp', hit: [21, 42, 10, 7], risk: 'Dao rơi có thể cắt vào chân hoặc làm Mochi bị thương.', fix: 'Rửa sạch rồi cất dao vào giá hoặc ngăn kéo.' },
  ],
  // Chỗ an toàn: bấm vào chỉ nhận lời nhắc nhẹ.
  safe: [
    { id: 'cay', name: 'Chậu cây', hit: [62, 55, 6, 18] },
    { id: 'ke', name: 'Kệ sách', hit: [86, 9, 13, 36] },
    { id: 'cua_so', name: 'Cửa sổ', hit: [52, 6, 18, 27] },
    { id: 'giuong_meo', name: 'Ổ nằm của Mochi', hit: [57, 80, 15, 11] },
    { id: 'bep', name: 'Bếp đã tắt', hit: [2, 39, 11, 6] },
  ],
  bins: { huu_co: 'Rác hữu cơ', tai_che: 'Rác tái chế', giat: 'Giỏ đồ giặt', ke: 'Kệ đồ cá nhân' },
  sort: [
    { id: 'vo_rau', name: 'Vỏ rau củ', b: 'huu_co', why: 'Rác hữu cơ (rác thực phẩm) phân hủy được, có thể ủ làm phân.' },
    { id: 'com_thua', name: 'Cơm thừa', b: 'huu_co', why: 'Thức ăn thừa là rác hữu cơ.' },
    { id: 'chai_nhua', name: 'Chai nhựa', b: 'tai_che', why: 'Chai nhựa rửa sạch, bóp dẹp rồi bỏ vào rác tái chế.' },
    { id: 'lon', name: 'Lon nước ngọt', b: 'tai_che', why: 'Lon nhôm tái chế được.' },
    { id: 'hop_giay', name: 'Hộp giấy', b: 'tai_che', why: 'Giấy, bìa sạch và khô thì tái chế được.' },
    { id: 'ao_do', name: 'Áo mặc dơ', b: 'giat', why: 'Đồ dơ bỏ giỏ, tách áo trắng và áo màu khi giặt.' },
    { id: 'tat', name: 'Tất bẩn', b: 'giat', why: 'Tất bẩn để lâu dễ có mùi, bỏ giỏ giặt.' },
    { id: 'sach', name: 'Sách vở', b: 'ke', why: 'Đồ học tập cất lên kệ để dễ tìm.' },
    { id: 'sac', name: 'Sạc điện thoại', b: 'ke', why: 'Sạc không dùng thì rút khỏi ổ điện rồi cất.' },
    { id: 'chia_khoa', name: 'Chìa khóa phòng', b: 'ke', why: 'Chìa khóa có chỗ cố định thì không bị mất.' },
  ],
  spots: { ke_sach: 'Kệ sách', hop_day: 'Hộp đựng dây', moc_ao: 'Móc treo đồ', ong_but: 'Ống cắm bút', ban_hoc: 'Mặt bàn học' },
  arrange: [
    { id: 'sach_dung', name: 'Sách', s: 'ke_sach', why: 'Sách xếp đứng thẳng trên kệ, gáy quay ra ngoài.' },
    { id: 'day_sac', name: 'Dây sạc cuộn gọn', s: 'hop_day', why: 'Dây cuộn gọn trong hộp không bị rối, không vướng chân.' },
    { id: 'ao_sach', name: 'Áo sạch', s: 'moc_ao', why: 'Áo sạch treo lên móc ở chỗ thoáng khí để không ám mùi.' },
    { id: 'but', name: 'Bút', s: 'ong_but', why: 'Bút để chung một ống, bàn học gọn hơn.' },
    { id: 'laptop', name: 'Laptop', s: 'ban_hoc', why: 'Laptop đặt trên mặt bàn phẳng, thoáng, không kê trên chăn gối.' },
  ],
  lesson: 'Không gian sống gọn gàng, sạch sẽ giúp phòng tránh tai nạn sinh hoạt và giữ tinh thần thoải mái khi học tập.',
},
// ============ BÀI 5 (theo ĐỜI SỐNG.md) · CHUYỆN Ở KHU TRỌ ============
// Mỗi tình huống có 4 cách phản hồi. k: 'tot' (nên làm), 'tam' (tạm được), 'khong' (không nên).
// Nội dung kỹ năng giao tiếp: cần giảng viên/chuyên gia tâm lý duyệt (can_tham_dinh).
giao_tiep: {
  can_tham_dinh: true,
  story: 'Sống tự lập không có nghĩa là sống một mình! Ở khu trọ mới, Mochi gặp đủ chuyện: bạn cùng phòng bừa bộn, bạn bè rủ rê, hàng xóm hiểu lầm, và có lúc cần nhờ người khác giúp. Cùng Mochi chọn cách phản hồi khéo léo nhé!',
  cases: [
    { id: 've_sinh', ic: 'bat', name: 'Bồn rửa chất đầy', short: 'Bạn cùng phòng không giữ vệ sinh chung',
      who: 'Bạn cùng phòng', say: 'Ba ngày nay chén bát của bạn cùng phòng chất đầy bồn rửa, bắt đầu có mùi và kiến bò. Mochi khó chịu lắm rồi...',
      opts: [
        { k: 'tot', t: 'Chọn lúc cả hai rảnh, nói nhẹ nhàng: "Mình hơi khó chịu khi bồn rửa có mùi. Mình chia lịch rửa chén nhé?"', why: 'Nói về cảm nhận của mình ("mình thấy...") thay vì trách móc, kèm một đề nghị cụ thể. Bạn ấy dễ hợp tác hơn.' },
        { k: 'tam', t: 'Lặng lẽ rửa hết cho xong, không nói gì', why: 'Tránh được va chạm trước mắt, nhưng chuyện sẽ lặp lại và Mochi ngày càng ấm ức.' },
        { k: 'khong', t: 'Đăng status bóng gió về "người ở bẩn" lên mạng', why: 'Bạn ấy bị mất mặt trước mọi người, mâu thuẫn to hơn mà bồn rửa vẫn đầy.' },
        { k: 'khong', t: 'Bỏ hết chén bẩn lên giường bạn ấy cho "nhớ đời"', why: 'Trả đũa làm hai bên căng thẳng, có khi cãi nhau to.' },
      ] },
    { id: 'tu_choi', ic: 'bia', name: 'Lời rủ đi nhậu', short: 'Bạn bè rủ rê điều không phù hợp',
      who: 'Bạn cùng lớp', say: '"Tối nay đi nhậu tới khuya đi Sen! Xong tự chạy xe về, gần mà." Sáng mai Mochi có bài thi giữa kỳ.',
      opts: [
        { k: 'tot', t: '"Mai mình thi rồi nên không đi được. Cuối tuần mình đi ăn chè nha! Mà uống rồi thì đừng tự chạy xe nhé."', why: 'Từ chối rõ ràng, lịch sự, nói lý do ngắn gọn và gợi ý dịp khác. Nhắc bạn không lái xe sau khi uống rượu bia.' },
        { k: 'tam', t: 'Nói dối là đang bị ốm', why: 'Thoát được lần này, nhưng lần sau bạn lại rủ và Mochi phải nghĩ lý do mới.' },
        { k: 'khong', t: 'Nhận lời cho khỏi mất lòng, uống xong tự chạy xe về', why: 'Vừa mất sức cho bài thi, vừa nguy hiểm: đã uống rượu bia thì không lái xe.' },
        { k: 'khong', t: 'Mắng bạn: "Rủ gì toàn trò vô bổ!"', why: 'Từ chối kiểu này làm bạn bè tổn thương và xa cách.' },
      ] },
    { id: 'hieu_lam', ic: 'tin', name: 'Tin nhắn nhóm khu trọ', short: 'Hiểu lầm với người xung quanh',
      who: 'Cô hàng xóm phòng bên', say: 'Trong nhóm chat khu trọ: "Phòng 203 đêm qua ồn ào tới 1 giờ sáng, mất ngủ cả xóm!" Nhưng phòng 203 của Mochi đi ngủ từ 11 giờ...',
      opts: [
        { k: 'tot', t: 'Nhắn riêng hoặc qua gặp cô, bình tĩnh giải thích và cảm ơn cô đã báo, rồi cùng tìm xem tiếng ồn từ đâu', why: 'Bình tĩnh và tôn trọng giúp gỡ hiểu lầm nhanh. Nói chuyện riêng, trực tiếp dễ hiểu nhau hơn cãi trong nhóm đông người.' },
        { k: 'tam', t: 'Im lặng cho qua, coi như không thấy', why: 'Không cãi nhau, nhưng cả xóm vẫn nghĩ phòng 203 gây ồn.' },
        { k: 'khong', t: 'Vào nhóm chat cãi tay đôi, viết in hoa cho cô biết mình oan', why: 'Lời qua tiếng lại trước đông người làm cả hai mất mặt, chuyện nhỏ hóa to.' },
        { k: 'khong', t: 'Tối nay mở nhạc thật to cho "đúng tiếng"', why: 'Trả đũa biến hiểu lầm thành mâu thuẫn thật.' },
      ] },
    { id: 'nho_giup', ic: 'sot', name: 'Ốm một mình', short: 'Cần nhờ người khác giúp đỡ',
      who: 'Mochi', say: 'Tối nay Mochi sốt, mệt rã rời, không đi mua đồ ăn nổi. Bạn cùng phòng về quê, người thân thì ở xa.',
      opts: [
        { k: 'tot', t: 'Nhắn bạn thân hoặc hàng xóm quen, nói rõ tình trạng và nhờ việc cụ thể: "Mua giúp mình hộp cháo được không?". Nếu thấy nặng hơn thì đi khám hoặc gọi 115', why: 'Nhờ giúp là kỹ năng, không phải yếu đuối. Nói rõ cần gì thì người khác dễ giúp. Khó thở, sốt cao không hạ, lơ mơ là dấu hiệu cần cấp cứu.' },
        { k: 'tam', t: 'Đăng story "mệt quá..." rồi chờ xem có ai hỏi không', why: 'Có thể có người hỏi thăm, nhưng không ai biết Mochi cần giúp gì, hay cần gấp tới đâu.' },
        { k: 'khong', t: 'Cố chịu một mình, sợ làm phiền người khác', why: 'Ở một mình khi bệnh có thể nguy hiểm. Bạn bè thường sẵn lòng giúp nếu được nhờ.' },
        { k: 'khong', t: 'Tự mua thuốc uống theo một bài đăng trên mạng', why: 'Tự uống thuốc theo mạng dễ sai thuốc, sai liều. Hỏi dược sĩ hoặc bác sĩ.' },
      ] },
  ],
  lesson: 'Sống tự lập nhưng không sống một mình: nói chuyện lịch sự, biết từ chối, bình tĩnh gỡ hiểu lầm và dám nhờ giúp đỡ khi cần.',
},
// ============ BÀI 6 (theo ĐỜI SỐNG.md) · THÁM TỬ MẠNG ============
// MeoBank, truongsen.edu.vn... là tên GIẢ LẬP trong game, không phải tổ chức thật.
// Nội dung an toàn số: cần chuyên gia duyệt (can_tham_dinh). Lừa đảo luôn kèm bước xử lý sau sự cố.
tham_tu_mang: {
  can_tham_dinh: true,
  story: 'Điện thoại của Mochi cứ "ting ting" suốt: tin nhắn ngân hàng, link học bổng, bạn thân hỏi mượn tiền... Thật hay giả đây? Làm thám tử mạng cùng Mochi nào!',
  sms: {
    from: 'MeoBank',
    // f: là dấu hiệu lừa đảo; why: giải thích hiện ra khi chạm đúng
    parts: [
      { t: 'MeoBank thông báo: ' },
      { t: 'Tài khoản của quý khách sẽ bị KHÓA trong 24 giờ', f: true, name: 'Hù dọa, hối thúc', why: 'Kẻ gian tạo cảm giác gấp gáp để bạn không kịp suy nghĩ.' },
      { t: ' do đăng nhập bất thường. Vui lòng xác minh tại ' },
      { t: 'meobank-xacminh.top/dangnhap', f: true, name: 'Link lạ', why: 'Tên miền này không phải trang chính thức meobank.vn. Đừng bấm link trong tin nhắn; hãy tự mở app ngân hàng.' },
      { t: ' và ' },
      { t: 'nhập mã OTP vừa gửi tới máy', f: true, name: 'Đòi mã OTP', why: 'Không ai có quyền hỏi mã OTP của bạn, kể cả nhân viên ngân hàng. Có OTP là kẻ gian rút được tiền.' },
      { t: ' để giữ tài khoản. ' },
      { t: 'Xác minh ngay nhận quà 500.000đ!', f: true, name: 'Quà hấp dẫn bất thường', why: 'Ngân hàng không tặng tiền chỉ vì bạn "xác minh". Quà quá hời là mồi nhử.' },
    ],
  },
  hint: 'Trang chính thức: ngân hàng MeoBank là meobank.vn, trường của Mochi là truongsen.edu.vn.',
  zones: { an_toan: 'Có vẻ an toàn', dang_ngo: 'Đáng ngờ' },
  links: [
    { id: 'l1', t: 'meobank.vn', z: 'an_toan', why: 'Đúng tên miền chính thức. Dù vậy, tốt nhất vẫn tự gõ địa chỉ hoặc mở app.' },
    { id: 'l2', t: 'daotao.truongsen.edu.vn/lich-thi', z: 'an_toan', why: 'Phần đứng ngay trước ".edu.vn" là "truongsen": đây là trang con của trường.' },
    { id: 'l3', t: 'rneobank.vn', z: 'dang_ngo', why: 'Chữ "rn" đứng sát nhau trông giống chữ "m": tên miền giả mạo.' },
    { id: 'l4', t: 'meobank.vn.xac-minh.info/login', z: 'dang_ngo', why: 'Tên miền thật là "xac-minh.info". Chữ "meobank.vn" ở đầu chỉ để đánh lừa.' },
    { id: 'l5', t: 'meobank-uudai.top', z: 'dang_ngo', why: 'Ghép thêm chữ "uu-dai" và đuôi lạ: không phải trang của ngân hàng.' },
    { id: 'l6', t: 'truongsen-hocbong.com/nhan-ngay', z: 'dang_ngo', why: 'Không phải tên miền của trường. Học bổng thật được thông báo qua trang, email của trường.' },
  ],
  chat: {
    who: 'Na (bạn thân)',
    msg: ['Sen ơi, mình đang kẹt quá', 'Cho mình mượn gấp 2 triệu nha, mai trả liền', 'Chuyển vào tài khoản này giúp mình: TRAN VAN B. Tài khoản của anh họ mình đó'],
    opts: [
      { k: 'tot', t: 'Gọi điện hoặc gọi video cho Na qua số điện thoại mình đã biết để hỏi thật', why: 'Xác minh bằng kênh khác là cách chắc chắn nhất. Tài khoản mạng xã hội của bạn có thể đã bị chiếm.' },
      { k: 'tam', t: 'Nhắn hỏi lại ngay trong cuộc chat này: "Na thật hả?"', why: 'Nếu tài khoản bị chiếm, kẻ gian sẽ trả lời y như thật. Cần hỏi qua kênh khác.' },
      { k: 'khong', t: 'Chuyển ngay, bạn thân mà', why: 'Tên chủ tài khoản là người lạ, giục chuyển gấp: dấu hiệu lừa đảo quen thuộc.' },
      { k: 'khong', t: 'Chuyển 1 triệu thôi cho chắc', why: 'Chuyển ít hay nhiều đều có thể mất tiền. Phải xác minh trước.' },
    ],
    reveal: 'Mochi gọi cho Na. Na bảo: "Mình có nhắn gì đâu! Hình như tài khoản mạng xã hội của mình bị hack rồi."',
  },
  after: {
    q: 'Bạn cùng phòng của Mochi đã lỡ chuyển tiền cho một tin nhắn y hệt. Chọn TẤT CẢ việc nên làm ngay:',
    opts: [
      { ok: true, t: 'Gọi ngay tổng đài chính thức của ngân hàng (số in sau thẻ hoặc trong app) để báo và nhờ hỗ trợ', why: 'Báo càng sớm càng tốt để ngân hàng hỗ trợ kịp thời.' },
      { ok: true, t: 'Chụp lại tin nhắn, số tài khoản nhận tiền, biên lai chuyển khoản', why: 'Đây là bằng chứng cần cho ngân hàng và công an.' },
      { ok: true, t: 'Trình báo công an phường nơi gần nhất', why: 'Công an tiếp nhận và xử lý các vụ lừa đảo qua mạng.' },
      { ok: true, t: 'Báo cho bạn bè biết tài khoản của Na đã bị chiếm', why: 'Để người khác không bị lừa tiếp.' },
      { ok: false, t: 'Chuyển thêm "phí" cho một người tự nhận là lấy lại tiền giúp', why: 'Đây là chiêu lừa lần hai, nhắm vào người vừa bị lừa.' },
      { ok: false, t: 'Xóa hết tin nhắn cho đỡ xấu hổ', why: 'Xóa tin nhắn là mất bằng chứng. Bị lừa không phải lỗi đáng xấu hổ; quan trọng là xử lý nhanh.' },
    ],
  },
  lesson: 'Chậm lại trước mọi tin nhắn hối thúc: không đưa OTP, không bấm link lạ, xác minh qua kênh khác trước khi chuyển tiền. Lỡ bị lừa thì báo ngân hàng và công an ngay.',
},
};
