// PROTOTYPE - NOT FOR PRODUCTION
// Các bài "Di chuyển thông minh" thuộc chương Di chuyển. Nội dung và số liệu nằm ở smart-data.js.
// Mỗi bài là một hàm (st, api) giống games.js, đăng ký thêm vào window.GAMES.

// ---------- Bộ tính lịch trình (thuần tính toán, không đụng giao diện) ----------
window.SMART_ROUTE = (() => {
  const D = window.SMART.toi_uu_lich, ROAD = 1.2; // đường thật dài hơn đường chim bay
  const km = (a, b) => Math.round(Math.hypot(a.x - b.x, a.y - b.y) * ROAD * 10) / 10;
  const inside = (t, r) => r && t >= r[0] && t < r[1];
  const dur = m => m < 60 ? m + ' phút' : Math.floor(m / 60) + ' giờ' + (m % 60 ? ' ' + m % 60 + ' phút' : '');
  const vnd = n => n.toLocaleString('vi-VN') + 'đ';
  // Một chặng: trả về { min, cost, why } ; why khác null là không đi được
  function leg(L, a, b, mode, dep, rain) {
    const m = D.modes[mode], d = km(a, b), wet = inside(dep, rain), r = { mode, km: d, min: 0, cost: 0, why: null, transfer: false, peak: false };
    if (!L.modes.includes(mode)) r.why = 'Không có trong màn này';
    else if (mode === 'metro' && !(a.metro && b.metro)) r.why = 'Một đầu không gần ga';
    else if (m.maxKm && d > m.maxKm) r.why = 'Quá xa để đi bộ';
    else if (wet && m.maxWet != null && d > m.maxWet) r.why = 'Không an toàn khi mưa lớn';
    r.transfer = mode === 'bus' && !a.bus.some(x => b.bus.includes(x));
    r.peak = !!m.peak && dep != null && inside(dep, D.peak);
    r.min = Math.ceil(d * m.min * (r.peak ? D.peak[2] : 1) + m.wait + (r.transfer ? D.transfer.min : 0));
    r.cost = Math.round((m.open + d * m.fee) / 1000) * 1000 + (r.transfer ? D.transfer.cost : 0);
    return r;
  }
  // Giờ bắt đầu sớm nhất và giờ muộn nhất còn kịp, khi tới nơi lúc arr
  function slot(s, arr) {
    const win = s.at != null ? [[s.at, s.at + s.dur]] : s.win;
    for (const [o, c] of win) if (arr <= c - s.dur) return { start: Math.max(arr, o), last: c - s.dur, ok: true };
    return { start: arr, last: win[win.length - 1][1] - s.dur, ok: false };
  }
  // Chạy cả ngày. order: id các điểm, modes['a>b'] = phương tiện. from: tiếp tục từ giữa ngày.
  function run(L, order, modes, o = {}) {
    const by = id => id === 'home' ? L.home : { ...L.stops.find(s => s.id === id), ...((o.change || {})[id] || {}) };
    let at = o.from ? o.from.id : 'home', t = o.from ? o.from.t : L.start;
    const rows = [], bad = []; let cost = o.from ? o.from.cost : 0;
    for (const id of order) {
      const a = by(at), s = by(id), mode = modes[at + '>' + id];
      if (!mode) { bad.push({ id, kind: 'mode', text: `Chưa chọn phương tiện tới ${s.name}.` }); break; }
      const g = leg(L, a, s, mode, t, o.rain), arr = t + g.min, w = slot(s, arr);
      rows.push({ id, from: at, leg: g, dep: t, arr, start: w.start, end: w.start + s.dur, wait: w.start - arr, slack: w.last - arr, ok: w.ok && !g.why, appt: s.at != null });
      if (g.why) bad.push({ id, kind: 'safe', text: `${D.modes[mode].name} tới ${s.name}: ${g.why.toLowerCase()}.` });
      else if (!w.ok) bad.push({ id, kind: 'late', text: `${s.name}: tới trễ ${dur(arr - w.last)}.` });
      cost += g.cost; t = w.start + s.dur; at = id;
    }
    if (cost > L.budget) bad.push({ id: null, kind: 'money', text: `Vượt ngân sách ${vnd(cost - L.budget)}.` });
    return { rows, bad, cost, ok: !bad.length && rows.length === order.length, end: t };
  }
  const sum = rows => ({ move: rows.reduce((a, r) => a + r.leg.min, 0), wait: rows.reduce((a, r) => a + r.wait, 0), buffer: rows.length ? Math.min(...rows.map(r => r.slack)) : 0 });
  // Khi có biến cố lúc t: các việc đã bắt đầu trước t được giữ, phần còn lại đi tiếp từ điểm cuối cùng đó
  function cut(rows, t) { const lock = rows.filter(r => r.start < t), last = lock[lock.length - 1]; return { lock, from: { id: last.id, t: Math.max(last.end, t), cost: lock.reduce((a, r) => a + r.leg.cost, 0) } }; }
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  // 4 tiêu chí, mỗi tiêu chí 0..1
  function grade(L, rows, cost) {
    const s = sum(rows);
    const money = clamp(1 - Math.max(0, cost / L.budget - .6) * 1.25), time = clamp(1 - (s.move - L.goodMove) / (L.maxMove - L.goodMove) * .6, .4);
    const flex = s.buffer >= 15 ? 1 : s.buffer >= D.safeBuffer ? .85 : s.buffer >= 5 ? .6 : .35;
    return { ...s, money, time, flex, score: .3 + .7 * (money + time + flex) / 3 };
  }
  return { D, km, leg, slot, run, cut, sum, grade, vnd, dur };
})();

