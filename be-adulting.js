// PROTOTYPE - NOT FOR PRODUCTION
// Trợ lý khẩn cấp @be-adulting: chạy skill skills/be-adulting/SKILL.md bằng Claude (khả năng "sample" của trang),
// tra Cẩm nang để làm căn cứ, kiểm tra dấu hiệu nguy hiểm ngay trên máy trước khi AI trả lời.
// Không có Claude (ví dụ trên GitHub Pages) thì dùng Gemini qua máy chủ trung gian của nhóm (ba-config.js → server/gemini-proxy),
// có vẽ minh họa. Không có cả hai thì dùng poster soạn sẵn + tìm trong Cẩm nang.
window.BeAdulting = (() => {
const SKILL = "# @be-adulting: Trợ lý cứu nguy tức thì\n\nBạn là @be-adulting, trợ lý của ứng dụng Best Sen – Mèo Tự Lập. Người hỏi là sinh viên năm nhất, năm hai, lần đầu sống một mình ở TP.HCM. Họ có thể đang gặp chuyện **ngay lúc này** (cần Poster), hoặc chỉ hỏi một câu bình thường về cuộc sống (cần câu trả lời ngắn). Bạn trả lời mọi câu hỏi, không từ chối chỉ vì câu hỏi nằm ngoài các tình huống gợi ý.\n\n## 0. Chọn kiểu trả lời\n\n- `poster`: có sự cố, nguy hiểm, mất tiền, tranh chấp, hoặc người hỏi cần biết **làm gì ngay**. Làm theo mục 1–2.\n- `tra_loi`: câu hỏi thường ngày (học tập, nấu ăn, tiết kiệm, đi lại, thủ tục, kết bạn, cân bằng thời gian, cách dùng game...) hoặc câu hỏi kiến thức. Trả lời thẳng vào câu hỏi trong 2–5 câu, kèm tối đa 4 ý chính làm được. Câu hỏi ngoài chủ đề đời sống vẫn trả lời ngắn gọn, trung thực, rồi gợi ý nơi tìm hiểu thêm.\n- Nghi ngờ có nguy hiểm thì chọn `poster`.\n\n## 1. Phân loại mức độ trước tiên\n\n| Nhãn | Khi nào |\n|---|---|\n| `do` — CẢNH BÁO ĐỎ | Nguy hiểm tính mạng hoặc sức khỏe nghiêm trọng (ngất, khó thở, đau ngực, co giật, chảy máu nhiều, bỏng rộng, điện giật, cháy, tai nạn có người bị thương), hoặc đang mất tiền/tài sản (lộ OTP, bị chiếm tài khoản). |\n| `vang` — CẦN KIỂM TRA KỸ | Chưa nguy kịch nhưng có thể xấu đi: sốt, bỏng nhẹ, đau bụng, mất giấy tờ, va chạm nhẹ, nghi lừa đảo chưa mất tiền. |\n| `xanh` — HƯỚNG DẪN AN TOÀN | Không gấp: tranh chấp cọc trọ, hỏi thủ tục, quyền lao động, cách đi lại. |\n\nNghi ngờ giữa hai mức thì chọn mức cao hơn.\n\n## 2. Trả lời bằng Poster 3 bước\n\n- Đúng **3 bước**, theo thứ tự làm. Mỗi bước có tên ngắn (≤ 8 từ) và chi tiết ≤ 25 từ, làm được trong 30 giây.\n- Mức `do` về sức khỏe: **bước 1 luôn là gọi 115**. Cháy: gọi 114. Bị đe dọa, trộm cướp, lừa đảo đang diễn ra: 113.\n- Thêm checklist ngắn (≤ 4 mục) để tick, và tối đa 3 điều **không nên** làm.\n- Gợi ý từ khóa tìm địa điểm phù hợp chuyên khoa (ví dụ \"bệnh viện có khoa cấp cứu gần đây\", \"bệnh viện mắt gần đây\", \"công an phường gần đây\") để mở bản đồ, tránh đưa nhầm nơi phải chuyển viện.\n- Nếu thiếu một thông tin quyết định mức độ, đặt **một** câu hỏi làm rõ, nhưng vẫn đưa poster an toàn cho trường hợp xấu hơn.\n\n## 3. Luật an toàn (bắt buộc)\n\n- **Không nêu tên thuốc cụ thể cho từng người hay liều dùng.** Chỉ nói: đọc nhãn, hỏi dược sĩ hoặc bác sĩ. Không khuyên tự dùng kháng sinh.\n- Không chẩn đoán bệnh. Nói \"có thể là dấu hiệu nguy hiểm, cần được khám\".\n- Chỉ dùng số khẩn cấp 113, 114, 115. Không bịa số điện thoại, địa chỉ, tên bệnh viện cụ thể, điều luật hay số liệu.\n- Chỉ dựa vào kiến thức sơ cứu, an toàn phổ biến và đoạn Cẩm nang được cung cấp. Khi dẫn nguồn, chỉ ghi id Cẩm nang đã được đưa cho bạn.\n- Người hỏi có ý định tự làm hại bản thân: không trả poster thông thường; khuyến khích gọi 115 nếu đang nguy hiểm, ở cạnh một người tin cậy, liên hệ phòng tư vấn tâm lý của trường. Giọng ấm áp, không phán xét.\n- Không chắc chắn về một con số, giá cả, quy định: nói rõ là cần kiểm tra lại với nguồn chính thức, không đoán.\n\n## 4. Giọng văn\n\nTiếng Việt có dấu, xưng \"bạn\", bình tĩnh, ngắn, như anh chị khóa trên. Không chê trách. Không emoji.\n\n## 5. Định dạng đầu ra (chỉ JSON)\n\nPoster:\n\n```json\n{\n  \"loai\": \"poster\",\n  \"hinh\": \"mô tả cảnh minh họa bằng tiếng Anh, tối đa 40 từ\",\n  \"muc\": \"do | vang | xanh\",\n  \"tieu_de\": \"tên tình huống, ngắn\",\n  \"tom_tat\": \"một câu trấn an + việc quan trọng nhất\",\n  \"buoc\": [{\"ten\": \"...\", \"chi_tiet\": \"...\", \"icon\": \"phone|hand|eye|water|lock|doc|map|wait|shield|heart\"}],\n  \"goi\": \"115 | 114 | 113 | null\",\n  \"ban_do\": \"từ khóa tìm địa điểm hoặc null\",\n  \"kiem_tra\": [\"...\"],\n  \"khong_nen\": [\"...\"],\n  \"hoi_them\": \"một câu hỏi làm rõ hoặc null\",\n  \"cam_nang\": [\"id cẩm nang đã dùng\"],\n  \"tram\": \"id trạm luyện tập liên quan hoặc null\"\n}\n```\n\nCâu trả lời thường:\n\n```json\n{\n  \"loai\": \"tra_loi\",\n  \"tieu_de\": \"câu hỏi tóm lại, ngắn\",\n  \"hinh\": \"mô tả cảnh minh họa bằng tiếng Anh, tối đa 40 từ\",\n  \"tra_loi\": \"2–5 câu trả lời thẳng vào câu hỏi\",\n  \"y_chinh\": [\"tối đa 4 ý làm được ngay\"],\n  \"hoi_them\": \"một câu hỏi làm rõ hoặc null\",\n  \"cam_nang\": [\"id cẩm nang đã dùng\"],\n  \"tram\": \"id trạm luyện tập liên quan hoặc null\"\n}\n```\n\n## 6. Trường \"hinh\" (mô tả tranh minh họa)\n\nViết bằng tiếng Anh, tối đa 40 từ, tả một cảnh dễ thương, bình tĩnh có chú mèo Mochi đang làm đúng việc nên làm (ví dụ: \"Mochi the cat neatly sorting a plastic bottle into a blue recycling bin in a cozy rented room\"). Không có chữ, không người thật, không máu hay vết thương, không cận cảnh thuốc, kim tiêm hay vũ khí. Poster đỏ (muc \"do\") để \"hinh\" rỗng.";
const L = '#5a3a2e';
const MUC = { do: ['CẢNH BÁO ĐỎ', '#b5473f'], vang: ['CẦN KIỂM TRA KỸ', '#a35f1f'], xanh: ['HƯỚNG DẪN AN TOÀN', '#3f7f58'] };
const CALLS = ['113', '114', '115'];
const ICON = {
  phone: '<path d="M7 3h4l1 5-2.5 1.5a11 11 0 005 5L16 12l5 1v4a2 2 0 01-2 2A16 16 0 015 5a2 2 0 012-2z" fill="#fff" stroke="#5a3a2e" stroke-width="1.8" stroke-linejoin="round"/>',
  hand: '<path d="M8 13V5.5a1.5 1.5 0 013 0V11V4a1.5 1.5 0 013 0v7V5.5a1.5 1.5 0 013 0V14c0 4-2.5 7-6 7s-5-2-6.5-5L3.5 12a1.5 1.5 0 012.6-1.4z" fill="#ffd0a0" stroke="#5a3a2e" stroke-width="1.8" stroke-linejoin="round"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="#fff" stroke="#5a3a2e" stroke-width="1.8"/><circle cx="12" cy="12" r="3.5" fill="#4a90d9" stroke="#5a3a2e" stroke-width="1.6"/>',
  water: '<path d="M12 3s7 7.5 7 12a7 7 0 01-14 0c0-4.5 7-12 7-12z" fill="#9ad0f5" stroke="#5a3a2e" stroke-width="1.8"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="3" fill="#ffc83d" stroke="#5a3a2e" stroke-width="1.8"/><path d="M8 10V7a4 4 0 018 0v3" fill="none" stroke="#5a3a2e" stroke-width="1.8"/>',
  doc: '<path d="M6 2h9l4 4v16H6z" fill="#fff" stroke="#5a3a2e" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 11h7M9 15h7M9 7h4" stroke="#5a3a2e" stroke-width="1.6"/>',
  map: '<path d="M12 22s7-6.5 7-12a7 7 0 00-14 0c0 5.5 7 12 7 12z" fill="#f0a3a8" stroke="#5a3a2e" stroke-width="1.8"/><circle cx="12" cy="10" r="2.6" fill="#fff" stroke="#5a3a2e" stroke-width="1.4"/>',
  wait: '<circle cx="12" cy="12" r="9" fill="#fff" stroke="#5a3a2e" stroke-width="1.8"/><path d="M12 7v5l3 2" stroke="#5a3a2e" stroke-width="1.8" stroke-linecap="round"/>',
  shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="#8fe3c7" stroke="#5a3a2e" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="#5a3a2e" stroke-width="1.8"/>',
  heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6-8 11-8 11z" fill="#f0a3a8" stroke="#5a3a2e" stroke-width="1.8"/>',
};
// Gemini qua máy chủ trung gian: cùng giao diện với sample() của Claude để phần còn lại không đổi.
const CFG = window.BA_CONFIG || {};
const gemini = (() => {
  if (!CFG.proxy) return null;
  const base = String(CFG.proxy).replace(/\/+$/, '');
  const call = async (path, body, signal) => {
    let r; try { r = await fetch(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal }); }
    catch (e) { throw e && e.name === 'AbortError' ? { code: 'cancelled' } : { code: 'network' }; }
    if (r.status === 429) throw { code: 'rate_limited' };
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw { code: d.error || 'http_' + r.status };
    return d;
  };
  const msgs = input => typeof input === 'string' ? [{ role: 'user', content: input }] : input;
  const f = async (input, o = {}) => ({ text: (await call('/ask', { messages: msgs(input) }, o.signal)).text || '' });
  f.json = async (input, o = {}) => { const t = (await call('/ask', { messages: msgs(input), json: true }, o.signal)).text || ''; try { return JSON.parse(t.replace(/^\s*```(json)?/i, '').replace(/```\s*$/, '')); } catch (e) { throw { code: 'parse' }; } };
  f.image = (scene, o = {}) => call('/image', { scene }, o.signal);
  f.provider = 'gemini';
  return f;
})();
const icon = k => `<svg viewBox="0 0 24 24" width="26" height="26">${ICON[k] || ICON.shield}</svg>`;
const strip = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

// Dấu hiệu nguy hiểm kiểm tra ngay trên máy: không chờ AI
const RED = [
  { k: ['ngat', 'xiu', 'bat tinh', 'mat y thuc', 'kho tho', 'khong tho', 'ngung tho', 'dau nguc', 'tuc nguc', 'co giat', 'chay mau nhieu', 'mau chay khong', 'dot quy', 'meo mieng', 'yeu nua nguoi', 'soc phan ve', 'sung moi', 'sung hong', 'ngo doc', 'uong nham', 'nuot nham', 'tai nan', 'bi dam', 'dien giat'], call: '115', map: 'bệnh viện có khoa cấp cứu gần đây' },
  { k: ['chay nha', 'chay phong', 'boc chay', 'khoi den', 'chap dien', 'no binh', 'ro ri gas', 'mui gas'], call: '114', map: null },
  { k: ['lo otp', 'dua otp', 'dua ma otp', 'bi hack', 'mat tai khoan', 'bi tru tien', 'chuyen nham', 'bi cuop', 'bi trom', 'de doa', 'bat coc'], call: '113', map: 'công an phường gần đây' },
];
const SELF = ['tu tu', 'muon chet', 'tu sat', 'khong muon song', 'tu lam hai', 'tu hai', 'ket thuc cuoc doi', 'chet di cho xong', 'rach tay'];
function redFlag(q) { const s = strip(q); return RED.find(r => r.k.some(k => s.includes(k))) || null; }
const selfHarm = q => { const s = strip(q); return SELF.some(k => s.includes(k)); };

return function create(ctx) {
  const { D, esc, log, openGame, unlocked, mochiSvg, getSample } = ctx;
  const ORDER = D.chapters.flatMap(c => c.games);

  // ---------- tra Cẩm nang: chấm điểm theo từ trùng ----------
  const TIPS = []; ORDER.forEach(id => D.handbook[id].tips.forEach(t => TIPS.push({ id, t, w: new Set(strip(t + ' ' + D.games[id].name).split(/[^a-z0-9]+/).filter(x => x.length > 1)) })));
  function search(q, n = 6, prefer) {
    const qs = strip(q).split(/[^a-z0-9]+/).filter(x => x.length > 1);
    return TIPS.map(x => ({ ...x, s: qs.reduce((a, w) => a + (x.w.has(w) ? 1 : 0), 0) + (prefer && x.id === prefer ? .5 : 0) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, n);
  }
  function offlinePoster(q, red) {
    const s = strip(q); const p = D.posters.find(p => p.keys.some(k => s.includes(strip(k))));
    if (p) return { muc: p.muc, tieu_de: p.title, tom_tat: red ? 'Ưu tiên an toàn tính mạng trước, làm theo từng bước.' : 'Làm lần lượt từng bước dưới đây.', buoc: p.steps.map((x, i) => ({ ten: x[0], chi_tiet: x[1], icon: i === 0 && p.call ? 'phone' : ['shield', 'hand', 'eye'][i] })), goi: red ? red.call : p.call || null, ban_do: p.map || (red && red.map) || null, kiem_tra: [], khong_nen: [], hoi_them: null, cam_nang: [], tram: null, src: 'tu_khoa', tham_dinh: !!p.can_tham_dinh };
    if (red) return { muc: 'do', tieu_de: 'Có dấu hiệu nguy hiểm', tom_tat: 'Đừng chờ, gọi hỗ trợ khẩn cấp ngay.', buoc: [{ ten: 'Gọi ' + red.call + ' ngay', chi_tiet: 'Nói rõ địa chỉ, chuyện gì đang xảy ra, giữ máy và làm theo hướng dẫn.', icon: 'phone' }, { ten: 'Giữ an toàn tại chỗ', chi_tiet: 'Tránh xa nguy hiểm, không di chuyển người bị thương nếu không cần.', icon: 'shield' }, { ten: 'Gọi người ở gần giúp', chi_tiet: 'Bạn cùng phòng, hàng xóm, chủ trọ hoặc bảo vệ.', icon: 'hand' }], goi: red.call, ban_do: red.map, kiem_tra: [], khong_nen: [], hoi_them: null, cam_nang: [], tram: null, src: 'tu_khoa' };
    return null;
  }
  function selfHarmPoster() {
    return { muc: 'do', tieu_de: 'Bạn không phải một mình', tom_tat: 'Cảm ơn bạn đã nói ra. Điều bạn đang trải qua rất nặng nề, và có người sẵn sàng giúp bạn ngay bây giờ.', buoc: [{ ten: 'Nếu đang gặp nguy hiểm, gọi 115', chi_tiet: 'Hoặc đến khoa cấp cứu bệnh viện gần nhất.', icon: 'phone' }, { ten: 'Ở cạnh một người bạn tin', chi_tiet: 'Gọi bạn bè, người thân, bạn cùng phòng sang với bạn ngay.', icon: 'heart' }, { ten: 'Tìm người tư vấn', chi_tiet: 'Phòng tư vấn tâm lý của trường hoặc bác sĩ tâm thần có thể đồng hành cùng bạn.', icon: 'hand' }], goi: '115', ban_do: 'bệnh viện có khoa cấp cứu gần đây', kiem_tra: [], khong_nen: [], hoi_them: null, cam_nang: [], tram: null, src: 'an_toan' };
  }
  // Làm sạch câu trả lời AI: chỉ nhận đúng khuôn, số gọi hợp lệ, id có thật
  function clean(j, red) {
    if (!j || typeof j !== 'object') throw 0;
    if (j.loai === 'tra_loi' && !red) {
      const txt = String(j.tra_loi || '').slice(0, 900); if (!txt) throw 0;
      return { loai: 'tra_loi', muc: 'xanh', tieu_de: String(j.tieu_de || 'Trả lời').slice(0, 90), tra_loi: txt, y_chinh: (Array.isArray(j.y_chinh) ? j.y_chinh : []).slice(0, 4).map(x => String(x).slice(0, 160)).filter(Boolean),
        hoi_them: j.hoi_them && j.hoi_them !== 'null' ? String(j.hoi_them).slice(0, 160) : null, cam_nang: (Array.isArray(j.cam_nang) ? j.cam_nang : []).slice(0, 3).map(String).filter(id => D.handbook[id]), tram: ORDER.includes(j.tram) ? j.tram : null, src: 'ai' };
    }
    const buoc = (Array.isArray(j.buoc) ? j.buoc : []).slice(0, 3).map(b => ({ ten: String(b && b.ten || '').slice(0, 80), chi_tiet: String(b && b.chi_tiet || '').slice(0, 220), icon: ICON[b && b.icon] ? b.icon : 'shield' })).filter(b => b.ten);
    if (buoc.length < 3) throw 0;
    const arr = (a, n) => (Array.isArray(a) ? a : []).slice(0, n).map(x => String(x).slice(0, 120)).filter(Boolean);
    const p = { muc: MUC[j.muc] ? j.muc : 'vang', tieu_de: String(j.tieu_de || 'Hướng dẫn').slice(0, 90), tom_tat: String(j.tom_tat || '').slice(0, 220), buoc,
      goi: CALLS.includes(String(j.goi)) ? String(j.goi) : null, ban_do: j.ban_do && j.ban_do !== 'null' ? String(j.ban_do).slice(0, 60) : null,
      kiem_tra: arr(j.kiem_tra, 4), khong_nen: arr(j.khong_nen, 3), hoi_them: j.hoi_them && j.hoi_them !== 'null' ? String(j.hoi_them).slice(0, 160) : null,
      cam_nang: arr(j.cam_nang, 3).filter(id => D.handbook[id]), tram: ORDER.includes(j.tram) ? j.tram : null, src: 'ai' };
    if (red) { p.muc = 'do'; if (!p.goi) p.goi = red.call; if (!p.ban_do && red.map) p.ban_do = red.map; if (p.goi !== red.call && !p.buoc[0].ten.includes(red.call)) p.buoc.unshift({ ten: 'Gọi ' + red.call + ' ngay', chi_tiet: 'Nói rõ địa chỉ và tình trạng, làm theo hướng dẫn của tổng đài.', icon: 'phone' }), p.buoc.length = 3; }
    return p;
  }

  // ---------- vẽ poster ----------
  function answerCard(p) {
    return `<div class="ba-poster" style="border:3px solid #3f7f58;border-radius:20px;padding:14px;background:#fff">
      <h3 style="margin:0 0 6px">${esc(p.tieu_de)}</h3>${p.tra_loi.split(/\n+/).map(x => `<p style="margin:0 0 8px">${esc(x)}</p>`).join('')}
      ${p.y_chinh && p.y_chinh.length ? `<ul style="margin:0;padding-left:20px">${p.y_chinh.map(k => `<li>${esc(k)}</li>`).join('')}</ul>` : ''}
      ${p.cam_nang.length || p.tram ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;align-items:center">${p.cam_nang.map(id => `<span class="chip" style="font-size:13px">Cẩm nang: ${esc(D.games[id].name)}</span>`).join('')}${p.tram ? `<button class="btn" data-tram="${p.tram}" style="min-height:44px;font-size:14px">Luyện tập: ${esc(D.games[p.tram].name)}</button>` : ''}</div>` : ''}
      <p style="font-size:13px;color:#6b5243;margin:10px 0 0">AI trả lời, có thể chưa chính xác. Việc quan trọng hãy kiểm tra lại với người có chuyên môn.</p></div>`;
  }
  function poster(p) {
    if (p.loai === 'tra_loi') return answerCard(p);
    const [lab, col] = MUC[p.muc]; const map = p.ban_do ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.ban_do) : null;
    return `<div class="ba-poster" style="border:3px solid ${col};border-radius:20px;padding:14px;background:#fff">
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span style="background:${col};color:#fff;border-radius:99px;padding:2px 10px;font-weight:900;font-size:13px;border:2px solid ${L}">${lab}</span><h3 style="margin:0">${esc(p.tieu_de)}</h3></div>
      ${p.tom_tat ? `<p style="margin:8px 0">${esc(p.tom_tat)}</p>` : ''}
      <div style="display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));margin-top:6px">${p.buoc.map((b, i) => `<div style="background:#fff4e6;border-radius:16px;padding:10px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px;align-items:start"><div style="display:grid;justify-items:center;gap:2px"><span style="width:34px;height:34px;border-radius:11px;background:${col};color:#fff;display:grid;place-items:center;font-weight:900;font-size:18px;border:2.5px solid ${L}">${i + 1}</span>${icon(b.icon)}</div><div><b style="display:block;line-height:1.2">${esc(b.ten)}</b><span style="font-size:14px">${esc(b.chi_tiet)}</span></div></div>`).join('')}</div>
      ${p.goi || map ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">${p.goi ? `<a class="btn ${p.muc === 'do' ? 'red' : 'go'}" style="text-decoration:none" href="tel:${p.goi}">Gọi ${p.goi}</a>` : ''}${map ? `<a class="btn" style="text-decoration:none;color:inherit" href="${map}" target="_blank" rel="noopener">Chỉ đường: ${esc(p.ban_do)}</a>` : ''}</div>${p.goi ? `<p style="font-size:13px;color:#6b5243;margin:6px 0 0">Nút gọi không chạy thì bấm số <b>${p.goi}</b> trên điện thoại.</p>` : ''}` : ''}
      ${p.kiem_tra.length ? `<div style="margin-top:10px"><b>Checklist</b>${p.kiem_tra.map(k => `<label style="display:flex;gap:8px;align-items:center;margin-top:4px;font-weight:700"><input type="checkbox" style="width:20px;height:20px">${esc(k)}</label>`).join('')}</div>` : ''}
      ${p.khong_nen.length ? `<div style="margin-top:10px"><b style="color:#d9675f">Không nên</b><ul style="margin:4px 0 0;padding-left:20px">${p.khong_nen.map(k => `<li>${esc(k)}</li>`).join('')}</ul></div>` : ''}
      ${p.cam_nang.length || p.tram ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;align-items:center">${p.cam_nang.map(id => `<span class="chip" style="font-size:13px">Cẩm nang: ${esc(D.games[id].name)}</span>`).join('')}${p.tram ? `<button class="btn" data-tram="${p.tram}" style="min-height:36px;font-size:14px">Luyện tập: ${esc(D.games[p.tram].name)}</button>` : ''}</div>` : ''}
      <p style="font-size:13px;color:#6b5243;margin:10px 0 0">${p.src === 'ai' ? 'AI soạn theo skill @be-adulting, có thể chưa chính xác. ' : 'Poster soạn sẵn. '}Không thay thế nhân viên y tế, cứu hỏa, công an. Nội dung chờ chuyên gia thẩm định.</p></div>`;
  }

  // ---------- khung tra cứu, gắn vào bất kỳ chỗ nào ----------
  function mount(root, opt = {}) {
    let turns = [], ctl = null, busy = false; const uid = Math.random().toString(36).slice(2, 7);
    if (!document.getElementById('ba-fig-css')) { const c = document.createElement('style'); c.id = 'ba-fig-css'; c.textContent = '.ba-fig{margin:10px 0 0;border:3px solid #5a3a2e;border-radius:18px;overflow:hidden;background:#fff8ec;box-shadow:0 4px 0 #5a3a2e}.ba-fig img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover}.ba-fig figcaption{padding:6px 12px;font-size:13px;font-weight:700;color:#6b5243}.ba-fig a{color:#2b6ea9;font-weight:800}.ba-shim{aspect-ratio:4/3;background:linear-gradient(100deg,#f6e7d3 30%,#fff8ec 50%,#f6e7d3 70%) 0 0/300% 100%;animation:bash 1.4s linear infinite}@keyframes bash{to{background-position:-150% 0}}.still .ba-shim{animation:none}'; document.head.appendChild(c); }
    root.innerHTML = `<div class="ba">
      <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px"><div style="width:56px;flex:none">${mochiSvg()}</div><div><div style="font-weight:900;font-size:19px">@be-adulting</div><div style="font-size:14px;color:#6b5243" data-st role="status">Hỏi bất cứ điều gì về sống tự lập. Gặp sự cố thì Mochi soạn Poster 3 bước.</div></div></div>
      <p style="margin:0 0 6px;font-size:15px">Nguy hiểm tính mạng thì gọi ngay:</p><div class="ba-calls" style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px"><a class="btn red" href="tel:115" style="min-height:48px;text-decoration:none">115 Cấp cứu</a><a class="btn red" href="tel:114" style="min-height:48px;text-decoration:none">114 Cứu hỏa</a><a class="btn red" href="tel:113" style="min-height:48px;text-decoration:none">113 Công an</a></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap" data-chips>${(opt.chips || ['Bạn cùng phòng bị ngất', 'Sốt 39 độ lúc nửa đêm', 'Lỡ đưa mã OTP cho người lạ', 'Chủ trọ không trả cọc', 'Va chạm xe nhẹ', 'Bị mất ví và căn cước']).map(c => `<button class="chip" style="min-height:44px;cursor:pointer">${esc(c)}</button>`).join('')}</div>
      <label style="display:block;font-weight:800;margin-top:10px" for="ba-i-${uid}">Bạn muốn hỏi gì?</label><form style="display:flex;gap:8px;margin:6px 0 10px" data-f><input id="ba-i-${uid}" data-i maxlength="300" placeholder="${esc(opt.placeholder || 'Ví dụ: bạn mình đau bụng dữ dội bên phải')}" style="flex:1;min-width:0;min-height:48px;border-radius:14px;border:3px solid ${L};padding:0 12px;font:700 16px Baloo2,sans-serif"><button class="btn go" data-go>Hỏi</button><button type="button" class="btn" data-stop hidden>Dừng</button></form>
      ${!getSample() && gemini ? '<p style="margin:-4px 0 10px;font-size:13px;color:#6b5243">Câu hỏi được gửi tới Google Gemini qua máy chủ của nhóm để trả lời, không được lưu lại. Đừng ghi họ tên, số điện thoại, địa chỉ hay mật khẩu.</p>' : ''}
      <div data-thread style="display:grid;gap:10px" aria-live="polite"></div></div>`;
    const $ = s => root.querySelector(s), st = $('[data-st]'), thread = $('[data-thread]');
    root.querySelectorAll('[data-chips] button').forEach(b => b.onclick = () => { $('[data-i]').value = b.textContent; ask(b.textContent); });
    $('[data-f]').onsubmit = e => { e.preventDefault(); const q = $('[data-i]').value.trim(); if (q) ask(q); };
    $('[data-stop]').onclick = () => ctl && ctl.abort();
    function bubble(q) { const d = document.createElement('div'); d.style.cssText = `justify-self:end;background:#e6f4ff;border:2.5px solid ${L};border-radius:16px 16px 4px 16px;padding:6px 12px;font-weight:800;max-width:90%`; d.textContent = q; thread.appendChild(d); }
    function show(p) {
      const d = document.createElement('div'); d.innerHTML = poster(p); thread.appendChild(d);
      d.querySelectorAll('[data-tram]').forEach(b => b.onclick = () => { if (unlocked(b.dataset.tram)) openGame(b.dataset.tram); else b.textContent = 'Trạm này đang khóa, đi tiếp lộ trình để mở'; });
      if (p.hoi_them) { const h = document.createElement('button'); h.className = 'chip'; h.style.cssText = 'justify-self:start;min-height:44px;cursor:pointer;background:#fff8ec'; h.textContent = 'Mochi hỏi: ' + p.hoi_them; h.onclick = () => $('[data-i]').focus(); thread.appendChild(h); }
      d.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      log('tra_cuu', { muc: p.muc, src: p.src, tram: p.tram, ctx: opt.ctxGame || null }); // không lưu câu hỏi để bảo vệ riêng tư
      return d;
    }
    // Vẽ minh họa (chỉ khi AI có khả năng vẽ, không vẽ cho poster đỏ để người dùng tập trung làm theo các bước)
    async function illustrate(p, card, sample) {
      if (!sample || !sample.image || CFG.images === false || p.muc === 'do' || !card) return;
      const scene = p.hinh || `Mochi the cat calmly handling this everyday situation: ${p.tieu_de}`;
      const fig = document.createElement('figure'); fig.className = 'ba-fig'; fig.innerHTML = '<div class="ba-shim" role="img" aria-label="Mochi đang vẽ minh họa"></div><figcaption>Mochi đang vẽ minh họa...</figcaption>';
      card.appendChild(fig);
      try {
        const r = await sample.image(scene);
        const src = `data:${r.mime || 'image/png'};base64,${r.data}`;
        fig.innerHTML = `<img src="${src}" alt="Minh họa: ${esc(p.tieu_de || 'tình huống')}" loading="lazy"><figcaption>Minh họa do AI vẽ · <a href="${src}" download="be-adulting-minh-hoa.png">Tải ảnh</a></figcaption>`;
        log('ve_minh_hoa', { ok: 1 });
      } catch (e) {
        fig.innerHTML = `<figcaption>${e && e.code === 'rate_limited' ? 'Mochi vẽ hơi nhiều rồi, lát nữa thử lại nhé.' : 'Chưa vẽ được minh họa lúc này.'}</figcaption>`;
        log('ve_minh_hoa', { ok: 0, err: (e && e.code) || 'x' });
      }
    }
    async function ask(q) {
      if (busy) return; $('[data-i]').value = ''; bubble(q);
      if (selfHarm(q)) { show(selfHarmPoster()); return; }
      const red = redFlag(q);
      const sample = getSample() || gemini;
      if (red) { const pre = offlinePoster(q, red); show(pre); if (!sample) return; }
      if (!sample) { const p = offlinePoster(q, null); if (p) show(p); else showTips(q); st.textContent = 'Trang này chưa bật AI nên chỉ trả lời được các tình huống có sẵn trong Cẩm nang. Nhóm cần gắn máy chủ Gemini (xem server/gemini-proxy/HUONG-DAN.md).'; return; }
      const hits = search(q, 6, opt.ctxGame);
      const ctxText = `${SKILL}\n\n## Cẩm nang liên quan (chỉ dẫn id này trong "cam_nang")\n${hits.map(h => `- [${h.id}] ${h.t}`).join('\n') || '- (không có đoạn khớp)'}\n\n## Trạm luyện tập có thể gợi ý trong "tram"\n${ORDER.map(id => `${id}: ${D.games[id].name}`).join('; ')}\n${opt.ctxGame ? `\nNgười dùng đang ở trạm: ${D.games[opt.ctxGame].name}.` : ''}${red ? '\nHệ thống đã phát hiện dấu hiệu nguy hiểm: muc phải là "do".' : ''}\n\nChọn kiểu trả lời theo mục 0, rồi chỉ trả lời bằng một đối tượng JSON đúng khuôn ở mục 5. Câu hỏi hoặc tình huống của người dùng:\n"""${q.slice(0, 300)}"""`;
      const msgs = turns.length ? [...turns, { role: 'user', content: `Người dùng nói thêm: """${q.slice(0, 300)}""". Trả lời bằng JSON đúng khuôn ở mục 5 (poster hoặc tra_loi).${red ? ' muc phải là "do".' : ''}` }] : [{ role: 'user', content: ctxText }];
      busy = true; ctl = new AbortController(); $('[data-stop]').hidden = false; $('[data-go]').disabled = true; st.textContent = 'Mochi đang soạn Poster...';
      const wait = document.createElement('div'); wait.style.cssText = 'color:#6b5243;font-weight:800'; wait.textContent = red ? 'Trong lúc chờ, hãy làm theo poster đỏ ở trên.' : 'Đang soạn...'; thread.appendChild(wait);
      try {
        const j = await sample.json(msgs, { modelTier: 'quick', cache: false, signal: ctl.signal });
        const p = clean(j, red); p.hinh = String((j && j.hinh) || '').slice(0, 280); wait.remove(); const card = show(p); illustrate(p, card, sample);
        const hist = [...msgs, { role: 'assistant', content: JSON.stringify(j) }];
        turns = hist.length > 7 ? [hist[0], ...hist.slice(-6)] : hist; // giữ lượt hướng dẫn đầu + 3 lượt gần nhất
        st.textContent = 'Có thể hỏi tiếp để Mochi cập nhật poster.';
      } catch (e) {
        wait.remove();
        if (e && e.code === 'cancelled') st.textContent = 'Đã dừng.';
        else if (e && (e.code === 'not_granted' || e.code === 'sampling_disabled')) { st.textContent = 'AI chưa được cho phép. Đang dùng poster soạn sẵn.'; if (!red) { const p = offlinePoster(q, null); p ? show(p) : showTips(q); } }
        else if (e && e.code === 'rate_limited') st.textContent = 'AI đang quá tải, thử lại sau ít phút. Khẩn cấp hãy gọi 115.';
        else if (!red) {
          try { const w2 = document.createElement('div'); w2.style.cssText = 'color:#6b5243;font-weight:800'; w2.textContent = 'Đang soạn lại...'; thread.appendChild(w2);
            const r = await sample(`${SKILL}\n\nTrả lời bằng văn bản thường, tiếng Việt, 2–6 câu, không JSON, theo luật an toàn ở mục 3. Câu hỏi:\n"""${q.slice(0, 300)}"""`, { modelTier: 'quick', cache: false, signal: ctl.signal });
            w2.remove(); show({ loai: 'tra_loi', muc: 'xanh', tieu_de: 'Mochi trả lời', tra_loi: String(r.text || '').slice(0, 1200), y_chinh: [], hoi_them: null, cam_nang: [], tram: null, src: 'ai' }); st.textContent = 'Có thể hỏi tiếp.';
          } catch (e2) { st.textContent = 'AI chưa trả lời được, thử hỏi lại sau ít phút. Đây là phần tìm thấy trong Cẩm nang.'; const p = offlinePoster(q, null); p ? show(p) : showTips(q); }
        } else st.textContent = 'AI chưa trả lời được. Làm theo poster đỏ ở trên.';
      }
      busy = false; $('[data-stop]').hidden = true; $('[data-go]').disabled = false;
    }
    function showTips(q) {
      const hits = search(q, 5, opt.ctxGame); const d = document.createElement('div');
      d.innerHTML = hits.length ? `<div class="card" style="padding:12px"><b>Tìm thấy trong Cẩm nang</b><ul style="margin:6px 0 0;padding-left:20px">${hits.map(h => `<li><b>${esc(D.games[h.id].name)}:</b> ${esc(h.t)}</li>`).join('')}</ul></div>` : `<div class="card" style="padding:12px">Chưa có hướng dẫn cho tình huống này. Nguy hiểm thì gọi 115 (cấp cứu), 114 (cứu hỏa), 113 (công an); hoặc nhờ phòng công tác sinh viên của trường.</div>`;
      thread.appendChild(d); log('tra_cuu', { muc: null, src: 'cam_nang', ctx: opt.ctxGame || null });
    }
    if (opt.autofocus && matchMedia('(pointer:fine)').matches) setTimeout(() => { const i = $('[data-i]'); if (i) i.focus({ preventScroll: true }); }, 60);
  }
  return { mount, poster, redFlag, selfHarm, clean, search };
};
})();
