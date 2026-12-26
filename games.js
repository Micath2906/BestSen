// PROTOTYPE - NOT FOR PRODUCTION
// 14 minigame theo tài liệu thiết kế. Không có câu trắc nghiệm lý thuyết: mọi bài là thao tác tay
// (kéo thả, căn thời gian, soi kính lúp, nối đường, tô khối, phản xạ). Sai thì Mèo phản ứng, không Game Over.
window.GAMES = (() => {
const G = {};
const L = '#5a3a2e';
const css = document.createElement('style');
css.textContent = `
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.col2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}@media(max-width:700px){.col2{grid-template-columns:minmax(0,1fr)}}
.box{background:#fffdf8;border:none;border-radius:22px;padding:14px;box-shadow:0 0 0 5px #fff,0 9px 20px rgba(90,58,46,.16)}
.slot{min-height:54px;border:2.5px dashed #d8bfa3;border-radius:16px;padding:6px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:#fbf0e2}
.slot.ok{border-style:solid;border-color:#5fa77a;background:#e6f3e8}
.med{display:grid;gap:6px;justify-items:center;text-align:center}
.grid6{display:grid;gap:3px;position:relative;touch-action:none}
.cell{background:#f6e6d2;border-radius:8px;border:2px dashed #e2cbb0;cursor:pointer}
.it{border:2.5px solid ${L};border-radius:10px;display:grid;place-items:center;font-size:12px;font-weight:900;text-align:center;line-height:1.1;padding:2px;cursor:pointer;z-index:2;color:#3b2a20}
.pan{display:grid;justify-items:center;gap:4px;min-width:0}
.dish{width:100%;min-height:120px;border:2.5px solid ${L};border-top:0;border-radius:0 0 60px 60px;padding:8px;display:flex;flex-wrap:wrap;gap:4px;align-content:flex-start;justify-content:center;transition:transform .5s cubic-bezier(.3,1.6,.5,1)}
.warn{animation:glow 1s infinite}@keyframes glow{50%{box-shadow:0 0 0 7px #d9675faa}}
.doc{position:relative;background:#fffdf4;border:2.5px solid ${L};border-radius:12px;padding:22px 22px 18px;box-shadow:0 0 0 4px #fff,0 9px 20px rgba(90,58,46,.16);overflow:hidden;touch-action:none;user-select:none;cursor:none}
.doc .txt{position:relative;font-size:14px;line-height:1.8;color:#3b2a20}
.doc .txt p{margin:0 0 8px;padding:2px 6px;border-radius:6px;filter:blur(2.6px)}
.doc .txt p.found{filter:none;background:#ffe1e1;box-shadow:inset 4px 0 0 #d9675f}
.doc .txt p.fixed{background:#dcfce7;box-shadow:inset 4px 0 0 #5fa77a;text-decoration:none}
.lens{position:absolute;width:180px;height:180px;border-radius:50%;border:6px solid #8a6440;overflow:hidden;pointer-events:none;box-shadow:0 6px 0 rgba(74,52,40,.5);background:#fffdf4}
.lens.hot{border-color:#d9675f;animation:shake .3s infinite}
.lens .inner{position:absolute;transform-origin:0 0;font-size:14px;line-height:1.8;color:#3b2a20}
.lens .inner p{margin:0 0 8px;padding:2px 6px}
.phone{width:min(330px,100%);margin:0 auto;background:#4b4440;border-radius:36px;padding:14px;box-shadow:0 6px 0 ${L}}
.screen{background:#f4f7ff;border-radius:24px;min-height:420px;padding:14px;display:grid;gap:10px;align-content:start}
.appbtn{display:grid;justify-items:center;gap:4px;font-size:12px;font-weight:800;border:0;background:none}
.appbtn i{width:52px;height:52px;border-radius:16px;display:block;border:2.5px solid ${L}}
.lane{position:relative;height:150px;border-radius:20px;overflow:hidden;border:2.5px solid ${L};background:linear-gradient(#bfe7ff 0 55%,#8a8f99 55% 100%)}
.qte{animation:bob .5s infinite;filter:drop-shadow(0 0 8px #d9675f)}
.tgt{outline:4px dashed #e59a4a;outline-offset:4px;border-radius:20px;animation:wob 1s infinite}
.belt{display:grid;place-items:center;min-height:190px;border-radius:22px;background:repeating-linear-gradient(90deg,#e8d5bc 0 20px,#dfc9ac 20px 40px);border:2.5px solid ${L};padding:14px;overflow:hidden}
.offer{width:min(420px,96%);background:#fff;border:2.5px solid ${L};border-radius:18px;padding:14px;box-shadow:0 0 0 4px #fff,0 9px 20px rgba(90,58,46,.16);transition:transform .35s,opacity .35s;touch-action:none}
.door{border:2.5px solid ${L};border-radius:18px 18px 6px 6px;padding:10px;text-align:center;font-weight:900;min-height:110px;display:grid;align-content:space-between;justify-items:center;background:#fff}
#bus>div>svg{width:100%;height:auto}
.vali-wrap{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:16px;margin-top:10px;align-items:start}@media(max-width:760px){.vali-wrap{grid-template-columns:minmax(0,1fr)}}
.vali-case{position:relative;padding-bottom:6px}
.vali-lid{height:64px;transform-origin:50% 100%;transition:transform .7s cubic-bezier(.5,1.6,.4,1)}.vali-lid svg{width:100%;height:100%;display:block}
.vali-lid.shut{transform:translateY(calc(100% + 4px)) scaleY(-1)}
.vali-body{background:#e59a4a;border:3px solid #5a3a2e;border-radius:18px;padding:12px;box-shadow:0 0 0 5px #fff,0 10px 22px rgba(90,58,46,.18)}
.vgrid{position:relative;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-template-rows:repeat(4,minmax(0,1fr));aspect-ratio:6/4;gap:3px;background:repeating-linear-gradient(45deg,#fbe6cf 0 10px,#f6dcc0 10px 20px);border:2.5px solid #5a3a2e;border-radius:10px;padding:4px;touch-action:none}
.vcell{border:2px dashed #e2c3a0;border-radius:7px;cursor:pointer}
.vit{border:0;background:none;padding:0;cursor:grab;touch-action:none;display:grid;justify-items:center;gap:2px;min-height:44px;color:#4b3328}
.vit svg{width:100%;height:100%;display:block;filter:drop-shadow(0 3px 0 rgba(90,58,46,.25))}
.vit.placed{z-index:2;position:relative}.vit.sel svg{filter:drop-shadow(0 0 0 #fff) drop-shadow(0 0 5px #2f6f99)}
.vit .va{display:block;width:100%}.vit small{font-size:12px;font-weight:800;line-height:1.15;text-align:center}
.vtray{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;min-height:110px;padding:8px;border-radius:14px;background:#fbf0e2;border:2.5px dashed #d8bfa3}
.vghost{position:fixed;z-index:999;pointer-events:none;opacity:.9;transform:rotate(-3deg)}.vghost svg{width:100%;height:100%}
.vprev{border-radius:8px;z-index:1;pointer-events:none}.vprev.ok{background:#5fa77a55;outline:3px solid #3f7f58}.vprev.no{background:#d9675f44;outline:3px solid #b5473f}
.vali-cat{float:right;width:84px;margin:-8px -4px 0 8px;pointer-events:none}
.timer{height:10px;border-radius:6px;background:#f3ebe0;border:2px solid ${L};overflow:hidden}.timer i{display:block;height:100%;background:#e59a4a}
`;
document.head.appendChild(css);
const el = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };
const review = (ok, t, why, noL) => ({ ok, t, why, noL });

// =====================================================================================
// 1. VALI LÊN PHỐ
// =====================================================================================
G.vali = (st, api) => {
  const H = window.HOME;
  const meds = [
    { id: 'para', name: 'Paracetamol', use: 'Hạ sốt, giảm đau' },
    { id: 'ores', name: 'Oresol', use: 'Bù nước, điện giải' },
    { id: 'berb', name: 'Berberin', use: 'Hỗ trợ cầm tiêu chảy' },
    { id: 'povi', name: 'Dung dịch sát khuẩn', use: 'Sát khuẩn vết xước' },
  ];
  const decoy = 'Uống khi bị cảm cho nhanh khỏi (kháng sinh)';
  let wrong1 = 0, filled = 0;
  st.innerHTML = `<div class="sw"><div class="hint">Pha 1 · Giải mã thuốc: kéo (hoặc chạm rồi chạm) từ khóa công dụng vào đúng hộp thuốc.</div>
   <div class="row" style="align-items:flex-start"><div style="width:110px">${api.mochi({ mood: 'idle', size: 110 })}</div><div id="vm" style="flex:1;display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(170px,1fr))"></div></div>
   <div id="vk" class="row" style="margin-top:14px"></div><div id="v2"></div></div>`;
  const d = api.dnd();
  meds.forEach(m => { const c = el(`<div class="box med">${H.med(m.id, 84)}<b>${api.esc(m.name)}</b><div class="slot" style="width:100%;justify-content:center"><span class="small muted">thả công dụng vào đây</span></div></div>`); $('vm', st).appendChild(c);
    d.target(c, (use, tile) => { if (c.dataset.done) return; if (use === m.use) { c.dataset.done = 1; const s = c.querySelector('.slot'); s.classList.add('ok'); s.innerHTML = '<b>' + api.esc(use) + '</b>'; tile.remove(); api.sfx.good(); filled++; if (filled === meds.length) api.later(600, phase2); } else { wrong1++; api.oops(use === decoy ? 'Kháng sinh chỉ dùng khi bác sĩ kê, không tự uống khi cảm!' : 'Chưa đúng thuốc này, đọc kỹ tên nhé!', 'shock'); } }); });
  api.shuffle(meds.map(m => m.use).concat(decoy)).forEach(u => { const t = el(`<div>${api.esc(u)}</div>`); $('vk', st).appendChild(t); d.item(t, u); });

  function phase2() {
    $('vk', st).remove(); $('vm', st).parentElement.remove();
    st.querySelector('.hint').innerHTML = 'Pha 2 · Xếp vali: <b>kéo</b> từng món vào vali (hoặc chạm món rồi chạm ô). Chạm món đã chọn hoặc bấm "Xoay" để đổi chiều. Kéo món ra ngoài vali để lấy ra.';
    const C = 6, R = 4;
    const items = [
      { id: 'thuoc', name: 'Túi thuốc', w: 2, h: 2, need: true },
      { id: 'ao', name: 'Quần áo', w: 3, h: 2, need: true },
      { id: 'nhiet', name: 'Nhiệt kế', w: 2, h: 1, need: true },
      { id: 'giay', name: 'CCCD + thẻ BHYT', w: 2, h: 1, need: true },
      { id: 'sac', name: 'Sạc điện thoại', w: 1, h: 1, need: true },
      { id: 'khau', name: 'Khẩu trang', w: 1, h: 1, need: true },
      { id: 'banchai', name: 'Bàn chải, kem đánh răng', w: 1, h: 2, need: true },
      { id: 'gau', name: 'Gấu bông to', w: 3, h: 3, need: false },
    ];
    items.forEach(i => { i.w0 = i.w; i.h0 = i.h; i.rot = false; });
    let sel = null, tries = 0, moves = 0;
    $('v2', st).innerHTML = `<div class="vali-wrap"><div class="vali-case"><div class="vali-lid" id="vlid">${H.suitcaseLid}</div><div class="vali-body"><div class="vgrid" id="vg" role="grid" aria-label="Vali 6 x 4 ô"></div></div></div>
      <div class="box vali-tray"><div class="vali-cat" id="vcat">${api.mochi({ mood: 'idle', size: 96 })}</div><b>Đồ trên giường</b><p class="small muted" style="margin:2px 0 8px">Đủ 7 món cần thiết, vali chỉ có 24 ô.</p><div id="vt" class="vtray" data-tray="1"></div>
      <div class="row" style="margin-top:12px"><button class="btn" id="vr" disabled>Xoay món đang chọn</button><button class="btn go" id="vgo">Đóng vali</button></div></div></div>`;
    const g = $('vg', st), tray = $('vt', st);
    const occ = (skip) => { const o = Array.from({ length: R }, () => Array(C).fill(null)); items.forEach(it => { if (it.x == null || it === skip) return; for (let y = 0; y < it.h; y++) for (let x = 0; x < it.w; x++) o[it.y + y][it.x + x] = it.id; }); return o; };
    const fits = (it, x, y, w = it.w, h = it.h) => { if (x < 0 || y < 0 || x + w > C || y + h > R) return false; const o = occ(it); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (o[y + j][x + i]) return false; return true; };
    const art = it => H.pack(it.id, it.w0, it.h0, it.rot);
    function draw() {
      g.innerHTML = '';
      for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) { const c = el(`<div class="vcell" data-x="${x}" data-y="${y}" style="grid-column:${x + 1};grid-row:${y + 1}"></div>`); c.onclick = () => { if (sel) { if (fits(sel, x, y)) { sel.x = x; sel.y = y; moves++; api.sfx.tap(); sel = null; draw(); } else api.oops('Món này không vừa chỗ đó. Thử ô khác hoặc xoay món!', 'shock', 1400); } }; g.appendChild(c); }
      items.filter(i => i.x != null).forEach(i => { const b = el(`<button class="vit placed ${sel === i ? 'sel' : ''}" aria-label="${api.esc(i.name)}, đang trong vali" style="grid-column:${i.x + 1}/span ${i.w};grid-row:${i.y + 1}/span ${i.h}">${art(i)}</button>`); bindDrag(b, i); g.appendChild(b); });
      tray.innerHTML = '';
      items.filter(i => i.x == null).forEach(i => { const b = el(`<button class="vit ${sel === i ? 'sel' : ''}" aria-label="${api.esc(i.name)} (${i.w}×${i.h} ô)" style="width:${i.w * 34 + 12}px"><span class="va" style="aspect-ratio:${i.w}/${i.h}">${art(i)}</span><small>${api.esc(i.name)}</small></button>`); bindDrag(b, i); tray.appendChild(b); });
      $('vr', st).disabled = !sel;
      const n = items.filter(i => i.need && i.x != null).length;
      $('vcat', st).innerHTML = api.mochi({ mood: items[7].x != null ? 'shock' : n === 7 ? 'love' : n > 3 ? 'happy' : 'idle', size: 96 });
    }
    function rotate(it) {
      const nw = it.h, nh = it.w;
      if (it.x != null && !fits(it, it.x, it.y, nw, nh)) { api.oops('Xoay ở đây sẽ đè lên món khác. Kéo ra chỗ trống rồi xoay nhé!', 'shock', 1600); return; }
      it.w = nw; it.h = nh; it.rot = !it.rot; api.sfx.tap(); draw();
    }
    $('vr', st).onclick = () => { if (sel) rotate(sel); };
    // Kéo thả bằng con trỏ: bóng món bám theo tay, ô xem trước xanh (vừa) / đỏ (không vừa)
    function bindDrag(b, it) {
      b.addEventListener('pointerdown', e => {
        if (e.button) return; e.preventDefault();
        const r = b.getBoundingClientRect(), gr = g.getBoundingClientRect(), cw = gr.width / C, ch = gr.height / R;
        const gw = it.w * cw, gh = it.h * ch, ox = (e.clientX - r.left) / r.width * gw, oy = (e.clientY - r.top) / r.height * gh;
        let ghost = null, prev = null, moved = false, tx = null, ty = null; const sx = e.clientX, sy = e.clientY;
        const mv = ev => {
          if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) { moved = true; ghost = el(`<div class="vghost" style="width:${gw}px;height:${gh}px">${art(it)}</div>`); document.body.appendChild(ghost); prev = el('<div class="vprev"></div>'); g.appendChild(prev); b.style.opacity = '.3'; }
          if (!moved) return;
          ghost.style.left = ev.clientX - ox + 'px'; ghost.style.top = ev.clientY - oy + 'px';
          const gr2 = g.getBoundingClientRect();
          tx = Math.round((ev.clientX - ox - gr2.left) / cw); ty = Math.round((ev.clientY - oy - gr2.top) / ch);
          const inside = ev.clientX > gr2.left - 20 && ev.clientX < gr2.right + 20 && ev.clientY > gr2.top - 20 && ev.clientY < gr2.bottom + 20;
          if (inside) { const ok = fits(it, tx, ty); prev.hidden = false; prev.className = 'vprev ' + (ok ? 'ok' : 'no'); prev.style.gridColumn = `${Math.max(0, Math.min(C - 1, tx)) + 1}/span ${it.w}`; prev.style.gridRow = `${Math.max(0, Math.min(R - 1, ty)) + 1}/span ${it.h}`; }
          else { prev.hidden = true; tx = ty = null; }
        };
        const up = () => {
          removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
          if (ghost) ghost.remove(); if (prev) prev.remove(); b.style.opacity = '';
          if (!moved) { if (sel === it) { rotate(it); return; } sel = it; api.sfx.tap(); draw(); return; }
          if (tx == null) { if (it.x != null) { it.x = it.y = null; api.sfx.tap(); } sel = null; draw(); return; }
          if (fits(it, tx, ty)) { it.x = tx; it.y = ty; moves++; sel = null; api.sfx.good(); if (it.id === 'gau') api.oops('Gấu bông to chiếm tận 9 ô! Có chắc cần mang không?', 'shock', 1800); }
          else api.oops('Không vừa chỗ này, thử ô khác hoặc xoay món!', 'shock', 1400);
          draw();
        };
        addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
      });
    }
    $('vgo', st).onclick = () => {
      tries++;
      const teddy = items.find(i => i.id === 'gau').x != null, miss = items.filter(i => i.need && i.x == null);
      if (teddy) { api.oops('Gấu bông chiếm hết chỗ, vali không đóng được, Mochi ngã bật ngửa! Để gấu ở nhà nhé.', 'cry', 2600); return; }
      if (miss.length) { api.oops('Còn thiếu: ' + miss.map(m => m.name).join(', '), 'sad', 2200); return; }
      $('vlid', st).classList.add('shut'); api.sfx.win && api.sfx.win(); $('vgo', st).disabled = true;
      api.later(900, () => {
        const s1 = Math.max(0, 1 - wrong1 * .2), s2 = Math.max(0, 1 - (tries - 1) * .25);
        api.done({ score: s1 * .5 + s2 * .5, detail: { wrong1, tries, moves }, review: [
          review(wrong1 === 0, 'Giải mã đúng công dụng 4 loại thuốc', 'Paracetamol hạ sốt giảm đau; Oresol bù nước điện giải; Berberin hỗ trợ cầm tiêu chảy; dung dịch sát khuẩn cho vết xước. Liều dùng: đọc nhãn, hỏi dược sĩ.', wrong1 + ' lần nhầm'),
          review(tries === 1, 'Xếp vali gọn, không mang gấu bông', 'Ưu tiên túi thuốc, giấy tờ, nhiệt kế. Đồ cồng kềnh để ở nhà.', tries - 1 + ' lần làm lại'),
          review(true, 'Không tự dùng kháng sinh khi cảm', 'Kháng sinh không chữa cảm do virus và chỉ dùng khi bác sĩ kê.')] });
      });
    };
    draw();
  }
};
function $(id, root) { return root.querySelector('#' + id); }