(() => {
const L0 = '#5a3a2e';
const css = document.createElement('style');
css.textContent = `
.sm-lv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:14px}
.sm-lv button{display:grid;gap:4px;align-content:start;text-align:left;padding:14px 16px;border:3px solid var(--line);border-radius:20px;background:#fff;color:var(--ink);font:inherit;cursor:pointer;box-shadow:0 4px 0 var(--line)}
.sm-lv button:active{transform:translateY(3px);box-shadow:0 1px 0 var(--line)}
.sm-lv button.next{background:#fff3c4}.sm-lv b{font:800 19px/1.2 var(--display)}
.sm-steps{margin:8px 0 0;padding-left:22px;display:grid;gap:6px}
.sm-bar{position:sticky;top:-27px;z-index:5;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;padding:8px;margin:0 0 12px;border-radius:18px;background:#fffaf2;border:3px solid var(--line)}
.sm-bar div{display:grid;justify-items:center;text-align:center;min-width:0}.sm-bar b{font:800 19px/1.2 var(--display);font-variant-numeric:tabular-nums}.sm-bar small{font-size:13px;color:var(--muted);font-weight:700}.sm-bar .bad b{color:var(--danger)}
.sm-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:16px;align-items:start}
.sm-map svg{display:block;width:100%;height:auto}.sm-map{padding:8px!important}
.sm-list{display:grid;gap:8px;margin:0;padding:0;list-style:none}
.sm-drop{border-radius:16px;min-height:58px}.sm-drop.empty{display:grid;place-items:center;border:2.5px dashed #c9a988;background:#fbf0e2;color:var(--muted);font-weight:700;text-align:center;padding:8px}
.sm-card.tile{display:grid;grid-template-columns:34px minmax(0,1fr);gap:10px;width:100%;text-align:left;align-items:center;padding:9px 12px;border:2.5px solid var(--line)}
.sm-card b{display:block;font:800 17px/1.25 var(--display)}.sm-card small,.sm-lock small{display:block;font-size:14px;font-weight:600;color:var(--muted);line-height:1.35}
.sm-no{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--primary);border:2.5px solid var(--line);font:800 16px/1 var(--display)}
.sm-lock{display:grid;grid-template-columns:34px minmax(0,1fr);gap:10px;align-items:center;padding:9px 12px;border-radius:14px;background:#e6f3e8;border:2.5px solid #5fa77a}
.sm-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px;align-items:center}.sm-mv{display:grid;gap:4px}
.sm-mv button{width:44px;height:44px;border-radius:12px;border:2.5px solid var(--line);background:#fff;cursor:pointer;display:grid;place-items:center;padding:0}.sm-mv button:disabled{opacity:.35;cursor:default}
.sm-mv{grid-auto-flow:column}
.sm-leg{margin:0 0 0 16px;padding:2px 0 2px 14px;border-left:4px dashed #c9a988;min-width:0}
.sm-leg>small{display:block;font-size:14px;font-weight:700;color:var(--muted);margin-bottom:5px}
.sm-modes{display:flex;flex-wrap:wrap;gap:6px}
.sm-modes button{min-height:48px;padding:5px 10px;border-radius:12px;border:2.5px solid #cdb096;background:#fff;color:var(--ink);font:700 14px/1.25 var(--body,inherit);text-align:left;cursor:pointer}
.sm-modes button span{display:block;font-weight:600;color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums}
.sm-modes button[aria-pressed=true]{border-color:var(--line);background:#ffe08a;box-shadow:0 3px 0 var(--line)}.sm-modes button[aria-pressed=true] span{color:var(--ink)}
.sm-modes button:disabled{background:#f3ebe0;color:#6e5a4d;cursor:not-allowed;border-style:dashed}
.sm-tm{margin-top:4px;padding:6px 10px;border-radius:10px;font-size:14px;font-weight:700;background:#e6f3e8;color:#24593a}.sm-tm.warn{background:#fff0c9;color:#74420c}.sm-tm.bad{background:#ffe3dc;color:#97301f}
.sm-res{margin-top:12px;padding:14px 16px;border-radius:18px;border:3px solid var(--line);background:#fff}.sm-res:focus{outline:3px solid #2f6f99;outline-offset:3px}.sm-res ul{margin:6px 0 0;padding-left:20px;display:grid;gap:4px}
.sm-res.ok{background:#e9f6ea}.sm-res.no{background:#fff0ea}
.sm-ev{background:#e8f2fb;border:3px solid #2f6f99;border-radius:20px;padding:14px 18px;margin-bottom:12px}.sm-ev h2{font-size:21px;line-height:27px}.sm-ev:focus{outline:3px solid #2f6f99;outline-offset:3px}
.sm-act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.sm-act .go{flex:1 1 200px}
.sm-hist{width:100%;border-collapse:collapse;font-size:14px;font-variant-numeric:tabular-nums}.sm-hist th,.sm-hist td{padding:6px 4px;border-bottom:1.5px solid #ecd9c4;text-align:right}.sm-hist th:first-child,.sm-hist td:first-child{text-align:left}
#stage h2{overflow-wrap:anywhere}
@media(min-width:861px){.sm-two>div:first-child{position:sticky;top:56px}}
@media(max-width:860px){.sm-two{grid-template-columns:minmax(0,1fr)}}
@media(max-width:600px){.sm-lv{grid-template-columns:minmax(0,1fr)}.sm-bar{gap:2px;padding:7px 4px}.sm-bar b{font-size:16px}.sm-bar small{font-size:12px}.sm-mv{grid-auto-flow:row}.sm-leg{margin-left:8px;padding-left:10px}.sm-modes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}}
`;
document.head.appendChild(css);
const review = (ok, t, why, noL) => ({ ok, t, why, noL });
const hm = t => `${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, '0')}`;
const still = () => document.documentElement.classList.contains('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
const arrow = up => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="${up ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'}" fill="none" stroke="${L0}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// =====================================================================================
// THE ROUTE OPTIMIZER · Tối ưu hành trình
// =====================================================================================
const MCOL = { walk: '#5fa77a', bus: '#3f7f58', metro: '#2f6f99', bike: '#d07a1f', car: '#8a4bbd' };
window.GAMES.toi_uu_lich = (st, api) => {
  const R = window.SMART_ROUTE, D = R.D, $ = id => st.querySelector('#' + id), esc = api.esc, vnd = R.vnd;
  intro();

  function intro() {
    const next = (D.levels.find(l => !api.passed.includes(l.n)) || D.levels[2]).n;
    st.innerHTML = `<div class="sw"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div style="width:96px;flex:none">${api.mochi({ mood: 'happy', size: 96 })}</div>
      <div><h2>Một ngày, nhiều nơi phải tới</h2><p style="margin:6px 0 0">Xếp thứ tự các điểm và chọn phương tiện từng chặng, sao cho kịp mọi giờ hẹn mà không vượt ngân sách. Có nhiều lịch trình đúng.</p></div></div>
      <ol class="sm-steps"><li>Đưa các điểm vào lịch theo thứ tự bạn muốn đi.</li><li>Chọn phương tiện cho từng chặng.</li><li>Bấm "Kiểm tra lịch trình", sửa bao nhiêu lần cũng được rồi chốt.</li></ol>
      <div class="sm-lv">${D.levels.map(l => `<button data-l="${l.n}" class="${l.n === next ? 'next' : ''}"><small class="muted">Cấp ${l.n}${api.passed.includes(l.n) ? ' · Đã qua' : ''}</small><b>${esc(l.name)}</b><span>${esc(l.sub)}</span><small class="muted">Ngân sách ${vnd(l.budget)} · tối đa ${l.n} sao</small></button>`).join('')}</div>
      <p class="small muted" style="margin-top:14px">Địa điểm, thời gian và giá tiền đều là số liệu mô phỏng.</p></div>`;
    st.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { api.sfx.tap(); play(D.levels[b.dataset.l - 1]); });
  }

  function play(L) {
    const d = api.dnd(), hist = [];
    let order = [], modes = {}, res = null, checks = 0, ended = false;
    let ev = null; // sau biến cố: { from, rain, change, lock: [rows], plan }
    const stop = id => ({ ...L.stops.find(s => s.id === id), ...((ev && ev.change[id]) || {}) });
    const place = id => id === 'home' ? L.home : stop(id);
    const opt = () => ev ? { from: ev.from, rain: ev.rain, change: ev.change } : {};
    const locked = () => ev ? ev.lock : [];
    const start = () => ev ? ev.from.id : 'home';
    const need = () => L.stops.length - locked().length;
    const rest = () => L.stops.map(s => s.id).filter(id => !order.includes(id) && !locked().some(r => r.id === id));
    const spent = () => { let c = ev ? ev.from.cost : 0, at = start(); order.forEach(id => { const m = modes[at + '>' + id]; if (m) c += R.leg(L, place(at), place(id), m, null).cost; at = id; }); return c; };

    st.innerHTML = `<div class="sw"><div id="ev"></div><div class="hint" id="story">${esc(L.story)} Bắt đầu từ ${esc(L.home.name.toLowerCase())} lúc ${hm(L.start)}.</div>
      <div class="sm-bar" id="bar" style="grid-template-columns:repeat(5,minmax(0,1fr))"></div>
      <div class="sm-two"><div><div id="tray"></div><div class="box sm-map" id="map"></div><ul class="sm-leg2" id="mleg" style="margin-top:8px"></ul></div>
      <div><h2 style="font-size:20px;line-height:26px;margin-bottom:8px">Lịch trong ngày</h2><ol class="sm-list" id="list"></ol><div id="res" class="sm-res" tabindex="-1" role="status" hidden></div><div class="sm-act" id="act"></div><div id="hist" style="margin-top:18px"></div></div></div>
      <p class="small muted">Xong việc ở một điểm là đi ngay tới điểm kế tiếp, tới sớm thì chờ tại đó.${L.n > 1 ? ' Đi trong giờ cao điểm 16:30–18:30, xe buýt, xe ôm và ô tô chậm gấp rưỡi.' : ''} Số liệu mô phỏng.</p></div>`;
    draw();

    function dirty() { res = null; }
    function put(id, i) { // đặt hoặc chuyển một điểm tới vị trí i
      const old = order.indexOf(id); if (old >= 0) order.splice(old, 1);
      order.splice(Math.min(i, order.length), 0, id); api.sfx.tap(); dirty(); draw(`[data-card="${id}"]`);
    }
    function draw(focus) {
      d.clear(); const at0 = start();
      // thanh trạng thái
      const c = spent(), rows = res ? [...locked(), ...res.rows] : null, s = rows && R.sum(rows);
      $('bar').innerHTML = [[vnd(L.budget - c), 'Tiền còn lại', c > L.budget], [rows ? `${rows.filter(r => r.ok).length}/${L.stops.length}` : `${locked().length + order.length}/${L.stops.length}`, rows ? 'Điểm kịp giờ' : 'Điểm đã xếp', rows && rows.some(r => !r.ok)], [s ? s.move + ' phút' : '–', 'Di chuyển'], [s ? s.wait + ' phút' : '–', 'Chờ'], [s ? (s.buffer < 0 ? 'Trễ' : s.buffer + ' phút') : '–', 'Đệm ít nhất', s && s.buffer < D.safeBuffer]].map(([b, t, bad]) => `<div class="${bad ? 'bad' : ''}"><b>${b}</b><small>${t}</small></div>`).join('');
      $('map').innerHTML = mapSvg(); $('mleg').innerHTML = L.modes.map(m => `<li><i style="background:${MCOL[m]}"></i>${D.modes[m].name}</li>`).join('') + '<li><i style="background:#fff3df"></i>Chưa chọn</li>';
      // các điểm chưa xếp
      const left = rest(); $('tray').innerHTML = left.length ? `<h2 style="font-size:20px;line-height:26px;margin-bottom:8px">Điểm cần tới</h2><div class="sm-list" id="pool"></div><p class="small muted" style="margin:8px 0 14px">Kéo thẻ vào lịch, hoặc bấm nút Thêm.</p>` : '';
      left.forEach(id => { const row = document.createElement('div'); row.className = 'sm-row'; row.append(card(id, '+')); const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'Thêm'; b.setAttribute('aria-label', 'Thêm ' + stop(id).name + ' vào cuối lịch'); b.onclick = () => put(id, order.length); row.append(b); $('pool').append(row); });
      // lịch
      const ol = $('list'); ol.innerHTML = '';
      locked().forEach((r, i) => ol.insertAdjacentHTML('beforeend', `<li class="sm-lock"><span class="sm-no" style="background:#a9d8b5">${i + 1}</span><span><b>${esc(stop(r.id).name)}</b><small>Đã xong lúc ${hm(r.end)}, đi bằng ${D.modes[r.leg.mode].name.toLowerCase()}</small></span></li>`));
      let at = at0;
      for (let i = 0; i < need(); i++) {
        const id = order[i];
        if (!id) { const li = document.createElement('li'), t = document.createElement('div'); t.className = 'sm-drop empty'; t.textContent = i === order.length ? 'Thả điểm tiếp theo vào đây' : 'Còn trống'; t.setAttribute('aria-label', 'Vị trí ' + (locked().length + i + 1) + ' trong lịch, còn trống'); d.target(t, x => put(x, order.length)); li.append(t); ol.append(li); continue; }
        ol.append(legRow(at, id, i));
        const li = document.createElement('li'), row = document.createElement('div'), t = document.createElement('div'), mv = document.createElement('div');
        row.className = 'sm-row'; t.className = 'sm-drop'; t.append(card(id, locked().length + i + 1)); d.target(t, x => { if (x !== id) put(x, i); }); t.removeAttribute('role'); t.tabIndex = -1;
        mv.className = 'sm-mv'; mv.innerHTML = `<button aria-label="Chuyển ${esc(stop(id).name)} lên trước" data-up="${id}" ${i ? '' : 'disabled'}>${arrow(true)}</button><button aria-label="Chuyển ${esc(stop(id).name)} ra sau" data-dn="${id}" ${i < order.length - 1 ? '' : 'disabled'}>${arrow(false)}</button>`;
        const [u, dn] = mv.children; u.onclick = () => { put(id, i - 1); back(`[data-up="${id}"]`, `[data-dn="${id}"]`); }; dn.onclick = () => { put(id, i + 1); back(`[data-dn="${id}"]`, `[data-up="${id}"]`); };
        row.append(t, mv); li.append(row); const r = res && res.rows[i]; if (r) li.insertAdjacentHTML('beforeend', timeRow(r)); ol.append(li); at = id;
      }
      result(); actions();
      if (hist.length) $('hist').innerHTML = `<h2 style="font-size:20px;line-height:26px;margin-bottom:6px">Phương án đã thử</h2><table class="sm-hist"><thead><tr><th>Lần</th><th>Chi phí</th><th>Di chuyển</th><th>Chờ</th><th>Đệm</th><th>Kết quả</th></tr></thead><tbody>${hist.slice(-4).map(h => `<tr><td>${h.n}</td><td>${vnd(h.cost)}</td><td>${h.move} phút</td><td>${h.wait} phút</td><td>${h.buffer < 0 ? 'Trễ' : h.buffer + ' phút'}</td><td>${h.ok ? 'Khả thi' : 'Chưa được'}</td></tr>`).join('')}</tbody></table>`; else $('hist').innerHTML = '';
      if (focus) back(focus);
    }
    const back = (...q) => { for (const x of q) { const e = st.querySelector(x); if (e && !e.disabled) { e.focus({ preventScroll: true }); return; } } };
    function card(id, no) { const s = stop(id), b = document.createElement('div'); b.className = 'sm-card'; b.dataset.card = id; b.innerHTML = `<span class="sm-no">${no}</span><span><b>${esc(s.name)}</b><small>${esc(s.what)} · ở lại ${s.dur} phút</small></span>`; d.item(b, id); return b; }
    function legRow(a, b, i) {
      const li = document.createElement('li'); li.className = 'sm-leg'; const key = a + '>' + b, A = place(a), B = place(b), r = res && res.rows[i], rain = ev && ev.rain;
      li.innerHTML = `<small>${esc(A.name)} tới ${esc(B.name)} · ${String(R.km(A, B)).replace('.', ',')} km</small><div class="sm-modes" role="group" aria-label="Phương tiện từ ${esc(A.name)} tới ${esc(B.name)}">${L.modes.map(m => {
        const on = modes[key] === m, g = on && r ? r.leg : R.leg(L, A, B, m, null), wet = !g.why && rain ? R.leg(L, A, B, m, rain[0], rain).why : null, why = g.why || wet;
        return `<button data-m="${m}" aria-pressed="${on}" ${why && !on ? 'disabled' : ''}>${D.modes[m].name}<span>${why ? why : `${g.min} phút · ${g.cost ? vnd(g.cost) : 'miễn phí'}${g.transfer ? ' · đổi tuyến' : ''}${on && r && g.peak ? ' · cao điểm' : ''}`}</span></button>`; }).join('')}</div>`;
      li.querySelectorAll('[data-m]').forEach(x => x.onclick = () => { modes[key] = x.dataset.m; api.sfx.tap(); dirty(); draw(); const s = [...st.querySelectorAll('.sm-leg')][i]; if (s) s.querySelector(`[data-m="${x.dataset.m}"]`).focus({ preventScroll: true }); });
      return li;
    }
    function timeRow(r) {
      const tight = r.ok && r.slack < D.safeBuffer, cls = !r.ok ? 'bad' : tight ? 'warn' : '';
      return `<div class="sm-tm ${cls}">Tới ${hm(r.arr)}${r.wait ? `, chờ ${R.dur(r.wait)}` : ''}. ${r.ok ? `Bắt đầu ${hm(r.start)}, xong ${hm(r.end)}.${tight ? ` Sát giờ: chỉ dư ${r.slack} phút.` : ''}` : r.leg.why ? `${r.leg.why}.` : `Trễ ${R.dur(-r.slack)}.`}</div>`;
    }
    function result() {
      const b = $('res'); b.hidden = !res; if (!res) return;
      b.className = 'sm-res ' + (res.ok ? 'ok' : 'no'); const t = res.rows.filter(r => r.ok && r.slack < D.safeBuffer);
      const firstLate = res.bad.find(x => x.kind === 'late');
      b.innerHTML = res.ok ? `<b>Lịch trình khả thi.</b><p style="margin:4px 0 0">Tổng chi ${vnd(res.cost)}, xong việc lúc ${hm(res.end)}. ${t.length ? `Nhưng ${esc(stop(t[0].id).name)} chỉ dư ${t[0].slack} phút, kẹt xe nhẹ là trễ.` : 'Các giờ hẹn đều còn khoảng đệm.'} Bạn có thể chốt, hoặc đổi thứ tự hay phương tiện rồi tính lại để so sánh trong bảng phương án đã thử.</p>`
        : `<b>Lịch trình chưa được.</b><ul>${res.bad.map(x => `<li>${esc(x.text)}</li>`).join('')}</ul>${firstLate ? '<p style="margin:6px 0 0">Sửa điểm trễ đầu tiên trước, vì nó kéo trễ các điểm sau.</p>' : ''}`;
    }
    function actions() {
      const full = order.length === need(); let at = start(); const picked = full && order.every(id => { const k = at + '>' + id; at = id; return modes[k]; });
      $('act').innerHTML = `${res && res.ok ? `<button class="btn go" id="fin">${L.event && !ev ? 'Chốt và bắt đầu ngày' : 'Chốt lịch trình'}</button>` : `<button class="btn go" id="chk" ${picked ? '' : 'disabled'}>${hist.length ? 'Tính lại lịch trình' : 'Kiểm tra lịch trình'}</button>`}<button class="btn" id="clr">Xếp lại từ đầu</button>${ev ? '<button class="btn" id="morn">Về lại buổi sáng</button>' : '<button class="btn" id="lvl">Đổi cấp</button>'}`;
      if (!picked) $('act').insertAdjacentHTML('beforeend', `<p class="small muted" style="margin:0;flex-basis:100%">${full ? 'Chọn phương tiện cho mọi chặng để kiểm tra.' : 'Xếp đủ các điểm vào lịch để kiểm tra.'}</p>`);
      if ($('chk')) $('chk').onclick = check; if ($('fin')) $('fin').onclick = settle;
      $('clr').onclick = () => { order = []; modes = {}; dirty(); api.sfx.tap(); draw(); };
      if ($('lvl')) $('lvl').onclick = () => { api.sfx.tap(); intro(); st.scrollTop = 0; };
      if ($('morn')) $('morn').onclick = () => { order = ev.plan.order.slice(); modes = { ...ev.plan.modes }; ev = null; $('ev').innerHTML = ''; dirty(); api.sfx.tap(); draw(); st.scrollTop = 0; };
    }
    function check() {
      checks++; res = R.run(L, order, modes, opt()); const all = [...locked(), ...res.rows], s = R.sum(all);
      hist.push({ n: checks, cost: res.cost, move: s.move, wait: s.wait, buffer: s.buffer, ok: res.ok }); res.ok ? api.sfx.good() : api.sfx.bad(); draw();
      $('res').focus({ preventScroll: true }); $('res').scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' });
    }
    function settle() {
      if (ended) return;
      if (L.event && !ev) return surprise();
      ended = true; $('act').querySelectorAll('button').forEach(b => b.disabled = true); $('list').inert = true; $('tray').inert = true;
      const rows = [...locked(), ...res.rows], cost = res.cost; st.scrollTop = 0;
      if (still()) return finish(rows, cost);
      let f = 0; api.loop(dt => { f += Math.max(0, dt) * 1.8; const k = Math.min(rows.length - 1, Math.floor(f)); if (f >= rows.length) { api.later(300, () => finish(rows, cost)); return false; } const a = place(rows[k].from), b = place(rows[k].id), p = f - k; $('map').innerHTML = mapSvg([a.x + (b.x - a.x) * p, a.y + (b.y - a.y) * p]); });
    }
    // Biến cố giữa ngày: giữ các điểm đã đi, đổi dữ kiện phần còn lại
    function surprise() {
      const E = L.event, { lock, from } = R.cut(res.rows, E.t), plan = { order: order.slice(), modes: { ...modes } };
      ev = { lock, plan, rain: E.rain, change: E.change, from };
      order = order.slice(lock.length); dirty(); api.sfx.hiss(); $('story').hidden = true;
      $('ev').innerHTML = `<div class="sm-ev" tabindex="-1" id="evb"><h2>${esc(E.title)}</h2><p style="margin:6px 0">${esc(E.text)}</p><ul style="margin:0;padding-left:20px">${E.rules.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p style="margin:8px 0 0"><b>Bạn đang ở ${esc(place(from.id).name)}, rời đi được từ ${hm(ev.from.t)}.</b> Kiểm tra lại phần còn lại của ngày, sửa nếu cần.</p></div>`;
      draw(); st.scrollTop = 0; $('evb').focus({ preventScroll: true });
    }
    // Tìm một thay đổi nhỏ (đổi phương tiện đúng 1 chặng) làm lịch tốt hơn, để gợi ý cụ thể
    function better(rows, cost, now) {
      const ord = rows.map(r => r.id).slice(locked().length); let best = null;
      ord.forEach((id, i) => { const r = rows[locked().length + i], k = r.from + '>' + id; L.modes.forEach(m => { if (m === r.leg.mode) return; const x = R.run(L, ord, { ...modes, [k]: m }, opt()); if (!x.ok) return; const g = R.grade(L, [...locked(), ...x.rows], x.cost); if (g.score > now.score + .02 && (!best || g.score > best.g.score)) best = { g, m, r, cost: x.cost }; }); });
      return best;
    }
    function finish(rows, cost) {
      const g = R.grade(L, rows, cost), tight = rows.reduce((a, r) => r.slack < a.slack ? r : a), dear = rows.reduce((a, r) => r.leg.cost > a.leg.cost ? r : a), alt = better(rows, cost, g), nm = id => stop(id).name, md = m => D.modes[m].name.toLowerCase();
      const changed = ev && JSON.stringify([ev.plan.order.slice(ev.lock.length), ev.plan.order.slice(ev.lock.length).map((id, i, a) => ev.plan.modes[(i ? a[i - 1] : ev.from.id) + '>' + id])]) !== JSON.stringify([order, order.map((id, i) => modes[(i ? order[i - 1] : ev.from.id) + '>' + id])]);
      const diff = alt && [alt.cost < cost ? `bớt ${vnd(cost - alt.cost)}` : alt.cost > cost ? `thêm ${vnd(alt.cost - cost)}` : '', alt.g.move < g.move ? `nhanh hơn ${g.move - alt.g.move} phút` : alt.g.move > g.move ? `lâu hơn ${alt.g.move - g.move} phút` : '', alt.g.buffer !== g.buffer ? `đệm ít nhất thành ${alt.g.buffer} phút` : ''].filter(Boolean).join(', ');
      api.done({ score: g.score, level: L.n, maxStars: L.n,
        detail: { cap: L.n, thu_tu: rows.map(r => r.id), xe: rows.map(r => r.leg.mode), chi: cost, di_chuyen: g.move, dem: g.buffer, so_lan_kiem_tra: checks, doi_sau_bien_co: ev ? changed : null },
        criteria: [
          { name: 'Tính khả thi', v: 1, text: `Kịp cả ${rows.length} điểm` },
          { name: 'Chi phí', v: g.money, text: `${vnd(cost)} trong ${vnd(L.budget)}` },
          { name: 'Hiệu quả thời gian', v: g.time, text: `${g.move} phút di chuyển cả ngày` },
          { name: 'Độ linh hoạt', v: g.flex, text: `Đệm ít nhất ${g.buffer} phút` } ],
        review: [
          review(tight.slack >= 15, `Chặng sát giờ nhất: tới ${nm(tight.id)} lúc ${hm(tight.arr)}, dư ${R.dur(tight.slack)}`, tight.slack >= 15 ? 'Khoảng đệm này đủ cho kẹt xe nhẹ hoặc chờ xe lâu hơn dự kiến.' : 'Nên dư từ 15 phút trước giờ hẹn. Nếu biết sắp trễ, hãy nhắn trước thay vì cố đi nhanh.', 'Cần cân nhắc'),
          review(dear.leg.cost <= L.budget * .4, dear.leg.cost ? `Chặng tốn nhất: ${md(dear.leg.mode)} tới ${nm(dear.id)}, ${vnd(dear.leg.cost)}` : 'Cả ngày không tốn tiền đi lại', dear.leg.cost <= L.budget * .4 ? 'Không chặng nào chiếm quá nhiều ngân sách.' : 'Một chặng chiếm hơn 40% ngân sách. Trả thêm tiền chỉ đáng khi nó cứu được một giờ hẹn.', 'Cần cân nhắc'),
          ...(ev ? [{ ok: true, okL: 'Ứng biến', t: changed ? 'Bạn đã đổi kế hoạch theo dữ kiện mới' : 'Kế hoạch ban đầu chịu được biến cố', why: changed ? 'Mưa lớn làm mất một số phương tiện, nên kiểm tra lại cả ngày thay vì chỉ sửa một chặng.' : 'Lịch có phương tiện che mưa và đủ khoảng đệm nên không phải đổi gì.' }] : []),
          alt ? { ok: false, noL: 'Gợi ý', t: `Thử ${md(alt.m)} thay ${md(alt.r.leg.mode)} khi tới ${nm(alt.r.id)}`, why: `Vẫn kịp mọi giờ hẹn: ${diff}.` } : { ok: true, okL: 'Tối ưu', t: 'Không có cách đổi phương tiện ở một chặng nào tốt hơn rõ rệt', why: 'Muốn cải thiện thêm, hãy thử đổi thứ tự các điểm.' } ] });
    }
    // Sơ đồ: 1 km = 62 đơn vị
    function mapSvg(cat) {
      const K = 62, X = p => p.x * K + 6, Y = p => p.y * K + 4, ids = [...locked().map(r => r.id), ...order], pts = [L.home, ...ids.map(place)], col = MCOL;
      let g = `<rect width="620" height="400" rx="14" fill="#eaf3df"/>${[70, 190, 310].map(y => `<path d="M0 ${y}H620" stroke="#fff" stroke-width="12"/>`).join('')}${[110, 270, 430, 560].map(x => `<path d="M${x} 0V400" stroke="#fff" stroke-width="12"/>`).join('')}<path d="M395 0 Q370 130 420 220 T400 400" fill="none" stroke="#a9d5ee" stroke-width="30"/>`;
      const metro = [L.home, ...L.stops.map(s => stop(s.id))].filter(p => p.metro).sort((a, b) => a.x - b.x); if (metro.length > 1) g += `<path d="M${metro.map(p => X(p) + ' ' + Y(p)).join('L')}" fill="none" stroke="#7fb0d0" stroke-width="9" stroke-dasharray="3 12" stroke-linecap="round"/>`;
      for (let i = 1; i < pts.length; i++) { const a = i > 1 ? ids[i - 2] : 'home', lk = locked()[i - 1], m = lk ? lk.leg.mode : modes[a + '>' + ids[i - 1]]; g += `<path d="M${X(pts[i - 1])} ${Y(pts[i - 1])}L${X(pts[i])} ${Y(pts[i])}" stroke="${L0}" stroke-width="11" stroke-linecap="round"/><path d="M${X(pts[i - 1])} ${Y(pts[i - 1])}L${X(pts[i])} ${Y(pts[i])}" stroke="${m ? col[m] : '#fff3df'}" stroke-width="6" stroke-linecap="round" ${m ? '' : 'stroke-dasharray="2 11"'}/>`; }
      const node = (p, t, fill) => { const x = X(p), y = Y(p), half = p.name.length * 5.6, tx = Math.max(half, Math.min(620 - half, x)), up = p.up || y > 330; return `<circle cx="${x}" cy="${y}" r="18" fill="${fill}" stroke="${L0}" stroke-width="3.5"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="18" font-weight="800" fill="${L0}">${t}</text><text x="${tx}" y="${up ? y - 27 : y + 38}" text-anchor="middle" font-size="21" font-weight="800" fill="${L0}" stroke="#fffaf2" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${esc(p.name)}</text>`; };
      L.stops.forEach(s => { const i = ids.indexOf(s.id); g += node(stop(s.id), i < 0 ? '?' : i + 1, i < 0 ? '#fff' : i < locked().length ? '#a9d8b5' : '#ffd256'); });
      g += node(L.home, '0', '#f4a4b0');
      if (cat) g += `<g transform="translate(${cat[0] * K - 24} ${cat[1] * K - 58})">${api.mochi({ size: 60, mood: 'happy' }).replace('<svg', '<svg x="0" y="0"')}</g>`;
      return `<svg viewBox="0 0 620 400" role="img" aria-label="Sơ đồ ${L.stops.length} điểm cần tới, xuất phát từ ${esc(L.home.name)}. ${ids.length ? 'Thứ tự hiện tại: ' + ids.map(i => esc(stop(i).name)).join(', ') : 'Chưa xếp điểm nào'}.">${g}</svg>`;
    }
  }
};
})();

