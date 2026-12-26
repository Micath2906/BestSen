// PROTOTYPE - NOT FOR PRODUCTION
// Vòng chơi chính (trước đây nằm trong index.html): lưu game, Nhà, bản đồ chương, mở bài học, phần thưởng.
'use strict';
{
const A = window.ART, D = window.DATA, $ = id => document.getElementById(id), GM = window.GAMI;
// Dùng bộ asset gamification mới cho mọi chỗ gọi icon cũ (kể cả trong game)
Object.assign(A.icon, { star: (s, on = true) => GM.star(s, on), coin: s => GM.coin(s), flame: s => GM.flame(s), lock: s => GM.lock(s), chest: (s, open) => GM.chest(s, open) });
const params = new URLSearchParams(location.search);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ORDER = D.chapters.flatMap(c => c.games);
const M = D.money, vnd = n => Math.round(n).toLocaleString('vi-VN') + 'đ';
document.querySelectorAll('[data-i]').forEach(e => e.innerHTML = A.icon[e.dataset.i](22));

// ---------- rng có seed ----------
let seedv = Number(params.get('seed')) || (Date.now() % 100000);
function rng() { seedv = (seedv + 0x6D2B79F5) | 0; let t = Math.imul(seedv ^ (seedv >>> 15), seedv | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- âm thanh ----------
let ac = null, out = null;
function audio() { try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = .5; out.connect(ac.destination); } if (ac.state === 'suspended') ac.resume(); } catch (e) { ac = null; } return ac; }
addEventListener('pointerdown', audio, { once: true });
function tone(f, d, type = 'triangle', v = .18, delay = 0, f2) { if (!ac || !PREF.sound) return; const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d + .02); }
function noise(d, v = .2, hp = 800) { if (!ac || !PREF.sound) return; const b = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'highpass'; f.frequency.value = hp; g.gain.value = v; s.buffer = b; s.connect(f).connect(g).connect(out); s.start(); }
const sfx = {
  tap() { tone(700, .06, 'triangle', .1); }, good() { [523, 659, 784].forEach((f, i) => tone(f, .16, 'triangle', .15, i * .08)); },
  bad() { tone(300, .25, 'sawtooth', .07, 0, 160); }, coin() { tone(988, .07, 'square', .08); tone(1319, .12, 'square', .08, .06); },
  meow() { tone(650, .35, 'sine', .16, 0, 900); tone(900, .2, 'sine', .1, .2, 600); },
  win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .22, 'square', .07, i * .09)); },
  squeak() { tone(2400, .6, 'sawtooth', .05, 0, 2600); }, clank() { for (let i = 0; i < 4; i++) tone(180, .05, 'square', .12, i * .12); noise(.3, .08, 2000); },
  engine() { tone(70, .9, 'sawtooth', .12, 0, 110); }, hiss() { noise(.7, .12, 3000); }, bell() { tone(1568, .4, 'sine', .15); tone(2093, .4, 'sine', .1, .05); },
  beep() { tone(1200, .12, 'square', .08); }, whoosh() { noise(.35, .1, 600); },
};

// ---------- trạng thái ----------
const KEY = 'bestsen_v2';
let S = null;
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
function fresh(name) { return { v: 2, name, wallet: 0, jars: { E: 0, G: 0, D: 0 }, billsDue: false, pet: { no: 70, nuoc: 70, vs: 80, nang: 80, vui: 70, sach: 70, hp: 100, t: Date.now() }, pantry: { hat: 2, pate: 1, sua_tam: 1, cat_vs: 1 }, home: 'nho', rent: 1500000, intro: 'done', tut: 'done', tutDone: [], daily: {}, isoPos: {}, litter: 0, tools: [], pos: {}, night: false, month: 0, monthPlays: 0, monthIds: [], hocM: 0, incident: null, monthLog: [], xp: 0, stars: {}, lv: {}, best: {}, plays: {}, badges: [], owned: [], placed: [], wear: { head: null, face: null, neck: null }, chests: [], civic: 0, streak: { last: '', n: 0 }, pets: 0, log: [], missed: {}, week: { id: '', days: [], q: [], bonus: false }, weeksHit: 0, replays: { d: '', n: {} }, certs: {}, owe: 0 }; }
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (!s || s.v !== 2) return null;
  if (s.money == null && !s.jars) { s.money = (s.fish || 0) * 10000; s.month = 0; s.monthPlays = 0; s.monthLog = []; delete s.fish; } // đổi file lưu cá khô cũ sang VNĐ
  if (!s.jars) { s.wallet = s.money || 0; s.jars = { E: 0, G: 0, D: 0 }; s.billsDue = false; delete s.money; } // ví cũ thành tiền chưa chia
  if (!s.pet) { s.pet = { no: 70, vui: 70, sach: 70, hp: 100, t: Date.now() }; s.pantry = { hat: 2, pate: 1, sua_tam: 1 }; s.tools = []; }
  // Bù mọi trường thiếu ở file lưu cũ bằng giá trị mặc định, để màn nào cũng mở được
  const d = fresh(s.name || 'Sen'); for (const k in d) if (s[k] == null || (typeof d[k] === 'number' && !Number.isFinite(s[k]))) s[k] = d[k];
  ['pantry', 'wear', 'streak', 'jars', 'week', 'replays'].forEach(k => { s[k] = { ...d[k], ...s[k] }; }); s.pet = petFix({ ...d.pet, ...s.pet });
  const hm = D.homes.find(h => h.id === s.home); s.rent = hm ? hm.rent : d.rent; if (!Array.isArray(s.monthIds)) s.monthIds = [];
  return s; } catch (e) { return null; } }
// ---------- Ví 3 quỹ ----------
const JARS = M.jars, JC = { E: '#e59a4a', G: '#5b9cc2', D: '#5fa77a', W: '#c9b9a2' }, JINK = { E: '#8a4c14', G: '#2f6f99', D: '#2f6a47' }, billsList = () => [['Tiền nhà', S.rent || 1500000], ['Điện nước', M.power], ['Ăn uống, đi lại của Sen', M.living]], BILLS = () => billsList().reduce((a, b) => a + b[1], 0);
const jarOf = id => JARS.find(j => j.id === id);
const total = () => S.wallet + S.jars.E + S.jars.G + S.jars.D;
function earn(amt, label) { S.wallet += amt; S.monthLog.push([label, amt, 'W']); }
// Chi tiền: rút từ đúng hũ của mục đích. Không đủ thì dừng, không cho âm.
function spend(j, amt, label) {
  if (S.jars[j] < amt) { sfx.bad(); toast(`${jarOf(j).name} chỉ còn ${vnd(S.jars[j])}, chưa đủ ${vnd(amt)}. Vào Ví để chia thêm tiền hoặc chuyển hũ.`); log('chi_thieu', { j, amt, label }); return false; }
  S.jars[j] -= amt; S.monthLog.push([label, -amt, j]); log('chi', { j, amt, label }); sfx.coin(); save(); hud(); return true;
}
// Làm tròn về bậc 50.000đ
const STEP = 50000, r50 = v => Math.round(v / STEP) * STEP;
// Màn chia tiền bằng thanh trượt, dùng chung cho trạm "Chia 3 Hũ Tiền", cốt truyện mở đầu và tab Ví.
// Tiền thật trong Ví nếu có; nếu Ví đã chia hết và đang chơi trạm thì luyện tập với 5.000.000đ.
// Luật chấm: 1) Thiết yếu đủ chi phí cố định, 2) chừa thêm ~5% cho Mochi và sinh hoạt, 3) Phòng hộ ≥ 10% (và đủ trả sự cố đã báo),
// 4) Nhu cầu cá nhân từ 5% đến 30%, 5) chia hết.
function jarSplit(root, onDone, inGame, opts = {}) {
  const practice = S.wallet <= 0, amount = practice ? M.allowance : S.wallet, monthly = practice || S.billsDue;
  const fixed = monthly ? BILLS() : 0, inc = monthly && !practice ? S.incident : null;
  const needE = monthly ? fixed + r50(amount * .05) : 0, needD = Math.max(r50(amount * .1), inc ? inc.amt : 0), capG = amount * .3, minG = monthly ? amount * .05 : 0;
  const val = { E: 0, G: 0, D: 0 };
  let tries = 0;
  const rule = { E: monthly ? `Cần ít nhất ${vnd(needE)}: ${vnd(fixed)} chi phí cố định + ${vnd(needE - fixed)} cho Mochi` : 'Ăn uống, đồ cho Mochi', G: `Không quá ${vnd(capG)} (30%)`, D: `Ít nhất ${vnd(needD)}${inc ? ' (đủ trả sự cố tháng này)' : ' (10%)'}` };
  root.innerHTML = `${inGame ? `<div class="hint">${practice ? 'Ví của bạn đã chia xong, đây là bài <b>luyện tập</b> với 5.000.000đ cho một tháng ở ' + esc((D.homes.find(h => h.id === S.home) || D.homes[0]).name.toLowerCase()) + '.' : `Bạn đang chia <b>tiền thật</b> trong Ví: ${vnd(amount)}.`} Kéo thanh trượt (hoặc bấm − / +) để chia tiền vào 3 quỹ.</div>` : `<h2 style="font-size:20px;line-height:26px;margin:0 0 4px">Chia ${vnd(amount)} vào 3 quỹ</h2><p class="muted small" style="margin:0 0 10px">${monthly ? `Chi phí cố định tháng ${S.month} (nhà, điện nước, ăn uống và đi lại của Sen): <b>${vnd(fixed)}</b>, trả từ Quỹ Thiết yếu. ` : ''}Kéo thanh trượt hoặc bấm − / + để chia.</p>`}
   ${inc ? `<div class="incbox">${A.icon.book ? '' : ''}<b>Sự cố tháng này:</b> ${esc(inc.name)}, cần <b>${vnd(inc.amt)}</b> từ Quỹ Phòng hộ.</div>` : ''}
   <div class="jars3 jslide" id="js3"></div>
   <div class="box jleftbox" style="margin-top:12px"><b>Tiền chưa chia: <span id="jleft"></span></b><div class="jmeter" aria-hidden="true">${JARS.map(J => `<i id="jm${J.id}" style="background:${JC[J.id]}"></i>`).join('')}</div></div>
   <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:12px">${monthly ? (opts.suggest ? '<button class="btn" id="jsug">Chia theo gợi ý</button>' : '') : '<button class="btn" id="jauto">Chia nhanh 50/30/20</button>'}<button class="btn" id="jreset">Làm lại</button><button class="btn go" id="jok">Chốt chia quỹ</button></div>`;
  const others = j => JARS.reduce((a, J) => a + (J.id === j ? 0 : val[J.id]), 0);
  const setV = (j, v) => { val[j] = Math.max(0, Math.min(r50(v), amount - others(j))); };
  JARS.forEach(J => {
    const c = document.createElement('div'); c.className = 'jcard';
    c.innerHTML = `<div class="jsvg" id="jj${J.id}"></div><b>${J.name}</b><b class="amt" id="ja${J.id}"></b>
      <div class="jctl"><button class="btn jstep" data-j="${J.id}" data-d="-1" aria-label="Bớt ${vnd(STEP)} khỏi ${J.name}">−</button><input type="range" class="jrange" id="jr${J.id}" min="0" max="${amount}" step="${STEP}" value="0" aria-label="Số tiền cho ${J.name}" style="--c:${JC[J.id]}"><button class="btn jstep" data-j="${J.id}" data-d="1" aria-label="Thêm ${vnd(STEP)} vào ${J.name}">+</button></div>
      <small class="jrule" id="jq${J.id}">${rule[J.id]}</small><small>${esc(J.use)}</small>`;
    root.querySelector('#js3').appendChild(c);
    const r = c.querySelector('.jrange');
    r.addEventListener('input', () => { setV(J.id, +r.value); draw(); });
    r.addEventListener('change', () => sfx.coin());
  });
  root.querySelectorAll('.jstep').forEach(b => b.onclick = () => { const j = b.dataset.j; setV(j, val[j] + (+b.dataset.d) * STEP); sfx.tap(); draw(); });
  function draw() {
    const okRule = { E: !monthly || val.E >= needE, G: val.G <= capG && val.G >= minG, D: val.D >= needD };
    JARS.forEach(J => { const v = val[J.id], r = root.querySelector('#jr' + J.id);
      root.querySelector('#jj' + J.id).innerHTML = window.HOME.jar(J.id, v / (amount * .6));
      root.querySelector('#ja' + J.id).textContent = vnd(v);
      r.value = v; r.style.setProperty('--p', (v / amount * 100) + '%'); r.setAttribute('aria-valuetext', vnd(v));
      const q = root.querySelector('#jq' + J.id); q.classList.toggle('ok', okRule[J.id] && v > 0);
      root.querySelector('#jm' + J.id).style.width = (v / amount * 100) + '%'; });
    root.querySelector('#jleft').textContent = vnd(amount - val.E - val.G - val.D);
  }
  draw();
  root.querySelector('#jreset').onclick = () => { val.E = val.G = val.D = 0; draw(); };
  const sg = root.querySelector('#jsug'); if (sg) sg.onclick = () => { Object.assign(val, suggestSplit(amount, fixed, inc)); sfx.coin(); draw(); toast('Đã chia theo gợi ý. Bạn vẫn có thể kéo để chỉnh.'); };
  const au = root.querySelector('#jauto'); if (au) au.onclick = () => { val.G = r50(amount * .3); val.D = r50(amount * .2); val.E = amount - val.G - val.D; draw(); };
  root.querySelector('#jok').onclick = () => {
    const E = val.E, Gd = val.G, Dd = val.D, left = amount - E - Gd - Dd;
    if (monthly && E < fixed) { sfx.bad(); toast(`Quỹ Thiết yếu mới có ${vnd(E)}, chưa đủ chi phí cố định ${vnd(fixed)}. Kéo thêm vào Thiết yếu nhé!`); if (inGame) cur && cur.mistakes.push('Thiết yếu không đủ chi phí cố định'); return; }
    if (E + Gd + Dd === 0) { toast('Chưa chia đồng nào vào quỹ.'); return; }
    tries++;
    const okBuf = !monthly || E >= needE, okD = Dd >= needD, okG = Gd <= capG && Gd >= minG, okLeft = left === 0;
    const score = Math.max(0, .2 + (okBuf ? .2 : 0) + (okD ? .2 : 0) + (okG ? .2 : 0) + (okLeft ? .2 : 0) - (tries - 1) * .1);
    let incPaid = null;
    if (!practice) {
      S.wallet -= E + Gd + Dd; S.jars.E += E; S.jars.G += Gd; S.jars.D += Dd;
      S.monthLog.push(['Chia vào 3 quỹ', 0, 'W']);
      if (monthly) { billsList().forEach(([n, v]) => { S.jars.E -= v; S.monthLog.push([n, -v, 'E']); }); S.billsDue = false; }
      if (inc) { incPaid = payIncident(inc); S.incident = null; }
      log('chia_hu', { E, G: Gd, D: Dd, left, monthly, home: S.home }); save(); hud();
    }
    const review = [
      { ok: !monthly || E >= fixed, t: monthly ? `Quỹ Thiết yếu đủ chi phí cố định (${vnd(fixed)})` : 'Tiền đã vào quỹ', why: 'Tiền nhà, điện nước và ăn uống luôn trả trước, từ Quỹ Thiết yếu.' },
      ...(monthly ? [{ ok: okBuf, t: `Thiết yếu chừa thêm cho Mochi và sinh hoạt (còn ${vnd(Math.max(0, E - fixed))} sau chi phí cố định)`, why: `Nên chừa ít nhất ${vnd(needE - fixed)} để mua đồ ăn, cát vệ sinh, sữa tắm cho Mochi.`, noL: 'Quá chật' }] : []),
      { ok: okD, t: `Quỹ Phòng hộ ${vnd(Dd)}${inc ? `, sự cố tháng này cần ${vnd(inc.amt)}` : ''}`, why: 'Ít nhất 10% chu cấp. Đây là tiền cho sự cố bất ngờ: Mochi ốm, xe hỏng, mất đồ.', noL: 'Quá mỏng' },
      { ok: okG, t: `Quỹ Nhu cầu cá nhân ${vnd(Gd)} (nên từ 5% đến 30%)`, why: Gd > capG ? 'Tiêu cho bản thân quá 30% sẽ làm các quỹ khác thiếu.' : 'Để trống quỹ này thì dễ chi tiêu bù cảm xúc từ quỹ khác.', noL: Gd > capG ? 'Quá nhiều' : 'Quá ít' },
      { ok: okLeft, t: okLeft ? 'Chia hết, không để tiền nằm lung tung' : `Còn ${vnd(left)} chưa chia, vẫn nằm trong Ví`, why: 'Tiền chưa chia chưa tiêu được, nhớ chia nốt.' },
      ...(incPaid ? [{ ok: incPaid.short === 0, okL: 'Đã trả', noL: 'Phải bù', t: incPaid.short === 0 ? `Đã trả sự cố "${inc.name}" bằng Quỹ Phòng hộ` : `Quỹ Phòng hộ thiếu ${vnd(incPaid.short)}, phải lấy từ quỹ khác`, why: 'Quỹ Phòng hộ đủ dày thì sự cố không làm xáo trộn các quỹ khác.' }] : []),
    ];
    onDone({ score: Math.min(1, score), detail: { E, G: Gd, D: Dd, left, practice, monthly }, review, practice });
  };
}
// Cách chia gợi ý: Thiết yếu = chi phí cố định + 5%; phần còn lại 40% vào Phòng hộ (ít nhất 10%), còn lại cho Nhu cầu cá nhân
function suggestSplit(amount, fixed, inc) {
  const E = fixed + r50(amount * .05), R = amount - E, Dd = Math.min(R, Math.max(r50(amount * .1), r50(R * .4), inc ? inc.amt : 0));
  return { E, G: R - Dd, D: Dd };
}
// Trả sự cố: rút từ Quỹ Phòng hộ trước, thiếu thì lấy Quỹ Nhu cầu cá nhân rồi Quỹ Thiết yếu. Không cho âm.
function payIncident(inc) {
  let need = inc.amt; const fromD = Math.min(need, S.jars.D); S.jars.D -= fromD; need -= fromD; if (fromD) S.monthLog.push([inc.name, -fromD, 'D']);
  let short = need;
  ['G', 'E'].forEach(j => { const t = Math.min(need, S.jars[j]); if (t) { S.jars[j] -= t; need -= t; S.monthLog.push([inc.name + ' (bù)', -t, j]); } });
  { const t = Math.min(need, S.wallet); if (t) { S.wallet -= t; need -= t; S.monthLog.push([inc.name + ' (bù từ Ví)', -t, 'W']); } }
  if (need > 0) S.owe = (S.owe || 0) + need; // vẫn thiếu: ghi nợ, trừ vào chu cấp tháng sau thay vì để khoản tiền biến mất
  log('su_co', { id: inc.id, amt: inc.amt, short, no: need });
  return { short };
}
// Sang tháng mới: chu cấp vào Ví dạng chưa chia; trọ + điện nước trả từ Quỹ Thiết yếu khi chia
function newMonth(first) {
  // Tháng trước chưa chia tiền: chi phí cố định và sự cố của tháng đó vẫn phải trả, trừ thẳng từ Ví (không được "trốn" tiền nhà).
  const carried = [];
  if (!first && S.billsDue) { billsList().forEach(([n, v]) => carried.push([n + ` tháng ${S.month} (trả muộn)`, v])); S.billsDue = false; }
  if (!first && S.incident) { carried.push([S.incident.name + ` (tháng ${S.month}, trả muộn)`, S.incident.amt]); S.incident = null; }
  if (S.owe > 0) { carried.push(['Khoản sự cố còn thiếu', S.owe]); S.owe = 0; }
  S.month++; S.monthPlays = 0; S.monthIds = []; S.hocM = 0; S.monthLog = [];
  S.incident = !first && Math.random() < M.incidentChance ? D.incidents[Math.floor(Math.random() * D.incidents.length)] : null;
  earn(M.allowance, 'Chu cấp tháng ' + S.month); S.billsDue = true; if (!first) petTick(3);
  let carriedSum = 0; carried.forEach(([n, v]) => { const t = Math.min(v, S.wallet); S.wallet -= t; carriedSum += t; S.monthLog.push([n, -t, 'W']); if (v > t) S.owe = (S.owe || 0) + v - t; });
  if (carried.length) log('tra_muon', { n: carried.length, amt: carriedSum });
  log('thang_moi', { month: S.month, total: total() }); save(); hud(); sfx.coin(); if (first) return;
  modal(shead('Tháng ' + S.month + ': nhận ' + vnd(M.allowance), first ? 'Chào mừng lên phố!' : 'Chu cấp tháng mới') + `<div style="display:grid;grid-template-columns:100px minmax(0,1fr);gap:12px;align-items:center"><div>${mochi({ mood: 'happy', size: 100 })}</div><div>${carriedSum ? `<p class="incbox"><b>Tháng trước chưa chia tiền</b> nên tiền nhà, điện nước${carried.length > 3 ? ' và sự cố' : ''} của tháng đó (${vnd(carriedSum)}) đã bị trừ thẳng vào Ví. Nhớ chia tiền mỗi tháng nhé.</p>` : ''}<p style="margin:0 0 8px">Tiền đã vào Ví ở dạng <b>chưa chia</b>. Hãy chia vào 3 quỹ: Quỹ Thiết yếu sẽ trả ngay chi phí cố định (nhà, điện nước, ăn uống) <b>${vnd(BILLS())}</b>.</p>${S.incident ? `<p class="incbox"><b>Sự cố:</b> ${esc(S.incident.name)}. Cần <b>${vnd(S.incident.amt)}</b> từ Quỹ Phòng hộ, nhớ chia đủ.</p>` : ''}<div style="display:flex;gap:4px;max-width:260px">${JARS.map(J => `<div style="flex:1">${window.HOME.jar(J.id, 0, 70)}</div>`).join('')}</div></div></div>
   <p class="muted small">${first ? 'Trạm 2 của Level 1 sẽ hướng dẫn bạn chia lần đầu và chấm sao. ' : ''}Qua ít nhất ${M.minPlays} trạm khác nhau (mỗi trạm từ 1 sao) trong tháng để nhận chu cấp tháng sau.</p><div class="rowb"><button class="btn" id="nmlater">Để sau</button><button class="btn go" id="nmok">${first ? 'Học chia 3 quỹ ngay' : 'Mở Ví chia tiền'}</button></div>`, () => { });
  $('nmlater').onclick = () => { closeModal(); show(view, true); };
  $('nmok').onclick = () => { closeModal(); if (first) openGame('can_3_hu'); else show('vi'); };
}
function renderVi() {
  $('vjars').innerHTML = JARS.map(J => `<div class="jcard"><div class="jsvg">${window.HOME.jar(J.id, S.jars[J.id] / (M.allowance * J.pct / 100 * 1.4), 120)}</div><b>${J.name}</b><b class="amt">${vnd(S.jars[J.id])}</b><small>${esc(J.use)}</small></div>`).join('');
  $('vjars').hidden = S.wallet > 0; // đang chia thì không hiện 2 bộ hũ
  if (S.wallet > 0) jarSplit($('vsplit'), r => { toast(r.practice ? 'Đã luyện tập.' : 'Đã chia tiền vào 3 quỹ!'); renderVi(); }, false);
  else $('vsplit').innerHTML = `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">${GM.coin(36)}<div><b>Tiền chưa chia: 0đ</b><div class="muted small">Mọi khoản đã nằm trong quỹ. Chu cấp tháng sau sẽ vào đây để bạn chia.</div></div></div>`;
  let from = 'G', to = 'E';
  const mv = () => { $('vmove').innerHTML = `<div style="display:grid;gap:8px"><label class="small" style="font-weight:800">Từ hũ <select id="mf" style="min-height:44px;border-radius:12px;border:2px solid var(--line);padding:0 8px;font-weight:700">${JARS.map(J => `<option value="${J.id}" ${J.id === from ? 'selected' : ''}>${J.name} (${vnd(S.jars[J.id])})</option>`).join('')}</select></label><label class="small" style="font-weight:800">Sang hũ <select id="mt" style="min-height:44px;border-radius:12px;border:2px solid var(--line);padding:0 8px;font-weight:700">${JARS.map(J => `<option value="${J.id}" ${J.id === to ? 'selected' : ''}>${J.name}</option>`).join('')}</select></label><div style="display:flex;gap:8px;flex-wrap:wrap">${[50000, 100000, 500000].map(v => `<button class="btn" data-mv="${v}">Chuyển ${vnd(v)}</button>`).join('')}</div></div>`;
    if (from === 'D') $('vmove').insertAdjacentHTML('beforeend', `<p class="small" style="margin:8px 0 0;color:var(--danger)">Rút từ Quỹ Phòng hộ mất phí ${Math.round(M.moveFeeD * 100)}% (phí phá quỹ). Quỹ này chỉ dành cho sự cố.</p>`);
    $('mf').onchange = e => { from = e.target.value; mv(); }; $('mt').onchange = e => { to = e.target.value; mv(); };
    $('vmove').querySelectorAll('[data-mv]').forEach(b => b.onclick = () => { const v = +b.dataset.mv; if (from === to) { toast('Chọn hai hũ khác nhau nhé.'); return; } if (S.jars[from] < v) { sfx.bad(); toast(jarOf(from).name + ' không đủ tiền.'); return; } const fee = from === 'D' ? Math.round(v * M.moveFeeD) : 0; S.jars[from] -= v; S.jars[to] += v - fee; S.monthLog.push([`Chuyển ${jarOf(from).short} → ${jarOf(to).short}${fee ? ' (phí phá quỹ ' + vnd(fee) + ')' : ''}`, -v, from]); if (fee) toast('Rút Quỹ Phòng hộ mất phí ' + vnd(fee) + '. Chỉ nên rút khi có sự cố.'); log('chuyen_hu', { from, to, v }); sfx.coin(); save(); hud(); renderVi(); }); };
  mv();
  $('vmon').textContent = S.month;
  $('vlog').innerHTML = S.monthLog.length ? S.monthLog.slice().reverse().map(([n, v, j]) => `<tr><td><span class="jt" style="background:${JC[j || 'W']}33">${j && j !== 'W' ? jarOf(j).short : 'Ví'}</span></td><td>${esc(n)}</td><td style="text-align:right;white-space:nowrap;color:${v < 0 ? 'var(--danger)' : '#2f6a47'}">${v ? (v > 0 ? '+' : '') + vnd(v) : ''}</td></tr>`).join('') : '<tr><td class="muted">Chưa có giao dịch.</td></tr>';
}