// =====================================================================================
// 2. CHIA 3 HŨ TIỀN (gộp vào hệ thống tiền thật của game)
// =====================================================================================
// Bài này dùng chính số tiền chưa chia trong Ví. Nếu Ví đã chia xong, bài chạy ở chế độ luyện tập 5.000.000đ.
G.can_3_hu = (st, api) => {
  api.jarSplit(st, res => api.done(res));
};

// =====================================================================================
// 3. KÍNH LÚP THÁM TỬ HỢP ĐỒNG TRỌ
// =====================================================================================
G.hop_dong = (st, api) => {
  const C = [
    { t: 'Điều 1. Giá thuê phòng: 2.500.000đ/tháng, thanh toán trước ngày 5 hằng tháng.' },
    { t: 'Điều 2. Bên A có quyền điều chỉnh tăng giá thuê từ 20–50% bất kỳ lúc nào, không cần báo trước.', trap: 'Bẫy tăng giá bất ngờ', fix: ['Giá thuê cố định trong 12 tháng; nếu tăng không quá 10% và báo trước 30 ngày.', 'Bên A được tăng giá khi giá thị trường tăng.', 'Bên B chấp nhận mọi mức giá mới.'] },
    { t: 'Điều 3. Tiền cọc bằng 1 tháng tiền thuê.' },
    { t: 'Điều 4. Bên B mất 100% tiền cọc nếu chuyển đi trước hạn, dù đã báo trước 2 tháng.', trap: 'Bẫy tịch thu tiền cọc', fix: ['Hoàn 100% tiền cọc nếu Bên B báo trước 30 ngày khi chấm dứt hợp đồng.', 'Hoàn 50% tiền cọc.', 'Bên B mất cọc nếu không tìm được người thay.'] },
    { t: 'Điều 5. Giá điện 6.500đ/kWh, nước 60.000đ/m³, chưa gồm phí hao hụt 100.000đ/tháng.', trap: 'Bẫy giá điện nước "cắt cổ"', fix: ['Điện nước tính theo công tơ riêng, đơn giá không cao hơn giá bán lẻ nhà nước, ghi rõ con số.', 'Điện nước khoán 500.000đ/tháng.', 'Giá điện do Bên A báo từng tháng.'] },
    { t: 'Điều 6. Bên A bàn giao phòng kèm biên bản tình trạng đồ đạc, mỗi bên giữ một bản.' },
    { t: 'Điều 7. Bên B không được đăng ký tạm trú tại địa chỉ này.', trap: 'Bẫy cấm tạm trú', fix: ['Bên A cung cấp giấy tờ và tạo điều kiện để Bên B đăng ký tạm trú.', 'Bên B tự lo tạm trú ở nơi khác.', 'Bên B đăng ký tạm trú phải trả thêm phí.'] },
    { t: 'Điều 8. Bên nào muốn chấm dứt hợp đồng phải thông báo trước 30 ngày.' },
  ];
  let found = 0, fixedFirst = 0, wrongFix = 0, scratchMiss = 0;
  st.innerHTML = `<div class="sw"><div class="hint">Rê kính lúp (chuột hoặc ngón tay) lên hợp đồng mờ. Kính rung đỏ là có bẫy: <b>chạm hai lần</b> (hoặc bấm "Cào!") để Mochi cào bóc bẫy, rồi chọn câu sửa đúng. Tìm đủ 4 bẫy rồi mới ký!</div>
   <div class="row" style="justify-content:space-between;margin-bottom:8px"><span class="chip" id="hf">Bẫy đã bóc: 0/4</span><div class="row"><button class="btn" id="hu">Dòng trên</button><button class="btn" id="hd">Dòng dưới</button><button class="btn red" id="hc">Cào!</button></div></div>
   <div class="col2"><div class="doc" id="doc"><h2 style="text-align:center;margin-bottom:10px;font-size:18px">HỢP ĐỒNG THUÊ PHÒNG TRỌ</h2><div class="txt" id="dt">${C.map((c, i) => `<p data-i="${i}">${api.esc(c.t)}</p>`).join('')}</div><div class="lens" id="lens"><div class="inner" id="li"></div></div></div>
   <div><div class="box" id="hp" style="min-height:200px"><div class="row"><div style="width:90px">${api.mochi({ size: 90, wear: { face: 'kinh_lup' } })}</div><p style="flex:1;margin:0">Mochi thám tử đang chờ. Soi kỹ từng dòng nhé!</p></div></div><button class="btn go" id="sign" style="width:100%;margin-top:12px">Ký hợp đồng</button></div></div>
   <p class="small muted">Hợp đồng mẫu để luyện tập. Nội dung pháp lý cần chuyên gia thẩm định.</p></div>`;
  const doc = $('doc', st), lens = $('lens', st), li = $('li', st), dt = $('dt', st), Z = 1.7, R = 90;
  let lx = 0, ly = 0, line = 0;
  function sync() { li.innerHTML = dt.innerHTML; li.style.width = dt.offsetWidth + 'px'; li.querySelectorAll('p').forEach(p => { p.style.filter = 'none'; }); }
  function move(x, y) {
    lx = x; ly = y; lens.style.left = (x - R) + 'px'; lens.style.top = (y - R) + 'px';
    li.style.left = (-(x - dt.offsetLeft) * Z + R - 6) + 'px'; li.style.top = (-(y - dt.offsetTop) * Z + R - 6) + 'px'; li.style.transform = `scale(${Z})`;
    lens.classList.toggle('hot', !!hot());
  }
  function hot() { const ps = [...dt.querySelectorAll('p')]; for (const p of ps) { const i = +p.dataset.i; if (!C[i].trap || p.classList.contains('found')) continue; const y0 = dt.offsetTop + p.offsetTop, y1 = y0 + p.offsetHeight; if (ly >= y0 - 6 && ly <= y1 + 6) return p; } return null; }
  doc.addEventListener('pointermove', e => { const r = doc.getBoundingClientRect(); move(e.clientX - r.left, e.clientY - r.top); });
  doc.addEventListener('pointerdown', e => { const r = doc.getBoundingClientRect(); move(e.clientX - r.left, e.clientY - r.top); });
  let lastTap = 0; doc.addEventListener('pointerup', () => { const n = performance.now(); if (n - lastTap < 350) scratch(); lastTap = n; });
  const goLine = k => { const ps = dt.querySelectorAll('p'); line = Math.max(0, Math.min(ps.length - 1, line + k)); const p = ps[line]; move(Math.min(doc.offsetWidth - 40, dt.offsetLeft + 120), dt.offsetTop + p.offsetTop + p.offsetHeight / 2); };
  $('hu', st).onclick = () => goLine(-1); $('hd', st).onclick = () => goLine(1); $('hc', st).onclick = () => scratch();
  function scratch() {
    const p = hot(); if (!p) { scratchMiss++; api.oops('Dòng này bình thường mà, Mochi cào nhầm giấy rồi!', 'shock', 1300); return; }
    const c = C[+p.dataset.i]; p.classList.add('found'); found++; api.sfx.whoosh(); sync(); $('hf', st).textContent = `Bẫy đã bóc: ${found}/4`;
    let first = true; const opts = api.shuffle(c.fix.map((f, k) => ({ f, ok: k === 0 })));
    $('hp', st).innerHTML = `<div style="display:grid;gap:8px"><b style="color:#d9675f">${api.esc(c.trap)}</b><div style="background:#ffe1e1;border-radius:12px;padding:8px 10px">${api.esc(c.t)}</div><b>Chọn điều khoản sửa đổi đúng:</b>${opts.map((o, k) => `<button class="btn" data-k="${k}" style="justify-content:flex-start;text-align:left;min-height:52px;font-size:15px">${api.esc(o.f)}</button>`).join('')}</div>`;
    $('hp', st).querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const o = opts[+b.dataset.k]; if (o.ok) { if (first) fixedFirst++; p.classList.add('fixed'); p.textContent = c.t.split('.')[0] + '. ' + o.f; sync(); api.sfx.good(); $('hp', st).innerHTML = `<div class="row"><div style="width:80px">${api.mochi({ mood: 'happy', size: 80, wear: { face: 'kinh_lup' } })}</div><p style="flex:1;margin:0"><b>Đã gạch bỏ bẫy!</b> ${found < 4 ? 'Còn ' + (4 - found) + ' bẫy nữa.' : 'Đủ 4 bẫy, ký được rồi!'}</p></div>`; } else { first = false; wrongFix++; api.oops('Câu này vẫn bất lợi cho người thuê, chọn lại nhé!', 'shock', 1500); } });
  }
  $('sign', st).onclick = () => {
    const fixed = dt.querySelectorAll('p.fixed').length;
    const fin = () => api.done({ score: Math.max(0, found / 4 * .5 + fixedFirst / 4 * .5 - scratchMiss * .03), detail: { found, fixedFirst, wrongFix, scratchMiss }, review: C.filter(c => c.trap).map(c => review(dt.querySelector(`p[data-i="${C.indexOf(c)}"]`).classList.contains('fixed'), c.trap, 'Sửa thành: ' + c.fix[0], 'Bỏ sót')) });
    if (fixed < 4) { api.oops('Mochi hí hửng dọn vào... 3 giây sau chủ nhà treo bảng "Tăng giá điện 8k/độ" và dọa đuổi. Mochi ôm vali ngồi dưới mưa!', 'cry', 3200); api.later(3300, fin); }
    else { api.yay('Hợp đồng sạch bẫy, ký thôi!'); fin(); }
  };
  api.later(60, () => { sync(); goLine(0); });
};

