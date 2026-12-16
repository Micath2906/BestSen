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
};