// ---------- Nuôi Mochi ----------
const clamp = v => Math.max(0, Math.min(100, Math.round(v)));
// Mỗi trạm học = vài giờ trôi qua. Mochi không bao giờ chết: chỉ đói, khát, mệt, buồn hoặc ốm và cần được chăm.
function petFix(p) { ['no', 'nuoc', 'vs', 'nang', 'vui', 'sach'].forEach(k => { if (p[k] == null) p[k] = 75; }); if (p.hp == null) p.hp = 100; return p; }
function petTick(n = 1) { const p = petFix(S.pet); for (let k = 0; k < n; k++) { p.no = clamp(p.no - 12); p.nuoc = clamp(p.nuoc - 15); p.vs = clamp(p.vs - 14); p.nang = clamp(p.nang - 8); p.vui = clamp(p.vui - 8); p.sach = clamp(p.sach - 7); p.hp = Math.max(20, clamp(p.no < 20 || p.nuoc < 20 || p.vs < 15 || p.sach < 20 ? p.hp - 12 : p.hp + 4)); } p.t = Date.now(); }
function petMood() { const p = S.pet; return p.hp < 45 ? 'grey' : p.nang < 20 ? 'sleep' : p.no < 25 || p.nuoc < 25 || p.sach < 25 ? 'sad' : p.vs < 20 ? 'shock' : p.vui < 25 ? 'grey' : Math.min(p.no, p.nuoc, p.vui, p.sach, p.vs) > 70 ? 'happy' : 'idle'; }
function petSay() { const p = S.pet; return p.hp < 45 ? 'Mochi mệt và ốm rồi, đưa đi khám thú y nhé.' : p.no < 25 ? 'Mochi đói meo, cho ăn đi Sen ơi!' : p.nuoc < 25 ? 'Khát nước quá!' : p.vs < 20 ? 'Mochi cần đi vệ sinh gấp!' : p.nang < 20 ? 'Buồn ngủ quá...' : p.sach < 25 ? 'Lông bết hết rồi, tắm cho Mochi nhé.' : p.vui < 25 ? 'Mochi buồn chán, dắt đi chơi một chút.' : Math.min(p.no, p.nuoc, p.vui, p.sach) > 80 ? 'Mochi rất hạnh phúc!' : 'Mochi đang ổn.'; }
const petNeeds = () => { const p = S.pet; return Math.min(p.no, p.nuoc, p.vs, p.nang, p.vui, p.sach) < 30 || p.hp < 45; };
// ---------- Cài đặt nhỏ (âm thanh, chuyển động) ----------
const PREF_KEY = 'bestsen_prefs';
const PREF = (() => { try { return Object.assign({ sound: true, motion: !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) }, JSON.parse(localStorage.getItem(PREF_KEY) || '{}')); } catch (e) { return { sound: true, motion: true }; } })();
function savePref() { try { localStorage.setItem(PREF_KEY, JSON.stringify(PREF)); } catch (e) { } document.documentElement.classList.toggle('still', !PREF.motion); }
const SET_ICON = {
  sound: on => `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#ffd34d" stroke="#5a3a2e" stroke-width="1.8" stroke-linejoin="round"/>${on ? '<path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" fill="none" stroke="#5a3a2e" stroke-width="1.8" stroke-linecap="round"/>' : '<path d="M16 9l5 6M21 9l-5 6" stroke="#b5473f" stroke-width="2" stroke-linecap="round"/>'}</svg>`,
  motion: on => `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="${on ? '#ff9fb2' : '#e0d6cc'}" stroke="#5a3a2e" stroke-width="1.8" stroke-linejoin="round"/>${on ? '<circle cx="19" cy="18" r="2" fill="#9ad8ff" stroke="#5a3a2e" stroke-width="1.4"/>' : '<path d="M4 20L20 4" stroke="#b5473f" stroke-width="2" stroke-linecap="round"/>'}</svg>`,
};
function renderSettings() {
  document.documentElement.classList.toggle('still', !PREF.motion);
  [['sSound', 'sound', 'Âm thanh'], ['sMotion', 'motion', 'Chuyển động']].forEach(([id, k, n]) => { const b = $(id); if (!b) return; b.innerHTML = SET_ICON[k](PREF[k]) + `<span>${n}: ${PREF[k] ? 'bật' : 'tắt'}</span>`; b.setAttribute('aria-pressed', PREF[k]); b.onclick = () => { PREF[k] = !PREF[k]; savePref(); renderSettings(); if (k === 'sound' && PREF.sound) { audio(); sfx.tap(); } }; });
}

// ---------- Phòng 2.5D + Mochi biết đi ----------
const wait = ms => new Promise(r => setTimeout(r, ms));
// Dựng phòng isometric vào box, có Mochi là nút HTML đứng trên sàn. Trả về bộ điều khiển.
function isoStage(box, o = {}) {
  if (box._stage) box._stage.kill();
  let dead = false;
  const kind = S.home || 'nho', st = { bowl: false, water: S.water !== false, litter: S.litter || 0, night: !!o.night, door: false };
  let R, L, cur = o.start || 'center', z = 0;
  const draw = () => { const r = ISO.room(kind, S.placed, S.isoPos || {}, st); R = r.R; L = r.L; const old = box.querySelector('svg.isoroom'); if (old) old.outerHTML = r.svg; else box.insertAdjacentHTML('afterbegin', r.svg); };
  box.innerHTML = ''; box.classList.add('iso'); draw();
  const cat = document.createElement('button'); cat.className = 'icat'; cat.type = 'button'; cat.setAttribute('aria-label', o.label || 'Vuốt ve Mochi');
  cat.innerHTML = `<span class="icat-sh"></span><span class="icat-in">${mochi({ mood: o.mood || petMood(), size: 200 })}</span><span class="icat-pose" hidden></span>`;
  let poseT = null, poseName = '';
  const poseIn = cat.querySelector('.icat-pose'), front = cat.querySelector('.icat-in');
  const poseStart = p => { clearInterval(poseT); poseName = p; let f = 0; poseIn.innerHTML = CATPOSE.svg(p, 0); poseIn.hidden = false; front.hidden = true; if (PREF.motion) poseT = setInterval(() => { f++; poseIn.innerHTML = CATPOSE.svg(p, f); }, CATPOSE.ms[p]); };
  const poseStop = () => { clearInterval(poseT); poseT = null; poseName = ''; poseIn.hidden = true; front.hidden = false; };
  const need = document.createElement('button'); need.className = 'needb'; need.type = 'button'; need.hidden = true; box.appendChild(need);
  box.appendChild(cat);
  const say = document.createElement('div'); say.className = 'say'; say.setAttribute('aria-live', 'polite'); box.appendChild(say);
  const place = (k, instant) => { const a = L.A[k] || L.A.center, [x, y] = ISO.pct(R, a[0], a[1], a[2] || 0); need.style.left = x + '%'; need.style.top = `calc(${y}% - ${Math.round((cat.offsetHeight || 140) * .95)}px)`; if (instant) cat.style.transition = 'none'; cat.style.left = x + '%'; cat.style.top = y + '%'; cat.style.width = (2.8 * R.T / R.vbW * 100) + '%'; cat.style.zIndex = Math.round((a[0] + a[1]) * 10) + 5; if (instant) { cat.offsetWidth; cat.style.transition = ''; } };
  place(cur, true);
  const api = {
    box, cat, say, st, get L() { return L; }, get R() { return R; },
    redraw: () => { if (!dead) draw(); },
    kill() { dead = true; clearInterval(poseT); },
    get dead() { return dead; },
    mood(m) { if (dead) return; cat.querySelector('.icat-in').innerHTML = mochi({ mood: m, size: 200 }); },
    talk(t) { if (dead) return; say.textContent = t; say.hidden = !t; },
    async go(k) { if (dead || k === cur) return; const a = L.A[cur] || L.A.center, b = L.A[k] || L.A.center; need.hidden = true; cat.classList.toggle('flip', b[0] - b[1] < a[0] - a[1]); poseStart('walk'); place(k); cur = k; sfx.tap(); await wait(PREF.motion ? 950 : 50); poseStop(); },
    async act(p, ms) { if (dead) return; cat.classList.toggle('headfirst', p === 'eat' || p === 'drink'); poseStart(p); await wait(PREF.motion ? ms : Math.min(ms, 700)); poseStop(); cat.classList.remove('headfirst'); },
    float(t, c = '#2f7a4a') { if (dead) return; const a = L.A[cur] || L.A.center, [x, y] = ISO.pct(R, a[0], a[1], a[2] || 0); const e = document.createElement('div'); e.className = 'fdelta'; e.style.left = x + '%'; e.style.top = (y - 16) + '%'; e.style.color = c; e.textContent = t; box.appendChild(e); setTimeout(() => e.remove(), 1500); },
    needs(fn) { const k = topNeed(); if (!k) { need.hidden = true; return; } need.hidden = false; place(cur, true); need.innerHTML = window.HOME.stat(k, 30); need.setAttribute('aria-label', 'Mochi đang cần: ' + NEED_TXT[k] + '. Chạm để làm ngay'); need.onclick = () => fn(k); },
    async anim(cls, ms) { if (dead) return; const p = { 'a-eat': 'eat', 'a-drink': 'drink', 'a-poop': 'poop', 'a-sleep': 'sleep', 'a-study': 'study', 'a-bath': 'bath' }[cls]; if (p) return api.act(p, ms); cat.classList.add(cls); await wait(PREF.motion ? ms : Math.min(ms, 600)); cat.classList.remove(cls); },
    prop(html, k, dx = 0, dy = 0, ms = 1800, cls = '') { if (dead) return null; const a = L.A[k] || L.A.center, [x, y] = ISO.pct(R, a[0], a[1], a[2] || 0); const p = document.createElement('div'); p.className = 'iprop ' + cls; p.style.left = (x + dx) + '%'; p.style.top = (y + dy) + '%'; p.innerHTML = html; box.appendChild(p); setTimeout(() => p.remove(), ms); return p; },
    get at() { return cur; },
  };
  api.talk(o.say || '');
  box._stage = api;
  return api;
}

