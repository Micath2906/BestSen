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
};