// =====================================================================================
// 4. KHAI BÁO CƯ TRÚ VNeID
// =====================================================================================
G.vneid = (st, api) => {
  const steps = ['Đăng nhập VNeID, chọn Khai báo tạm trú', 'Nhập căn cước chủ nhà và địa chỉ chỗ ở', 'Tải ảnh hợp đồng thuê nhà', 'Nộp hồ sơ và lưu mã hồ sơ'];
  let orderWrong = 0, actWrong = 0;
  st.innerHTML = `<div class="sw"><div class="hint">Bước 1: kéo 4 thẻ vào đúng thứ tự. Bước 2: tự tay làm trên điện thoại.</div><div class="col2"><div><div id="slots" style="display:grid;gap:8px"></div><div id="pool" class="row" style="margin-top:12px"></div><button class="btn go" id="chk" style="margin-top:12px">Kiểm tra thứ tự</button></div>
   <div class="box"><b>Hồ sơ của bạn</b><div style="display:grid;gap:4px;margin-top:6px;font-size:15px"><span>Chủ nhà: <b>Trần Thị Bông</b></span><span>Căn cước chủ nhà: <b>079 *** *** 186</b></span><span>Địa chỉ: <b>12/3 Đường Số 5, P. Linh Trung</b></span><span class="small muted">Thông tin hư cấu để luyện tập.</span></div><div style="width:100px;margin-top:8px">${api.mochi({ size: 100 })}</div></div></div><div id="ph" style="margin-top:14px"></div></div>`;
  const d = api.dnd(); const put = [null, null, null, null]; const ORD = api.shuffle([0, 1, 2, 3]);
  steps.forEach((s, i) => { const sl = el(`<div class="slot"><b style="width:28px">${i + 1}.</b></div>`); $('slots', st).appendChild(sl); d.target(sl, (k, tile) => { const old = put.indexOf(k); if (old >= 0) put[old] = null; put[i] = k; drawSlots(); }); });
  const pool = $('pool', st); d.target(pool, k => { const o = put.indexOf(k); if (o >= 0) put[o] = null; drawSlots(); });
  function drawSlots() { const sl = $('slots', st).children; [...sl].forEach((s, i) => { s.querySelectorAll('.tile').forEach(t => t.remove()); s.classList.remove('ok'); }); pool.innerHTML = '';
    ORD.forEach(k => { const t = el(`<div>${api.esc(steps[k])}</div>`); d.item(t, k); const at = put.indexOf(k); (at >= 0 ? sl[at] : pool).appendChild(t); }); }
  drawSlots();
  $('chk', st).onclick = () => { if (put.some(x => x === null)) { api.yay('Xếp đủ 4 thẻ trước nhé'); return; } if (put.every((k, i) => k === i)) { [...$('slots', st).children].forEach(s => s.classList.add('ok')); api.sfx.good(); $('chk', st).remove(); phone(); } else { orderWrong++; api.oops('Thứ tự chưa đúng: phải đăng nhập trước, nộp hồ sơ sau cùng!', 'shock'); } };
  function phone() {
    const box = $('ph', st); let saved = false;
    const scr = (h) => { box.innerHTML = `<div class="phone"><div class="screen">${h}</div></div>`; };
    const bad = (t) => { actWrong++; api.oops(t, 'shock', 1600); };
    scr(`<b style="text-align:center">VNeID</b><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${[['Ví giấy tờ', '#9ad0f5'], ['Thủ tục hành chính', '#e59a4a'], ['Thông báo', '#c7a4ff'], ['Định danh', '#8fe3c7'], ['Tố giác', '#f0a3a8'], ['Cài đặt', '#ddd']].map(([n, c], i) => `<button class="appbtn" data-a="${i}"><i style="background:${c}"></i>${n}</button>`).join('')}</div>`);
    box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { if (b.dataset.a !== '1') return bad('Khai báo tạm trú nằm trong mục Thủ tục hành chính.'); api.sfx.tap(); menu(); });
    function menu() { scr(`<b>Thủ tục hành chính</b>${['Đăng ký thường trú', 'Khai báo tạm trú', 'Thông báo lưu trú', 'Tách hộ'].map((n, i) => `<button class="btn" data-m="${i}" style="justify-content:flex-start">${n}</button>`).join('')}`); box.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { if (b.dataset.m !== '1') return bad('Sinh viên ở trọ cần Khai báo tạm trú.'); api.sfx.tap(); form(); }); }
    function form() { scr(`<b>Khai báo tạm trú</b><label class="small">Căn cước chủ nhà</label><div class="row">${['079 *** *** 186', '079 *** *** 168', '001 *** *** 186'].map(v => `<button class="btn" data-c="${v}" style="min-height:38px;font-size:14px;padding:4px 8px">${v}</button>`).join('')}</div><label class="small">Địa chỉ chỗ ở</label><div class="row">${['12/3 Đường Số 5, P. Linh Trung', 'Quê nhà ở Nghệ An'].map(v => `<button class="btn" data-d="${v}" style="min-height:38px;font-size:14px;padding:4px 8px">${v}</button>`).join('')}</div><button class="btn go" id="fn">Tiếp tục</button>`);
      let cc = null, ad = null; box.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (b.dataset.c !== '079 *** *** 186') { bad('Sai số căn cước chủ nhà, đối chiếu lại hồ sơ!'); return; } cc = 1; b.classList.add('green'); });
      box.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { if (!b.dataset.d.startsWith('12/3')) { bad('Tạm trú là địa chỉ nơi đang ở trọ, không phải quê.'); return; } ad = 1; b.classList.add('green'); });
      $('fn', box).onclick = () => { if (!cc || !ad) return bad('Điền đủ căn cước chủ nhà và địa chỉ đã.'); upload(); }; }
    function upload() { const th = [['Ảnh hợp đồng thuê nhà', `<rect x="10" y="6" width="40" height="52" rx="4" fill="#fffdf4" stroke="${L}" stroke-width="3"/><path d="M16 18h28M16 26h28M16 34h20" stroke="${L}" stroke-width="2.5"/>`], ['Ảnh selfie', `<circle cx="30" cy="26" r="12" fill="#ffd0a0" stroke="${L}" stroke-width="3"/><path d="M12 58 q18 -22 36 0" fill="#9ad0f5" stroke="${L}" stroke-width="3"/>`], ['Ảnh Mochi', `<circle cx="30" cy="32" r="16" fill="#f6a65c" stroke="${L}" stroke-width="3"/><path d="M18 22 l2 -12 l8 8 M42 22 l-2 -12 l-8 8" fill="#f6a65c" stroke="${L}" stroke-width="3"/>`]];
      scr(`<b>Tải giấy tờ chứng minh chỗ ở</b><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${api.shuffle(th.map((t, i) => [t, i])).map(([t, i]) => `<button class="box" data-u="${i}" style="padding:6px;display:grid;justify-items:center;font-size:12px"><svg viewBox="0 0 60 64" width="54">${t[1]}</svg>${t[0]}</button>`).join('')}</div>`);
      box.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { if (b.dataset.u !== '0') return bad('Cần ảnh hợp đồng thuê nhà (giấy tờ chứng minh chỗ ở)!'); api.sfx.tap(); submit(); }); }
    function submit() { scr(`<b>Xác nhận</b><p class="small" style="margin:0">Kiểm tra thông tin rồi nộp hồ sơ.</p><button class="btn go" id="np">Nộp hồ sơ</button>`); $('np', box).onclick = () => { api.sfx.good(); scr(`<b>Nộp thành công!</b><div class="box" style="text-align:center">Mã hồ sơ<br><b style="font-size:22px">G01.TT-2612-0457</b></div><button class="btn blue" id="sv">Lưu mã hồ sơ</button><button class="btn go" id="dn">Xong</button>`);
      $('sv', box).onclick = () => { saved = true; api.sfx.coin(); $('sv', box).textContent = 'Đã lưu mã'; $('sv', box).disabled = true; };
      $('dn', box).onclick = () => { if (!saved) return bad('Chưa lưu mã hồ sơ! Mất mã sẽ khó tra cứu tiến độ.'); end(); }; }; }
  }
  function end() { api.done({ score: Math.max(0, 1 - orderWrong * .15 - actWrong * .1), detail: { orderWrong, actWrong }, review: [
    review(orderWrong === 0, 'Thứ tự 4 bước khai báo tạm trú', steps.join(' → '), orderWrong + ' lần sai thứ tự'),
    review(actWrong === 0, 'Thao tác trên VNeID không nhầm', 'Thủ tục hành chính → Khai báo tạm trú → căn cước chủ nhà + địa chỉ trọ → ảnh hợp đồng → nộp → lưu mã.', actWrong + ' lần nhầm'),
    review(true, 'Cần tài khoản định danh điện tử mức 2', 'Kích hoạt mức 2 tại công an phường nếu chưa có.')] }); }
};