// ---------- Nuôi Mochi ----------
const NEED_TXT = { no: 'ăn', nuoc: 'uống nước', vs: 'đi vệ sinh', nang: 'ngủ', vui: 'đi chơi', sach: 'tắm', hp: 'khám thú y' }, NEED_ACT = { no: 'an', nuoc: 'uong', vs: 'vs', nang: 'ngu', vui: 'choi', sach: 'tam', hp: 'vet' };
function topNeed() { const p = S.pet; if (p.hp < 45) return 'hp'; const ks = ['no', 'nuoc', 'vs', 'nang', 'vui', 'sach'].filter(k => p[k] < 35).sort((a, b) => p[a] - p[b]); return ks[0] || null; }
const PSTAT = [['no', 'Bụng no', 'm-no'], ['nuoc', 'Nước uống', 'm-nuoc'], ['vs', 'Vệ sinh', 'm-vs'], ['nang', 'Năng lượng', 'm-nang'], ['vui', 'Vui vẻ', 'm-vui'], ['sach', 'Sạch sẽ', 'm-sach'], ['hp', 'Sức khỏe', 'm-hp']];
const GCOL = { no: '#ff9f4d', nuoc: '#4fb3ea', vs: '#c49a62', nang: '#f2bd2b', vui: '#ff7fa6', sach: '#6cc6e8', hp: '#4fae6a' };
const gauges = (p, s = 26) => `<div class="gauges">${PSTAT.map(([k, n]) => `<div class="gauge ${p[k] < 30 ? 'low' : ''}" role="meter" aria-label="${n}" aria-valuenow="${p[k]}" aria-valuemin="0" aria-valuemax="100" style="--v:${p[k]};--c:${p[k] < 30 ? '#c23f2c' : GCOL[k]}"><div class="gring"><span>${window.HOME.stat(k, s)}</span></div><b>${p[k]}</b><small>${n}</small></div>`).join('')}</div>`;
const statRows = (p, s = 24) => PSTAT.map(([k, n, c]) => `<div class="pstat" role="meter" aria-label="${n}" aria-valuenow="${p[k]}" aria-valuemin="0" aria-valuemax="100">${window.HOME.stat(k, s)}<span>${n}</span><span class="pbar2"><i class="${c} ${p[k] < 30 ? 'low' : ''}" style="width:${p[k]}%"></i></span><span style="text-align:right">${p[k]}</span></div>`).join('');
const TUT_PET = [['an', 'Cho Mochi ăn'], ['uong', 'Cho Mochi uống nước'], ['vs', 'Đưa Mochi đi vệ sinh']];
let petBusy = false, stage = null;
function tutMark(k) {
  if (S.tut !== 'pet') return; S.tutDone = S.tutDone || []; if (!S.tutDone.includes(k)) S.tutDone.push(k); save(); renderQuestBtn();
  if (TUT_PET.every(([x]) => S.tutDone.includes(x))) { S.tut = 'done'; log('xong_huong_dan', {}); save(); setTimeout(() => { modal(shead('Bạn đã biết nuôi Mochi!', 'Xong hướng dẫn') + `<div style="display:grid;justify-items:center;gap:8px;text-align:center"><div style="width:140px">${mochi({ mood: 'love', size: 140 })}</div><p>Các nút tròn dưới phòng cho biết Mochi đang ổn tới đâu. Viền đỏ là Mochi đang cần bạn. Chỉ số giảm dần khi bạn học bài, nhớ ghé thăm Mochi nhé.</p></div><div class="rowb"><button class="btn go" id="tutok">Vào Nhà của Mochi</button></div>`); GM.confetti($('sheet'), 30); $('tutok').onclick = () => { closeModal(); show('home'); }; }, 900); }
}
async function busyRun(f) { if (petBusy) { toast('Mochi đang bận, chờ một chút nhé.'); return; } petBusy = true; try { await f(stage); } finally { petBusy = false; save(); hud(); refreshPet(); } }
function doPet() { if (petBusy || !stage) return; S.pet.vui = clamp(S.pet.vui + 3); S.pets++; sfx.meow(); stage.mood('love'); stage.float('+3 vui', '#c0267a'); hearts(stage.box); save(); setTimeout(() => stage && stage.mood(petMood()), 1100); }
function feed(id) {
  const f = D.food.find(x => x.id === id) || D.food.find(x => S.pantry[x.id] > 0);
  if (!f || !(S.pantry[f.id] > 0)) { sfx.bad(); toast('Tủ thức ăn trống. Mua đồ ăn ở Cửa hàng (Quỹ Thiết yếu) nhé.'); return; }
  if (S.pet.no >= 95) { sfx.bad(); stage && stage.talk('Mochi no căng rồi, để dành lần sau cho đỡ phí!'); return; }
  busyRun(async sg => { S.pantry[f.id]--; log('cho_an', { id: f.id }); sg.talk('Măm măm...'); await sg.go('bowl'); sg.st.bowl = true; sg.redraw(); sg.mood('happy'); await sg.anim('a-eat', 1800); sg.st.bowl = false; sg.redraw(); S.pet.no = clamp(S.pet.no + f.no); S.pet.vui = clamp(S.pet.vui + f.vui); sg.float('+' + f.no + ' no'); sfx.good(); tutMark('an'); sg.talk('Ngon quá!'); await sg.go('center'); });
}
const ACT = {
  an: () => feed(),
  uong: () => busyRun(async sg => { sg.talk('Mochi đi uống nước...'); await sg.go('water'); sg.mood('happy'); for (let k = 0; k < 3; k++) sg.prop('<i class="ripple"></i>', 'water', 0, 0, 1200); await sg.anim('a-drink', 1600); S.pet.nuoc = 100; sg.float('Nước đầy!', '#1f6fa3'); log('uong', {}); sfx.good(); tutMark('uong'); sg.talk('Đủ nước rồi!'); await sg.go('center'); }),
  vs: () => {
    if ((S.litter || 0) >= 3) { sfx.bad(); stage.talk('Khay cát bẩn quá, Mochi không chịu vào! Dọn khay cát trước nhé.'); return; }
    busyRun(async sg => { sg.talk('Mochi đi vệ sinh...'); await sg.go('litter'); sg.mood('shock'); await sg.anim('a-poop', 1600); for (let k = 0; k < 4; k++) sg.prop('<i class="sand"></i>', 'litter', (k - 1.5) * 1.6, -2, 900); S.litter = (S.litter || 0) + 1; sg.st.litter = S.litter; sg.redraw(); S.pet.vs = 100; sg.float('Nhẹ người!', '#7a5a2a'); log('ve_sinh', {}); sg.mood('happy'); tutMark('vs'); sg.talk(S.litter >= 2 ? 'Nhẹ cả người! Khay cát sắp đầy, nhớ dọn nhé.' : 'Nhẹ cả người!'); await sg.go('center'); });
  },
  don: () => { if (!S.litter) { toast('Khay cát đang sạch.'); return; } if (!(S.pantry.cat_vs > 0)) { sfx.bad(); toast('Hết cát vệ sinh. Mua ở Cửa hàng (Quỹ Thiết yếu) nhé.'); return; } S.pantry.cat_vs--; S.litter = 0; S.pet.sach = clamp(S.pet.sach + 5); log('don_cat', {}); sfx.good(); toast('Đã thay cát mới, khay sạch thơm!'); if (stage) { stage.st.litter = 0; stage.redraw(); } save(); refreshPet(); },
  ngu: () => busyRun(async sg => { sg.talk('Mochi buồn ngủ rồi...'); await sg.go('bed'); sg.st.night = true; sg.redraw(); sg.mood('sleep'); for (let k = 0; k < 3; k++) setTimeout(() => sg.prop('<b class="zz">z</b>', 'bed', 2 + k, -12, 1600), k * 500); await sg.anim('a-sleep', 2600); sg.st.night = false; sg.redraw(); S.pet.nang = 100; S.pet.no = clamp(S.pet.no - 4); sg.float('Năng lượng đầy!', '#9a6a00'); log('ngu', {}); sg.mood('happy'); tutMark('ngu'); sg.talk('Ngủ một giấc thật đã!'); await sg.go('center'); }),
  choi: () => {
    if (S.pet.nang < 25) { sfx.bad(); stage.talk('Mochi mệt quá, cho Mochi ngủ trước đã.'); return; }
    busyRun(async sg => { sg.talk('Mochi đi dạo công viên!'); await sg.go('door'); sg.st.door = true; sg.redraw(); sg.cat.classList.add('gone'); sfx.whoosh(); await wait(PREF.motion ? 2200 : 400); sg.cat.classList.remove('gone'); sg.st.door = false; sg.redraw(); await sg.act('happy', 1200); sg.float('+25 vui', '#c0267a'); sg.mood('love'); S.pet.vui = clamp(S.pet.vui + 25); S.pet.nang = clamp(S.pet.nang - 22); S.pet.sach = clamp(S.pet.sach - 15); S.pet.no = clamp(S.pet.no - 10); log('di_choi', {}); tutMark('choi'); sg.talk('Về rồi! Vui quá, nhưng hơi lấm lem.'); await sg.go('center'); });
  },
  hoc: () => {
    if (S.pet.nang < 20) { sfx.bad(); stage.talk('Buồn ngủ quá, học không vô đâu. Ngủ một chút đã!'); return; }
    const all = ORDER.flatMap(id => D.handbook[id].tips.map(t => [id, t])), [tid, tip] = all[Math.floor(Math.random() * all.length)];
    busyRun(async sg => { sg.talk('Cùng ôn một mẹo trong Cẩm nang...'); await sg.go('desk'); sg.mood('idle'); sg.prop(`<svg viewBox="0 0 40 30" width="100%" aria-hidden="true"><path d="M2 6 Q11 2 20 6 Q29 2 38 6 V27 Q29 23 20 27 Q11 23 2 27Z" fill="#fff" stroke="#5a3a2e" stroke-width="2"/><path d="M20 6 V27" stroke="#5a3a2e" stroke-width="1.6"/><path d="M6 11 h10 M6 15 h9 M24 11 h10 M24 15 h8" stroke="#f2a64a" stroke-width="1.6"/></svg>`, 'desk', 0, -3, 2600, 'book'); await sg.anim('a-study', 2400); const gotXp = (S.hocM || 0) < 3; if (gotXp) { S.xp += 5; S.hocM = (S.hocM || 0) + 1; } sg.float(gotXp ? '+5 XP' : 'Ôn bài', '#7a3fb0'); S.pet.nang = clamp(S.pet.nang - 12); S.pet.vui = clamp(S.pet.vui - 3); log('hoc_bai', { id: tid }); tutMark('hoc'); sg.mood('happy'); await sg.go('center'); modal(shead('Mochi vừa học được', D.games[tid].name) + `<p style="font-size:18px">${esc(tip)}</p><p class="muted small">${gotXp ? '+5 XP.' : 'Tháng này đã nhận đủ XP từ Học bài, nhưng ôn lại vẫn có ích!'} Xem thêm trong Cẩm nang hoặc chơi trạm này để nhớ lâu.</p><div class="rowb"><button class="btn" id="hk1">Đóng</button><button class="btn go" id="hk2">Chơi trạm này</button></div>`); $('hk1').onclick = closeModal; $('hk2').onclick = () => { closeModal(); openGame(tid); }; });
  },
  tam: () => { if (!(S.pantry.sua_tam > 0)) { sfx.bad(); toast('Hết sữa tắm. Mua ở Cửa hàng (Quỹ Thiết yếu) nhé.'); return; } busyRun(async sg => { S.pantry.sua_tam--; sg.talk('Tắm sạch thơm tho!'); sg.mood('shock'); for (let k = 0; k < 8; k++) sg.prop('<i class="bub"></i>', sg.at, (k - 4) * 1.5, -8 - (k % 3) * 4, 1500); await sg.anim('a-bath', 1500); S.pet.sach = 100; sg.float('Sạch thơm!', '#1f6fa3'); S.pet.vui = clamp(S.pet.vui - 4); log('tam', {}); sg.mood('happy'); }); },
  vet: () => { if (S.pet.hp >= 95) { toast('Mochi đang khỏe, chưa cần đi khám.'); return; } payWith(M.vet, 'D', 'Khám thú y cho Mochi', () => { S.pet.hp = 100; log('thu_y', {}); toast('Đã khám thú y. Mochi khỏe lại rồi!'); save(); refreshPet(); }); },
};
function hearts(box) { for (let k = 0; k < 3; k++) { const h = document.createElement('div'); h.className = 'hearts'; h.style.cssText = `left:${48 + (k - 1) * 6}%;top:30%;animation:fly 1.2s ${k * .15}s forwards`; h.innerHTML = `<svg width="30" height="30" viewBox="-12 -6 24 22">${A.heart(0, 0, 10)}</svg>`; box.appendChild(h); setTimeout(() => h.remove(), 1600); } }
function sparkle(box) { for (let k = 0; k < 6; k++) { const s = document.createElement('div'); s.className = 'sparkle'; s.style.cssText = `left:${38 + Math.cos(k) * 16 + 10}%;top:${30 + Math.sin(k * 2) * 20}%;animation-delay:${k * .06}s`; s.innerHTML = GM.star(22); box.appendChild(s); setTimeout(() => s.remove(), 1300); } }
// Chợ đồ cho Mochi (dùng ở Cửa hàng)
const allItems = () => D.food.concat(D.care);
function renderPetMarket(box) {
  box.innerHTML = `<div class="mgrid">${allItems().map(f => { const owned = f.keep && S.tools.includes(f.id), cnt = S.pantry[f.id] || 0; return `<div class="mitem">${window.HOME.item(f.id, 56)}<b>${esc(f.name)}</b><small>${esc(f.note)}${f.no ? ` · no +${f.no}` : ''}${!f.keep ? ` · đang có ${cnt}` : ''}</small><small style="color:${JINK[f.jar]};font-weight:800">${jarOf(f.jar).name}</small>${owned ? '<span class="chip">Đã có</span>' : `<button class="btn go" data-buy="${f.id}">${GM.coin(18)} ${vnd(f.price)}</button>`}</div>`; }).join('')}</div>`;
  box.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => { const f = allItems().find(x => x.id === b.dataset.buy); payWith(f.price, f.jar, 'Mua ' + f.name, () => { if (f.keep) S.tools.push(f.id); else S.pantry[f.id] = (S.pantry[f.id] || 0) + 1; save(); toast('Đã mua ' + f.name); if (S.tut === 'shop' && D.food.some(x => x.id === f.id)) { S.tut = 'pet'; S.tutDone = []; save(); } hud(); renderShop(); }); });
}

// ---------- Phòng thay đồ: bục xoay 3D ----------
const SLOT = { head: 'Mũ', face: 'Kính', neck: 'Khăn & áo' };
let closetF = 'all';
const thumb = (slot, id, s = 76) => A.cat({ mood: 'happy', wear: { [slot]: id }, size: s }).replace('viewBox="0 0 120 124"', 'viewBox="16 -6 88 76"');
function renderDress() {
  $('dbox').innerHTML = `<div class="studio"><div class="spotl"></div><svg class="rack" viewBox="0 0 120 150" aria-hidden="true"><path d="M10 146 V18 M110 146 V18" stroke="#b77d4a" stroke-width="7" stroke-linecap="round"/><path d="M4 18 H116" stroke="#c98f5a" stroke-width="8" stroke-linecap="round"/><path d="M2 146 h22 M96 146 h22" stroke="#b77d4a" stroke-width="7" stroke-linecap="round"/>${['#ff9fb2', '#8fcaf5', '#ffd34d', '#9fe0c0', '#c7b4f5'].map((c, k) => `<g transform="translate(${20 + k * 20} 18)"><path d="M0 0 v6 M-9 14 l9 -8 l9 8" fill="none" stroke="#5a3a2e" stroke-width="2"/><path d="M-11 14 h22 l3 ${44 + (k % 2) * 10} h-28z" fill="${c}" stroke="#5a3a2e" stroke-width="2" stroke-linejoin="round"/><path d="M-11 14 h22 l3 8 h-28z" fill="#fff" opacity=".35"/></g>`).join('')}</svg><svg class="mirror" viewBox="0 0 80 160" aria-hidden="true"><path d="M26 150 l-10 8 M54 150 l10 8" stroke="#b77d4a" stroke-width="5" stroke-linecap="round"/><ellipse cx="40" cy="74" rx="32" ry="70" fill="#ffd34d" stroke="#5a3a2e" stroke-width="3"/><ellipse cx="40" cy="74" rx="24" ry="61" fill="#e6f6ff" stroke="#5a3a2e" stroke-width="2.4"/><path d="M27 36 q-6 30 0 58" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg><div class="podium"><i class="pd-top"></i><i class="pd-side"></i></div><div class="scat" id="dcat">${mochi({ mood: 'happy', size: 240 })}</div></div>`;
  $('wslots').innerHTML = Object.entries(SLOT).map(([k, n]) => { const id = S.wear[k], it = id && D.shop.find(x => x.id === id); return `<div class="wslot ${it ? 'on' : ''}"><span>${n}</span><div class="wthumb">${it ? thumb(k, id) : thumb(k, null)}</div><span class="small">${it ? esc(it.name) : 'Trống'}</span>${it ? `<button class="btn" data-off="${k}" style="min-height:44px;padding:2px 10px;font-size:13px">Cởi ra</button>` : ''}</div>`; }).join('');
  $('wslots').querySelectorAll('[data-off]').forEach(b => b.onclick = () => { S.wear[b.dataset.off] = null; sfx.tap(); save(); hud(); renderDress(); });
  $('ftabs').innerHTML = [['all', 'Tất cả']].concat(Object.entries(SLOT)).map(([k, n]) => `<button aria-pressed="${closetF === k}" data-f="${k}">${n}</button>`).join('');
  $('ftabs').querySelectorAll('[data-f]').forEach(b => b.onclick = () => { closetF = b.dataset.f; renderDress(); });
  const dd = makeDnd(), list = D.shop.filter(i => i.slot !== 'room' && (closetF === 'all' || i.slot === closetF));
  $('closet').innerHTML = '';
  list.forEach(i => { const own = S.owned.includes(i.id), on = S.wear[i.slot] === i.id, b = document.createElement('button');
    b.className = 'citem ' + (on ? 'on' : own ? '' : 'no'); b.setAttribute('aria-label', `${i.name}${on ? ', đang mặc' : own ? '' : ', chưa có'}`);
    b.innerHTML = `<div class="wthumb">${thumb(i.slot, i.id)}</div>${esc(i.name)}<span class="tag">${on ? 'Đang mặc' : own ? SLOT[i.slot] : 'Chưa có · ' + vnd(i.price)}</span>`;
    if (own) { dd.item(b, i.id); b.classList.remove('tile'); b.addEventListener('click', () => setTimeout(() => { if (b.classList.contains('picked')) { dd.clear(); wear(i.id); } }, 0)); }
    else b.onclick = () => { toast('Món này mua ở Cửa hàng (Quỹ Nhu cầu cá nhân).'); show('shop'); };
    $('closet').appendChild(b); });
  dd.target($('dcat'), id => wear(id)); $('dcat').setAttribute('aria-label', 'Mochi: chọn một món đồ rồi nhấn vào đây để mặc');
  function wear(id) { const it = D.shop.find(x => x.id === id); S.wear[it.slot] = S.wear[it.slot] === id ? null : id; sfx.good(); log('mac', { id }); save(); hud(); renderDress(); const c = $('dcat'); c.innerHTML = mochi({ mood: 'love', size: 240 }); c.classList.add('spin'); sparkle($('dbox')); setTimeout(() => { const r = $('dcat'); if (r) { r.innerHTML = mochi({ mood: 'happy', size: 240 }); r.classList.remove('spin'); } }, 1000); }
}

// ---------- Trang trí phòng 2.5D: kéo đồ trên sàn theo ô ----------
function renderDecor() {
  const box = $('rbox'), kind = S.home || 'nho'; S.isoPos = S.isoPos || {};
  const st = isoStage(box, { night: S.night, mood: S.night ? 'sleep' : 'idle', start: 'center', label: 'Mochi' });
  st.cat.style.pointerEvents = 'none'; st.cat.tabIndex = -1;
  const svgPt = (e) => { const s = box.querySelector('svg.isoroom'), p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(s.getScreenCTM().inverse()); };
  const inBox = e => { const r = box.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
  const posOf = id => (S.isoPos[id] || ISO.DEFAULT_POS[kind][id] || [1, 1]);
  const redraw = (tmp) => { const save0 = S.isoPos; if (tmp) S.isoPos = tmp; st.redraw(); S.isoPos = save0; };
  box.onpointerdown = e => {
    const g = e.target.closest && e.target.closest('g.idec'); if (!g) return; e.preventDefault();
    const id = g.dataset.id, p0 = posOf(id), t0 = ISO.toTile(st.R, svgPt(e).x, svgPt(e).y), off = [t0[0] - p0[0], t0[1] - p0[1]]; let cand = p0, ok = true;
    box.classList.add('dragging'); try { box.setPointerCapture(e.pointerId); } catch (er) { }
    const unhook = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', cancel); box.classList.remove('dragging'); };
    const cancel = () => { unhook(); if (view === 'decor') renderDecor(); };
    const mv = ev => { const q = svgPt(ev), t = ISO.toTile(st.R, q.x, q.y), c = [Math.round(t[0] - off[0]), Math.round(t[1] - off[1])]; if (c[0] === cand[0] && c[1] === cand[1]) return; ok = ISO.fits(kind, id, c[0], c[1], S.isoPos, S.placed); if (ok) { cand = c; redraw({ ...S.isoPos, [id]: c }); } };
    const up = ev => { unhook(); if (view !== 'decor') return; if (!inBox(ev)) { S.placed = S.placed.filter(x => x !== id); toast('Đã cất vào kho.'); } else S.isoPos[id] = cand; sfx.tap(); log('trang_tri', { id }); save(); renderDecor(); };
    addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', cancel);
  };
  const firstFit = id => { const L = ISO.layout(kind); for (let y = 0; y < L.D; y++) for (let x = 0; x < L.W; x++) if (ISO.fits(kind, id, x, y, S.isoPos, S.placed)) return [x, y]; return null; };
  const put = (id, at) => { if (ISO.WALL.includes(id)) { S.placed.push(id); return true; } const d = ISO.DEFAULT_POS[kind][id]; let c = at && ISO.fits(kind, id, at[0], at[1], S.isoPos, S.placed) ? at : (S.isoPos[id] && ISO.fits(kind, id, ...S.isoPos[id], S.isoPos, S.placed) ? S.isoPos[id] : (ISO.fits(kind, id, d[0], d[1], S.isoPos, S.placed) ? d : firstFit(id))); if (!c) { toast('Phòng hết chỗ rồi, cất bớt đồ nhé.'); return false; } S.isoPos[id] = c; S.placed.push(id); return true; };
  $('dinv').innerHTML = '';
  D.shop.filter(i => i.slot === 'room' && (!i.lesson || S.owned.includes(i.id))).forEach(i => { const has = S.owned.includes(i.id), on = S.placed.includes(i.id), b = document.createElement('button');
    b.className = 'citem ' + (on ? 'on' : has ? '' : 'no'); b.setAttribute('aria-label', `${i.name}${on ? ', đang trong phòng, chạm để cất' : has ? ', chạm để đặt vào phòng' : ', chưa có'}`);
    b.innerHTML = `<div class="dthumb">${ISO.thumb(i.id)}</div>${esc(i.name)}<span class="tag">${on ? 'Trong phòng' : has ? (ISO.WALL.includes(i.id) ? 'Treo tường' : 'Kéo vào sàn') : 'Chưa có · ' + vnd(i.price)}</span>`;
    if (!has) b.onclick = () => { toast('Món này mua ở Cửa hàng (Quỹ Nhu cầu cá nhân).'); show('shop'); };
    else b.addEventListener('pointerdown', e => {
      e.preventDefault(); const sx = e.clientX, sy = e.clientY; let gh = null;
      const mv = ev => { if (!gh && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) { gh = document.createElement('div'); gh.className = 'dghost'; gh.innerHTML = b.querySelector('.dthumb').innerHTML; document.body.appendChild(gh); } if (gh) { gh.style.left = ev.clientX - 48 + 'px'; gh.style.top = ev.clientY - 32 + 'px'; } };
      const off = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', cancel); if (gh) gh.remove(); };
      const cancel = () => off();
      const up = ev => { off(); if (view !== 'decor') return;
        if (!gh) { if (on) S.placed = S.placed.filter(x => x !== i.id); else put(i.id); }
        else if (inBox(ev)) { const q = svgPt(ev), t = ISO.toTile(st.R, q.x, q.y), it = ISO.DECOR[i.id]; const at = it ? [Math.round(t[0] - it.fw / 2), Math.round(t[1] - it.fd / 2)] : null; if (on) { S.placed = S.placed.filter(x => x !== i.id); } put(i.id, at); }
        sfx.tap(); log('trang_tri', { id: i.id }); save(); renderDecor(); };
      addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', cancel);
    });
    b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (on) S.placed = S.placed.filter(x => x !== i.id); else put(i.id); save(); renderDecor(); } });
    $('dinv').appendChild(b); });
  $('dnight').textContent = S.night ? 'Bật đèn sáng' : 'Tắt đèn (buổi tối)';
  $('dnight').onclick = () => { S.night = !S.night; save(); renderDecor(); };
  $('dreset').onclick = () => { S.isoPos = {}; save(); renderDecor(); };
  $('dclear').onclick = () => { S.placed = []; save(); renderDecor(); };
}

