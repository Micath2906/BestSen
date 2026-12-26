// PROTOTYPE - NOT FOR PRODUCTION
// Ba bài mới chương Sức khỏe: GAMES.ngu_thi, GAMES.bung_on, GAMES.so_cuu. Nội dung ở health2-data.js.
// Khung giống life-games.js: Dẫn nhập → 3 giai đoạn → Tổng kết, có thêm tiêu chí thứ 4. Dùng lại CSS .lf-* của life-games.js.
// Sai không Game Over: Mochi nhắc nhẹ, giải thích, người chơi chọn lại. Điểm tính theo lần làm đầu.
// Mọi nút ≥44px, bấm được bằng bàn phím, có aria-label. Chế độ giảm chuyển động (html.still) thay bong bóng thở bằng số đếm.
(() => {
const H = window.HEALTH2, L0 = '#5a3a2e';
const K = `stroke="${L0}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`, K2 = `stroke="${L0}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
const still = () => document.documentElement.classList.contains('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = v => Math.max(0, Math.min(1, v)), sum = a => a.reduce((x, y) => x + y, 0);
const review = (ok, t, why, noL) => ({ ok, t, why, noL });
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * k).toString(16).padStart(2, '0')).join('');
// Lồng hình nhân vật (svg của art.js) vào trong một cảnh svg
const nest = (s, x, y, w) => s.replace(/^<svg[^>]*viewBox="([^"]+)"[^>]*>/, (m, vb) => { const p = vb.split(/[ ,]+/).map(Number); return `<svg x="${x}" y="${y}" width="${w}" height="${(w * p[3] / p[2]).toFixed(1)}" viewBox="${vb}" overflow="visible">`; });
const txt = (x, y, s, size = 18, fill = L0, anchor = 'middle', w = 800) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="'Baloo 2',sans-serif" font-weight="${w}" font-size="${size}" fill="${fill}">${s}</text>`;

const css = document.createElement('style');
css.textContent = `
.h2-two{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:18px;align-items:start}
@media(max-width:860px){.h2-two{grid-template-columns:minmax(0,1fr)}}
.h2-card{border:3px solid ${L0};border-radius:20px;background:#fff;box-shadow:0 5px 0 ${L0};padding:14px 16px}
.h2-card h3{margin:0 0 6px;font:800 19px/1.3 'Baloo 2',sans-serif}
.h2-card p{margin:0 0 8px;line-height:1.5}
.h2-k{display:inline-block;font:800 13px/1 'Baloo 2',sans-serif;color:#fff;background:#6b5bb8;border-radius:8px;padding:4px 8px;margin-bottom:6px}
.h2-read{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}
.h2-read>div{border:3px solid ${L0};border-radius:14px;background:#fff8ec;padding:6px 10px;text-align:center;font-weight:700}
.h2-read b{display:block;font:800 30px/1.1 'Baloo 2',sans-serif;font-variant-numeric:tabular-nums;color:#3b2a20}
.h2-read .ok b{color:#2f6a47}.h2-read .lo b,.h2-read .hi b{color:#b8452f}
.h2-ctl{display:grid;grid-template-columns:48px minmax(0,1fr) 48px;gap:8px;align-items:center}
.h2-step{width:48px;height:48px;border:3px solid ${L0};border-radius:14px;background:#fff;box-shadow:0 3px 0 ${L0};font:800 24px/1 'Baloo 2',sans-serif;color:${L0};cursor:pointer;padding:0}
.h2-step:active{transform:translateY(2px);box-shadow:0 1px 0 ${L0}}
.h2-range{-webkit-appearance:none;appearance:none;width:100%;height:48px;background:transparent;cursor:pointer;margin:0;touch-action:none}
.h2-range::-webkit-slider-runnable-track{height:16px;border-radius:999px;border:3px solid ${L0};background:linear-gradient(90deg,var(--c,#8f86d8) var(--p,0%),#fff7e8 var(--p,0%))}
.h2-range::-moz-range-track{height:12px;border-radius:999px;border:3px solid ${L0};background:linear-gradient(90deg,var(--c,#8f86d8) var(--p,0%),#fff7e8 var(--p,0%))}
.h2-range::-webkit-slider-thumb{-webkit-appearance:none;width:34px;height:34px;margin-top:-12px;border-radius:50%;background:#ffd256;border:3px solid ${L0};box-shadow:0 3px 0 ${L0}}
.h2-range::-moz-range-thumb{width:28px;height:28px;border-radius:50%;background:#ffd256;border:3px solid ${L0};box-shadow:0 3px 0 ${L0}}
.h2-range:focus-visible,.h2-step:focus-visible,.h2-notch button:focus-visible,.h2-o:focus-visible,.h2-tile:focus-visible,.h2-hit:focus-visible{outline:4px solid #2f6f99;outline-offset:3px}
.h2-ticks{display:flex;justify-content:space-between;font-size:13px;font-weight:800;color:#6b4a3f;margin:0 56px 10px}
.h2-notch{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:4px 0 12px}
.h2-notch button{min-height:48px;border:3px solid ${L0};border-radius:14px;background:#fff;font:800 14px/1.2 'Baloo 2',sans-serif;color:#3b2a20;cursor:pointer;padding:4px 6px}
.h2-notch button[aria-pressed=true]{background:var(--c);color:#fff}
.h2-sticky{position:relative;margin:-14px auto 16px;max-width:560px;background:#fff3a6;border:3px solid ${L0};border-radius:6px 6px 22px 6px;box-shadow:0 6px 0 ${L0};padding:18px 20px 16px;transform:rotate(-1.2deg);font:700 21px/1.45 'Baloo 2',sans-serif;z-index:1}
.h2-sticky::before{content:"";position:absolute;left:50%;top:-14px;width:84px;height:24px;margin-left:-42px;background:#ffffffb0;border:2px dashed #c9a27a;transform:rotate(2deg)}
.h2-sticky small{display:block;font:800 13px/1 'Baloo 2',sans-serif;color:#8f5a00;margin-bottom:6px}
.h2-help{border:4px solid #b03f2b;border-radius:22px;background:#fff1ec;box-shadow:0 6px 0 #b03f2b;padding:16px 18px;display:grid;grid-template-columns:72px minmax(0,1fr);gap:14px;align-items:start}
.h2-help h3{margin:0 0 6px;font:800 21px/1.25 'Baloo 2',sans-serif;color:#a53421}.h2-help p{margin:0 0 8px;font-size:17px;line-height:1.55;font-weight:700}
.h2-help .tag{display:inline-block;font-size:13px;font-weight:800;color:#6b4a3f;background:#fff;border:2px solid #e3b7a8;border-radius:8px;padding:2px 8px}
.h2-help svg.sos{width:72px;height:72px}
@media(max-width:520px){.h2-help{grid-template-columns:minmax(0,1fr)}.h2-help svg.sos{width:56px;height:56px}}
.h2-breath{display:grid;place-items:center;min-height:min(56vh,380px);border:3px solid ${L0};border-radius:24px;box-shadow:0 6px 0 ${L0};background:radial-gradient(circle at 50% 45%,#eaf6ff,#cfe3f4 60%,#b9d3ec);position:relative;overflow:hidden}
.h2-bub{position:relative;width:min(300px,64vw);aspect-ratio:1;display:grid;place-content:center;justify-items:center;gap:2px}
.h2-bub>i{position:absolute;inset:0;border-radius:50%;border:4px solid ${L0};background:radial-gradient(circle at 35% 30%,#fff 0 10%,#bfe6ff 11% 60%,#8fc6ec);transform:scale(.5);transition:transform 4s linear;box-shadow:inset -10px -14px 0 #7fb2dc66}
.h2-bub.big>i{transform:scale(1)}
.h2-bub b,.h2-bub span{position:relative;background:#ffffffc8;border-radius:12px;padding:0 10px}
.h2-bub b{font:800 clamp(20px,4.6vw,28px)/1.2 'Baloo 2',sans-serif;color:#24456a}
.h2-bub span{font:900 clamp(32px,8vw,52px)/1.1 'Baloo 2',sans-serif;color:#24456a;font-variant-numeric:tabular-nums}
.h2-breath .mo{position:absolute;left:12px;bottom:6px;width:clamp(70px,14vw,110px)}.h2-breath .mo svg{width:100%!important;height:auto!important;display:block}
.still .h2-bub>i,.h2-bub.still>i{transform:scale(.8)!important;transition:none}
.still .h2-bub span,.h2-bub.still span{font-size:clamp(56px,14vw,88px)}
@media(prefers-reduced-motion:reduce){.h2-bub>i{transform:scale(.8)!important;transition:none}.h2-bub span{font-size:clamp(56px,14vw,88px)}}
.h2-dots{display:flex;gap:10px;justify-content:center;margin:12px 0 4px}.h2-dots i{width:30px;height:30px;border-radius:50%;border:3px solid ${L0};background:#fff}.h2-dots i.on{background:#7fb77e}.h2-dots i.cur{background:#ffd256}
.h2-hit{position:absolute;transform:translate(-50%,-50%);min-width:44px;min-height:44px;border:0;background:transparent;border-radius:14px;cursor:zoom-in;padding:0}
.h2-hit:hover{background:#ffffff2e;box-shadow:inset 0 0 0 3px #ffffffa0}
.h2-hit.found{box-shadow:inset 0 0 0 4px #2f6a47,0 0 0 4px #fff;background:#ffffff38;cursor:default}
.h2-hit.found::after{content:"✓";position:absolute;right:-10px;top:-10px;width:28px;height:28px;border-radius:50%;background:#2f6a47;color:#fff;font-weight:900;display:grid;place-items:center;border:3px solid #fff}
.h2-hit.safe{box-shadow:inset 0 0 0 3px #ffffffcc}
.h2-hit.missed{box-shadow:inset 0 0 0 4px #b03f2b,0 0 0 4px #fff;background:#ffffff38}
.h2-hit.nope{animation:h2no .4s}@keyframes h2no{25%{transform:translate(calc(-50% - 5px),-50%)}75%{transform:translate(calc(-50% + 5px),-50%)}}
.h2-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:12px}
.h2-tile{display:grid;justify-items:center;align-content:start;gap:4px;min-height:132px;padding:10px 8px;border:3px solid ${L0};border-radius:18px;background:#fff;box-shadow:0 4px 0 ${L0};font:800 15px/1.25 'Baloo 2',sans-serif;color:#3b2a20;cursor:pointer;text-align:center}
.h2-tile svg{width:60px;height:60px;overflow:visible}.h2-tile small{font-size:12.5px;font-weight:800;color:#6b4a3f}
.h2-tile:hover{transform:translateY(-2px)}
.h2-tile[aria-pressed=true]{background:#dff1e2;border-color:#2f6a47}.h2-tile[aria-pressed=true] small{color:#24593a}
.h2-tile.no{background:#fde0d9;border-style:dashed;box-shadow:none;cursor:default}.h2-tile.no small{color:#a53421}
.h2-red{border:4px solid #b03f2b;border-radius:22px;background:#fff;box-shadow:0 6px 0 #b03f2b;padding:16px 18px}
.h2-red h3{margin:0 0 10px;font:800 21px/1.25 'Baloo 2',sans-serif;color:#a53421;display:flex;gap:10px;align-items:center}
.h2-red ul{list-style:none;margin:0 0 12px;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.h2-red li{display:flex;gap:8px;align-items:center;border:2.5px solid #e3b7a8;border-radius:14px;background:#fff6f2;padding:8px 10px;font-weight:800}
.h2-red li i{flex:none;width:14px;height:14px;border-radius:50%;background:#d9604a;border:2px solid ${L0}}
.h2-red p{margin:0;font-weight:800;font-size:17px}
@media(max-width:560px){.h2-red ul{grid-template-columns:minmax(0,1fr)}}
.h2-q .h2-pg{font:800 14px/1 'Baloo 2',sans-serif;color:#6b4a3f;margin-bottom:6px;display:flex;gap:6px;align-items:center}
.h2-q .h2-pg i{width:22px;height:8px;border-radius:9px;border:2px solid ${L0};background:#fff}.h2-q .h2-pg i.on{background:#ffd256}.h2-q .h2-pg i.done{background:#7fb77e}
.h2-opts{display:grid;gap:10px;margin-top:10px}
.h2-o{min-height:52px;padding:8px 14px;border:3px solid ${L0};border-radius:14px;background:#fffdf6;font:700 16px/1.4 inherit;font-family:inherit;color:#3b2a20;text-align:left;cursor:pointer;box-shadow:0 3px 0 ${L0}}
.h2-o:hover{background:#fff3c4}.h2-o:disabled{background:#f6efe6;color:#6b5243;cursor:default;box-shadow:none;opacity:.8}.h2-o.tried{background:#fde0d9;border-style:dashed;text-decoration:line-through;opacity:1}
.h2-o.right{background:#dff1e2;border-color:#2f6a47;text-decoration:none;border-style:solid;color:#24593a}
.h2-err{margin:10px 0 0;font-weight:800;color:#a53421;line-height:1.45}.h2-err:empty{display:none}
.h2-note{margin:10px 0 0;font-size:13px;color:#6b4a3f;font-weight:700}
.h2-find{max-width:min(100%,calc((100vh - 280px)*1.78));margin:0 auto}
.h2-scene-sm{max-width:560px;margin:0 auto 14px}
`;
document.head.appendChild(css);

// ---------- Icon giai đoạn (32×32) ----------
const P = (g) => `<svg viewBox="0 0 32 32" aria-hidden="true">${g}</svg>`;
const PH = {
  moon: P(`<path d="M20 4a12 12 0 1 0 8 18A10 10 0 0 1 20 4z" fill="#ffd98a" ${K2}/><path d="M7 7l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#fff" ${K2}/>`),
  sign: P(`<rect x="4" y="5" width="24" height="23" rx="3" fill="#fff" ${K2}/><path d="M4 11h24" ${K2}/><rect x="9" y="15" width="9" height="9" rx="1" fill="#fff3a6" ${K2} transform="rotate(-6 13 19)"/><path d="M10 2v6M22 2v6" ${K2}/>`),
  wind: P(`<circle cx="16" cy="16" r="12" fill="#bfe6ff" ${K2}/><path d="M9 14h11a3 3 0 1 0-3-3M9 19h13a3 3 0 1 1-3 3" fill="none" ${K2}/>`),
  tu: P(`<rect x="7" y="3" width="18" height="27" rx="4" fill="#bfe6ff" ${K2}/><path d="M7 13h18M11 7v3M11 17v4" ${K2}/>`),
  cart: P(`<path d="M4 6h24l-3 4H7z" fill="#d9604a" ${K2}/><rect x="6" y="13" width="20" height="10" rx="2" fill="#ffd98a" ${K2}/><circle cx="10" cy="26" r="3" fill="#fff" ${K2}/><circle cx="22" cy="26" r="3" fill="#fff" ${K2}/><path d="M7 10v3M25 10v3" ${K2}/>`),
  dem: P(`<circle cx="16" cy="17" r="12" fill="#fff" ${K2}/><path d="M16 9v8l-5 3" fill="none" ${K2}/><path d="M24 3a5 5 0 1 0 5 6 4 4 0 0 1-5-6z" fill="#ffd98a" ${K2}/>`),
  bong: P(`<path d="M5 15h20a10 8 0 0 1-20 0z" fill="#8a837c" ${K2}/><path d="M25 15h4" ${K2}/><path d="M11 10c-2-3 2-4 0-7M17 10c-2-3 2-4 0-7" stroke="#e59a4a" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M8 27q8-3 16 0" stroke="#4fb3ea" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  bang: P(`<rect x="3" y="11" width="26" height="11" rx="5.5" fill="#f7cfae" ${K2} transform="rotate(-30 16 16)"/><rect x="11" y="10" width="10" height="12" fill="#fff" ${K2} transform="rotate(-30 16 16)"/><g fill="#e3b28f" transform="rotate(-30 16 16)"><circle cx="14" cy="14" r="1"/><circle cx="18" cy="14" r="1"/><circle cx="14" cy="18" r="1"/><circle cx="18" cy="18" r="1"/></g>`),
  nang: P(`<circle cx="16" cy="16" r="7" fill="#ffd256" ${K2}/><path d="M16 2v4M16 26v4M2 16h4M26 16h4M6 6l3 3M23 23l3 3M26 6l-3 3M9 23l-3 3" ${K2}/>`),
};

// ---------- Icon đồ vật (64×64) ----------
const I = {
  oresol: `<path d="M14 8h36l-3 6 3 6v34a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V20l3-6z" fill="#cfe9f5" ${K2}/><path d="M14 20h36" ${K2}/><path d="M32 28c-6 8-8 11-8 15a8 8 0 0 0 16 0c0-4-2-7-8-15z" fill="#4fb3ea" ${K2}/><path d="M29 44a4 4 0 0 0 4 3" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  binh_nuoc: `<path d="M24 4h16v8l5 7v35a6 6 0 0 1-6 6H25a6 6 0 0 1-6-6V19l5-7z" fill="#dff3ff" ${K2}/><rect x="23" y="2" width="18" height="7" rx="2" fill="#4fb3ea" ${K2}/><path d="M19 30h26v24a6 6 0 0 1-6 6H25a6 6 0 0 1-6-6z" fill="#8fd0f0" opacity=".75"/><path d="M25 22v26" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  dien_thoai: `<rect x="17" y="4" width="30" height="56" rx="7" fill="#4b5f78" ${K2}/><rect x="21" y="11" width="22" height="38" rx="2" fill="#dff0fb"/><path d="M25 20h14M25 27h10" stroke="#8fb8de" stroke-width="3" stroke-linecap="round"/><path d="M25 35h12a3 3 0 0 1 3 3v3l-3-2H25z" fill="#9cc9a8"/><circle cx="32" cy="54" r="2" fill="#fff"/>`,
  so_ghi: `<rect x="12" y="6" width="40" height="52" rx="4" fill="#fffdf6" ${K2}/><path d="M12 14h40" stroke="#f4a4b0" stroke-width="3"/><path d="M19 24h20M19 32h26M19 40h16" stroke="#8fb8de" stroke-width="3" stroke-linecap="round"/><path d="M42 44l10-10 4 4-10 10-6 2z" fill="#ffd256" ${K2}/>`,
  khang_sinh: `<rect x="8" y="14" width="48" height="36" rx="8" fill="#e9eef3" ${K2}/>${[0, 1, 2].map(c => [0, 1].map(r => `<ellipse cx="${20 + c * 12}" cy="${26 + r * 12}" rx="4.5" ry="3.5" fill="#fff" ${K2}/>`).join('')).join('')}<path d="M40 38l8 8" stroke="#b8c2cc" stroke-width="2"/>`,
  thuoc_ban: `<rect x="18" y="16" width="28" height="40" rx="7" fill="#f6c76b" ${K2}/><rect x="16" y="8" width="32" height="10" rx="3" fill="#fff" ${K2}/><circle cx="32" cy="36" r="8" fill="#a8764d" ${K2}/><circle cx="26.5" cy="29.5" r="3" fill="#a8764d" ${K2}/><circle cx="37.5" cy="29.5" r="3" fill="#a8764d" ${K2}/><circle cx="29" cy="35" r="1.2" fill="${L0}"/><circle cx="35" cy="35" r="1.2" fill="${L0}"/>`,
  tra_sua: `<path d="M18 20h28l-4 38H22z" fill="#e9cfae" ${K2}/><path d="M15 15h34l-2 5H17z" fill="#fff8ec" ${K2}/><path d="M36 15l6-12" stroke="#f4a4b0" stroke-width="4" stroke-linecap="round"/><g fill="${L0}"><circle cx="27" cy="50" r="3"/><circle cx="35" cy="51" r="3"/><circle cx="31" cy="44" r="3"/></g>`,
  sos: `<circle cx="32" cy="32" r="28" fill="#fff" ${K}/><path d="M32 14v36M14 32h36" stroke="#d9604a" stroke-width="10" stroke-linecap="round"/><circle cx="32" cy="32" r="28" fill="none" stroke="#d9604a" stroke-width="3" stroke-dasharray="4 6"/>`,
};
const ic = id => `<svg viewBox="0 0 64 64" aria-hidden="true">${I[id] || ''}</svg>`;
const sparkle = (x, y, d = 0) => `<svg class="lf-spark" style="left:${x}%;top:${y}%;animation-delay:${d}s" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#fff" stroke="#ffd256" stroke-width="1.5"/></svg>`;
const decorPic = id => `<span class="lf-ic" style="width:60px;height:60px">${window.ISO && ISO.thumb ? ISO.thumb(id) : ''}</span>`;
const decorName = id => ((window.DATA.shop || []).find(i => i.id === id) || { name: id }).name;

// =====================================================================================
// KHUNG BÀI: dẫn nhập → các giai đoạn → tổng kết (+ tiêu chí thứ 4 tùy chọn)
// phase.play(box, next) ; next(điểm 0..1, [review], chữ hiển thị tùy chọn)
// =====================================================================================
function lesson(st, api, cfg) {
  const $ = id => st.querySelector('#' + id), scores = [], texts = [], reviews = [];
  st.classList.add('lf'); api.onCleanup(() => st.classList.remove('lf'));
  const steps = i => `<ol class="lf-steps" aria-label="Giai đoạn ${i + 1} trên ${cfg.phases.length}">${cfg.phases.map((p, j) => `<li class="${j < i ? 'done' : j === i ? 'on' : ''}" ${j === i ? 'aria-current="step"' : ''}><span class="pb">${PH[p.ic]}</span><span class="nm">${p.name}</span></li>`).join('')}</ol>`;
  const talk = (mood, html) => `<div class="lf-talk"><div>${api.mochi({ mood, size: 120 })}</div><div class="lf-bub">${html}</div></div>`;
  api.coach = (text, mood = 'happy') => { const c = st.querySelector('.lf-coach'); if (!c) return; c.querySelector('.mo').innerHTML = api.mochi({ mood, size: 64 }); c.querySelector('.bb').textContent = text; };
  st.innerHTML = `<div class="sw">${cfg.scene ? `<div class="lf-scene" style="margin-bottom:16px">${cfg.scene()}</div>` : ''}${talk('happy', `<b class="t">${api.esc(cfg.title)}</b>${api.esc(cfg.story)}`)}
    <ul class="lf-plan" aria-label="Các giai đoạn">${cfg.phases.map((p, j) => `<li>${PH[p.ic]}<span>${j + 1}. ${p.name}<small>${p.short}</small></span></li>`).join('')}</ul>
    ${cfg.note ? `<p class="small muted" style="margin:12px 0 0">${api.esc(cfg.note)}</p>` : ''}
    <div class="lf-go"><button class="btn go big" id="lfgo">Bắt đầu giúp Mochi</button></div></div>`;
  $('lfgo').onclick = () => { api.sfx.tap(); run(0); };
  function run(i) {
    if (i >= cfg.phases.length) return end();
    const ph = cfg.phases[i];
    st.innerHTML = `<div class="sw"><div class="lf-top">${steps(i)}<div class="lf-coach" aria-live="polite"><div class="mo">${api.mochi({ mood: 'happy', size: 64 })}</div><div class="bb">${api.esc(ph.hint)}</div></div></div><h2 class="lf-rib">${ph.name}</h2><div id="lfb"></div></div>`;
    const tw = document.getElementById('toasts'); if (tw) tw.replaceChildren();
    st.scrollTop = 0; const h = st.querySelector('h2'); h.tabIndex = -1; h.focus({ preventScroll: true });
    let used = false;
    ph.play($('lfb'), (score, rv = [], text) => { if (used) return; used = true; scores[i] = clamp(score); texts[i] = text; reviews.push(...rv); api.later(still() ? 50 : 400, () => run(i + 1)); });
  }
  function end() {
    const crit = cfg.phases.map((p, j) => ({ name: p.name, v: scores[j], text: texts[j] || Math.round(scores[j] * 100) + '% đúng ngay lần đầu', ic: p.ic }));
    if (cfg.criterion4) { const c = cfg.criterion4(); crit.push({ name: c.name, v: clamp(c.v), text: c.text, ic: c.ic }); }
    const score = sum(crit.map(c => c.v)) / crit.length;
    st.innerHTML = `<div class="sw">${cfg.final ? `<div class="lf-scene dim" id="lffin" style="margin-bottom:14px">${cfg.final()}</div>` : ''}
      ${talk(score >= .75 ? 'love' : 'happy', `<b class="t">Thông điệp</b>${api.esc(cfg.lesson)}`)}
      <div class="lf-score">${crit.map(c => `<div>${PH[c.ic] || ''}<span><b>${api.esc(c.name)}</b><span class="pct">${Math.round(c.v * 100)}%</span><span class="bar"><i style="width:${c.v * 100}%"></i></span></span></div>`).join('')}</div>
      <div class="lf-gift" aria-label="Phần thưởng khi qua bài lần đầu">${cfg.reward.items.map(id => `<span>${decorPic(id)}${api.esc(decorName(id))}<small>Quà lần đầu qua bài</small></span>`).join('')}</div>
      <div class="lf-go"><button class="btn go big" id="lfend">Xem kết quả</button></div></div>`;
    if (cfg.final) { const f = $('lffin'); setTimeout(() => f && f.classList.remove('dim'), 60); }
    st.scrollTop = 0; $('lfend').focus({ preventScroll: true });
    $('lfend').onclick = () => api.done({ score, review: reviews, criteria: crit.map(({ name, v, text }) => ({ name, v, text })), detail: { phases: scores, ...(cfg.detail ? cfg.detail() : {}) } });
  }
}
// Nút "tiếp tục" dưới khung giải thích
function cont(api, host, label, f) {
  host.insertAdjacentHTML('beforeend', `<div class="lf-go"><button class="btn go big" data-next>${api.esc(label)}</button></div>`);
  const b = host.querySelector('[data-next]'); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' });
  b.onclick = () => { b.disabled = true; api.sfx.tap(); f(); };
}
const pop = (api, title, body, warn) => `<div class="lf-pop solo ${warn ? 'warn' : ''}"><div><b>${api.esc(title)}</b>${body ? `<p>${api.esc(body)}</p>` : ''}</div></div>`;

// =====================================================================================
// Soi điểm nguy trong tranh (dùng cho Bụng Ơi Đừng Giận P1, P2). Đồng hồ nhẹ nhàng, dừng khi đọc giải thích.
// =====================================================================================
function finder(api, box, o, next) {
  const esc = api.esc, found = new Set(), safeTaps = new Set(); let t = o.seconds, paused = false, over = false;
  box.innerHTML = `<div class="lf-hud"><div class="lf-found" role="group" aria-label="Điểm nguy đã tìm: 0 trên ${o.find.length}" id="fs">${o.find.map(h => `<i data-f="${h.id}"></i>`).join('')}</div><div class="lf-clock"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="28" r="20" fill="#fff" ${K}/><circle id="hring" cx="26" cy="28" r="15" fill="none" stroke="#e59a4a" stroke-width="8" stroke-dasharray="94.2" stroke-dashoffset="0" transform="rotate(-90 26 28)"/><path d="M26 28v-9" ${K}/></svg><span>Còn <b id="hs">${t}</b> giây</span></div></div>
    <div class="lf-scene h2-find" id="sc">${o.svg}</div><div id="hp" aria-live="polite"></div>`;
  const q = id => box.querySelector('#' + id), hb = {};
  api.shuffle([...o.find.map(h => [h, true]), ...o.safe.map(s => [s, false])]).forEach(([x, isH]) => {
    const [l, tp, w, h] = x.hit, b = document.createElement('button');
    b.className = 'h2-hit'; b.style.cssText = `left:${l + w / 2}%;top:${tp + h / 2}%;width:${w}%;height:${h}%`;
    b.setAttribute('aria-label', 'Soi: ' + x.name); b.onclick = () => click(x, isH, b); q('sc').appendChild(b); if (isH) hb[x.id] = b;
  });
  function click(x, isH, b) {
    if (over) return;
    if (!isH) { safeTaps.add(x.id); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope', 'safe'); api.sfx.tap(); q('hp').innerHTML = pop(api, `${x.name}: ${o.safeMsg}`, ''); api.coach(o.safeMsg, 'happy'); return; }
    if (found.has(x.id)) return;
    found.add(x.id); b.classList.add('found'); b.setAttribute('aria-label', x.name + ', đã tìm thấy'); api.sfx.good();
    const slot = box.querySelector(`[data-f="${x.id}"]`); slot.classList.add('on'); slot.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 17l6 6 11-13" fill="none" stroke="#2f6a47" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    q('fs').setAttribute('aria-label', `Điểm nguy đã tìm: ${found.size} trên ${o.find.length}`);
    paused = true; const all = found.size === o.find.length;
    api.coach(all ? `Tìm đủ ${o.find.length} điểm nguy rồi, tinh mắt quá!` : `Tìm thấy ${found.size}/${o.find.length}! Đọc rồi soi tiếp nhé.`, 'love');
    q('hp').innerHTML = `<div class="lf-pop"><svg class="pi" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3l14 25H2z" fill="#ffd256" ${K2}/><path d="M16 12v7" stroke="${L0}" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="23.5" r="1.8" fill="${L0}"/></svg><div><b>${esc(x.name)}</b><p><span class="lab g">Nên làm</span>${esc(x.fix)}</p><div class="lf-go" style="margin-top:8px"><button class="btn go" id="hok">${all ? 'Tiếp tục' : 'Đã hiểu, soi tiếp'}</button></div></div></div>`;
    q('hok').focus({ preventScroll: true }); q('hok').scrollIntoView({ block: 'nearest' });
    q('hok').onclick = () => { paused = false; q('hp').innerHTML = ''; if (all) finish(); else b.focus({ preventScroll: true }); };
  }
  const timer = api.every(1000, () => { if (paused || over) return; t--; q('hs').textContent = t; q('hring').setAttribute('stroke-dashoffset', (94.2 * (1 - t / o.seconds)).toFixed(1)); if (t === 10) api.coach('Còn 10 giây, bình tĩnh soi tiếp nhé!', 'shock'); if (t <= 0) finish(); });
  function finish() {
    if (over) return; over = true; clearInterval(timer);
    const miss = o.find.filter(h => !found.has(h.id)); miss.forEach(h => hb[h.id].classList.add('missed'));
    q('hp').innerHTML = (miss.length ? `<div class="lf-pop warn solo"><div><b>Hết giờ! Còn ${miss.length} điểm nguy chưa thấy (viền đỏ):</b>${miss.map(h => `<p><b>${esc(h.name)}.</b> ${esc(h.fix)}</p>`).join('')}</div></div>` : '');
    cont(api, q('hp'), o.nextLabel, () => next(found.size / o.find.length, o.find.map(h => review(found.has(h.id), `Phát hiện: ${h.name}`, h.fix, 'Bỏ sót')), `Tìm ra ${found.size}/${o.find.length} điểm nguy`));
  }
}

// =====================================================================================
// Câu hỏi nhiều lựa chọn từng bước (Sơ Cứu Nhanh Tay). o[0] đúng; nguy: lựa chọn nguy hiểm
// =====================================================================================
function quiz(api, host, n, k, N, onRight, onNguy) {
  const order = api.shuffle(n.o.map((_, i) => i)); let first = true;
  host.innerHTML = `<div class="h2-card h2-q"><div class="h2-pg" aria-label="Bước ${k + 1} trên ${N}">${Array.from({ length: N }, (_, j) => `<i class="${j < k ? 'done' : j === k ? 'on' : ''}"></i>`).join('')}<span>Bước ${k + 1}/${N}</span></div><h3 id="qq">${api.esc(n.q)}</h3><div class="h2-opts" role="group" aria-labelledby="qq">${order.map(i => `<button class="h2-o" data-i="${i}">${api.esc(n.o[i])}</button>`).join('')}</div><p class="h2-err" role="alert"></p><div id="qn"></div></div>`;
  const bs = [...host.querySelectorAll('.h2-o')];
  bs.forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (i === 0) { bs.forEach(x => x.disabled = true); b.classList.add('right'); b.disabled = false; b.setAttribute('aria-disabled', 'true'); b.onclick = null; api.sfx.good(); host.querySelector('.h2-err').textContent = ''; onRight(first, host.querySelector('#qn')); return; }
    first = false; b.disabled = true; b.classList.add('tried'); const bad = (n.nguy || []).includes(i); if (bad) onNguy();
    api.oops(bad ? 'Ối, cách này có thể làm nặng thêm! Chọn lại nhé.' : 'Chưa phải bước tốt nhất. Thử lại nhé!', 'shock', 1800);
    host.querySelector('.h2-err').textContent = n.why; const nx = bs.find(x => !x.disabled); if (nx) nx.focus({ preventScroll: true });
  });
}

// =====================================================================================
// TRANH
// =====================================================================================
const NIGHT0 = '#8087cc', NIGHT1 = '#1f2550';
const hhmm = m => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
// Phòng trọ ban đêm. v: 0..24 (21:00 → 03:00, bước 15 phút). mode: 'bed' | 'desk' | 'morning'
function roomNight(api, v, mode = 'bed', mood = 'sleep') {
  const t = v / 24, morning = mode === 'morning', sky = morning ? '#bfe6ff' : mix(NIGHT0, NIGHT1, t), dim = morning ? 0 : .22 + .3 * t;
  const wall = mix('#f6dcc6', '#5c5784', dim), wall2 = mix('#efcdb4', '#4f4a78', dim), floor = mix('#d9a66b', '#5c4a5e', dim * .9);
  const stars = morning ? '' : Array.from({ length: 3 + Math.round(t * 9) }, (_, i) => { const x = 345 + (i * 53) % 130, y = 62 + (i * 37) % 110; return `<path d="M${x} ${y - 5}l1.6 3.4 3.4 1.6-3.4 1.6-1.6 3.4-1.6-3.4-3.4-1.6 3.4-1.6z" fill="#fff6c8"/>`; }).join('');
  const clock = morning ? '07:00' : hhmm(21 * 60 + v * 15);
  const cat = api.mochi({ mood, size: 160 });
  const phoneGlow = !morning && t > .45 ? `<ellipse cx="421" cy="279" rx="30" ry="9" fill="#bfe6ff" opacity=".55"/>` : '';
  return `<svg viewBox="0 0 800 450" role="img" aria-label="${morning ? 'Phòng trọ buổi sáng, Mochi tỉnh dậy khỏe khoắn' : `Phòng trọ ban đêm, đồng hồ chỉ ${clock}`}">
    <rect width="800" height="450" fill="${wall}"/><g opacity=".45">${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 40}" width="20" height="330" fill="${wall2}"/>`).join('')}</g>
    <rect y="330" width="800" height="120" fill="${floor}"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 100} 330l-30 120" stroke="${mix(floor, '#3b2a20', .15)}" stroke-width="3"/>`).join('')}<path d="M0 330h800" stroke="${L0}" stroke-width="3"/>
    <rect x="322" y="40" width="186" height="160" rx="10" fill="${sky}" ${K}/>${stars}${morning ? `<circle cx="460" cy="90" r="24" fill="#ffd256" ${K}/>` : `<path d="M472 70a22 22 0 1 0 14 34 18 18 0 0 1-14-34z" fill="#fff3c4" ${K2}/>`}<path d="M415 40v160M322 120h186" ${K}/><rect x="312" y="196" width="206" height="12" rx="4" fill="#fff8ec" ${K2}/>
    <path d="M312 40q30 70 0 150" fill="#f4a4b0" ${K2} opacity=".9"/><path d="M518 40q-30 70 0 150" fill="#f4a4b0" ${K2} opacity=".9"/>
    <!-- bàn học -->
    <rect x="30" y="266" width="250" height="16" rx="5" fill="#c98952" ${K}/><path d="M48 282v128M262 282v128" ${K}/><rect x="60" y="282" width="90" height="46" rx="5" fill="#d9a066" ${K2}/>
    <path d="M70 266v-50l26-20" fill="none" ${K}/><path d="M88 186l34 8-6 18-34-6z" fill="#ffd256" ${K2}/>${morning || mode === 'desk' ? `<path d="M100 210l40 50h-90z" fill="#fff6b0" opacity=".45"/>` : ''}
    <rect x="186" y="238" width="80" height="12" rx="2" fill="#8fb8de" ${K2}/><rect x="192" y="226" width="70" height="12" rx="2" fill="#e8624e" ${K2}/><rect x="182" y="250" width="88" height="16" rx="2" fill="#9cc9a8" ${K2}/>
    ${mode === 'desk' ? `<g transform="rotate(-8 150 250)"><rect x="120" y="244" width="56" height="20" rx="2" fill="#fff" ${K2}/><path d="M128 250h40M128 256h30" stroke="#c9b39a" stroke-width="2"/></g>` : ''}
    <!-- bàn đầu giường + đồng hồ -->
    <rect x="340" y="282" width="110" height="128" rx="6" fill="#e3b47f" ${K}/><path d="M340 340h110" ${K2}/><circle cx="395" cy="312" r="4" fill="${L0}"/><circle cx="395" cy="372" r="4" fill="${L0}"/>
    <rect x="352" y="236" width="86" height="44" rx="10" fill="#3b4252" ${K}/>${txt(395, 268, clock, 24, morning ? '#ffe08a' : '#ff9f8a')}
    ${phoneGlow}<rect x="404" y="276" width="34" height="7" rx="3" fill="#4b5f78" ${K2}/>
    <!-- giường -->
    <rect x="740" y="186" width="34" height="224" rx="10" fill="#c98952" ${K}/><rect x="476" y="300" width="290" height="66" rx="14" fill="#fff8ec" ${K}/><path d="M490 366v44M752 366v44" ${K}/>
    <ellipse cx="690" cy="292" rx="52" ry="20" fill="#fff" ${K}/>
    ${mode === 'desk' ? `${nest(cat, 140, 150, 150)}<path d="M476 300q140-26 290 0v40H476z" fill="#8f86d8" ${K}/>` : morning ? `${nest(api.mochi({ mood: mood === 'sleep' ? 'happy' : mood, size: 160 }), 590, 140, 160)}<path d="M476 312q120-16 190 4l-6 50H476z" fill="#8f86d8" ${K}/>` : `${nest(cat, 612, 174, 150)}<path d="M476 300q130-34 250-8l40 10v40H476z" fill="#8f86d8" ${K}/><path d="M520 318q40-10 80 0M620 314q40-8 80 2" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>`}
  </svg>`;
}
// Lịch tuần thi + giấy nhớ (banner 800×230)
function calendarSvg() {
  const days = Array.from({ length: 21 }, (_, i) => i + 8), exam = [15, 17, 19];
  return `<svg viewBox="0 0 800 230" role="img" aria-label="Bức tường có lịch tuần thi, ba ngày thi được khoanh đỏ, xung quanh là giấy nhớ">
    <rect width="800" height="230" fill="#e9dcf3"/><g opacity=".5">${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 40}" width="20" height="230" fill="#ddcceb"/>`).join('')}</g>
    <rect x="40" y="18" width="360" height="200" rx="10" fill="#fffdf6" ${K}/><rect x="40" y="18" width="360" height="40" rx="10" fill="#d9604a" ${K}/>${txt(220, 47, 'TUẦN THI CUỐI KỲ', 22, '#fff')}
    ${days.map((d, i) => { const x = 60 + (i % 7) * 48, y = 80 + Math.floor(i / 7) * 46; return `<rect x="${x}" y="${y}" width="40" height="38" rx="6" fill="${exam.includes(d) ? '#ffe6df' : '#fff'}" ${K2}/>${txt(x + 20, y + 26, d, 17, '#5a3a2e', 'middle', 700)}${exam.includes(d) ? `<ellipse cx="${x + 20}" cy="${y + 19}" rx="24" ry="22" fill="none" stroke="#d9604a" stroke-width="3.4"/>` : ''}`; }).join('')}
    <g transform="rotate(4 520 90)"><rect x="452" y="30" width="120" height="110" rx="4" fill="#ffd98a" ${K2}/><path d="M466 62h90M466 82h70M466 102h84" stroke="#c98952" stroke-width="3" stroke-linecap="round"/></g>
    <g transform="rotate(-5 680 80)"><rect x="620" y="22" width="120" height="110" rx="4" fill="#bfe6ff" ${K2}/><path d="M634 56h86M634 76h60" stroke="#5f8fb8" stroke-width="3" stroke-linecap="round"/><path d="M640 100l10 10 22-22" stroke="#2f6a47" stroke-width="4" fill="none" stroke-linecap="round"/></g>
    <g transform="rotate(-3 600 190)"><rect x="560" y="150" width="96" height="66" rx="4" fill="#f9c9cf" ${K2}/><path d="M572 176h70M572 194h50" stroke="#c0607a" stroke-width="3" stroke-linecap="round"/></g>
    <g transform="translate(700 150)"><path d="M0 10h48l-6 56H6z" fill="#fff" ${K2}/><path d="M48 22q16 2 8 18-4 6-10 4" fill="none" ${K2}/><path d="M14 0c-4-6 4-8 0-14M28 0c-4-6 4-8 0-14" stroke="#c98952" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M6 30h38" stroke="#8a5a3a" stroke-width="10" opacity=".6"/></g>
  </svg>`;
}
// Tủ lạnh mở + bàn bên cạnh (800×450). Hit trong health2-data.js khớp với tranh này.
function fridgeSvg() {
  const drip = (x, y) => `<path d="M${x} ${y}q-4 7 0 10q4-3 0-10z" fill="#f08a8a" ${K2}/>`;
  return `<svg viewBox="0 0 800 450" role="img" aria-label="Tủ lạnh phòng trọ đang mở, ba ngăn đầy đồ ăn, bên cạnh là chiếc bàn có hộp cơm và ổ bánh mì">
    <rect width="800" height="450" fill="#fde6cf"/><g opacity=".5">${Array.from({ length: 12 }, (_, i) => `<path d="M0 ${i * 40}h800" stroke="#f6d2b2" stroke-width="2"/>`).join('')}</g>
    <rect y="400" width="800" height="50" fill="#e3b47f"/><path d="M0 400h800" ${K}/>
    <!-- tủ lạnh -->
    <rect x="78" y="30" width="344" height="380" rx="18" fill="#e9f4fb" ${K}/><rect x="96" y="50" width="308" height="346" rx="8" fill="#f6fbff" ${K2}/>
    <path d="M100 56h300" stroke="#fffbd0" stroke-width="8" opacity=".9"/><circle cx="250" cy="62" r="6" fill="#fff6a0" ${K2}/>
    <rect x="96" y="150" width="308" height="9" fill="#cfe7f6" ${K2}/><rect x="96" y="262" width="308" height="9" fill="#cfe7f6" ${K2}/>
    <rect x="102" y="284" width="296" height="104" rx="10" fill="#dff1fb" ${K2}/><path d="M220 284v104" ${K2} opacity=".5"/>
    <!-- ngăn trên: khay thịt sống (nhỏ nước) + hộp sữa -->
    <rect x="110" y="114" width="124" height="34" rx="8" fill="#fff" ${K2}/><path d="M122 118q20-14 44-6 22-8 46 4v18H122z" fill="#f4a3a0" ${K2}/><path d="M138 122q10 4 20 0M178 120q10 5 20 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".8"/>
    ${drip(150, 162)}${drip(176, 176)}${drip(204, 166)}
    <path d="M300 92l14-22h36l14 22v56h-64z" fill="#fff" ${K2}/><path d="M314 70h36v-8h-36z" fill="#8fb8de" ${K2}/><rect x="306" y="102" width="52" height="24" rx="3" fill="#cfe7f6" ${K2}/>${txt(332, 120, 'SỮA', 15, '#2b6ea9')}
    <rect x="318" y="132" width="40" height="13" rx="2" fill="#ffd7cf" ${K2}/><path d="M324 138h28" stroke="#b03f2b" stroke-width="2.4"/><path d="M372 84q6-6 0-12M382 92q6-6 0-12" stroke="#9cbf5a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <!-- ngăn giữa: đĩa rau ăn liền dưới khay thịt, khay trứng, lon phồng -->
    <path d="M110 238h116a8 8 0 0 1-8 18H118a8 8 0 0 1-8-18z" fill="#fff" ${K2}/><path d="M116 238c4-20 22-22 30-12 6-14 26-14 30 0 8-10 28-6 30 12z" fill="#7fcf98" ${K2}/><path d="M132 232q8-6 14 2M170 230q10-6 16 2" stroke="#bfeccc" stroke-width="2.4" fill="none"/>
    <rect x="240" y="232" width="84" height="26" rx="6" fill="#e8c48f" ${K2}/>${[0, 1, 2].map(i => `<ellipse cx="${258 + i * 24}" cy="230" rx="10" ry="12" fill="#fff6e6" ${K2}/>`).join('')}
    <path d="M338 196q24-12 46 0l4 6v46l-4 6q-22 10-46 0l-4-6v-46z" fill="#e8624e" ${K2}/><path d="M334 214q27 12 54 0M334 238q27 12 54 0" ${K2} fill="none"/><path d="M350 222l10 6" ${K2}/><ellipse cx="361" cy="196" rx="23" ry="8" fill="#c9c4bd" ${K2}/>
    <!-- ngăn rau: hộp kín + chai nước -->
    <rect x="112" y="306" width="128" height="70" rx="10" fill="#dff7ff" fill-opacity=".8" ${K2}/><rect x="108" y="298" width="136" height="14" rx="5" fill="#8fd0c5" ${K2}/>${[0, 1, 2].map(i => `<path d="M${132 + i * 34} 370c-10-20 6-34 14-36 8 6 14 22 0 36z" fill="#6cc18a" ${K2}/>`).join('')}
    <path d="M290 300h34v10l6 8v66a6 6 0 0 1-6 6h-34a6 6 0 0 1-6-6v-66l6-8z" fill="#dff3ff" ${K2}/><rect x="292" y="292" width="30" height="10" rx="3" fill="#4fb3ea" ${K2}/><path d="M284 336h46v42a6 6 0 0 1-6 6h-34a6 6 0 0 1-6-6z" fill="#8fd0f0" opacity=".7"/>
    <!-- cánh tủ mở -->
    <path d="M422 40l36 18v334l-36 18z" fill="#d3e6f2" ${K}/>
    <!-- bàn bên cạnh -->
    <rect x="474" y="300" width="306" height="18" rx="6" fill="#c98952" ${K}/><path d="M494 318v82M760 318v82" ${K}/>
    <rect x="590" y="40" width="110" height="80" rx="8" fill="#fff8ec" ${K2}/><circle cx="645" cy="80" r="28" fill="#fff" ${K2}/><path d="M645 80v-16M645 80l12 6" ${K2}/>${txt(645, 140, 'Sáng thứ Bảy', 16, '#6b4a3f')}
    <rect x="512" y="246" width="124" height="54" rx="10" fill="#fff" ${K2}/><path d="M512 250l20-34h104l-2 30" fill="#fffdf6" ${K2}/><g fill="#f6e3b8" ${K2}><circle cx="538" cy="272" r="10"/><circle cx="560" cy="268" r="10"/><circle cx="582" cy="274" r="10"/></g><path d="M600 262h24v20h-24z" fill="#e8a25e" ${K2}/>
    ${[[528, 222], [552, 210], [600, 216]].map(([x, y]) => `<g fill="${L0}"><circle cx="${x}" cy="${y}" r="3"/></g><path d="M${x - 6} ${y - 3}l-4-4M${x + 6} ${y - 3}l4-4" stroke="${L0}" stroke-width="1.6"/>`).join('')}
    <path d="M660 298c0-30 20-44 50-44s50 14 50 44z" fill="#e8b46a" ${K2}/><path d="M680 270q6-6 10 0M708 262q6-6 10 0M736 270q6-6 10 0" stroke="#fff3d6" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${[[684, 284, 8], [712, 276, 6], [742, 288, 7], [724, 292, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#7fa06a" ${K2}/>`).join('')}
  </svg>`;
}
// Xe đồ ăn đêm ở đầu hẻm (800×450)
function cartSvg(api) {
  const bear = api.A.bear({ size: 160, mood: 'happy' }), fly = (x, y) => `<g><circle cx="${x}" cy="${y}" r="3.6" fill="${L0}"/><ellipse cx="${x - 4}" cy="${y - 4}" rx="4" ry="2.4" fill="#fff" opacity=".85"/><ellipse cx="${x + 4}" cy="${y - 4}" rx="4" ry="2.4" fill="#fff" opacity=".85"/></g>`;
  return `<svg viewBox="0 0 800 450" role="img" aria-label="Xe đồ ăn đêm ở đầu hẻm: nồi nước dùng đang sôi, khay đồ ăn có ruồi, cô bán hàng gấu, ống đũa, thịt sống cạnh đồ chín và chậu rửa bát">
    <rect width="800" height="450" fill="#2d3561"/><circle cx="700" cy="56" r="26" fill="#fff3c4" ${K2}/>
    <rect x="0" y="40" width="40" height="330" fill="#6b5f8a" ${K2}/><rect x="760" y="110" width="40" height="260" fill="#6b5f8a" ${K2}/>
    <path d="M30 30q380 50 770 10" fill="none" stroke="#c9c4bd" stroke-width="2"/>${Array.from({ length: 11 }, (_, i) => { const x = 50 + i * 70, y = 37 + Math.sin(i / 10 * Math.PI) * 22; return `<circle cx="${x}" cy="${y + 6}" r="7" fill="${['#ffd256', '#ff9fb2', '#9ad8ff'][i % 3]}" ${K2}/>`; }).join('')}
    <rect y="370" width="800" height="80" fill="#6d6a7e"/><path d="M0 370h800" ${K}/><path d="M60 410h120M300 420h140M560 405h100" stroke="#8b88a0" stroke-width="4" stroke-linecap="round"/>
    <!-- mái che + cột -->
    <path d="M56 68h500l20 40H36z" fill="#d9604a" ${K}/>${Array.from({ length: 7 }, (_, i) => `<path d="M${76 + i * 70} 68l-8 40h36l4-40z" fill="#fff8ec" ${K2}/>`).join('')}<path d="M56 108v120M556 108v120" ${K}/>
    <!-- cô bán hàng (Bạn Gấu) đứng sau xe -->
    ${nest(bear, 352, 66, 140)}
    <!-- quầy -->
    <rect x="40" y="222" width="540" height="18" rx="6" fill="#c98952" ${K}/><rect x="56" y="240" width="508" height="118" rx="10" fill="#f2c27a" ${K}/><rect x="80" y="258" width="200" height="80" rx="8" fill="#fff4dc" ${K2}/>${txt(180, 308, 'ĂN ĐÊM', 28, '#b8452f')}
    <circle cx="120" cy="372" r="20" fill="#6b625b" ${K}/><circle cx="500" cy="372" r="20" fill="#6b625b" ${K}/>
    <!-- nồi nước dùng sôi -->
    <rect x="70" y="196" width="122" height="26" rx="6" fill="#4b5f78" ${K2}/><path d="M74 132h114v58a10 10 0 0 1-10 10H84a10 10 0 0 1-10-10z" fill="#c9c4bd" ${K}/><path d="M66 140h12M184 140h12" ${K}/><ellipse cx="131" cy="132" rx="57" ry="10" fill="#e8c48f" ${K2}/>${[100, 128, 156].map(x => `<circle cx="${x}" cy="130" r="5" fill="#fff8ec" ${K2}/>`).join('')}
    <path class="lf-steam" d="M106 116c-8-12 8-16 0-30M134 112c-8-12 8-16 0-30M160 116c-8-12 8-16 0-30" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/><path d="M96 212l8-10 8 10M124 212l8-10 8 10M152 212l8-10 8 10" fill="#ff9f4d" ${K2}/>
    <!-- khay đồ ăn không đậy + ruồi -->
    <path d="M204 196h132l-8 26H212z" fill="#9cc5df" ${K2}/><path d="M214 196c6-16 24-16 30 0 6-14 26-14 32 0 6-14 26-14 32 0z" fill="#e8a25e" ${K2}/>${fly(228, 170)}${fly(258, 156)}${fly(292, 172)}${fly(316, 150)}${fly(276, 186)}
    <!-- bàn tay trần cầm tiền bốc đồ ăn -->
    <rect x="392" y="170" width="58" height="30" rx="3" fill="#a5d3a0" ${K2} transform="rotate(-12 420 185)"/><path d="M402 178h36" stroke="#fff" stroke-width="2" transform="rotate(-12 420 185)"/>
    <path d="M440 200c8-6 18-6 22 2l4 14-18 6z" fill="#a8764d" ${K2}/><path d="M428 222c4-8 26-10 34 0z" fill="#e8a25e" ${K2}/>
    <!-- ống đũa có nắp -->
    <rect x="494" y="156" width="46" height="66" rx="8" fill="#9cc9a8" ${K2}/><rect x="488" y="146" width="58" height="16" rx="6" fill="#6fa77a" ${K2}/><path d="M506 172v40M517 172v40M528 172v40" stroke="#fff8ec" stroke-width="3" opacity=".8"/>
    <!-- thịt sống sát đồ chín -->
    <ellipse cx="600" cy="214" rx="44" ry="10" fill="#fff" ${K2}/><path d="M566 210q16-18 34-8 18-12 30 6z" fill="#f4a3a0" ${K2}/>
    <ellipse cx="682" cy="214" rx="44" ry="10" fill="#fff" ${K2}/>${[0, 1, 2].map(i => `<path d="M${652 + i * 22} 212l12-36" stroke="#c98952" stroke-width="3"/><ellipse cx="${660 + i * 22}" cy="${194}" rx="7" ry="11" fill="#b8652f" ${K2} transform="rotate(18 ${660 + i * 22} 194)"/>`).join('')}
    <rect x="572" y="222" width="160" height="12" rx="4" fill="#c98952" ${K2}/><path d="M590 234v136M716 234v136" ${K2}/>
    <!-- chậu rửa bát nước đục -->
    <path d="M610 330h164l-12 64H622z" fill="#6fb9ad" ${K}/><ellipse cx="692" cy="330" rx="82" ry="14" fill="#9c9468" ${K2}/>${[650, 690, 728].map(x => `<ellipse cx="${x}" cy="326" rx="16" ry="6" fill="#fff" ${K2}/>`).join('')}<circle cx="668" cy="336" r="3" fill="#6b6446"/><circle cx="712" cy="338" r="2.6" fill="#6b6446"/>
    <ellipse cx="300" cy="400" rx="40" ry="8" fill="#000" opacity=".15"/>
  </svg>`;
}
// Đầu giường lúc 2 giờ sáng (800×300)
function bedsideSvg(api, happy) {
  return `<svg viewBox="0 0 800 300" role="img" aria-label="${happy ? 'Mochi đã đỡ mệt, nằm nghỉ' : 'Hai giờ sáng, Mochi ôm bụng ngồi trên giường'}">
    <rect width="800" height="300" fill="${happy ? '#cdd6f2' : '#4b4f7f'}"/><rect x="560" y="30" width="150" height="110" rx="8" fill="#1f2550" ${K}/><path d="M635 30v110M560 85h150" ${K2}/><path d="M676 50a14 14 0 1 0 10 22 11 11 0 0 1-10-22z" fill="#fff3c4" ${K2}/>
    <circle cx="420" cy="70" r="40" fill="#fff" ${K}/>${txt(420, 80, '2:00', 26, '#b8452f')}
    <rect y="240" width="800" height="60" fill="${happy ? '#b9a0c8' : '#5c4a5e'}"/><path d="M0 240h800" ${K}/>
    <rect x="40" y="196" width="320" height="56" rx="12" fill="#fff8ec" ${K}/><rect x="30" y="120" width="26" height="140" rx="8" fill="#c98952" ${K}/>
    ${nest(api.mochi({ mood: happy ? 'happy' : 'sad', size: 150 }), 100, 72, 150)}<path d="M40 212q160-24 320 0v34H40z" fill="#8f86d8" ${K}/>
    ${happy ? '' : `<path d="M250 110q6-10 12 0M262 92q6-10 12 0" stroke="#bfe6ff" stroke-width="3" fill="none"/>`}
    <rect x="390" y="170" width="120" height="80" rx="8" fill="#e3b47f" ${K}/><path d="M420 170v-40l20-16" fill="none" ${K}/><path d="M432 100l30 8-6 16-30-6z" fill="#ffd256" ${K2}/><path d="M440 124l40 46h-80z" fill="#fff6b0" opacity="${happy ? .2 : .45}"/>
  </svg>`;
}
// Sơ cứu: tranh đổi theo số bước đã làm đúng (s = 0..4)
function aidSvg(api, kind, s) {
  if (kind === 'bep') {
    return `<svg viewBox="0 0 800 450" role="img" aria-label="Bếp phòng trọ: nồi mì bị đổ${s >= 1 ? ', Mochi đang xả tay dưới vòi nước mát' : ''}${s >= 2 ? ', chiếc nhẫn đã được tháo ra' : ''}${s >= 3 ? ', có gạc sạch che hờ' : ''}">
      <rect width="800" height="450" fill="#e6f1ee"/>${Array.from({ length: 10 }, (_, i) => Array.from({ length: 5 }, (_, j) => `<rect x="${i * 80 + (j % 2) * 40}" y="${40 + j * 44}" width="76" height="40" rx="4" fill="#d7e9e4"/>`).join('')).join('')}
      <rect y="276" width="800" height="174" fill="#9cc5a1" ${K}/><rect y="262" width="800" height="20" rx="4" fill="#f2d2b0" ${K}/><path d="M200 282v168M400 282v168M600 282v168" ${K2} opacity=".5"/>
      <rect x="60" y="236" width="220" height="28" rx="6" fill="#4b5f78" ${K2}/><circle cx="120" cy="250" r="12" fill="#6b625b" ${K2}/><circle cx="220" cy="250" r="12" fill="#6b625b" ${K2}/>
      ${s >= 1 ? `<path d="M150 176h100v52a10 10 0 0 1-10 10h-80a10 10 0 0 1-10-10z" fill="#c9c4bd" ${K}/><path d="M250 186h44" stroke="${L0}" stroke-width="7" stroke-linecap="round"/>` : `<path d="M240 262q70-12 150 2 30 10-10 16-90 4-140-6z" fill="#bfe6ff" ${K2}/><path d="M142 204h96v54h-96a10 10 0 0 1-10-10v-34a10 10 0 0 1 10-10z" fill="#c9c4bd" ${K} transform="rotate(-8 190 236)"/><ellipse cx="238" cy="227" rx="10" ry="27" fill="#8a837c" ${K} transform="rotate(-8 190 236)"/><path d="M150 206l-26-30" stroke="${L0}" stroke-width="7" stroke-linecap="round"/><path d="M252 246q14 4 24 14" stroke="#bfe6ff" stroke-width="8" fill="none" stroke-linecap="round"/><path class="lf-steam" d="M290 246c-8-12 8-16 0-30M330 250c-8-12 8-16 0-30M370 250c-8-12 8-16 0-30" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`}
      <rect x="540" y="244" width="200" height="22" rx="6" fill="#c9d6dc" ${K2}/><path d="M640 244v-60q0-20 30-20h20v20" fill="none" stroke="#8a9aa6" stroke-width="12" stroke-linecap="round"/><circle cx="640" cy="200" r="9" fill="#e8624e" ${K2}/>
      ${nest(api.mochi({ mood: s >= 4 ? 'love' : s >= 1 ? 'happy' : 'shock', size: 180 }), s >= 1 ? 540 : 360, 90, 170)}
      ${s >= 1 ? `<path d="M690 186v52" stroke="#8fd0f0" stroke-width="12" stroke-linecap="round" opacity=".9"/><path d="M690 186v52" stroke="#fff" stroke-width="3" stroke-dasharray="6 8"/><path d="M672 238q18-8 36 0" stroke="#8fd0f0" stroke-width="5" fill="none" stroke-linecap="round"/>` : ''}
      ${s >= 2 ? `<circle cx="470" cy="256" r="11" fill="none" stroke="#ffd256" stroke-width="6"/><circle cx="470" cy="256" r="11" fill="none" stroke="${L0}" stroke-width="1.6"/><path d="M486 240l4-8 4 8 8 4-8 4-4 8-4-8-8-4z" fill="#fff" stroke="#ffd256" stroke-width="1.6"/>` : ''}
      ${s >= 3 ? `<rect x="370" y="226" width="60" height="38" rx="6" fill="#fff" ${K2}/><path d="M382 238h36M382 250h36" stroke="#f4a4b0" stroke-width="3"/>${txt(400, 222, 'Gạc sạch', 15)}` : ''}
      ${s >= 4 ? `<g transform="translate(60 60)"><rect width="170" height="100" rx="12" fill="#fffdf6" ${K}/><circle cx="34" cy="50" r="20" fill="#fff" ${K2}/><path d="M34 38v24M22 50h24" stroke="#d9604a" stroke-width="7" stroke-linecap="round"/>${txt(112, 44, 'Bỏng nặng', 17)}${txt(112, 70, '→ đi khám', 17, '#b8452f')}</g>` : ''}
    </svg>`;
  }
  if (kind === 'ban') {
    const raise = s >= 3 ? -60 : 0;
    return `<svg viewBox="0 0 800 450" role="img" aria-label="Bàn học có đĩa trái cây; khung phóng to bàn tay Mochi${s >= 1 ? ' đang được ấn vải sạch' : ''}${s >= 3 ? ', tay giơ cao' : ''}">
      <rect width="800" height="450" fill="#fbe6d4"/><g opacity=".5">${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 40}" width="20" height="300" fill="#f6d4bb"/>`).join('')}</g>
      <rect y="300" width="800" height="150" fill="#d9a66b"/><path d="M0 300h800" ${K}/>
      <rect x="30" y="258" width="420" height="20" rx="6" fill="#c98952" ${K}/><path d="M50 278v150M430 278v150" ${K}/>
      <ellipse cx="300" cy="252" rx="80" ry="14" fill="#fff" ${K2}/><circle cx="270" cy="232" r="20" fill="#e8624e" ${K2}/><path d="M300 238c0-20 30-26 46-10-6 14-26 22-46 10z" fill="#ffd256" ${K2}/><path d="M318 246c10-6 22-6 30 0" stroke="#fff" stroke-width="2" fill="none"/>
      <path d="M200 250l44-8" stroke="#b8c2cc" stroke-width="6" stroke-linecap="round"/><path d="M180 254l22-4" stroke="#7a4b2a" stroke-width="8" stroke-linecap="round"/>
      ${nest(api.mochi({ mood: s >= 4 ? 'love' : s >= 1 ? 'happy' : 'shock', size: 180 }), 70, 80, 170)}
      <!-- khung phóng to bàn tay -->
      <circle cx="610" cy="200" r="150" fill="#fff8ec" ${K}/><path d="M470 250l-34 30" ${K}/>
      <g transform="translate(0 ${raise})">${s >= 3 ? `<path d="M610 330v-60" stroke="#2f6a47" stroke-width="8" stroke-linecap="round"/><path d="M590 290l20-24 20 24" fill="none" stroke="#2f6a47" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
        <path d="M560 300v-80a14 14 0 0 1 28 0v-30a14 14 0 0 1 28 0v20a14 14 0 0 1 28 4v20a12 12 0 0 1 24 4v62z" fill="#f7cfae" ${K}/>
        ${s >= 1 ? `<rect x="578" y="170" width="52" height="52" rx="8" fill="#fff" ${K2} transform="rotate(-8 604 196)"/>` : `<path d="M596 186l14 8" stroke="#8a5a4a" stroke-width="3" stroke-linecap="round"/><path d="M620 170q4-8 8 0" stroke="#4fb3ea" stroke-width="3" fill="none"/>`}
        ${s >= 2 ? `<rect x="572" y="164" width="60" height="58" rx="8" fill="#f4f8ff" ${K2} transform="rotate(10 602 193)"/><path d="M584 180h36M584 194h36" stroke="#cfe3f4" stroke-width="3" transform="rotate(10 602 193)"/>` : ''}
      </g>
      ${s >= 4 ? `<g transform="translate(520 360)"><rect width="190" height="60" rx="12" fill="#fffdf6" ${K}/><circle cx="30" cy="30" r="16" fill="#fff" ${K2}/><path d="M30 20v20M20 30h20" stroke="#d9604a" stroke-width="6" stroke-linecap="round"/>${txt(116, 38, 'Đi khám ngay', 18, '#b8452f')}</g>` : ''}
    </svg>`;
  }
  // san: sân bóng nắng gắt, cây bóng mát, Bạn Gấu
  const bx = s >= 1 ? 110 : 470;
  return `<svg viewBox="0 0 800 450" role="img" aria-label="Sân bóng trưa nắng${s >= 1 ? ', Bạn Gấu đã được dìu vào bóng cây' : ', Bạn Gấu choáng váng giữa nắng'}${s >= 3 ? ', Mochi đang gọi 115' : ''}">
    <rect width="800" height="450" fill="#ffe9a8"/><circle cx="700" cy="70" r="40" fill="#ffd256" ${K}/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${700 + Math.cos(a) * 52} ${70 + Math.sin(a) * 52}L${700 + Math.cos(a) * 70} ${70 + Math.sin(a) * 70}" ${K}/>`; }).join('')}
    <rect y="220" width="800" height="230" fill="#9fd08a"/><path d="M0 220h800" ${K}/><path d="M300 450l60-230M760 230v220" stroke="#fff" stroke-width="6" opacity=".8"/><ellipse cx="560" cy="330" rx="70" ry="22" fill="none" stroke="#fff" stroke-width="6" opacity=".8"/>
    <path d="M640 150h120v80" fill="none" stroke="#fff" stroke-width="8"/><path d="M640 150v80" stroke="#fff" stroke-width="8"/><path d="M640 160l120 0M650 170l100 50" stroke="#ffffff88" stroke-width="2"/>
    <ellipse cx="160" cy="356" rx="150" ry="36" fill="#6aa86a" opacity=".7"/><path d="M150 360V200" stroke="#8b6b55" stroke-width="22" stroke-linecap="round"/><circle cx="110" cy="150" r="64" fill="#7fbf95" ${K}/><circle cx="200" cy="130" r="70" fill="#8fcfa0" ${K}/><circle cx="150" cy="90" r="56" fill="#9cd8ac" ${K}/>
    ${s >= 1 ? '' : `<ellipse cx="${bx + 70}" cy="400" rx="60" ry="10" fill="#e08a5a" opacity=".35"/><path d="M${bx + 20} 250q10-10 20 0M${bx + 110} 246q10-10 20 0" stroke="#e8624e" stroke-width="3" fill="none"/>`}
    ${nest(api.A.bear({ size: 170, mood: s >= 4 ? 'happy' : s >= 2 ? 'idle' : 'sad' }), bx, 230, 150)}
    ${s >= 2 ? `<rect x="${bx + 46}" y="236" width="58" height="16" rx="6" fill="#bfe6ff" ${K2}/><g transform="translate(${bx + 160} 300)"><path d="M0 0l30-26q10 10 4 30z" fill="#ffd256" ${K2}/><path d="M4 2l-10 30" ${K2}/></g><path d="M${bx - 26} 360h26l-4 36h-18z" fill="#dff3ff" ${K2}/>` : ''}
    ${nest(api.mochi({ mood: s >= 4 ? 'love' : s >= 3 ? 'happy' : 'shock', size: 160 }), s >= 1 ? 300 : 280, 250, 140)}
    ${s >= 3 ? `<g transform="translate(420 250)"><rect width="56" height="96" rx="10" fill="#4b5f78" ${K}/><rect x="6" y="10" width="44" height="70" rx="4" fill="#fff"/>${txt(28, 54, '115', 22, '#d9604a')}</g>` : ''}
    ${s >= 4 ? `<g transform="translate(560 250)"><rect width="150" height="70" rx="12" fill="#fff" ${K}/><rect x="110" y="14" width="40" height="34" rx="6" fill="#cfe3f4" ${K2}/><circle cx="36" cy="72" r="14" fill="#6b625b" ${K2}/><circle cx="118" cy="72" r="14" fill="#6b625b" ${K2}/><path d="M56 24v24M44 36h24" stroke="#d9604a" stroke-width="7" stroke-linecap="round"/></g>` : ''}
  </svg>`;
}

// =====================================================================================
// BÀI · MÙA THI KHÔNG GỤC NGÃ
// =====================================================================================
window.GAMES.ngu_thi = (st, api) => {
  const D = H.ngu_thi, esc = api.esc; let p2help = []; const p2first = {};
  lesson(st, api, {
    title: 'Mùa thi tới rồi!', story: D.story, lesson: D.lesson, reward: { items: window.DATA.games.ngu_thi.reward.items },
    note: 'Bài này nói về căng thẳng thường gặp mùa thi. Nếu bạn đang thấy quá sức, hãy nói chuyện với người tin cậy hoặc phòng tư vấn tâm lý của trường.',
    scene: () => roomNight(api, 18, 'desk', 'sad'),
    final: () => roomNight(api, 0, 'morning', 'happy') + [[42, 12], [58, 20], [80, 40], [20, 30]].map(([x, y], i) => sparkle(x, y, i * .3)).join(''),
    phases: [
      { ic: 'moon', name: 'Hẹn giờ ngủ', short: '3 đêm, ngủ đủ 7–9 tiếng', hint: 'Kéo thanh trượt chọn giờ đi ngủ sao cho Mochi ngủ đủ 7 đến 9 tiếng.', play: bedtime },
      { ic: 'sign', name: 'Đọc tín hiệu', short: 'Căng thẳng tới mức nào?', hint: 'Đọc từng tờ giấy nhớ, kéo thanh trượt tới mức phù hợp rồi bấm Chốt.', play: signals },
      { ic: 'wind', name: 'Thở cùng Mochi', short: '3 vòng thở chậm 4-4-4-4', hint: D.p3.intro, play: breathe },
    ],
    criterion4: () => { const ok = p2help.length && p2help.every(Boolean); return { name: 'Biết tìm hỗ trợ', ic: 'sign', v: ok ? 1 : .5, text: ok ? 'Nhận ra đúng lúc cần nhờ người khác' : 'Xem lại khi nào nên tìm người nói chuyện' }; },
    detail: () => ({ p2first }),
  });

  function bedtime(box, next) {
    const N = D.p1.nights, [lo, hi] = D.p1.ok, res = []; let i = 0, v = 16, first = true;
    box.innerHTML = `<div class="h2-two"><div class="lf-scene" id="rm"></div><div class="h2-card"><span class="h2-k" id="nk"></span><h3 id="nw"></h3><p id="ns"></p>
      <div class="h2-read"><div><span>Đi ngủ lúc</span><b id="bt"></b></div><div id="hrb"><span>Ngủ được</span><b id="hr"></b></div></div>
      <div class="h2-ctl"><button class="h2-step" data-d="-1" aria-label="Đi ngủ sớm hơn 15 phút">−</button><input type="range" class="h2-range" id="rg" min="0" max="24" step="1" aria-label="Giờ đi ngủ, từ 21:00 tới 03:00"><button class="h2-step" data-d="1" aria-label="Đi ngủ muộn hơn 15 phút">+</button></div>
      <div class="h2-ticks" aria-hidden="true"><span>21:00</span><span>00:00</span><span>03:00</span></div>
      <div class="lf-go" style="margin-top:4px"><button class="btn go big" id="ok">Chốt giờ ngủ</button></div><div id="fb" aria-live="polite"></div></div></div>`;
    const q = id => box.querySelector('#' + id), rg = q('rg');
    const wakeM = w => { const [h, m] = w.split(':').map(Number); return h * 60 + m; };
    const hours = () => ((wakeM(N[i].wake) - (21 * 60 + v * 15)) % 1440 + 1440) % 1440 / 60;
    const fmt = h => `${Math.floor(h)} tiếng${h % 1 ? ' ' + Math.round(h % 1 * 60) + ' phút' : ''}`;
    function draw() {
      const h = hours(), k = h < lo ? 'lo' : h > hi ? 'hi' : 'ok', bt = hhmm(21 * 60 + v * 15);
      rg.value = v; rg.style.setProperty('--p', v / 24 * 100 + '%'); rg.setAttribute('aria-valuetext', `Đi ngủ lúc ${bt}, ngủ được ${fmt(h)}`);
      q('bt').textContent = bt; q('hr').textContent = fmt(h); q('hrb').className = k;
      q('rm').innerHTML = roomNight(api, v, 'bed', 'sleep');
    }
    function night() {
      first = true; v = 16; const n = N[i];
      q('nk').textContent = `Đêm ${i + 1}/${N.length}`; q('nw').textContent = `Sáng mai Mochi phải dậy lúc ${n.wake}`; q('ns').textContent = n.why.split('. ')[0] + '.';
      q('fb').innerHTML = ''; q('ok').disabled = false; draw();
    }
    rg.addEventListener('input', () => { v = +rg.value; draw(); });
    box.querySelectorAll('.h2-step').forEach(b => b.onclick = () => { v = Math.max(0, Math.min(24, v + +b.dataset.d)); api.sfx.tap(); draw(); });
    q('ok').onclick = () => {
      const h = hours(), n = N[i];
      if (h < lo || h > hi) { first = false; api.oops(h < lo ? D.p1.mochi.lo : D.p1.mochi.hi, 'shock', 2000); api.coach(h < lo ? 'Kéo sang trái để đi ngủ sớm hơn nhé.' : 'Kéo sang phải một chút, ngủ muộn hơn tí.', 'sad'); return; }
      api.sfx.good(); api.coach(D.p1.mochi.ok, 'love'); q('ok').disabled = true;
      res.push(review(first, `Dậy lúc ${n.wake}: đi ngủ lúc ${hhmm(21 * 60 + v * 15)}, ngủ ${fmt(h)}`, n.why, 'Phải chỉnh lại'));
      q('fb').innerHTML = pop(api, D.p1.mochi.ok, n.why);
      cont(api, q('fb'), i + 1 < N.length ? 'Đêm tiếp theo' : 'Sang giai đoạn 2', () => { i++; if (i < N.length) { night(); rg.focus({ preventScroll: true }); } else next(res.filter(r => r.ok).length / N.length, res, `${res.filter(r => r.ok).length}/${N.length} đêm đúng ngay lần đầu`); });
    };
    night();
  }

  function signals(box, next) {
    const C = D.p2, LV = D.levels, COL = ['#2f7a4f', '#9a5410', '#a53421'], res = []; let i = 0, v = 0, first = true;
    box.innerHTML = `<div class="lf-scene h2-scene-sm" style="max-width:720px">${calendarSvg()}</div><div class="h2-sticky" id="nt" aria-live="polite"></div>
      <div class="h2-card" style="max-width:720px;margin:0 auto"><label for="rg" style="font-weight:800;display:block;margin-bottom:4px">Mochi đang ở mức nào?</label>
      <div class="h2-ctl"><button class="h2-step" data-d="-1" aria-label="Giảm một mức">−</button><input type="range" class="h2-range" id="rg" min="0" max="2" step="1"><button class="h2-step" data-d="1" aria-label="Tăng một mức">+</button></div>
      <div class="h2-notch" role="group" aria-label="Chọn nhanh mức">${LV.map((l, k) => `<button data-k="${k}" style="--c:${COL[k]}">${esc(l)}</button>`).join('')}</div>
      <div class="lf-go" style="margin-top:0"><button class="btn go big" id="ok">Chốt</button></div><p class="h2-err" role="alert" id="er"></p><div id="fb" aria-live="polite"></div></div>`;
    const q = id => box.querySelector('#' + id), rg = q('rg');
    function draw() { rg.value = v; rg.style.setProperty('--p', v / 2 * 100 + '%'); rg.style.setProperty('--c', COL[v]); rg.setAttribute('aria-valuetext', LV[v]); box.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === v)); }
    function card() { first = true; v = 0; q('nt').innerHTML = `<small>Giấy nhớ ${i + 1}/${C.length}</small>${esc(C[i].t)}`; q('fb').innerHTML = ''; q('er').textContent = ''; q('ok').disabled = false; draw(); }
    rg.addEventListener('input', () => { v = +rg.value; draw(); });
    box.querySelectorAll('.h2-step').forEach(b => b.onclick = () => { v = Math.max(0, Math.min(2, v + +b.dataset.d)); api.sfx.tap(); draw(); });
    box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { v = +b.dataset.k; api.sfx.tap(); draw(); });
    q('ok').onclick = () => {
      const c = C[i];
      if (v !== c.a) { first = false; api.oops('Chưa khớp lắm. Đọc gợi ý rồi chọn lại nhé.', 'shock', 1800); q('er').textContent = c.why; return; }
      api.sfx.good(); q('ok').disabled = true; q('er').textContent = ''; p2first[i] = first; if (c.a === 2) p2help.push(first);
      res.push(review(first, `"${c.t}" → ${LV[c.a]}`, c.why, 'Chọn lại'));
      api.coach(c.a === 2 ? 'Đúng rồi, lúc này đừng ôm một mình nhé.' : 'Chuẩn! Mochi hiểu mình hơn rồi.', 'love');
      q('fb').innerHTML = pop(api, LV[c.a], c.why);
      cont(api, q('fb'), i + 1 < C.length ? 'Giấy nhớ tiếp theo' : 'Tiếp tục', () => { i++; if (i < C.length) { card(); rg.focus({ preventScroll: true }); } else help(); });
    };
    function help() { // Thẻ cố định, không chấm điểm
      const ok = res.filter(r => r.ok).length;
      box.innerHTML = `<div class="h2-help" role="note" aria-labelledby="hh"><svg class="sos" viewBox="0 0 64 64" aria-hidden="true">${I.sos}</svg><div><h3 id="hh">Một điều quan trọng</h3><p>${esc(D.help)}</p><span class="tag">Thẻ ghi nhớ · không tính điểm</span></div></div>`;
      api.coach('Đọc kỹ thẻ này nhé. Nhớ nó có khi giúp được một người bạn.', 'happy');
      cont(api, box, 'Mình đã đọc', () => next(ok / C.length, res, `${ok}/${C.length} giấy nhớ đúng ngay lần đầu`));
    }
    card();
  }

  function breathe(box, next) {
    const R = D.p3; let done = 0, running = false, started = false, timer = null;
    box.innerHTML = `<p style="font-weight:700;margin:0 0 10px">${esc(R.intro)}</p><div class="h2-breath"><div class="h2-bub ${still() ? 'still' : ''}" id="bub"><i aria-hidden="true"></i><b id="lab" aria-live="polite">Sẵn sàng</b><span id="cnt" aria-hidden="true">·</span></div><div class="mo">${api.mochi({ mood: 'happy', size: 110 })}</div></div>
      <div class="h2-dots" role="img" aria-label="Đã xong 0 trên ${R.rounds} vòng" id="dots">${Array.from({ length: R.rounds }, () => '<i></i>').join('')}</div>
      <div class="lf-go" style="justify-content:center"><button class="btn go" id="go">Bắt đầu vòng 1</button><button class="btn" id="stop">Dừng ở đây</button></div>
      <p class="h2-note">Không tính giờ, không bị phạt. Thấy chóng mặt thì thở bình thường lại nhé.</p>`;
    const q = id => box.querySelector('#' + id);
    const dots = () => { q('dots').querySelectorAll('i').forEach((d, k) => d.className = k < done ? 'on' : k === done && started ? 'cur' : ''); q('dots').setAttribute('aria-label', `Đã xong ${done} trên ${R.rounds} vòng`); };
    function round() {
      running = true; started = true; dots(); let s = 0; q('go').disabled = true; q('go').textContent = 'Đang thở…';
      const tick = () => {
        let acc = 0, k = 0; while (k < R.rhythm.length && s >= acc + R.rhythm[k]) { acc += R.rhythm[k]; k++; }
        if (k >= R.rhythm.length) { clearInterval(timer); timer = null; running = false; q('lab').textContent = 'Xong một vòng'; q('cnt').textContent = '✓'; api.coach(R.mochi[3], 'love'); q('go').disabled = false; q('go').textContent = 'Mình đã thở xong vòng này'; q('go').focus({ preventScroll: true }); dots(); return; }
        const n = s - acc + 1;
        if (n === 1) { q('lab').textContent = R.labels[k]; api.coach(R.mochi[k === 3 ? 1 : k], 'happy'); const b = q('bub'); if (k === 0) b.classList.add('big'); if (k === 2) b.classList.remove('big'); }
        q('cnt').textContent = n; s++;
      };
      tick(); timer = api.every(1000, tick);
    }
    q('go').onclick = () => {
      api.sfx.tap();
      if (q('go').textContent === 'Mình đã thở xong vòng này') { done++; dots(); api.sfx.good(); if (done >= R.rounds) return finish(); q('lab').textContent = `Vòng ${done + 1}`; }
      round();
    };
    q('stop').onclick = () => { if (timer) clearInterval(timer); finish(); };
    function finish() {
      if (timer) clearInterval(timer); q('go').disabled = true; q('stop').disabled = true;
      next(done / R.rounds, [review(done >= R.rounds, `Thở chậm 4-4-4-4 cùng Mochi: ${done}/${R.rounds} vòng`, 'Thở chậm theo nhịp 4-4-4-4 giúp bình tĩnh trước giờ thi.', 'Chưa đủ vòng')], `${done}/${R.rounds} vòng thở`);
    }
  }
};

// =====================================================================================
// BÀI · BỤNG ƠI ĐỪNG GIẬN
// =====================================================================================
window.GAMES.bung_on = (st, api) => {
  const D = H.bung_on, esc = api.esc; let medTaps = 0;
  lesson(st, api, {
    title: 'Bụng Mochi biểu tình!', story: D.story, lesson: D.lesson, reward: { items: window.DATA.games.bung_on.reward.items },
    note: 'Mochi đóng vai một bạn sinh viên. Mèo thật thì không ăn đồ của người, ốm phải đưa đi thú y.',
    scene: () => fridgeSvg(),
    final: () => bedsideSvg(api, true) + [[30, 20], [62, 30], [86, 18]].map(([x, y], i) => sparkle(x, y, i * .3)).join(''),
    phases: [
      { ic: 'tu', name: 'Soi tủ lạnh', short: `Tìm 5 điểm nguy trong ${D.seconds} giây`, hint: 'Bấm vào món ăn có vấn đề. Đồng hồ dừng khi bạn đọc giải thích.', play: (b, n) => finder(api, b, { svg: fridgeSvg(), find: D.p1.find, safe: D.p1.safe, safeMsg: D.safeMsg, seconds: D.seconds, nextLabel: 'Ra quán đầu hẻm' }, n) },
      { ic: 'cart', name: 'Quán ăn đêm', short: 'Tìm 4 điểm mất vệ sinh', hint: 'Quán đông khách, nhưng có vài chỗ đáng lo. Soi kỹ nhé!', play: (b, n) => finder(api, b, { svg: cartSvg(api), find: D.p2.find, safe: D.p2.safe, safeMsg: D.safeMsg, seconds: D.seconds, nextLabel: 'Tới 2 giờ sáng…' }, n) },
      { ic: 'dem', name: '2 giờ sáng', short: 'Chọn đồ giúp Mochi đỡ mệt', hint: 'Mochi đau bụng, đi ngoài, không sốt. Chọn những món nên dùng lúc này.', play: night },
    ],
    criterion4: () => ({ name: 'Không tự dùng thuốc', ic: 'dem', v: medTaps ? 0 : 1, text: medTaps ? 'Đã chọn thuốc không được kê' : 'Không đụng tới thuốc không được kê' }),
    detail: () => ({ medTaps }),
  });

  function night(box, next) {
    const G = D.p3.good, B = D.p3.bad, picked = new Set(), bad = new Set(); let warned = false;
    const items = api.shuffle([...G.map(x => [x, true]), ...B.map(x => [x, false])]);
    box.innerHTML = `<div class="h2-two"><div><div class="lf-scene">${bedsideSvg(api, false)}</div><p class="h2-note">Đau bụng, đi ngoài nhiều lần, không sốt. Chạm từng món để lấy hoặc xem vì sao không nên dùng.</p></div>
      <div><div class="h2-tiles" role="group" aria-label="Đồ dùng trên bàn đầu giường">${items.map(([x]) => `<button class="h2-tile" data-id="${x.id}" aria-pressed="false">${ic(x.id)}<span>${esc(x.name)}</span><small></small></button>`).join('')}</div>
      <div class="lf-go"><button class="btn go big" id="xong" disabled>Xong rồi</button></div><div id="fb" aria-live="polite"></div></div></div>`;
    const q = id => box.querySelector('#' + id);
    box.querySelectorAll('.h2-tile').forEach(b => b.onclick = () => {
      const [x, good] = items.find(([y]) => y.id === b.dataset.id);
      if (good) {
        if (picked.has(x.id)) return; picked.add(x.id); b.setAttribute('aria-pressed', 'true'); b.querySelector('small').textContent = 'Đã lấy'; api.yay(`${x.name}: ${x.fix}`);
        q('fb').innerHTML = pop(api, x.name, x.fix); api.coach(picked.size < G.length ? `Món này có ích! Đã lấy ${picked.size} món.` : 'Đủ đồ cần thiết rồi! Bấm Xong nhé.', 'love');
      } else {
        if (bad.has(x.id)) return; bad.add(x.id); if (x.med) medTaps++; b.classList.add('no'); b.setAttribute('aria-disabled', 'true'); b.querySelector('small').textContent = 'Không nên dùng';
        api.oops(x.fix, 'shock', 2600); q('fb').innerHTML = pop(api, x.name + ': không nên dùng', x.fix, true);
      }
      q('xong').disabled = !picked.size;
    });
    q('xong').onclick = () => {
      if (picked.size < G.length && !warned) { warned = true; api.coach(`Còn ${G.length - picked.size} món có ích nữa đó. Tìm thêm hoặc bấm Xong lần nữa.`, 'shock'); api.sfx.tap(); return; }
      api.sfx.tap(); const score = picked.size / G.length - .15 * bad.size;
      const rv = [...G.map(x => review(picked.has(x.id), `Nên dùng: ${x.name}`, x.fix, 'Chưa lấy')), ...B.map(x => review(!bad.has(x.id), `Không dùng: ${x.name}`, x.fix, 'Đã chọn nhầm'))];
      box.innerHTML = `<div class="h2-red" role="note" aria-labelledby="rh"><h3 id="rh"><svg viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">${I.sos}</svg>Dấu hiệu phải đi khám ngay</h3><ul>${D.p3.red.map(r => `<li><i aria-hidden="true"></i>${esc(r)}</li>`).join('')}</ul><p>${esc(D.p3.redMsg)}</p></div>`;
      api.coach('Theo dõi bụng mình, thấy dấu hiệu đỏ là đi khám liền nhé!', 'happy');
      cont(api, box, 'Mình nhớ rồi', () => next(score, rv, `${picked.size}/${G.length} món đúng${bad.size ? `, chọn nhầm ${bad.size}` : ''}`));
    };
  }
};