// =====================================================================================
// Dùng chung cho Khủng Hoảng Giữa Hành Trình, Quản Lý Phương Tiện, Thám Tử Rủi Ro
// =====================================================================================
(() => {
const L0 = '#5a3a2e', vnd = window.SMART_ROUTE.vnd, esc0 = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const hm = t => `${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, '0')}`, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const still = () => document.documentElement.classList.contains('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
const css = document.createElement('style');
css.textContent = `
.sm-info{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:12px 0}
.sm-info div{background:#fffaf2;border:2px solid #e3cdb6;border-radius:14px;padding:8px 12px;min-width:0}.sm-info small{display:block;font-size:13px;font-weight:700;color:var(--muted)}.sm-info b{font:800 18px/1.3 var(--display);font-variant-numeric:tabular-nums}
.sm-h{font-size:20px;line-height:26px;margin:16px 0 8px}
.sm-seg{display:flex;flex-wrap:wrap;gap:6px}.sm-seg button,.sm-tog{min-height:48px;padding:6px 12px;border-radius:12px;border:2.5px solid #cdb096;background:#fff;color:var(--ink);font:700 15px/1.25 inherit;cursor:pointer;text-align:left}
.sm-seg button[aria-pressed=true],.sm-tog[aria-pressed=true]{border-color:var(--line);background:#ffe08a;box-shadow:0 3px 0 var(--line)}
.sm-tog span,.sm-seg span{display:block;font-weight:600;font-size:13px;color:var(--muted)}.sm-tog[aria-pressed=true] span{color:var(--ink)}
.sm-togs{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px}
.sm-opts{display:grid;gap:10px}
.sm-opt{display:grid;gap:6px;text-align:left;padding:12px 14px;border:3px solid var(--line);border-radius:18px;background:#fff;box-shadow:0 4px 0 var(--line);font:inherit;color:var(--ink);cursor:pointer;min-height:56px;width:100%}
.sm-opt:active{transform:translateY(3px);box-shadow:0 1px 0 var(--line)}.sm-opt[aria-pressed=true]{background:#ffe08a}
.sm-opt b{font:800 17px/1.3 var(--display)}.sm-opt:disabled{opacity:.62;cursor:not-allowed;box-shadow:none;border-style:dashed;transform:none}
.sm-chips{display:flex;flex-wrap:wrap;gap:6px}.sm-chip{font-size:13px;font-weight:700;padding:3px 9px;border-radius:99px;background:#f3ebe0;color:#5b4336;font-variant-numeric:tabular-nums}
.sm-chip.bad{background:#ffe3dc;color:#97301f}.sm-chip.good{background:#e6f3e8;color:#24593a}.sm-chip.info{background:#e8f2fb;color:#1f4f72}
.sm-card{background:#fff;border:3px solid var(--line);border-radius:20px;padding:14px 16px;margin-bottom:12px}.sm-card h2{font-size:21px;line-height:27px;margin:0 0 4px}.sm-card:focus{outline:3px solid #2f6f99;outline-offset:3px}
.sm-card.ev{background:#e8f2fb;border-color:#2f6f99}
.sm-trip{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;margin:0 0 12px;font-weight:700;font-size:14px}
.sm-trip i{display:block;height:14px;border-radius:8px;background:#ecd9c4;overflow:hidden;position:relative}.sm-trip i i{position:absolute;inset:0 auto 0 0;background:#5fa77a;border-radius:8px;transition:width .9s ease}
.sm-side{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.sm-side .btn{min-height:44px}
.sm-tl{list-style:none;margin:0;padding:0;display:grid;gap:8px}.sm-tl li{display:grid;grid-template-columns:56px minmax(0,1fr);gap:10px;padding:10px 12px;border-radius:14px;background:#fffaf2;border:2px solid #e3cdb6}
.sm-tl time{font:800 16px/1.3 var(--display);font-variant-numeric:tabular-nums}.sm-tl p{margin:2px 0 0;font-size:14px;color:var(--muted);font-weight:600}
.sm-led{width:100%;border-collapse:collapse;font-size:14px;font-variant-numeric:tabular-nums}.sm-led th,.sm-led td{padding:7px 6px;border-bottom:1.5px solid #ecd9c4;text-align:right}.sm-led th:first-child,.sm-led td:first-child{text-align:left}.sm-led tfoot td{font-weight:800}
.sm-scroll{overflow-x:auto}
.sm-stack{display:flex;height:30px;border-radius:10px;overflow:hidden;border:2.5px solid var(--line);margin:10px 0}
.sm-stack i{display:block;height:100%}.sm-leg2{display:flex;flex-wrap:wrap;gap:6px 14px;list-style:none;margin:0;padding:0;font-size:14px;font-weight:700}.sm-leg2 i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-1px;border:1.5px solid ${L0}}
.sm-veh{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:14px;align-items:start}
.sm-veh svg{display:block;width:100%;height:auto}.sm-vbox{position:relative;background:#fffaf2;border:3px solid var(--line);border-radius:20px;padding:6px}
.sm-part{position:absolute;transform:translate(-50%,-50%);min-width:44px;min-height:44px;padding:4px 10px;border-radius:99px;border:2.5px solid var(--line);background:#fff;font:800 13px/1.2 inherit;color:var(--ink);cursor:pointer;box-shadow:0 3px 0 var(--line)}
.sm-part.ok{background:#dff1e2}.sm-part.sign{background:#ffe3dc}.sm-part[aria-pressed=true]{outline:3px solid #2f6f99;outline-offset:2px}
.sm-obs{min-height:150px}
.rd-scene{position:relative;border:3px solid var(--line);border-radius:20px;overflow:hidden;touch-action:manipulation}.rd-scene>svg{display:block;width:100%;height:auto}
.rd-hot{position:absolute;transform:translate(-50%,-50%);border-radius:50%;border:0;padding:0;background:transparent;cursor:pointer}
.rd-hot:focus-visible{outline:3px dashed #fff;box-shadow:0 0 0 3px #2f6f99}
.rd-hot.on{border:4px solid #ffd256;box-shadow:0 0 0 3px ${L0},inset 0 0 0 3px ${L0};background:rgba(255,210,86,.18)}
.rd-hot.on::after{content:attr(data-no);position:absolute;right:-6px;top:-6px;width:26px;height:26px;border-radius:50%;background:#ffd256;border:2.5px solid ${L0};font:800 14px/21px Nunito,sans-serif;color:${L0}}
.rd-hot.found{border:4px solid #5fa77a;background:rgba(95,167,122,.2)}.rd-hot.miss{border:4px dashed #e08a2a;background:rgba(224,138,42,.15)}.rd-hot.fp{border:4px dotted #9b8b80}
.rd-ping{position:absolute;transform:translate(-50%,-50%);padding:4px 10px;border-radius:99px;background:#fffaf2;border:2px solid var(--line);font-size:13px;font-weight:700;pointer-events:none;white-space:nowrap}
.rd-steps{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0 0 12px;padding:0;counter-reset:s}
.rd-steps li{counter-increment:s;padding:5px 12px 5px 8px;border-radius:99px;background:#f3ebe0;font-size:14px;font-weight:700;color:var(--muted)}.rd-steps li::before{content:counter(s);display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#fff;margin-right:6px;border:2px solid #cdb096}
.rd-steps li.on{background:#ffe08a;color:var(--ink)}.rd-steps li.done{background:#e6f3e8;color:#24593a}
.rd-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:12px}
.rd-grp{min-height:96px;border:2.5px dashed #c9a988;border-radius:16px;background:#fbf0e2;padding:8px;display:grid;align-content:start;gap:6px}.rd-grp>b{font:800 15px/1.2 var(--display)}
.rd-grp.over{background:#fff3c4;border-style:solid}
.rd-card.tile{padding:8px 10px;border:2.5px solid var(--line);border-radius:12px;background:#fff;font-weight:700;font-size:14px;line-height:1.35;text-align:left}
.rd-pool{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
.rd-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;padding:10px 12px;border-radius:14px;background:#fffaf2;border:2px solid #e3cdb6}
.rd-row b{font-size:15px}
textarea.sm-note{width:100%;min-height:80px;border:2.5px solid #cdb096;border-radius:14px;padding:10px;font:16px/1.5 inherit;resize:vertical}
@media(max-width:600px){.sm-bar b{font-size:14px}.sm-bar small{font-size:12px;line-height:1.2}}
@media(max-width:760px){.sm-veh{grid-template-columns:minmax(0,1fr)}.rd-row{grid-template-columns:minmax(0,1fr)}}
`;
document.head.appendChild(css);

// Màn giới thiệu chung: tiêu đề, mục tiêu, các bước, chọn cấp (nếu có)
function intro(st, api, o) {
  const next = o.levels ? (o.levels.find(l => !api.passed.includes(l.n)) || o.levels[o.levels.length - 1]).n : 0;
  st.innerHTML = `<div class="sw"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div style="width:96px;flex:none">${api.mochi({ mood: 'happy', size: 96 })}</div>
    <div><h2>${esc0(o.title)}</h2><p style="margin:6px 0 0">${esc0(o.lead)}</p></div></div>
    <ol class="sm-steps">${o.steps.map(s => `<li>${esc0(s)}</li>`).join('')}</ol>
    ${o.levels ? `<div class="sm-lv">${o.levels.map(l => `<button data-l="${l.n}" class="${l.n === next ? 'next' : ''}"><small class="muted">Cấp ${l.n}${api.passed.includes(l.n) ? ' · Đã qua' : ''}</small><b>${esc0(l.name)}</b><span>${esc0(l.sub)}</span><small class="muted">${esc0(l.meta)} · tối đa ${l.n} sao</small></button>`).join('')}</div>`
      : `<div class="sm-act"><button class="btn go" data-l="0">${esc0(o.go || 'Bắt đầu')}</button></div>`}
    <p class="small muted" style="margin-top:14px">${esc0(o.note || 'Thời gian và giá tiền đều là số liệu mô phỏng, không phải giá thực tế.')}</p></div>`;
  st.scrollTop = 0;
  st.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { api.sfx.tap(); o.onPick(+b.dataset.l); st.scrollTop = 0; });
}
const bar = items => items.map(([b, t, cls]) => `<div class="${cls || ''}"><b>${b}</b><small>${t}</small></div>`).join('');
const chip = (t, cls = '') => `<span class="sm-chip ${cls}">${esc0(t)}</span>`;
const mins = m => (m > 0 ? '+' : m < 0 ? '−' : '') + Math.abs(m) + ' phút';
// Nút lựa chọn: { t, chips: html, why: lý do bị khóa }
function optBtn(o, i) { return `<button class="sm-opt" data-o="${i}" ${o.off ? 'disabled' : ''}><b>${esc0(o.t)}</b><span class="sm-chips">${o.chips || ''}${o.off ? chip(o.off, 'bad') : ''}</span></button>`; }

// =====================================================================================
// URBAN CRISIS · Khủng hoảng giữa hành trình
// =====================================================================================
window.GAMES.khung_hoang = (st, api) => {
  const D = window.SMART.khung_hoang, esc = api.esc;
  home();
  function home() {
    intro(st, api, { title: 'Đi phỏng vấn giữa ngày mưa', lead: D.story + ' Mỗi lựa chọn trên đường thay đổi thời gian, chi phí và mức an toàn.',
      steps: ['Chuẩn bị đồ, để dành tiền dự phòng và chọn cách đi.', 'Trên đường sẽ có 2 sự cố. Xem dữ kiện mới rồi quyết định.', 'Lúc nào thấy sắp trễ, bạn có thể nhắn báo trước cho nơi phỏng vấn.'],
      levels: D.levels.map(l => ({ ...l, meta: `Đi lúc ${hm(l.start)} · ${vnd(l.budget)} · pin ${l.battery}%` })), onPick: n => plan(D.levels[n - 1]) });
  }
  function plan(L) {
    const P = { prep: new Set(), reserve: D.reserves[1], mode: null };
    const prepMin = () => D.prep.filter(p => P.prep.has(p.id)).reduce((a, p) => a + p.min, 0);
    draw();
    function draw(focus) {
      const t0 = L.start + prepMin(), can = L.budget - P.reserve;
      st.innerHTML = `<div class="sw"><div class="sm-card"><h2>Phỏng vấn thực tập lúc ${hm(D.deadline)}</h2><p style="margin:0">${esc(D.from)} tới ${esc(D.to)}.</p>
        <div class="sm-info"><div><small>Xuất phát</small><b>${hm(t0)}</b></div><div><small>Có mặt trước</small><b>${hm(D.deadline)}</b></div><div><small>Ngân sách chuyến đi</small><b>${vnd(L.budget)}</b></div><div><small>Pin điện thoại</small><b>${L.battery}%</b></div><div><small>Dự báo</small><b>${esc(L.forecast)}</b></div></div></div>
        <h2 class="sm-h">1. Chuẩn bị trước khi đi</h2><p class="small muted" style="margin:0 0 8px">Mỗi việc tốn vài phút, làm giờ xuất phát trễ hơn.</p>
        <div class="sm-togs">${D.prep.map(p => `<button class="sm-tog" data-p="${p.id}" aria-pressed="${P.prep.has(p.id)}">${esc(p.name)}<span>${esc(p.what)} · +${p.min} phút</span></button>`).join('')}</div>
        <h2 class="sm-h">2. Để dành tiền dự phòng</h2><p class="small muted" style="margin:0 0 8px">Tiền dự phòng không dùng cho cách đi ban đầu, chỉ dùng khi có sự cố.</p>
        <div class="sm-seg" role="group" aria-label="Tiền dự phòng">${D.reserves.map(r => `<button data-r="${r}" aria-pressed="${P.reserve === r}">${r ? vnd(r) : 'Không để dành'}</button>`).join('')}</div>
        <h2 class="sm-h">3. Chọn cách đi</h2><p class="small muted" style="margin:0 0 8px">Được tiêu ${vnd(can)} cho chặng đầu. Giờ đến là ước tính khi đường thông thoáng.</p>
        <div class="sm-opts" id="pl">${D.plans.map((m, i) => optBtn({ t: m.name, off: m.cost > can ? 'Vượt số tiền được tiêu' : '', chips: chip('Tới khoảng ' + hm(t0 + m.rem), t0 + m.rem > D.deadline ? 'bad' : 'info') + chip(vnd(m.cost)) + chip(m.note) }, i)).join('')}</div>
        <div class="sm-act"><button class="btn go" id="go" ${P.mode ? '' : 'disabled'}>Lên đường</button><button class="btn" id="lvl">Đổi cấp</button></div></div>`;
      st.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const k = b.dataset.p; P.prep.has(k) ? P.prep.delete(k) : P.prep.add(k); api.sfx.tap(); draw(`[data-p="${k}"]`); });
      st.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { P.reserve = +b.dataset.r; const m = D.plans.find(x => x.id === P.mode); if (m && m.cost > L.budget - P.reserve) P.mode = null; api.sfx.tap(); draw(`[data-r="${b.dataset.r}"]`); });
      st.querySelectorAll('#pl [data-o]').forEach(b => { const m = D.plans[b.dataset.o]; b.setAttribute('aria-pressed', P.mode === m.id); b.onclick = () => { P.mode = m.id; api.sfx.tap(); draw(`[data-o="${b.dataset.o}"]`); }; });
      $('go').onclick = () => { api.sfx.good(); trip(L, P); }; $('lvl').onclick = () => { api.sfx.tap(); home(); };
      if (focus) { const e = st.querySelector(focus); if (e) e.focus({ preventScroll: true }); }
    }
  }
  function $(id) { return st.querySelector('#' + id); }
  function trip(L, P) {
    const m0 = D.plans.find(x => x.id === P.mode), t0 = L.start + D.prep.filter(p => P.prep.has(p.id)).reduce((a, p) => a + p.min, 0);
    const G = { L, prep: P.prep, reserve: P.reserve, t: t0, t0, money: L.budget - m0.cost, rem: m0.rem, moved: 0, mode: m0.mode, safe: 100, bat: L.battery, told: null, charged: false, log: [], stage: 0 };
    G.log.push({ t: t0, k: 'plan', text: `Đi bằng ${m0.name.toLowerCase()}`, sub: `${vnd(m0.cost)}${P.prep.size ? ` · đã chuẩn bị ${P.prep.size} việc` : ''}${P.reserve ? ` · để dành ${vnd(P.reserve)}` : ''}` });
    const has = k => G.prep.has(k), bat = () => Math.max(0, Math.round(G.bat));
    let refresh = () => {};
    move(15, () => event(D.inc1[G.mode], 1));

    function frame(inner) {
      const eta = G.t + G.rem, late = eta > D.deadline, safeTxt = G.safe >= 90 ? 'Tốt' : G.safe >= 60 ? 'Giảm' : 'Thấp', pr = G.moved / (G.moved + G.rem);
      st.innerHTML = `<div class="sw"><div class="sm-bar" style="grid-template-columns:repeat(5,minmax(0,1fr))">${bar([[hm(G.t), 'Bây giờ'], [hm(eta), 'Dự kiến tới', late ? 'bad' : ''], [vnd(G.money), G.money < G.reserve ? 'Đang dùng dự phòng' : 'Tiền còn', G.money < G.reserve ? 'bad' : ''], [bat() + '%', 'Pin', bat() < 15 ? 'bad' : ''], [safeTxt, 'An toàn', G.safe < 90 ? 'bad' : '']])}</div>
        <div class="sm-trip"><span>${esc(D.from)}</span><i aria-hidden="true"><i id="pbar" style="width:${Math.round(pr * 100)}%"></i></i><span>Tòa nhà</span></div>
        <div class="sm-side" id="side"></div><div id="main">${inner}</div></div>`;
      side();
    }
    function side() {
      const box = $('side'); if (!box) return; const c = has('so_dt') ? D.call.withNum : D.call.noNum, eta = G.t + G.rem;
      const off = bat() < c.bat ? 'Hết pin' : '';
      box.innerHTML = `<button class="btn" id="tell" ${off ? 'disabled' : ''}>${G.told ? 'Nhắn cập nhật giờ đến' : 'Nhắn báo trước cho nơi phỏng vấn'} · ${c.bat}% pin${off ? ' · ' + off : ''}</button>${has('sac') && !G.charged ? `<button class="btn" id="chg">Cắm sạc dự phòng</button>` : ''}`;
      $('tell').onclick = () => { G.bat -= c.bat; G.told = { t: G.t, eta }; G.log.push({ t: G.t, k: 'tell', text: `Nhắn cho nơi phỏng vấn: dự kiến tới ${hm(eta)}`, sub: has('so_dt') ? 'Gọi bằng số đã lưu' : 'Phải tìm email mời phỏng vấn, tốn pin hơn' }); api.sfx.good(); api.yay('Đã báo giờ đến dự kiến ' + hm(eta)); refresh(); };
      if ($('chg')) $('chg').onclick = () => { G.charged = true; G.bat = Math.min(100, G.bat + D.charge); api.sfx.tap(); refresh(); };
    }
    function move(min, then) {
      const from = G.t; min = Math.max(0, Math.min(min, G.rem));
      frame(`<div class="sm-card" role="status"><h2>Đang di chuyển</h2><p style="margin:0">${hm(from)} tới ${hm(from + min)} · ${modeName(G.mode)}</p></div>`);
      G.t += min; G.rem -= min; G.moved += min; G.bat -= min / 3;
      const go = () => then();
      if (still() || !min) return go();
      api.later(60, () => { const p = $('pbar'); if (p) p.style.width = Math.round(G.moved / (G.moved + G.rem) * 100) + '%'; }); api.later(1000, go);
    }
    function modeName(m) { return { bus: 'xe buýt', metro: 'Metro', bike: 'xe ôm công nghệ', car: 'ô tô công nghệ' }[m]; }
    function costOf(o) { const wet = o.wet && !has('ao_mua'); return { cost: (o.cost || 0) + (wet ? D.rainFix.cost : 0), add: o.add + (wet ? D.rainFix.min : 0), wet }; }
    function event(E, no) {
      refresh = () => show(); show(true);
      function show(first) {
        const opts = E.opts.map(o => { const c = costOf(o), eta = G.t + G.rem + c.add;
          const off = o.need && !has(o.need) ? 'Chưa chuẩn bị: ' + D.prep.find(p => p.id === o.need).name.toLowerCase() : c.cost > G.money ? 'Không đủ tiền' : (o.bat || 0) > bat() ? 'Không đủ pin' : '';
          return { ...o, off, chips: chip('Tới khoảng ' + hm(eta), eta > D.deadline ? 'bad' : 'info') + (c.cost ? chip(vnd(c.cost)) : chip('Không tốn tiền')) + (o.bat ? chip(o.bat + '% pin') : '') + (c.wet ? chip(`Không có áo mưa: mua tạm ${vnd(D.rainFix.cost)}, +${D.rainFix.min} phút`) : '') }; });
        frame(`<div class="sm-card ev" tabindex="-1" id="evc"><small class="muted" style="font-weight:700">Sự cố ${no}/2 · ${hm(G.t)}</small><h2>${esc(E.title)}</h2><p style="margin:0">${esc(E.text)}</p></div>
          <div class="sm-opts">${opts.map(optBtn).join('')}</div>`);
        st.querySelectorAll('[data-o]').forEach(b => b.onclick = () => pick(E, opts[b.dataset.o], no));
        if (first) { st.scrollTop = 0; $('evc').focus({ preventScroll: true }); api.sfx.hiss && api.sfx.hiss(); }
      }
    }
    function pick(E, o, no) {
      const c = costOf(o), eta0 = G.t + G.rem;
      G.money -= c.cost; G.rem = Math.max(0, G.rem + c.add); G.safe = Math.max(0, G.safe + (o.safe || 0)); G.bat -= o.bat || 0; if (o.mode) G.mode = o.mode;
      G.log.push({ t: G.t, k: 'ev', no, title: E.title, text: o.t, o, dt: G.t + G.rem - eta0, cost: c.cost, wet: c.wet, sub: '' });
      (o.safe || 0) < 0 ? api.sfx.bad() : api.sfx.tap(); refresh = () => {};
      if (no === 1) { const kind = G.mode === 'bike' ? 'bike' : G.mode === 'car' ? 'car' : 'public'; move(G.rem - 8, () => event(D.inc2[kind], 2)); }
      else move(G.rem, arrive);
    }
    function arrive() {
      const arr = G.t, late = arr - D.deadline, spent = G.L.budget - G.money;
      const evs = G.log.filter(x => x.k === 'ev'), safe = clamp(G.safe / 100), toldOk = G.told && G.told.t < D.deadline && G.told.eta >= arr - 5;
      const time = late <= -10 ? 1 : late <= 0 ? .85 : late <= 15 ? (toldOk ? .6 : G.told ? .45 : .3) : (G.told ? .35 : .15);
      const money = G.reserve ? (G.money >= G.reserve ? 1 : .8) : spent <= G.L.budget / 2 ? .8 : .7;
      let adapt = evs.reduce((a, e) => a + e.o.adapt, 0) / evs.length;
      if (late > 0) adapt += toldOk ? .15 : -.2; else if (G.told) adapt += .05;
      adapt = clamp(adapt);
      let score = .3 + .7 * (safe + time + money + adapt) / 4; if (safe < .6) score = Math.min(score, .55);
      G.log.push({ t: arr, k: 'end', text: late > 0 ? `Tới nơi, trễ ${late} phút` : `Tới nơi, sớm ${-late} phút` });
      // Dòng thời gian
      st.innerHTML = `<div class="sw"><h2>Hành trình của bạn</h2><ol class="sm-tl">${G.log.map(x => `<li><time>${hm(x.t)}</time><div><b>${esc(x.k === 'ev' ? x.title + ': ' + x.text : x.text)}</b>${x.k === 'ev' ? `<p>${[x.dt ? mins(x.dt) + ' so với dự kiến' : 'Không đổi giờ đến', x.cost ? vnd(x.cost) : '', x.o.safe ? 'Rủi ro cao' : ''].filter(Boolean).join(' · ')}</p>` : x.sub ? `<p>${esc(x.sub)}</p>` : ''}</div></li>`).join('')}</ol>
        <p class="small muted">Số liệu mô phỏng.</p><div class="sm-act"><button class="btn" id="again">Chơi lại cấp này</button></div></div>`;
      $('again').onclick = () => { api.sfx.tap(); plan(G.L); };
      st.scrollTop = 0;
      // Quyết định ảnh hưởng nhiều nhất
      const imp = e => Math.abs(e.o.safe || 0) * 2 + Math.abs(e.dt) + e.cost / 4000, top = evs.slice().sort((a, b) => imp(b) - imp(a)).slice(0, 2);
      const crit = { 'An toàn': safe, 'Quản lý thời gian': time, 'Quản lý ngân sách': money, 'Khả năng ứng biến': adapt }, weak = Object.entries(crit).sort((a, b) => a[1] - b[1])[0][0];
      const tip = { 'An toàn': 'Khi mưa lớn, chọn phương án có mái che hoặc trú mưa rồi báo trễ. Trễ vài phút còn giải thích được, rủi ro trên đường thì không.',
        'Quản lý thời gian': 'Khi dự báo có mưa, xuất phát sớm hơn hoặc chọn Metro. Thấy giờ dự kiến vượt 9:00 thì nhắn báo ngay.',
        'Quản lý ngân sách': 'Để dành một khoản dự phòng từ đầu, và đừng chi thêm cho phương án không nhanh hơn.',
        'Khả năng ứng biến': 'Mỗi khi có dữ kiện mới, so sánh giờ đến dự kiến của từng phương án thay vì giữ nguyên kế hoạch.' }[weak];
      api.done({ score, level: G.L.n, maxStars: G.L.n,
        detail: { cap: G.L.n, chuan_bi: [...G.prep], du_phong: G.reserve, cach_di: P.mode, lua_chon: evs.map(e => e.o.id), toi_luc: hm(arr), tre: late, da_bao: !!G.told, an_toan: G.safe, chi: spent },
        criteria: [
          { name: 'An toàn', v: safe, text: G.safe >= 100 ? 'Không chọn phương án rủi ro' : `Có ${evs.filter(e => e.o.safe).length} lựa chọn rủi ro` },
          { name: 'Quản lý thời gian', v: time, text: late > 0 ? `Trễ ${late} phút${G.told ? ', đã báo trước' : ', không báo trước'}` : `Tới lúc ${hm(arr)}, sớm ${-late} phút` },
          { name: 'Quản lý ngân sách', v: money, text: `Chi ${vnd(spent)} trong ${vnd(G.L.budget)}${G.reserve ? (G.money >= G.reserve ? ', giữ nguyên dự phòng' : ', đã dùng dự phòng') : ', không để dành'}` },
          { name: 'Khả năng ứng biến', v: adapt, text: late > 0 && !G.told ? 'Sắp trễ nhưng chưa báo trước' : adapt >= .75 ? 'Điều chỉnh tốt theo dữ kiện mới' : 'Có lựa chọn chưa cân nhắc kỹ dữ kiện mới' } ],
        review: [
          ...top.map(e => ({ ok: !e.o.safe && e.o.adapt >= .6, noL: 'Cần cân nhắc', t: `${e.title}: ${e.text}`, why: e.o.why })),
          late > 0 ? { ok: !!toldOk, noL: 'Cần cân nhắc', t: G.told ? `Đã báo trước, hẹn tới lúc ${hm(G.told.eta)}` : 'Tới trễ mà không báo trước', why: G.told ? (toldOk ? 'Báo sớm và đúng giờ đến giúp nơi phỏng vấn sắp xếp lại.' : 'Bạn đã báo, nhưng tới muộn hơn giờ đã hẹn. Khi giờ đến thay đổi, hãy nhắn cập nhật.') : 'Thấy sắp trễ thì báo ngay, kèm giờ đến dự kiến.' } : null,
          { ok: false, noL: 'Gợi ý', t: `Cải thiện ${weak.toLowerCase()}`, why: tip } ].filter(Boolean) });
    }
  }
};