function renderHnav() { document.querySelectorAll('.hnav').forEach(n => { const a = n.dataset.h; n.innerHTML = [['home', 'home', 'Nhà'], ['dress', 'dress', 'Thay đồ'], ['decor', 'decor', 'Trang trí']].map(([v, ic, t]) => `<button data-hv="${v}" aria-current="${v === a ? 'page' : 'false'}">${ic === 'home' ? A.icon.home(28) : window.HOME.nav(ic, 30)}${t}</button>`).join(''); n.querySelectorAll('[data-hv]').forEach(b => b.onclick = () => { sfx.tap(); show(b.dataset.hv); }); }); }
let dbRef = null, dbT = 0, dbHold = false;
// ?demo=1 và ?game=… là link xem thử: không ghi đè file lưu thật của người chơi
const EPHEMERAL = params.has('demo') || params.has('game');
function save() { if (!S || EPHEMERAL) return; S.savedAt = Date.now(); const js = JSON.stringify(S); try { localStorage.setItem(KEY, js); } catch (e) { } if (dbRef && !dbHold) { clearTimeout(dbT); dbT = setTimeout(() => dbRef.set({ save: js, savedAt: S.savedAt }).catch(() => { }), 1200); } }
function log(ev, d = {}) { if (!S) return; S.log.push({ t: Date.now(), ev, ...d }); if (S.log.length > 800) S.log.shift(); }
function level() { let i = 0; D.levels.forEach((l, k) => { if (S.xp >= l.xp) i = k; }); return i; }
const CH = D.chapters, chOf = id => CH.find(c => c.games.includes(id));
// Level mở khi Level trước qua hết trạm; trong một Level, trạm mở lần lượt
function levelOpen(ci) { return true; } // mọi chương mở tự do, Level chỉ là nhãn theo chương
function levelDone(ci) { return CH[ci].games.every(id => (S.stars[id] || 0) >= 1); }
function unlocked(id) { return true; }
function nextGame() { return ORDER.find(id => !(S.stars[id] >= 1)) || ORDER.find(id => (S.stars[id] || 0) < 3) || ORDER[0]; }

// ---------- giao diện chung ----------
function toast(m) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; $('toasts').appendChild(t); setTimeout(() => t.remove(), 4000); }
function mochi(opt = {}) { return A.cat({ ...opt, wear: { ...(S ? S.wear : {}), ...(opt.wear || {}) } }); }
function hud() {
  const lv = level(), L = D.levels, nx = L[lv + 1];
  $('tav').innerHTML = mochi({ mood: 'happy', size: 52 }); $('tlv').textContent = L[lv].name; $('trank').innerHTML = GM.rank(lv, 26); $('tgem').innerHTML = GM.gem(16);
  $('txp').style.width = (nx ? (S.xp - L[lv].xp) / (nx.xp - L[lv].xp) * 100 : 100) + '%';
  $('tfish').innerHTML = GM.coin(22) + vnd(total()) + (S.wallet > 0 ? '<span class="dot" title="Có tiền chưa chia"></span>' : ''); $('tfish').setAttribute('aria-label', `Ví 3 quỹ: ${vnd(total())}${S.wallet > 0 ? ', có ' + vnd(S.wallet) + ' chưa chia' : ''}`); { const rb = document.querySelector('#tabs button[data-v=home]'); if (rb) { let d = rb.querySelector('.dot'); if (petNeeds() && !d) { d = document.createElement('span'); d.className = 'dot'; rb.appendChild(d); } else if (!petNeeds() && d) d.remove(); } } $('tmonth').innerHTML = GM.calendar(S.month, 22) + 'Tháng ' + S.month; { const wd = weekNow().days.length; $('tstreak').innerHTML = `<span class="wkf" aria-hidden="true">${[0, 1, 2].map(k => GM.flame(16, k < wd)).join('')}</span>${Math.min(wd, 3)}/3 ngày`; $('tstreak').title = `Tuần này đã học ${wd} ngày (mục tiêu 3 ngày). Đã đạt ${S.weeksHit} tuần.`; $('tstreak').setAttribute('aria-label', $('tstreak').title); }
  $('sosi').innerHTML = A.icon.sos(18);
  renderQuestBtn();
}
let view = 'home', curLevel = 0;
const HASH = { home: 'nha', path: 'lo-trinh', room: 'nuoi-boss', dress: 'thay-do', decor: 'trang-tri', vi: 'vi', book: 'cam-nang', shop: 'cua-hang', ach: 'thanh-tuu' };
const FROM_HASH = Object.fromEntries(Object.entries(HASH).map(([k, v]) => [v, k]));
function parseHash(h) { const m = /^level-([1-9])$/.exec(h); if (m && +m[1] <= CH.length) return ['level', +m[1] - 1]; return FROM_HASH[h] ? [FROM_HASH[h]] : null; }
function show(v, fromHash, arg) {
  if (v === 'room') v = 'home'; // Nuôi Mochi đã gộp vào Nhà
  if (v === 'level') { if (arg != null) curLevel = arg; if (!levelOpen(curLevel)) { toast('Chương này chưa mở.'); v = 'path'; } }
  document.querySelectorAll('.iso').forEach(b => b._stage && b._stage.kill()); if (v !== 'home') clearInterval(wander);
  view = v; const hs = v === 'level' ? 'level-' + (curLevel + 1) : HASH[v];
  if (!fromHash && location.hash !== '#' + hs) { try { history.pushState(null, '', '#' + hs); } catch (e) { location.hash = hs; } }
  ['home', 'path', 'level', 'dress', 'decor', 'vi', 'book', 'shop', 'ach'].forEach(k => $('v-' + k).hidden = k !== v);
  const tab = v === 'level' ? 'path' : ['dress', 'decor', 'vi'].includes(v) ? 'home' : v; renderHnav();
  document.querySelectorAll('#tabs button[data-v]').forEach(b => b.setAttribute('aria-current', b.dataset.v === tab ? 'page' : 'false'));
  ({ home: renderHome, path: renderPath, level: renderLevel, dress: renderDress, decor: renderDecor, vi: renderVi, book: renderBook, shop: renderShop, ach: renderAch })[v](); scrollTo(0, 0); { const ps = document.querySelector('.pscroll'); if (ps) ps.scrollTop = 0; }
}
const rerender = () => show(view, true);
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => { sfx.tap(); show(b.dataset.v); });
$('tfish').onclick = () => { sfx.tap(); openWallet(); };
$('tquest').onclick = () => { sfx.tap(); openQuests(); };
// Hai phiên bản dùng chung code và file lưu: bản Web (màn hình rộng) và bản Điện thoại (khung máy dọc)
const PHONE = document.documentElement.classList.contains('mob');

let modalClose = null;
let modalOpener = null;
const FOCUSABLE = 'button:not([disabled]),a[href],input,textarea,select,[tabindex]:not([tabindex="-1"])';
function modal(html, onClose) {
  if ($('modal').hidden) modalOpener = document.activeElement;
  $('sheet').innerHTML = html; $('modal').hidden = false; modalClose = onClose || null;
  const x = $('sheet').querySelector('.xx'); if (x) x.onclick = closeModal;
  const h = $('sheet').querySelector('h1,h2,h3'); if (h) { h.id = h.id || 'sheet-title'; $('sheet').setAttribute('aria-labelledby', h.id); }
  const f = ['.rowb .btn.go', '.rowb .btn', 'input', FOCUSABLE].map(q => $('sheet').querySelector(q)).find(Boolean); if (f) setTimeout(() => f.focus({ preventScroll: true }), 30);
}
$('sheet').addEventListener('keydown', e => { // giữ Tab trong hộp thoại
  if (e.key !== 'Tab') return; const f = [...$('sheet').querySelectorAll(FOCUSABLE)].filter(x => x.offsetParent); if (!f.length) return;
  if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
});
function closeModal() { $('modal').hidden = true; $('sheet').innerHTML = ''; const f = modalClose; modalClose = null; if (f) f(); if (modalOpener && document.contains(modalOpener) && $('modal').hidden) { try { modalOpener.focus({ preventScroll: true }); } catch (e) { } } modalOpener = null; }
$('modal').onclick = e => { if (e.target === $('modal') && $('sheet').querySelector('.xx')) closeModal(); };
addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('modal').hidden && $('sheet').querySelector('.xx')) closeModal(); } });
const shead = (t, sub) => `<div class="shead"><div>${sub ? `<div class="small muted" style="font-weight:800">${esc(sub)}</div>` : ''}<h2>${esc(t)}</h2></div><button class="xx" aria-label="Đóng">X</button></div>`;