// =====================================================================================
// 5. BIỂU ĐỒ 24 GIỜ
// =====================================================================================
G.gio_24 = (st, api) => {
  const B = [{ id: 'ngu', name: 'Ngủ', col: '#7a8bd6' }, { id: 'hoc', name: 'Học trên lớp', col: '#e59a4a' }, { id: 'lam', name: 'Làm thêm', col: '#ef6f6f' }, { id: 'tu', name: 'Tự học', col: '#5b9cc2' }, { id: 'an', name: 'Ăn uống', col: '#ffb36b' }, { id: 'vd', name: 'Vận động/thư giãn', col: '#5fa77a' }, { id: 'di', name: 'Di chuyển', col: '#c9a8dd' }];
  const CLASS = [7, 8, 9, 10, 13, 14];
  const h = Array(24).fill(null); CLASS.forEach(i => h[i] = 'hoc');
  let brush = 'ngu', tries = 0;
  st.innerHTML = `<div class="sw"><div class="hint">Lịch học cố định: <b>7h–11h</b> và <b>13h–15h</b> (đã tô sẵn, không đổi được). Chọn khối rồi chạm hoặc rê qua các múi giờ để tô, hoặc bấm <b>−</b> / <b>+</b> để bớt, thêm giờ. Cần: làm thêm 4 tiếng, tự học, ăn uống, vận động, di chuyển và ngủ đủ.</div>
   <div class="col2"><div class="box" style="display:grid;place-items:center"><svg id="ring" viewBox="-168 -168 336 336" style="width:min(360px,100%);touch-action:none"></svg></div>
   <div><div id="brs" class="row"></div><div class="box" style="margin-top:12px"><b>Năng lượng dự kiến của Mochi</b><div class="timer" style="height:18px;margin:8px 0"><i id="en" style="background:#5fa77a"></i></div><div id="cnt" class="small"></div></div><div class="row" style="margin-top:12px;justify-content:space-between"><div style="width:90px" id="gc">${api.mochi({ size: 90 })}</div><button class="btn go" id="sim">Chạy thử một ngày</button></div></div></div></div>`;
  const ring = $('ring', st);
  function seg(i) { const a0 = (i / 24) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / 24) * Math.PI * 2 - Math.PI / 2, r0 = 70, r1 = 140, p = (r, a) => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; return `M${p(r0, a0)} L${p(r1, a0)} A${r1} ${r1} 0 0 1 ${p(r1, a1)} L${p(r0, a1)} A${r0} ${r0} 0 0 0 ${p(r0, a0)}Z`; }
  function draw() {
    ring.innerHTML = h.map((b, i) => { const c = b ? B.find(x => x.id === b).col : '#f3ebe0'; const a = ((i + .5) / 24) * Math.PI * 2 - Math.PI / 2; return `<path d="${seg(i)}" data-h="${i}" fill="${c}" stroke="${L}" stroke-width="2"/>${i % 3 === 0 ? `<text x="${(152 * Math.cos(a - .13)).toFixed(0)}" y="${(152 * Math.sin(a - .13) + 4).toFixed(0)}" font-size="11" font-weight="800" text-anchor="middle" fill="${L}">${i}h</text>` : ''}${CLASS.includes(i) && b !== 'hoc' ? `<circle cx="${(105 * Math.cos(a)).toFixed(0)}" cy="${(105 * Math.sin(a)).toFixed(0)}" r="5" fill="#d9675f"/>` : ''}`; }).join('') + `<circle r="66" fill="#fff" stroke="${L}" stroke-width="3"/><text y="6" font-size="20" font-weight="900" text-anchor="middle" fill="${L}">24 giờ</text>`;
    $('brs', st).innerHTML = B.filter(b => b.id !== 'hoc').map(b => `<button class="btn" data-b="${b.id}" style="min-height:44px;background:${brush === b.id ? b.col + '66' : '#fff'};color:inherit;${brush === b.id ? 'outline:3px solid #4b3328;outline-offset:1px' : ''}" aria-pressed="${brush === b.id}"><span style="width:14px;height:14px;border-radius:4px;background:${b.col};border:2px solid ${L}"></span>${b.name}</button>`).join('') + `<button class="btn" data-b="" style="min-height:44px" aria-pressed="${!brush}">Tẩy</button>`;
    $('brs', st).querySelectorAll('[data-b]').forEach(x => x.onclick = () => { brush = x.dataset.b || null; draw(); });
    const c = count(), e = energy(c);
    $('en', st).style.width = e + '%'; $('en', st).style.background = e > 70 ? '#5fa77a' : e > 40 ? '#e59a4a' : '#d9675f';
    // Bảng số giờ: mỗi hoạt động (trừ lịch học cố định) có nút − / + để bớt, thêm 1 giờ
    $('cnt', st).innerHTML = `<div style="display:grid;gap:4px;margin-top:4px">${B.map(b => `<div class="row" style="justify-content:space-between;align-items:center;gap:6px;flex-wrap:nowrap"><span style="display:flex;align-items:center;gap:6px"><span style="width:14px;height:14px;border-radius:4px;background:${b.col};border:2px solid ${L};flex:none"></span>${b.name}</span>${b.id === 'hoc' ? `<b>${c[b.id] || 0}h</b> <span class="muted">(cố định)</span>` : `<span class="row" style="gap:6px;flex-wrap:nowrap"><button class="btn" data-dec="${b.id}" style="min-width:44px;min-height:44px;padding:0" aria-label="Bớt 1 giờ ${b.name}" ${c[b.id] ? '' : 'disabled'}>−</button><b style="min-width:30px;text-align:center" aria-live="polite">${c[b.id] || 0}h</b><button class="btn" data-inc="${b.id}" style="min-width:44px;min-height:44px;padding:0" aria-label="Thêm 1 giờ ${b.name}">+</button></span>`}</div>`).join('')}<div style="text-align:right">Trống: <b>${h.filter(x => !x).length}h</b></div></div>`;
  }
  // + : lấp giờ trống nằm sát khối cùng loại (để khối liền mạch); Ngủ ưu tiên ban đêm; còn lại lấy đầu đoạn giờ trống dài nhất
  function inc(id) {
    const free = h.map((x, i) => x ? -1 : i).filter(i => i >= 0);
    if (!free.length) return api.oops('Hết giờ trống rồi. Bấm − ở hoạt động khác để nhường giờ nhé!', 'shock', 1800);
    const next = free.find(i => h[(i + 23) % 24] === id) ?? free.find(i => h[(i + 1) % 24] === id) ?? (id === 'ngu' ? [23, 22, 0, 21, 1, 2, 3, 4, 5, 6].find(i => !h[i]) : undefined) ?? longestRun(free);
    h[next] = id; api.sfx.tap(); draw();
  }
  function longestRun(free) { let best = free[0], bl = 0; free.filter(i => h[(i + 23) % 24]).forEach(i => { let n = 0; while (n < 24 && !h[(i + n) % 24]) n++; if (n > bl) { bl = n; best = i; } }); return best; }
  // − : bỏ giờ ở cuối một khối cùng loại, trả về giờ trống
  function dec(id) {
    const idx = h.map((x, i) => x === id ? i : -1).filter(i => i >= 0);
    if (!idx.length) return;
    const end = idx.filter(i => h[(i + 1) % 24] !== id).pop() ?? idx.pop();
    h[end] = null; api.sfx.tap(); draw();
  }
  const count = () => h.reduce((a, b) => (b && (a[b] = (a[b] || 0) + 1), a), {});
  function energy(c) { let e = 100; const s = c.ngu || 0; if (s < 7) e -= (7 - s) * 14; if ((c.lam || 0) > 4) e -= ((c.lam || 0) - 4) * 10; if (!c.vd) e -= 10; if ((c.an || 0) < 2) e -= 12; return Math.max(5, Math.min(100, e)); }
  let painting = false;
  ring.addEventListener('pointerdown', e => { painting = true; paint(e, true); });
  ring.addEventListener('pointermove', e => { if (painting) paint(e); });
  const pu = () => painting = false; addEventListener('pointerup', pu); api.onCleanup(() => removeEventListener('pointerup', pu));
  function paint(e, tap) { const t = document.elementFromPoint(e.clientX, e.clientY); if (!t || t.dataset.h == null) return; const i = +t.dataset.h;
    // Giờ học trên lớp là lịch cố định: không tô, không tẩy đè được (chỉ nhắc khi chạm, rê qua thì bỏ qua)
    if (CLASS.includes(i)) { if (tap) api.oops('Đây là giờ học cố định trên lớp, không tô đè được. Hãy tô vào giờ trống nhé!', 'shock', 1600); return; } if (h[i] === brush) return; h[i] = brush; api.sfx.tap(); draw(); }
  $('cnt', st).addEventListener('click', e => { const t = e.target.closest('[data-inc],[data-dec]'); if (!t) return; t.dataset.inc ? inc(t.dataset.inc) : dec(t.dataset.dec);
    const again = $('cnt', st).querySelector(`[data-${t.dataset.inc ? 'inc' : 'dec'}="${t.dataset.inc || t.dataset.dec}"]`); if (again && !again.disabled) again.focus(); });
  draw();
  $('sim', st).onclick = () => {
    const c = count(), over = CLASS.filter(i => h[i] === 'lam').length, empty = h.filter(x => !x).length;
    // Chưa tô kín chỉ là nhắc nhở, không tính là một lần thử (không trừ điểm)
    if (empty) return api.oops(`Còn ${empty} giờ chưa tô. Tô kín vòng tròn nhé!`, 'shock', 1600);
    tries++;
    if ((c.ngu || 0) < 5) { $('gc', st).innerHTML = api.mochi({ mood: 'sleep', size: 90 }); return api.oops('Ngủ dưới 5 tiếng: Mochi gục luôn trên bàn học!', 'sleep', 2400); }
    if (over) return api.oops('Ca làm thêm đè lên giờ học trên lớp rồi!', 'cry', 2200);
    const req = [['Ngủ 7–9 tiếng', (c.ngu || 0) >= 7 && (c.ngu || 0) <= 9, 'Ngủ đủ giúp nhớ bài và có năng lượng.'], ['Làm thêm đúng 4 tiếng', (c.lam || 0) === 4, 'Đủ thu nhập mà không quá sức.'], ['Tự học ít nhất 2 tiếng', (c.tu || 0) >= 2, 'Ôn bài ngoài giờ lên lớp.'], ['Ăn uống ít nhất 2 tiếng', (c.an || 0) >= 2, 'Ba bữa đều đặn.'], ['Có vận động/thư giãn', (c.vd || 0) >= 1, 'Giảm căng thẳng.'], ['Có thời gian di chuyển', (c.di || 0) >= 1, 'Đi học, đi làm cũng tốn thời gian.'], ['Giữ đủ lịch học', CLASS.every(i => h[i] === 'hoc'), 'Không bỏ tiết trên lớp.']];
    const ok = req.filter(r => r[1]).length;
    api.done({ score: Math.max(0, ok / req.length - (tries - 1) * .05), detail: { c, tries }, review: req.map(r => review(r[1], r[0], r[2])) });
  };
};

// =====================================================================================
// 6. THỔ ĐỊA LẬP ROUTE
// =====================================================================================
G.lap_route = (st, api) => {
  const N = {
    ktx: [70, 330, 'KTX Khu B'], A: [190, 340, 'Trạm về trung tâm'], B: [70, 215, 'Trạm ngược chiều', 'r'], bd: [70, 80, 'Bình Dương'],
    st: [200, 240, 'Ga Suối Tiên', 'l'], td: [300, 190, 'Ga Thủ Đức', 'b'], cho: [330, 330, 'Chợ Thủ Đức'], tdn: [410, 130, 'Ga Thảo Điền'],
    hx: [470, 290, 'Hàng Xanh'], bs: [500, 60, 'Ga Ba Son'], bt: [585, 215, 'Ga Bến Thành', 'b'], dh: [600, 70, 'Trường ĐH'],
  };
  // Màn hẹp: xoay bản đồ thành dọc (đi từ dưới lên) để thấy trọn điểm đầu và điểm đến, không phải kéo ngang
  const tall = st.clientWidth < 600, flip = (x, y) => tall ? [y, 640 - x] : [x, y];
  if (tall) { const pos = { ktx: 'b', B: 'b', bd: 'b', A: 'b', st: 'b', td: 'l', cho: 'l', tdn: 'l', hx: 'r', bs: 'r', bt: 'r', dh: 'a' }; Object.keys(N).forEach(k => { const [x, y, n] = N[k]; N[k] = [...flip(x, y), n, pos[k]]; }); }
  const E = [['ktx', 'A', 'đi bộ', 3], ['ktx', 'B', 'đi bộ', 3], ['B', 'bd', 'bus ngược chiều', 25, 'wrong'], ['A', 'st', 'bus 53', 6], ['A', 'cho', 'bus 19', 10, 'flood'], ['cho', 'hx', 'bus 19', 18], ['hx', 'dh', 'bus 19', 12, 'jam'],
    ['st', 'td', 'Metro 1', 4, 'metro'], ['td', 'tdn', 'Metro 1', 7, 'metro'], ['tdn', 'bs', 'Metro 1', 6, 'metro'], ['bs', 'bt', 'Metro 1', 3, 'metro'], ['bs', 'dh', 'đi bộ', 6], ['bt', 'dh', 'đi bộ', 10], ['tdn', 'hx', 'bus 150', 8, 'jam']];
  const path = ['ktx'];
  st.innerHTML = `<div class="sw"><div class="hint">Chạm lần lượt các điểm để nối đường từ <b>KTX Khu B</b> tới <b>Trường ĐH</b>. Coi chừng trạm ngược chiều, ngập chợ Thủ Đức và kẹt xe Hàng Xanh. Mục tiêu dưới 40 phút!</div>
   <div class="box" style="padding:6px;overflow-x:auto" tabindex="0" role="region" aria-label="Bản đồ"><svg id="map" viewBox="${tall ? '15 0 385 620' : '0 20 640 370'}" style="width:100%;${tall ? '' : 'min-width:620px;'}display:block"></svg></div>
   <div class="row" style="justify-content:space-between;margin-top:10px"><span class="chip" id="rt">0 phút</span><div class="row"><button class="btn" id="ru">Lùi 1 bước</button><button class="btn go" id="rg">Xuất phát!</button></div></div>
   <p class="small muted">Sơ đồ đơn giản hóa để luyện tập, không đúng tỉ lệ và lộ trình thật. Tra app bản đồ trước khi đi.</p></div>`;
  const map = $('map', st);
  const edge = (a, b) => E.find(e => (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a));
  const mins = () => path.slice(1).reduce((s, n, i) => { const e = edge(path[i], n); return s + e[3] + (e[4] === 'flood' ? 15 : e[4] === 'jam' ? 20 : 0); }, 0) + (path.some((n, i) => i && edge(path[i - 1], n)[4] === 'metro') ? 5 : 0);
  function draw(mx, my) {
    let g = `<rect width="640" height="640" fill="#eaf6e6"/><path ${tall ? 'transform="matrix(0 -1 1 0 0 640)" ' : ''}d="M330 0 Q360 120 470 170 Q520 200 500 380" fill="none" stroke="#9ad0f5" stroke-width="26" stroke-linecap="round"/><text x="${tall ? 290 : 474}" y="${tall ? 128 : 330}" font-size="13" font-weight="800" fill="#4a90d9">sông Sài Gòn</text>`;
    E.forEach(([a, b, m, t, k]) => { const [x1, y1] = N[a], [x2, y2] = N[b]; const on = path.some((n, i) => i && ((path[i - 1] === a && n === b) || (path[i - 1] === b && n === a))); g += `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${on ? '#e59a4a' : k === 'metro' ? '#5b9cc2' : '#b9a994'}" stroke-width="${on ? 9 : k === 'metro' ? 7 : 4}" stroke-dasharray="${m === 'đi bộ' ? '6 6' : ''}" stroke-linecap="round"/><g transform="translate(${(x1 + x2) / 2} ${(y1 + y2) / 2})"><rect x="-30" y="-9" width="60" height="17" rx="8" fill="#fff" fill-opacity=".9" stroke="#d7c3a8" stroke-width="1.5"/><text y="4" font-size="10" font-weight="800" fill="#6b5a4b" text-anchor="middle">${m.replace('bus ngược chiều', 'bus')} ${t}'</text></g>`; });
    g += `<g transform="translate(${flip(330, 300)})"><path d="M-30 8 q10 -10 20 0 q10 10 20 0 q10 -10 20 0" stroke="#4a90d9" stroke-width="4" fill="none"/></g><g transform="translate(${flip(470, 290)})"><rect x="-26" y="-30" width="16" height="9" rx="3" fill="#d9675f"/><rect x="-6" y="-30" width="16" height="9" rx="3" fill="#e59a4a"/><rect x="14" y="-30" width="16" height="9" rx="3" fill="#d9675f"/></g>`;
    Object.entries(N).forEach(([k, [x, y, n, pos]]) => { pos = pos || (y > 300 ? 'b' : 'a'); const lx = pos === 'l' ? x - 20 : pos === 'r' ? x + 20 : x, ly = pos === 'b' ? y + 34 : pos === 'a' ? y - 22 : y + 5, an = pos === 'l' ? 'end' : pos === 'r' ? 'start' : 'middle'; const last = path[path.length - 1], can = edge(last, k) && !path.includes(k); g += `<g data-n="${k}" style="cursor:pointer" role="button" aria-label="${n}"><circle cx="${x}" cy="${y}" r="26" fill="transparent"/><circle cx="${x}" cy="${y}" r="${k === 'dh' || k === 'ktx' ? 17 : 13}" fill="${path.includes(k) ? '#e59a4a' : can ? '#fff7d6' : '#fff'}" stroke="${L}" stroke-width="3"/>${can ? `<circle cx="${x}" cy="${y}" r="21" fill="none" stroke="#e59a4a" stroke-width="3" stroke-dasharray="4 4"/>` : ''}<text x="${lx}" y="${ly}" font-size="12.5" font-weight="900" fill="${L}" text-anchor="${an}" paint-order="stroke" stroke="#eaf6e6" stroke-width="4">${n}</text></g>`; });
    if (mx != null) g += `<g transform="translate(${mx - 24} ${my - 54})">${api.mochi({ size: 48, mood: 'happy' }).replace('<svg', '<svg x="0" y="0"')}</g>`;
    map.innerHTML = g; map.querySelectorAll('[data-n]').forEach(n => n.onclick = () => tap(n.dataset.n)); $('rt', st).textContent = mins() + ' phút';
  }
  function tap(k) { const last = path[path.length - 1]; if (k === last) return; if (path.includes(k)) return api.oops('Đã đi qua điểm này rồi, đừng vòng lại!', 'shock', 1300); const e = edge(last, k); if (!e) return api.oops('Hai điểm này không có tuyến nối trực tiếp.', 'shock', 1300);
    if (e[4] === 'wrong') { api.oops('Trạm ngược chiều! Xe này chạy về Bình Dương, xa trường luôn.', 'cry', 2200); return; }
    path.push(k); api.sfx.tap(); if (e[4] === 'flood') api.oops('Ngập nước chợ Thủ Đức! +15 phút lội nước.', 'sad', 1800); if (e[4] === 'jam') api.oops('Kẹt xe Hàng Xanh! +20 phút.', 'sad', 1800); draw(); }
  $('ru', st).onclick = () => { if (path.length > 1) path.pop(); draw(); };
  $('rg', st).onclick = () => {
    if (path[path.length - 1] !== 'dh') return api.oops('Chưa nối tới Trường ĐH!', 'shock', 1400);
    $('rg', st).disabled = true; const t = mins(); let i = 0, f = 0; const usesMetro = path.some((n, j) => j && edge(path[j - 1], n)[4] === 'metro');
    if (usesMetro) api.yay('Tàu Metro tới sau 5 giây... lên tàu!');
    api.loop(dt => { f += dt * 1.6; if (f >= 1) { f = 0; i++; } if (i >= path.length - 1) { draw(...N.dh); end(); return false; } const [x1, y1] = N[path[i]], [x2, y2] = N[path[i + 1]]; draw(x1 + (x2 - x1) * f, y1 + (y2 - y1) * f); });
    function end() { const ok = t <= 40; api.later(500, () => api.done({ score: t <= 40 ? 1 : t <= 55 ? .78 : .55, detail: { path, t }, review: [
      review(ok, `Tới trường sau ${t} phút`, 'Tối ưu: KTX → trạm về trung tâm → bus tới Ga Suối Tiên → Metro số 1 → Ga Ba Son → đi bộ (khoảng 37 phút gồm 5 phút chờ tàu).', 'Chậm'),
      review(!path.includes('cho') && !path.includes('hx'), 'Tránh điểm ngập và kẹt xe', 'Giờ cao điểm, mưa lớn: ưu tiên Metro.', 'Dính kẹt/ngập'),
      review(true, 'Không lên nhầm trạm ngược chiều', 'Trước khi lên xe, nhìn bảng tên tuyến và hướng đi.')] })); }
  };
  draw();
};

