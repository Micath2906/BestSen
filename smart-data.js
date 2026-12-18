// PROTOTYPE - NOT FOR PRODUCTION
// Dữ liệu các bài "Di chuyển thông minh" (chương Di chuyển). Nhóm sửa nội dung, số liệu ở file này.
// MỌI con số (km, phút, giá tiền) là SỐ LIỆU MÔ PHỎNG để luyện tập, không phải giá vé hay thời gian thật.
window.SMART = {
// ============ THE ROUTE OPTIMIZER (toi_uu_lich) ============
toi_uu_lich: {
  // Phương tiện: phút = km × min + chờ; tiền = open + km × fee, làm tròn 1.000đ
  // peak: bị chậm giờ cao điểm. wet: đi được khi mưa lớn. maxWet: quãng đường tối đa khi mưa lớn.
  modes: {
    walk: { name: 'Đi bộ', min: 13, wait: 0, open: 0, fee: 0, maxKm: 2, maxWet: 1, note: 'Tối đa 2 km' },
    bus: { name: 'Xe buýt', min: 4, wait: 8, open: 7000, fee: 0, peak: true, note: 'Đổi tuyến: thêm 12 phút và 7.000đ' },
    metro: { name: 'Metro', min: 2, wait: 10, open: 12000, fee: 0, note: 'Chỉ nối các điểm gần ga' },
    bike: { name: 'Xe ôm công nghệ', min: 3, wait: 4, open: 8000, fee: 5000, peak: true, maxWet: 0, note: 'Không đi khi mưa lớn' },
    car: { name: 'Ô tô công nghệ', min: 3.5, wait: 6, open: 20000, fee: 11000, peak: true, note: 'Đắt nhất, đi được khi mưa' },
  },
  peak: [990, 1110, 1.5],        // 16:30–18:30: xe buýt, xe ôm, ô tô chậm gấp rưỡi
  transfer: { min: 12, cost: 7000 },
  safeBuffer: 10,                // đến trước giờ hẹn ít hơn 10 phút thì cảnh báo sát giờ
  // Thời gian tính bằng phút từ 0:00. at = giờ hẹn cố định; win = các khung giờ mở cửa. x, y tính bằng km trên sơ đồ; up: ghi tên phía trên điểm.
  levels: [
    { n: 1, name: 'Làm quen', sub: '3 điểm đến', start: 435, budget: 60000, modes: ['walk', 'bus', 'bike'], goodMove: 60, maxMove: 100,
      story: 'Một ngày thứ Ba: có tiết học, phải nộp hồ sơ học bổng và tối đi làm thêm.',
      home: { name: 'Phòng trọ', x: 1.2, y: 4.6, bus: ['A', 'B'] },
      stops: [
        { id: 'hoc', name: 'Giảng đường', x: 4.2, y: 2.2, up: true, at: 570, dur: 120, bus: ['A'], what: 'Tiết học bắt đầu 9:30' },
        { id: 'hoso', name: 'Văn phòng học bổng', x: 5.6, y: 3.0, win: [[480, 690], [810, 990]], dur: 30, bus: ['A', 'C'], what: 'Nộp hồ sơ, nghỉ trưa 11:30–13:30' },
        { id: 'lam', name: 'Quán cà phê', x: 8.2, y: 5.0, at: 1020, dur: 240, bus: ['C'], what: 'Vào ca làm 17:00' },
      ] },
    { n: 2, name: 'Thử thách', sub: '4 điểm đến, có đổi tuyến', start: 420, budget: 70000, modes: ['walk', 'bus', 'metro', 'bike'], goodMove: 88, maxMove: 125,
      story: 'Ngày có bốn việc, nhiều khung giờ chồng nhau. Không phải điểm nào cũng có xe buýt đi thẳng.',
      home: { name: 'Phòng trọ', x: 1.0, y: 1.4, bus: ['A'], metro: true },
      stops: [
        { id: 'hoc', name: 'Giảng đường', x: 3.8, y: 2.6, at: 570, dur: 90, bus: ['A', 'B'], metro: true, what: 'Tiết học bắt đầu 9:30' },
        { id: 'hoso', name: 'Phòng công tác sinh viên', x: 4.6, y: 4.8, win: [[480, 690], [810, 990]], dur: 30, bus: ['B'], what: 'Xin giấy xác nhận, nghỉ trưa 11:30–13:30' },
        { id: 'nhom', name: 'Thư viện thành phố', x: 8.4, y: 2.0, at: 900, dur: 100, bus: ['C'], metro: true, what: 'Họp nhóm 15:00, xong 16:40' },
        { id: 'lam', name: 'Cửa hàng tiện lợi', x: 8.8, y: 5.4, at: 1080, dur: 240, bus: ['C', 'D'], what: 'Vào ca làm 18:00' },
      ] },
    { n: 3, name: 'Nâng cao', sub: '5 điểm đến, có biến cố giữa ngày', start: 405, budget: 125000, modes: ['walk', 'bus', 'metro', 'bike', 'car'], goodMove: 100, maxMove: 160,
      story: 'Ngày kín lịch. Dự báo thời tiết chưa chắc chắn, nên chừa khoảng đệm và tiền dự phòng.',
      home: { name: 'Phòng trọ', x: 1.0, y: 5.2, bus: ['A', 'B'] },
      stops: [
        { id: 'hoc', name: 'Giảng đường', x: 2.6, y: 3.0, up: true, at: 450, dur: 120, bus: ['A'], metro: true, what: 'Tiết học bắt đầu 7:30' },
        { id: 'hoso', name: 'Phòng công tác sinh viên', x: 4.0, y: 3.8, win: [[480, 690], [810, 990]], dur: 30, bus: ['A', 'C'], what: 'Nộp hồ sơ, nghỉ trưa 11:30–13:30' },
        { id: 'sach', name: 'Thư viện', x: 5.8, y: 1.6, win: [[480, 1080]], dur: 20, bus: ['C'], metro: true, what: 'Trả sách, mở 8:00–18:00' },
        { id: 'hen', name: 'Công ty thực tập', x: 8.6, y: 1.8, at: 930, dur: 60, bus: ['C', 'D'], metro: true, what: 'Gặp người hướng dẫn 15:30' },
        { id: 'lam', name: 'Trung tâm gia sư', x: 8.2, y: 5.0, at: 1080, dur: 120, bus: ['D'], what: 'Dạy kèm lúc 18:00' },
      ],
      event: { t: 720, rain: [720, 1140], title: '12:00 · Mưa lớn và đổi giờ hẹn',
        text: 'Mưa lớn được dự báo tới 19:00. Người hướng dẫn cũng nhắn dời buổi gặp từ 15:30 lên 14:15.',
        rules: ['Xe ôm công nghệ ngừng dùng cho tới hết mưa.', 'Chỉ đi bộ đoạn từ 1 km trở xuống.', 'Các việc đã bắt đầu trước 12:00 được giữ nguyên.'],
        change: { hen: { at: 855, what: 'Gặp người hướng dẫn, đã dời lên 14:15' } } } },
  ],
},
// ============ URBAN CRISIS (khung_hoang) ============
// Thời gian tính bằng phút từ 0:00. rem = số phút di chuyển còn lại. add = cộng vào rem.
// safe: thay đổi mức an toàn (100 là tối đa). adapt: 0..1, mức ứng biến hợp lý của lựa chọn.
khung_hoang: {
  deadline: 540, from: 'Phòng trọ', to: 'Tòa nhà Sen Việt, tầng 12',
  story: 'Bạn có buổi phỏng vấn thực tập lúc 9:00. Đến trễ không bị loại ngay, nhưng phải báo trước.',
  levels: [
    { n: 1, name: 'Làm quen', sub: 'Dư thời gian, pin đầy', start: 460, budget: 120000, battery: 70, forecast: 'Có thể mưa rào buổi sáng' },
    { n: 2, name: 'Thử thách', sub: 'Ít thời gian và tiền hơn', start: 482, budget: 90000, battery: 40, forecast: 'Khả năng mưa 60% buổi sáng' },
    { n: 3, name: 'Nâng cao', sub: 'Sát giờ, pin yếu', start: 492, budget: 70000, battery: 20, forecast: 'Cảnh báo mưa lớn buổi sáng' },
  ],
  prep: [
    { id: 'ao_mua', name: 'Mang áo mưa', min: 2, what: 'Đi bộ dưới mưa không bị ướt' },
    { id: 'sac', name: 'Mang sạc dự phòng đã sạc đầy', min: 1, what: 'Sạc thêm 35% pin khi cần' },
    { id: 'so_dt', name: 'Lưu số điện thoại người phỏng vấn', min: 2, what: 'Báo tin nhanh, ít tốn pin' },
    { id: 'ban_do', name: 'Tải bản đồ ngoại tuyến', min: 3, what: 'Tìm đường không cần mạng' },
  ],
  reserves: [0, 20000, 40000],
  rainFix: { min: 4, cost: 15000 }, // đi bộ dưới mưa mà không có áo mưa: ghé mua áo mưa tiện lợi
  plans: [
    { id: 'bus', mode: 'bus', name: 'Xe buýt và đi bộ 350 m', cost: 7000, rem: 50, note: 'Rẻ, có mái che, phụ thuộc kẹt xe' },
    { id: 'metro', mode: 'metro', name: 'Đi bộ ra ga, Metro, đi bộ 500 m', cost: 12000, rem: 42, note: 'Đúng giờ, phải đi bộ hai đoạn' },
    { id: 'bike', mode: 'bike', name: 'Xe ôm công nghệ', cost: 42000, rem: 28, note: 'Nhanh, nhưng dễ bị ảnh hưởng khi mưa' },
    { id: 'car', mode: 'car', name: 'Ô tô công nghệ', cost: 78000, rem: 32, note: 'Khô ráo, đắt, kẹt xe thì cước tăng' },
  ],
  inc1: {
    bus: { title: 'Mưa lớn, tuyến chính ùn tắc', text: 'Ứng dụng xe buýt báo xe sẽ trễ thêm khoảng 25 phút. Trạm kế tiếp cách ga Metro 300 m.', opts: [
      { id: 'o', t: 'Ở lại trên xe, theo dõi thông báo của ứng dụng', add: 25, adapt: .6, why: 'Ngồi trên xe an toàn và khô ráo. Nếu thấy sắp trễ thì cần báo trước cho nơi phỏng vấn.' },
      { id: 'm', t: 'Xuống trạm kế, đi bộ 300 m sang ga Metro', add: -13, cost: 12000, wet: true, mode: 'metro', adapt: 1, why: 'Metro không bị kẹt xe. Đổi phương tiện dựa trên dữ kiện mới là cách ứng biến tốt.' },
      { id: 'x', t: 'Xuống xe, gọi xe ôm đi tiếp trong mưa lớn', add: -20, cost: 40000, safe: -35, mode: 'bike', adapt: .3, why: 'Nhanh hơn, nhưng mưa lớn làm đường trơn và khó quan sát. Không nên đổi an toàn lấy vài phút.' } ] },
    metro: { title: 'Metro tạm dừng để kiểm tra kỹ thuật', text: 'Loa thông báo tàu dừng khoảng 10 phút. Ngoài ga đang mưa lớn và kẹt xe.', opts: [
      { id: 'w', t: 'Chờ trong ga, theo dõi thông báo chính thức', add: 10, adapt: .9, why: 'Thông báo chính thức là nguồn tin đáng tin. 10 phút chờ vẫn nhanh hơn ra đường lúc kẹt xe.' },
      { id: 'c', t: 'Ra khỏi ga, gọi ô tô công nghệ', add: 3, cost: 65000, mode: 'car', adapt: .4, why: 'Tốn nhiều tiền mà không nhanh hơn, vì ngoài đường đang kẹt. Nên so sánh thời gian trước khi chi.' },
      { id: 'x', t: 'Ra khỏi ga, gọi xe ôm đi tiếp trong mưa', add: -9, cost: 35000, safe: -35, mode: 'bike', adapt: .2, why: 'Tiết kiệm vài phút nhưng chịu rủi ro đi xe máy trong mưa lớn.' } ] },
    bike: { title: 'Mưa lớn bất chợt', text: 'Phía trước có đoạn đường ngập. Tài xế đề nghị chạy nhanh qua cho kịp giờ của bạn.', opts: [
      { id: 's', t: 'Đề nghị dừng trú ở mái hiên an toàn, chờ mưa nhẹ hạt', add: 18, adapt: .9, why: 'Trú mưa ở nơi an toàn rồi cập nhật giờ đến là lựa chọn đúng. Mất thời gian thì báo trước.' },
      { id: 'x', t: 'Đồng ý chạy nhanh qua đoạn ngập', add: -3, safe: -45, adapt: 0, why: 'Đường ngập có thể che ổ gà, nắp cống. Chạy nhanh để bù giờ là quyết định rủi ro nhất trong tình huống này.' },
      { id: 'm', t: 'Xuống ở ga Metro gần nhất, đi tiếp bằng Metro', add: 9, cost: 12000, wet: true, mode: 'metro', adapt: .8, why: 'An toàn và khá chắc chắn về thời gian, đổi lại phải đi bộ dưới mưa một đoạn.' } ] },
    car: { title: 'Kẹt xe nặng vì mưa', text: 'Xe nhích từng chút, cước tính theo thời gian đang tăng. Bên phải có lối đi có mái che dẫn vào ga Metro.', opts: [
      { id: 'w', t: 'Ngồi chờ trên xe', add: 22, cost: 15000, adapt: .6, why: 'An toàn nhưng chậm và tốn thêm cước. Nếu chọn chờ, hãy báo trước giờ đến mới.' },
      { id: 'm', t: 'Xuống xe, theo lối có mái che vào ga Metro', add: 6, cost: 12000, mode: 'metro', adapt: 1, why: 'Dùng dữ kiện mới (lối có mái che, Metro không kẹt) để đổi phương án. An toàn, rẻ và đúng giờ hơn.' },
      { id: 'x', t: 'Đổi sang xe ôm để luồn qua kẹt xe', add: -5, cost: 35000, safe: -35, mode: 'bike', adapt: .2, why: 'Luồn lách trong mưa lớn tăng rủi ro, trong khi chỉ nhanh hơn vài phút.' } ] },
  },
  inc2: {
    public: { title: 'Lối vào chính bị rào thi công', text: 'Bạn đã tới gần, còn khoảng 8 phút đi bộ. Lối vào chính của tòa nhà bị rào, phải tìm lối vào phụ.', opts: [
      { id: 'b', t: 'Mở bản đồ ngoại tuyến đã tải', add: 1, bat: 1, need: 'ban_do', adapt: 1, why: 'Chuẩn bị từ trước giúp tìm đường nhanh mà gần như không tốn pin.' },
      { id: 'o', t: 'Mở bản đồ trực tuyến', add: 1, bat: 6, adapt: .8, why: 'Nhanh, nhưng tốn pin đáng kể khi pin đang yếu.' },
      { id: 'h', t: 'Hỏi bảo vệ công trình về lối vào phụ', add: 4, adapt: .9, why: 'Hỏi người tại chỗ là nguồn tin đáng tin, chỉ chậm hơn một chút.' },
      { id: 'x', t: 'Đi xuyên qua khu vực đang thi công cho nhanh', add: -3, safe: -40, adapt: 0, why: 'Khu thi công có vật liệu, hố và máy móc. Rào chắn ở đó để giữ an toàn cho người đi đường.' } ] },
    bike: { title: 'Xe bị thủng lốp', text: 'Còn khoảng 1,5 km. Mưa đã ngớt. Tài xế xin dừng để vá lốp.', opts: [
      { id: 'p', t: 'Chờ tài xế vá lốp ở tiệm gần đó', add: 15, adapt: .6, why: 'An toàn, không tốn thêm tiền nhưng mất thời gian.' },
      { id: 'n', t: 'Đặt chuyến xe khác', add: 5, cost: 20000, bat: 4, adapt: .9, why: 'Nhanh và an toàn nếu còn tiền và pin.' },
      { id: 'w', t: 'Đi bộ 1,5 km', add: 12, wet: true, adapt: .7, why: 'Không tốn tiền, đi trên vỉa hè. Có áo mưa thì đi bộ thoải mái hơn.' } ] },
    car: { title: 'Xe có tiếng động lạ', text: 'Còn khoảng 900 m. Tài xế báo bánh trước có tiếng động lạ và xin dừng kiểm tra.', opts: [
      { id: 'n', t: 'Đồng ý dừng, đặt chuyến xe khác', add: 6, cost: 25000, bat: 4, adapt: .9, why: 'Tôn trọng quyết định dừng kiểm tra của tài xế là đúng. Đổi xe giúp giữ giờ.' },
      { id: 'w', t: 'Xuống xe, đi bộ 900 m', add: 10, wet: true, adapt: .8, why: 'An toàn, không tốn tiền. Đoạn ngắn nên đi bộ là hợp lý.' },
      { id: 'x', t: 'Bảo tài xế cứ chạy tiếp cho kịp', add: -1, safe: -30, adapt: .1, why: 'Dấu hiệu bất thường ở bánh xe cần được kiểm tra. Không nên ép người lái chạy tiếp.' } ] },
  },
  call: { withNum: { min: 1, bat: 3 }, noNum: { min: 3, bat: 6 } }, // báo trước cho nơi phỏng vấn
  charge: 35,
},
// ============ PERSONAL VEHICLE MANAGER (quan_ly_xe) ============
// Tiền là số liệu mô phỏng. cat: gui gửi xe, nl nhiên liệu/sạc, bd bảo dưỡng, sua sửa chữa, thay đi lại thay thế, khac phát sinh khác.
quan_ly_xe: {
  cats: { gui: 'Gửi xe', nl: 'Nhiên liệu, sạc', bd: 'Bảo dưỡng', sua: 'Sửa chữa', thay: 'Đi lại thay thế', khac: 'Phát sinh khác' },
  parts: { den: 'Đèn', coi: 'Còi', lop: 'Lốp', phanh: 'Phanh', dh: 'Đồng hồ, cảnh báo' },
  reserves: [0, 100000, 150000, 200000],
  profiles: {
    xe_may: { name: 'Xe máy số', desc: '110 cc, đã đi 3 năm', budget: 800000, weekly: { gui: 20000, nl: 70000 }, nlName: 'Xăng' },
    xe_dien: { name: 'Xe máy điện', desc: 'Pin đã dùng 2 năm', budget: 650000, weekly: { gui: 25000, nl: 20000 }, nlName: 'Sạc điện' },
  },
  // Quan sát khi kiểm tra trước khi đi. sign: true là dấu hiệu cần kiểm tra chuyên môn. Dấu hiệu chưa sửa sẽ còn ở tuần sau.
  obs: {
    den: { ok: 'Đèn pha và đèn hậu sáng đều.', sign: 'Đèn pha lúc sáng lúc tắt khi xe đi qua chỗ xóc.', from: 1 },
    coi: { ok: 'Còi kêu rõ, bấm là kêu ngay.' },
    lop: { ok: 'Gai lốp còn rõ, bóp tay thấy lốp căng.', sign: 'Lốp sau mòn sát vạch chỉ thị, có vết nứt nhỏ ở hông lốp.', from: 2 },
    phanh: { ok: 'Bóp phanh xe dừng êm, tay phanh không lỏng.', sign: 'Tay phanh trước bóp sâu hơn hẳn mọi khi, xe dừng chậm.', from: 4 },
    dh: { ok: { xe_may: 'Kim xăng còn nửa bình, không có đèn báo lạ.', xe_dien: 'Pin còn 80%, không có biểu tượng cảnh báo.' },
      sign: { xe_may: 'Đèn báo đến kỳ thay nhớt đang sáng.', xe_dien: 'Biểu tượng pin nhấp nháy, pin tụt nhanh bất thường.' }, from: { xe_may: 3, xe_dien: 2 } },
  },
  // Sự kiện theo tuần. part: chỉ xuất hiện khi bộ phận này còn dấu hiệu. flag: chỉ xuất hiện khi có cờ. only: chỉ cho một loại xe.
  // Mỗi lựa chọn: c = các khoản chi, fix = bộ phận được sửa, unsafe = tiếp tục dùng khi mất an toàn, mild = trì hoãn bảo dưỡng,
  // waste = phần tiền tốn thêm do quyết định trước đó, set = bật cờ, wk = thay đổi chi phí hằng tuần từ tuần sau, good/why = nhận xét.
  weeks: [
    { n: 1, plan: 'Đi học 5 buổi, tối thứ Năm làm thêm tới 21:00.', events: [
      { id: 'den', part: 'den', title: 'Ca làm tối thứ Năm',
        found: 'Bạn đã ghi nhận đèn pha chập chờn. Tối thứ Năm bạn có ca làm thêm, về lúc 21:00.',
        missed: 'Tối thứ Năm, trên đường đi làm về lúc 21:00, đèn pha tắt hẳn ở đoạn đường tối.',
        optsFound: [
          { t: 'Vẫn đi như bình thường, cuối tháng sửa sau', unsafe: true, why: 'Đi đêm không có đèn: bạn khó nhìn đường và người khác khó thấy bạn. Tiết kiệm tiền không phải lý do để bỏ qua.' },
          { t: 'Mang xe ra tiệm kiểm tra ngay, hôm chờ sửa đi xe buýt', c: { sua: 60000, thay: 7000 }, fix: 'den', good: true, why: 'Kiểm tra ngay khi thấy dấu hiệu, có phương án đi lại thay thế trong lúc chờ.' },
          { t: 'Để xe ở nhà, đi xe buýt cả tuần, cuối tuần mới sửa', c: { sua: 60000, thay: 28000 }, fix: 'den', good: true, why: 'An toàn, tốn tiền xe buýt hơn nhưng không dùng xe khi chưa sửa.' } ],
        optsMissed: [
          { t: 'Bật đèn khẩn cấp, dắt xe vào lề, gọi xe ôm về; hôm sau mang xe đi sửa', c: { sua: 60000, thay: 30000 }, waste: 30000, fix: 'den', good: true, why: 'Xử lý đúng khi sự cố đã xảy ra. Nếu phát hiện từ lúc kiểm tra, bạn đã tránh được chuyến xe ôm và tình huống nguy hiểm này.' },
          { t: 'Chạy tiếp về nhà nhờ ánh sáng đèn đường', unsafe: true, why: 'Có đoạn đường không có đèn. Người khác không thấy bạn, bạn cũng không thấy ổ gà.' } ] },
      { id: 'gui', title: 'Bãi giữ xe đông', text: 'Bãi giữ xe của trường đông, phải đi bộ thêm 5 phút. Cạnh cổng có bãi tự phát rẻ hơn 2.000đ mỗi lượt, không phát vé.', opts: [
          { t: 'Vẫn gửi ở bãi có vé của trường', good: true, why: 'Có vé, có người chịu trách nhiệm khi mất đồ. Thêm 5 phút đi bộ là đáng.' },
          { t: 'Gửi ở bãi tự phát từ tuần này để tiết kiệm', wk: { gui: -10000 }, set: 'bai_tu_phat', why: 'Rẻ hơn 10.000đ mỗi tuần nhưng không có vé, mất đồ khó đòi.' } ] },
    ] },
    { n: 2, plan: 'Đi học 5 buổi, cuối tuần đi siêu thị.', events: [
      { id: 'gia', only: 'xe_may', title: 'Giá xăng mô phỏng tăng', text: 'Từ tuần này tiền xăng tăng 10.000đ mỗi tuần. Bạn cùng trọ học cùng giờ, rủ đi chung.', wkAll: { nl: 10000 }, opts: [
          { t: 'Giữ nguyên lịch đi lại', why: 'Không đổi gì, chi phí tăng theo giá.' },
          { t: 'Đi chung với bạn cùng trọ, chia tiền xăng', wk: { nl: -25000 }, good: true, why: 'Giảm chi phí đều đặn mà không đánh đổi an toàn. Nhớ có đủ mũ bảo hiểm cho người ngồi sau.' },
          { t: 'Đi xe buýt 2 ngày mỗi tuần', wk: { nl: -28000, thay: 14000 }, good: true, why: 'Tiết kiệm một ít, đổi lại mất thêm thời gian chờ xe buýt.' } ] },
      { id: 'pin', only: 'xe_dien', part: 'dh', title: 'Pin tụt nhanh',
        found: 'Bạn đã ghi nhận pin tụt nhanh bất thường. Bạn cùng trọ rủ cắm sạc qua đêm ở hành lang cho tiện.',
        missed: 'Giữa tuần, xe báo hết pin khi còn cách trường 2 km. Bạn cùng trọ rủ tối nay cắm sạc qua đêm ở hành lang.',
        optsFound: [
          { t: 'Cắm sạc qua đêm ở hành lang, không ai trông', unsafe: true, why: 'Pin có dấu hiệu bất thường mà sạc qua đêm không có người trông là rủi ro cháy nổ cho cả khu trọ.' },
          { t: 'Mang xe đi kiểm tra pin, chỉ sạc ban ngày ở khu sạc có người trông', c: { sua: 50000, nl: 15000 }, fix: 'dh', good: true, why: 'Kiểm tra chuyên môn khi pin bất thường, sạc ở nơi có người giám sát.' },
          { t: 'Mang xe đi kiểm tra pin, tạm đi xe buýt 2 ngày', c: { sua: 50000, thay: 14000 }, fix: 'dh', good: true, why: 'An toàn, có phương án đi lại thay thế trong lúc chờ.' } ],
        optsMissed: [
          { t: 'Dắt xe về, mang đi kiểm tra pin; tạm đi xe buýt', c: { sua: 50000, thay: 21000 }, waste: 7000, fix: 'dh', good: true, why: 'Xử lý đúng, nhưng nếu nhận ra dấu hiệu khi kiểm tra thì đã không bị kẹt giữa đường.' },
          { t: 'Cắm sạc qua đêm ở hành lang như bạn rủ', unsafe: true, why: 'Pin bất thường, sạc qua đêm không người trông là rủi ro cháy nổ cho cả khu trọ.' } ] },
      { id: 'lop', part: 'lop', title: 'Lốp sau mòn',
        found: 'Bạn đã ghi nhận lốp sau mòn sát vạch chỉ thị và nứt hông.',
        optsFound: [
          { t: 'Thay lốp sau ngay tuần này', c: { sua: 160000 }, fix: 'lop', good: true, why: 'Lốp mòn và nứt dễ thủng, mất bám đường khi mưa. Thay sớm rẻ hơn để hỏng giữa đường.' },
          { t: 'Đi chậm, để cuối tháng thay', unsafe: true, why: 'Đi chậm không làm lốp nứt an toàn hơn. Nếu lốp thủng giữa đường, chi phí còn cao hơn.' } ] },
    ] },
    { n: 3, plan: 'Đi học 5 buổi, thứ Sáu nộp hồ sơ ở quận khác.', events: [
      { id: 'thung', part: 'lop', title: 'Lốp sau xẹp trên đường đi học', text: 'Lốp sau xẹp hẳn khi bạn còn cách trường 1 km. Tiệm gần nhất báo lốp đã nứt, không vá được.', opts: [
          { t: 'Dắt xe vào tiệm thay lốp, trễ học 20 phút', c: { sua: 190000 }, waste: 30000, fix: 'lop', good: true, why: 'Xử lý an toàn. Thay lốp lúc này đắt hơn vì phải thay cả săm và gọi thợ gấp.' },
          { t: 'Gửi xe ở tiệm, gọi xe ôm tới lớp cho kịp', c: { sua: 190000, thay: 25000 }, waste: 55000, fix: 'lop', good: true, why: 'Không trễ học nhưng tốn thêm. Lốp mòn nhận ra từ tuần trước thì đã tránh được.' } ] },
      { id: 'nhot', only: 'xe_may', part: 'dh', title: 'Đến kỳ thay nhớt', found: 'Đèn báo thay nhớt đang sáng. Thay nhớt kèm kiểm tra tổng quát tốn 100.000đ.', missed: 'Xe nổ máy to hơn bình thường. Thợ ở tiệm vá xe nhắc xe đã quá kỳ thay nhớt.',
        optsFound: [
          { t: 'Thay nhớt và kiểm tra tổng quát ở cơ sở có hóa đơn', c: { bd: 100000 }, fix: 'dh', good: true, why: 'Bảo dưỡng đúng kỳ giúp xe bền, tránh hỏng lớn hơn.' },
          { t: 'Hoãn sang tháng sau', mild: true, why: 'Không nguy hiểm ngay, nhưng trì hoãn bảo dưỡng làm tăng hao mòn. Nên lên lịch cụ thể.' } ],
        optsMissed: [
          { t: 'Thay nhớt và kiểm tra tổng quát luôn', c: { bd: 100000 }, fix: 'dh', good: true, why: 'Làm ngay khi được nhắc. Lần sau để ý đèn báo trên đồng hồ.' },
          { t: 'Hoãn sang tháng sau', mild: true, why: 'Xe đã quá kỳ, hoãn tiếp làm tăng hao mòn.' } ] },
      { id: 'kiem', only: 'xe_dien', title: 'Đến kỳ kiểm tra định kỳ', text: 'Sổ bảo hành nhắc đến kỳ kiểm tra định kỳ, chi phí 80.000đ.', opts: [
          { t: 'Kiểm tra định kỳ ở cửa hàng có hóa đơn', c: { bd: 80000 }, good: true, why: 'Giữ quyền bảo hành và phát hiện sớm hư hỏng.' },
          { t: 'Hoãn sang tháng sau', mild: true, why: 'Không nguy hiểm ngay nhưng có thể mất quyền bảo hành nếu quá hạn.' } ] },
      { id: 'mu', flag: 'bai_tu_phat', title: 'Mất mũ bảo hiểm', text: 'Mũ bảo hiểm để trên xe ở bãi tự phát bị mất. Bãi không có vé nên không ai chịu trách nhiệm.', opts: [
          { t: 'Mua mũ mới có tem hợp chuẩn', c: { khac: 150000 }, waste: 130000, good: true, why: 'Mũ đạt chuẩn là bắt buộc. Khoản này lớn hơn nhiều so với tiền tiết kiệm ở bãi tự phát.' },
          { t: 'Mua tạm mũ rẻ không có tem hợp chuẩn', c: { khac: 60000 }, waste: 40000, unsafe: true, why: 'Mũ không đạt chuẩn gần như không bảo vệ được đầu khi va chạm.' } ] },
    ] },
    { n: 4, plan: 'Đi học 5 buổi. Thứ Bảy định chở bạn đi dự sự kiện cách 12 km.', events: [
      { id: 'phanh', part: 'phanh', title: 'Chuyến đi thứ Bảy',
        found: 'Bạn đã ghi nhận tay phanh trước bóp sâu, xe dừng chậm. Thứ Bảy bạn định chở bạn đi dự sự kiện cách 12 km.',
        missed: 'Thứ Bảy, vừa chở bạn ra khỏi hẻm, bạn bóp phanh và thấy xe dừng chậm hẳn.',
        optsFound: [
          { t: 'Vẫn chở bạn đi, chạy chậm là được', unsafe: true, why: 'Phanh yếu khiến quãng đường dừng dài hơn, chạy chậm không bù được. Bạn còn chịu trách nhiệm cho người ngồi sau.' },
          { t: 'Mang xe đi kiểm tra phanh trước thứ Bảy', c: { sua: 70000 }, fix: 'phanh', good: true, why: 'Sửa trước chuyến đi xa, đúng thứ tự ưu tiên.' },
          { t: 'Cùng bạn đi xe buýt tới sự kiện, đầu tuần sau sửa xe', c: { sua: 70000, thay: 20000 }, fix: 'phanh', good: true, why: 'An toàn, không dùng xe khi phanh có vấn đề.' } ],
        optsMissed: [
          { t: 'Dừng lại an toàn, để bạn đi xe ôm, dắt xe tới tiệm', c: { sua: 70000, thay: 25000 }, waste: 25000, fix: 'phanh', good: true, why: 'Dừng lại là đúng. Kiểm tra phanh trước khi đi đã giúp tránh tình huống này.' },
          { t: 'Vẫn đi tiếp, bóp phanh sớm hơn', unsafe: true, why: 'Phanh yếu có thể hỏng hẳn. Không nên chở người khi phanh có dấu hiệu bất thường.' } ] },
    ] },
  ],
},
// ============ RISK DETECTIVE (tham_tu_rui_ro) ============
// Mỗi màn là một tranh SVG 800×480. Điểm (x, y, r) theo tọa độ tranh. risk: false là chi tiết vô hại (bẫy).
// cats: các nhóm được chấp nhận; prio: các mức ưu tiên hợp lý (thap, chu_y, nghiem). acts: việc nên làm, covers = rủi ro được xử lý.
tham_tu_rui_ro: {
  cats: { moi_truong: 'Môi trường', ha_tang: 'Hạ tầng', phuong_tien: 'Phương tiện', hanh_vi: 'Hành vi', quan_sat: 'Điều kiện quan sát' },
  prios: { thap: 'Thấp', chu_y: 'Cần chú ý', nghiem: 'Nghiêm trọng' },
  picks: 3,
  levels: [
    { n: 1, name: 'Làm quen', sub: 'Đường phố buổi tối sau mưa', art: 'dem', story: 'Bạn đi bộ ra trạm xe buýt lúc 19:30, trời vừa tạnh mưa. Quan sát đoạn đường trước mặt.',
      spots: [
        { id: 'uot', x: 250, y: 395, r: 46, name: 'Vũng nước loang trên mặt đường', risk: true, cats: ['moi_truong', 'ha_tang'], prio: ['chu_y', 'nghiem'], why: 'Mặt đường ướt làm xe khó phanh và dễ trượt, vũng nước có thể che ổ gà.' },
        { id: 'den', x: 400, y: 130, r: 40, name: 'Cột đèn đường không sáng', risk: true, cats: ['quan_sat', 'ha_tang'], prio: ['chu_y', 'nghiem'], why: 'Đoạn giữa đường bị tối, người lái khó thấy người đi bộ và chướng ngại vật.' },
        { id: 'rao', x: 615, y: 345, r: 44, name: 'Rào chắn công trình lấn ra làn xe, không có đèn báo', risk: true, cats: ['ha_tang'], prio: ['nghiem'], why: 'Rào chắn ở chỗ tối, không có đèn cảnh báo, xe tới gần mới thấy.' },
        { id: 'bo', x: 430, y: 330, r: 38, name: 'Người mặc áo tối băng qua giữa đường', risk: true, cats: ['hanh_vi', 'quan_sat'], prio: ['nghiem'], why: 'Qua đường không ở vạch, đúng chỗ tối, áo tối màu nên rất khó thấy.' },
        { id: 'xe', x: 140, y: 345, r: 40, name: 'Xe máy chạy không bật đèn', risk: true, cats: ['hanh_vi', 'phuong_tien'], prio: ['chu_y', 'nghiem'], why: 'Không bật đèn khi trời tối: người khác không thấy xe, người lái cũng thấy đường kém.' },
        { id: 'cay', x: 710, y: 200, r: 40, name: 'Hàng cây xanh trên vỉa hè', risk: false, why: 'Cây trồng trên vỉa hè, không lấn ra đường và không che đèn.' },
        { id: 'bien', x: 110, y: 190, r: 40, name: 'Bảng hiệu quán ăn có đèn', risk: false, why: 'Bảng hiệu nằm trên tường, không chói và không cản đường.' },
        { id: 'xd', x: 545, y: 262, r: 32, name: 'Xe đạp dựng sát tường', risk: false, why: 'Xe dựng sát tường, chừa đủ lối đi trên vỉa hè.' },
      ],
      acts: [
        { id: 'a1', t: 'Giảm tốc và giữ khoảng cách xa hơn trên mặt đường ướt', covers: ['uot'] },
        { id: 'a2', t: 'Đi qua đoạn tối thật chậm, quan sát kỹ, sẵn sàng nhường người đi bộ', covers: ['den', 'bo'] },
        { id: 'a3', t: 'Giảm tốc từ xa và chuyển làn có quan sát khi thấy rào chắn', covers: ['rao'] },
        { id: 'a4', t: 'Phản ánh đèn đường hỏng và rào chắn thiếu đèn qua kênh phản ánh của địa phương', covers: ['den', 'rao'] },
        { id: 'a5', t: 'Khi đi bộ, qua đường ở vạch hoặc nơi có đèn, mặc đồ sáng màu buổi tối', covers: ['bo'] },
        { id: 'b1', t: 'Tăng tốc để qua đoạn tối nhanh hơn', bad: true, why: 'Tốc độ cao ở chỗ tối và đường ướt làm tăng cả khả năng va chạm lẫn mức độ nghiêm trọng.' },
        { id: 'b2', t: 'Bám sát xe phía trước để nhìn theo đèn của họ', bad: true, why: 'Bám sát không chừa khoảng phanh, nhất là trên đường ướt.' },
      ] },
    { n: 2, name: 'Thử thách', sub: 'Cổng trường giờ tan học', art: 'truong', story: 'Bạn chờ xe trước cổng trường lúc 17:00, giờ tan học. Phân tích nút giao trước mặt.',
      spots: [
        { id: 'bus', x: 505, y: 305, r: 46, name: 'Xe buýt dừng đón khách sát vạch qua đường', risk: true, cats: ['quan_sat'], prio: ['chu_y', 'nghiem'], why: 'Xe buýt che khuất tầm nhìn: người lái phía sau không thấy ai bước ra từ đầu xe.' },
        { id: 'hs', x: 575, y: 355, r: 36, name: 'Học sinh chạy băng qua từ đầu xe buýt', risk: true, cats: ['hanh_vi'], prio: ['nghiem'], why: 'Băng qua ngay đầu xe buýt là chỗ người lái làn bên không thể nhìn thấy.' },
        { id: 'tai', x: 700, y: 300, r: 46, name: 'Xe tải lớn đang rẽ phải ở góc ngã tư', risk: true, cats: ['quan_sat', 'phuong_tien'], prio: ['nghiem'], why: 'Xe tải rẽ có điểm mù lớn bên phải; xe máy, xe đạp đi sát bên dễ bị cuốn vào.' },
        { id: 'hang', x: 215, y: 370, r: 42, name: 'Xe đẩy bán hàng lấn xuống lòng đường', risk: true, cats: ['ha_tang', 'hanh_vi'], prio: ['chu_y'], why: 'Làn xe bị thu hẹp, xe máy phải lách ra giữa đường.' },
        { id: 'dt', x: 110, y: 420, r: 38, name: 'Người lái xe máy vừa đi vừa nhìn điện thoại', risk: true, cats: ['hanh_vi'], prio: ['nghiem'], why: 'Mất tập trung đúng lúc đông người và có xe dừng đỗ.' },
        { id: 'vach', x: 620, y: 410, r: 38, name: 'Vạch qua đường bị mờ', risk: true, cats: ['ha_tang', 'quan_sat'], prio: ['thap', 'chu_y'], why: 'Vạch mờ khiến người lái khó nhận ra chỗ cần nhường người đi bộ.' },
        { id: 'den', x: 655, y: 150, r: 36, name: 'Đèn tín hiệu đang hoạt động', risk: false, why: 'Đèn tín hiệu hoạt động bình thường, giúp điều tiết nút giao.' },
        { id: 'bang', x: 160, y: 150, r: 44, name: 'Băng rôn chào mừng trên cổng trường', risk: false, why: 'Băng rôn treo cao trên cổng, không che tầm nhìn của người lái.' },
        { id: 'bv', x: 300, y: 265, r: 30, name: 'Bảo vệ trường đứng ở cổng', risk: false, why: 'Bảo vệ đứng trong cổng, không ảnh hưởng giao thông, còn giúp nhắc học sinh.' },
      ],
      acts: [
        { id: 'a1', t: 'Giảm tốc khi đi qua xe buýt đang dừng, sẵn sàng dừng vì có người bước ra', covers: ['bus', 'hs'] },
        { id: 'a2', t: 'Không đi vào vùng sát bên phải xe tải đang rẽ, chờ xe rẽ xong', covers: ['tai'] },
        { id: 'a3', t: 'Khi đi bộ, qua đường ở vạch sau khi quan sát hai phía, không băng qua đầu xe buýt', covers: ['hs', 'vach'] },
        { id: 'a4', t: 'Cất điện thoại; cần dùng thì dừng hẳn vào lề', covers: ['dt'] },
        { id: 'a5', t: 'Phản ánh với nhà trường và địa phương về vạch mờ và xe bán hàng lấn đường', covers: ['vach', 'hang'] },
        { id: 'b1', t: 'Bấm còi liên tục để mọi người tự tránh', bad: true, why: 'Còi không thay được việc giảm tốc, còn làm người đi bộ, nhất là trẻ em, hoảng hơn.' },
        { id: 'b2', t: 'Vượt nhanh qua xe buýt bên phải', bad: true, why: 'Vượt bên phải xe buýt đang đón khách đúng vào chỗ người lên xuống.' },
      ] },
    { n: 3, name: 'Nâng cao', sub: 'Kiểm tra xe trước chuyến đi', art: 'ham', story: 'Sáng thứ Bảy, bạn chuẩn bị chạy xe 25 km về nhà bạn. Xe đang ở hầm gửi xe của khu trọ, ngoài trời mưa phùn.',
      spots: [
        { id: 'lop', x: 225, y: 400, r: 44, name: 'Lốp trước bẹp xuống khi xe đứng yên', risk: true, cats: ['phuong_tien'], prio: ['nghiem'], why: 'Lốp non hơi làm xe khó lái, dễ trượt khi mưa và dễ hỏng lốp trên đường xa.' },
        { id: 'denhau', x: 560, y: 300, r: 34, name: 'Đèn hậu bị vỡ', risk: true, cats: ['phuong_tien'], prio: ['chu_y', 'nghiem'], why: 'Trời mưa phùn, xe phía sau khó thấy bạn nếu đèn hậu hỏng.' },
        { id: 'guong', x: 300, y: 165, r: 36, name: 'Một bên gương chiếu hậu đã bị tháo', risk: true, cats: ['phuong_tien', 'quan_sat'], prio: ['chu_y'], why: 'Thiếu gương thì khó quan sát phía sau khi chuyển làn.' },
        { id: 'mu', x: 420, y: 215, r: 38, name: 'Mũ bảo hiểm bị đứt quai cài', risk: true, cats: ['phuong_tien', 'hanh_vi'], prio: ['nghiem'], why: 'Mũ không cài được sẽ văng ra khi va chạm, gần như không bảo vệ đầu.' },
        { id: 'cat', x: 690, y: 420, r: 44, name: 'Cát vương vãi trên dốc ra khỏi hầm', risk: true, cats: ['ha_tang', 'moi_truong'], prio: ['chu_y'], why: 'Cát trên dốc dễ làm bánh xe trượt khi phanh hoặc rẽ.' },
        { id: 'mua', x: 690, y: 160, r: 46, name: 'Mưa phùn và sương mờ ngoài cửa hầm', risk: true, cats: ['moi_truong', 'quan_sat'], prio: ['chu_y'], why: 'Đường trơn và tầm nhìn giảm trên suốt quãng đường 25 km.' },
        { id: 'binh', x: 80, y: 210, r: 36, name: 'Bình chữa cháy treo trên tường', risk: false, why: 'Thiết bị an toàn của hầm, treo đúng chỗ.' },
        { id: 'xe2', x: 100, y: 380, r: 40, name: 'Xe đạp của hàng xóm dựng ngay ngắn', risk: false, why: 'Xe dựng đúng chỗ, không chắn lối ra.' },
        { id: 'dh', x: 390, y: 300, r: 30, name: 'Kim xăng còn ba phần tư', risk: false, why: 'Đủ xăng cho quãng đường 25 km.' },
      ],
      acts: [
        { id: 'a1', t: 'Bơm lốp đúng áp suất ở tiệm gần nhà trước khi đi', covers: ['lop'] },
        { id: 'a2', t: 'Thay đèn hậu và lắp lại gương trước khi đi xa', covers: ['denhau', 'guong'] },
        { id: 'a3', t: 'Mượn hoặc mua mũ bảo hiểm có quai cài chắc', covers: ['mu'] },
        { id: 'a4', t: 'Dắt xe qua đoạn dốc có cát và báo bảo vệ quét dọn', covers: ['cat'] },
        { id: 'a5', t: 'Mặc áo mưa sáng màu, bật đèn, giảm tốc suốt quãng đường mưa', covers: ['mua'] },
        { id: 'b1', t: 'Đi tạm tới cây xăng trên đường rồi mới bơm lốp', bad: true, why: 'Lốp đã bẹp khi xe đứng yên, chạy ra đường là đã có rủi ro.' },
        { id: 'b2', t: 'Cầm mũ trên tay, tới nơi mới đội', bad: true, why: 'Mũ chỉ bảo vệ khi đội và cài quai đúng cách.' },
      ] },
  ],
},
};