// ---------- Lộ trình ----------
function renderPath() {
  const nx = nextGame(), nxl = CH.indexOf(chOf(nx)), total = ORDER.length, done = ORDER.filter(id => S.stars[id] >= 1).length, st = ORDER.reduce((a, id) => a + (S.stars[id] || 0), 0);
  $('pcat').innerHTML = mochi({ mood: 'happy', size: 90 });
  $('lvcount').textContent = CH.length; $('phead').textContent = done === total ? `Bạn đã học hết ${CH.length} chương!` : `Chào ${S.name}! Đang học chương ${CH[nxl].name}`;
  $('psub').textContent = `Đã qua ${done}/${total} bài · ${st}/${total * 3} sao. Bài tiếp theo: ${D.games[nx].name}.`;
  $('pnext').textContent = `Vào chương ${CH[nxl].name}`; $('pnext').onclick = () => show('level', false, nxl);
  const canM = S.monthPlays >= M.minPlays; $('pmonth').disabled = !canM;
  $('pmonth').textContent = canM ? `Sang tháng ${S.month + 1} (+${vnd(M.allowance)})` : `Qua ${S.monthPlays}/${M.minPlays} bài khác nhau để sang tháng ${S.month + 1}`;
  $('pmonth').onclick = () => { if (S.monthPlays >= M.minPlays) newMonth(false); };
  $('path').innerHTML = CH.map((c, ci) => {
    const open = levelOpen(ci), got = c.games.filter(id => S.stars[id] >= 1).length, st = c.games.reduce((a, id) => a + (S.stars[id] || 0), 0), done = got === c.games.length;
    const state = !open ? '' : done ? (S.chests.includes(c.id) ? 'Hoàn thành' : 'Hoàn thành, rương chờ mở!') : S.chests.includes(c.id) ? 'Có bài mới' : got ? 'Đang chơi' : 'Mới mở';
    return `${ci ? '<div class="lvroad" aria-hidden="true"></div>' : ''}<button class="lvcard ${open ? '' : 'lock'}" style="--ring:${c.color}" data-l="${ci}" ${open ? '' : 'aria-disabled="true"'} aria-label="Chương ${ci + 1}: ${esc(c.name)}"><span class="tkno" aria-hidden="true">Chương ${ci + 1}</span><div class="sc">${A.scene(c.art || c.id)}</div>${open ? '' : `<span class="lockbadge">${A.icon.lock(18)} Qua Level ${ci} để mở</span>`}
      <div class="bd"><div class="row1">${GM.levelEmblem(ci + 1, c.color, 40, open)}<span class="sr-only">Chương ${ci + 1}</span><h2 style="font-size:21px;line-height:26px">${esc(c.name)}</h2><span class="lvstate" style="color:${done ? 'var(--success)' : 'var(--muted)'}">${state}</span></div>
      <div class="small muted" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">${esc(c.place)} · ${c.games.length} bài · ${GM.star(16)} ${st}/${c.games.length * 3} <span style="margin-left:auto;display:flex;align-items:center;gap:4px">${GM.chest(30, S.chests.includes(c.id), c.color)}${S.chests.includes(c.id) ? "Đã mở" : "Rương"}</span></div><div class="lvbar" aria-hidden="true"><i style="width:${got / c.games.length * 100}%"></i></div></div></button>`;
  }).join('');
  $('path').querySelectorAll('.lvcard').forEach(b => b.onclick = () => { const ci = +b.dataset.l; if (!levelOpen(ci)) { sfx.bad(); toast(`Qua hết các trạm của Level ${ci} (mỗi trạm ít nhất 1 sao) để mở Level ${ci + 1}.`); return; } sfx.tap(); show('level', false, ci); });
}
// ---------- Scene của một chương: cảnh riêng + đường lộ trình nối các bài ----------
function roadSvg(c) {
  const P = c.games.map(id => c.spots[id]), pts = [c.mochi, ...P].map(([x, y]) => [x, y * .6]);
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2; d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`; }
  const doneTo = c.games.reduce((a, id, i) => (S.stars[id] || 0) >= 1 && a === i ? i + 1 : a, 0);
  return `<svg class="road" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="#5b3a32" stroke-width="26" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity=".9"/><path d="${d}" fill="none" stroke="#fff4dc" stroke-width="20" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path d="${d}" fill="none" stroke="#e8c48f" stroke-width="3" stroke-dasharray="10 12" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg><span class="rstart" style="left:${c.mochi[0]}%;top:${c.mochi[1]}%">Bắt đầu</span><span class="rprog">${doneTo}/${c.games.length} bài trên lộ trình</span>`;
}
let walking = false;
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function renderLevel() {
  if (window.LOADER) window.LOADER.prefetch(CH[curLevel].id);
  const ci = curLevel, c = CH[ci], got = c.games.filter(id => S.stars[id] >= 1).length, st = c.games.reduce((a, id) => a + (S.stars[id] || 0), 0);
  const nxt = c.games.find(id => unlocked(id) && !(S.stars[id] >= 1)) || null;
  $('lvtop').innerHTML = `<button class="btn" id="lvback" aria-label="Về danh sách chương">${A.icon.map(22)} Các chương</button>${GM.levelEmblem(ci + 1, c.color, 48)}<div style="flex:1;min-width:200px"><small>Chương ${ci + 1} · ${esc(c.place)}</small><h1 style="font-size:28px;line-height:34px">${esc(c.name)}</h1></div><span class="chip">${GM.star(18)} ${st}/${c.games.length * 3} · ${got}/${c.games.length} bài</span>${nxt ? `<button class="btn go" id="lvgo">Học: ${esc(D.games[nxt].name)}</button>` : ''}`;
  $('lvintro').innerHTML = `<div style="width:70px;flex:none">${mochi({ mood: 'happy', size: 70 })}</div><div class="bub">${esc(c.intro)}</div>`;
  const pos = nxt ? c.spots[nxt] : c.mochi;
  const besideX = x => x > 78 ? x - 9 : x + 9, besideY = y => Math.min(97, y + 6);
  const walkerAt = (p) => p === c.mochi ? `left:${p[0]}%;top:${p[1]}%` : `left:${besideX(p[0])}%;top:${besideY(p[1])}%`;
  $('scene').style.setProperty('--ring', c.color);
  $('scene').innerHTML = window.LEVEL_ART[c.art || c.id]() + roadSvg(c) + c.games.map(id => { const [x, y] = c.spots[id], lock = !unlocked(id), s = S.stars[id] || 0, n = c.games.indexOf(id) + 1;
    return `<button class="spot ${lock ? 'lock' : ''} ${id === nxt ? 'cur' : ''}" style="left:${x}%;top:${y}%" data-g="${id}" aria-label="Bài ${n}: ${esc(D.games[id].name)}, ${s} sao" ${lock ? 'aria-disabled="true"' : ''}><span class="pin">${A.gicon(id, 44)}<span class="no">${n}</span>${lock ? `<span class="lk">${A.icon.lock(16)}</span>` : ''}</span><span class="lab">Bài ${n} · ${esc(D.games[id].name)}</span><span class="st">${[1, 2, 3].map(k => A.icon.star(14, k <= s)).join('')}</span></button>`; }).join('') +
    `<div class="walker" id="walker" style="${walkerAt(pos)}">${mochi({ mood: 'happy', size: 120 })}</div>`;
  const go = id => {
    if (walking) return; if (!unlocked(id)) { sfx.bad(); toast('Qua trạm trước với ít nhất 1 sao để mở trạm này.'); return; }
    const w = $('walker'), [x, y] = c.spots[id]; sfx.tap();
    if (reduceMotion()) { openGame(id); return; }
    walking = true; w.classList.add('walk'); w.style.left = besideX(x) + '%'; w.style.top = besideY(y) + '%';
    setTimeout(() => { walking = false; if (view === 'level') { w.classList.remove('walk'); openGame(id); } }, 720);
  };
  $('scene').querySelectorAll('.spot').forEach(b => b.onclick = () => go(b.dataset.g));
  $('lvlist').innerHTML = c.games.map(id => { const g = D.games[id], lock = !unlocked(id), s = S.stars[id] || 0, n = c.games.indexOf(id) + 1;
    return `<button class="card scard ${lock ? 'lock' : ''}" style="--ring:${c.color}" data-g="${id}" ${lock ? 'aria-disabled="true"' : ''}><span class="ic">${A.gicon(id, 40)}</span><span><b style="display:block;font:900 17px/1.2 Baloo2,sans-serif">Bài ${n}: ${esc(g.name)}</b><span class="small muted">${esc(g.verb)}${lock ? ' · đang khóa' : ''}</span><span style="display:flex;gap:2px;margin-top:4px">${[1, 2, 3].map(k => A.icon.star(18, k <= s)).join('')}</span></span></button>`; }).join('');
  $('lvlist').querySelectorAll('.scard').forEach(b => b.onclick = () => go(b.dataset.g));
  $('lvback').onclick = () => show('path'); if ($('lvgo')) $('lvgo').onclick = () => go(nxt);
  const done = levelDone(ci), opened = S.chests.includes(c.id), nextOk = ci + 1 < CH.length;
  $('lvdone').innerHTML = done ? `<div class="card done-banner">${GM.trophy(64)}${GM.chest(64, opened, c.color)}<div style="flex:1;min-width:200px"><h2 style="font-size:22px">Hoàn thành chương ${esc(c.name)}!</h2><p class="muted" style="margin:2px 0 0">${opened ? 'Đã nhận quà của chương này.' : 'Mở rương để nhận quà.'} ${nextOk ? `Chương tiếp: ${esc(CH[ci + 1].name)}.` : `Bạn đã học hết ${CH.length} chương!`}</p></div>${opened ? '' : '<button class="btn go" id="lvchest">Mở rương</button>'}${nextOk ? `<button class="btn ${opened ? 'go' : ''}" id="lvnext">Sang chương ${esc(CH[ci + 1].name)}</button>` : ''}</div>` : '';
  if ($('lvchest')) $('lvchest').onclick = () => openChest(c.id);
  if ($('lvnext')) $('lvnext').onclick = () => show('level', false, ci + 1);
}
function openChest(cid) {
  const c = D.chapters.find(x => x.id === cid), ready = c.games.every(id => S.stars[id] >= 1);
  if (S.chests.includes(cid)) { toast('Rương này đã mở rồi.'); return; }
  if (!ready) { toast('Qua hết các trạm trong Level để mở rương.'); return; }
  S.chests.push(cid); let it = D.shop.find(i => i.id === c.chest); if (S.owned.includes(it.id)) it = drawItem(2);
  if (it) grantItem(it, 'ruong_' + cid); S.xp += it ? 40 : 55; log('mo_ruong', { cid }); save(); sfx.win(); hud();
  certCheck(D.chapters.indexOf(c));
  modal(shead('Rương chương ' + c.name) + `<div style="display:grid;justify-items:center;gap:8px;text-align:center">${GM.chest(130, true, c.color)}${it ? giftCard({ it }) : giftCard({ full: true })}<p>Rương chương luôn có quà, thêm <b>40 XP</b> và một tấm chứng nhận!</p></div><div class="rowb"><button class="btn" id="ccert">Xem chứng nhận</button><button class="btn go" id="cok">Tuyệt!</button></div>`, rerender);
  $('cok').onclick = closeModal; $('ccert').onclick = () => { closeModal(); showCert(cid); }; GM.confetti($('sheet'), 30);
}

// ---------- Quà theo độ hiếm ----------
const RAR = D.rarity;
const giftPic = (it, sz = 64) => it.slot === 'room' ? `<span class="gp" style="width:${sz}px">${ISO.thumb(it.id)}</span>` : `<span class="gp" style="width:${sz}px">${thumb(it.slot, it.id, sz)}</span>`;
// Rút 1 món chưa có theo độ hiếm; hết độ hiếm đó thì lấy độ hiếm gần nhất. Trả về null nếu đã đủ bộ sưu tập.
const CHEST_IDS = D.chapters.map(c => c.chest).filter(Boolean);
function drawItem(rar) {
  const pool = r => D.shop.filter(i => (i.rar || 0) === r && !i.lesson && !CHEST_IDS.includes(i.id) && !S.owned.includes(i.id));
  for (const r of [rar, rar - 1, rar + 1, rar - 2, rar + 2, rar - 3, rar + 3]) { if (r < 0 || r > 3) continue; const p = pool(r); if (p.length) return p[Math.floor(Math.random() * p.length)]; }
  return null;
}
function rollRarity(stars) { const o = D.giftOdds[stars] || D.giftOdds[1]; let x = Math.random() * 100; for (let k = 0; k < o.length; k++) { if ((x -= o[k]) < 0) return k; } return 0; }
// Trao quà: vào kho đồ. Nội thất đặt ở Trang trí, trang phục mặc ở Thay đồ.
function grantItem(it, src) { S.owned.push(it.id); log('nhan_qua_do', { id: it.id, rar: it.rar || 0, src }); }
function giftCard(g) {
  if (!g) return '';
  if (g.none) return `<div class="giftdrop none"><div><b>${esc(g.none)}</b><span class="small muted">Lên sao để chắc chắn nhận quà. 3 sao dễ ra đồ hiếm hơn.</span></div></div>`;
  if (g.lesson) return `<div class="giftdrop r2" style="--rc:#2f6a47"><div><span class="rtag" style="background:#2f6a47">Phần thưởng bài học</span><b>${g.lesson.map(i => esc(i.name)).join(', ')}</b><span class="small muted">Nội thất mới, vào Nhà > Trang trí để đặt.</span></div>${g.lesson.map(i => `<div class="gpic">${giftPic(i, 64)}</div>`).join('')}</div>`;
  if (g.full) return `<div class="giftdrop"><div><b>Bạn đã sưu tập đủ mọi món đồ!</b><span class="small muted">Lên đủ 3 sao cả chương để nhận chứng nhận Vàng.</span></div></div>`;
  const it = g.it, r = RAR[it.rar || 0];
  return `<div class="giftdrop r${it.rar || 0}" style="--rc:${r.color}"><div class="gpic">${giftPic(it, 76)}</div><div><span class="rtag" style="background:${r.color}">${r.name}</span><b>${esc(it.name)}</b><span class="small muted">${it.slot === 'room' ? 'Nội thất mới, vào Nhà > Trang trí để đặt.' : 'Trang phục mới, vào Nhà > Thay đồ để mặc.'}</span></div></div>`;
}

// ---------- Phòng ----------
// ---------- Cẩm nang ----------
function handCard(id) { const g = D.games[id], h = D.handbook[id]; return `<div class="card hcard"><h2 style="font-size:20px;line-height:26px;display:flex;gap:8px;align-items:center">${A.icon.book(24)}${esc(g.name)}</h2><div class="small muted">${esc(g.area)}</div><ul>${h.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>${h.can_tham_dinh ? '<span class="flag">Cần chuyên gia thẩm định trước khi dùng thật</span>' : ''}</div>`; }
let baMounted = false;
function renderBook() { $('hgrid').innerHTML = ORDER.map(handCard).join(''); if (!baMounted) { BA.mount($('baBook')); baMounted = true; } }
// ---------- Cửa hàng ----------
function renderShop() {
  renderPetMarket($('spet'));
  $('scoach').hidden = !(S.tut === 'shop' || S.tut === 'pet');
  if (S.tut === 'shop') $('scoach').innerHTML = `<h2>Đổi quà thành đồ dùng</h2><p style="margin:4px 0 0">Quà của gia đình đã vào Quỹ Thiết yếu. Hãy mua <b>một món đồ ăn</b> cho Mochi ở mục "Đồ cho Mochi" bên dưới.</p>`;
  if (S.tut === 'pet') { $('scoach').innerHTML = `<h2>Mua xong rồi!</h2><p style="margin:4px 0 10px">Giờ về Nhà học chăm Mochi: bấm các nút tròn dưới phòng để cho ăn, uống nước, đi vệ sinh.</p><button class="btn go" id="sgo">Về nhà nuôi Mochi</button>`; $('sgo').onclick = () => show('home'); }
  $('sgrid').innerHTML = D.shop.filter(i => !i.lesson || S.owned.includes(i.id)).map(i => { const own = S.owned.includes(i.id); const pv = i.slot === 'room' ? ISO.thumb(i.id) : A.cat({ mood: 'happy', wear: { [i.slot]: i.id }, size: 96 }); const r = RAR[i.rar || 0]; return `<div class="card sitem"><div class="pv">${pv}</div><span class="rtag" style="background:${r.color}">${r.name}</span><b>${esc(i.name)}</b>${own ? '<span class="chip">Đã có</span>' : `<button class="btn go" data-b="${i.id}">${A.icon.coin(20)} ${vnd(i.price)}</button>`}</div>`; }).join('');
  $('sgrid').querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const it = D.shop.find(i => i.id === b.dataset.b); payWith(it.price, 'G', 'Mua ' + it.name, () => { S.owned.push(it.id); if (it.slot === 'room') { S.placed.push(it.id); } else S.wear[it.slot] = it.id; log('mua', { id: it.id }); save(); hud(); renderShop(); toast('Đã mua ' + it.name + (it.slot === 'room' ? '. Vào Nhà > Trang trí để sắp xếp.' : '. Vào Nhà > Thay đồ để phối đồ.')); }); });
}
// ---------- Thành tựu ----------
function renderAch() {
  const st = ORDER.reduce((a, id) => a + (S.stars[id] || 0), 0);
  const lv = level(); $('ranks').innerHTML = D.levels.map((r, k) => `<div class="rk ${k === lv ? 'cur' : ''}">${GM.rank(k, k === lv ? 64 : 52, k <= lv)}<span>${esc(r.name)}</span><small>${k <= lv ? (k === lv ? 'Hiện tại' : 'Đã đạt') : r.xp + ' XP'}</small></div>`).join('');
  $('stats').innerHTML = [[GM.star(30), 'Sao', st + '/' + ORDER.length * 3], [GM.coin(30), 'Tổng tiền 3 quỹ + ví', vnd(total())], [GM.calendar(S.month, 30), 'Tháng', S.month], [GM.gem(30), 'XP', S.xp], [GM.flame(30, S.weeksHit > 0), 'Tuần đạt mục tiêu', S.weeksHit], [A.heart ? `<svg width="30" height="30" viewBox="-12 -6 24 22">${A.heart(0, 0, 10)}</svg>` : '', 'Lần vuốt Mochi', S.pets], [GM.star(30, DAY.real() > 0), 'Việc đã làm ngoài đời', DAY.real()]].map(([ic, a, b]) => `<div class="card">${ic}<b>${esc(b)}</b>${esc(a)}</div>`).join('');
  renderMastery();
  $('bgrid').innerHTML = ORDER.map(id => { const on = S.badges.includes(id); return `<div class="card badge ${on ? '' : 'off'}">${GM.badge(id, D.games[id].area, on, 84, A.gicon)}<b>${esc(D.games[id].badge)}</b><span class="small muted">${esc(D.games[id].name)}</span></div>`; }).join('');
}
$('blog').onclick = () => { const js = JSON.stringify({ phien_ban: 2, ten: S.name, log: S.log }, null, 1); modal(shead('Log nghiên cứu') + `<p class="small muted">Chỉ lưu trên thiết bị của bạn. ${S.log.length} dòng: kết quả từng trò, từng lỗi sai.</p><textarea readonly style="width:100%;height:220px;font:13px ui-monospace,monospace;border:3px solid var(--line);border-radius:14px;padding:8px">${esc(js)}</textarea><div class="rowb"><button class="btn" id="lc">Sao chép</button><button class="btn go" id="ld">Tải tệp JSON</button></div>`); $('lc').onclick = async () => { try { await navigator.clipboard.writeText(js); toast('Đã sao chép'); } catch (e) { toast('Hãy chọn chữ rồi sao chép tay.'); } }; $('ld').onclick = async () => { try { if (downloads) { await downloads.save({ filename: 'best-sen-log.json', data: new Blob([js], { type: 'application/json' }) }); return; } } catch (e) { } toast('Trình xem này chưa cho tải tệp, hãy dùng Sao chép.'); }; };
$('breset').onclick = () => { modal(shead('Chơi lại từ đầu?') + '<p>Xóa sao, tiền trong ví, đồ và log. Không hoàn tác được.</p><div class="rowb"><button class="btn" id="rn">Thôi</button><button class="btn red" id="ry">Xóa hết</button></div>'); $('rn').onclick = closeModal; $('ry').onclick = () => { try { localStorage.removeItem(KEY); } catch (e) { } if (dbRef) dbRef.delete().catch(() => { }); S = null; closeModal(); toTitle(); }; };

// ======================================================================================
// Tiến trình học: tuần học, nhiệm vụ tuần, ôn lại ý chưa vững, mức thành thạo, chứng nhận chương
// (đề xuất của nhóm game-designer/economy-designer trong studio, xem evidence/door.md)
// ======================================================================================
// Chơi lại không lên sao: +5 XP, tối đa 2 lần mỗi bài mỗi ngày (chặn cày XP)
function replayXp(id) { const t = today(); if (S.replays.d !== t) S.replays = { d: t, n: {} }; const n = S.replays.n[id] || 0; S.replays.n[id] = n + 1; return n < 2 ? 5 : 0; }
// Tuần tính từ thứ Hai. Không có chuỗi bị đứt: chỉ đếm số ngày học trong tuần, mục tiêu 3 ngày.
const weekId = () => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const WEEK_Q = [
  { k: 'on_lai', goal: 3, t: 'Ôn lại 3 ý chưa vững', d: 'Mở thẻ "Ôn lại" ở Nhà.', go: () => openReview() },
  { k: 'sao', goal: 2, t: 'Lên thêm 2 sao', d: 'Chơi lại bài chưa đủ 3 sao.', go: () => show('path') },
  { k: 'bai', goal: 3, t: 'Học 3 bài khác nhau', d: 'Bài nào cũng được, mỗi bài từ 1 sao.', go: () => show('path') },
  { k: 'ch_ds', goal: 1, t: 'Học 1 bài chương Đời sống', d: 'Từ 1 sao trở lên.', go: () => show('level', false, 0) },
  { k: 'ch_sk', goal: 1, t: 'Học 1 bài chương Sức khỏe', d: 'Từ 1 sao trở lên.', go: () => show('level', false, 1) },
  { k: 'ch_dc', goal: 1, t: 'Học 1 bài chương Di chuyển', d: 'Từ 1 sao trở lên.', go: () => show('level', false, 2) },
];
function weekNow() {
  const w = weekId(); if (S.week.id !== w) {
    const n = Math.floor(new Date(w).getTime() / 6048e5), pick = [WEEK_Q[n % 3], WEEK_Q[3 + (n % 3)], WEEK_Q[(n + 1) % 3]];
    S.week = { id: w, days: [], q: pick.map(x => ({ k: x.k, prog: 0, goal: x.goal, done: false, ids: [] })), bonus: false };
  }
  return S.week;
}
function weekBump(k, by = 1, id) {
  const w = weekNow(); w.q.forEach(q => { if (q.k !== k || q.done) return; if (id) { if (q.ids.includes(id)) return; q.ids.push(id); } q.prog = Math.min(q.goal, q.prog + by);
    if (q.prog >= q.goal) { q.done = true; S.xp += 20; log('nhiem_vu_tuan', { k }); setTimeout(() => toast(`Xong nhiệm vụ tuần: ${WEEK_Q.find(x => x.k === k).t}. +20 XP`), 600); } });
  if (!w.bonus && w.q.every(q => q.done)) { w.bonus = true; const it = drawItem(rollRarity(2)); if (it) grantItem(it, 'tuan'); else S.xp += 20; setTimeout(() => toast(it ? `Xong cả 3 nhiệm vụ tuần! Quà: ${it.name}.` : 'Xong cả 3 nhiệm vụ tuần! +20 XP'), 1400); }
}
function weekDay() { const w = weekNow(), t = today(); if (!w.days.includes(t)) { w.days.push(t); if (w.days.length === 3) { S.weeksHit++; log('tuan_dat', { w: w.id }); } } }
function weekMark(id, newStars, s) {
  weekDay();
  if (!s) return; weekBump('bai', 1, id); // chỉ lượt chơi có sao mới tính vào nhiệm vụ
  if (newStars) weekBump('sao', newStars); weekBump('ch_' + chOf(id).id, 1, id);
}
// Ôn lại: mỗi ý sai trong "Nhìn lại" thành một thẻ. Hộp 1-2-3, lần ôn sau sau 1, 3, 7 ngày học. Không trừ gì khi quên.
const GAP = [0, 1, 3, 7];
const hsh = t => { let h = 0; for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) | 0; return (h >>> 0).toString(36); };
const dayN = () => Math.floor(Date.now() / 864e5);
function addMissed(id, review) {
  (review || []).forEach(r => { if (!r || r.ok || !r.t) return; const k = id + ':' + hsh(r.t); const old = S.missed[k];
    S.missed[k] = { id, t: String(r.t).slice(0, 240), why: String(r.why || '').slice(0, 300), box: 1, due: dayN() + 1, seen: old ? old.seen : 0 }; });
  const ks = Object.keys(S.missed); if (ks.length > 120) ks.sort((a, b) => S.missed[a].due - S.missed[b].due).slice(0, ks.length - 120).forEach(k => delete S.missed[k]);
}
const dueCards = () => Object.entries(S.missed).filter(([, c]) => c.box < 4 && c.due <= dayN()).sort((a, b) => a[1].due - b[1].due);
function openReview() {
  const cards = dueCards().slice(0, 3); if (!cards.length) { toast('Chưa có ý nào cần ôn hôm nay. Học thêm bài mới nhé!'); return; }
  let i = 0, ok = 0; log('mo_on_lai', { n: cards.length });
  const step = () => {
    if (i >= cards.length) { S.pet.vui = clamp(S.pet.vui + 5); const day = today(); if (S.revDay !== day) { S.revDay = day; S.xp += 10; } save(); hud(); if (view === 'home') renderHome();
      modal(shead('Ôn xong rồi!', 'Ôn lại') + `<div style="display:grid;justify-items:center;text-align:center;gap:6px"><div style="width:110px">${mochi({ mood: 'love', size: 110 })}</div><p>Bạn nhớ ${ok}/${cards.length} ý. Ý nào chưa chắc sẽ quay lại vào hôm sau.</p></div><div class="rowb"><button class="btn go" id="rvok">Xong</button></div>`); $('rvok').onclick = closeModal; return; }
    const [k, c] = cards[i], g = D.games[c.id];
    modal(shead(`Ôn lại ${i + 1}/${cards.length}`, g ? g.name : 'Ôn lại') + `<div class="rvcard"><p class="rvq">${esc(c.t)}</p><p class="rvh">Bạn còn nhớ cách làm đúng không? Nghĩ trong đầu, rồi bấm xem.</p><div class="rvwhy" id="rvwhy" hidden><b>Cách đúng</b><p>${esc(c.why || 'Xem lại phần Nhìn lại của bài này.')}</p></div></div>
      <div class="rowb" id="rvb1"><button class="btn go" id="rvshow">Xem cách đúng</button></div><div class="rowb" id="rvb2" hidden><button class="btn" id="rvno">Chưa chắc</button><button class="btn go" id="rvyes">Mình nhớ rồi</button></div>`);
    $('rvshow').onclick = () => { $('rvwhy').hidden = false; $('rvb1').hidden = true; $('rvb2').hidden = false; $('rvyes').focus(); };
    const grade = good => { c.seen++; if (good) { ok++; c.box++; if (c.box >= 4) { log('on_lai_thuoc', { k }); } else c.due = dayN() + GAP[c.box]; } else { c.box = 1; c.due = dayN() + 1; } log('on_lai', { k, ok: good }); if (good) weekBump('on_lai'); i++; step(); };
    $('rvyes').onclick = () => grade(true); $('rvno').onclick = () => grade(false);
  };
  step();
}
function renderReviewCard() {
  const el = $('hrev'); if (!el) return; const due = dueCards().length, all = Object.values(S.missed).filter(c => c.box < 4).length;
  el.hidden = !all; if (!all) return;
  el.innerHTML = `<div class="rvhead"><span class="rvic" aria-hidden="true">${A.icon.book(28)}</span><div><h2>Ôn lại</h2><p class="small muted">${due ? `${Math.min(3, due)} ý chưa vững cần ôn hôm nay.` : 'Hôm nay ôn xong rồi. Ý tiếp theo sẽ đến vào hôm sau.'}</p></div></div>${due ? '<button class="btn go" id="hrevgo">Ôn 3 phút</button>' : ''}`;
  if ($('hrevgo')) $('hrevgo').onclick = () => { sfx.tap(); openReview(); };
}
// Thành thạo theo lĩnh vực: tổng sao / tối đa, cộng tối đa 10% từ thẻ ôn đã thuộc
const AREAS = [...new Set(ORDER.map(id => D.games[id].area))];
function mastery(area) {
  const ids = ORDER.filter(id => D.games[id].area === area), st = ids.reduce((a, id) => a + (S.stars[id] || 0), 0);
  const cards = Object.values(S.missed).filter(c => ids.includes(c.id)), learnt = cards.filter(c => c.box >= 4).length;
  const v = Math.min(1, st / (ids.length * 3) * .9 + (cards.length ? learnt / cards.length * .1 : st ? .1 * st / (ids.length * 3) : 0));
  return { v, ids, tier: v >= 1 ? 'Chuyên gia' : v >= .8 ? 'Thành thạo' : v >= .5 ? 'Vững' : 'Mới bắt đầu' };
}
const AREA_COL = { 'Tài chính & Đời sống': '#e0951f', 'Pháp lý & An toàn': '#7a5bc2', 'Di chuyển & Giao thông': '#1f6fa3', 'Sức khỏe & An sinh': '#c2475c' };
function ring(v, col, s = 74) { const r = 30, C = 2 * Math.PI * r; return `<svg viewBox="0 0 74 74" width="${s}" height="${s}" aria-hidden="true"><circle cx="37" cy="37" r="${r}" fill="#fff" stroke="#efe2d2" stroke-width="9"/><circle cx="37" cy="37" r="${r}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C * v} ${C}" transform="rotate(-90 37 37)"/><text x="37" y="42" text-anchor="middle" font-family="Baloo2,sans-serif" font-weight="800" font-size="16" fill="#4a2f24">${Math.round(v * 100)}%</text></svg>`; }
function renderMastery() {
  let el = $('mastery'); if (!el) { el = document.createElement('section'); el.id = 'mastery'; el.className = 'mastery'; const b = $('bgrid'); b.parentNode.insertBefore(el, b.previousElementSibling && /H2|H3/.test(b.previousElementSibling.tagName) ? b.previousElementSibling : b); }
  el.innerHTML = `<h2>Hồ sơ kỹ năng</h2><div class="mgrid">${AREAS.map(a => { const m = mastery(a); return `<button class="card mcard" data-area="${esc(a)}" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(m.v * 100)}" aria-label="${esc(a)}: ${Math.round(m.v * 100)}%, ${m.tier}">${ring(m.v, AREA_COL[a] || '#e0951f')}<b>${esc(a)}</b><span class="mtier">${m.tier}</span></button>`; }).join('')}</div>
    <h2>Chứng nhận chương</h2><div class="certs">${CH.map(c => { const t = S.certs[c.id]; return `<button class="card certmini ${t ? t.tier : 'off'}" data-cert="${c.id}" ${t ? '' : 'aria-disabled="true"'}><span class="cm-seal" style="--c:${c.color}">${t ? (t.tier === 'vang' ? 'Vàng' : 'Đồng') : 'Chưa có'}</span><b>${esc(c.name)}</b><small>${t ? 'Nhận ngày ' + t.date : 'Qua hết bài của chương để nhận'}</small></button>`; }).join('')}</div>`;
  el.querySelectorAll('[data-area]').forEach(b => b.onclick = () => { const a = b.dataset.area, m = mastery(a), low = m.ids.slice().sort((x, y) => (S.stars[x] || 0) - (S.stars[y] || 0))[0]; log('xem_thanh_thao', { a });
    modal(shead(a, m.tier) + `<ul class="mlist">${m.ids.map(id => `<li><span>${A.gicon(id, 34)}</span><b>${esc(D.games[id].name)}</b><span class="mst">${[1, 2, 3].map(k => GM.star(16, k <= (S.stars[id] || 0))).join('')}</span></li>`).join('')}</ul><div class="rowb"><button class="btn go" id="mlow">Luyện thêm: ${esc(D.games[low].name)}</button></div>`);
    $('mlow').onclick = () => { closeModal(); openGame(low); }; });
  el.querySelectorAll('[data-cert]').forEach(b => b.onclick = () => { if (S.certs[b.dataset.cert]) showCert(b.dataset.cert); else toast('Qua hết bài của chương (mỗi bài từ 1 sao) để nhận chứng nhận.'); });
}
// Chứng nhận: Đồng khi qua hết bài, Vàng khi đủ 3 sao mọi bài của chương
function certCheck(ci) {
  if (ci < 0) return null; const c = CH[ci]; if (!levelDone(ci)) return null; const gold = c.games.every(id => (S.stars[id] || 0) >= 3), tier = gold ? 'vang' : 'dong', old = S.certs[c.id];
  if (old && (old.tier === 'vang' || old.tier === tier)) return null;
  S.certs[c.id] = { tier, date: new Date().toLocaleDateString('vi-VN') }; log('chung_nhan', { ch: c.id, tier });
  if (gold) setTimeout(() => toast(`Chứng nhận Vàng chương ${c.name}! Xem ở Thành tựu.`), 900);
  return tier;
}
function certSvg(cid) {
  const c = CH.find(x => x.id === cid), t = S.certs[cid], gold = t.tier === 'vang', st = c.games.reduce((a, id) => a + (S.stars[id] || 0), 0), seal = gold ? '#f2b631' : '#c98a5a';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="100%" role="img" aria-label="Chứng nhận hoàn thành chương ${esc(c.name)}"><rect x="10" y="10" width="780" height="540" rx="34" fill="#fffaf2" stroke="#5a3a2e" stroke-width="6"/><rect x="34" y="34" width="732" height="492" rx="22" fill="none" stroke="${c.color}" stroke-width="10" stroke-dasharray="2 18" stroke-linecap="round"/>
  <text x="400" y="118" text-anchor="middle" font-family="Baloo2,sans-serif" font-weight="800" font-size="30" fill="#6e5244">Chứng nhận hoàn thành chương</text>
  <text x="400" y="186" text-anchor="middle" font-family="Baloo2,sans-serif" font-weight="800" font-size="64" fill="#4a2f24">${esc(c.name)}</text>
  <text x="400" y="250" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-weight="600" font-size="24" fill="#4a2f24">Trao cho Sen ${esc(S.name)}</text>
  <text x="400" y="292" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-weight="500" font-size="20" fill="#6e5244">đã hoàn thành ${c.games.length} bài · ${st}/${c.games.length * 3} sao · ngày ${esc(t.date)}</text>
  <g transform="translate(400 400)"><circle r="70" fill="${seal}" stroke="#5a3a2e" stroke-width="5"/><circle r="54" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 6"/><text y="-6" text-anchor="middle" font-family="Baloo2,sans-serif" font-weight="800" font-size="30" fill="#4a2f24">${gold ? 'Vàng' : 'Đồng'}</text><text y="24" text-anchor="middle" font-family="Baloo2,sans-serif" font-weight="700" font-size="16" fill="#4a2f24">Best Sen</text><path d="M-46 52 L-70 120 L-40 104 L-24 132 L-6 66 M46 52 L70 120 L40 104 L24 132 L6 66" fill="${c.color}" stroke="#5a3a2e" stroke-width="4" stroke-linejoin="round"/></g>
  <text x="400" y="530" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-size="14" fill="#8a6a58">Sản phẩm nghiên cứu khoa học, không phải chứng chỉ chính thức.</text></svg>`;
}
function showCert(cid) {
  const c = CH.find(x => x.id === cid), t = S.certs[cid]; if (!t) return; const svg = certSvg(cid);
  modal(shead('Chứng nhận chương ' + c.name, t.tier === 'vang' ? 'Hạng Vàng' : 'Hạng Đồng') + `<div class="certbig">${svg}</div>${t.tier === 'vang' ? '' : '<p class="small muted" style="text-align:center">Lên đủ 3 sao mọi bài của chương để đổi sang hạng Vàng.</p>'}<div class="rowb"><button class="btn" id="cdl">Tải ảnh chứng nhận</button><button class="btn go" id="cok2">Đóng</button></div>`);
  $('cok2').onclick = closeModal;
  $('cdl').onclick = () => { try { const a = document.createElement('a'); a.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); a.download = `chung-nhan-${cid}.svg`; document.body.appendChild(a); a.click(); a.remove(); log('tai_chung_nhan', { ch: cid }); } catch (e) { toast('Chưa tải được ảnh trên trình duyệt này.'); } };
}

