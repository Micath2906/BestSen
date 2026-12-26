// "Mỗi ngày cùng Mochi": mỗi ngày một chuyện nhỏ khoảng 1 phút và một việc thật để làm ngoài đời.
// - Trả lời chưa ổn thì chuyện đó quay lại sau 3 ngày (ôn ngắt quãng), không trừ gì cả.
// - Nghỉ một ngày không mất gì: phần thưởng tính theo số ngày ghé trong tuần, không cần liên tục.
// - Nội dung chỉ lấy lại từ Cẩm nang trong data.js; mọi chuyện đều can_tham_dinh như Cẩm nang.
// c: [lựa chọn, ổn hay chưa, Mochi nói gì]
window.DAILY_DATA = { can_tham_dinh: true, items: [
  { id: 'tham_tu_mang', q: 'Có người gọi, xưng là nhân viên ngân hàng, bảo thẻ của bạn sắp bị khóa và xin mã OTP vừa gửi tới máy.', c: [
    ['Đọc mã cho nhanh kẻo thẻ bị khóa', 0, 'Khoan đã! Không ai có quyền hỏi mã OTP của bạn, kể cả nhân viên ngân hàng.'],
    ['Cúp máy, tự gọi số tổng đài chính thức', 1, 'Chuẩn rồi! Tự tìm số chính thức thì người gọi lạ hết đường lừa.'],
    ['Hỏi lại tên và mã nhân viên rồi mới đọc', 0, 'Tên và mã nhân viên bịa được dễ lắm. Mã OTP thì không đọc cho ai hết.']],
    real: 'Bật xác thực hai lớp cho tài khoản email chính của bạn.' },
  { id: 'nau_an', q: 'Còn nửa miếng thịt sống và một mớ rau vừa rửa. Hai ngày nữa bạn mới nấu tiếp.', c: [
    ['Để cả hai trên kệ bếp cho tiện', 0, 'Thịt sống mà để ngoài thì mau hỏng lắm. Cất tủ lạnh nhé!'],
    ['Thịt cấp đông, rau để ngăn mát', 1, 'Đúng chỗ rồi! Khi nấu nhớ rã đông trong ngăn mát, đừng để ngoài bàn cả buổi.'],
    ['Cả hai vào ngăn đá', 0, 'Thịt thì được, còn rau đã rửa nên để ngăn mát.']],
    real: 'Viết danh sách và ngân sách trước lần đi chợ tới.' },
  { id: 'va_cham', q: 'Hai xe quẹt nhau trên đường. Không ai bị thương nhưng cả hai đang cãi nhau giữa lòng đường.', c: [
    ['Dựng xe chạy ngay cho đỡ kẹt', 0, 'Không được rời khỏi hiện trường như vậy đâu. Dừng lại đã.'],
    ['Chụp hiện trường, đưa xe vào lề, nói chuyện bình tĩnh', 1, 'Giỏi lắm! Không thống nhất được thì gọi Cảnh sát giao thông.'],
    ['Đứng cãi tới khi ra lẽ mới thôi', 0, 'Đứng giữa đường dễ bị tai nạn tiếp theo lắm. Vào lề rồi nói.']],
    real: 'Lưu số 113, 114, 115 và một số người thân vào danh bạ khẩn cấp.' },
  { id: 'giao_tiep', q: 'Bạn cùng phòng lại để chén dơ ba ngày. Bạn bắt đầu bực.', c: [
    ['Đăng story bóng gió cho bạn ấy tự hiểu', 0, 'Bóng gió dễ thành chiến tranh lạnh. Nói riêng thì nhẹ hơn nhiều.'],
    ['Âm thầm rửa hết rồi ấm ức', 0, 'Ấm ức để lâu dễ bùng lên. Bạn được quyền nói ra mà.'],
    ['Lúc cả hai rảnh, nói "mình thấy..." và đề nghị chia lịch', 1, 'Hay quá! Nói cảm nhận của mình kèm một đề nghị cụ thể, bạn kia dễ nghe hơn.']],
    real: 'Nói một lời cảm ơn hoặc một góp ý nhẹ nhàng với người ở cùng.' },
  { id: 'hop_dong', q: 'Chủ trọ giục: "Ký lẹ đi em, chiều có người khác xem phòng". Hợp đồng chưa ghi giá điện nước.', c: [
    ['Ký luôn, giá điện nước hỏi sau', 0, 'Ký rồi mới hỏi thì khó đòi lắm. Con số phải nằm trong hợp đồng.'],
    ['Xin ghi rõ giá điện nước bằng con số rồi mới ký', 1, 'Đúng bài! Giá nào cũng ghi rõ, và giữ lại một bản cho mình.'],
    ['Quay video lời chủ trọ nói rồi ký', 0, 'Có video vẫn không chắc bằng chữ trong hợp đồng. Xin ghi vào nhé.']],
    real: 'Mở hợp đồng thuê (hoặc hỏi người thân) và tìm dòng nói về hoàn cọc.' },
  { id: 'gio_24', q: 'Mai có bài kiểm tra, mà quán vừa nhờ bạn làm thêm ca tối tới khuya.', c: [
    ['Nhận ca, thức trắng học sau', 0, 'Ngủ dưới 5 tiếng thì trí nhớ tụt mạnh, học cũng khó vào.'],
    ['Báo quán sớm là mai có kiểm tra, xin đổi ca khác', 1, 'Tuyệt! Nói sớm thì quán còn xoay kịp, bạn thì được ngủ.'],
    ['Nhận ca rồi giả bệnh nghỉ phút chót', 0, 'Quán sẽ khó tin bạn lần sau. Nói thật và nói sớm vẫn hơn.']],
    real: 'Tối nay để điện thoại xa giường và ngủ đủ 7 tiếng.' },
  { id: 'bac_si', q: 'Nửa đêm bạn cùng phòng sốt cao, người nóng ran nhưng vẫn tỉnh táo.', c: [
    ['Chườm đá lạnh khắp người', 0, 'Đá lạnh làm co mạch, run và khó hạ sốt. Dùng khăn ấm nhé.'],
    ['Đo nhiệt độ, lau khăn ấm, cho uống nước, theo dõi', 1, 'Bình tĩnh ghê! Nếu bạn ấy lơ mơ, co giật hay khó thở thì gọi 115 ngay.'],
    ['Lấy kháng sinh còn dư cho uống', 0, 'Không tự dùng kháng sinh. Thuốc gì cũng đọc nhãn và hỏi dược sĩ, bác sĩ.']],
    real: 'Kiểm tra phòng mình có nhiệt kế còn dùng được không.' },
  { id: 'can_3_hu', q: 'Mới giữa tháng mà quỹ vui chơi đã hết. Bạn bè lại rủ đi ăn lẩu.', c: [
    ['Lấy tiền phòng trọ đi trước', 0, 'Tiền trọ là tiền không được đụng tới. Cuối tháng sẽ toát mồ hôi đó!'],
    ['Mượn tiền đi cho vui', 0, 'Khoản mượn sẽ ăn vào tháng sau. Vui một bữa, lo cả tháng.'],
    ['Rủ mọi người nấu chung ở phòng, chia tiền', 1, 'Vừa vui vừa nhẹ ví! Hết quỹ nào thì dừng khoản đó, hoặc đổi cách chơi.']],
    real: 'Ghi lại mọi khoản đã tiêu trong ngày hôm nay.' },
  { id: 'don_phong', q: 'Bạn làm đổ ly nước ngay cạnh ổ cắm đang cắm sạc.', c: [
    ['Thò tay rút sạc ngay khi tay còn ướt', 0, 'Nguy hiểm! Tay ướt không chạm vào ổ điện.'],
    ['Không chạm vào, ngắt cầu dao, rồi mới lau khô', 1, 'An toàn trước đã! Lau thật khô rồi hãy dùng lại.'],
    ['Kệ, nước ít mà', 0, 'Ít nước vẫn chập điện được. Xử lý liền nhé.']],
    real: 'Tìm xem cầu dao điện của phòng mình nằm ở đâu.' },
  { id: 'cong_tau', q: 'Xe buýt đang tới trạm, còn bạn đang lúi húi tìm tiền lẻ.', c: [
    ['Tìm xong tiền rồi mới vẫy', 0, 'Xe chạy qua mất rồi! Vẫy sớm để tài xế kịp tấp vào.'],
    ['Chạy xuống lòng đường chặn xe', 0, 'Nguy hiểm quá! Đứng ở trạm và vẫy tay sớm thôi.'],
    ['Vẫy tay sớm, lần sau chuẩn bị tiền lẻ từ trước', 1, 'Đúng rồi! Thẻ hoặc tiền lẻ để sẵn ở túi ngoài là êm.']],
    real: 'Tìm trạm xe buýt gần chỗ ở nhất và xem có tuyến nào đi qua.' },
  { id: 'vneid', q: 'Bạn vừa chuyển trọ được vài hôm. Bạn cùng phòng nói "khai tạm trú làm gì cho mệt".', c: [
    ['Nghe theo, chừng nào bị hỏi thì tính', 0, 'Ở trọ thì cần đăng ký tạm trú. Làm sớm cho nhẹ đầu.'],
    ['Xin thông tin chủ nhà và làm trực tuyến', 1, 'Chuẩn công dân số! Nộp xong nhớ lưu mã hồ sơ.'],
    ['Đưa căn cước cho người lạ trên mạng làm giùm', 0, 'Đừng đưa giấy tờ cho người lạ. Bạn tự làm được mà.']],
    real: 'Hỏi chủ trọ (hoặc người nhà) xem bạn đã được đăng ký tạm trú chưa.' },
  { id: 'chuyen_khoa', q: 'Bạn của bạn đột nhiên đau ngực dữ dội và khó thở.', c: [
    ['Đặt lịch khám tuần sau', 0, 'Dấu hiệu này không chờ được. Cấp cứu ngay!'],
    ['Lên mạng tra xem bệnh gì', 0, 'Đừng mất thời gian tra. Đây là lúc gọi cấp cứu.'],
    ['Gọi 115 hoặc đưa tới khoa Cấp cứu ngay', 1, 'Đúng! Đau dữ dội, khó thở, ngất hay đau ngực là đi Cấp cứu liền.']],
    real: 'Tra xem bệnh viện có khoa Cấp cứu gần chỗ ở nhất là ở đâu.' },
  { id: 'xe_may', q: 'Tiệm sửa xe bảo: "Hỏng nặng rồi, thay nguyên bộ nha em", nhưng không chỉ chỗ hỏng.', c: [
    ['Gật đầu cho xong', 0, 'Từ từ! Hỏi rõ và xem tận mắt đã.'],
    ['Nhờ chỉ chỗ hỏng, hỏi giá, chưa rõ thì qua tiệm khác hỏi', 1, 'Thông thái! Bạn được quyền hỏi rõ trước khi sửa.'],
    ['Khỏi sửa, chạy tiếp', 0, 'Lỡ hỏng thật thì nguy hiểm lắm. Hỏi thêm một tiệm nữa nhé.']],
    real: 'Bóp thử phanh và nhìn lốp xe bạn hay đi. Không đi xe thì xem giúp một người bạn.' },
  { id: 'khung_hoang', q: 'Bạn có hẹn lúc 9 giờ, nhưng mưa lớn và bản đồ báo bạn sẽ tới trễ.', c: [
    ['Chạy thật nhanh bù giờ', 0, 'Mưa trơn mà chạy nhanh thì nguy hiểm. Trễ vẫn hơn ngã.'],
    ['Nhắn báo trễ ngay, kèm giờ đến mới', 1, 'Lịch sự và an toàn! Giờ đổi nữa thì báo thêm lần nữa.'],
    ['Im lặng, tới nơi rồi xin lỗi', 0, 'Người ta chờ mà không biết gì sẽ lo hơn. Nhắn trước một câu thôi.']],
    real: 'Xem dự báo thời tiết ngày mai và để sẵn áo mưa nếu cần.' },
  { id: 'khoang_tau', q: 'Trên xe buýt đông, bạn thấy có người đang thò tay vào ba lô của một bạn sinh viên.', c: [
    ['Lao tới giữ người đó lại', 0, 'Can đảm nhưng nguy hiểm! Đừng tự đuổi bắt.'],
    ['Quay đi coi như không thấy', 0, 'Một câu nhắc nhỏ của bạn có thể giúp bạn ấy giữ được đồ đó.'],
    ['Nhắc bạn sinh viên và báo tài xế hoặc nhân viên', 1, 'Khéo lắm! Vừa giúp được người, vừa an toàn cho mình.']],
    real: 'Lần tới lên xe đông, đeo ba lô ra trước ngực và kéo khóa kín.' },
  { id: 'vali', q: 'Vali đã đầy mà còn ba món. Chỉ nhét được một thôi!', c: [
    ['Gấu bông to đùng', 0, 'Thương gấu lắm, nhưng để gấu trông nhà giùm nhé.'],
    ['Túi thuốc cá nhân và giấy tờ', 1, 'Đúng ưu tiên! Lúc cần mà không có thì mệt lắm.'],
    ['Đôi giày thứ tư', 0, 'Ba đôi là đủ đi khắp thành phố rồi!']],
    real: 'Kiểm tra hạn dùng của thuốc trong tủ thuốc nhà mình.' },
  { id: 'tham_tu_rui_ro', q: 'Trời tối và mưa. Bạn muốn băng qua đường, ngay phía trước có xe buýt đang dừng.', c: [
    ['Băng qua từ đầu xe buýt cho gần', 0, 'Xe phía sau không thấy bạn đâu. Đó là điểm mù!'],
    ['Đi tới vạch hoặc chỗ có đèn rồi mới qua', 1, 'An toàn! Trời tối mưa thì mặc đồ sáng màu càng tốt.'],
    ['Vừa đi vừa giơ điện thoại lên xem', 0, 'Mắt nhìn đường đã, điện thoại tính sau!']],
    real: 'Trên đường đi học hôm nay, tìm một chỗ dễ nguy hiểm và nghĩ cách tránh.' },
  { id: 'bhyt', q: 'Bạn đi khám BHYT lần đầu, tới nơi thấy đông nghẹt và không biết bắt đầu từ đâu.', c: [
    ['Vào thẳng phòng bác sĩ hỏi', 0, 'Chưa có số thì chưa vào được đâu. Lấy số trước nhé.'],
    ['Lấy số thứ tự rồi tới quầy tiếp nhận', 1, 'Đúng thứ tự! Nhớ mang căn cước hoặc thẻ BHYT.'],
    ['Đi về, hôm khác tính', 0, 'Đã tới rồi mà! Hỏi quầy tiếp nhận một câu là xong.']],
    real: 'Mở thẻ BHYT của bạn, xem nơi đăng ký khám ban đầu ghi ở đâu.' },
  { id: 'toi_uu_lich', q: 'Chiều nay bạn phải nộp giấy tờ, mua sách và có một buổi hẹn lúc 4 giờ.', c: [
    ['Đi đại, tới đâu tính tới đó', 0, 'Nơi nhận giấy tờ có giờ làm việc đó. Dễ hụt lắm!'],
    ['Ghi giờ hẹn cố định trước, rồi xếp việc khác quanh nó', 1, 'Đúng cách! Chừa thêm khoảng 15 phút đệm nữa là êm.'],
    ['Mua sách trước vì vui nhất', 0, 'Vui thì vui, nhưng việc có giờ đóng cửa nên xếp trước.']],
    real: 'Viết ra ba việc của ngày mai, việc có giờ cố định viết trước.' },
  { id: 'quan_ly_xe', q: 'Đèn xe chập chờn mấy hôm nay. Cuối tháng rồi, bạn còn ít tiền.', c: [
    ['Để đầu tháng sau sửa, giờ đi tạm', 0, 'Tiết kiệm tiền không phải lý do để đi xe mất an toàn.'],
    ['Chỉ đi buổi sáng cho chắc', 0, 'Trời tối sầm vì mưa thì sao? Xe có dấu hiệu lạ thì nên kiểm tra.'],
    ['Ngừng đi xe, dùng xe buýt trong lúc chờ sửa', 1, 'Quyết định đúng! Đây là lúc quỹ Phòng hộ phát huy tác dụng.']],
    real: 'Để riêng một khoản nhỏ hôm nay cho quỹ phòng khi có sự cố.' },
  { id: 'lap_route', q: 'Bạn đứng ở trạm đối diện trường. Xe tới đúng số tuyến, nhưng bảng ghi điểm cuối ở hướng khác.', c: [
    ['Đúng số là lên thôi', 0, 'Đúng số nhưng ngược chiều thì càng đi càng xa!'],
    ['Nhìn hướng xe, hỏi tài xế hoặc qua trạm bên kia', 1, 'Thổ địa rồi! Hai trạm đối diện đi hai hướng ngược nhau.'],
    ['Lên xe rồi mới mở bản đồ', 0, 'Coi trước khi lên thì đỡ phải quay lại.']],
    real: 'Thử tra một đường đi học khác với đường bạn hay đi.' },
] };