// =====================================================================================
// 7. CHECK-IN CỔNG TÀU & VẪY XE
// =====================================================================================
G.cong_tau = (st, api) => {
  let pts = 0, miss = 0; const rv = [];
  st.innerHTML = `<div class="sw"><div class="row" id="stp" style="margin-bottom:10px"></div><div id="ar"></div></div>`;
  const stages = ['Vẫy xe buýt', 'Quẹt thẻ & quét QR', 'Tiền thối'];
  const showStep = k => { $('stp', st).innerHTML = stages.map((s, i) => `<span class="chip" style="${i === k ? 'background:#a35f1f;color:#fff' : i < k ? 'background:#dcefe0' : ''}">${i + 1}. ${s}</span>`).join(''); };
  const ar = () => $('ar', st);
  // A: vẫy xe
  function wave(attempt = 1) {
    showStep(0);
    ar().innerHTML = `<div class="hint">Xe buýt đang tới. <b>Nhấn giữ</b> nút vẫy tay khi xe vào vùng vàng (cách 25–60m).</div><div class="lane" id="ln"><div style="position:absolute;left:60px;top:28px;width:56px">${api.mochi({ size: 56 })}</div><div style="position:absolute;left:30px;top:20px;width:8px;height:70px;background:${L};border-radius:4px"></div><div style="position:absolute;left:18px;top:10px;width:32px;height:22px;background:#2f6f99;border:3px solid ${L};border-radius:6px;color:#fff;font-size:11px;font-weight:900;text-align:center">BUS</div><div id="zone" style="position:absolute;top:88px;height:58px;background:#ffd34d88;border-left:3px dashed ${L};border-right:3px dashed ${L}"></div><div id="bus" style="position:absolute;top:66px;width:150px">${busSvg()}</div></div><div class="row" style="justify-content:space-between;margin-top:10px"><span class="chip" id="dm"></span><button class="btn go" id="wv" style="min-height:64px;min-width:200px;font-size:18px;touch-action:none">Giữ để vẫy tay</button></div>`;
    const W = $('ln', st).offsetWidth, stop = 120, pxm = (W - stop - 40) / 160;
    $('zone', st).style.left = (stop + 25 * pxm) + 'px'; $('zone', st).style.width = (35 * pxm) + 'px';
    let dist = 160, held = 0, holding = false, stopped = false, gone = false;
    const b = $('wv', st); const on = e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) { } holding = true; b.textContent = 'Đang vẫy tay...'; }, off = () => { holding = false; b.textContent = 'Giữ để vẫy tay'; };
    b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off);
    api.loop(dt => {
      if (stopped || gone) return false;
      if (holding) { held += dt; if (dist > 60 && held > .35) { holding = false; off(); api.oops('Vẫy sớm quá, tài xế chưa thấy. Chờ xe tới vùng vàng!', 'shock', 1200); held = 0; } }
      else held = 0;
      if (holding && dist <= 60 && dist >= 25 && held >= .15) { stopped = true; api.sfx.good(); pts++; rv.push(review(true, 'Vẫy đúng lúc, xe tấp vào trạm', 'Vẫy khi xe còn cách khoảng 30–50m để tài xế kịp giảm tốc.')); api.yay('Xe dừng đón bạn!'); api.later(900, card); return false; }
      dist -= dt * (dist > 70 ? 36 : 20); $('bus', st).style.left = (stop + dist * pxm) + 'px'; $('dm', st).textContent = Math.max(0, Math.round(dist)) + 'm';
      if (dist < 15) { gone = true; miss++; api.oops('Xe lướt qua mất rồi! Lần sau vẫy sớm hơn chút.', 'cry', 1800); if (attempt < 2) api.later(1900, () => wave(attempt + 1)); else { rv.push(review(false, 'Vẫy xe buýt', 'Vẫy khi xe còn cách khoảng 30–50m.', 'Lỡ xe')); api.later(1900, card); } return false; }
    });
  }
  function busSvg() { return `<svg viewBox="0 0 150 70" width="150"><rect x="4" y="4" width="142" height="52" rx="14" fill="#5fa77a" stroke="${L}" stroke-width="3.5"/><rect x="14" y="12" width="22" height="18" rx="4" fill="#dff4ff" stroke="${L}" stroke-width="2.5"/><rect x="42" y="12" width="22" height="18" rx="4" fill="#dff4ff" stroke="${L}" stroke-width="2.5"/><rect x="70" y="12" width="22" height="18" rx="4" fill="#dff4ff" stroke="${L}" stroke-width="2.5"/><rect x="100" y="12" width="20" height="38" rx="4" fill="#dff4ff" stroke="${L}" stroke-width="2.5"/><circle cx="36" cy="58" r="10" fill="#6b625b" stroke="${L}" stroke-width="3"/><circle cx="116" cy="58" r="10" fill="#6b625b" stroke="${L}" stroke-width="3"/><rect x="126" y="12" width="16" height="10" rx="3" fill="#ffd34d" stroke="${L}" stroke-width="2"/></svg>`; }
  // B: quẹt thẻ + QR
  function card() {
    showStep(1); let wrong = 0;
    ar().innerHTML = `<div class="hint">Trên xe buýt: chọn thẻ để quẹt vé ưu đãi sinh viên. Sau đó qua cổng Metro bằng mã QR.</div><div class="col2"><div class="box" style="display:grid;justify-items:center;gap:8px"><b>Máy quẹt thẻ</b><div id="rd" style="width:120px;height:90px;border-radius:16px;background:#6b625b;border:3px solid ${L};display:grid;place-items:center;color:#8fe3c7;font-weight:900">CHẠM THẺ</div></div><div id="cards" style="display:grid;gap:8px"></div></div><div id="qr" style="margin-top:14px"></div>`;
    const cs = [['Thẻ sinh viên', '#2f6f99', true], ['Thẻ thành viên quán trà sữa', '#a3486f'], ['Thẻ thư viện', '#6a4a8f']];
    api.shuffle(cs).forEach(c => { const b = el(`<button class="btn" style="justify-content:flex-start;background:${c[1]};color:#fff">${c[0]}</button>`); b.onclick = () => { if (!c[2]) { wrong++; api.oops('Máy kêu "tít tít": thẻ này không dùng đi xe!', 'shock', 1300); return; } api.sfx.beep(); $('rd', st).textContent = 'OK!'; $('rd', st).style.background = '#5fa77a'; $('rd', st).style.color = '#fff'; $('cards', st).innerHTML = ''; api.later(500, qr); }; $('cards', st).appendChild(b); });
    function qr() { let bright = false; $('qr', st).innerHTML = `<div class="box"><b>Cổng soát vé Metro</b><div class="row" style="margin-top:8px;align-items:center"><div id="pn" style="width:110px;height:170px;border-radius:20px;background:#4b4440;padding:8px"><div id="qs" style="height:100%;border-radius:12px;background:#4a4a55;display:grid;place-items:center"><svg viewBox="0 0 40 40" width="70"><rect width="40" height="40" fill="#fff"/><path d="M4 4h12v12H4zM24 4h12v12H24zM4 24h12v12H4zM22 22h6v6h-6zM30 30h6v6h-6zM28 22h4v4h-4z" fill="#222"/></svg></div></div><div style="display:grid;gap:8px"><button class="btn" id="br">Tăng độ sáng màn hình</button><button class="btn go" id="sc">Quét mã ở cổng</button></div></div></div>`;
      $('qs', st).style.opacity = .35; $('br', st).onclick = () => { bright = true; $('qs', st).style.opacity = 1; api.sfx.tap(); };
      $('sc', st).onclick = () => { if (!bright) { wrong++; api.oops('Màn hình tối quá, máy không đọc được mã. Tăng sáng lên!', 'shock', 1500); return; } api.sfx.beep(); api.yay('Cổng mở!'); rv.push(review(wrong === 0, 'Chọn đúng thẻ và quét QR', 'Thẻ sinh viên để được giá ưu đãi; tăng độ sáng khi quét mã.', wrong + ' lần nhầm')); if (!wrong) pts++; api.later(700, change); }; }
  }
  // C: tiền thối
  function change() {
    showStep(2); const rounds = api.shuffle([[10000, 5000], [20000, 5000], [50000, 5000], [20000, 7000]]).slice(0, 3); let r = 0, ok = 0;
    const notes = [1000, 2000, 5000, 10000, 20000];
    function round() {
      const [paid, fare] = rounds[r], need = paid - fare; let sum = 0, t = 7, over = false;
      ar().innerHTML = `<div class="hint">Vé ${fare.toLocaleString('vi-VN')}đ, bạn đưa ${paid.toLocaleString('vi-VN')}đ. Chạm các tờ tiền để gom đúng <b>tiền thối</b> rồi bấm "Đủ rồi" trước khi hết giờ. (Giá vé trong game.)</div><div class="timer"><i id="tm"></i></div><div class="row" style="margin:12px 0"><span class="chip" id="sm">Đang gom: 0đ</span><button class="btn" id="rs">Gom lại</button></div><div class="row" id="nt"></div><button class="btn go" id="ok" style="margin-top:12px">Đủ rồi</button>`;
      notes.forEach(n => { const b = el(`<button class="btn" style="background:${n >= 10000 ? '#c7f0d8' : n >= 5000 ? '#ffe08a' : '#e7dcff'}">${n.toLocaleString('vi-VN')}đ</button>`); b.onclick = () => { sum += n; api.sfx.coin(); $('sm', st).textContent = 'Đang gom: ' + sum.toLocaleString('vi-VN') + 'đ'; }; $('nt', st).appendChild(b); });
      $('rs', st).onclick = () => { sum = 0; $('sm', st).textContent = 'Đang gom: 0đ'; };
      const tk = api.every(100, () => { if (over) return; t -= .1; $('tm', st).style.width = Math.max(0, t / 7 * 100) + '%'; if (t <= 0) { over = true; clearInterval(tk); api.oops('Hết giờ! Xe sắp chạy, nhớ đếm tiền thối nhanh hơn.', 'shock', 1400); nextR(false); } });
      $('ok', st).onclick = () => { if (over) return; over = true; clearInterval(tk); if (sum === need) { api.sfx.good(); nextR(true); } else { api.oops(`Tiền thối đúng là ${need.toLocaleString('vi-VN')}đ, bạn gom ${sum.toLocaleString('vi-VN')}đ.`, 'shock', 1600); nextR(false); } };
    }
    function nextR(good) { if (good) ok++; r++; if (r < rounds.length) api.later(good ? 300 : 1700, round); else api.later(good ? 300 : 1700, () => { rv.push(review(ok === rounds.length, `Tính tiền thối đúng ${ok}/${rounds.length} lượt`, 'Tiền thối = tiền đưa − giá vé. Đếm lại ngay trước khi rời quầy.', 'Chưa đúng hết')); pts += ok / rounds.length; finish(); }); }
    round();
  }
  function finish() { api.done({ score: Math.max(0, pts / 3 - miss * .05), detail: { pts, miss }, review: rv }); }
  wave();
};