// ======================================================================================
// Khung chạy minigame
// ======================================================================================
let cur = null; // {id, timers, rafs, cleanup}
function openGame(id) {
  if (!unlocked(id)) return;
  audio(); sfx.tap();
  const g = D.games[id];
  { const c = chOf(id); $('play').style.setProperty('--ch', c.color); $('ptitle').innerHTML = `<small><span class="pdot" aria-hidden="true"></span>Chương ${esc(c.name)} · Bài ${c.games.indexOf(id) + 1}</small>${esc(g.name)}`; } $('play').hidden = false; $('toasts').innerHTML = ''; $('stage').innerHTML = ''; $('stage').scrollTop = 0;
  cur = { id, timers: [], rafs: [], cleanups: [], mistakes: [] };
  log('mo_game', { id });
  const me = cur, run = () => { if (cur !== me) return; const api = makeApi(id);
    try { window.GAMES[id]($('stage'), api); } catch (e) { console.error(e); $('stage').innerHTML = '<p>Trò chơi gặp lỗi khi mở. Thoát ra rồi mở lại bài nhé.</p>'; } };
  if (window.GAMES && window.GAMES[id]) { run(); return; }
  // Bài chưa tải: hiện Mochi chờ, tải gói của chương rồi mới chạy (bỏ qua nếu người chơi đã thoát)
  $('stage').innerHTML = `<div class="gload" role="status"><div style="width:110px">${mochi({ mood: 'happy', size: 110 })}</div><p>Mochi đang mở bài học...</p></div>`;
  window.LOADER.forGame(id, chOf(id).id).then(ok => { if (cur !== me) return; $('stage').innerHTML = ''; if (ok) run(); else $('stage').innerHTML = '<p class="gload">Chưa tải được bài này. Kiểm tra mạng rồi thoát ra mở lại nhé.</p>'; });
}
function stopGame() { if (!cur) return; cur.timers.forEach(t => clearInterval(t)); cur.rafs.forEach(r => r.stop = true); cur.cleanups.forEach(f => { try { f(); } catch (e) { } }); cur = null; $('oops').hidden = true; }
$('pexit').onclick = () => { stopGame(); $('play').hidden = true; hud(); show(view, true); };
$('phand').onclick = () => { if (cur) { log('xem_cam_nang', { id: cur.id }); modal(shead('Cẩm nang') + handCard(cur.id) + '<div class="card" id="baGame" style="margin-top:14px"></div>'); BA.mount($('baGame'), { ctxGame: cur.id, chips: [], placeholder: 'Hỏi @be-adulting về ' + D.games[cur.id].name.toLowerCase() }); } };
// Kéo thả + chạm-chạm dùng chung (game, Ví, nuôi boss, thay đồ)
function makeDnd() {
      let sel = null, drag = null;
      const clear = () => { if (sel) { sel.classList.remove('picked'); sel.removeAttribute('aria-pressed'); } sel = null; };
      const kbd = el => { if (!el.matches('button,a,input,select,textarea')) { el.tabIndex = 0; el.setAttribute('role', 'button'); } };
      const tgt = (x, y) => { const el = document.elementsFromPoint(x, y).find(e => e.dataset && e.dataset.drop); return el; };
      return {
        item(el, data) { el.classList.add('tile'); el._data = data; kbd(el);
          // Bàn phím: Enter/Space chọn món, rồi Tab tới ô đích và Enter để thả
          el.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); e.stopPropagation(); const host = el.parentElement && el.parentElement.closest('[data-drop]');
            if (sel && sel !== el && host && host._onDrop && !host.contains(sel)) { const s = sel; clear(); host._onDrop(s._data, s); }
            else if (sel === el) clear(); else { clear(); sel = el; el.classList.add('picked'); el.setAttribute('aria-pressed', 'true'); sfx.tap(); toast('Đã chọn. Nhấn Tab tới ô cần thả rồi nhấn Enter.'); } });
          el.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); const r = el.getBoundingClientRect(); drag = { el, sx: e.clientX, sy: e.clientY, ox: e.clientX - r.left, oy: e.clientY - r.top, moved: false, ghost: null, over: null };
            const mv = ev => { if (!drag) return; if (!drag.moved && Math.hypot(ev.clientX - drag.sx, ev.clientY - drag.sy) > 8) { drag.moved = true; clear(); drag.ghost = el.cloneNode(true); drag.ghost.classList.add('dragging'); drag.ghost.style.width = r.width + 'px'; document.body.appendChild(drag.ghost); el.style.opacity = .35; }
              if (drag.moved) { drag.ghost.style.left = ev.clientX - drag.ox + 'px'; drag.ghost.style.top = ev.clientY - drag.oy + 'px'; const t = tgt(ev.clientX, ev.clientY); if (drag.over !== t) { if (drag.over) drag.over.classList.remove('over'); drag.over = t; if (t) t.classList.add('over'); } } };
            const up = ev => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); if (!drag) return; const d = drag; drag = null; el.style.opacity = '';
              if (d.ghost) d.ghost.remove(); if (d.over) d.over.classList.remove('over');
              if (d.moved) { const t = tgt(ev.clientX, ev.clientY); if (t && t._onDrop) t._onDrop(el._data, el); }
              else { const host = el.parentElement && el.parentElement.closest('[data-drop]'); if (sel && sel !== el && host && host._onDrop && !host.contains(sel)) { const s = sel; clear(); host._onDrop(s._data, s); } else if (sel === el) clear(); else { clear(); sel = el; el.classList.add('picked'); sfx.tap(); } } };
            addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
            // Thoát bài giữa lúc đang kéo: gỡ listener và bóng kéo, không gọi _onDrop của bài đã đóng
            const owner = cur; if (owner && owner.cleanups) owner.cleanups.push(() => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); if (drag && drag.ghost) drag.ghost.remove(); drag = null; }); });
        },
        target(el, onDrop) { el.dataset.drop = '1'; el._onDrop = onDrop; if (!el.matches('.row')) kbd(el); /* khay chứa thẻ (.row) không làm nút, tránh nút lồng nút */ el.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === el && sel) { e.preventDefault(); const s = sel; clear(); onDrop(s._data, s); } }); el.addEventListener('click', e => { if (e.target.closest('.tile')) return; if (sel) { const s = sel; clear(); onDrop(s._data, s); } }); },
        clear,
        get selected() { return sel; },
      };
    }
function makeApi(id) {
  const me = cur;
  const api = {
    rng, shuffle, sfx, A, esc,
    passed: S.lv[id] || [], // các cấp đã qua (chỉ bài có nhiều cấp)
    pick: a => a[Math.floor(rng() * a.length)],
    mochi: (o = {}) => mochi({ ...o, wear: { ...D.games[id].wear, ...(o.wear || {}) } }),
    every(ms, f) { const t = setInterval(() => { if (cur !== me) return clearInterval(t); f(); }, ms); me.timers.push(t); return t; },
    later(ms, f) { const t = setTimeout(() => { if (cur === me) f(); }, ms); me.timers.push(t); return t; },
    loop(f) { const r = { stop: false }; let last = performance.now(); const fr = now => { if (r.stop || cur !== me) return; const dt = Math.min(.05, (now - last) / 1000); last = now; if (f(dt) === false) return; requestAnimationFrame(fr); }; requestAnimationFrame(fr); me.rafs.push(r); return r; },
    onCleanup(f) { me.cleanups.push(f); },
    // Phản ứng sai an toàn: Mèo ngộ nghĩnh + lời nhắn nhẹ nhàng, không kết thúc game
    oops(text, mood = 'shock', ms = 2200) { me.mistakes.push(text); sfx.bad(); log('sai', { id, text }); $('oops').innerHTML = `<div class="ob">${mochi({ mood, size: 110 })}<b>${esc(text)}</b></div>`; $('oops').hidden = false; clearTimeout(api._ot); api._ot = setTimeout(() => { $('oops').hidden = true; }, ms); $('oops').onclick = () => { $('oops').hidden = true; }; },
    yay(text) { sfx.good(); toast(text); },
    // Kéo thả + chạm-chạm (cho điện thoại)
    dnd: makeDnd,
    jarSplit: (root, cb) => jarSplit(root, cb, true),
    // Kết thúc: score 0..1, review [{ok, t, why}]
    done(res) { finish(id, res, me); },
  };
  return api;
}
function starsOf(score) { return score >= .95 ? 3 : score >= .75 ? 2 : score >= .5 ? 1 : 0; }
// Ghi nhận một ngày có ghé chơi (học bài hoặc trả lời Chuyện hôm nay)
function touchStreak() {
  const t = today(); if (S.streak.last !== t) { const y = new Date(); y.setDate(y.getDate() - 1); const ys = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`; S.streak.n = S.streak.last === ys ? S.streak.n + 1 : 1; S.streak.last = t; }
}
function finish(id, res, me) {
  if (cur !== me || me.finished) return; me.finished = true;
  const g = D.games[id], prev = S.stars[id] || 0, s = Math.min(starsOf(res.score), res.maxStars || 3), first = !S.plays[id], wasDone = levelDone(CH.indexOf(chOf(id)));
  S.plays[id] = (S.plays[id] || 0) + 1; S.best[id] = Math.max(S.best[id] || 0, res.score);
  const newStars = Math.max(0, s - prev); S.stars[id] = Math.max(prev, s);
  if (res.level && s && !(S.lv[id] || []).includes(res.level)) S.lv[id] = [...(S.lv[id] || []), res.level].sort();
  let xp = newStars * 25 + (newStars > 0 || first ? 5 : replayXp(id));
  // Quà: qua trạm lần đầu hoặc lên sao thì chắc chắn có; chơi lại không lên sao thì hên xui. Không có tiền thưởng.
  let gift = null;
  // Bài có phần thưởng cố định (Bài 6, Bài 7): lần đầu qua bài nhận XP và đồ thưởng thay cho quà ngẫu nhiên
  const fixed = s && prev === 0 && g.reward ? g.reward.items.map(i => D.shop.find(x => x.id === i)).filter(i => i && !S.owned.includes(i.id)) : [];
  if (fixed.length) { fixed.forEach(i => grantItem(i, id)); gift = { lesson: fixed }; }
  else if (!s) gift = { none: 'Qua trạm (ít nhất 1 sao) để nhận quà.' };
  else if (newStars > 0 || first || Math.random() < M.giftReplay) { const it = drawItem(rollRarity(s)); if (it) { grantItem(it, id); gift = { it }; } else gift = { full: true }; }
  else gift = { none: 'Lần này hộp quà trống.' };
  if (s && !S.monthIds.includes(id)) S.monthIds.push(id); S.monthPlays = S.monthIds.length; if (s) S.pet.vui = clamp(S.pet.vui + 6); const healed = !!(s && g.heal && S.pet.hp < 95); if (healed) S.pet.hp = 100; S.xp += xp; if (res.civic) S.civic += res.civic;
  const lvBefore = level();
  weekMark(id, newStars, s); addMissed(id, res.review); const certUp = certCheck(CH.indexOf(chOf(id)));
  touchStreak();
  let badge = false; if (s === 3 && !S.badges.includes(id)) { S.badges.push(id); badge = true; }
  log('ket_qua', { id, score: Math.round(res.score * 100) / 100, stars: s, mistakes: me.mistakes.length, detail: res.detail, gift: gift && gift.it ? gift.it.id : null, hoi_khoe: healed });
  save(); hud(); const lvUp = level() > lvBefore;
  s ? sfx.win() : sfx.bad();
  const msg = s && s === res.maxStars && s < 3 ? `Qua cấp ${res.level}! Đây là số sao cao nhất của cấp này, chơi cấp sau để lên sao.` : s === 3 ? 'Hoàn hảo! Mochi tự hào về bạn.' : s === 2 ? 'Giỏi lắm! Thêm chút nữa là 3 sao.' : s === 1 ? 'Qua trạm rồi! Đọc phần nhìn lại để lên sao nhé.' : 'Chưa qua trạm, nhưng không sao: thử sai là cách học nhanh nhất!';
  const lc = chOf(id), lci = CH.indexOf(lc), justDone = !wasDone && levelDone(lci) && !S.chests.includes(lc.id), nxIn = lc.games[lc.games.indexOf(id) + 1];
  modal(`<div style="display:grid;justify-items:center;text-align:center;gap:4px"><div style="width:min(320px,100%)">${GM.ribbon(s ? 'Qua trạm!' : 'Thử lại nhé', s === 3 ? '#e59a4a' : s ? '#3f7f58' : '#c9766f', 320)}</div><h2 class="sr-only">${s ? 'Qua trạm!' : 'Thử lại nhé'}</h2><div style="width:120px">${mochi({ mood: s ? 'love' : 'sad', size: 120, wear: D.games[id].wear })}</div><div class="bigstars">${[1, 2, 3].map(i => `<span style="animation-delay:${i * .15}s">${GM.star(i === 2 ? 64 : 52, i <= s)}</span>`).join('')}</div><p style="margin:4px 0">${msg} Đúng ${Math.round(res.score * 100)}%.</p><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">${GM.reward(GM.gem(26), '+' + xp + ' XP', '#e6f6f2')}${res.civic ? GM.reward(GM.star(24), '+' + res.civic + ' Văn Minh', '#eef4ff') : ''}</div>${badge || lvUp ? `<div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center;margin-top:10px">${badge ? `<div style="display:grid;justify-items:center;gap:2px">${GM.badge(id, g.area, true, 76, A.gicon)}<b class="small">Huy hiệu mới: ${esc(g.badge)}</b></div>` : ''}${lvUp ? `<div style="display:grid;justify-items:center;gap:2px">${GM.rank(level(), 76)}<b class="small">Danh hiệu mới: ${esc(D.levels[level()].name)}</b></div>` : ''}</div>` : ''}<div></div></div>
   ${res.criteria ? `<ul class="crit" aria-label="Kết quả theo tiêu chí">${res.criteria.map(c => `<li><b>${esc(c.name)}</b><span>${esc(c.text)}</span><i aria-hidden="true"><i style="width:${Math.round(c.v * 100)}%"></i></i></li>`).join('')}</ul>` : ''}
   ${healed ? '<p style="text-align:center;font-weight:800;color:#2f6a47">Mochi đã được khám và khỏe lại, sức khỏe 100!</p>' : ''}${giftCard(gift)}
   <h3 style="margin-top:14px">Nhìn lại</h3><ul class="review">${(res.review || []).map(r => `<li><span class="t" style="background:${r.ok ? 'var(--emer)' : 'var(--red)'}">${r.ok ? (r.okL || 'Đúng') : (r.noL || 'Chưa đúng')}</span><div>${esc(r.t)}${r.why ? `<small>${esc(r.why)}</small>` : ''}</div></li>`).join('')}</ul>
   <div class="rowb"><button class="btn" id="fa">Chơi lại</button>${justDone ? `<button class="btn go" id="fd">Hoàn thành chương ${esc(lc.name)}! Nhận rương</button>` : nxIn && s ? `<button class="btn" id="fb">Về chương ${esc(lc.name)}</button><button class="btn go" id="fn">Bài tiếp: ${esc(D.games[nxIn].name)}</button>` : `<button class="btn go" id="fb">Về chương ${esc(lc.name)}</button>`}</div>`);
  if (S.tut === 'skill') { const rb = $('sheet').querySelector('.rowb'); rb.innerHTML = `<button class="btn" id="fa">Chơi lại</button><button class="btn go" id="ftut">Tiếp tục hướng dẫn</button>`; $('ftut').onclick = () => { closeModal(); stopGame(); $('play').hidden = true; introShow('gift'); }; }
  if (s) GM.confetti($('sheet'), s * 10 + 6);
  $('fa').onclick = () => { closeModal(); stopGame(); openGame(id); };
  if ($('fn')) $('fn').onclick = () => { closeModal(); stopGame(); openGame(nxIn); };
  if ($('fb')) $('fb').onclick = () => { closeModal(); stopGame(); $('play').hidden = true; show('level', false, lci); };
  if ($('fd')) $('fd').onclick = () => { closeModal(); stopGame(); $('play').hidden = true; log('xong_level', { level: lci + 1 }); show('level', false, lci); openChest(lc.id); };
}