// =====================================================================================
// PERSONAL VEHICLE MANAGER · Quản lý phương tiện cá nhân
// =====================================================================================
window.GAMES.quan_ly_xe = (st, api) => {
  const D = window.SMART.quan_ly_xe, esc = api.esc, $ = id => st.querySelector('#' + id), CATS = Object.keys(D.cats);
  const COL = { gui: '#8fb8de', nl: '#ffd256', bd: '#9cc9a8', sua: '#e59a4a', thay: '#c9a8dd', khac: '#f0a3a8' };
  const POS = { den: [86, 30], coi: [70, 18], lop: [20, 80], phanh: [80, 66], dh: [62, 42] }; // vị trí nút bộ phận trên hình xe (%)
  const REPAIR = { den: { sua: 60000 }, lop: { sua: 160000 }, phanh: { sua: 70000 }, coi: { sua: 40000 }, dh: { xe_may: { bd: 100000 }, xe_dien: { sua: 50000 } } };
  intro(st, api, { title: 'Một tháng với chiếc xe của bạn', lead: 'Bạn quản lý một chiếc xe trong 4 tuần với số tiền giới hạn. Mỗi tuần kiểm tra xe, xử lý sự kiện và trả các khoản chi.',
    steps: ['Chọn loại xe và để dành tiền dự phòng.', 'Đầu mỗi tuần, kiểm tra 5 bộ phận và tự đánh giá: ổn hay cần kiểm tra.', 'Xử lý sự kiện trong tuần. Cuối tháng xem bảng thu chi.'], go: 'Chọn xe', onPick: setup });
  function setup() {
    let prof = null, res = D.reserves[1];
    draw();
    function draw(focus) {
      st.innerHTML = `<div class="sw"><h2 class="sm-h" style="margin-top:0">1. Chọn xe</h2><div class="sm-togs">${Object.entries(D.profiles).map(([k, p]) => `<button class="sm-tog" data-p="${k}" aria-pressed="${prof === k}">${esc(p.name)}<span>${esc(p.desc)} · tiền đi lại ${vnd(p.budget)}/tháng · ${esc(p.nlName.toLowerCase())} khoảng ${vnd(p.weekly.nl)}/tuần, gửi xe ${vnd(p.weekly.gui)}/tuần</span></button>`).join('')}</div>
        <h2 class="sm-h">2. Để dành dự phòng</h2><p class="small muted" style="margin:0 0 8px">Chi tiêu hằng tuần lấy từ phần còn lại. Hết phần đó mới phải dùng dự phòng.</p>
        <div class="sm-seg" role="group" aria-label="Tiền dự phòng">${D.reserves.map(r => `<button data-r="${r}" aria-pressed="${res === r}">${r ? vnd(r) : 'Không để dành'}</button>`).join('')}</div>
        ${prof ? `<p style="margin:12px 0 0">Chi phí cố định 4 tuần khoảng <b>${vnd(4 * (D.profiles[prof].weekly.gui + D.profiles[prof].weekly.nl))}</b>. Còn lại cho sửa chữa, bảo dưỡng và phát sinh: <b>${vnd(D.profiles[prof].budget - 4 * (D.profiles[prof].weekly.gui + D.profiles[prof].weekly.nl))}</b>.</p>` : ''}
        <div class="sm-act"><button class="btn go" id="go" ${prof ? '' : 'disabled'}>Bắt đầu tuần 1</button></div><p class="small muted">Giá tiền là số liệu mô phỏng.</p></div>`;
      st.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { prof = b.dataset.p; api.sfx.tap(); draw(`[data-p="${prof}"]`); });
      st.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { res = +b.dataset.r; api.sfx.tap(); draw(`[data-r="${res}"]`); });
      $('go').onclick = () => { api.sfx.good(); month(prof, res); };
      if (focus) { const e = st.querySelector(focus); if (e) e.focus({ preventScroll: true }); }
    }
  }
  function month(pk, reserve0) {
    const P = D.profiles[pk], V = { pk, P, reserve0, week: 0, wk: { gui: 0, nl: 0, thay: 0 }, fixed: new Set(), flags: new Set(), judge: [], unsafe: 0, mild: 0, waste: 0, debt: 0, led: [], dec: [] };
    const weeks = JSON.parse(JSON.stringify(D.weeks)); // bản sao để thêm sự kiện theo dõi
    { const lop = weeks[1].events.find(e => e.id === 'lop'); weeks[2].events.unshift({ ...lop, id: 'lop3' }); weeks[2].events.find(e => e.id === 'thung').missedOnly = true; }
    const total = () => V.led.reduce((a, r) => a + CATS.reduce((b, c) => b + (r[c] || 0), 0), 0) + (V.cur ? CATS.reduce((b, c) => b + (V.cur[c] || 0), 0) : 0);
    const bal = () => P.budget - total(), resLeft = () => Math.max(0, Math.min(reserve0, bal()));
    const pick = v => (v && typeof v === 'object' && (v.xe_may || v.xe_dien) ? v[pk] : v);
    const signNow = p => { const f = pick(D.obs[p].from); return !!D.obs[p].sign && f && V.week >= f && !V.fixed.has(p); };
    const known = () => Object.keys(D.parts).filter(p => signNow(p) && V.flagNow && V.flagNow[p] === 'sign');
    week(1);

    function head(inner) {
      const b = bal(), cur = V.cur || {}, wkSpent = CATS.reduce((a, c) => a + (cur[c] || 0), 0), k = known().length;
      st.innerHTML = `<div class="sw"><div class="sm-bar">${bar([[vnd(Math.max(0, b)), b < 0 ? 'Đang nợ ' + vnd(-b) : 'Số dư', b < 0 ? 'bad' : ''], [vnd(wkSpent), `Chi tuần ${V.week}`], [vnd(resLeft()), reserve0 ? 'Dự phòng còn' : 'Không có dự phòng', reserve0 && resLeft() < reserve0 ? 'bad' : ''], [k ? k + ' dấu hiệu' : V.flagNow ? 'Chưa thấy lỗi' : 'Chưa kiểm tra', `${esc(P.name)} · tuần ${V.week}/4`, k ? 'bad' : '']])}</div>${inner}</div>`;
    }
    function week(n) {
      V.week = n; V.cur = { gui: P.weekly.gui + V.wk.gui, nl: P.weekly.nl + V.wk.nl, thay: V.wk.thay }; V.flagNow = null;
      const W = weeks[n - 1], seen = {}, said = {};
      let open = null;
      check();
      function check(focus) {
        const parts = Object.keys(D.parts);
        head(`<div class="sm-card"><small class="muted" style="font-weight:700">Tuần ${n}/4</small><h2>Kiểm tra xe trước khi đi</h2><p style="margin:0">${esc(W.plan)} Chạm vào từng bộ phận, đọc quan sát rồi tự đánh giá.</p></div>
          <div class="sm-veh"><div class="sm-vbox">${vehSvg()}${parts.map(p => { const [x, y] = POS[p]; return `<button class="sm-part ${said[p] || ''}" data-p="${p}" style="left:${x}%;top:${y}%" aria-pressed="${open === p}" aria-label="${D.parts[p]}${said[p] ? (said[p] === 'ok' ? ', đã đánh giá ổn' : ', đã đánh giá cần kiểm tra') : ''}">${D.parts[p]}</button>`; }).join('')}</div>
          <div class="sm-card sm-obs" id="obs" tabindex="-1">${open ? `<small class="muted" style="font-weight:700">${D.parts[open]}</small><p style="margin:4px 0 12px;font-size:17px">${esc(obsText(open))}</p><div class="sm-seg"><button data-s="ok" aria-pressed="${said[open] === 'ok'}">Ổn</button><button data-s="sign" aria-pressed="${said[open] === 'sign'}">Cần kiểm tra</button></div>` : `<p style="margin:0">Chọn một bộ phận trên hình để xem quan sát.</p><p class="small muted">Đã xem ${Object.keys(seen).length}/5 bộ phận.</p>`}</div></div>
          <div class="sm-act"><button class="btn go" id="done">${Object.keys(said).length < 5 ? `Xong kiểm tra (đã đánh giá ${Object.keys(said).length}/5)` : 'Xong kiểm tra'}</button></div>`);
        st.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { open = b.dataset.p; seen[open] = 1; api.sfx.tap(); check('#obs'); });
        st.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { said[open] = b.dataset.s; api.sfx.tap(); const nx = parts.find(p => !said[p]); open = nx || open; if (nx) seen[nx] = 1; check(nx ? '#obs' : '#done'); });
        $('done').onclick = () => { api.sfx.tap(); parts.forEach(p => V.judge.push({ week: n, p, sign: signNow(p), said: said[p] || null })); V.flagNow = said; events(); };
        if (focus) { const e = st.querySelector(focus); if (e) e.focus({ preventScroll: true }); }
      }
      function obsText(p) { const o = D.obs[p]; return pick(signNow(p) ? o.sign : o.ok); }
      // Danh sách sự kiện tuần này
      function events() {
        const list = [];
        for (const E of W.events) {
          if (E.only && E.only !== pk) continue;
          if (E.flag && !V.flags.has(E.flag)) continue;
          if (E.part) { if (!signNow(E.part)) continue; const f = said[E.part] === 'sign';
            if (E.missedOnly && f) continue;
            if (E.found || E.missed) { if (f && E.optsFound) list.push({ E, text: E.found, opts: E.optsFound }); else if (!f && E.optsMissed) list.push({ E, text: E.missed, opts: E.optsMissed }); else if (!E.found && !E.missed) list.push({ E, text: E.text, opts: E.opts }); continue; } }
          list.push({ E, text: E.text, opts: E.opts });
        }
        // Dấu hiệu đã ghi nhận mà tuần này chưa có sự kiện nào xử lý: hỏi cách xử lý
        Object.keys(D.parts).filter(p => signNow(p) && said[p] === 'sign' && !list.some(x => x.E.part === p)).forEach(p => {
          const c = pick(REPAIR[p]); list.push({ E: { id: 'theo_' + p, title: 'Dấu hiệu bạn đã ghi nhận: ' + D.parts[p].toLowerCase(), part: p }, text: pick(D.obs[p].sign), opts: [
            { t: 'Mang xe đi kiểm tra và sửa tuần này', c: { ...c, thay: 7000 }, fix: p, good: true, why: 'Xử lý dấu hiệu bất thường ngay khi phát hiện.' },
            { t: 'Để sau, vẫn đi như bình thường', unsafe: p !== 'dh', mild: p === 'dh', why: 'Tiếp tục dùng xe khi có dấu hiệu bất thường để tiết kiệm tiền là đánh đổi không đáng.' } ] }); });
        let i = 0; next();
        function next() { if (i >= list.length) return close(); card(list[i++], next); }
      }
      function card(x, done) {
        const opts = x.opts.map(o => { const c = Object.entries(o.c || {}).filter(([, v]) => v); const sum = c.reduce((a, [, v]) => a + v, 0);
          return { ...o, chips: (sum ? chip(vnd(sum), sum > bal() ? 'bad' : '') + c.map(([k, v]) => chip(`${D.cats[k]} ${vnd(v)}`)).join('') : chip('Không tốn tiền ngay')) + (o.wk ? Object.entries(o.wk).map(([k, v]) => chip(`${D.cats[k]} ${v > 0 ? '+' : '−'}${vnd(Math.abs(v))}/tuần`, 'info')).join('') : '') + (sum > Math.max(0, bal()) ? chip('Vượt số dư, phải ứng trước', 'bad') : '') }; });
        head(`<div class="sm-card ev" tabindex="-1" id="evc"><small class="muted" style="font-weight:700">Tuần ${n}/4</small><h2>${esc(x.E.title)}</h2><p style="margin:0">${esc(x.text)}</p>${x.E.wkAll ? `<p class="small" style="margin:6px 0 0"><b>Từ tuần này:</b> ${Object.entries(x.E.wkAll).map(([k, v]) => `${D.cats[k].toLowerCase()} +${vnd(v)}/tuần`).join(', ')}.</p>` : ''}</div><div class="sm-opts">${opts.map(optBtn).join('')}</div>`);
        st.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const o = x.opts[b.dataset.o];
          if (x.E.wkAll) Object.entries(x.E.wkAll).forEach(([k, v]) => { V.wk[k] += v; V.cur[k] = (V.cur[k] || 0) + v; });
          Object.entries(o.c || {}).forEach(([k, v]) => V.cur[k] = (V.cur[k] || 0) + v);
          if (o.wk) Object.entries(o.wk).forEach(([k, v]) => { V.wk[k] = (V.wk[k] || 0) + v; V.cur[k] = (V.cur[k] || 0) + v; });
          if (o.fix) V.fixed.add(o.fix); if (o.set) V.flags.add(o.set); if (o.unsafe) V.unsafe++; if (o.mild) V.mild++; V.waste += o.waste || 0;
          V.dec.push({ week: n, title: x.E.title, t: o.t, o }); o.unsafe ? api.sfx.bad() : api.sfx.tap(); done(); });
        st.scrollTop = 0; $('evc').focus({ preventScroll: true });
      }
      function close() {
        V.led.push({ week: n, ...V.cur }); V.cur = null; const b = bal();
        head(`<div class="sm-card"><h2>Hết tuần ${n}</h2><table class="sm-led"><tbody>${CATS.filter(c => V.led[n - 1][c]).map(c => `<tr><td>${D.cats[c]}</td><td>${vnd(V.led[n - 1][c])}</td></tr>`).join('')}</tbody><tfoot><tr><td>Tổng tuần ${n}</td><td>${vnd(CATS.reduce((a, c) => a + (V.led[n - 1][c] || 0), 0))}</td></tr></tfoot></table>
          <p style="margin:10px 0 0">${b < 0 ? `Bạn đang phải ứng trước ${vnd(-b)}.` : b < reserve0 ? `Đã phải dùng ${vnd(reserve0 - b)} tiền dự phòng.` : `Số dư ${vnd(b)}, dự phòng còn nguyên.`}</p></div>
          <div class="sm-act"><button class="btn go" id="nx">${n < 4 ? `Sang tuần ${n + 1}` : 'Xem tổng kết tháng'}</button></div>`);
        $('nx').onclick = () => { api.sfx.tap(); st.scrollTop = 0; n < 4 ? week(n + 1) : end(); }; $('nx').focus({ preventScroll: true });
      }
    }
    function end() {
      const spent = total(), b = bal(), debt = Math.max(0, -b), byCat = Object.fromEntries(CATS.map(c => [c, V.led.reduce((a, r) => a + (r[c] || 0), 0)]));
      const sp = [...new Set(V.judge.filter(j => j.sign).map(j => j.p))], tp = sp.filter(p => V.judge.some(j => j.p === p && j.sign && j.said === 'sign')).length, fn = sp.length - tp, fp = V.judge.filter(j => !j.sign && j.said === 'sign').length; // đếm theo bộ phận, không đếm lặp mỗi tuần
      const money = clamp(1 - V.waste / 200000 - (debt ? .4 : 0)), keep = reserve0 ? (resLeft() >= reserve0 * .5 ? 1 : resLeft() > 0 ? .7 : .4) : (debt ? .2 : .4);
      const spot = clamp(tp / Math.max(1, tp + fn) - .1 * fp), safe = clamp(1 - .35 * V.unsafe - .1 * V.mild);
      let score = .3 + .7 * (money + keep + spot + safe) / 4; if (V.unsafe) score = Math.min(score, V.unsafe > 1 ? .45 : .55);
      const segs = CATS.filter(c => byCat[c]).map(c => ({ c, v: byCat[c] })); if (b > 0) segs.push({ c: 'con', v: b });
      const all = segs.reduce((a, s) => a + s.v, 0), nm = c => c === 'con' ? 'Còn lại' : D.cats[c];
      st.innerHTML = `<div class="sw"><h2>Thu chi một tháng · ${esc(P.name)}</h2><p style="margin:4px 0 0">Tiền đi lại ${vnd(P.budget)}, đã chi ${vnd(spent)}${debt ? `, phải ứng trước ${vnd(debt)}` : `, còn ${vnd(b)}`}.</p>
        <div class="sm-stack" role="img" aria-label="Cơ cấu chi phí: ${segs.map(s => nm(s.c) + ' ' + Math.round(s.v / all * 100) + '%').join(', ')}">${segs.map(s => `<i style="width:${s.v / all * 100}%;background:${s.c === 'con' ? '#fff' : COL[s.c]}"></i>`).join('')}</div>
        <ul class="sm-leg2">${segs.map(s => `<li><i style="background:${s.c === 'con' ? '#fff' : COL[s.c]}"></i>${nm(s.c)} ${Math.round(s.v / all * 100)}%</li>`).join('')}</ul>
        <div class="sm-scroll" style="margin-top:14px"><table class="sm-led"><thead><tr><th>Khoản</th>${V.led.map(r => `<th>Tuần ${r.week}</th>`).join('')}<th>Tổng</th></tr></thead><tbody>${CATS.filter(c => byCat[c]).map(c => `<tr><td>${D.cats[c]}</td>${V.led.map(r => `<td>${r[c] ? vnd(r[c]) : '–'}</td>`).join('')}<td>${vnd(byCat[c])}</td></tr>`).join('')}</tbody><tfoot><tr><td>Tổng</td>${V.led.map(r => `<td>${vnd(CATS.reduce((a, c) => a + (r[c] || 0), 0))}</td>`).join('')}<td>${vnd(spent)}</td></tr></tfoot></table></div>
        <p class="small muted">Số liệu mô phỏng.</p><div class="sm-act"><button class="btn" id="again">Chơi lại với lựa chọn khác</button></div></div>`;
      $('again').onclick = () => { api.sfx.tap(); setup(); }; st.scrollTop = 0;
      const bad = V.dec.filter(d => d.o.unsafe || d.o.mild || d.o.waste), good = V.dec.filter(d => d.o.good && !d.o.waste);
      api.done({ score, detail: { xe: pk, du_phong: reserve0, chi: spent, no: debt, ton_them: V.waste, nhan_dien: { dung: tp, sot: fn, nham: fp }, khong_an_toan: V.unsafe, quyet_dinh: V.dec.map(d => d.o.t) },
        criteria: [
          { name: 'Kiểm soát ngân sách', v: money, text: debt ? `Phải ứng trước ${vnd(debt)}` : V.waste ? `Tốn thêm ${vnd(V.waste)} do xử lý muộn` : 'Không có khoản tốn thêm' },
          { name: 'Giữ dự phòng', v: keep, text: reserve0 ? `Còn ${vnd(resLeft())} trên ${vnd(reserve0)}` : 'Không để dành từ đầu' },
          { name: 'Nhận diện dấu hiệu', v: spot, text: `Nhận ra ${tp}/${tp + fn} dấu hiệu${fp ? `, ${fp} lần báo nhầm` : ''}` },
          { name: 'Ưu tiên an toàn', v: safe, text: V.unsafe ? `${V.unsafe} lần dùng xe khi mất an toàn` : 'Không dùng xe khi có dấu hiệu nguy hiểm' } ],
        review: [
          ...bad.slice(0, 2).map(d => ({ ok: false, noL: 'Cần cân nhắc', t: `Tuần ${d.week} · ${d.title}: ${d.t}`, why: d.o.why })),
          ...good.slice(0, Math.max(1, 3 - Math.min(2, bad.length))).map(d => ({ ok: true, t: `Tuần ${d.week} · ${d.title}: ${d.t}`, why: d.o.why })),
          { ok: true, okL: 'Rút kinh nghiệm', t: 'Kiểm tra xe là thói quen, không phải việc khi xe đã hỏng', why: 'Vài phút xem đèn, còi, lốp, phanh mỗi tuần giúp sửa sớm, rẻ hơn và tránh tình huống nguy hiểm. Khi có dấu hiệu bất thường, ngừng dùng xe và nhờ thợ có chuyên môn.' } ] });
    }
    // Hình chiếc xe nhìn ngang; POS: vị trí nút bộ phận (%)
    function vehSvg() {
      const e = pk === 'xe_dien';
      return `<svg viewBox="0 0 400 260" role="img" aria-label="${esc(P.name)} nhìn ngang"><rect width="400" height="260" fill="#fffaf2"/><path d="M0 236H400" stroke="#e3cdb6" stroke-width="4"/>
        <circle cx="86" cy="196" r="40" fill="#4a3a33" stroke="${L0}" stroke-width="5"/><circle cx="86" cy="196" r="17" fill="#d9cfc4" stroke="${L0}" stroke-width="4"/>
        <circle cx="318" cy="196" r="40" fill="#4a3a33" stroke="${L0}" stroke-width="5"/><circle cx="318" cy="196" r="17" fill="#d9cfc4" stroke="${L0}" stroke-width="4"/><circle cx="318" cy="196" r="26" fill="none" stroke="#9b8b80" stroke-width="3"/>
        <path d="M70 150 Q90 112 150 112 H232 Q256 112 262 142 L276 178 Q236 196 180 192 H118 Q86 192 70 168Z" fill="${e ? '#8fb8de' : '#e07b5a'}" stroke="${L0}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M110 112 Q120 92 180 94 H222 Q236 96 232 112" fill="#4a3a33" stroke="${L0}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M262 142 L292 62 M276 178 L318 196" stroke="${L0}" stroke-width="7" stroke-linecap="round"/><path d="M270 60 H312" stroke="${L0}" stroke-width="8" stroke-linecap="round"/>
        <path d="M292 66 L312 82 Q330 84 340 70 L332 56 Q314 50 300 54Z" fill="#ffd256" stroke="${L0}" stroke-width="4" stroke-linejoin="round"/><path d="M342 64 L370 56 M344 72 L372 76" stroke="#ffd256" stroke-width="4" stroke-linecap="round"/>
        <rect x="240" y="96" width="34" height="20" rx="6" fill="#fff" stroke="${L0}" stroke-width="4"/>
        <path d="M62 150 L46 152" stroke="#d9604a" stroke-width="9" stroke-linecap="round"/>${e ? '<rect x="140" y="150" width="70" height="26" rx="6" fill="#dff1e2" stroke="#5a3a2e" stroke-width="4"/>' : '<path d="M140 176 Q170 196 210 182" fill="none" stroke="#9b8b80" stroke-width="6" stroke-linecap="round"/>'}</svg>`;
    }
  }
};

