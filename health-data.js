// PROTOTYPE - NOT FOR PRODUCTION
// Dữ liệu hai bài "Đi khám ở phòng khám" và "Đi khám ở bệnh viện" (chương Sức khỏe). Nhóm sửa nội dung ở file này.
// Giá tiền, số phòng, số thứ tự là SỐ LIỆU MÔ PHỎNG. Triệu chứng, chẩn đoán, tên thuốc cần chuyên gia y tế duyệt (can_tham_dinh).
// Không ghi liều thuốc. Phần giấy tờ BHYT dựa trên Nghị định 188/2025/NĐ-CP (Điều 37).
window.HEALTH = {
can_tham_dinh: true,
// Bản đồ: mỗi ô là một ô sàn. Chữ cái = phòng, '.' = lối đi, 'w' = sàn đang lau (không đi được), 'S' = cửa ra vào.
// door: [hàng, cột] ô lối đi ngay trước cửa. no: lời nhắc khi vào nhầm (dùng chung cho mọi nhiệm vụ).
maps: {
  phong_kham: {
    grid: ['AAAA.BBBB.CCCCC', 'AAAA.BBBB.CCCCC', 'AAAA.BBBB.CCCCC', '...............', 'DDD.EEEEE.FFFFF', 'DDD.EEEEE.FFFFF', '...............', 'GGGGG...HHHHHHH', 'GGGGG.S.HHHHHHH'],
    rooms: {
      A: { id: 'kham', name: 'Phòng khám', ic: 'ong_nghe', c: '#cfe3f4', door: [3, 1], no: 'Bác sĩ đang khám người khác. Cần đăng ký và có số thứ tự trước.' },
      B: { id: 'lay_mau', name: 'Lấy máu', ic: 'ong_mau', c: '#f9d3d6', door: [3, 6], no: 'Nơi này chỉ nhận người đã có phiếu lấy máu.' },
      C: { id: 'x_quang', name: 'X-quang', ic: 'x_quang', c: '#dcd5ef', door: [3, 12], no: 'Chỉ chụp khi bác sĩ chỉ định.' },
      D: { id: 'wc', name: 'Nhà vệ sinh', ic: 'wc', c: '#dfeaf0', door: [6, 1], no: 'Rửa tay thì được, còn thủ tục thì không làm ở đây.' },
      E: { id: 'ghe_cho', name: 'Ghế chờ', ic: 'ghe', c: '#fbe8c6', door: [6, 6], no: 'Ngồi đây chưa ai gọi đâu, vì bạn chưa làm xong bước đang cần.' },
      F: { id: 'hanh_chinh', name: 'Văn phòng', ic: 'ho_so', c: '#e9e2d6', door: [6, 12], no: 'Đây là phòng làm việc của nhân viên, không tiếp bệnh nhân.' },
      G: { id: 'quay_thuoc', name: 'Quầy thuốc', ic: 'thuoc', c: '#cfe8d3', door: [6, 3], no: 'Dược sĩ cần đơn thuốc của bác sĩ. Hãy khám trước đã.' },
      H: { id: 'tiep_nhan', name: 'Quầy tiếp nhận', ic: 'chuong', c: '#ffe3a6', door: [6, 10], no: 'Quầy này đăng ký khám, không bán thuốc. Bạn đã có đơn thuốc rồi mà.' },
    },
  },
  benh_vien: {
    grid: ['AAAABBBB.CCCCCC', 'AAAABBBB.CCCCCC', '.........w.....', '.DDDD.EEEE.FFFF', '.DDDD.EEEE.FFFF', '.....w.........', 'GGGG.HHHH.IIII.', 'GGGG.HHHH.IIII.', '.....S.........'],
    rooms: {
      A: { id: 'nth', name: 'Nội tiêu hóa', ic: 'da_day', c: '#fbdcb8', door: [2, 1] },
      B: { id: 'tmh', name: 'Tai Mũi Họng', ic: 'tai', c: '#cfe3f4', door: [2, 6] },
      C: { id: 'dl', name: 'Da liễu', ic: 'ban_tay', c: '#f9d3d6', door: [2, 12] },
      D: { id: 'mat', name: 'Khoa Mắt', ic: 'mat', c: '#cfe8d3', door: [5, 2] },
      E: { id: 'tiep_tan', name: 'Quầy tiếp tân', ic: 'chuong', c: '#ffe3a6', door: [5, 7] },
      F: { id: 'rhm', name: 'Răng Hàm Mặt', ic: 'rang', c: '#dcd5ef', door: [5, 13] },
      G: { id: 'cap_cuu', name: 'Cấp cứu', ic: 'cap_cuu', c: '#f6b7ab', door: [8, 2] },
      H: { id: 'cang_tin', name: 'Căng tin', ic: 'ly', c: '#e9e2d6', door: [8, 6] },
      I: { id: 'y_ta', name: 'Quầy y tá', ic: 'y_ta', c: '#bfe3dc', door: [5, 11] },
    },
  },
},
// Các triệu chứng để chọn khi khai báo
sym: { sot: 'Sốt', dau_hong: 'Đau họng', ho: 'Ho', dau_bung: 'Đau bụng', tieu_chay: 'Tiêu chảy', buon_non: 'Buồn nôn', chong_mat: 'Chóng mặt', met: 'Mệt mỏi', mat_ngu: 'Khó ngủ', ngua: 'Ngứa da', dau_rang: 'Đau răng' },

// ============ BÀI · ĐI KHÁM Ở PHÒNG KHÁM ============
phong_kham: {
  story: 'Sáng nay Mochi uể oải, bỏ cả bữa sáng. Mochi quyết định tới phòng khám gần phòng trọ, nhưng chưa từng tự đi khám một mình bao giờ. Đi cùng Mochi nhé!',
  lesson: 'Tự đi khám không đáng sợ: hỏi đúng quầy, khai đúng tình trạng, chờ đúng số, giữ đơn thuốc và biên lai.',
  purse: [[200000, 1], [100000, 2], [50000, 2], [20000, 3], [10000, 3], [5000, 2]],
  // q: câu hỏi của bác sĩ; ô đầu tiên trong o là câu đúng (game tự trộn). Câu 1 là lý do đi khám.
  cases: [
    { id: 'viem_hong', feel: 'Mochi sốt và đau họng 2 ngày nay, có ho. Đo ở nhà được 38,5°C. Mochi từng nổi mẩn khi uống một loại kháng sinh. Từ hôm qua tới giờ chưa uống thuốc gì.',
      sym: ['sot', 'dau_hong', 'ho'], days: '2 ngày', allergy: 'Từng nổi mẩn với một loại kháng sinh',
      q: [
        { t: 'Chào em, hôm nay em đi khám vì sao?', o: ['Dạ em sốt, đau họng và ho 2 ngày nay.', 'Dạ em mệt, bác sĩ khám giùm em.', 'Dạ em bị viêm phổi, em tra trên mạng rồi.'], why: 'Kể triệu chứng và thời gian. Việc chẩn đoán để bác sĩ làm.' },
        { t: 'Em đo nhiệt độ chưa, cao nhất bao nhiêu?', o: ['Dạ em đo ở nhà được 38,5 độ.', 'Dạ chắc khoảng 40 độ, em đoán vậy.', 'Dạ không sốt, em chỉ hơi nóng thôi.'], why: 'Nói con số đã đo. Không đoán, không giảm nhẹ.' },
        { t: 'Em có dị ứng thuốc gì không?', o: ['Dạ em từng nổi mẩn khi uống một loại kháng sinh.', 'Dạ không có gì đặc biệt đâu ạ.', 'Dạ em dị ứng với tất cả thuốc đắng.'], why: 'Dị ứng thuốc là thông tin phải nói, dù bác sĩ quên hỏi.' },
        { t: 'Em đã tự uống thuốc gì ở nhà chưa?', o: ['Dạ chưa, em chưa uống thuốc gì.', 'Dạ em uống kháng sinh của bạn cho.', 'Dạ em không nhớ, chắc có.'], why: 'Nói thật để bác sĩ tránh kê trùng thuốc.' },
      ],
      dx: 'Viêm họng cấp', rx: [['Thuốc hạ sốt, giảm đau', 35000], ['Viên ngậm đau họng', 25000], ['Nước muối súc họng', 15000]], advice: ['Uống đủ nước, nghỉ ngơi.', 'Đã ghi chú dị ứng kháng sinh vào hồ sơ.', 'Sốt không giảm hoặc khó thở: tái khám ngay.'] },
    { id: 'tieu_hoa', feel: 'Mochi đau bụng, tiêu chảy và buồn nôn từ tối qua, sau khi ăn hộp cơm để ngoài cả ngày. Không sốt. Không dị ứng gì. Mochi đã uống một gói Oresol.',
      sym: ['dau_bung', 'tieu_chay', 'buon_non'], days: 'Từ tối qua', allergy: 'Không dị ứng',
      q: [
        { t: 'Chào em, hôm nay em đi khám vì sao?', o: ['Dạ em đau bụng, tiêu chảy, buồn nôn từ tối qua.', 'Dạ em khó chịu trong người.', 'Dạ em chỉ cần mua thuốc cầm tiêu chảy thôi.'], why: 'Nêu đủ triệu chứng và lúc bắt đầu.' },
        { t: 'Trước đó em ăn món gì lạ không?', o: ['Dạ em ăn hộp cơm để ngoài cả ngày.', 'Dạ em ăn bình thường, không có gì ạ.', 'Dạ chắc tại thời tiết.'], why: 'Món đã ăn giúp bác sĩ tìm nguyên nhân, đừng ngại nói.' },
        { t: 'Em có sốt không?', o: ['Dạ không, em không sốt.', 'Dạ chắc có, em không rõ.', 'Dạ em sốt 39 độ.'], why: 'Trả lời đúng tình trạng, không phóng đại.' },
        { t: 'Em đã dùng gì ở nhà chưa?', o: ['Dạ em uống một gói Oresol.', 'Dạ chưa uống gì cả.', 'Dạ có uống mà em ngại nói.'], why: 'Kể cả Oresol hay thực phẩm chức năng cũng nên nói.' },
      ],
      dx: 'Rối loạn tiêu hóa', rx: [['Oresol bù nước', 20000], ['Men vi sinh', 60000], ['Thuốc giảm co thắt bụng', 45000]], advice: ['Uống bù nước, ăn món mềm, dễ tiêu.', 'Bỏ đồ ăn để ngoài quá lâu.', 'Tiêu ra máu, nôn liên tục hoặc lả người: đi cấp cứu.'] },
    { id: 'thieu_sat', feel: 'Mochi mệt mỏi, chóng mặt và khó ngủ khoảng 2 tuần nay, lúc ôn thi hay bỏ bữa. Mochi dị ứng tôm. Không uống thuốc gì.',
      sym: ['met', 'chong_mat', 'mat_ngu'], days: 'Khoảng 2 tuần', allergy: 'Dị ứng tôm',
      q: [
        { t: 'Chào em, hôm nay em đi khám vì sao?', o: ['Dạ em mệt, chóng mặt, khó ngủ khoảng 2 tuần nay.', 'Dạ em lười quá, khám coi có bệnh không.', 'Dạ bạn em bảo em thiếu máu nặng.'], why: 'Mô tả cảm giác của mình, không tự chẩn đoán.' },
        { t: 'Dạo này em ăn uống ra sao?', o: ['Dạ em ôn thi nên hay bỏ bữa.', 'Dạ em ăn đầy đủ lắm ạ.', 'Dạ chuyện đó có liên quan gì đâu ạ.'], why: 'Nói thật về ăn, ngủ. Bác sĩ hỏi để giúp, không phải để la.' },
        { t: 'Em có dị ứng gì không?', o: ['Dạ em dị ứng tôm.', 'Dạ không ạ.', 'Dạ em không thích ăn rau.'], why: 'Dị ứng thức ăn cũng cần khai.' },
        { t: 'Em đang dùng thuốc hay viên bổ sung gì không?', o: ['Dạ không, em không uống thuốc gì.', 'Dạ có nhiều loại, em quên tên rồi.', 'Dạ em uống thuốc ngủ của bạn.'], why: 'Nếu có dùng thuốc, chụp lại vỏ hộp để đưa bác sĩ xem.' },
      ],
      dx: 'Thiếu sắt nhẹ, thiếu ngủ', rx: [['Viên bổ sung sắt', 85000], ['Vitamin tổng hợp', 60000]], advice: ['Ăn đủ bữa, ngủ đủ giấc.', 'Không tự tăng liều viên sắt.', 'Ngất hoặc chóng mặt nặng hơn: tái khám ngay.'] },
  ],
  // Sau khi lấy máu: ô đầu tiên là câu đúng
  after: { t: 'Lấy máu xong rồi! Mochi nên làm gì?', o: ['Ấn nhẹ bông lên chỗ lấy máu vài phút', 'Xoa mạnh cho mau hết đau', 'Bỏ bông ra, xách ba lô đi ngay'], why: 'Ấn giữ yên giúp đỡ bầm. Thấy choáng thì ngồi lại và báo y tá.' },
},

// ============ BÀI · ĐI KHÁM Ở BỆNH VIỆN ============
benh_vien: {
  minCash: 1000000, // phải mang TRÊN mức này
  story: 'Lần này Mochi cần tới bệnh viện để khám chuyên khoa. Bệnh viện rộng và đông, nên phải chuẩn bị từ ở nhà: mang gì, đi đâu trước, đưa giấy nào cho ai.',
  lesson: 'Đi bệnh viện: chuẩn bị ví từ ở nhà, đưa thẻ BHYT ngay ở quầy tiếp tân, đọc kỹ tên khoa, giữ đủ bệnh án, đơn thuốc và biên lai.',
  // need: bắt buộc. opt: nên mang. no: lý do nên để ở nhà
  pack: [
    { id: 'the_bhyt', name: 'Thẻ bảo hiểm y tế', need: true, why: 'Để được Quỹ BHYT chi trả phần của mình.' },
    { id: 'dien_thoai', name: 'Điện thoại', need: true, why: 'Liên lạc với người nhà, mở thẻ BHYT điện tử trên VNeID hoặc VssID.' },
    { id: 'khau_trang', name: 'Khẩu trang', need: true, why: 'Giữ an toàn cho mình và người bệnh xung quanh.' },
    { id: 'can_cuoc', name: 'Căn cước', opt: true, why: 'Thẻ BHYT không có ảnh thì cần giấy tờ chứng minh nhân thân.' },
    { id: 'gau_bong', name: 'Gấu bông', no: 'Dễ thương nhưng cồng kềnh, lại dễ bám bẩn.' },
    { id: 'tra_sua', name: 'Trà sữa', no: 'Một số xét nghiệm cần nhịn ăn. Uống trước có thể phải hẹn lại.' },
    { id: 'may_game', name: 'Máy chơi game', no: 'Dễ mất ở nơi đông người, lại dễ lỡ lúc gọi số.' },
  ],
  cash: [[500000, 3], [200000, 3], [100000, 4], [50000, 4], [20000, 5], [10000, 5]],
  // Giấy tờ khi nộp ở quầy y tá: need = phải đưa
  papers: [
    { id: 'benh_an', name: 'Giấy bệnh án', need: true, why: 'Y tá đối chiếu chẩn đoán và dịch vụ đã làm.' },
    { id: 'don_thuoc', name: 'Đơn thuốc', need: true, why: 'Quầy phát đúng thuốc bác sĩ kê.' },
    { id: 've_xe', name: 'Vé giữ xe', no: 'Vé xe giữ lại để lấy xe lúc về.' },
    { id: 'the_tv', name: 'Thẻ thư viện', no: 'Thẻ thư viện thì để mượn sách thôi.' },
  ],
  cover: 80, // % BHYT trả trong ví dụ (đúng nơi đăng ký, trong phạm vi chi trả)
  // say: ô đầu tiên là câu trình bày tốt nhất
  cases: [
    { id: 'tmh', khoa: 'tmh', phong: 'Phòng 204', feel: 'Mochi ù tai phải, nghẹt mũi và đau họng 5 ngày nay.', say: ['Dạ em ù tai phải, nghẹt mũi, đau họng 5 ngày nay.', 'Dạ em bệnh, cho em gặp bác sĩ giỏi nhất.', 'Dạ em đau khắp người, chắc nặng lắm.'],
      note: 'Ù tai phải, nghẹt mũi, đau họng 5 ngày. Tỉnh táo, không khó thở.', dx: 'Viêm mũi họng, viêm tai nhẹ', rx: ['Thuốc nhỏ tai', 'Nước muối xịt mũi', 'Thuốc giảm đau'], bill: [['Tiền khám', 50000], ['Nội soi tai mũi họng', 250000], ['Thuốc', 150000]] },
    { id: 'dl', khoa: 'dl', phong: 'Phòng 208', feel: 'Mochi nổi mẩn đỏ, ngứa ở hai cánh tay 3 ngày nay, sau khi đổi xà phòng giặt.', say: ['Dạ em nổi mẩn đỏ, ngứa hai tay 3 ngày, sau khi đổi xà phòng giặt.', 'Dạ em ngứa.', 'Dạ em bị lây bệnh của bạn cùng phòng, em chắc vậy.'],
      note: 'Mẩn đỏ, ngứa hai cánh tay 3 ngày sau khi đổi xà phòng giặt. Không khó thở, không sưng môi.', dx: 'Viêm da tiếp xúc', rx: ['Kem bôi dịu da', 'Thuốc chống ngứa'], bill: [['Tiền khám', 50000], ['Xét nghiệm da', 180000], ['Thuốc', 270000]] },
    { id: 'nth', khoa: 'nth', phong: 'Phòng 201', feel: 'Mochi ợ chua và đau âm ỉ vùng trên rốn 2 tuần nay, hay đau sau khi ăn.', say: ['Dạ em ợ chua, đau âm ỉ trên rốn 2 tuần, hay đau sau khi ăn.', 'Dạ em đau bụng, chắc do stress thôi.', 'Dạ em muốn chụp hết mọi thứ cho yên tâm.'],
      note: 'Ợ chua, đau âm ỉ vùng trên rốn sau khi ăn, 2 tuần. Không nôn ra máu.', dx: 'Viêm dạ dày nhẹ', rx: ['Thuốc giảm tiết axit', 'Thuốc bảo vệ dạ dày'], bill: [['Tiền khám', 50000], ['Nội soi dạ dày', 300000], ['Thuốc', 250000]] },
    { id: 'mat', khoa: 'mat', phong: 'Phòng 112', feel: 'Mochi đỏ mắt trái, cộm và chảy ghèn từ hôm kia. Vẫn nhìn rõ.', say: ['Dạ mắt trái em đỏ, cộm, chảy ghèn từ hôm kia, vẫn nhìn rõ.', 'Dạ mắt em hơi kỳ kỳ.', 'Dạ em bị cận, em muốn đổi kính.'],
      note: 'Đỏ mắt trái, cộm, chảy ghèn 2 ngày. Nhìn rõ, không đau dữ dội.', dx: 'Viêm kết mạc', rx: ['Thuốc nhỏ mắt', 'Nước muối sinh lý'], bill: [['Tiền khám', 50000], ['Khám đèn khe', 220000], ['Thuốc', 130000]] },
  ],
},
};