// ======================================================================================
// Trợ lý @be-adulting (skills/be-adulting/SKILL.md chạy bằng Claude, xem be-adulting.js)
// ======================================================================================
let sample = null, downloads = null;
const BA = window.BeAdulting({ D, esc, log, openGame: id => { if (!S) { toast('Bấm Chơi mới để vào trạm này nhé.'); return; } closeModal(); stopGame(); openGame(id); }, unlocked: id => unlocked(id), mochiSvg: () => A.cat({ mood: 'idle', wear: { head: 'mu_bac_si' }, size: 56 }), getSample: () => sample });
$('sosb').onclick = () => { log('mo_tro_ly'); modal(shead('Trợ lý khẩn cấp', 'Cứu nguy tức thì') + '<div id="sosbox"></div>'); BA.mount($('sosbox'), { autofocus: true }); };

// ======================================================================================
// Bắt đầu
// ======================================================================================
function begin(st) { S = st; petFix(S.pet); if (window.LOADER) setTimeout(() => (window.requestIdleCallback || setTimeout)(() => window.LOADER.all()), 2500); CH.forEach((c, ci) => { if (S.chests.includes(c.id)) certCheck(ci); }); $('intro').hidden = true; renderSettings(); { const h = (Date.now() - (S.pet.t || Date.now())) / 36e5; if (h >= 8) petTick(Math.min(4, Math.floor(h / 8))); } $('title').hidden = true; ['top', 'main', 'tabs'].forEach(k => $(k).hidden = false); hud(); { const p = parseHash(location.hash.slice(1)); if (p) show(p[0], true, p[1]); else show('home', true); } if (!S.month) newMonth(true); save(); }
// ---------- Cốt truyện mở đầu (6 bước, bỏ qua được từ bước 2) ----------
const INTRO_STEPS = ['name', 'story', 'home', 'split', 'ready', 'gift'];
const INTRO_LABEL = { name: 'Tên', story: 'Lên phố', home: 'Chỗ ở', split: 'Chia quỹ', ready: 'Bắt đầu', gift: 'Quà' };
function introDots(k) { const i = INTRO_STEPS.indexOf(k); return `<ol class="istep" aria-label="Phần mở đầu: bước ${i + 1} trên ${INTRO_STEPS.length}">${INTRO_STEPS.map((x, j) => `<li class="${j < i ? 'done' : j === i ? 'on' : ''}" ${j === i ? 'aria-current="step"' : ''}><i>${j < i ? '✓' : j + 1}</i><span>${INTRO_LABEL[x]}</span></li>`).join('')}</ol>`; }
function typeText(el, text, done) {
  if (!PREF.motion) { el.textContent = text; done && done(); return () => { }; }
  let i = 0, stop = false, fin = false; el.textContent = ''; el.classList.add('typing');
  const end = () => { if (fin) return; fin = true; stop = true; el.textContent = text; el.classList.remove('typing'); done && done(); };
  const step = () => { if (stop) return; i += 2; el.textContent = text.slice(0, i); if (i < text.length) setTimeout(step, 24); else end(); };
  el.onclick = end; step(); return end;
}
function introShow(k) {
  if (S) { S.intro = k; save(); }
  $('title').hidden = true; ['top', 'main', 'tabs'].forEach(x => $(x).hidden = true); $('intro').hidden = false; $('intro').scrollTop = 0;
  const box = $('iscene'); box.className = 'iscene s-' + k; INTRO[k](box);
  if (S && !['name', 'gift'].includes(k)) box.insertAdjacentHTML('afterbegin', '<button class="ilink iskip" id="iskip">Bỏ qua phần mở đầu</button>');
  const sk = $('iskip'); if (sk) sk.onclick = askSkip;
  const f = box.querySelector('input') || box.querySelector('h1,h2'); if (f) { if (f.matches('h1,h2')) f.tabIndex = -1; f.focus({ preventScroll: true }); }
  log('mo_dau_buoc', { k });
}
function askSkip() {
  modal(shead('Bỏ qua phần mở đầu?') + `<p>Game sẽ tự chọn <b>${S.home ? 'chỗ ở bạn đã chọn' : 'nhà nhỏ'}</b>, chia tiền tháng 1 theo gợi ý và tặng quà của gia đình. Bạn vẫn xem lại cách chơi trong Cẩm nang.</p><div class="rowb"><button class="btn" id="skn">Xem tiếp hướng dẫn</button><button class="btn go" id="sky">Bỏ qua, vào nhà</button></div>`);
  $('skn').onclick = closeModal; $('sky').onclick = () => { closeModal(); autoSetup(); };
}
// Quà gia đình gửi sau bài học đầu tiên (một lần duy nhất)
function giveFamilyGift() {
  if (S.giftGot) return false; S.giftGot = true;
  S.jars.E += 300000; S.monthLog.push(['Quà gia đình gửi', 300000, 'E']); S.pantry.hat = (S.pantry.hat || 0) + 1; S.pantry.cat_vs = (S.pantry.cat_vs || 0) + 1;
  if (!S.owned.includes('khan')) { S.owned.push('khan'); S.wear.neck = 'khan'; } log('nhan_qua', {}); return true;
}
const familyGiftHtml = () => `<div class="rwrow">${GM.reward(GM.coin(26), '+300.000đ vào Quỹ Thiết yếu')}${GM.reward(window.HOME.item('hat', 28), 'Túi hạt khô')}${GM.reward(window.HOME.item('cat_vs', 28), 'Cát vệ sinh')}${GM.reward(thumb('neck', 'khan', 30), 'Khăn choàng')}</div>`;
// Bỏ qua: điền đủ những gì phần mở đầu còn thiếu rồi vào Nhà
function autoSetup() {
  if (!S.home) { const h = D.homes[0]; S.home = h.id; S.rent = h.rent; }
  if (!S.month) newMonth(true);
  if (S.wallet > 0 && S.billsDue) { const v = suggestSplit(S.wallet, BILLS(), null); S.wallet -= v.E + v.G + v.D; ['E', 'G', 'D'].forEach(j => S.jars[j] += v[j]); S.monthLog.push(['Chia vào 3 quỹ (gợi ý)', 0, 'W']); billsList().forEach(([n, x]) => { S.jars.E -= x; S.monthLog.push([n, -x, 'E']); }); S.billsDue = false; }
  giveFamilyGift(); S.intro = 'done'; S.tut = 'done'; log('bo_qua_huong_dan', { at: S.intro }); save(); $('intro').hidden = true; begin(S);
  toast('Đã vào nhà! Quà của gia đình đã nằm trong kho đồ.');
}
const fixedOf = h => h.rent + M.power + M.living;
let introSplit = null;
const INTRO = {
  name(box) {
    box.innerHTML = `${introDots('name')}<div class="icard"><div class="ihero">${ISO.room('nho', ['tham_len', 'cay_xanh'], {}, {}).svg}<div class="icatx" style="left:47%;top:72%">${A.cat({ mood: 'happy', size: 150 })}</div></div>
      <h1>Bạn tên là gì?</h1><p class="muted" style="text-align:center;margin:0">Mochi sẽ gọi bạn bằng tên này.</p>
      <form class="tform" id="tform"><label class="sr-only" for="tname">Tên của bạn</label><input id="tname" maxlength="16" placeholder="Ví dụ: Lan" autocomplete="off"><button class="btn go" type="submit">Tiếp tục</button></form></div>`;
    $('tform').onsubmit = e => { e.preventDefault(); audio(); const n = $('tname').value.trim().slice(0, 16) || 'Sen'; S = fresh(n); S.intro = 'story'; S.tut = 'skill'; S.home = null; S.giftGot = false; log('bat_dau', {}); save(); introShow('story'); };
  },
  // Cốt truyện + phong bì chu cấp gộp làm một màn
  story(box) {
    const d = new Date(), txt = `Hôm nay là ngày ${d.getDate()} tháng ${d.getMonth() + 1} năm ${d.getFullYear()}. Trải qua nhiều đắn đo, ${S.name} quyết định dọn ra ngoài sống xa gia đình để đi học đại học. Mỗi tháng gia đình gửi cho bạn một khoản chu cấp.`;
    box.innerHTML = `${introDots('story')}<div class="icard"><h2>Ngày đầu tự lập</h2><div class="ihero sky"><div class="bus">${ISO.house('nho')}</div><div class="icatx walkin" style="left:60%;top:86%">${A.cat({ mood: 'idle', size: 140, wear: { neck: 'khan' } })}</div><div class="vali3d">${window.HOME.pack('thuoc', 2, 2)}</div></div>
      <p class="itext" id="itx" aria-live="polite" title="Chạm để hiện hết"></p>
      <div class="allow" id="iallow" hidden><div class="envelope sm"><div class="env-back"></div><div class="env-bills">${[1000000, 1000000, 1000000, 500000, 500000, 200000].map((v, k) => `<span style="--k:${k}">${window.HOME.bill(v, 110)}</span>`).join('')}</div><div class="env-front"><b>${vnd(M.allowance)}</b><small>mỗi tháng</small></div></div>
        <div><b>Khoản này phải đủ cho:</b><ul class="needs"><li>Tiền nhà, điện nước</li><li>Ăn uống, đi lại của bạn</li><li>Đồ ăn, cát, sữa tắm cho Mochi</li><li>Sự cố bất ngờ và chút vui chơi</li></ul></div></div>
      <div class="rowb"><button class="btn go" id="inext">Đi tìm chỗ ở</button></div></div>`;
    const reveal = () => { if (!$('iallow') || !$('iallow').hidden) return; $('iallow').hidden = false; sfx.coin(); };
    const skip = typeText($('itx'), txt, reveal);
    $('inext').onclick = () => { if ($('iallow').hidden) { skip(); return; } introShow('home'); };
  },
  // Chọn nhà: mỗi thẻ cho thấy luôn tiền còn lại để chia
  home(box) {
    box.innerHTML = `${introDots('home')}<div class="icard wide"><h2>Chọn chỗ ở</h2><p class="muted" style="margin:0;text-align:center">Chi phí cố định trừ vào Quỹ Thiết yếu mỗi tháng. Giá là số liệu trong game.</p><div class="homes">${D.homes.map(h => `<button class="homecard" data-h="${h.id}"><div class="hpic">${ISO.house(h.id)}</div><b class="hn">${h.name}</b><span class="small muted">${esc(h.size)}</span>
      <table class="hcost"><tr><td>Tiền nhà</td><td>${vnd(h.rent)}</td></tr><tr><td>Điện nước</td><td>${vnd(M.power)}</td></tr><tr><td>Ăn uống, đi lại</td><td>${vnd(M.living)}</td></tr><tr class="left"><td>Còn lại để chia</td><td>${vnd(M.allowance - fixedOf(h))}</td></tr></table>
      <ul>${h.perks.map(p => `<li>${esc(p)}</li>`).join('')}</ul><span class="btn go">Thuê ${h.name.toLowerCase()}</span></button>`).join('')}</div></div>`;
    box.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { const h = D.homes.find(x => x.id === b.dataset.h); S.home = h.id; S.rent = h.rent; log('chon_nha', { id: h.id, rent: h.rent }); sfx.good(); if (!S.month) newMonth(true); introShow('split'); });
  },
  split(box) {
    const h = D.homes.find(x => x.id === S.home);
    if (!S.billsDue) { introShow('ready'); return; }
    box.innerHTML = `${introDots('split')}<div class="icard wide"><h2>Chia tiền tháng 1</h2><p class="muted" style="margin:0;text-align:center">Bạn thuê <b>${h.name}</b>. Chưa chắc thì bấm <b>Chia theo gợi ý</b> rồi chỉnh lại.</p><div id="isplit"></div></div>`;
    jarSplit($('isplit'), r => { introSplit = r; log('chia_quy_dau', { ...r.detail, score: Math.round(r.score * 100) / 100 }); introShow('ready'); }, false, { suggest: true });
  },
  // Gộp "chuẩn bị tâm lý" và "hướng dẫn": vòng chơi 3 bước + vào trạm đầu tiên
  ready(box) {
    const miss = introSplit && introSplit.review.find(x => !x.ok);
    box.innerHTML = `${introDots('ready')}<div class="icard wide"><h2>Sẵn sàng sống tự lập</h2>
      <div class="ithink"><div style="width:110px">${A.cat({ mood: 'happy', size: 110 })}</div><div><p class="itext" id="itx" style="margin:0"></p>
        <div class="jmini">${JARS.map(J => `<span style="--c:${JC[J.id]}">${window.HOME.jar(J.id, S.jars[J.id] / 2000000, 34)}<b>${vnd(S.jars[J.id])}</b><small>${J.short}</small></span>`).join('')}</div>
        ${miss ? `<p class="small" style="margin:6px 0 0;color:#8a4c14"><b>Mẹo:</b> ${esc(miss.why)}</p>` : ''}</div></div>
      <ol class="iloop">
        <li><div class="lic">${A.gicon('vali', 52)}</div><b>Học bài kỹ năng</b><small>${ORDER.length} bài trong ${CH.length} chương: Đời sống, Sức khỏe, Di chuyển. Làm sai có phần Nhìn lại giải thích.</small></li>
        <li><div class="lic">${GM.chest(52, true, '#f2a97e')}</div><b>Nhận quà đồ</b><small>Nội thất, trang phục. Càng nhiều sao càng dễ ra đồ hiếm.</small></li>
        <li><div class="lic">${A.cat({ mood: 'love', size: 52 })}</div><b>Chăm Mochi, trang trí nhà</b><small>Mua đồ bằng đúng quỹ. Qua 3 trạm để nhận chu cấp tháng sau.</small></li>
      </ol>
      <p class="small muted" style="margin:0;text-align:center">Gặp chuyện thật ngoài đời? Nút đỏ <b>SOS</b> trên cùng mở trợ lý khẩn cấp @be-adulting.</p>
      <div class="rowb"><button class="btn" id="ilater">Để sau, vào nhà luôn</button><button class="btn go" id="inext">Chơi trạm đầu: Vali Lên Phố</button></div></div>`;
    typeText($('itx'), `Tháng 1 đã chia xong! Sống xa nhà sẽ có lúc khó khăn, mình học từng kỹ năng một nhé.`);
    $('inext').onclick = () => { S.intro = 'ready'; S.tut = 'skill'; save(); $('intro').hidden = true; begin(S, true); openGame('vali'); };
    $('ilater').onclick = () => { S.intro = 'done'; save(); $('intro').hidden = true; begin(S, true); toast('Chơi trạm Vali Lên Phố bất cứ lúc nào để nhận quà của gia đình.'); };
  },
  gift(box) {
    box.innerHTML = `${introDots('gift')}<div class="icard"><h2>Quà của gia đình</h2><p class="muted" style="text-align:center;margin:0">Bạn đã học xong bài đầu tiên. Gia đình gửi quà động viên!</p>
      <button class="giftbox" id="igift" aria-label="Mở hộp quà"><i class="g-lid"></i><i class="g-box"></i><i class="g-rib"></i></button><div id="igot" hidden></div>
      <div class="rowb"><button class="btn go" id="inext" hidden>Tới Cửa hàng mua đồ ăn cho Mochi</button></div></div>`;
    $('igift').onclick = () => { if ($('igift').classList.contains('open')) return; $('igift').classList.add('open'); sfx.win(); GM.confetti(box.querySelector('.icard'), 34);
      giveFamilyGift(); S.intro = 'done'; S.tut = 'shop'; save();
      $('igot').hidden = false; $('igot').innerHTML = `${familyGiftHtml()}<p style="text-align:center">Tiếp theo: mua một món đồ ăn ở <b>Cửa hàng</b>, rồi học 3 việc chăm Mochi cơ bản.</p>`;
      $('inext').hidden = false; $('inext').focus(); };
    $('inext').onclick = () => { $('intro').hidden = true; begin(S, true); show('shop'); };
  },
};
// ---------- Nhà của Mochi (màn chính sau mở đầu) ----------
let wander = null;
function nextStation() { return nextGame(); }
const PAW = '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="16" rx="5" ry="4.2" fill="#5a3a2e"/><circle cx="5.5" cy="10.5" r="2.2" fill="#5a3a2e"/><circle cx="9.7" cy="6.8" r="2.3" fill="#5a3a2e"/><circle cx="14.3" cy="6.8" r="2.3" fill="#5a3a2e"/><circle cx="18.5" cy="10.5" r="2.2" fill="#5a3a2e"/></svg>';
const DAY = window.Daily({ D, esc, log, save, sfx, toast, modal, shead, mochi, shuffle, openGame, S: () => S, sheet: () => $('sheet'), close: () => closeModal(), streak: () => { touchStreak(); weekDay(); },
  icons: { paw: PAW, gift: GM.chest(40, true) }, cheer: n => { S.pet.vui = clamp(S.pet.vui + n); },
  giveItem: () => { const it = drawItem(1); if (it) grantItem(it, 'tuan'); return it; }, refresh: () => { hud(); if (view === 'home' && $('play').hidden) { DAY.card($('hday')); renderNeeds(); } } });