// =====================================================================================
// RISK DETECTIVE · Thám tử rủi ro giao thông
// =====================================================================================
window.GAMES.tham_tu_rui_ro = (st, api) => {
  const D = window.SMART.tham_tu_rui_ro, esc = api.esc, $ = id => st.querySelector('#' + id), STEPS = ['Đánh dấu', 'Phân loại', 'Ưu tiên', 'Đề xuất', 'Phân tích'];
  home();
  function home() {
    intro(st, api, { title: 'Thám tử rủi ro giao thông', lead: 'Bạn là người phân tích tình huống. Tìm các chi tiết có thể gây nguy hiểm trong tranh, phân loại, xếp ưu tiên và chọn cách phòng tránh.',
      steps: ['Chạm vào những chi tiết có thể gây nguy hiểm. Chi tiết vô hại cũng có trong tranh.', 'Xếp mỗi rủi ro vào một nhóm, rồi chọn mức ưu tiên.', 'Chọn 3 việc nên làm trước. Cuối màn xem phân tích đầy đủ.'],
      levels: D.levels.map(l => ({ ...l, meta: `${l.spots.filter(s => s.risk).length} rủi ro trong tranh` })), onPick: n => play(D.levels[n - 1]), note: 'Tình huống minh họa, không có hình ảnh tai nạn.' });
  }
  function play(L) {
    const mark = [], cat = {}, pri = {}, acts = new Set(); let note = '', step = 0;
    const byId = id => L.spots.find(s => s.id === id);
    mark1();
    function shell(inner) {
      st.innerHTML = `<div class="sw"><ol class="rd-steps">${STEPS.map((s, i) => `<li class="${i === step ? 'on' : i < step ? 'done' : ''}">${s}</li>`).join('')}</ol>${inner}</div>`;
    }
    function scene(cls) {
      return `<div class="rd-scene" id="sc">${ART[L.art]()}${L.spots.map(s => { const i = mark.indexOf(s.id), c = cls ? cls(s) : i >= 0 ? 'on' : '';
        return `<button class="rd-hot ${c}" data-h="${s.id}" data-no="${i + 1}" style="left:${s.x / 8}%;top:${s.y / 4.8}%;width:${s.r * 2 / 8}%;aspect-ratio:1" aria-pressed="${i >= 0}" aria-label="${esc(s.name)}" ${cls ? 'tabindex="-1"' : ''}></button>`; }).join('')}</div>`;
    }
    // 1. Quan sát và đánh dấu
    function mark1(focus) {
      step = 0;
      shell(`<div class="hint">${esc(L.story)}</div>${scene()}<p style="margin:10px 0 0"><b>Đã đánh dấu ${mark.length}</b> chi tiết. Chạm lần nữa để bỏ đánh dấu.</p>
        <div class="sm-act"><button class="btn go" id="nx" ${mark.length ? '' : 'disabled'}>Xong đánh dấu</button><button class="btn" id="lvl">Đổi màn</button></div>`);
      st.querySelectorAll('[data-h]').forEach(b => b.onclick = e => { e.stopPropagation(); const id = b.dataset.h, i = mark.indexOf(id); i >= 0 ? mark.splice(i, 1) : mark.push(id); api.sfx.tap(); mark1(`[data-h="${id}"]`); });
      $('sc').onclick = e => { const r = $('sc').getBoundingClientRect(), p = document.createElement('span'); p.className = 'rd-ping'; p.textContent = 'Không có chi tiết đáng chú ý ở đây'; p.style.left = (e.clientX - r.left) + 'px'; p.style.top = (e.clientY - r.top) + 'px'; $('sc').append(p); api.later(1300, () => p.remove()); };
      $('nx').onclick = () => { api.sfx.tap(); sort(); }; $('lvl').onclick = () => { api.sfx.tap(); home(); };
      if (focus) { const e = st.querySelector(focus); if (e) e.focus({ preventScroll: true }); }
    }
    // 2. Phân loại bằng kéo thả hoặc chạm-chạm
    function sort(focus) {
      step = 1; const d = api.dnd(), left = mark.filter(id => !cat[id]);
      shell(`<h2 class="sm-h" style="margin-top:0">Xếp mỗi chi tiết vào một nhóm rủi ro</h2><p class="small muted" style="margin:0 0 10px">Kéo thẻ vào nhóm, hoặc chạm thẻ rồi chạm nhóm. Có rủi ro hợp lý ở hơn một nhóm: chọn nhóm bạn thấy là nguyên nhân chính.</p>
        <div class="rd-pool" id="pool"></div><div class="rd-groups" id="grp"></div>
        <div class="sm-act"><button class="btn go" id="nx" ${left.length ? 'disabled' : ''}>${left.length ? `Còn ${left.length} thẻ chưa xếp` : 'Tiếp: xếp ưu tiên'}</button><button class="btn" id="bk">Quay lại đánh dấu</button></div>`);
      const cardEl = id => { const c = document.createElement('div'); c.className = 'rd-card'; c.textContent = byId(id).name; d.item(c, id); return c; };
      left.forEach(id => $('pool').append(cardEl(id)));
      Object.entries(D.cats).forEach(([k, name]) => { const g = document.createElement('div'); g.className = 'rd-grp'; g.innerHTML = `<b>${name}</b>`; g.setAttribute('aria-label', 'Nhóm ' + name);
        mark.filter(id => cat[id] === k).forEach(id => g.append(cardEl(id))); d.target(g, id => { cat[id] = k; api.sfx.tap(); sort(); }); $('grp').append(g); });
      // Thẻ đã xếp vẫn kéo sang nhóm khác được; thả về khu thẻ để bỏ xếp
      d.target($('pool'), id => { delete cat[id]; sort(); });
      $('nx').onclick = () => { api.sfx.tap(); prio(); }; $('bk').onclick = () => { api.sfx.tap(); mark1(); };
    }
    // 3. Mức ưu tiên
    function prio() {
      step = 2;
      shell(`<h2 class="sm-h" style="margin-top:0">Rủi ro nào cần xử lý trước?</h2><div class="sm-opts" id="pl">${mark.map(id => `<div class="rd-row"><div><b>${esc(byId(id).name)}</b><br><small class="muted">${D.cats[cat[id]]}</small></div><div class="sm-seg" role="group" aria-label="Mức ưu tiên: ${esc(byId(id).name)}">${Object.entries(D.prios).map(([k, n]) => `<button data-id="${id}" data-k="${k}" aria-pressed="${pri[id] === k}">${n}</button>`).join('')}</div></div>`).join('')}</div>
        <div class="sm-act"><button class="btn go" id="nx" ${mark.every(id => pri[id]) ? '' : 'disabled'}>Tiếp: đề xuất cách phòng tránh</button><button class="btn" id="bk">Quay lại phân loại</button></div>`);
      st.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { pri[b.dataset.id] = b.dataset.k; api.sfx.tap(); const y = st.scrollTop; prio(); st.scrollTop = y; st.querySelector(`[data-id="${b.dataset.id}"][data-k="${b.dataset.k}"]`).focus({ preventScroll: true }); });
      $('nx').onclick = () => { api.sfx.tap(); propose(); }; $('bk').onclick = () => { api.sfx.tap(); sort(); };
    }
    // 4. Đề xuất: chọn tối đa 3 việc
    function propose(focus) {
      step = 3; const N = D.picks;
      shell(`<h2 class="sm-h" style="margin-top:0">Chọn ${N} việc nên làm trước</h2><p class="small muted" style="margin:0 0 10px">Ưu tiên việc xử lý được rủi ro nghiêm trọng nhất. Đã chọn ${acts.size}/${N}.</p>
        <div class="sm-togs" style="grid-template-columns:minmax(0,1fr)">${L.acts.map(a => `<button class="sm-tog" data-a="${a.id}" aria-pressed="${acts.has(a.id)}" ${!acts.has(a.id) && acts.size >= N ? 'disabled' : ''}>${esc(a.t)}</button>`).join('')}</div>
        <h2 class="sm-h">Lập luận của bạn (không tính điểm)</h2><textarea class="sm-note" id="nt" placeholder="Ví dụ: rủi ro nào nguy hiểm nhất, vì sao, xử lý thế nào">${esc(note)}</textarea>
        <div class="sm-act"><button class="btn go" id="nx" ${acts.size === N ? '' : 'disabled'}>Xem phân tích</button><button class="btn" id="bk">Quay lại ưu tiên</button></div>`);
      $('nt').oninput = e => note = e.target.value;
      st.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const k = b.dataset.a; acts.has(k) ? acts.delete(k) : acts.add(k); api.sfx.tap(); const y = st.scrollTop; propose(); st.scrollTop = y; st.querySelector(`[data-a="${k}"]`).focus({ preventScroll: true }); });
      $('nx').onclick = () => { api.sfx.good(); analyze(); }; $('bk').onclick = () => { api.sfx.tap(); prio(); };
    }
    // 5. Phân tích và chấm điểm
    function analyze() {
      step = 4;
      const risks = L.spots.filter(s => s.risk), found = mark.map(byId).filter(s => s.risk), fps = mark.map(byId).filter(s => !s.risk), miss = risks.filter(s => !mark.includes(s.id));
      const w = s => s.prio.includes('nghiem') ? 2 : 1, chosen = L.acts.filter(a => acts.has(a.id)), bads = chosen.filter(a => a.bad);
      const cov = new Set(chosen.filter(a => !a.bad).flatMap(a => a.covers)), got = risks.filter(s => cov.has(s.id)).reduce((a, s) => a + w(s), 0);
      let best = 0; const good = L.acts.filter(a => !a.bad);
      for (let i = 0; i < good.length; i++) for (let j = i + 1; j < good.length; j++) for (let k = j + 1; k < good.length; k++) { const c = new Set([good[i], good[j], good[k]].flatMap(a => a.covers)); best = Math.max(best, risks.filter(s => c.has(s.id)).reduce((a, s) => a + w(s), 0)); }
      const cover = found.length / risks.length, catOk = found.filter(s => s.cats.includes(cat[s.id])).length, priOk = found.filter(s => s.prio.includes(pri[s.id])).length;
      const acc = found.length ? clamp(catOk / found.length - .15 * fps.length) : 0, pr = found.length ? priOk / found.length : 0, reason = clamp(got / best - .3 * bads.length);
      const score = .3 + .7 * (cover + acc + pr + reason) / 4;
      shell(`<h2 class="sm-h" style="margin-top:0">Bản phân tích</h2>${scene(s => mark.includes(s.id) ? (s.risk ? 'found' : 'fp') : s.risk ? 'miss' : '')}
        <ul class="sm-leg2" style="margin-top:8px"><li><i style="background:#5fa77a"></i>Đã nhận ra ${found.length}</li><li><i style="background:#e08a2a"></i>Bỏ sót ${miss.length}</li><li><i style="background:#9b8b80"></i>Chi tiết vô hại đã chọn ${fps.length}</li></ul>
        <div class="sm-act"><button class="btn" id="again">Chơi lại màn này</button></div>`);
      $('again').onclick = () => { api.sfx.tap(); play(L); };
      const pn = k => D.prios[k].toLowerCase();
      api.done({ score, level: L.n, maxStars: L.n,
        detail: { man: L.n, danh_dau: mark, nhom: cat, uu_tien: pri, de_xuat: [...acts], ghi_chu: note.slice(0, 500) },
        criteria: [
          { name: 'Độ bao quát', v: cover, text: `Nhận ra ${found.length}/${risks.length} rủi ro` },
          { name: 'Độ chính xác', v: acc, text: `Đúng nhóm ${catOk}/${found.length}${fps.length ? `, chọn nhầm ${fps.length} chi tiết vô hại` : ''}` },
          { name: 'Ưu tiên', v: pr, text: `Mức ưu tiên hợp lý ${priOk}/${found.length}` },
          { name: 'Lập luận', v: reason, text: bads.length ? `Có ${bads.length} việc làm tăng rủi ro` : `Xử lý được ${risks.filter(s => cov.has(s.id)).length} rủi ro` } ],
        review: [
          ...found.map(s => ({ ok: s.cats.includes(cat[s.id]) && s.prio.includes(pri[s.id]), okL: 'Đã nhận ra', noL: 'Xem lại', t: s.name,
            why: `${s.why}${s.cats.includes(cat[s.id]) ? '' : ` Nhóm phù hợp: ${s.cats.map(c => D.cats[c].toLowerCase()).join(' hoặc ')}.`}${s.prio.includes(pri[s.id]) ? '' : ` Mức ưu tiên hợp lý: ${s.prio.map(pn).join(' hoặc ')}.`}` })),
          ...miss.map(s => ({ ok: false, noL: 'Bỏ sót', t: s.name, why: s.why })),
          ...fps.map(s => ({ ok: false, noL: 'Không phải rủi ro', t: s.name, why: s.why })),
          ...bads.map(a => ({ ok: false, noL: 'Nên tránh', t: a.t, why: a.why })) ] });
    }
  }
  // ---------------- Tranh tình huống (800×480) ----------------
  const K = `stroke="${L0}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const person = (x, y, body, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-58" r="11" fill="#f2c9a5" ${K}/><path d="M-12 -44 H12 L14 -14 H-14Z" fill="${body}" ${K}/><path d="M-8 -14 L-12 8 M8 -14 L14 8" ${K} stroke-width="5"/></g>`;
  const moto = (x, y, col, light, rider = '#3d5a80', flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)">${light ? `<path d="M34 -22 L110 -40 L110 0Z" fill="#fff6c2" opacity=".55"/>` : ''}<circle cx="-24" cy="0" r="13" fill="#3b2e2a" ${K}/><circle cx="26" cy="0" r="13" fill="#3b2e2a" ${K}/><path d="M-30 -8 Q-24 -30 4 -28 L22 -26 L30 -8Z" fill="${col}" ${K}/><path d="M22 -26 L28 -44" ${K} stroke-width="5"/><circle cx="32" cy="-24" r="5" fill="${light ? '#ffe680' : '#6b5d55'}" ${K}/><circle cx="-4" cy="-56" r="11" fill="#e07b5a" ${K}/><path d="M-12 -46 Q-4 -30 6 -28 L22 -40" fill="none" stroke="${rider}" stroke-width="9" stroke-linecap="round"/></g>`;
  const ART = {
    dem: () => `<svg viewBox="0 0 800 480" role="img" aria-label="Đoạn đường phố buổi tối sau mưa"><rect width="800" height="480" fill="#26324d"/>
      ${[[0, 60, 170, 170], [180, 90, 150, 140], [520, 70, 160, 160], [690, 100, 110, 130]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#33405f"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${x + 16 + (i % 3) * 44}" y="${y + 20 + Math.floor(i / 3) * 50}" width="22" height="26" fill="${(i + x) % 3 ? '#f6d488' : '#46557a'}"/>`).join('')}`).join('')}
      <rect x="0" y="230" width="800" height="50" fill="#5b6478"/><rect x="0" y="440" width="800" height="40" fill="#5b6478"/><rect x="0" y="280" width="800" height="160" fill="#2f3443"/>
      <path d="M0 360 H800" stroke="#c9c2a8" stroke-width="4" stroke-dasharray="36 28" opacity=".7"/>
      <ellipse cx="250" cy="395" rx="70" ry="16" fill="#5a6d8c" opacity=".9"/><ellipse cx="236" cy="392" rx="30" ry="5" fill="#f6d488" opacity=".5"/><ellipse cx="520" cy="420" rx="40" ry="9" fill="#5a6d8c" opacity=".8"/>
      ${[[150, true], [400, false], [650, true]].map(([x, on]) => `${on ? `<path d="M${x - 70} 280 L${x - 8} 100 L${x + 8} 100 L${x + 70} 280Z" fill="#ffeeb0" opacity=".18"/>` : ''}<path d="M${x} 280 V100 H${x + 26}" fill="none" ${K} stroke="#20283a" stroke-width="7"/><rect x="${x + 14}" y="94" width="26" height="12" rx="4" fill="${on ? '#fff2b0' : '#4a4f5c'}" ${K}/>`).join('')}
      <rect x="40" y="160" width="140" height="40" rx="8" fill="#d9604a" ${K}/><text x="110" y="187" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">QUÁN CƠM</text>
      <circle cx="710" cy="190" r="42" fill="#3f6b50" ${K}/><rect x="704" y="226" width="12" height="40" fill="#5a3a2e"/>
      <g transform="translate(545 262)"><circle cx="-16" cy="0" r="12" fill="none" ${K}/><circle cx="16" cy="0" r="12" fill="none" ${K}/><path d="M-16 0 L-4 -18 H10 L16 0 M-4 -18 L0 0" fill="none" ${K}/></g>
      <g><rect x="580" y="320" width="76" height="32" fill="#f7f1e6" ${K}/>${[592, 616, 640].map(x => `<path d="M${x} 320 l-12 32" stroke="#d9604a" stroke-width="9"/>`).join('')}<rect x="580" y="320" width="76" height="32" fill="none" ${K}/><path d="M588 352 V372 M648 352 V372" ${K}/><path d="M672 372 L682 338 L692 372Z" fill="#e08a2a" ${K}/></g>
      ${person(430, 360, '#2c2f3a')}
      ${moto(140, 372, '#7d8597', false, '#4a5675', true)}
      ${moto(330, 425, '#c76b4f', true)}</svg>`,
    truong: () => `<svg viewBox="0 0 800 480" role="img" aria-label="Cổng trường và nút giao giờ tan học"><rect width="800" height="480" fill="#bfe0f2"/>
      <rect x="0" y="80" width="330" height="190" fill="#f2d9a8" ${K}/><rect x="40" y="120" width="240" height="40" rx="6" fill="#d9604a" ${K}/><text x="160" y="146" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">CHÀO MỪNG NĂM HỌC MỚI</text>
      <rect x="120" y="180" width="110" height="90" fill="#8a6a52" ${K}/><path d="M120 180 H230 M138 180 V270 M156 180 V270 M174 180 V270 M192 180 V270 M210 180 V270" ${K}/>
      <rect x="560" y="100" width="240" height="170" fill="#e6c7a1" ${K}/><path d="M655 70 V210" ${K} stroke-width="6"/><rect x="638" y="110" width="34" height="80" rx="8" fill="#3b2e2a" ${K}/><circle cx="655" cy="128" r="9" fill="#5a2a22"/><circle cx="655" cy="150" r="9" fill="#5a4a22"/><circle cx="655" cy="172" r="9" fill="#5fdd7a"/>
      <rect x="0" y="270" width="800" height="200" fill="#8d8d95"/><rect x="0" y="270" width="800" height="16" fill="#c9c2b6"/><rect x="740" y="270" width="60" height="200" fill="#8d8d95"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${586 + i * 18}" y="380" width="10" height="70" fill="#f4f1ea" opacity="${i % 2 ? .25 : .45}"/>`).join('')}
      <path d="M0 450 H560" stroke="#f4f1ea" stroke-width="4" stroke-dasharray="30 26"/>
      ${person(300, 265, '#3f7f58', .9)}
      <g><rect x="330" y="250" width="200" height="90" rx="14" fill="#e3b23c" ${K}/>${[350, 395, 440].map(x => `<rect x="${x}" y="265" width="34" height="30" rx="4" fill="#cfe8f5" ${K}/>`).join('')}<rect x="486" y="265" width="34" height="56" rx="4" fill="#cfe8f5" ${K}/><circle cx="370" cy="342" r="16" fill="#3b2e2a" ${K}/><circle cx="490" cy="342" r="16" fill="#3b2e2a" ${K}/><text x="400" y="320" font-size="18" font-weight="800" fill="#5a3a2e">18</text></g>
      ${person(575, 375, '#f4f1ea', .9)}<path d="M548 330 l-14 -4 M548 342 l-16 0" ${K}/>
      <g><rect x="640" y="250" width="110" height="80" rx="8" fill="#6f8fb5" ${K}/><rect x="700" y="262" width="40" height="30" rx="4" fill="#cfe8f5" ${K}/><circle cx="665" cy="332" r="15" fill="#3b2e2a" ${K}/><circle cx="725" cy="332" r="15" fill="#3b2e2a" ${K}/><path d="M760 286 l24 -10 M760 296 l26 4" stroke="#e08a2a" stroke-width="5" stroke-linecap="round"/></g>
      <g transform="translate(215 380)"><rect x="-44" y="-30" width="88" height="34" rx="6" fill="#f0a3a8" ${K}/><path d="M-50 -30 L0 -56 L50 -30Z" fill="#ffd256" ${K}/><circle cx="-26" cy="10" r="10" fill="#3b2e2a" ${K}/><circle cx="26" cy="10" r="10" fill="#3b2e2a" ${K}/></g>
      ${moto(110, 450, '#5f8f6e', true, '#2f6f99')}<rect x="96" y="388" width="14" height="22" rx="3" fill="#1f2a3a" ${K} transform="rotate(-20 103 399)"/>
      <circle cx="40" cy="120" r="0"/></svg>`,
    ham: () => `<svg viewBox="0 0 800 480" role="img" aria-label="Chiếc xe máy trong hầm gửi xe, ngoài trời mưa phùn"><rect width="800" height="480" fill="#d8d3cb"/><rect x="0" y="330" width="800" height="150" fill="#b9b2a6"/>
      <rect x="600" y="60" width="180" height="220" fill="#c9d6de" ${K}/>${Array.from({ length: 22 }, (_, i) => `<path d="M${612 + (i * 37) % 160} ${76 + (i * 53) % 190} l-6 14" stroke="#7d93a3" stroke-width="2.5" stroke-linecap="round"/>`).join('')}<rect x="600" y="60" width="180" height="220" fill="#eef3f6" opacity=".35"/>
      <path d="M600 330 L800 270 V480 H600Z" fill="#a7a092"/><path d="M600 330 L800 270" ${K}/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${630 + (i * 29) % 150}" cy="${390 + (i * 17) % 70}" r="2.6" fill="#d9b779"/>`).join('')}
      <rect x="62" y="180" width="36" height="64" rx="10" fill="#d9604a" ${K}/><rect x="70" y="170" width="20" height="12" fill="#3b2e2a"/>
      <g transform="translate(100 400)"><circle cx="-30" cy="0" r="24" fill="none" ${K} stroke-width="5"/><circle cx="34" cy="0" r="24" fill="none" ${K} stroke-width="5"/><path d="M-30 0 L-10 -34 H22 L34 0 M-10 -34 L0 0" fill="none" ${K} stroke-width="5"/></g>
      <ellipse cx="225" cy="428" rx="46" ry="34" fill="#3b2e2a" ${K}/><ellipse cx="225" cy="428" rx="20" ry="16" fill="#9b8b80" ${K}/>
      <circle cx="520" cy="410" r="46" fill="#3b2e2a" ${K}/><circle cx="520" cy="410" r="20" fill="#9b8b80" ${K}/>
      <path d="M200 330 Q230 260 320 250 H470 Q540 250 560 300 L560 360 Q500 380 420 372 H300 Q240 372 210 360Z" fill="#e07b5a" ${K} stroke-width="5"/>
      <path d="M330 250 Q350 220 430 222 H480 Q500 226 496 250" fill="#4a3a33" ${K} stroke-width="5"/>
      <path d="M230 320 L286 190 M260 196 H318" ${K} stroke-width="9"/><path d="M256 190 L232 170" ${K} stroke-width="5"/><circle cx="222" cy="164" r="14" fill="#cfd8de" ${K}/><path d="M314 190 L304 172" ${K} stroke-width="5" stroke-dasharray="4 6"/>
      <path d="M190 280 L230 264 L238 296 Z" fill="#ffd256" ${K}/>
      <rect x="370" y="284" width="40" height="30" rx="8" fill="#fff" ${K}/><path d="M380 304 L398 292" ${K}/>
      <path d="M548 292 L574 288 L578 312 L552 316Z" fill="#c43a2e" ${K}/><path d="M556 296 l14 14 M570 294 l-10 18" stroke="#fff" stroke-width="2.5"/>
      <path d="M380 240 Q384 196 422 192 Q460 196 462 240Z" fill="#2f6f99" ${K}/><path d="M392 240 Q386 262 380 270" ${K}/><path d="M452 240 Q458 252 470 254" ${K}/>
      </svg>`,
  };
};
})();
