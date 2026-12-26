// PROTOTYPE - NOT FOR PRODUCTION
// Dữ liệu 3 bài mới của chương Sức khỏe: ngu_thi (ngủ + căng thẳng mùa thi), bung_on (an toàn thực phẩm + tiêu chảy), so_cuu (sơ cứu bỏng, đứt tay, say nắng).
// Mọi khối nội dung y tế mang cờ can_tham_dinh: cần chuyên gia y tế/tâm lý duyệt trước khi dùng thật.
// Không ghi tên thuốc, không ghi liều. Oresol chỉ kèm "pha đúng hướng dẫn trên gói". Số 115 là cấp cứu.
// hit: [trái %, trên %, rộng %, cao %] trên tranh 800×450 trong health2-games.js. Sửa tranh thì sửa hit theo.
window.HEALTH2 = {
can_tham_dinh: true,

ngu_thi: {
  can_tham_dinh: true,
  story: 'Còn một tuần nữa là thi cuối kỳ. Mochi thức khuya cày đề, sáng ngủ gật trên lớp, lòng rối như tơ vò. Giúp Mochi lấy lại nhịp nhé!',
  lesson: 'Ngủ đủ cũng là ôn thi. Biết mình đang căng mức nào, và biết lúc nào cần nói với người khác.',
  // P1 Hẹn giờ ngủ: thanh trượt giờ đi ngủ 21:00–03:00, bước 15 phút. Đúng khi số giờ ngủ nằm trong ok.
  p1: { ok: [7, 9], can_tham_dinh: true, nights: [
    { wake: '06:00', why: 'Học 7h sáng. Ngủ trước khoảng 23:00 để đủ 7 tiếng.' },
    { wake: '07:30', why: 'Thi 9h sáng. Đêm trước thi ngủ đủ giúp nhớ bài hơn thức trắng.' },
    { wake: '05:30', why: 'Đi làm thêm ca sáng. Về sớm, ngủ sớm, đừng lướt điện thoại tới khuya.' }],
    mochi: { lo: 'Ít quá! Mai Mochi sẽ ngủ gật mất.', hi: 'Ngủ nhiều quá cũng dễ uể oải đó.', ok: 'Vừa đẹp! Mochi ngáp một cái thật đã.' } },
  // P2 Đọc tín hiệu: 0 = Ổn, giữ nhịp · 1 = Nên nghỉ, điều chỉnh · 2 = Nên tìm người nói chuyện
  levels: ['Ổn, giữ nhịp', 'Nên nghỉ, điều chỉnh', 'Nên tìm người nói chuyện'],
  p2: [
    { can_tham_dinh: true, t: 'Hơi hồi hộp trước giờ thi, vẫn ăn ngủ bình thường.', a: 0, why: 'Hồi hộp vừa phải là bình thường, nó giúp mình tập trung.' },
    { can_tham_dinh: true, t: 'Ba đêm liền trằn trọc, ăn gì cũng thấy ngán.', a: 1, why: 'Cơ thể đang báo quá tải. Bớt việc, ngủ sớm, đi bộ nhẹ.' },
    { can_tham_dinh: true, t: 'Đọc một trang mà không vào chữ nào, cứ uống thêm cà phê.', a: 1, why: 'Nghỉ ngắn rồi học tiếp. Cà phê không thay được giấc ngủ.' },
    { can_tham_dinh: true, t: 'Hai tuần liền buồn bã, không muốn gặp ai, bỏ cả lớp.', a: 2, why: 'Đừng chịu một mình. Nói với bạn thân, gia đình hoặc phòng tư vấn tâm lý của trường.' },
    { can_tham_dinh: true, t: 'Tim đập nhanh, khó thở mỗi khi nghĩ tới điểm số.', a: 2, why: 'Đây là lúc nên nhờ chuyên viên tư vấn. Tìm hỗ trợ là việc của người mạnh mẽ.' }],
  // Thẻ cố định sau P2, không chấm điểm
  help: 'Nếu bạn hoặc người bạn có ý nghĩ làm hại bản thân: ở cạnh người tin cậy và gọi 115 ngay. Phòng tư vấn tâm lý của trường luôn sẵn sàng lắng nghe.',
  help_can_tham_dinh: true,
  // P3 Thở cùng Mochi: bong bóng hướng dẫn, mỗi vòng 4 nhịp × 4 giây. Không đếm giờ phạt.
  p3: { rhythm: [4, 4, 4, 4], labels: ['Hít vào', 'Giữ', 'Thở ra', 'Giữ'], rounds: 3, can_tham_dinh: true,
    intro: 'Vào phòng thi mà tim đập thình thịch? Thở chậm cùng Mochi nhé.',
    mochi: ['Hít vào… bụng phồng lên như quả bóng.', 'Giữ nhẹ thôi, đừng gồng.', 'Thở ra từ từ, vai thả lỏng.', 'Tuyệt! Đầu óc nhẹ hơn chưa?'] },
},

bung_on: {
  can_tham_dinh: true,
  story: 'Tối thứ Sáu, tủ lạnh phòng trọ đầy đồ ăn của cả tuần, ngoài đầu hẻm có quán ăn đêm. Mochi đói lắm, nhưng bụng Mochi lại rất dễ giận!',
  lesson: 'Nhìn kỹ trước khi ăn. Lỡ đau bụng thì bù nước, theo dõi, và biết dấu hiệu cần đi khám ngay.',
  seconds: 45,
  safeMsg: 'Món này ổn nè, tìm chỗ khác nhé!',
  // P1: tủ lạnh mở (3 ngăn) + bàn bên cạnh
  p1: { can_tham_dinh: true, find: [
    { id: 'com_dem', name: 'Hộp cơm để ngoài bàn cả đêm', fix: 'Đồ chín để ngoài lâu dễ sinh vi khuẩn. Bỏ đi, lần sau cất tủ lạnh sớm.', hit: [63, 43.5, 17.25, 23.5] },
    { id: 'thit_tren', name: 'Thịt sống nhỏ nước lên rau ăn liền', fix: 'Để thịt sống ở ngăn dưới cùng, trong hộp kín.', hit: [13, 22.2, 17, 35.1] },
    { id: 'banh_moc', name: 'Bánh mì có đốm mốc', fix: 'Mốc có thể lan sâu hơn chỗ thấy. Bỏ cả ổ, đừng cắt phần mốc.', hit: [81.75, 52.4, 14, 15.1] },
    { id: 'lon_phong', name: 'Lon đồ hộp phồng, móp', fix: 'Lon phồng là dấu hiệu hỏng. Không mở, không nếm thử.', hit: [41.5, 40, 8.25, 18.2] },
    { id: 'sua_han', name: 'Hộp sữa quá hạn, có mùi chua', fix: 'Xem hạn dùng trước khi uống. Có mùi lạ thì bỏ.', hit: [36.75, 12.4, 12.25, 20.9] }],
    safe: [
      { id: 'trung', name: 'Trứng ở ngăn mát', hit: [29.5, 45.8, 11.5, 12.4] },
      { id: 'rau_hop', name: 'Rau trong hộp kín', hit: [13.5, 65.8, 17, 18] },
      { id: 'nuoc_loc', name: 'Nước lọc', hit: [34.5, 64, 8, 23] }] },
  // P2: xe đồ ăn đêm ở đầu hẻm
  p2: { can_tham_dinh: true, find: [
    { id: 'tay_tien', name: 'Cầm tiền xong bốc đồ ăn chín bằng tay trần', fix: 'Đồ ăn chín nên được gắp bằng kẹp hoặc găng tay sạch.', hit: [47.5, 22.2, 12.5, 28] },
    { id: 'ruoi', name: 'Thức ăn không đậy, có ruồi bâu', fix: 'Ruồi mang mầm bệnh. Chọn quán có tủ kính hoặc đậy kín.', hit: [25, 31.1, 17.5, 18.7] },
    { id: 'song_chin', name: 'Thịt sống để sát đồ chín', fix: 'Đồ sống và đồ chín phải để riêng, dùng dụng cụ riêng.', hit: [69.25, 37.3, 21.75, 14.2] },
    { id: 'chau_rua', name: 'Chậu rửa bát nước đục dùng lại', fix: 'Bát đũa rửa bằng nước bẩn có thể nhiễm khuẩn lại.', hit: [75.5, 68.4, 22, 20] }],
    safe: [
      { id: 'noi_soi', name: 'Nồi nước dùng đang sôi', hit: [7.75, 18.7, 17, 31.1] },
      { id: 'ong_dua', name: 'Đũa trong ống đậy nắp', hit: [60.5, 31.1, 8.25, 18.7] }] },
  // P3: 2 giờ sáng, đau bụng + tiêu chảy, không sốt. Chọn đồ dùng; đồ nguy hiểm → nhắc nhẹ.
  p3: { can_tham_dinh: true,
    good: [
      { id: 'oresol', name: 'Oresol pha đúng hướng dẫn trên gói', fix: 'Bù nước từng ngụm nhỏ. Pha đúng lượng nước ghi trên gói.' },
      { id: 'binh_nuoc', name: 'Bình nước lọc', fix: 'Uống từng chút một, đều đặn.' },
      { id: 'dien_thoai', name: 'Điện thoại', fix: 'Nhắn bạn cùng trọ hoặc người thân biết mình đang mệt.' },
      { id: 'so_ghi', name: 'Giấy ghi giờ và món đã ăn', fix: 'Đi khám thì đưa bác sĩ xem, đỡ quên.' }],
    bad: [
      { id: 'khang_sinh', med: true, name: 'Kháng sinh còn thừa', fix: 'Kháng sinh chỉ dùng khi bác sĩ kê. Tự uống có thể hại thêm.' },
      { id: 'thuoc_ban', med: true, name: 'Thuốc của bạn cùng phòng', fix: 'Thuốc kê cho người khác có thể không hợp với mình. Hỏi dược sĩ.' },
      { id: 'tra_sua', name: 'Trà sữa', fix: 'Đồ ngọt, nhiều sữa có thể làm bụng khó chịu hơn.' }],
    red: ['Đi ngoài ra máu', 'Nôn liên tục, không uống được', 'Sốt cao, lả người', 'Môi khô, tiểu rất ít'],
    redMsg: 'Thấy một trong các dấu hiệu này: đi khám ngay hoặc gọi 115.' },
},

so_cuu: {
  can_tham_dinh: true,
  story: 'Một ngày xui xẻo: Mochi bị bỏng, rồi đứt tay, chiều lại thấy bạn cùng trọ choáng váng sau trận bóng. Bình tĩnh nào, mình làm từng bước!',
  lesson: 'Sơ cứu là làm đúng vài bước đầu. Nặng hay không chắc thì gọi 115, nói rõ địa chỉ và tình trạng.',
  // Mỗi cảnh là một giai đoạn. o[0] là đáp án đúng (sẽ được xáo). nguy: chỉ số các lựa chọn nguy hiểm (tính vào tiêu chí An toàn).
  scenes: [
    { id: 'bong', name: 'Bỏng nước sôi', svg: 'bep', can_tham_dinh: true, nodes: [
      { q: 'Nồi mì đổ, nước sôi tạt vào mu bàn tay Mochi. Làm gì trước?', o: ['Xả dưới vòi nước mát', 'Chườm đá lạnh thật lâu', 'Bôi kem đánh răng'], nguy: [1, 2], why: 'Nước mát giúp hạ nhiệt vết bỏng. Đá lạnh, kem đánh răng có thể làm tổn thương nặng thêm.' },
      { q: 'Đang xả nước, tay Mochi đeo nhẫn. Sao đây?', o: ['Tháo nhẹ nhẫn trước khi tay sưng', 'Để nguyên, đẹp mà', 'Xả nước thêm 1 phút là đủ'], why: 'Vùng bỏng sẽ sưng, tháo trang sức sớm để không bị siết.' },
      { q: 'Có phồng rộp nhỏ. Tiếp theo?', o: ['Che hờ bằng gạc hoặc vải sạch', 'Chọc vỡ cho xẹp', 'Bôi dầu ăn lên'], nguy: [1, 2], why: 'Giữ nguyên vết phồng để tránh nhiễm trùng. Che hờ, sạch là đủ.' },
      { q: 'Khi nào phải đi khám?', o: ['Bỏng rộng, ở mặt, khớp, hoặc do điện, hóa chất', 'Chỉ khi đau quá chịu không nổi', 'Không bao giờ, tự khỏi'], why: 'Mấy loại bỏng này cần cơ sở y tế xử lý.' }] },
    { id: 'dut_tay', name: 'Đứt tay khi gọt trái cây', svg: 'ban', can_tham_dinh: true, nodes: [
      { q: 'Dao trượt, ngón tay chảy máu khá nhiều. Việc đầu tiên?', o: ['Ấn chặt vải sạch lên vết thương', 'Rửa xà phòng thật mạnh ngay', 'Thổi cho bớt đau'], why: 'Ấn chặt, liên tục là cách cầm máu chính.' },
      { q: 'Vải thấm đẫm máu rồi!', o: ['Đặt thêm vải lên trên, ấn tiếp', 'Gỡ vải cũ ra xem', 'Buông tay để máu chảy hết'], nguy: [1], why: 'Gỡ vải cũ có thể làm vết thương chảy máu lại.' },
      { q: 'Thêm gì để máu chậm lại?', o: ['Giơ tay cao hơn tim', 'Ngâm tay vào nước nóng', 'Cột dây thật chặt ở cổ tay'], nguy: [2], why: 'Giơ cao giúp máu chậm lại. Tự cột garô dễ gây hại.' },
      { q: 'Ấn mãi máu vẫn chảy, vết cắt sâu và há miệng.', o: ['Đi khám ngay, hỏi bác sĩ về tiêm uốn ván', 'Dán băng cá nhân là xong', 'Đợi mai tính'], why: 'Vết sâu có thể cần khâu. Dao bẩn: hỏi bác sĩ về uốn ván.' }] },
    { id: 'say_nang', name: 'Bạn cùng trọ say nắng', svg: 'san', can_tham_dinh: true, nodes: [
      { q: 'Sau trận bóng trưa nắng, Bạn Gấu choáng váng, da nóng đỏ.', o: ['Dìu vào chỗ râm mát', 'Cho chạy thêm vòng nữa cho quen', 'Đắp chăn cho đổ mồ hôi'], nguy: [1, 2], why: 'Đưa khỏi nắng ngay, càng sớm càng tốt.' },
      { q: 'Bạn Gấu còn tỉnh, nói chuyện được.', o: ['Nới áo, lau khăn ướt, quạt mát, cho uống từng ngụm nước', 'Đổ cả xô nước đá lên người', 'Cho uống nước tăng lực'], why: 'Hạ nhiệt từ từ, cho uống từng ngụm nhỏ khi còn tỉnh.' },
      { q: 'Bạn Gấu bắt đầu lơ mơ, nói lẫn lộn.', o: ['Gọi 115 ngay, không cho uống nước', 'Cho uống nước thật nhanh', 'Để ngủ một giấc là khỏe'], nguy: [1, 2], why: 'Lơ mơ là dấu hiệu nặng. Người lơ mơ uống nước dễ bị sặc.' },
      { q: 'Gọi 115, Mochi nói gì?', o: ['Địa chỉ rõ, chuyện gì xảy ra, bạn đang thế nào, số điện thoại', 'Chỉ hét: cứu với!', 'Hỏi giá xe cấp cứu trước'], why: 'Nói địa chỉ trước tiên. Giữ máy để tổng đài gọi lại.' }] }],
},
};
