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
      <div class="sm-bar" id="bar"></div>
      <div class="sm-two"><div><div id="tray"></div><div class="box sm-map" id="map"></div></div>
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
      $('bar').innerHTML = [[vnd(L.budget - c), 'Tiền còn lại', c > L.budget], [rows ? `${rows.filter(r => r.ok).length}/${L.stops.length}` : `${locked().length + order.length}/${L.stops.length}`, rows ? 'Điểm kịp giờ' : 'Điểm đã xếp', rows && rows.some(r => !r.ok)], [s ? s.move + ' phút' : '–', 'Di chuyển'], [s ? (s.buffer < 0 ? 'Trễ' : s.buffer + ' phút') : '–', 'Đệm ít nhất', s && s.buffer < D.safeBuffer]].map(([b, t, bad]) => `<div class="${bad ? 'bad' : ''}"><b>${b}</b><small>${t}</small></div>`).join('');
      $('map').innerHTML = mapSvg();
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
      if (hist.length) $('hist').innerHTML = `<h2 style="font-size:20px;line-height:26px;margin-bottom:6px">Phương án đã thử</h2><table class="sm-hist"><thead><tr><th>Lần</th><th>Chi phí</th><th>Di chuyển</th><th>Đệm</th><th>Kết quả</th></tr></thead><tbody>${hist.slice(-4).map(h => `<tr><td>${h.n}</td><td>${vnd(h.cost)}</td><td>${h.move} phút</td><td>${h.buffer < 0 ? 'Trễ' : h.buffer + ' phút'}</td><td>${h.ok ? 'Khả thi' : 'Chưa được'}</td></tr>`).join('')}</tbody></table>`; else $('hist').innerHTML = '';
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
      b.innerHTML = res.ok ? `<b>Lịch trình khả thi.</b><p style="margin:4px 0 0">Tổng chi ${vnd(res.cost)}, xong việc lúc ${hm(res.end)}. ${t.length ? `Nhưng ${esc(stop(t[0].id).name)} chỉ dư ${t[0].slack} phút, kẹt xe nhẹ là trễ.` : 'Các giờ hẹn đều còn khoảng đệm.'} Bạn có thể chốt, hoặc thử cách khác rẻ hơn hay nhanh hơn.</p>`
        : `<b>Lịch trình chưa được.</b><ul>${res.bad.map(x => `<li>${esc(x.text)}</li>`).join('')}</ul>${firstLate ? '<p style="margin:6px 0 0">Sửa điểm trễ đầu tiên trước, vì nó kéo trễ các điểm sau.</p>' : ''}`;
    }
    function actions() {
      const full = order.length === need(); let at = start(); const picked = full && order.every(id => { const k = at + '>' + id; at = id; return modes[k]; });
      $('act').innerHTML = `${res && res.ok ? `<button class="btn go" id="fin">${L.event && !ev ? 'Chốt và bắt đầu ngày' : 'Chốt lịch trình'}</button>` : `<button class="btn go" id="chk" ${picked ? '' : 'disabled'}>Kiểm tra lịch trình</button>`}<button class="btn" id="clr">Xếp lại</button>${ev ? '<button class="btn" id="morn">Về lại buổi sáng</button>' : '<button class="btn" id="lvl">Đổi cấp</button>'}`;
      if (!picked) $('act').insertAdjacentHTML('beforeend', `<p class="small muted" style="margin:0;flex-basis:100%">${full ? 'Chọn phương tiện cho mọi chặng để kiểm tra.' : 'Xếp đủ các điểm vào lịch để kiểm tra.'}</p>`);
      if ($('chk')) $('chk').onclick = check; if ($('fin')) $('fin').onclick = settle;
      $('clr').onclick = () => { order = []; modes = {}; dirty(); api.sfx.tap(); draw(); };
      if ($('lvl')) $('lvl').onclick = () => { api.sfx.tap(); intro(); st.scrollTop = 0; };
      if ($('morn')) $('morn').onclick = () => { order = ev.plan.order.slice(); modes = { ...ev.plan.modes }; ev = null; $('ev').innerHTML = ''; dirty(); api.sfx.tap(); draw(); st.scrollTop = 0; };
    }
    function check() {
      checks++; res = R.run(L, order, modes, opt()); const all = [...locked(), ...res.rows], s = R.sum(all);
      hist.push({ n: checks, cost: res.cost, move: s.move, buffer: s.buffer, ok: res.ok }); res.ok ? api.sfx.good() : api.sfx.bad(); draw();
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
      const K = 62, X = p => p.x * K + 6, Y = p => p.y * K + 4, ids = [...locked().map(r => r.id), ...order], pts = [L.home, ...ids.map(place)], col = { walk: '#5fa77a', bus: '#3f7f58', metro: '#2f6f99', bike: '#d07a1f', car: '#8a4bbd' };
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