// =====================================================================================
// 8. KHOANG TÀU VĂN MINH (QTE thời gian thực)
// =====================================================================================
G.khoang_tau = (st, api) => {
  const EV = [{ id: 'pack', t: 3, d: 4, pts: 10 }, { id: 'seat', t: 8, d: 5, pts: 15 }, { id: 'thief', t: 14, d: 2.5, pts: 25 }, { id: 'bell', t: 21, d: 5, pts: 15 }];
  const res = {}; let T = 0, civic = 0, perfect = 0, started = false;
  st.innerHTML = `<div class="sw"><div class="hint">Chuyến xe 26 giây. Phản ứng khi có báo hiệu: <b>vuốt xuống</b> ba lô Bạn Gấu, <b>chạm</b> Bạn Chó để nhường ghế, <b>chạm tay</b> Chuột Cống, <b>bấm chuông</b> khi xe vào Vùng Xanh.</div>
   <div class="row" style="justify-content:space-between;margin-bottom:8px"><span class="chip" id="kc">Văn Minh: 0</span><span class="chip" id="kt">0s</span></div>
   <div id="bus" style="position:relative;height:300px;border:2.5px solid ${L};border-radius:28px;overflow:hidden;background:#fff4e4;box-shadow:0 0 0 5px #fff,0 10px 22px rgba(90,58,46,.16)">
     <div id="win" style="position:absolute;left:0;right:0;top:14px;height:90px;background:#bfe7ff;border-top:4px solid ${L};border-bottom:4px solid ${L};overflow:hidden"></div>
     <div style="position:absolute;left:0;right:0;bottom:0;height:60px;background:#d7c3a8;border-top:4px solid ${L}"></div>
     <div style="position:absolute;left:8%;bottom:56px;width:28%;height:40px;background:#f0a3a8;border:3px solid ${L};border-radius:12px"><span style="position:absolute;top:-24px;left:6px;font-size:12px;font-weight:900;background:#fff;border:2px solid ${L};border-radius:8px;padding:0 6px">Ghế ưu tiên</span></div>
     <div id="dog" style="position:absolute;left:12%;bottom:62px;width:min(95px,18vw);cursor:pointer"></div>
     <div id="old" style="position:absolute;left:-30%;bottom:50px;width:min(100px,19vw);transition:left 1.4s"></div>
     <div id="bear" style="position:absolute;left:44%;bottom:48px;width:min(120px,22vw);touch-action:none;cursor:grab"></div>
     <div id="rat" style="position:absolute;left:68%;bottom:50px;width:min(90px,17vw);opacity:0;transition:opacity .2s"></div>
     <div id="hand" style="position:absolute;left:62%;bottom:120px;width:70px;height:50px;display:none;cursor:pointer"></div>
     <div id="me" style="position:absolute;right:1%;bottom:48px;width:min(96px,17vw)"></div>
   </div>
   <div class="box" style="margin-top:12px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center"><div><b class="small">Tới trạm Trường Đại Học</b><div style="position:relative;height:22px;border:3px solid ${L};border-radius:12px;background:#f3ebe0;overflow:hidden;margin-top:4px"><div style="position:absolute;left:78%;width:12%;top:0;bottom:0;background:#bfe3c6"></div><div style="position:absolute;left:94%;width:3px;top:0;bottom:0;background:${L}"></div><div id="pg" style="position:absolute;top:2px;width:14px;height:14px;border-radius:50%;background:#e59a4a;border:2px solid ${L}"></div></div></div><button class="btn red" id="bell" style="min-height:60px">Bấm chuông</button></div>
   <div style="text-align:center;margin-top:12px"><button class="btn go" id="go">Bắt đầu chuyến xe</button></div></div>`;
  const q = id => $(id, st);
  q('dog').innerHTML = api.A.dog({ size: 95 }) + `<div style="position:absolute;right:-4px;top:46px;width:20px;height:30px;background:#4b4440;border-radius:5px;border:2px solid ${L}"></div>`;
  q('old').innerHTML = api.A.cat({ old: true, fur: '#c9c4bd', fur2: '#a39d96', size: 100 });
  q('bear').innerHTML = api.A.bear({ pack: 'back', size: 120 }); q('rat').innerHTML = api.A.rat({ size: 90 }); q('me').innerHTML = api.mochi({ size: 96 });
  q('hand').innerHTML = `<svg viewBox="0 0 70 50" width="70"><path d="M60 30 L28 26" stroke="#9aa0a8" stroke-width="10" stroke-linecap="round"/><circle cx="22" cy="26" r="10" fill="#e8a0a8" stroke="${L}" stroke-width="3"/></svg>`;
  for (let i = 0; i < 8; i++) q('win').insertAdjacentHTML('beforeend', `<div class="bld" style="position:absolute;bottom:0;left:${i * 15}%;width:${40 + (i * 13) % 30}px;height:${30 + (i * 23) % 50}px;background:${['#9ad0f5', '#c7a4ff', '#ffd0a0', '#8fe3c7'][i % 4]};border:3px solid ${L};border-bottom:0;border-radius:6px 6px 0 0"></div>`);
  const active = id => { const e = EV.find(x => x.id === id); return T >= e.t && T <= e.t + e.d && res[id] === undefined; };
  function win(id, msg) { const e = EV.find(x => x.id === id), rt = T - e.t; res[id] = true; civic += e.pts; if (rt < 1) { perfect++; api.yay('PERFECT CIVIC SEN! ' + msg); } else api.yay(msg); q('kc').textContent = 'Văn Minh: ' + civic; }
  // ba lô: vuốt xuống
  let sy = null; q('bear').addEventListener('pointerdown', e => { sy = e.clientY; });
  q('bear').addEventListener('pointerup', e => { if (sy == null) return; const dy = e.clientY - sy; sy = null; if (!started) return; if (!active('pack')) return; if (dy > 20) { q('bear').innerHTML = api.A.bear({ pack: 'front', mood: 'happy', size: 120 }); q('bear').classList.remove('tgt'); win('pack', 'Ba lô ra trước ngực, lối đi rộng rãi!'); } else api.yay('Vuốt xuống trên ba lô Bạn Gấu nhé!'); });
  q('dog').onclick = () => { if (!started || !active('seat')) return; q('dog').classList.remove('tgt'); q('dog').style.left = '40%'; q('dog').style.bottom = '48px'; q('old').style.left = '12%'; q('old').innerHTML = api.A.cat({ old: true, fur: '#c9c4bd', fur2: '#a39d96', mood: 'happy', size: 100 }); win('seat', 'Bạn Chó nhường ghế cho Cụ Mèo!'); };
  q('hand').onclick = () => { if (!started || !active('thief')) return; q('hand').style.display = 'none'; q('rat').innerHTML = api.A.rat({ mood: 'shock', size: 90 }) + `<div style="position:absolute;top:-30px;left:-10px;background:#b5473f;color:#fff;font-weight:900;border-radius:10px;padding:2px 8px;border:2px solid ${L};white-space:nowrap">Bắt quả tang!</div>`; win('thief', 'Tên trộm hoảng sợ bỏ chạy!'); api.later(900, () => { q('rat').style.opacity = 0; }); };
  q('bell').onclick = () => { if (!started) return; api.sfx.bell(); const pos = Math.min(1, T / 25); if (res.bell !== undefined) return; if (pos < .78) { res.bell = false; api.oops('Nhấn sớm quá, xe chưa tới trạm!', 'shock', 1500); } else if (pos <= .9) win('bell', 'Xe dừng đúng cổng trường!'); };
  q('go').onclick = () => {
    q('go').remove(); started = true; api.sfx.engine();
    api.loop(dt => {
      T += dt; q('kt').textContent = T.toFixed(1) + 's';
      q('win').querySelectorAll('.bld').forEach((b, i) => { let x = parseFloat(b.style.left) - dt * 14; if (x < -20) x = 110; b.style.left = x + '%'; });
      q('pg').style.left = `calc(${Math.min(100, T / 25 * 100)}% - 7px)`;
      if (active('pack')) q('bear').classList.add('tgt');
      if (T >= 8 && T < 8.1) { q('old').style.left = '30%'; }
      if (active('seat')) q('dog').classList.add('tgt');
      if (T >= 13.6 && res.thief === undefined) q('rat').style.opacity = 1;
      if (active('thief')) { q('hand').style.display = 'block'; q('hand').classList.add('qte'); }
      EV.forEach(e => { if (res[e.id] === undefined && T > e.t + e.d) { res[e.id] = false; fail(e.id); } });
      if (T > 26) { end(); return false; }
    });
  };
  function fail(id) {
    if (id === 'pack') { q('bear').classList.remove('tgt'); api.oops('Ba lô sau lưng Bạn Gấu quẹt trúng mọi người!', 'shock', 1500); }
    if (id === 'seat') { q('dog').classList.remove('tgt'); q('old').innerHTML = api.A.cat({ old: true, fur: '#c9c4bd', fur2: '#a39d96', mood: 'sad', size: 100 }); api.oops('Xe phanh gấp, Cụ Mèo xém ngã. Mochi thấy áy náy quá!', 'sad', 1800); }
    if (id === 'thief') { q('hand').style.display = 'none'; q('rat').style.opacity = 0; api.oops('Ví của hành khách biến mất! Luôn ôm ba lô trước ngực và kéo khóa nơi đông người.', 'cry', 2200); }
    if (id === 'bell') api.oops('Nhấn chuông trễ, xe lướt qua trạm rồi!', 'cry', 1800);
  }
  function end() { const ok = EV.filter(e => res[e.id]).length; api.done({ score: ok / 4, civic, detail: { res, perfect }, review: [
    review(!!res.pack, 'Ba lô ra trước ngực', 'Nơi đông người, đeo ba lô phía trước để không vướng người khác và chống móc túi.', 'Bỏ lỡ'),
    review(!!res.seat, 'Nhường ghế ưu tiên', 'Ghế ưu tiên dành cho người già, phụ nữ mang thai, người khuyết tật.', 'Bỏ lỡ'),
    review(!!res.thief, 'Ngăn móc túi', 'Lên tiếng cảnh báo, báo tài xế/nhân viên; không tự đuổi bắt nguy hiểm.', 'Bỏ lỡ'),
    review(!!res.bell, 'Bấm chuông đúng Vùng Xanh', 'Bấm khi xe còn cách trạm khoảng 50–100m.', 'Lệch thời điểm'),
    review(perfect > 0, `PERFECT CIVIC SEN ×${perfect}`, 'Phản ứng dưới 1 giây được tính Perfect.', 'Chưa có')] }); }
};