function renderHome() {
  clearInterval(wander);
  const hs = isoStage($('hbox'), { say: petSay(), night: S.night }); stage = hs;
  hs.needs(k => openNeed(groupOf(k)));
  hs.cat.onclick = () => doPet();
  const bowl = hs.L.A.bowl, [bx, by] = ISO.pct(hs.R, bowl[0], bowl[1]); const bw = document.createElement('div'); bw.className = 'bowlhit'; bw.style.left = bx + '%'; bw.style.top = by + '%'; $('hbox').appendChild(bw);
  wander = setInterval(() => { if (view !== 'home' || document.hidden || !PREF.motion || petBusy || !$('play').hidden) return; const ks = ['center', 'play', 'bowl', 'water', 'desk']; hs.go(ks[Math.floor(Math.random() * ks.length)]); }, 6000);
  renderNeeds();
  const id = nextStation(), c = chOf(id), g = D.games[id], s = S.stars[id] || 0, n = c.games.indexOf(id) + 1;
  $('hnext').innerHTML = `<h2>Bài tiếp theo</h2><div class="nx"><div class="nxi">${A.gicon(id, 64)}</div><div><b class="nxn">${esc(g.name)}</b><div class="small muted">Chương ${esc(c.name)} · Bài ${n} · ${esc(g.verb)}</div><div class="nxs">${[1, 2, 3].map(k => GM.star(20, k <= s)).join('')}</div></div></div><button class="btn go big" id="hgo">Học tiếp</button><button class="btn" id="hmap">Xem các chương</button>`;
  $('hgo').onclick = () => { sfx.tap(); openGame(id); }; $('hmap').onclick = () => show('path');
  renderReviewCard(); DAY.card($('hday'));
}
// ---------- Nút trạng thái kiểu viền % (giống My Talking Tom) ----------
const NEEDG = [
  { id: 'eat', name: 'Ăn uống', keys: ['no', 'nuoc'], ic: 'no' },
  { id: 'wc', name: 'Vệ sinh', keys: ['vs'], ic: 'vs' },
  { id: 'bath', name: 'Tắm', keys: ['sach'], ic: 'sach' },
  { id: 'sleep', name: 'Ngủ', keys: ['nang'], ic: 'nang' },
  { id: 'fun', name: 'Vui chơi', keys: ['vui'], ic: 'vui' },
  { id: 'health', name: 'Sức khỏe', keys: ['hp'], ic: 'hp' },
];
const groupOf = k => (NEEDG.find(g => g.keys.includes(k)) || NEEDG[0]).id;
const gval = g => Math.min(...g.keys.map(k => S.pet[k]));
const TUT_GROUP = { an: 'eat', uong: 'eat', vs: 'wc' };
function renderNeeds() {
  const box = $('hneeds'); if (!box) return;
  const next = S.tut === 'pet' ? TUT_PET.find(([k]) => !(S.tutDone || []).includes(k)) : null;
  box.innerHTML = NEEDG.map(g => { const v = gval(g), low = v < 30;
    return `<button class="nbtn ${low ? 'low' : ''} ${next && TUT_GROUP[next[0]] === g.id ? 'pulse' : ''}" data-ng="${g.id}" style="--v:${v};--c:${low ? '#c23f2c' : GCOL[g.ic]}" aria-label="${g.name}: ${v}%${low ? ', Mochi đang cần' : ''}"><span class="nring"><span class="nin">${window.HOME.stat(g.ic, 30)}</span></span><b>${v}%</b><small>${g.name}</small></button>`; }).join('');
  box.querySelectorAll('[data-ng]').forEach(b => b.onclick = () => { sfx.tap(); openNeed(b.dataset.ng); });
  const c = $('hcoach'); c.hidden = !next; if (next) c.innerHTML = `<b>Học chăm Mochi ${(S.tutDone || []).length + 1}/${TUT_PET.length}:</b> ${next[1]}. Bấm nút tròn đang nhún bên dưới.`;
}
function refreshPet() { if (view !== 'home') return; renderNeeds(); if (stage && !stage.dead && !petBusy) { stage.mood(petMood()); stage.talk(petSay()); stage.needs(k => openNeed(groupOf(k))); } }
function openNeed(gid) {
  const g = NEEDG.find(x => x.id === gid), p = S.pet;
  const act = (k, label, sub, ok = true, ic = g.ic) => `<button class="nact" data-na="${k}" ${ok ? '' : 'aria-disabled="true"'}><span class="nai">${window.HOME.stat(ic, 28)}</span><span><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</span></button>`;
  let body = '';
  if (gid === 'eat') {
    const food = D.food.filter(f => S.pantry[f.id] > 0);
    body = `<h3 class="nh">Tủ thức ăn</h3>${food.length ? `<div class="nfood">${food.map(f => `<button class="nact" data-food="${f.id}"><span class="nai">${window.HOME.item(f.id, 36)}</span><span><b>${esc(f.name)}</b><small>Còn ${S.pantry[f.id]} · no +${f.no}</small></span></button>`).join('')}</div>` : '<p class="muted">Tủ trống trơn! Mua thêm đồ ăn ở Cửa hàng.</p>'}
      <h3 class="nh">Nước uống</h3>${act('uong', 'Cho Mochi uống nước', 'Miễn phí', true, 'nuoc')}`;
  } else if (gid === 'wc') body = act('vs', 'Đưa Mochi đi vệ sinh', (S.litter || 0) >= 3 ? 'Khay cát bẩn, dọn trước đã' : `Khay cát ${S.litter || 0}/3`, (S.litter || 0) < 3) + act('don', 'Dọn khay cát', `Còn ${S.pantry.cat_vs || 0} túi cát`, S.litter > 0 && S.pantry.cat_vs > 0);
  else if (gid === 'bath') body = act('tam', 'Tắm cho Mochi', `Còn ${S.pantry.sua_tam || 0} chai sữa tắm`, S.pantry.sua_tam > 0);
  else if (gid === 'sleep') body = act('ngu', 'Cho Mochi đi ngủ', 'Hồi đầy năng lượng');
  else if (gid === 'fun') body = act('choi', 'Dắt Mochi đi chơi', p.nang < 25 ? 'Mochi mệt, cho ngủ trước' : '+25 vui, tốn năng lượng', p.nang >= 25) + act('hoc', 'Học bài cùng Mochi', (S.hocM || 0) < 3 ? `+5 XP, còn ${3 - (S.hocM || 0)} lần tháng này` : 'Ôn 1 mẹo trong Cẩm nang', p.nang >= 20, 'nang') + act('pet', 'Vuốt ve Mochi', '+3 vui');
  else if (gid === 'health') body = act('vet', `Khám thú y ${vnd(M.vet)}`, p.hp >= 95 ? 'Mochi đang khỏe, chưa cần khám' : 'Nên trả bằng Quỹ Phòng hộ', p.hp < 95) + `<h3 class="nh">Tự làm thủ tục khám</h3>` + ['phong_kham', 'benh_vien'].map(id => `<button class="nact" data-kham="${id}"><span class="nai">${A.gicon(id, 32)}</span><span><b>${esc(D.games[id].name)}</b><small>${p.hp < 95 ? 'Qua bài là Mochi khỏe lại' : 'Tập trước cho quen'}</small></span></button>`).join('');
  const needShop = (gid === 'eat' && !D.food.some(f => S.pantry[f.id] > 0)) || (gid === 'wc' && !(S.pantry.cat_vs > 0)) || (gid === 'bath' && !(S.pantry.sua_tam > 0));
  modal(shead(g.name, 'Mochi') + `<div class="nhead"><div style="width:84px">${mochi({ mood: petMood(), size: 84 })}</div><div style="flex:1">${PSTAT.filter(q => g.keys.includes(q[0])).map(([k, n, c]) => `<div class="pstat" role="meter" aria-label="${n}" aria-valuenow="${p[k]}" aria-valuemin="0" aria-valuemax="100">${window.HOME.stat(k, 22)}<span>${n}</span><span class="pbar2"><i class="${c} ${p[k] < 30 ? 'low' : ''}" style="width:${p[k]}%"></i></span><span style="text-align:right">${p[k]}</span></div>`).join('')}</div></div>
    <div class="nacts">${body}</div>${needShop || gid === 'eat' ? `<div class="rowb"><button class="btn" id="nshop">Mua thêm ở Cửa hàng</button></div>` : ''}`);
  $('sheet').querySelectorAll('[data-na]').forEach(b => b.onclick = () => { if (b.getAttribute('aria-disabled')) { sfx.bad(); toast(b.querySelector('small').textContent); return; } closeModal(); const k = b.dataset.na; if (k === 'pet') doPet(); else ACT[k](); });
  $('sheet').querySelectorAll('[data-kham]').forEach(b => b.onclick = () => { closeModal(); openGame(b.dataset.kham); });
  $('sheet').querySelectorAll('[data-food]').forEach(b => b.onclick = () => { closeModal(); feed(b.dataset.food); });
  if ($('nshop')) $('nshop').onclick = () => { closeModal(); show('shop'); };
  log('mo_nhu_cau', { g: gid });
}
// ---------- Nhiệm vụ (thay thẻ hướng dẫn) ----------
function quests() {
  const q = [], canM = S.monthPlays >= M.minPlays;
  if (S.tut === 'skill') q.push({ tut: true, t: 'Học bài đầu tiên: Vali Lên Phố', d: 'Hướng dẫn: hoàn thành bài này để nhận quà của gia đình.', go: () => openGame('vali'), skip: true });
  if (S.tut === 'shop') q.push({ tut: true, t: 'Mua một món đồ ăn cho Mochi', d: 'Hướng dẫn: vào Cửa hàng, mục Đồ cho Mochi.', go: () => show('shop'), skip: true });
  if (S.tut === 'pet') q.push({ tut: true, t: `Học chăm Mochi ${(S.tutDone || []).length}/${TUT_PET.length}`, d: 'Hướng dẫn: cho Mochi ăn, uống nước và đi vệ sinh bằng các nút tròn ở Nhà.', go: () => show('home'), skip: true, prog: [(S.tutDone || []).length, TUT_PET.length] });
  if (S.wallet > 0) q.push({ t: `Chia ${vnd(S.wallet)} vào 3 quỹ`, d: 'Tiền chu cấp chưa chia thì chưa tiêu được.', go: () => show('vi') });
  if ((!S.tut || S.tut === 'done') && !DAY.done()) q.push({ t: 'Chuyện hôm nay', d: 'Mochi gặp một tình huống nhỏ, giúp Mochi chọn. Khoảng 1 phút.', go: () => { show('home'); DAY.open(); } });
  const nd = topNeed(); if (nd) q.push({ t: `Mochi cần ${NEED_TXT[nd]}`, d: petSay(), go: () => { show('home'); openNeed(groupOf(nd)); } });
  { const w = weekNow(); w.q.forEach(x => { const d = WEEK_Q.find(y => y.k === x.k); if (d) q.push({ week: true, t: d.t, d: x.done ? 'Đã xong, +20 XP.' : d.d + ' Thưởng +20 XP.', go: d.go, prog: [x.prog, x.goal], ready: x.done, done: x.done }); }); }
  q.push({ t: canM ? `Nhận chu cấp tháng ${S.month + 1}` : `Học ${M.minPlays} bài khác nhau trong tháng ${S.month}`, d: canM ? 'Đủ điều kiện sang tháng mới.' : 'Mỗi bài từ 1 sao. Xong thì nhận chu cấp tháng sau.', go: canM ? () => newMonth(false) : () => show('path'), prog: [Math.min(S.monthPlays, M.minPlays), M.minPlays], ready: canM, month: true });
  return q;
}
function renderQuestBtn() {
  const b = $('tquest'); if (!b || !S) return; const q = quests(), n = q.filter(x => !x.month || x.ready).length, tut = q.some(x => x.tut);
  b.innerHTML = `${GM_QUEST(24)}<span class="lbl">Nhiệm vụ</span>${n ? `<span class="qn">${n}</span>` : ''}`; b.classList.toggle('pulse', tut);
  b.setAttribute('aria-label', `Nhiệm vụ${n ? ', ' + n + ' việc cần làm' : ''}`);
}
const GM_QUEST = s => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><rect x="4" y="3" width="16" height="19" rx="3" fill="#fff3c4" stroke="#5b3a32" stroke-width="1.8"/><rect x="8" y="1.5" width="8" height="4" rx="1.5" fill="#d9604a" stroke="#5b3a32" stroke-width="1.6"/><path d="M7.5 10.5l1.5 1.5 3-3M7.5 16.5l1.5 1.5 3-3" fill="none" stroke="#3f7f58" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 11h3M14 17h3" stroke="#5b3a32" stroke-width="1.6" stroke-linecap="round"/></svg>`;
function skipTutorial() { giveFamilyGift(); S.tut = 'done'; S.intro = 'done'; log('bo_qua_huong_dan', { at: 'nhiem_vu' }); save(); hud(); if (view === 'home') renderNeeds(); toast('Đã bỏ qua hướng dẫn. Quà của gia đình đã nằm trong kho đồ.'); }
function openQuests() {
  const q = quests();
  modal(shead('Nhiệm vụ', 'Tháng ' + S.month) + `<ul class="qlist">${q.map((x, i) => `<li class="${x.tut ? 'tut' : ''}"><div class="qic">${x.tut ? GM.star(26) : x.month ? GM.calendar(S.month, 26) : GM_QUEST(26)}</div><div class="qtx">${x.tut ? '<span class="qtag">Hướng dẫn</span>' : ''}<b>${esc(x.t)}</b><small>${esc(x.d)}</small>${x.prog ? `<span class="qbar" aria-hidden="true"><i style="width:${x.prog[0] / x.prog[1] * 100}%"></i></span>` : ''}</div><div class="qbt"><button class="btn ${x.month && !x.ready ? '' : 'go'}" data-q="${i}">${x.month && !x.ready ? 'Chọn bài' : x.month ? 'Nhận' : 'Làm ngay'}</button>${x.skip ? `<button class="ilink" data-qs="${i}">Bỏ qua hướng dẫn</button>` : ''}</div></li>`).join('')}</ul>`);
  $('sheet').querySelectorAll('[data-q]').forEach(b => b.onclick = () => { closeModal(); q[+b.dataset.q].go(); });
  $('sheet').querySelectorAll('[data-qs]').forEach(b => b.onclick = () => { closeModal(); skipTutorial(); });
  log('mo_nhiem_vu', { n: q.length });
}
// ---------- Ví: bấm icon ví mới hiện 3 quỹ ----------
function openWallet() {
  modal(shead('Ví 3 quỹ', 'Tổng ' + vnd(total())) + `<div class="wjars">${JARS.map(J => `<div class="wjar" style="--c:${JC[J.id]}"><div class="wjsvg">${window.HOME.jar(J.id, S.jars[J.id] / 2000000, 72)}</div><b>${vnd(S.jars[J.id])}</b><span>${J.name}</span><small>${esc(J.use)}</small></div>`).join('')}</div>
    ${S.wallet > 0 ? `<div class="incbox" style="margin-top:12px"><b>${vnd(S.wallet)} chưa chia.</b> Chia vào 3 quỹ rồi mới tiêu được.</div>` : ''}
    <div class="rowb">${S.wallet > 0 ? '<button class="btn go" id="wsplit">Chia tiền ngay</button>' : ''}<button class="btn ${S.wallet > 0 ? '' : 'go'}" id="wmore">Sao kê và chuyển quỹ</button></div>`);
  if ($('wsplit')) $('wsplit').onclick = () => { closeModal(); show('vi'); };
  $('wmore').onclick = () => { closeModal(); show('vi'); };
}
// ---------- Mua đồ: người chơi chọn quỹ để trả ----------
function payWith(price, jar, label, onPaid) {
  modal(shead('Trả bằng quỹ nào?', label + ' · ' + vnd(price)) + `<p class="small muted" style="margin:0 0 10px">Chi cho việc gì thì rút từ đúng quỹ đó. Quỹ có nhãn xanh là quỹ đúng mục đích.</p><div class="paylist">${JARS.map(J => { const ok = S.jars[J.id] >= price; return `<button class="paybtn ${J.id === jar ? 'right' : ''}" data-pj="${J.id}" ${ok ? '' : 'aria-disabled="true"'} style="--c:${JC[J.id]}"><span class="pjsvg">${window.HOME.jar(J.id, S.jars[J.id] / 2000000, 44)}</span><span class="pjt"><b>${J.name}</b><small>Còn ${vnd(S.jars[J.id])}${ok ? '' : ' · không đủ'}</small></span>${J.id === jar ? '<span class="pjtag">Đúng mục đích</span>' : ''}</button>`; }).join('')}</div>`);
  $('sheet').querySelectorAll('[data-pj]').forEach(b => b.onclick = () => {
    const j = b.dataset.pj; if (b.getAttribute('aria-disabled')) { sfx.bad(); toast(`${jarOf(j).name} không đủ ${vnd(price)}. Mở Ví để chuyển quỹ nếu thật cần.`); return; }
    closeModal(); if (!spend(j, price, label)) return;
    log('chon_quy', { label, jar: j, right: jar, ok: j === jar });
    if (j !== jar) toast(`Đã trả bằng ${jarOf(j).name}. Lần sau nên dùng ${jarOf(jar).name} cho khoản này nhé.`);
    onPaid(j);
  });
}

// ---------- Màn mở đầu ----------
function toTitle() {
  $('title').hidden = false; $('intro').hidden = true; ['top', 'main', 'tabs'].forEach(k => $(k).hidden = true);
  $('thero').innerHTML = ISO.room('lon', ['den_day', 'tranh', 'thap_cao', 'dem_ngoi'], {}, { outside: true }).svg + `<div class="icatx bob" style="left:47%;top:68%;width:17%">${A.cat({ mood: 'happy', wear: { neck: 'khan' }, size: 170 })}</div>`;
  const s = load(); $('tcont').hidden = !s; if (s) $('tcont').innerHTML = `Tiếp tục <small>${esc(s.name)}</small>`;
  renderSettings();
}
$('tnew').onclick = () => { audio(); sfx.tap(); const s = load(); if (s) { modal(shead('Chơi mới?', 'Bắt đầu lại từ đầu') + `<p>Tiến độ của <b>${esc(s.name)}</b> sẽ bị thay bằng một hành trình mới.</p><div class="rowb"><button class="btn" id="nn1">Giữ tiến độ cũ</button><button class="btn go" id="nn2">Chơi mới</button></div>`); $('nn1').onclick = closeModal; $('nn2').onclick = () => { closeModal(); S = null; introShow('name'); }; } else introShow('name'); };
$('tcont').onclick = () => { audio(); const s = load(); if (!s) return; const old = { allow: 'story', mind: 'ready', skills: 'ready' }, k = old[s.intro] || s.intro; if (s.intro && s.intro !== 'done' && INTRO[k]) { S = s; introShow(k); } else begin(s); };
$('tai').onclick = () => { audio(); log('mo_tro_ly_tieu_de'); modal(shead('Hỏi AI khi khẩn cấp', '@be-adulting') + '<div id="sosbox"></div>'); BA.mount($('sosbox'), { autofocus: true }); };


addEventListener('hashchange', () => { if (!S) return; const p = parseHash(location.hash.slice(1)); if (!p) return; if (!$('play').hidden) { stopGame(); $('play').hidden = true; } if (p[0] !== view || (p[0] === 'level' && p[1] !== curLevel)) show(p[0], true, p[1]); });
window.game = { get scene() { return cur ? 'play' : (S ? 'path' : 'title'); }, get state() { return S; }, open: openGame, press() { }, step() { } };
window.game.intro = k => introShow(k); // dùng cho kiểm thử

if (params.get('scene') === 'figures') {
  $('title').hidden = true; $('figs').hidden = false;
  const F = [['Mochi', A.cat({})], ['Mochi vui', A.cat({ mood: 'happy' })], ['Mochi buồn', A.cat({ mood: 'sad' })], ['Mochi hốt hoảng', A.cat({ mood: 'shock' })], ['Mochi khóc', A.cat({ mood: 'cry' })], ['Mochi cụt cảm xúc', A.cat({ mood: 'grey' })], ['Mochi ngủ', A.cat({ mood: 'sleep' })], ['Cụ Mèo', A.cat({ old: true, fur: '#c9c4bd', fur2: '#a39d96' })], ['Bạn Chó', A.dog({})], ['Bạn Gấu', A.bear({ pack: 'back' })], ['Chuột Cống', A.rat({})], ['Thám tử', A.cat({ wear: { head: 'mu_tham_tu', face: 'kinh_lup' } })], ['Bác sĩ', A.cat({ wear: { head: 'mu_bac_si' } })], ['Thợ máy', A.cat({ wear: { face: 'kinh_bao_ho' } })]].concat(D.shop.filter(i => i.slot !== 'room').map(i => [i.name, A.cat({ mood: 'happy', wear: { [i.slot]: i.id } })]));
  $('figs').innerHTML = F.map(([n, s]) => `<div class="card" style="width:150px;text-align:center;padding:8px">${s}<div style="font-weight:800">${esc(n)}</div></div>`).join('') + `<div class="card" style="width:420px">${A.room({ placed: D.shop.filter(i => i.slot === 'room').map(i => i.id) })}<div style="font-weight:800;text-align:center">Phòng đủ đồ</div></div>`;
} else if (params.get('demo') === '1') { begin(fresh('Lan')); closeModal(); show('home', true); // xem thử không cần đăng nhập
} else if (params.get('tiep') === '1' && load()) { begin(load());
} else if (params.get('game')) { begin(fresh('Sen')); closeModal(); openGame(params.get('game')); }
else toTitle();

if (window.claude && window.claude.use && !EPHEMERAL) {
  window.claude.use('sample').then(s => { sample = s; }).catch(() => { });
  window.claude.use('downloads').then(d => { downloads = d; }).catch(() => { });
  Promise.all([window.claude.use('db'), window.claude.use('user')]).then(async ([db, user]) => { if (!db || !user) return; const id = await user.id(); if (!id) return; dbRef = db.collection('data/users/' + id).doc('save_v2'); const snap = await dbRef.get(); if (!snap.exists) { if (S) save(); return; } const d = snap.data(), l = load(); if (!l || (d.savedAt || 0) > (l.savedAt || 0)) { if (!S) { try { localStorage.setItem(KEY, d.save); } catch (e) { } toTitle(); return; }
    dbHold = true; modal(shead('Có bản lưu mới hơn', 'Đồng bộ') + '<p>Trên tài khoản claude.ai có một bản lưu mới hơn bản bạn đang chơi trên máy này. Bạn muốn dùng bản nào?</p><div class="rowb"><button class="btn" id="synk">Giữ bản trên máy này</button><button class="btn go" id="synr">Dùng bản mới hơn</button></div>');
    $('synk').onclick = () => { dbHold = false; closeModal(); save(); }; $('synr').onclick = () => { try { localStorage.setItem(KEY, d.save); } catch (e) { } location.reload(); }; } }).catch(() => { });
}
}