// =====================================================================================
// BÀI · SƠ CỨU NHANH TAY
// =====================================================================================
window.GAMES.so_cuu = (st, api) => {
  const D = H.so_cuu; let nguy = 0;
  const IC = { bep: 'bong', ban: 'bang', san: 'nang' }, HINT = { bep: 'Bình tĩnh! Làm từng bước một nhé.', ban: 'Không hoảng, ấn chặt trước đã.', san: 'Bạn Gấu cần mình ngay. Chọn bước đúng nhé!' };
  lesson(st, api, {
    title: 'Một ngày xui xẻo', story: D.story, lesson: D.lesson, reward: { items: window.DATA.games.so_cuu.reward.items },
    note: 'Bài này chỉ dạy vài bước sơ cứu ban đầu. Nặng hoặc không chắc: gọi 115.',
    scene: () => aidSvg(api, 'bep', 0),
    final: () => aidSvg(api, 'san', 4) + [[20, 20], [50, 14], [80, 40]].map(([x, y], i) => sparkle(x, y, i * .3)).join(''),
    phases: D.scenes.map(sc => ({ ic: IC[sc.svg], name: sc.name, short: `${sc.nodes.length} bước xử lý`, hint: HINT[sc.svg], play: (b, n) => scene(sc, b, n) })),
    criterion4: () => ({ name: 'An toàn', ic: 'bang', v: Math.max(0, 1 - .2 * nguy), text: nguy ? `Chọn cách nguy hiểm ${nguy} lần` : 'Không chọn cách nguy hiểm nào' }),
    detail: () => ({ nguy }),
  });
  function scene(sc, box, next) {
    const N = sc.nodes.length, res = []; let k = 0, right = 0;
    box.innerHTML = `<div class="h2-two"><div class="lf-scene" id="sv">${aidSvg(api, sc.svg, 0)}</div><div id="qh"></div></div>`;
    const q = id => box.querySelector('#' + id);
    function ask() {
      const n = sc.nodes[k];
      quiz(api, q('qh'), n, k, N, (first, host) => {
        if (first) right++; res.push(review(first, `${n.q} → ${n.o[0]}`, n.why, 'Chọn lại'));
        q('sv').innerHTML = aidSvg(api, sc.svg, k + 1); api.coach(first ? 'Chuẩn luôn!' : 'Đúng rồi, nhớ bước này nhé.', 'love');
        host.innerHTML = pop(api, 'Vì sao?', n.why);
        cont(api, host, k + 1 < N ? 'Bước tiếp theo' : 'Xong cảnh này', () => { k++; if (k < N) { ask(); const h = q('qh').querySelector('h3'); h.tabIndex = -1; h.focus({ preventScroll: true }); q('qh').scrollIntoView({ block: 'nearest' }); } else next(right / N, res, `${right}/${N} bước đúng ngay lần đầu`); });
      }, () => nguy++);
    }
    ask();
  }
};
})();