// =====================================================================================
// 9. BẮT BỆNH XE MÁY TẬP SỰ
// =====================================================================================
G.xe_may = (st, api) => {
  const F = [
    { id: 'sen', part: 'Sên xích', x: 150, y: 150, sym: 'Sên chùng võng, mỡ bám đen vón cục. Kêu "cạch cạch" khi qua gờ.', snd: 'clank', fix: ['Tăng sên và tra mỡ (khoảng 15–20 nghìn)', 'Thay nguyên bộ nhông sên dĩa 400 nghìn', 'Đổ thêm nhớt máy'], act: 'Giữ để siết cờ-lê tăng sên' },
    { id: 'phanh', part: 'Má phanh', x: 245, y: 140, sym: 'Bóp kịch tay vẫn trôi, rít "kéttt" chói tai.', snd: 'squeak', fix: ['Thay má phanh mới (khoảng 60–90 nghìn)', 'Xịt dầu bôi trơn cho hết kêu', 'Cứ đi tiếp, còn phanh sau'], act: 'Giữ để lắp má phanh mới' },
    { id: 'nhot', part: 'Nhớt máy', x: 120, y: 110, sym: 'Que thăm cạn khô, nhớt đen kịt, máy gào to và nóng chân.', snd: 'engine', fix: ['Xả nhớt cũ, thay nhớt mới đúng dung tích', 'Đổ thêm nước cho mát máy', 'Thay cả lốc máy 2 triệu'], act: 'Giữ để đổ nhớt mới vàng óng' },
    { id: 'lop', part: 'Lốp xe', x: 60, y: 160, sym: 'Lốp nứt chân chim, rãnh gai mòn trơn láng, hay trượt khi mưa.', snd: 'hiss', fix: ['Thay lốp mới', 'Bơm thật căng là được', 'Dán băng keo chỗ nứt'], act: 'Giữ để thay lốp' },
  ];
  const done = {}; let wrong = 0;
  st.innerHTML = `<div class="sw"><div class="hint">Mochi đeo kính bảo hộ cầm đèn pin. Chạm 4 điểm nhấp nháy trên xe để soi bệnh, nghe âm thanh, chọn cách sửa đúng rồi tự tay sửa.</div>
   <div class="col2"><div class="box" style="position:relative"><svg id="bk" viewBox="0 0 300 220" style="width:100%"></svg><div style="position:absolute;right:8px;bottom:6px;width:80px">${api.mochi({ size: 80 })}</div></div><div class="box" id="pn" style="min-height:240px"><p class="muted">Chọn một điểm trên xe.</p></div></div><span class="chip" id="cnt" style="margin-top:10px">Đã sửa 0/4</span></div>`;
  function bike() {
    let g = `<rect width="300" height="220" fill="#eef7ff"/><rect y="190" width="300" height="30" fill="#c9b9a2"/>`;
    g += `<circle cx="60" cy="160" r="34" fill="#6b625b" stroke="${L}" stroke-width="4"/><circle cx="60" cy="160" r="15" fill="#c9c9d1" stroke="${L}" stroke-width="3"/><circle cx="245" cy="160" r="34" fill="#6b625b" stroke="${L}" stroke-width="4"/><circle cx="245" cy="160" r="15" fill="#c9c9d1" stroke="${L}" stroke-width="3"/>`;
    g += `<path d="M60 160 L150 150" stroke="#6b6b75" stroke-width="5" stroke-dasharray="${done.sen ? '' : '3 4'}"/><path d="M70 100 Q100 70 160 80 L220 70 L245 160" fill="none" stroke="${L}" stroke-width="6" stroke-linecap="round"/>`;
    g += `<path d="M80 96 Q130 60 200 76 L214 110 Q150 122 92 120Z" fill="#5b9cc2" stroke="${L}" stroke-width="4" stroke-linejoin="round"/><rect x="96" y="70" width="64" height="14" rx="7" fill="#6b625b" stroke="${L}" stroke-width="3"/>`;
    g += `<rect x="100" y="112" width="52" height="36" rx="8" fill="#9aa3ad" stroke="${L}" stroke-width="3.5"/><path d="M205 70 L215 40 L240 36" fill="none" stroke="${L}" stroke-width="5" stroke-linecap="round"/><circle cx="222" cy="56" r="9" fill="#ffd34d" stroke="${L}" stroke-width="3"/>`;
    F.forEach(f => { g += `<g data-f="${f.id}" style="cursor:pointer" role="button" aria-label="Soi ${f.part}"><circle cx="${f.x}" cy="${f.y}" r="26" fill="transparent"/><circle cx="${f.x}" cy="${f.y}" r="15" fill="${done[f.id] ? '#5fa77a' : '#d9675f'}" fill-opacity=".85" stroke="#fff" stroke-width="3">${done[f.id] ? '' : '<animate attributeName="r" values="12;17;12" dur="1s" repeatCount="indefinite"/>'}</circle><text x="${f.x}" y="${f.y + 5}" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">${done[f.id] ? 'OK' : '?'}</text></g>`; });
    $('bk', st).innerHTML = g; $('bk', st).querySelectorAll('[data-f]').forEach(n => n.onclick = () => inspect(F.find(f => f.id === n.dataset.f)));
    $('cnt', st).textContent = `Đã sửa ${Object.keys(done).length}/4`;
  }
  function inspect(f) {
    if (done[f.id]) return api.yay(f.part + ' đã sửa xong.');
    api.sfx[f.snd](); let first = true; const opts = api.shuffle(f.fix.map((x, i) => ({ x, ok: i === 0 })));
    $('pn', st).innerHTML = `<h3>${api.esc(f.part)}</h3><p style="margin:6px 0">${api.esc(f.sym)}</p><button class="btn" id="hear" style="min-height:38px">Nghe lại âm thanh</button><p style="margin:10px 0 6px"><b>Cách sửa đúng?</b></p><div style="display:grid;gap:8px">${opts.map((o, i) => `<button class="btn" data-o="${i}" style="justify-content:flex-start;text-align:left">${api.esc(o.x)}</button>`).join('')}</div>`;
    $('hear', st).onclick = () => api.sfx[f.snd]();
    $('pn', st).querySelectorAll('[data-o]').forEach(b => b.onclick = () => { if (!opts[+b.dataset.o].ok) { first = false; wrong++; api.oops('Không đúng bệnh rồi, tốn tiền oan! Soi lại triệu chứng.', 'shock', 1500); return; } fixIt(f, first); });
  }
  function fixIt(f, first) {
    let p = 0, hold = false;
    $('pn', st).innerHTML = `<h3>${api.esc(f.part)}</h3><p>${api.esc(f.act)}</p><div class="timer" style="height:20px"><i id="fp" style="width:0;background:#5fa77a"></i></div><button class="btn go" id="hb" style="margin-top:12px;width:100%;min-height:64px;touch-action:none">Giữ nút này</button>`;
    const b = $('hb', st); b.onpointerdown = e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) { } hold = true; }; b.onpointerup = b.onpointercancel = () => hold = false;
    api.loop(dt => { if (hold) { p += dt / 1.2; if (Math.random() < .2) api.sfx.tap(); } $('fp', st) && ($('fp', st).style.width = Math.min(100, p * 100) + '%'); if (p >= 1) { done[f.id] = first ? 1 : .5; api.sfx.good(); bike(); $('pn', st).innerHTML = `<p><b>Sửa xong ${api.esc(f.part)}!</b></p>`; if (Object.keys(done).length === 4) api.later(600, scam); return false; } });
  }
  function scam() {
    $('pn', st).innerHTML = `<div class="row"><div style="width:90px">${api.A.dog({ size: 90, mood: 'idle' })}</div><div style="flex:1;background:#fff2c9;border:3px solid ${L};border-radius:16px;padding:10px;font-weight:800">Thợ sửa xe: "Xe em hỏng nặng lắm, phải thay cả lốc máy 2 triệu!"</div></div><div style="display:grid;gap:8px;margin-top:12px" id="sopt"></div>`;
    api.shuffle(['<button class="btn" id="sa">Dạ vâng, thay ngay giúp em</button>', '<button class="btn" id="sb">Dạ không, em vừa kiểm tra: chỉ chùng sên thôi, anh tăng sên giúp em</button>']).forEach(h => $('sopt', st).insertAdjacentHTML('beforeend', h));
    let ok = null; $('sa', st).onclick = () => { ok = false; api.oops('Mất 2 triệu oan! Xử lý sau sự cố: xin hóa đơn ghi rõ phụ tùng, đòi lại phụ tùng cũ, hỏi giá tiệm khác, phản ánh tới đường dây nóng bảo vệ người tiêu dùng nếu bị ép giá.', 'cry', 4200); api.later(2300, end); };
    $('sb', st).onclick = () => { ok = true; api.yay('Thợ cười trừ, tăng sên giúp bạn. Tiết kiệm 2 triệu!'); api.later(800, end); };
    function end() { const s = Object.values(done).reduce((a, b) => a + b, 0) / 4; api.done({ score: Math.max(0, s * .8 + (ok ? .2 : 0)), detail: { done, wrong, scam: ok }, review: F.map(f => review(done[f.id] === 1, f.part + ': ' + f.fix[0], f.sym, 'Chọn nhầm lần đầu')).concat([review(ok, 'Không bị tiệm sửa xe "bắt bệnh láo"', 'Hỏi rõ, xem tận mắt, có thể hỏi thêm tiệm khác.', 'Mất tiền oan')].concat(ok ? [] : [review(false, 'Nếu đã lỡ trả tiền: xin hóa đơn ghi rõ phụ tùng, giữ lại phụ tùng cũ, hỏi giá tiệm khác, rồi phản ánh tới cơ quan bảo vệ người tiêu dùng', 'Giữ bằng chứng càng sớm càng dễ đòi lại quyền lợi.', 'Xử lý sau sự cố')])) }); }
  }
  bike();
};

// =====================================================================================
// 10. HIỆN TRƯỜNG VA CHẠM VĂN MINH
// =====================================================================================
G.va_cham = (st, api) => {
  const good = [
    { t: 'Dừng lại, bật đèn cảnh báo, người đứng vào lề', why: 'Tránh để xảy ra tai nạn thứ hai. Chưa vội dời xe.' },
    { t: 'Hỏi thăm sức khỏe người va chạm', why: 'Có người bị thương thì gọi 115 ngay.' },
    { t: 'Chụp ảnh hiện trường và biển số, rồi mới dời xe vào lề', why: 'Ảnh là bằng chứng nên chụp trước khi dời xe. Nếu xe chắn đường nguy hiểm thì an toàn là ưu tiên.' },
    { t: 'Thỏa thuận bồi thường bình tĩnh, không xong thì gọi CSGT', why: 'Không to tiếng, không tự xử.' },
  ];
  const bad = [{ t: 'Phóng xe đi luôn cho nhanh', why: 'Bỏ chạy khỏi hiện trường là vi phạm pháp luật.' }, { t: 'Lớn tiếng đổ lỗi cho bạn kia', why: 'Căng thẳng chỉ làm mọi chuyện tệ hơn.' }, { t: 'Đứng giữa đường để chụp ảnh cho rõ', why: 'Rất nguy hiểm, xe khác có thể đâm vào.' }, { t: 'Dúi tiền cho xong rồi đi, không ghi lại gì', why: 'Không có bằng chứng, dễ bị đòi thêm sau đó.' }];
  let step = 0, wrong = 0;
  st.innerHTML = `<div class="sw"><div class="hint">Mochi vừa quẹt nhẹ xe Bạn Gấu. Chạm lần lượt <b>4 hành động đúng theo thứ tự</b>.</div><div class="box" id="sc" style="padding:0;overflow:hidden"></div><div id="cards" style="display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));margin-top:12px"></div><div class="row" id="done" style="margin-top:10px"></div></div>`;
  function scene() {
    let s = `<svg viewBox="0 0 600 240" style="width:100%;display:block"><rect width="600" height="240" fill="#eaf6e6"/><rect y="120" width="600" height="120" fill="#8a8f99"/><path d="M0 180 H600" stroke="#fff" stroke-width="5" stroke-dasharray="30 20"/><rect y="112" width="600" height="10" fill="#c9b9a2"/>`;
    const sx = step >= 3 ? 0 : 1, y = step >= 3 ? 96 : 150;
    s += `<g transform="translate(${step >= 3 ? 120 : 230} ${y})"><circle cx="10" cy="30" r="14" fill="#6b625b" stroke="${L}" stroke-width="3"/><circle cx="70" cy="30" r="14" fill="#6b625b" stroke="${L}" stroke-width="3"/><path d="M10 30 Q30 0 70 6 L70 30" fill="#f0a3a8" stroke="${L}" stroke-width="3"/>${step >= 1 ? `<circle cx="76" cy="8" r="6" fill="#ffd34d" stroke="${L}" stroke-width="2"><animate attributeName="opacity" values="1;.2;1" dur=".7s" repeatCount="indefinite"/></circle>` : ''}</g>`;
    s += `<g transform="translate(${step >= 3 ? 380 : 320} ${y})"><circle cx="10" cy="30" r="14" fill="#6b625b" stroke="${L}" stroke-width="3"/><circle cx="70" cy="30" r="14" fill="#6b625b" stroke="${L}" stroke-width="3"/><path d="M10 30 Q30 0 70 6 L70 30" fill="#9ad0f5" stroke="${L}" stroke-width="3"/></g>`;
    s += `<g transform="translate(220 20)">${api.mochi({ size: 110, mood: step >= 4 ? 'happy' : 'shock' }).replace('<svg', '<svg x="0" y="0"')}</g><g transform="translate(300 20)">${api.A.bear({ size: 110, mood: step >= 2 ? 'happy' : 'sad' }).replace('<svg', '<svg x="0" y="0"')}</g>`;
    if (step >= 2) s += `<g transform="translate(150 20)"><rect width="110" height="34" rx="14" fill="#fff" stroke="${L}" stroke-width="3"/><text x="55" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="${L}">Bạn có sao không?</text></g>`;
    if (step >= 3) s += `<g transform="translate(470 30)"><rect width="60" height="40" rx="8" fill="#6b625b" stroke="${L}" stroke-width="3"/><circle cx="30" cy="20" r="11" fill="#9ad0f5" stroke="#fff" stroke-width="3"/><circle cx="30" cy="20" r="30" fill="#fff" opacity=".35"/></g>`;
    if (step >= 4) s += `<g transform="translate(270 60)">${api.A.heart(30, 0, 14)}</g>`;
    $('sc', st).innerHTML = s + '</svg>';
  }
  function cards() {
    const all = api.shuffle(good.map((g, i) => ({ ...g, i })).filter(g => g.i >= step).concat(bad));
    $('cards', st).innerHTML = ''; all.forEach(c => { const b = el(`<button class="btn" style="justify-content:flex-start;text-align:left;min-height:60px">${api.esc(c.t)}</button>`); b.onclick = () => pick(c); $('cards', st).appendChild(b); });
    $('done', st).innerHTML = good.slice(0, step).map((g, i) => `<span class="chip" style="background:#dcefe0">${i + 1}. ${api.esc(g.t)}</span>`).join('');
  }
  function pick(c) {
    if (c.i === step) { step++; api.sfx.good(); scene(); cards(); if (step === 4) api.later(900, () => api.done({ score: Math.max(0, 1 - wrong * .15), detail: { wrong }, review: good.map((g, i) => review(true, `${i + 1}. ${g.t}`, g.why)).concat([review(wrong === 0, 'Không chọn hành động sai', 'Không bỏ chạy, không to tiếng, không đứng giữa đường.', wrong + ' lần sai')]) })); }
    else if (c.i != null) { wrong++; api.oops('Đúng việc nhưng chưa đúng lúc! An toàn trước tiên: dừng lại, bật đèn cảnh báo, đứng vào lề.', 'shock', 1800); }
    else { wrong++; api.oops(c.why, 'cry', 1800); }
  }
  scene(); cards();
};