window.Daily = ctx => {
  const { D, esc, icons } = ctx, ITEMS = window.DAILY_DATA.items.filter(x => D.games[x.id]);
  const pad = n => String(n).padStart(2, '0'), fmt = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const plus = n => { const d = new Date(); d.setDate(d.getDate() + n); return fmt(d); };
  const today = () => plus(0), monday = () => plus(-((new Date().getDay() + 6) % 7));
  const fresh = () => ({ last: null, id: null, ok: null, wk: null, days: [], got: [], seen: {}, back: {}, real: [] });
  // Trạng thái nằm trong file lưu chung; file cũ chưa có thì tạo mới, thiếu trường nào bù trường đó
  function st() { const S = ctx.S(), f = fresh(), d = S.daily && typeof S.daily === 'object' ? S.daily : {}; for (const k in f) if (d[k] == null) d[k] = f[k]; S.daily = d; if (d.wk !== monday()) { d.wk = monday(); d.days = []; d.got = []; } return d; }
  const byId = id => ITEMS.find(x => x.id === id), done = () => { const d = st(); return d.last === today(); };
  // Chọn chuyện: chuyện tới hẹn ôn lại trước, rồi chuyện chưa gặp, rồi chuyện gặp lâu nhất
  function pick(day = today(), not) {
    const d = st(), L = ITEMS.filter(x => x.id !== not);
    return L.filter(x => d.back[x.id] && d.back[x.id] <= day).sort((a, b) => d.back[a.id] < d.back[b.id] ? -1 : 1)[0] || L.find(x => !d.seen[x.id]) || L.slice().sort((a, b) => d.seen[a.id] < d.seen[b.id] ? -1 : 1)[0];
  }
  const GOALS = [[3, 'Pate và cát vệ sinh'], [5, 'Một món đồ bất ngờ']];
  const dayNo = () => (new Date().getDay() + 6) % 7;
  const week = () => { const d = st(); return `<ol class="dweek" aria-label="Đã ghé ${d.days.length} ngày trong tuần này">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((n, i) => { const on = d.days.includes(i); return `<li class="${on ? 'on' : ''} ${i === dayNo() ? 'now' : ''}"><i>${on ? icons.paw : ''}</i><span>${n}</span></li>`; }).join('')}</ol>`; };
  const goalTxt = () => { const n = st().days.length, g = GOALS.find(([k]) => n < k); return g ? `Ghé thêm ${g[0] - n} ngày trong tuần này: ${g[1].toLowerCase()}. Nghỉ ngày nào cũng không sao.` : 'Tuần này bạn đã nhận đủ quà. Mochi vui lắm!'; };

  function card(el) {
    const d = st(), dn = done(), it = byId(d.id), wait = dn && it && !d.real.includes(it.id);
    el.innerHTML = `<h2>Chuyện hôm nay</h2>${dn ? `<p class="dq">${wait ? `<b>Việc thật:</b> ${esc(it.real)}` : `Xong hôm nay rồi! Mai Mochi kể chuyện <b>${esc(D.games[pick(plus(1), d.id).id].area.toLowerCase())}</b>.`}</p>` : `<p class="dq">${esc(pick().q)}</p>`}
      ${week()}<p class="small muted dgoal">${goalTxt()}</p>
      <div class="dbt">${dn ? (wait ? '<button class="btn go" data-d="real">Mình làm rồi</button>' : '') : '<button class="btn go" data-d="play">Giúp Mochi chọn</button>'}<button class="btn" data-d="book">Sổ đời thật ${d.real.length}/${ITEMS.length}</button></div>`;
    el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => ({ play: open, real: () => tick(it.id), book })[b.dataset.d]());
  }
  function open() {
    if (done()) { ctx.toast('Hôm nay xong rồi, mai ghé tiếp nhé!'); return; }
    const it = pick(), again = !!st().back[it.id], cs = ctx.shuffle(it.c);
    ctx.modal(ctx.shead('Chuyện hôm nay', again ? 'Chuyện cũ quay lại, thử lại nhé' : D.games[it.id].area) + `<div class="dscene"><div class="dcat">${ctx.mochi({ mood: 'shock', size: 110 })}</div><p>${esc(it.q)}</p></div><div class="dopts" role="group" aria-label="Bạn sẽ làm gì?">${cs.map((c, i) => `<button class="btn" data-c="${i}">${esc(c[0])}</button>`).join('')}</div>`);
    ctx.sheet().querySelectorAll('[data-c]').forEach(b => b.onclick = () => answer(it, cs[+b.dataset.c]));
  }
  function answer(it, c) {
    if (done()) return;
    const S = ctx.S(), d = st(), ok = !!c[1], best = it.c.find(x => x[1]);
    d.last = today(); d.id = it.id; d.ok = ok; d.seen[it.id] = today(); if (ok) delete d.back[it.id]; else d.back[it.id] = plus(3);
    if (!d.days.includes(dayNo())) d.days.push(dayNo());
    S.xp += 10; S.pantry.snack = (S.pantry.snack || 0) + 1; ctx.cheer(10); ctx.streak();
    let gift = '';
    if (d.days.length >= 3 && !d.got.includes(3)) { d.got.push(3); S.pantry.pate = (S.pantry.pate || 0) + 1; S.pantry.cat_vs = (S.pantry.cat_vs || 0) + 1; gift = 'Quà 3 ngày trong tuần: 1 pate và 1 túi cát vệ sinh.'; }
    if (d.days.length >= 5 && !d.got.includes(5)) { d.got.push(5); const g = ctx.giveItem(); gift = g ? `Quà 5 ngày trong tuần: ${g.name}!` : 'Quà 5 ngày trong tuần: 30 XP.'; if (!g) S.xp += 30; }
    ctx.log('chuyen_ngay', { id: it.id, ok, chon: c[0], tuan: d.days.length }); ctx.save(); ctx.sfx[ok ? 'good' : 'meow']();
    ctx.modal(ctx.shead(ok ? 'Mochi yên tâm rồi!' : 'Suýt nữa thì...', 'Chuyện hôm nay') + `<div class="dscene"><div class="dcat">${ctx.mochi({ mood: ok ? 'love' : 'sad', size: 110 })}</div><div><p>${esc(c[2])}</p>${ok ? '' : `<p class="small"><b>Cách ổn hơn:</b> ${esc(best[0])}. Chuyện này sẽ quay lại sau 3 ngày để bạn thử lần nữa.</p>`}</div></div>
      <p class="dgift">${icons.gift}<span>+10 XP, 1 bánh thưởng cho Mochi.${gift ? ' <b>' + esc(gift) + '</b>' : ''}</span></p>
      <div class="dreal"><b>Việc thật hôm nay</b><p>${esc(it.real)}</p><small>Làm ngoài đời khi nào tiện, rồi quay lại đánh dấu. Không cần chụp hay gửi gì cho ai.</small></div>
      <div class="rowb"><button class="btn" data-g="1">Chơi bài ${esc(D.games[it.id].name)}</button><button class="btn go" data-x="1">Xong</button></div>`, ctx.refresh);
    ctx.sheet().querySelector('[data-x]').onclick = ctx.close; ctx.sheet().querySelector('[data-g]').onclick = () => { ctx.close(); ctx.openGame(it.id); };
  }
  function tick(id) { const d = st(), S = ctx.S(); if (d.real.includes(id)) return; d.real.push(id); S.xp += 15; ctx.cheer(5); ctx.log('viec_that', { id }); ctx.save(); ctx.sfx.win(); ctx.toast('Đã ghi vào Sổ đời thật. +15 XP, giỏi lắm!'); ctx.refresh(); }
  function book() {
    const d = st(), met = ITEMS.filter(x => d.seen[x.id]);
    ctx.modal(ctx.shead('Sổ đời thật', `Đã làm ${d.real.length} việc ngoài đời`) + `<p class="small muted">Những việc bạn đã làm thật, không phải trong game. Sổ chỉ lưu trên máy này.</p>${met.length ? `<ul class="dbook">${met.map(x => `<li class="${d.real.includes(x.id) ? 'on' : ''}"><span>${esc(x.real)}</span>${d.real.includes(x.id) ? '<b>Đã làm</b>' : `<button class="btn" data-r="${x.id}">Làm rồi</button>`}</li>`).join('')}</ul>` : '<p>Chưa có việc nào. Trả lời chuyện hôm nay để mở việc đầu tiên.</p>'}`);
    ctx.sheet().querySelectorAll('[data-r]').forEach(b => b.onclick = () => { tick(b.dataset.r); book(); });
  }
  return { card, open, done, book, real: () => st().real.length };
};