// =====================================================================================
// 12. BÁC SĨ MÈO TẬP SỰ
// =====================================================================================
G.bac_si = (st, api) => {
  let wrong = 0, concl = true;
  st.innerHTML = `<div class="sw"><div class="hint">Lượt 1 · Bạn Gấu cùng phòng bị sốt, Mochi làm bác sĩ phụ. Kéo nhiệt kế vào nách Bạn Gấu.</div><div class="col2"><div class="box" style="display:grid;justify-items:center;position:relative"><div id="pt" aria-label="Nhiệt kế" style="width:200px">${api.A.bear({ mood: 'sad', size: 200 })}</div><div id="arm" aria-label="Nách Bạn Gấu" style="position:absolute;left:calc(50% + 40px);top:150px;width:60px;height:50px;border-radius:50%"></div><div id="rd" class="chip" style="margin-top:6px">Nhiệt độ: ?</div></div><div id="rt"></div></div></div>`;
  const d = api.dnd();
  const th = el(`<div><svg viewBox="0 0 20 60" width="20" height="56"><rect x="6" y="2" width="8" height="44" rx="4" fill="#fff" stroke="${L}" stroke-width="2.5"/><rect x="8.5" y="20" width="3" height="26" fill="#d9675f"/><circle cx="10" cy="50" r="7" fill="#d9675f" stroke="${L}" stroke-width="2.5"/></svg> Nhiệt kế</div>`);
  $('rt', st).appendChild(el(`<div class="box"><b>Dụng cụ</b><div id="tl" class="row" style="margin-top:8px"></div></div>`)); $('tl', st).appendChild(th); d.item(th, 'th');
  d.target($('arm', st), () => { th.remove(); $('arm', st).innerHTML = `<svg viewBox="0 0 20 60" width="22"><rect x="6" y="2" width="8" height="44" rx="4" fill="#fff" stroke="${L}" stroke-width="2.5"/><circle cx="10" cy="50" r="7" fill="#d9675f" stroke="${L}" stroke-width="2.5"/></svg>`; let t = 36.2; const tk = api.every(60, () => { t += .1; $('rd', st).textContent = 'Nhiệt độ: ' + t.toFixed(1) + '°C'; if (t >= 39.2) { clearInterval(tk); $('rd', st).style.background = '#f9d9d4'; api.sfx.beep(); conclude(); } }); });
  d.target($('pt', st), () => api.oops('Kẹp nhiệt kế vào nách Bạn Gấu nhé (vùng sáng bên phải)!', 'shock', 1400));
  $('arm', st).style.outline = '4px dashed #e59a4a';
  function conclude() {
    $('rt', st).innerHTML = `<div class="box"><b>39.2°C, Bạn Gấu bị gì?</b><div style="display:grid;gap:8px;margin-top:8px">${[['Bình thường, không sao', 0], ['Sốt nhẹ', 0], ['Sốt cao', 1]].map(([t, k]) => `<button class="btn" data-k="${k}">${t}</button>`).join('')}</div></div>`;
    $('rt', st).querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (b.dataset.k === '1') { api.sfx.good(); cabinet(); } else { concl = false; wrong++; api.oops('Từ khoảng 39°C là sốt cao rồi!', 'shock', 1500); } });
  }
  function cabinet() {
    st.querySelector('.hint').textContent = 'Lượt 2 · Chọn đồ: kéo đúng những thứ giúp hạ sốt vào khay sơ cứu. Đồ sai sẽ làm Bạn Gấu run rẩy!';
    const items = [['Paracetamol (đọc nhãn, hỏi dược sĩ về liều)', true], ['Khăn ấm chườm nách, bẹn', true], ['Oresol pha đúng hướng dẫn', true], ['Túi đá lạnh', false, 'Đá lạnh gây co mạch, người run lên mà không hạ sốt!'], ['Kháng sinh còn thừa', false, 'Kháng sinh không hạ sốt và chỉ dùng khi bác sĩ kê!'], ['Chăn bông thật dày', false, 'Ủ ấm làm nhiệt độ tăng thêm!'], ['Cà phê sữa đá', false, 'Cà phê không giúp hạ sốt, còn gây mất nước!']];
    let got = 0;
    $('rt', st).innerHTML = `<div class="box"><b>Tủ thuốc</b><div id="cab" class="row" style="margin-top:8px"></div></div><div class="box" id="tray" style="margin-top:12px;min-height:110px;background:#e6f3e8"><b>Khay sơ cứu</b><div id="tr" class="row" style="margin-top:8px"></div></div><p class="small muted">Thuốc của người tuyệt đối không cho mèo, chó uống: Mochi ốm phải đưa đi thú y. Game không đưa liều thuốc. Nội dung cần chuyên gia y tế thẩm định.</p>`;
    api.shuffle(items).forEach(it => { const t = el(`<div>${api.esc(it[0])}</div>`); $('cab', st).appendChild(t); d.item(t, it); });
    d.target($('tray', st), (it, tile) => { if (it[1]) { $('tr', st).appendChild(tile); tile.style.background = '#c7f0d8'; tile.style.pointerEvents = 'none'; got++; api.sfx.good(); if (got === 3) { $('pt', st).innerHTML = api.A.bear({ mood: 'happy', size: 200 }); api.later(900, end); } } else { wrong++; $('pt', st).innerHTML = api.A.bear({ mood: 'sad', size: 200 }) ; api.oops(it[2], 'shock', 2000); api.later(2000, () => { if ($('pt', st)) $('pt', st).innerHTML = api.A.bear({ mood: 'sad', size: 200 }); }); } });
  }
  function end() { api.done({ score: Math.max(0, 1 - wrong * .15), detail: { wrong }, review: [
    review(concl, 'Đo nhiệt độ trước, 39.2°C là sốt cao', 'Có con số mới biết mức độ và theo dõi được.'),
    review(wrong === 0, 'Chọn đúng: thuốc hạ sốt, khăn ấm, Oresol', 'Không chườm đá, không tự dùng kháng sinh, không ủ chăn.', wrong + ' lần chọn nhầm'),
    review(true, 'Biết khi nào phải đi viện', 'Lơ mơ, co giật, khó thở, hoặc sốt không giảm: gọi 115 hoặc đi khám.'),
    review(true, 'Thuốc của người không dùng cho thú cưng', 'Paracetamol rất độc với mèo. Mochi sốt hay ốm thì đưa đi khám thú y, không tự cho uống thuốc.')] }); }
};

// =====================================================================================
// 13. CHUYÊN KHOA CHUẨN XÁC
// =====================================================================================
G.chuyen_khoa = (st, api) => {
  const K = [['cc', 'Cấp cứu', '#d9675f'], ['dl', 'Da liễu', '#f0a3a8'], ['tmh', 'Tai Mũi Họng', '#5b9cc2'], ['rhm', 'Răng Hàm Mặt', '#c9a8dd'], ['mat', 'Mắt', '#5fa77a'], ['nth', 'Nội tiêu hóa', '#e59a4a']];
  const P = [
    { who: 'bear', name: 'Bạn Gấu', sym: 'Đau bụng dữ dội vùng dưới bên phải, sốt, buồn nôn', k: 'cc', why: 'Nghi viêm ruột thừa: vào Cấp cứu ngay, bác sĩ ngoại sẽ khám và mổ nếu cần.' },
    { who: 'dog', name: 'Bạn Chó', sym: 'Nổi mẩn đỏ, ngứa khắp người sau khi ăn hải sản', k: 'dl', why: 'Dị ứng ngoài da: Da liễu. Nếu khó thở, sưng môi thì vào Cấp cứu.' },
    { who: 'old', name: 'Cụ Mèo', sym: 'Đau họng, nghẹt mũi 3 ngày', k: 'tmh', why: 'Bệnh đường hô hấp trên: Tai Mũi Họng.' },
    { who: 'rat', name: 'Bạn Chuột', sym: 'Đau răng hàm, sưng lợi', k: 'rhm', why: 'Răng Hàm Mặt.' },
    { who: 'cat', name: 'Mochi', sym: 'Mắt đỏ, cộm, chảy ghèn', k: 'mat', why: 'Khoa Mắt.' },
    { who: 'dog2', name: 'Bạn Cún', sym: 'Ợ chua, đau bụng âm ỉ sau khi ăn', k: 'nth', why: 'Nội tiêu hóa (không phải cấp cứu nếu đau nhẹ, âm ỉ).' },
  ];
  const face = (w) => w === 'bear' ? api.A.bear({ size: 64, mood: 'sad' }) : w === 'dog' ? api.A.dog({ size: 64, mood: 'sad' }) : w === 'old' ? api.A.cat({ old: true, fur: '#c9c4bd', fur2: '#a39d96', size: 64, mood: 'sad' }) : w === 'rat' ? api.A.rat({ size: 64 }) : w === 'dog2' ? api.A.dog({ size: 64, mood: 'idle', fur: '#d9d2c5', ear: '#6b5a4b' }) : api.mochi({ size: 64, mood: 'sad' });
  const res = {};
  st.innerHTML = `<div class="sw"><div class="hint">Kéo từng bạn cùng phòng tới đúng cửa chuyên khoa.</div><div id="doors" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px"></div><div id="q" style="display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));margin-top:14px"></div><p class="small muted">Nội dung y tế cần chuyên gia thẩm định.</p></div>`;
  const d = api.dnd();
  K.forEach(([id, n, c]) => { const dr = el(`<div class="door" style="background:${c}22"><svg viewBox="0 0 40 24" width="44"><rect x="2" y="2" width="36" height="20" rx="4" fill="${c}" stroke="${L}" stroke-width="2.5"/><path d="M20 7 v10 M15 12 h10" stroke="#fff" stroke-width="3"/></svg><b>${n}</b><div class="row" data-in style="justify-content:center"></div></div>`); $('doors', st).appendChild(dr);
    d.target(dr, (p, tile) => { if (res[p.name] === true) return; if (p.k === id) { if (res[p.name] === undefined) res[p.name] = true; else res[p.name] = 'retry'; tile.remove(); dr.querySelector('[data-in]').insertAdjacentHTML('beforeend', `<span class="chip" style="font-size:12px">${api.esc(p.name)}</span>`); api.sfx.good(); if (Object.values(res).filter(v => v).length === P.length && P.every(x => res[x.name])) api.later(500, end); } else { res[p.name] = false; api.oops(`${p.name} đi nhầm khoa rồi! Đọc kỹ triệu chứng nhé.`, 'shock', 1500); } }); });
  api.shuffle(P).forEach(p => { const t = el(`<div style="display:grid;grid-template-columns:64px minmax(0,1fr);gap:8px;align-items:center;text-align:left;font-weight:700"><div>${face(p.who)}</div><div><b>${p.name}</b><br><span style="font-size:14px">${api.esc(p.sym)}</span></div></div>`); $('q', st).appendChild(t); d.item(t, p); });
  function end() { const ok = P.filter(p => res[p.name] === true).length; api.done({ score: ok / P.length, detail: res, review: P.map(p => review(res[p.name] === true, `${p.name}: ${K.find(k => k[0] === p.k)[1]}`, p.why, 'Nhầm lần đầu')) }); }
};

// =====================================================================================
// 14. 6 BƯỚC KHÁM BHYT
// =====================================================================================
G.bhyt = (st, api) => {
  const S = ['Máy phát số thứ tự (7h sáng)', 'Quầy tiếp nhận: căn cước / VssID', 'Phòng bác sĩ chuyên khoa', 'Phòng xét nghiệm / X-quang', 'Quầy giám định BHYT & thu viện phí', 'Quầy dược BHYT nhận thuốc'];
  const put = Array(6).fill(null); let checks = 0;
  st.innerHTML = `<div class="sw"><div class="hint">Kéo 6 thẻ vào đúng thứ tự trên đường đi trong bệnh viện, rồi bấm "Mochi đi khám".</div><div class="col2"><div class="box"><svg viewBox="0 0 300 70" style="width:100%"><rect x="20" y="10" width="260" height="56" rx="8" fill="#e8f6ff" stroke="${L}" stroke-width="3"/><rect x="120" y="30" width="60" height="36" fill="#fff" stroke="${L}" stroke-width="3"/><path d="M150 16 v12 M144 22 h12" stroke="#d9675f" stroke-width="4"/><text x="150" y="8" font-size="10" text-anchor="middle" font-weight="900" fill="${L}">BỆNH VIỆN</text></svg><div id="sl" style="display:grid;gap:8px;margin-top:8px"></div></div><div><div class="box"><b>Thẻ các bước</b><div id="pool" class="row" style="margin-top:8px"></div></div><div class="row" style="margin-top:12px;justify-content:space-between"><div style="width:90px" id="bm">${api.mochi({ size: 90 })}</div><button class="btn go" id="go">Mochi đi khám</button></div></div></div><p class="small muted">Quy trình có thể khác nhau giữa các bệnh viện. Cần chuyên gia thẩm định.</p></div>`;
  const d = api.dnd(); const pool = $('pool', st);
  S.forEach((s, i) => { const sl = el(`<div class="slot"><b style="width:26px;height:26px;border-radius:50%;background:#a35f1f;color:#fff;display:grid;place-items:center;flex:none">${i + 1}</b></div>`); $('sl', st).appendChild(sl); d.target(sl, k => { const o = put.indexOf(k); if (o >= 0) put[o] = null; if (put[i] != null) put[i] = null; put[i] = k; draw(); }); });
  d.target(pool, k => { const o = put.indexOf(k); if (o >= 0) put[o] = null; draw(); });
  const order = api.shuffle([0, 1, 2, 3, 4, 5]);
  function draw() { const sl = [...$('sl', st).children]; sl.forEach(s => { s.querySelectorAll('.tile').forEach(t => t.remove()); s.classList.remove('ok'); }); pool.innerHTML = ''; order.forEach(k => { const t = el(`<div style="font-size:14px">${api.esc(S[k])}</div>`); d.item(t, k); const at = put.indexOf(k); (at >= 0 ? sl[at] : pool).appendChild(t); }); }
  draw();
  $('go', st).onclick = () => {
    if (put.some(x => x === null)) return api.yay('Xếp đủ 6 bước trước nhé!');
    checks++; const sl = [...$('sl', st).children]; let bad = 0; put.forEach((k, i) => { if (k === i) sl[i].classList.add('ok'); else bad++; });
    if (bad) { api.oops(`Còn ${bad} bước sai chỗ: Mochi đi lạc và bị nhắc "xếp hàng lại em ơi"!`, 'cry', 2000); return; }
    $('bm', st).innerHTML = api.mochi({ size: 90, mood: 'happy' }); api.sfx.win();
    api.later(700, () => api.done({ score: checks === 1 ? 1 : checks === 2 ? .8 : .6, detail: { checks }, review: S.map((s, i) => review(true, `${i + 1}. ${s}`, ['Đi sớm để lấy số thứ tự nhỏ.', 'Mang căn cước hoặc VssID; khám đúng tuyến để hưởng đủ BHYT.', 'Bác sĩ khám và chỉ định xét nghiệm nếu cần.', 'Làm xong quay lại bác sĩ nhận kết luận và đơn thuốc.', 'Giám định BHYT và đóng phần đồng chi trả.', 'Nhận thuốc BHYT, đọc kỹ hướng dẫn dùng.'][i])).concat([review(checks === 1, 'Xếp đúng ngay lần đầu', '', (checks - 1) + ' lần làm lại')]) }));
  };
};

return G;
})();
