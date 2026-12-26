// PROTOTYPE - NOT FOR PRODUCTION
// Hai bài thủ tục khám bệnh (chương Sức khỏe): GAMES.phong_kham và GAMES.benh_vien. Nội dung ở health-data.js.
// Mỗi bài là một chuỗi bước; bước nào cũng sửa lại được ngay, điểm tính theo lần làm đầu. Dùng lại khung .lf của life-games.js.
// Mọi thao tác đều bấm được bằng chuột, chạm và bàn phím. Không bước nào mất điểm vì làm chậm.
(() => {
const H = window.HEALTH, L0 = '#5b3a32', K = `stroke="${L0}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
const css = document.createElement('style');
css.textContent = `
.hc-bar{flex:1 1 260px;min-width:0}.hc-bar b{font:800 16px/1.3 'Baloo 2',Baloo2,sans-serif}
.hc-seg{display:flex;gap:5px;margin-top:5px}.hc-seg i{flex:1;height:12px;border-radius:99px;border:2.5px solid ${L0};background:#fff}.hc-seg i.done{background:#7fb77e}.hc-seg i.on{background:#ffd256}
.hc-note{border:3px solid ${L0};border-radius:16px;background:#fff6cf;box-shadow:0 3px 0 ${L0};margin:0 0 14px}
.hc-note summary{min-height:44px;display:flex;align-items:center;gap:8px;padding:6px 14px;cursor:pointer;font-weight:800;font-size:16px}.hc-note p{margin:0;padding:0 14px 12px;line-height:1.55}
.hc-two{display:grid;grid-template-columns:minmax(0,1fr) 236px;gap:16px;align-items:start}
.hc-side{display:grid;gap:12px}
.hc-task{border:3px solid ${L0};border-radius:18px;background:#fff;box-shadow:0 4px 0 ${L0};padding:12px 14px;font-weight:700;line-height:1.45}.hc-task b{display:block;font:800 18px/1.25 'Baloo 2',Baloo2,sans-serif;color:#b8452f;margin-bottom:2px}
.hc-map{position:relative;border:3px solid ${L0};border-radius:22px;overflow:hidden;box-shadow:0 6px 0 ${L0};background:#f8ecd8;container-type:inline-size;width:100%;max-width:calc((100vh - 250px)*1.667);min-width:min(100%,420px);margin:0 auto}
.hc-map>svg{display:block;width:100%;height:auto}
.hc-room{position:absolute;display:grid;place-content:center;justify-items:center;gap:.3cqw;padding-bottom:.8cqw!important;border:0;background:transparent;padding:0;font:inherit;color:#3b2a20;border-radius:10px}
button.hc-room{cursor:pointer}button.hc-room:hover{background:#ffffff66}button.hc-room:focus-visible{outline:4px solid #2f6f99;outline-offset:-5px;background:#ffffff66}
.hc-room svg{width:6.2cqw;height:6.2cqw;overflow:visible}
.hc-room span{background:#fffdf6;border:2.5px solid ${L0};border-radius:9px;padding:1px .8cqw;font:800 clamp(11px,2.05cqw,16px)/1.25 'Baloo 2',Baloo2,sans-serif;box-shadow:0 2px 0 ${L0};text-align:center}
.hc-room.no span{background:#fde0d9}.hc-room.yes span{background:#d5efd9}
.hc-walk{position:absolute;width:7.8cqw;transform:translate(-50%,-82%);transition:left .13s linear,top .13s linear;pointer-events:none;filter:drop-shadow(0 3px 0 #5b3a3233);z-index:2}.hc-walk svg{width:100%!important;height:auto!important;display:block}
.still .hc-walk{transition:none}
.hc-pad{display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center}
.hc-pad button{width:56px;height:52px;border:3px solid ${L0};border-radius:14px;background:#fff;box-shadow:0 4px 0 ${L0};cursor:pointer;display:grid;place-items:center;padding:0}.hc-pad button:active{transform:translateY(3px);box-shadow:0 1px 0 ${L0}}
.hc-pad button:nth-child(1){grid-column:2}.hc-pad button:nth-child(2){grid-column:1}
.hc-enter{min-height:60px;display:grid}
.hc-q{border:3px solid ${L0};border-radius:20px;background:#fff;box-shadow:0 5px 0 ${L0};padding:14px 18px;margin:0 0 14px}.hc-q h3{margin:0 0 10px;font:800 18px/1.3 'Baloo 2',Baloo2,sans-serif}
.hc-q.bad{border-color:#b03f2b;box-shadow:0 5px 0 #b03f2b}.hc-err{margin:10px 0 0;font-weight:800;color:#a53421}.hc-err:empty{display:none}
.hc-opts{display:flex;flex-wrap:wrap;gap:10px}
.hc-opts.col{display:grid}
.hc-o{min-height:48px;padding:8px 16px;border:3px solid ${L0};border-radius:14px;background:#fffdf6;font:700 16px/1.4 inherit;font-family:inherit;color:#3b2a20;text-align:left;cursor:pointer;box-shadow:0 3px 0 ${L0}}
.hc-o:hover{background:#fff3c4}.hc-o[aria-pressed=true]{background:#ffd256}.hc-o:disabled{background:#f1e7db;color:#6b5243;cursor:default;border-style:dashed;box-shadow:none}
.hc-o:focus-visible,.hc-note summary:focus-visible,.hc-pad button:focus-visible,.hc-bill:focus-visible,.hc-it:focus-visible{outline:4px solid #2f6f99;outline-offset:2px}
.hc-desk{display:grid;grid-template-columns:150px minmax(0,1fr);gap:16px;align-items:start}.hc-who{position:sticky;top:0;text-align:center;font-weight:800}.hc-who svg{width:100%!important;height:auto!important;display:block}
.hc-me{margin:0 0 10px auto;max-width:78%;width:fit-content;background:#dff1e2;border:3px solid ${L0};border-radius:18px 18px 4px 18px;padding:8px 14px;font-weight:700}
.hc-dr{margin:0 0 10px;max-width:84%;width:fit-content;background:#fff;border:3px solid ${L0};border-radius:18px 18px 18px 4px;padding:8px 14px;font-weight:700}.hc-dr small{display:block;font-weight:600;color:#6b5243;font-size:14px}
.hc-hall{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:18px;align-items:stretch;background:linear-gradient(#dfeee9 0 62%,#f0dcc0 62%);border:3px solid ${L0};border-radius:22px;padding:18px;box-shadow:0 6px 0 ${L0}}
.hc-led{background:#33413f;border:4px solid ${L0};border-radius:18px;padding:14px 18px;color:#eafff6;display:grid;gap:8px;align-content:center}
.hc-led div{display:flex;justify-content:space-between;align-items:center;font:800 20px/1.2 'Baloo 2',Baloo2,sans-serif;background:#25302e;border-radius:12px;padding:8px 14px}.hc-led strong{font-size:38px;line-height:1;color:#ffd98a;font-variant-numeric:tabular-nums}
.hc-led p{margin:0;min-height:24px;font-weight:700}
.hc-tk{justify-self:center;align-self:center;width:min(210px,100%);background:#fffdf6;border:3px solid ${L0};border-radius:6px;padding:14px 12px 20px;text-align:center;box-shadow:0 5px 0 ${L0};clip-path:polygon(0 0,100% 0,100% 96%,95% 100%,90% 96%,85% 100%,80% 96%,75% 100%,70% 96%,65% 100%,60% 96%,55% 100%,50% 96%,45% 100%,40% 96%,35% 100%,30% 96%,25% 100%,20% 96%,15% 100%,10% 96%,5% 100%,0 96%);font-weight:700}
.hc-tk strong{display:block;font:800 54px/1.1 'Baloo 2',Baloo2,sans-serif;color:#b8452f}.hc-tk.in{animation:hcprint .7s cubic-bezier(.22,1,.36,1)}@keyframes hcprint{from{transform:translateY(-46px);opacity:0}}.still .hc-tk.in{animation:none}
.hc-seats{grid-column:1/-1;display:flex;justify-content:center;gap:clamp(6px,2vw,22px)}.hc-seats>span{width:clamp(54px,9vw,92px);position:relative}.hc-seats>span::after{content:"";position:absolute;left:-4px;right:-4px;bottom:-6px;height:14px;background:#6fb9ad;border:3px solid ${L0};border-radius:8px}.hc-seats svg{width:100%!important;height:auto!important;display:block}
.hc-ring{display:grid;place-items:center;gap:8px;padding:10px;text-align:center;font-weight:800}.hc-ring svg.rg{width:120px;height:120px}
.hc-lab{display:flex;justify-content:center;align-items:end;gap:10px;background:linear-gradient(#f9dfe1 0 70%,#f0dcc0 70%);border:3px solid ${L0};border-radius:22px;box-shadow:0 6px 0 ${L0};padding:16px 16px 10px;margin-bottom:14px}.hc-lab>div{width:min(170px,38%)}.hc-lab>div svg{width:100%!important;height:auto!important;display:block}.hc-lab>svg{width:90px;height:90px;flex:none}
.hc-paper{position:relative;max-width:620px;margin:0 auto;background:#fffdf6;border:3px solid ${L0};border-radius:10px;box-shadow:0 7px 0 ${L0};padding:20px clamp(16px,4vw,34px) 24px;line-height:1.55;transform-origin:50% 0}
.hc-paper.open{animation:hcopen .9s cubic-bezier(.22,1,.36,1)}@keyframes hcopen{from{clip-path:inset(0 0 96% 0);transform:rotate(-2deg)}to{clip-path:inset(0 0 -12px 0);transform:none}}.still .hc-paper.open{animation:none}
.hc-paper h3{text-align:center;margin:0 0 12px;font:800 26px/1.2 'Baloo 2',Baloo2,sans-serif;color:#b8452f}.hc-paper dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 14px;margin:0}.hc-paper dt{font-weight:700;color:#6b5243}.hc-paper dd{margin:0;font-weight:800}
.hc-paper ol{margin:12px 0;padding-left:24px;display:grid;gap:8px}.hc-paper ol b{display:block;font-size:17px}.hc-paper ol small{font-size:14px;color:#6b5243;font-weight:600}
.hc-paper ul{margin:6px 0 0;padding-left:20px}.hc-sign{text-align:right;font-weight:800;margin-top:10px}
.hc-papers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.hc-papers .hc-paper{width:100%;box-sizing:border-box}
.hc-inv{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}.hc-inv td{padding:8px 4px;border-bottom:2px dashed #dcc3a6;font-weight:700}.hc-inv td:last-child{text-align:right;white-space:nowrap}.hc-inv tr.sum td{border-bottom:0;font:800 20px/1.3 'Baloo 2',Baloo2,sans-serif;color:#b8452f}
.hc-pay{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:18px;align-items:start}
.hc-tray{min-height:132px;border:3px dashed #a9805e;border-radius:18px;background:#fbeedb;padding:12px;display:flex;flex-wrap:wrap;gap:8px;align-content:start}.hc-tray .ph{margin:auto;color:#6b5243;font-weight:700;text-align:center}
.hc-purse{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}
.hc-bill{position:relative;width:124px;height:60px;border:3px solid ${L0};border-radius:9px;background:var(--c);font:800 18px/1 'Baloo 2',Baloo2,sans-serif;color:#3b2a20;cursor:pointer;box-shadow:0 3px 0 ${L0};overflow:hidden}.hc-bill::before{content:"";position:absolute;inset:5px;border:2px solid #ffffffa8;border-radius:5px}.hc-bill:hover{transform:translateY(-2px)}.hc-bill:disabled{opacity:.45;cursor:default;transform:none}
.hc-purse .hc-bill{height:66px;padding:0 0 20px}.hc-bill small{position:absolute;left:50%;transform:translateX(-50%);bottom:8px;font:800 13px/1 Baloo2,sans-serif;background:#fffdf6;border-radius:6px;padding:2px 5px}
.hc-pack{display:grid;grid-template-columns:repeat(auto-fill,minmax(114px,1fr));gap:12px}
.hc-it.tile{display:grid;justify-items:center;align-content:center;padding:10px 8px;border-radius:18px;border:3px solid ${L0};box-shadow:0 4px 0 ${L0};font-weight:800;cursor:grab}.hc-it.picked{outline:4px solid #ffd256;outline-offset:3px}
.hc-talk svg{max-width:100%;height:auto}.hc-tray .hc-bill:disabled{opacity:1}
.hc-it{display:grid;justify-items:center;gap:4px;padding:10px 8px;min-height:132px;border:3px solid ${L0};border-radius:18px;background:#fff;box-shadow:0 4px 0 ${L0};font:800 15px/1.25 inherit;font-family:inherit;color:#3b2a20;cursor:pointer;text-align:center}.hc-it svg{width:64px;height:64px;overflow:visible}.hc-it small{font-size:13px;color:#6b5243}.hc-it[aria-pressed=true]{background:#dff1e2}.hc-it[aria-pressed=true] small{color:#24593a}
.hc-cash{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.hc-cash>div{display:grid;justify-items:center;gap:6px}.hc-cash .hc-bill{cursor:default;box-shadow:none}.hc-cash .hc-bill:hover{transform:none}
.hc-st{display:flex;align-items:center;gap:8px;font-weight:800;font-variant-numeric:tabular-nums}.hc-st button{width:44px;height:44px;border:3px solid ${L0};border-radius:12px;background:#fff;font:800 22px/1 Baloo2,sans-serif;color:${L0};cursor:pointer}.hc-st button:disabled{opacity:.35;cursor:default}
.hc-sum{font:800 22px/1.3 'Baloo 2',Baloo2,sans-serif}
.hc-hand{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:18px;align-items:center}.hc-drop{border:3px dashed #a9805e;border-radius:22px;background:#e3f3ef;padding:12px;text-align:center;font-weight:800;min-height:200px}.hc-drop svg{width:150px!important;height:auto!important}.hc-drop.over{background:#fff3bf}
.lf.hunting .hc-drop{outline:5px solid #ffd256;outline-offset:2px}
.hc-home .cat{position:absolute;bottom:7%;width:13%;left:24%;animation:hchome 4s ease-in-out forwards}.hc-home .cat svg{width:100%!important;height:auto!important;display:block}@keyframes hchome{to{left:66%}}.still .hc-home .cat{animation:none;left:66%}
.hc-warn{margin-top:14px;padding:10px 16px;border:3px solid #b03f2b;border-radius:16px;background:#fff1ec;font-weight:700}
@media(max-width:820px){.hc-two,.hc-pay,.hc-hand,.hc-papers{grid-template-columns:minmax(0,1fr)}.hc-map{max-width:none}.hc-desk{grid-template-columns:84px minmax(0,1fr)}.hc-hall{grid-template-columns:minmax(0,1fr)}}
@media(max-width:520px){.hc-cash{grid-template-columns:repeat(2,minmax(0,1fr))}.hc-room svg{width:7cqw;height:7cqw}.hc-room span{font-size:10.5px;padding:0 3px;border-width:2px}.hc-desk{grid-template-columns:minmax(0,1fr)}.hc-who{position:static;width:96px}}
@media(prefers-reduced-motion:reduce){.hc-walk{transition:none}.hc-tk.in,.hc-paper.open{animation:none}.hc-home .cat{animation:none;left:66%}}
`;
document.head.appendChild(css);

const vnd = n => n.toLocaleString('vi-VN') + 'đ', rv = (ok, t, why, noL) => ({ ok, t, why, noL });
const still = () => document.documentElement.classList.contains('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
const sum = a => a.reduce((x, y) => x + y, 0), clamp = v => Math.max(0, Math.min(1, v));
const NOTE = { 500000: '#8fd0d8', 200000: '#eba79a', 100000: '#a5d3a0', 50000: '#f3b7cf', 20000: '#a3c4ec', 10000: '#f0d58a', 5000: '#c9c3ea' };
const note = (v, tag = 'span', extra = '', more = '') => `<${tag} class="hc-bill" style="--c:${NOTE[v]};${tag === 'span' ? 'display:grid;place-items:center' : ''}" ${extra}>${v.toLocaleString('vi-VN')}${more}</${tag}>`;

// ---------- Hình 64×64 ----------
const I = {
  ong_nghe: `<path d="M16 8v14a12 12 0 0 0 24 0V8" fill="none" stroke="${L0}" stroke-width="5" stroke-linecap="round"/><path d="M28 34v8a12 12 0 0 0 24 0v-6" fill="none" stroke="${L0}" stroke-width="5"/><circle cx="52" cy="30" r="8" fill="#6fb9ad" ${K}/><circle cx="52" cy="30" r="3" fill="#fff"/>`,
  ong_mau: `<g transform="rotate(20 32 32)"><rect x="24" y="10" width="16" height="46" rx="8" fill="#fff" ${K}/><path d="M25.500 32h13v16a6.500 6.500 0 0 1-13 0z" fill="#e88a8f"/><rect x="21" y="5" width="22" height="10" rx="4" fill="#c7b4f5" ${K}/></g>`,
  x_quang: `<rect x="10" y="6" width="44" height="52" rx="6" fill="#4b5f78" ${K}/><path d="M32 14v36M20 22q12-6 24 0M18 31q14-6 28 0M20 40q12-6 24 0" fill="none" stroke="#eaf4ff" stroke-width="4" stroke-linecap="round"/>`,
  wc: `<path d="M16 28h32a16 14 0 0 1-32 0z" fill="#fff" ${K}/><path d="M26 42h12l2 12H24z" fill="#fff" ${K}/><path d="M32 28V16q0-6 8-6" fill="none" stroke="#7a9db3" stroke-width="5" stroke-linecap="round"/><path d="M42 14l2 6" stroke="#4fb3ea" stroke-width="4" stroke-linecap="round"/>`,
  ghe: `<path d="M8 34h48v10H8z" fill="#6fb9ad" ${K}/><rect x="10" y="16" width="20" height="18" rx="5" fill="#8fd0c5" ${K}/><rect x="34" y="16" width="20" height="18" rx="5" fill="#8fd0c5" ${K}/><path d="M14 44v12M50 44v12" ${K}/>`,
  ho_so: `<path d="M8 16h18l5 6h25v32H8z" fill="#ffd98a" ${K}/><path d="M8 28h48" ${K}/><path d="M18 38h22M18 46h14" stroke="#c98952" stroke-width="3" stroke-linecap="round"/>`,
  thuoc: `<rect x="10" y="20" width="26" height="36" rx="6" fill="#fff" ${K}/><rect x="8" y="10" width="30" height="12" rx="4" fill="#5fa77a" ${K}/><path d="M23 30v14M16 37h14" stroke="#5fa77a" stroke-width="5" stroke-linecap="round"/><g transform="rotate(-30 48 44)"><rect x="38" y="38" width="22" height="12" rx="6" fill="#f4a4b0" ${K}/><path d="M49 38v12" ${K}/></g>`,
  chuong: `<path d="M12 44a20 20 0 0 1 40 0z" fill="#ffd256" ${K}/><rect x="8" y="44" width="48" height="9" rx="4" fill="#c98952" ${K}/><circle cx="32" cy="20" r="4" fill="#fff" ${K}/><path d="M12 18l-5-5M52 18l5-5" ${K}/>`,
  da_day: `<path d="M26 6v12c0 8-14 8-14 24 0 10 8 16 18 16 14 0 24-10 24-24 0-12-12-16-16-8-2 4-3-2-3-8V6" fill="#f2a48f" ${K}/><path d="M22 42q8 6 18-2" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
  tai: `<path d="M18 32c-4-16 4-26 15-26s19 9 17 21c-2 9-9 11-10 19-1 7-6 12-12 12-5 0-8-3-8-8" fill="#f7cfae" ${K}/><path d="M26 28c0-8 4-12 9-11 6 1 7 9 2 13-4 3-5 5-5 10" fill="none" ${K}/>`,
  ban_tay: `<path d="M18 34V18a4 4 0 0 1 8 0V12a4 4 0 0 1 8 0v5a4 4 0 0 1 8 1v6a4 4 0 0 1 8 1v15c0 12-8 18-17 18-8 0-12-4-16-11l-7-10c-2-4 3-7 6-4z" fill="#f7cfae" ${K}/><g fill="#e0705f"><circle cx="30" cy="40" r="3"/><circle cx="39" cy="36" r="2.500"/><circle cx="38" cy="46" r="3"/></g>`,
  mat: `<path d="M4 32q28-34 56 0q-28 34-56 0z" fill="#fff" ${K}/><circle cx="32" cy="32" r="11" fill="#6fb9ad" ${K}/><circle cx="32" cy="32" r="5" fill="${L0}"/><circle cx="36" cy="28" r="2.500" fill="#fff"/>`,
  rang: `<path d="M14 16c2-12 14-8 18-6 4-2 16-6 18 6 2 14-6 20-7 34-1 9-8 8-8-1 0-9-6-9-6 0 0 9-7 10-8 1-1-14-9-20-7-34z" fill="#fff" ${K}/><path d="M20 20q2-6 8-4" fill="none" stroke="#b9d9ea" stroke-width="4" stroke-linecap="round"/>`,
  cap_cuu: `<path d="M16 42V28a16 16 0 0 1 32 0v14z" fill="#e8624e" ${K}/><rect x="10" y="42" width="44" height="12" rx="4" fill="#fff" ${K}/><path d="M32 4V1M8 14l-4-3M56 14l4-3" ${K}/><path d="M32 22v14M25 29h14" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  ly: `<path d="M12 20h32v22a12 12 0 0 1-12 12h-8a12 12 0 0 1-12-12z" fill="#fff" ${K}/><path d="M44 26h6a6 6 0 0 1 0 14h-6" fill="none" ${K}/><path d="M22 14c-3-4 3-5 0-10M32 14c-3-4 3-5 0-10" stroke="#e59a4a" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  y_ta: `<path d="M8 28l6-16h36l6 16-6 22H14z" fill="#fff" ${K}/><path d="M32 18v18M23 27h18" stroke="#d9604a" stroke-width="7" stroke-linecap="round"/>`,
  the_bhyt: `<rect x="4" y="14" width="56" height="38" rx="6" fill="#dff0fb" ${K}/><path d="M4 24h56" stroke="#3f7f9c" stroke-width="6"/><rect x="10" y="32" width="13" height="14" rx="3" fill="#ffd98a" ${K}/><path d="M29 35h24M29 43h16" ${K}/>`,
  dien_thoai: `<rect x="18" y="4" width="28" height="56" rx="7" fill="#4b5f78" ${K}/><rect x="22" y="11" width="20" height="38" rx="2" fill="#dff0fb"/><path d="M32 20v12M26 26h12" stroke="#d9604a" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="54" r="2" fill="#fff"/>`,
  khau_trang: `<path d="M14 22q18-8 36 0v18q-18 16-36 0z" fill="#a9d9e8" ${K}/><path d="M14 24C2 24 2 40 15 40M50 24c12 0 12 16-1 16" fill="none" ${K}/><path d="M18 30h28M18 37h28" stroke="#fff" stroke-width="3"/>`,
  can_cuoc: `<rect x="4" y="14" width="56" height="38" rx="6" fill="#f9e7c3" ${K}/><circle cx="18" cy="29" r="6" fill="#f2a64a" ${K}/><path d="M9 45q9-12 18 0" fill="#f2a64a" ${K}/><path d="M34 26h20M34 34h20M34 42h12" ${K}/>`,
  gau_bong: `<circle cx="18" cy="14" r="8" fill="#c98952" ${K}/><circle cx="46" cy="14" r="8" fill="#c98952" ${K}/><circle cx="32" cy="26" r="18" fill="#d9a06a" ${K}/><ellipse cx="32" cy="50" rx="17" ry="11" fill="#d9a06a" ${K}/><circle cx="26" cy="24" r="2.500" fill="${L0}"/><circle cx="38" cy="24" r="2.500" fill="${L0}"/><ellipse cx="32" cy="32" rx="6" ry="4" fill="#fff1dc" ${K}/>`,
  tra_sua: `<path d="M18 20h28l-4 38H22z" fill="#e9cfae" ${K}/><path d="M15 15h34l-2 5H17z" fill="#fff8ec" ${K}/><path d="M36 15l6-12" stroke="#f4a4b0" stroke-width="4" stroke-linecap="round"/><g fill="${L0}"><circle cx="27" cy="50" r="3"/><circle cx="35" cy="51" r="3"/><circle cx="31" cy="44" r="3"/></g>`,
  may_game: `<rect x="4" y="18" width="56" height="30" rx="14" fill="#c7b4f5" ${K}/><rect x="21" y="23" width="22" height="18" rx="3" fill="#4b5f78" ${K}/><path d="M12 28v10M7 33h10" ${K}/><circle cx="50" cy="29" r="2.500" fill="#d9604a"/><circle cx="53" cy="37" r="2.500" fill="#d9604a"/>`,
  benh_an: `<rect x="12" y="6" width="40" height="52" rx="5" fill="#fffdf6" ${K}/><rect x="22" y="2" width="20" height="9" rx="3" fill="#6fb9ad" ${K}/><path d="M32 18v10M27 23h10" stroke="#d9604a" stroke-width="4" stroke-linecap="round"/><path d="M20 36h24M20 43h24M20 50h14" ${K}/>`,
  don_thuoc: `<path d="M12 6h32l8 9v43H12z" fill="#fff6cf" ${K}/><path d="M44 6v9h8" fill="none" ${K}/><path d="M20 22h16M20 31h24M20 40h24" ${K}/><rect x="22" y="46" width="20" height="8" rx="4" fill="#f4a4b0" ${K}/>`,
  ve_xe: `<path d="M6 18h52v9a5 5 0 0 0 0 10v9H6v-9a5 5 0 0 0 0-10z" fill="#ffd98a" ${K}/><path d="M42 19v27" stroke="${L0}" stroke-width="2.400" stroke-dasharray="4 4"/><circle cx="17" cy="37" r="4" fill="none" ${K}/><circle cx="32" cy="37" r="4" fill="none" ${K}/><path d="M17 37l6-9h6l3 9" fill="none" ${K}/>`,
  the_tv: `<rect x="4" y="14" width="56" height="38" rx="6" fill="#cfe8d3" ${K}/><path d="M12 24q10-4 18 2q8-6 18-2v18q-10-4-18 2q-8-6-18-2z" fill="#fff" ${K}/><path d="M30 26v18" ${K}/>`,
};
const ic = id => `<svg viewBox="0 0 64 64" aria-hidden="true">${I[id] || ''}</svg>`;
const arrow = r => `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M5 15l7-7 7 7" fill="none" stroke="${L0}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" transform="rotate(${r} 12 12)"/></svg>`;
const building = (big) => { // mặt tiền phòng khám / bệnh viện
  const win = (x, y) => `<rect x="${x}" y="${y}" width="36" height="30" rx="5" fill="#cdeaf6" ${K}/><path d="M${x + 18} ${y}v30" ${K}/>`, w = big ? 420 : 280, x = big ? 120 : 190, h = big ? 190 : 126, y = 262 - h;
  const cols = big ? [146, 200, 424, 478] : [214, 410], rows = big ? [108, 154, 200] : [178];
  const tree = (tx, s) => `<g transform="translate(${tx} 262) scale(${s})"><path d="M0 0v-34" stroke="#8b6b55" stroke-width="9"/><circle cy="-52" r="27" fill="#9cc5a1" ${K}/><circle cx="-9" cy="-60" r="5" fill="#c4e0c3"/></g>`;
  return `<rect width="660" height="300" fill="#ffe9d3"/><circle cx="590" cy="56" r="26" fill="#ffd98a"/><g fill="#fff"><ellipse cx="92" cy="52" rx="44" ry="14"/><ellipse cx="114" cy="42" rx="26" ry="14"/><ellipse cx="500" cy="34" rx="36" ry="11"/></g><rect y="258" width="660" height="42" fill="#dcc3a0"/><path d="M0 258h660" ${K}/>
   <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fffaf2" ${K}/><rect x="${x - 8}" y="${y - 12}" width="${w + 16}" height="22" rx="8" fill="${big ? '#6fb9ad' : '#d9604a'}" ${K}/>${cols.flatMap(a => rows.map(b => win(a, b))).join('')}
   <rect x="262" y="${big ? 100 : 142}" width="136" height="38" rx="9" fill="#fff" ${K}/><text x="330" y="${big ? 126 : 168}" text-anchor="middle" font-family="'Baloo 2',Baloo2,sans-serif" font-weight="800" font-size="20" fill="#b8452f">${big ? 'BỆNH VIỆN' : 'PHÒNG KHÁM'}</text>${big ? `<g transform="translate(330 168)"><circle r="20" fill="#fff" ${K}/><path d="M0-11v22M-11 0h22" stroke="#d9604a" stroke-width="7" stroke-linecap="round"/></g>` : ''}
   <rect x="288" y="198" width="84" height="62" rx="5" fill="#bfe3dc" ${K}/><path d="M330 198v62" ${K}/><path d="M278 198h104l-10-12h-84z" fill="#ffd256" ${K}/>${tree(big ? 70 : 130, 1)}${tree(big ? 592 : 526, 1.1)}${tree(big ? 628 : 572, .7)}`;
};
const scene = big => `<svg viewBox="0 0 660 300" aria-hidden="true">${building(big)}</svg>`;

// =====================================================================================
// KHUNG BÀI: chuỗi bước. Mỗi bước: { name, hint, play(box, next) }, next(điểm 0..1 hoặc null, [nhìn lại]). crit: nhóm tiêu chí
// =====================================================================================
function journey(st, api, cfg) {
  const got = {}, reviews = [], path = [];
  st.classList.add('lf'); api.onCleanup(() => st.classList.remove('lf', 'hunting'));
  api.coach = (text, mood = 'happy') => { const c = st.querySelector('.lf-coach'); if (!c) return; c.querySelector('.mo').innerHTML = api.mochi({ mood, size: 64 }); c.querySelector('.bb').textContent = text; };
  st.innerHTML = `<div class="sw"><div class="lf-scene" style="max-width:820px;margin:0 auto 16px">${scene(cfg.big)}<div class="lf-cat" style="left:${cfg.big ? 34 : 30}%;top:56%;width:14%">${api.mochi({ mood: 'sad', size: 160 })}</div></div>
    <div class="lf-talk hc-talk"><div>${api.mochi({ mood: 'sad', size: 120 })}</div><div class="lf-bub"><b class="t">${api.esc(cfg.title)}</b>${api.esc(cfg.story)}</div></div>
    <div class="hc-warn">Khó thở, đau ngực, co giật, lơ mơ hoặc ngất: bỏ qua mọi thủ tục, gọi 115 hoặc vào thẳng Cấp cứu.</div>
    <p class="small muted" style="margin:12px 0 0">Trong bài này Mochi đóng vai một bạn sinh viên. Mèo thật bị ốm thì đưa đi thú y, không cho uống thuốc của người. Giá tiền và số phòng là số liệu mô phỏng.</p>
    <div class="lf-go"><button class="btn go big" id="hcgo">${cfg.cta}</button></div></div>`;
  st.querySelector('#hcgo').onclick = () => { api.sfx.tap(); run(0); };
  function run(i) {
    if (i >= cfg.steps.length) return end();
    const s = cfg.steps[i], N = cfg.steps.length;
    st.innerHTML = `<div class="sw"><div class="lf-top"><div class="hc-bar"><b>Bước ${i + 1}/${N}</b><div class="hc-seg" aria-hidden="true">${cfg.steps.map((_, j) => `<i class="${j < i ? 'done' : j === i ? 'on' : ''}"></i>`).join('')}</div></div><div class="lf-coach" aria-live="polite"><div class="mo">${api.mochi({ mood: 'happy', size: 64 })}</div><div class="bb">${api.esc(s.hint)}</div></div></div><h2 class="lf-rib">${api.esc(s.name)}</h2>${s.note ? `<details class="hc-note"><summary>Xem lại tình trạng của Mochi</summary><p>${api.esc(cfg.feel)}</p></details>` : ''}<div id="hcb"></div></div>`;
    st.scrollTop = 0; const h = st.querySelector('h2'); h.tabIndex = -1; h.focus({ preventScroll: true });
    let used = false;
    s.play(st.querySelector('#hcb'), (score, r = []) => { if (used) return; used = true; if (score != null) { (got[s.crit] = got[s.crit] || []).push(clamp(score)); path.push([i + 1, Math.round(clamp(score) * 100) / 100]); } reviews.push(...r); api.later(still() ? 50 : 350, () => run(i + 1)); });
  }
  function end() {
    const crit = cfg.crit.map(([k, name]) => { const v = sum(got[k] || [1]) / (got[k] || [1]).length; return { name, v, text: Math.round(v * 100) + '% đúng ngay lần đầu' }; }), score = sum(crit.map(c => c.v)) / crit.length;
    st.innerHTML = `<div class="sw"><div class="lf-scene hc-home" style="max-width:820px;margin:0 auto 16px"><svg viewBox="0 0 660 260" aria-hidden="true"><rect width="660" height="260" fill="#ffe3cf"/><circle cx="330" cy="70" r="34" fill="#ffd98a"/><path d="M0 190q160-60 330-10t330-10v90H0z" fill="#b9d8a6"/><path d="M0 236h660" stroke="#f1dfbd" stroke-width="34"/><g transform="translate(-60 -8) scale(.8)"><rect x="90" y="110" width="170" height="160" rx="8" fill="#fffaf2" ${K}/><rect x="84" y="100" width="182" height="18" rx="7" fill="${cfg.big ? '#6fb9ad' : '#d9604a'}" ${K}/><path d="M175 136v34M158 153h34" stroke="#d9604a" stroke-width="11" stroke-linecap="round"/><rect x="150" y="204" width="50" height="66" fill="#bfe3dc" ${K}/></g><g><path d="M486 124l74-56 74 56z" fill="#d9604a" ${K}/><rect x="500" y="124" width="120" height="86" fill="#fff0d8" ${K}/><rect x="545" y="154" width="32" height="56" rx="4" fill="#c98952" ${K}/><rect x="512" y="142" width="24" height="24" rx="3" fill="#ffd98a" ${K}/><rect x="586" y="142" width="24" height="24" rx="3" fill="#ffd98a" ${K}/></g></svg><div class="cat">${api.mochi({ mood: 'happy', size: 160 })}</div></div>
      <div class="lf-talk hc-talk"><div>${api.mochi({ mood: 'love', size: 120 })}</div><div class="lf-bub"><b class="t">Về nhà thôi!</b>${api.esc(cfg.lesson)}</div></div>
      <div class="lf-go"><button class="btn go big" id="hcend">Xem kết quả</button></div></div>`;
    const h = st.querySelector('#hcend'); st.scrollTop = 0; h.focus({ preventScroll: true });
    h.onclick = () => api.done({ score, criteria: crit, review: reviews, detail: { ca: cfg.caseId, buoc: path, ...cfg.detail } });
  }
}
const pop = (title, text, warn) => `<div class="lf-pop solo ${warn ? 'warn' : ''}"><div><b>${title}</b>${text ? `<p>${text}</p>` : ''}</div></div>`;
// Nút "tiếp tục" đặt dưới phần giải thích, để người chơi tự đọc xong rồi mới đi
function cont(box, label, f) { box.insertAdjacentHTML('beforeend', `<div class="lf-go"><button class="btn go big" data-next>${label}</button></div>`); const b = box.querySelector('[data-next]'); b.style.scrollMarginBottom = '22px'; b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' }); b.onclick = () => { b.disabled = true; f(); }; }

// =====================================================================================
// BẢN ĐỒ. walk = false: bấm phòng, Mochi tự đi tới. walk = true: tự điều khiển Mochi theo lối đi
// =====================================================================================
const parse = M => {
  const cell = (r, c) => (M.grid[r] || '')[c], open = (r, c) => { const x = cell(r, c); return x === '.' || x === 'S'; };
  let start = null; M.grid.forEach((row, r) => { const c = row.indexOf('S'); if (c >= 0) start = [r, c]; });
  const bfs = (a, b) => { const key = p => p[0] + ',' + p[1], prev = { [key(a)]: null }, q = [a]; while (q.length) { const p = q.shift(); if (key(p) === key(b)) { const out = []; for (let x = p; x; x = prev[key(x)]) out.unshift(x); return out; } for (const [dr, dc] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const n = [p[0] + dr, p[1] + dc]; if (open(...n) && !(key(n) in prev)) { prev[key(n)] = p; q.push(n); } } } return [a]; };
  const box = ch => { let r0 = 99, r1 = 0, c0 = 99, c1 = 0; M.grid.forEach((row, r) => [...row].forEach((x, c) => { if (x === ch) { r0 = Math.min(r0, r); r1 = Math.max(r1, r); c0 = Math.min(c0, c); c1 = Math.max(c1, c); } })); return { r0, r1, c0, c1 }; };
  return { cell, open, start, bfs, box, rows: M.grid.length, cols: M.grid[0].length };
};
function mapSvg(M, P) {
  const T = 60; let g = `<rect width="${P.cols * T}" height="${P.rows * T}" fill="#f8ecd8"/>`;
  for (let r = 0; r < P.rows; r++) for (let c = 0; c < P.cols; c++) { if ((r + c) % 2) g += `<rect x="${c * T}" y="${r * T}" width="${T}" height="${T}" fill="#f2e2c8"/>`; }
  for (const [ch, R] of Object.entries(M.rooms)) {
    const b = P.box(ch), x = b.c0 * T, y = b.r0 * T, w = (b.c1 - b.c0 + 1) * T, h = (b.r1 - b.r0 + 1) * T, [dr, dc] = R.door, up = dr < b.r0;
    g += `<rect x="${x + 4}" y="${y + 9}" width="${w - 8}" height="${h - 10}" rx="10" fill="#5b3a32" opacity=".18"/><rect x="${x + 4}" y="${y + 3}" width="${w - 8}" height="${h - 8}" rx="10" fill="${R.c}" stroke="${L0}" stroke-width="5"/><path d="M${x + 13} ${y + 14}h${w - 26}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
    const dx = dc * T + 12, dy = up ? y - 3 : y + h - 11; g += `<rect x="${dx}" y="${dy}" width="36" height="13" rx="4" fill="#c98952" ${K}/><path d="M${dc * T + 30} ${up ? y - 12 : y + h + 12}l-8 ${up ? -9 : 9}h16z" fill="#d9604a" opacity=".75"/>`;
  }
  M.grid.forEach((row, r) => [...row].forEach((x, c) => {
    if (x === 'w') g += `<g transform="translate(${c * T} ${r * T})"><ellipse cx="30" cy="42" rx="26" ry="13" fill="#a9d9f0" opacity=".9"/><path d="M30 5l18 40H12z" fill="#ffd256" ${K}/><path d="M30 18v12" stroke="${L0}" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="37" r="2.600" fill="${L0}"/></g>`;
    if (x === 'S') g += `<g transform="translate(${c * T} ${r * T})"><rect x="5" y="30" width="50" height="26" rx="6" fill="#9cc5a1" ${K}/><text x="30" y="49" text-anchor="middle" font-family="'Baloo 2',Baloo2,sans-serif" font-weight="800" font-size="16" fill="#3b2a20">CỬA</text></g>`;
  }));
  return `<svg viewBox="0 0 ${P.cols * T} ${P.rows * T}" aria-hidden="true">${g}</svg>`;
}
// o: { map, from, goal: id phòng, ask, walk, no: {id: lời nhắc} | (R) => lời nhắc, okText }
function mapStep(api, box, o, next) {
  const M = H.maps[o.map], P = parse(M), esc = api.esc; let pos = o.from || P.start, wrong = 0, steps = 0, busy = false, over = false;
  const best = P.bfs(pos, Object.values(M.rooms).find(R => R.id === o.goal).door).length - 1;
  const pct = (v, n) => (v / n * 100) + '%';
  box.innerHTML = `<div class="hc-two"><div class="hc-map" id="mp">${mapSvg(M, P)}${Object.entries(M.rooms).map(([ch, R]) => { const b = P.box(ch), tag = o.walk ? 'div' : 'button'; return `<${tag} class="hc-room" data-r="${R.id}" style="left:${pct(b.c0, P.cols)};top:${pct(b.r0, P.rows)};width:${pct(b.c1 - b.c0 + 1, P.cols)};height:${pct(b.r1 - b.r0 + 1, P.rows)}">${ic(R.ic)}<span>${esc(R.name)}</span></${tag}>`; }).join('')}<div class="hc-walk" id="me">${api.mochi({ mood: 'idle', size: 90 })}</div></div>
    <div class="hc-side"><div class="hc-task"><b>Nhiệm vụ</b>${esc(o.ask)}</div>${o.side || ''}${o.walk ? `<div class="hc-enter" id="en" aria-live="polite"></div><div class="hc-pad" role="group" aria-label="Điều khiển Mochi">${[['Đi lên', -1, 0, 0], ['Sang trái', 0, -1, -90], ['Đi xuống', 1, 0, 180], ['Sang phải', 0, 1, 90]].map(([n, r, c, a]) => `<button data-d="${r},${c}" aria-label="${n}">${arrow(a)}</button>`).join('')}</div><p class="small muted" style="margin:0;text-align:center">Dùng phím mũi tên, nút này, hoặc bấm vào lối đi thẳng hàng.</p>` : ''}</div></div><div id="mr" aria-live="polite"></div>`;
  const q = s => box.querySelector(s), me = q('#me');
  const put = () => { me.style.left = pct(pos[1] + .5, P.cols); me.style.top = pct(pos[0] + .84, P.rows); }; put();
  const at = () => Object.values(M.rooms).find(R => R.door[0] === pos[0] && R.door[1] === pos[1]);
  function follow(path, done) { if (path.length < 2) return done(); if (still()) { pos = path[path.length - 1]; steps += path.length - 1; put(); return done(); } busy = true; let i = 0; const t = api.every(120, () => { i++; steps++; pos = path[i]; put(); if (i >= path.length - 1) { clearInterval(t); busy = false; api.later(130, done); } }); }
  function arrive(R) {
    const el = q(`[data-r="${R.id}"]`);
    if (R.id !== o.goal) {
      wrong++; el.classList.add('no'); const why = typeof o.no === 'function' ? o.no(R) : (o.no && o.no[R.id]) || R.no; api.oops(`Đây là ${R.name}, chưa đúng nơi cần tới.`, 'shock', 1500);
      q('#mr').innerHTML = pop(`${esc(R.name)}: chưa đúng nơi.`, esc(why), true); api.coach('Đọc lại nhiệm vụ rồi tìm tiếp nhé!', 'sad'); return;
    }
    over = true; el.classList.add('yes'); api.sfx.good(); api.coach('Đúng chỗ rồi!', 'love'); box.querySelectorAll('button').forEach(b => b.disabled = true);
    const far = o.walk && steps > best + 6, s = 1 - wrong * .35 - (far ? .1 : 0);
    q('#mr').innerHTML = pop(`Tới ${esc(R.name)}!`, esc(o.okText) + (o.walk ? ` Bạn đi ${steps} bước, đường ngắn nhất là ${best} bước.` : ''));
    cont(q('#mr'), o.cta || 'Tiếp tục', () => next(Math.max(.2, s), [rv(!wrong, `Tìm đúng ${R.name}`, o.okText, `Vào nhầm ${wrong} nơi`), ...(far ? [rv(false, `Đi ${steps} bước, đường ngắn nhất ${best} bước`, 'Nhìn bảng chỉ dẫn và chỗ bị chặn trước khi đi. Không chắc thì hỏi bảo vệ.', 'Đi vòng')] : [])]));
  }
  if (!o.walk) { box.querySelectorAll('.hc-room').forEach(b => b.onclick = () => { if (busy || over) return; api.sfx.tap(); q('#mr').innerHTML = ''; const R = Object.values(M.rooms).find(x => x.id === b.dataset.r); follow(P.bfs(pos, R.door), () => arrive(R)); }); return; }
  const enter = () => { const R = at(), e = q('#en'); e.innerHTML = R ? `<button class="btn go" data-in>Vào ${esc(R.name)}</button>` : ''; if (R) e.firstChild.onclick = () => { if (!busy && !over) arrive(R); }; };
  function go(dr, dc) {
    if (busy || over) return; const n = [pos[0] + dr, pos[1] + dc];
    if (!P.open(...n)) { if (P.cell(...n) === 'w') { api.sfx.bad(); api.coach('Sàn đang lau, trơn lắm! Tìm đường khác nhé.', 'shock'); } return; }
    pos = n; steps++; put(); api.sfx.tap(); enter();
  }
  box.querySelectorAll('[data-d]').forEach(b => b.onclick = () => go(...b.dataset.d.split(',').map(Number)));
  const key = e => { const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key]; if (!d || over || !box.isConnected || !document.getElementById('modal').hidden) return; e.preventDefault(); go(...d); };
  addEventListener('keydown', key); api.onCleanup(() => removeEventListener('keydown', key));
  q('#mp').onclick = e => { if (busy || over) return; const b = q('#mp').getBoundingClientRect(), c = Math.floor((e.clientX - b.left) / b.width * P.cols), r = Math.floor((e.clientY - b.top) / b.height * P.rows);
    if (r !== pos[0] && c !== pos[1]) { api.coach('Bấm vào ô lối đi thẳng hàng với Mochi nhé.'); return; }
    const dr = Math.sign(r - pos[0]), dc = Math.sign(c - pos[1]), path = [pos]; let p = pos; while ((p[0] !== r || p[1] !== c) && P.open(p[0] + dr, p[1] + dc)) { p = [p[0] + dr, p[1] + dc]; path.push(p); }
    if (P.cell(p[0] + dr, p[1] + dc) === 'w' && (p[0] !== r || p[1] !== c)) api.coach('Sàn đang lau, trơn lắm! Tìm đường khác nhé.', 'shock');
    follow(path, enter); };
}

// ---------- Nhân viên y tế ----------
const nurse = (api, size = 150) => api.A.cat({ mood: 'happy', size, fur: '#f1d6c6', fur2: '#dcae98', wear: { head: 'mu_bac_si' } });
const doctor = (api, size = 150) => api.A.cat({ mood: 'happy', size, fur: '#a9b8c6', fur2: '#8496a8', wear: { head: 'mu_bac_si' } });

// Một câu hỏi chọn đáp án. Đáp án sai: giải thích, khóa ô đó, chọn lại. cb(đúng lần đầu)
function choose(api, host, opts, why, cb, noText) {
  const right = opts[0]; let first = true; const d = document.createElement('div'); d.innerHTML = `<div class="hc-opts col">${api.shuffle(opts).map(t => `<button class="hc-o">${api.esc(t)}</button>`).join('')}</div><p class="hc-err" role="alert"></p>`; host.appendChild(d);
  const bs = [...d.querySelectorAll('button')];
  bs.forEach(b => b.onclick = () => {
    if (b.textContent === right) { bs.forEach(x => x.disabled = true); api.sfx.good(); cb(first, d); return; }
    first = false; b.disabled = true; api.oops(noText || 'Chưa khớp với tình trạng của Mochi. Xem lại rồi chọn câu khác nhé.', 'shock', 1500); d.querySelector('.hc-err').textContent = why; const n = bs.find(x => !x.disabled); if (n) n.focus({ preventScroll: true });
  });
  return d;
}

// ---------- Lấy số và chờ tới lượt ----------
// o: { line: 'Lấy máu', other: 'Khám bệnh', mine, done: lời khi được gọi }. Dòng kia nhảy tới trùng số của mình trước, để tập nhìn đúng dòng.
function queueStep(api, box, o, cb) {
  const pad = n => String(n).padStart(3, '0'), friends = [api.A.bear({ size: 90, mood: 'idle' }), api.mochi({ size: 90, mood: 'idle' }), api.A.dog({ size: 90, mood: 'idle' }), api.A.cat({ size: 90, mood: 'sleep', fur: '#c9c4bd', fur2: '#a39d96' })];
  let a = o.mine - 4, b = o.mine - 2, called = false, early = 0, got = false, tick = 0;
  box.innerHTML = `<div class="hc-hall"><div class="hc-led"><div><span>${o.line}</span><strong id="qa">${pad(a)}</strong></div><div><span>${o.other}</span><strong id="qb">${pad(b)}</strong></div><p id="qs" aria-live="polite">Mời bạn bấm lấy số.</p></div><div id="qt" style="display:grid;place-items:center"><button class="btn go big" id="qget">Lấy số ${o.line.toLowerCase()}</button></div><div class="hc-seats" aria-hidden="true">${friends.map(f => `<span>${f}</span>`).join('')}</div></div><div id="qm"></div>`;
  const q = s => box.querySelector(s);
  q('#qget').onclick = () => {
    if (got) return; got = true; api.sfx.beep(); q('#qs').textContent = 'Mời bạn ngồi chờ gọi số.'; q('#qt').innerHTML = `<div class="hc-tk in">Số ${o.line.toLowerCase()} của bạn<strong>${pad(o.mine)}</strong><small>Giữ phiếu, chờ gọi đúng số</small></div>`;
    q('#qm').innerHTML = '<div class="lf-go" style="justify-content:center"><button class="btn go big" id="qme">Tới lượt mình rồi!</button></div><div id="qr"></div>'; q('#qme').focus({ preventScroll: true }); api.coach(`Số của mình là ${pad(o.mine)}. Nhìn đúng dòng ${o.line} nhé!`);
    q('#qme').onclick = () => {
      if (!called) { early++; api.oops(b >= o.mine ? `Số đó của dòng ${o.other}. Mình chờ dòng ${o.line}!` : 'Chưa tới số của mình. Chờ thêm chút nhé!', 'shock', 1300); return; }
      clearInterval(t); api.sfx.good(); q('#qme').disabled = true; cb(early ? Math.max(.4, 1 - early * .3) : 1, [rv(!early, `Chờ đúng số ${pad(o.mine)} ở dòng ${o.line}`, 'Nhìn cả số lẫn tên phòng trên bảng. Lỡ lượt thì báo y tá, đừng chen hàng.', `Bấm sớm ${early} lần`)]);
    };
    const t = api.every(1500, () => { tick++; if (b < o.mine) { b++; q('#qb').textContent = pad(b); } else if (a < o.mine) { a++; q('#qa').textContent = pad(a); } if (tick === 1 && a < o.mine) { a++; q('#qa').textContent = pad(a); }
      if (a >= o.mine) { if (!called || tick % 4 === 0) { api.sfx.bell(); q('#qs').textContent = `Mời số ${pad(o.mine)} vào ${o.line}.`; } called = true; } else { api.sfx.beep(); q('#qs').textContent = `Mời số ${pad(a)} vào ${o.line}.`; } });
  };
}
// Vòng đếm n giây
function ring(api, host, n, text, cb) {
  host.innerHTML = `<div class="hc-ring"><svg class="rg" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="46" fill="#fff" stroke="${L0}" stroke-width="5"/><circle id="rgc" cx="60" cy="60" r="36" fill="none" stroke="#6fb9ad" stroke-width="12" stroke-dasharray="226.200" stroke-dashoffset="0" transform="rotate(-90 60 60)"/><text id="rgn" x="60" y="73" text-anchor="middle" font-family="'Baloo 2',Baloo2,sans-serif" font-weight="800" font-size="38" fill="${L0}">${n}</text></svg><span role="status">${text}</span></div>`;
  let t = n; const T = api.every(1000, () => { t--; host.querySelector('#rgn').textContent = Math.max(0, t); host.querySelector('#rgc').setAttribute('stroke-dashoffset', 226.2 * (1 - t / n)); if (t <= 0) { clearInterval(T); cb(); } });
}

// ---------- Trả tiền ----------
// o: { bill: [[tên, tiền]], cover: % BHYT trả hoặc 0, purse: [[mệnh giá, số tờ]], who }
const dueOf = o => { const t = sum(o.bill.map(b => b[1])); return t - t * (o.cover || 0) / 100; };
function payStep(api, box, o, next) {
  const total = sum(o.bill.map(b => b[1])), due = dueOf(o), purse = o.purse.map(p => p.slice()), tray = []; let tries = 0, fat = false, shown = false;
  box.innerHTML = `<div class="hc-pay"><div class="hc-paper" style="max-width:none;margin:0"><h3>Phiếu thu</h3><table class="hc-inv"><tbody id="inv"></tbody></table><p class="small muted" style="margin:10px 0 0">Số liệu mô phỏng.${o.cover ? ` Ví dụ thẻ được hưởng ${o.cover}%, khám đúng nơi quy định.` : ''}</p></div>
    <div><b>Khay tiền</b><div class="hc-tray" id="tr" role="group" aria-label="Tiền trên khay"></div><p class="hc-sum" id="ts" aria-live="polite" style="margin:8px 0"></p><b>Ví của Mochi</b> <span class="small muted">(bấm tờ tiền để đặt lên khay)</span><div class="hc-purse" id="pu" role="group" aria-label="Tiền trong ví"></div><div class="lf-go"><button class="btn" id="cl">Lấy lại hết</button><button class="btn go" id="pay">Đưa tiền cho ${o.who}</button></div></div></div><div id="pr" aria-live="polite"></div>`;
  const q = s => box.querySelector(s);
  const inv = () => { q('#inv').innerHTML = o.bill.map(([n, v]) => `<tr><td>${api.esc(n)}</td><td>${vnd(v)}</td></tr>`).join('') + (o.cover ? `<tr><td>BHYT chi trả ${o.cover}%</td><td>−${vnd(total - due)}</td></tr>` : '') + `<tr class="sum"><td>Bạn cần trả</td><td>${shown ? vnd(due) : 'Bạn tự tính'}</td></tr>`; };
  function draw(f) {
    q('#tr').innerHTML = tray.length ? tray.map((v, i) => note(v, 'button', `data-t="${i}" aria-label="Lấy lại tờ ${vnd(v)}"`)).join('') : '<span class="ph">Đặt số tiền bạn muốn chi lên đây</span>';
    q('#ts').textContent = `Trên khay: ${vnd(sum(tray))}`;
    q('#pu').innerHTML = purse.map(([v, n]) => note(v, 'button', `data-v="${v}" aria-label="Đặt tờ ${vnd(v)} lên khay, còn ${n} tờ" ${n ? '' : 'disabled'}`, `<small>×${n}</small>`)).join('');
    q('#pu').querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const p = purse.find(x => x[0] === +b.dataset.v); p[1]--; tray.push(p[0]); tray.sort((x, y) => y - x); api.sfx.coin(); draw(`[data-v="${p[0]}"]`); });
    q('#tr').querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const [v] = tray.splice(+b.dataset.t, 1); purse.find(x => x[0] === v)[1]++; api.sfx.tap(); draw(`[data-v="${v}"]`); });
    if (f) { const e = q(f); if (e && !e.disabled) e.focus({ preventScroll: true }); }
  }
  q('#cl').onclick = () => { tray.splice(0).forEach(v => purse.find(x => x[0] === v)[1]++); draw(); };
  q('#pay').onclick = () => {
    const s = sum(tray); if (!s) { api.yay('Đặt tiền lên khay trước nhé.'); return; } tries++;
    if (s < due) { shown = true; inv(); api.oops('Chưa đủ tiền rồi, cộng lại nhé!', 'shock', 1400); q('#pr').innerHTML = pop(`Còn thiếu ${vnd(due - s)}.`, o.cover ? `Tổng ${vnd(total)}, trừ phần BHYT ${vnd(total - due)}, bạn trả ${vnd(due)}.` : `Cộng các dòng trên phiếu: ${vnd(due)}.`, true); return; }
    if (tray.some(v => s - v >= due)) { fat = true; api.oops('Dư cả một tờ tiền! Bớt ra nào.', 'shock', 1400); q('#pr').innerHTML = pop('Bạn đang đưa dư ít nhất một tờ.', 'Bớt một tờ mà vẫn đủ thì nên giữ lại trong ví.', true); return; }
    shown = true; inv(); api.sfx.coin(); box.querySelectorAll('button').forEach(b => b.disabled = true); const back = s - due;
    q('#pr').innerHTML = pop(back ? `Đã trả ${vnd(due)}, được thối lại ${vnd(back)}.` : `Đã trả đúng ${vnd(due)}.`, `${back ? 'Đếm tiền thối ngay tại quầy. ' : ''}Giữ biên lai cùng đơn thuốc.`);
    cont(q('#pr'), o.cta || 'Nhận thuốc', () => next(tries === 1 ? 1 : tries === 2 ? .65 : .4, [rv(tries === 1, `Trả ${vnd(due)}${back ? `, thối lại ${vnd(back)}` : ', đưa vừa đủ'}`, o.cover ? `Tổng ${vnd(total)}, BHYT trả ${vnd(total - due)} trong ví dụ này. Mức hưởng thật tùy thẻ và nơi khám.` : 'Cộng phiếu thu trước khi đưa tiền, đếm tiền thối, giữ biên lai.', fat ? 'Đưa dư tờ' : 'Tính chưa đủ')]));
  };
  inv(); draw();
}

// =====================================================================================
// BÀI · ĐI KHÁM Ở PHÒNG KHÁM
// =====================================================================================
window.GAMES.phong_kham = (st, api) => {
  const D = H.phong_kham, C = api.pick(D.cases), esc = api.esc, A = H.maps.phong_kham.rooms;
  journey(st, api, {
    title: 'Mochi ốm rồi, đi khám thôi!', story: D.story, lesson: D.lesson, cta: 'Đưa Mochi tới phòng khám', feel: C.feel, caseId: C.id,
    crit: [['tim', 'Tìm đúng nơi'], ['khai', 'Khai báo đúng'], ['cho', 'Chờ đúng lượt'], ['tien', 'Chi đúng số tiền']],
    steps: [
      { name: 'Tìm nơi làm thủ tục', crit: 'tim', hint: 'Mới tới phòng khám, mình phải vào đâu trước nhỉ?', play: (b, n) => mapStep(api, b, { map: 'phong_kham', goal: 'tiep_nhan', ask: 'Bạn vừa bước vào cửa và chưa đăng ký khám. Bấm vào nơi cần tới đầu tiên.', okText: 'Vào phòng khám, quầy tiếp nhận luôn là nơi đầu tiên.', cta: 'Gặp y tá trực' }, n) },
      { name: 'Khai báo với y tá trực', crit: 'khai', note: true, hint: 'Nhớ lại mình thấy thế nào rồi khai cho đúng nhé.', play: declare },
      { name: 'Lấy số và chờ lấy máu', crit: 'cho', hint: 'Bấm lấy số, rồi chờ đúng số của mình.', play: blood },
      { name: 'Lấy số và chờ khám', crit: 'cho', hint: 'Lấy máu xong, lấy tiếp số khám nhé.', play: (b, n) => queueStep(api, b, { line: 'Khám bệnh', other: 'Lấy máu', mine: 46 }, (s, r) => { b.querySelector('#qr').innerHTML = pop('Tới lượt Mochi!', 'Cầm theo phiếu khám và kết quả xét nghiệm.'); cont(b.querySelector('#qr'), 'Vào phòng khám', () => n(s, r)); }) },
      { name: 'Trò chuyện với bác sĩ', crit: 'khai', note: true, hint: 'Nói thật, nói rõ. Bác sĩ hỏi gì mình đáp nấy.', play: talk },
      { name: 'Đơn thuốc của bác sĩ', crit: null, hint: 'Đọc kỹ đơn thuốc, chưa hiểu thì hỏi ngay.', play: rx },
      { name: 'Tìm quầy thuốc', crit: 'tim', hint: 'Có đơn thuốc rồi, mình lấy thuốc ở đâu nhỉ?', play: (b, n) => mapStep(api, b, { map: 'phong_kham', from: A.A.door, goal: 'quay_thuoc', ask: 'Bạn đang cầm đơn thuốc. Bấm vào nơi mua thuốc theo đơn.', okText: 'Đưa đơn cho dược sĩ và hỏi cách dùng từng loại.', cta: 'Đưa đơn cho dược sĩ',
        no: { kham: 'Bạn vừa khám xong ở đây rồi.', lay_mau: 'Đã lấy máu xong, không cần quay lại.', x_quang: 'Bác sĩ không chỉ định chụp X-quang.', ghe_cho: 'Không còn số nào phải chờ nữa.' } }, n) },
      { name: 'Trả tiền thuốc', crit: 'tien', hint: 'Cộng tiền trên phiếu, rồi chọn tờ tiền để trả.', play: (b, n) => payStep(api, b, { bill: C.rx, cover: 0, purse: D.purse, who: 'dược sĩ' }, n) },
    ],
  });

  function declare(box, next) {
    const symAll = api.shuffle([...C.sym, ...api.shuffle(Object.keys(H.sym).filter(k => !C.sym.includes(k))).slice(0, 5)]), pick = new Set(); let days = null, al = null, tries = 0; const miss = new Set();
    const uniq = k => api.shuffle([...new Set(D.cases.map(c => c[k]))]);
    box.innerHTML = `<div class="hc-desk"><div class="hc-who">${nurse(api)}Y tá trực</div><div><div class="hc-dr">Chào em! Em điền giúp chị phiếu này trước khi lấy số nhé.</div>
      <div class="hc-q" data-k="sym"><h3 id="h1">Em đang có triệu chứng gì? (chọn đủ 3)</h3><div class="hc-opts" role="group" aria-labelledby="h1">${symAll.map(k => `<button class="hc-o" data-s="${k}" aria-pressed="false">${H.sym[k]}</button>`).join('')}</div><p class="hc-err" role="alert"></p></div>
      <div class="hc-q" data-k="days"><h3 id="h2">Em bị như vậy bao lâu rồi?</h3><div class="hc-opts" role="group" aria-labelledby="h2">${uniq('days').map(k => `<button class="hc-o" data-y="${esc(k)}" aria-pressed="false">${esc(k)}</button>`).join('')}</div><p class="hc-err" role="alert"></p></div>
      <div class="hc-q" data-k="al"><h3 id="h3">Em có dị ứng gì không?</h3><div class="hc-opts" role="group" aria-labelledby="h3">${uniq('allergy').map(k => `<button class="hc-o" data-a="${esc(k)}" aria-pressed="false">${esc(k)}</button>`).join('')}</div><p class="hc-err" role="alert"></p></div>
      <div id="dr"></div><div class="lf-go" id="dg"><button class="btn go big" id="ds">Nộp phiếu cho y tá</button></div></div></div>`;
    box.parentElement.querySelector('.hc-note').open = true;
    const clean = k => { const c = box.querySelector(`[data-k="${k}"]`); c.classList.remove('bad'); c.querySelector('.hc-err').textContent = ''; };
    box.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const k = b.dataset.s; pick.has(k) ? pick.delete(k) : pick.add(k); b.setAttribute('aria-pressed', pick.has(k)); clean('sym'); api.sfx.tap(); });
    const radio = (attr, f, k) => box.querySelectorAll(`[${attr}]`).forEach(b => b.onclick = () => { box.querySelectorAll(`[${attr}]`).forEach(x => x.setAttribute('aria-pressed', x === b)); f(b.textContent); clean(k); api.sfx.tap(); });
    radio('data-y', v => days = v, 'days'); radio('data-a', v => al = v, 'al');
    box.querySelector('#ds').onclick = () => {
      const e = {}; if (pick.size !== 3 || C.sym.some(k => !pick.has(k))) e.sym = pick.size < 3 ? 'Còn thiếu triệu chứng. Chọn đủ 3 điều Mochi đang gặp.' : pick.size > 3 ? 'Nhiều hơn 3 rồi. Chỉ chọn điều Mochi thật sự gặp.' : 'Có triệu chứng chưa khớp. Đọc lại tình trạng của Mochi ở trên.';
      if (days !== C.days) e.days = days ? 'Thời gian chưa khớp. Bác sĩ cần mốc này để theo dõi bệnh.' : 'Chọn thời gian bị bệnh.'; if (al !== C.allergy) e.al = al ? 'Chưa đúng. Khai sai dị ứng có thể gây nguy hiểm khi kê thuốc.' : 'Chọn một ô, kể cả khi không dị ứng.';
      const bad = Object.keys(e); tries++; ['sym', 'days', 'al'].forEach(clean);
      if (bad.length) { bad.forEach(k => { miss.add(k); const c = box.querySelector(`[data-k="${k}"]`); c.classList.add('bad'); c.querySelector('.hc-err').textContent = e[k]; }); api.oops(`Phiếu còn ${bad.length} mục cần sửa.`, 'shock', 1400); const c = box.querySelector(`[data-k="${bad[0]}"]`); c.querySelector('button').focus({ preventScroll: true }); c.scrollIntoView({ block: 'nearest' }); return; }
      box.querySelectorAll('button').forEach(b => b.disabled = true); box.querySelector('#dg').remove(); api.sfx.good(); api.coach('Khai xong rồi, gọn ghê!', 'love');
      const r = box.querySelector('#dr'); r.innerHTML = pop('Y tá đã ghi vào phiếu khám.', 'Phòng khám này cho xét nghiệm máu trước khi gặp bác sĩ. Em qua máy lấy số nhé. Có nơi làm ngược lại: bác sĩ khám rồi mới chỉ định.');
      cont(r, 'Đi lấy số', () => next(1 - miss.size * .25, [rv(!miss.has('sym'), 'Khai đúng triệu chứng', C.sym.map(k => H.sym[k]).join(', ') + '.', 'Sửa lại'), rv(!miss.has('days'), 'Khai đúng thời gian bị bệnh', C.days + '.', 'Sửa lại'), rv(!miss.has('al'), 'Khai đúng dị ứng', 'Luôn khai dị ứng thuốc và thức ăn, kể cả khi không ai hỏi.', 'Sửa lại')]));
    };
  }
  function blood(box, next) {
    queueStep(api, box, { line: 'Lấy máu', other: 'Khám bệnh', mine: 34 }, (s, r) => { box.querySelector('#qr').innerHTML = pop('Tới lượt Mochi!', 'Đưa phiếu cho kỹ thuật viên và đọc tên mình để đối chiếu.'); cont(box.querySelector('#qr'), 'Vào lấy máu', () => draw(s, r)); });
    function draw(s, r) {
      box.innerHTML = `<div class="hc-lab"><div id="lm">${api.mochi({ mood: 'shock', size: 170 })}</div>${ic('ong_mau')}<div>${nurse(api, 170)}</div></div><div id="lr"></div>`; api.coach('Hít vào, thở ra. Nhìn sang chỗ khác là được!', 'shock');
      const l = box.querySelector('#lr'); ring(api, l, 3, 'Thả lỏng tay, hít thở đều. Sắp xong rồi!', () => {
        api.sfx.good(); box.querySelector('#lm').innerHTML = api.mochi({ mood: 'happy', size: 170 }); api.coach('Nhẹ như muỗi đốt thôi mà!', 'love');
        l.innerHTML = `<div class="hc-q"><h3>${D.after.t}</h3></div>`;
        choose(api, l.firstChild, D.after.o, D.after.why, ok => { l.insertAdjacentHTML('beforeend', pop('Chuẩn rồi!', D.after.why)); cont(l, 'Đi lấy số khám', () => next(s * .6 + (ok ? .4 : .15), [...r, rv(ok, 'Ấn giữ bông sau khi lấy máu', D.after.why, 'Chọn lại')])); }, 'Làm vậy dễ bầm tay lắm. Chọn lại nhé!');
      });
    }
  }
  function talk(box, next) {
    const res = []; box.innerHTML = `<div class="hc-desk"><div class="hc-who">${doctor(api)}Bác sĩ</div><div id="ch" aria-live="polite"></div></div>`; box.parentElement.querySelector('.hc-note').open = true;
    const ch = box.querySelector('#ch'); ask(0);
    function ask(i) {
      if (i >= C.q.length) { ch.insertAdjacentHTML('beforeend', `<div class="hc-dr">Bác sĩ hiểu rồi. Kết hợp với kết quả xét nghiệm, đây là: ${esc(C.dx.toLowerCase())}. Để bác sĩ kê đơn nhé.</div>`); cont(ch, 'Xem đơn thuốc', () => next(sum(res.map(x => x ? 1 : .35)) / res.length, C.q.map((q, j) => rv(res[j], q.t, q.why, 'Chọn lại')))); return; }
      const q = C.q[i]; ch.insertAdjacentHTML('beforeend', `<div class="hc-dr">${esc(q.t)}</div>`);
      const d = choose(api, ch, q.o, q.why, (ok, el) => { res.push(ok); el.remove(); ch.insertAdjacentHTML('beforeend', `<div class="hc-me">${esc(q.o[0])}</div>`); api.coach(q.why, 'love'); api.later(still() ? 50 : 500, () => ask(i + 1)); });
      if (i) { d.querySelector('button').focus({ preventScroll: true }); d.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' }); }
    }
  }
  function rx(box, next) {
    api.sfx.whoosh(); box.innerHTML = `<div class="hc-paper open"><h3>Đơn thuốc</h3><dl><dt>Người bệnh</dt><dd>Mochi</dd><dt>Chẩn đoán</dt><dd>${esc(C.dx)}</dd><dt>Dị ứng</dt><dd>${esc(C.allergy)}</dd></dl><ol>${C.rx.map(([n]) => `<li><b>${esc(n)}</b><small>Cách dùng: theo lời dặn của bác sĩ và nhãn thuốc.</small></li>`).join('')}</ol><b>Lời dặn</b><ul>${C.advice.map(a => `<li>${esc(a)}</li>`).join('')}</ul><div class="hc-sign">Bác sĩ Mèo Xám</div></div><p class="small muted" style="text-align:center;margin:14px 0 0">Đơn thuốc minh họa, không dùng để tự mua thuốc. Đơn thật có ghi liều và cách dùng cho riêng bạn.</p><div id="rr"></div>`;
    cont(box.querySelector('#rr'), 'Cất đơn, đi tìm quầy thuốc', () => next(null, [rv(true, 'Đọc đơn thuốc trước khi rời phòng khám', 'Chỗ nào chưa rõ thì hỏi ngay bác sĩ hoặc dược sĩ. Không dùng chung đơn với người khác.')]));
  }
};

// =====================================================================================
// BÀI · ĐI KHÁM Ở BỆNH VIỆN
// =====================================================================================
window.GAMES.benh_vien = (st, api) => {
  const D = H.benh_vien, C = api.pick(D.cases), esc = api.esc, R = H.maps.benh_vien.rooms, khoa = Object.values(R).find(x => x.id === C.khoa), detail = {};
  let purse = D.cash.map(c => [c[0], 0]);
  journey(st, api, {
    big: true, title: 'Đi bệnh viện cùng Mochi', story: D.story, lesson: D.lesson, cta: 'Chuẩn bị ví trước khi đi', feel: C.feel, caseId: C.id, detail,
    crit: [['ve', 'Chuẩn bị ví'], ['tim', 'Tìm đúng nơi'], ['khai', 'Trình bày và nộp giấy'], ['tien', 'Chi đúng số tiền']],
    steps: [
      { name: 'Chuẩn bị ví ở nhà', crit: 've', hint: `Nhớ mang trên ${vnd(D.minCash)} nhé, có cả tiền lẻ càng tốt.`, play: pack },
      { name: 'Tìm đường tới quầy tiếp tân', crit: 'tim', hint: 'Bệnh viện rộng quá! Dắt mình theo lối đi nhé.', play: (b, n) => mapStep(api, b, { map: 'benh_vien', goal: 'tiep_tan', walk: true, ask: 'Đưa Mochi từ cửa tới trước Quầy tiếp tân, rồi bấm nút vào. Mũi tên đỏ là cửa phòng.', okText: 'Ở bệnh viện, làm thủ tục ở quầy tiếp tân trước rồi mới tới khoa.', cta: 'Chào cô tiếp tân', no: x => x.id === 'cap_cuu' ? 'Cấp cứu dành cho trường hợp nguy hiểm. Mochi vẫn tỉnh táo nên làm thủ tục thường.' : x.id === 'cang_tin' ? 'Chưa ăn uống vội, có thể bác sĩ cần xét nghiệm.' : 'Nơi này cần sổ bệnh án. Bạn phải qua quầy tiếp tân trước.' }, n) },
      { name: 'Làm thủ tục ở quầy tiếp tân', crit: 'khai', note: true, hint: 'Đưa giấy tờ trước, rồi nói ngắn gọn mình bị gì.', play: desk },
      { name: 'Đọc sổ và tìm đúng khoa', crit: 'tim', hint: 'Đọc kỹ dòng "Khoa cần khám" trong sổ.', play: book },
      { name: 'Khám và nhận giấy tờ', crit: null, hint: 'Bác sĩ đang khám, đợi 3 giây nhé.', play: docs },
      { name: 'Tìm y tá để nộp giấy', crit: 'tim', hint: 'Khám xong rồi, giấy tờ này đưa cho ai đây?', play: (b, n) => mapStep(api, b, { map: 'benh_vien', from: khoa.door, goal: 'y_ta', ask: 'Bạn đang cầm giấy bệnh án và đơn thuốc. Bấm vào nơi có y tá nhận giấy, thu tiền và phát thuốc.', okText: 'Quầy y tá nhận bệnh án, thu phần tiền của bạn và phát thuốc.', cta: 'Nộp giấy cho y tá', no: x => x.id === 'tiep_tan' ? 'Quầy tiếp tân chỉ làm thủ tục vào khám. Giờ bạn cần nơi nhận bệnh án sau khi khám.' : 'Nơi này không nhận đơn thuốc. Tìm quầy có y tá nhé.' }, n) },
      { name: 'Đưa bệnh án và đơn thuốc', crit: 'khai', hint: 'Đưa đúng 2 tờ y tá cần. Kéo thả, hoặc chạm tờ giấy rồi chạm y tá.', play: hand },
      { name: 'Trả tiền và nhận thuốc', crit: 'tien', hint: 'Lấy tổng trừ phần BHYT trả, ra số tiền của mình.', play: (b, n) => payStep(api, b, { bill: C.bill, cover: D.cover, purse, who: 'y tá', cta: 'Nhận thuốc và đi về' }, n) },
    ],
  });

  function pack(box, next) {
    const bag = new Set(), n = D.cash.map(() => 0), miss = new Set();
    box.innerHTML = `<div class="hc-q" data-k="do"><h3>Chọn đồ bỏ vào ví và túi</h3><div class="hc-pack">${api.shuffle(D.pack).map(p => `<button class="hc-it" data-p="${p.id}" aria-pressed="false">${ic(p.id)}${esc(p.name)}<small>Để ở nhà</small></button>`).join('')}</div><div class="hc-err" role="alert"></div></div>
      <div class="hc-q" data-k="tien"><h3>Chọn số tiền mang theo</h3><div class="hc-cash">${D.cash.map(([v], i) => `<div>${note(v)}<div class="hc-st"><button data-m="${i},-1" aria-label="Bớt một tờ ${vnd(v)}">−</button><span id="c${i}">0 tờ</span><button data-m="${i},1" aria-label="Thêm một tờ ${vnd(v)}">+</button></div></div>`).join('')}</div><p class="hc-sum" id="ct" aria-live="polite" style="margin:14px 0 0"></p><div class="hc-err" role="alert"></div></div><div id="pk"></div><div class="lf-go" id="pg"><button class="btn go big" id="po">Kiểm tra ví</button></div>`;
    const q = s => box.querySelector(s), total = () => sum(n.map((k, i) => k * D.cash[i][0])), err = (k, t) => { const c = q(`[data-k="${k}"]`); c.classList.toggle('bad', !!t); c.querySelector('.hc-err').textContent = t; };
    const draw = () => { n.forEach((k, i) => { q('#c' + i).textContent = k + ' tờ'; q(`[data-m="${i},-1"]`).disabled = !k; q(`[data-m="${i},1"]`).disabled = k >= D.cash[i][1]; }); q('#ct').textContent = `Trong ví: ${vnd(total())}`; }; draw();
    box.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const k = b.dataset.p; bag.has(k) ? bag.delete(k) : bag.add(k); b.setAttribute('aria-pressed', bag.has(k)); b.querySelector('small').textContent = bag.has(k) ? 'Đã bỏ vào túi' : 'Để ở nhà'; err('do', ''); api.sfx.tap(); });
    box.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const [i, d] = b.dataset.m.split(',').map(Number); n[i] = Math.max(0, Math.min(D.cash[i][1], n[i] + d)); err('tien', ''); api.sfx.coin(); draw(); });
    q('#po').onclick = () => {
      const lack = D.pack.filter(p => p.need && !bag.has(p.id)), extra = D.pack.filter(p => p.no && bag.has(p.id)), t = total(), few = t <= D.minCash;
      lack.forEach(p => miss.add(p.id)); extra.forEach(p => miss.add(p.id)); if (few) miss.add('tien');
      err('do', [...(lack.length ? [`Còn thiếu ${lack.length} món cần thiết để vào bệnh viện.`] : []), ...extra.map(p => `${p.name}: ${p.no}`)].join(' ')); err('tien', few ? `Cần mang trên ${vnd(D.minCash)}, phòng khi phát sinh xét nghiệm.` : '');
      if (lack.length || extra.length || few) { api.oops('Ví chưa ổn rồi, xem lại chút nhé!', 'shock', 1400); return; }
      purse.forEach((p, i) => { p[1] = n[i]; }); purse = purse.filter(p => p[1]); detail.mang_tien = t; detail.can_cuoc = bag.has('can_cuoc'); box.querySelectorAll('button').forEach(b => b.disabled = true); q('#pg').remove(); api.sfx.good();
      const id = bag.has('can_cuoc'), r = q('#pk'); r.innerHTML = pop('Ví đã sẵn sàng!', `Bạn mang ${vnd(t)}. ${id ? 'Có cả căn cước, rất chu đáo.' : 'Lần sau nhớ thêm căn cước: thẻ BHYT không có ảnh thì cần giấy tờ này.'}`);
      cont(r, 'Lên đường', () => next(1 - Math.min(.8, miss.size * .2), [...D.pack.filter(p => p.need).map(p => rv(!miss.has(p.id), `Mang ${p.name.toLowerCase()}`, p.why, 'Quên lần đầu')), rv(!miss.has('tien'), `Mang ${vnd(t)} tiền mặt`, `Trên ${vnd(D.minCash)} theo yêu cầu của bài. Cất kỹ, có tiền lẻ để trả vừa đủ.`, 'Thiếu lần đầu'), rv(id, 'Mang căn cước', D.pack.find(p => p.id === 'can_cuoc').why, 'Nên mang')]));
    };
  }
  function desk(box, next) {
    let okCard = true; box.innerHTML = `<div class="hc-desk"><div class="hc-who">${nurse(api)}Tiếp tân</div><div id="ds" aria-live="polite"><div class="hc-dr">Chào em, cho cô xin thẻ để làm thủ tục nào!</div></div></div>`; box.parentElement.querySelector('.hc-note').open = true;
    const d = box.querySelector('#ds'), w = document.createElement('div'); w.className = 'hc-pack'; w.innerHTML = api.shuffle([['the_bhyt', 'Thẻ bảo hiểm y tế'], ['khau_trang', 'Khẩu trang'], ['the_tv', 'Thẻ thư viện'], ['ve_xe', 'Vé giữ xe']]).map(([k, n]) => `<button class="hc-it" data-c="${k}">${ic(k)}${n}</button>`).join(''); d.appendChild(w);
    w.querySelectorAll('button').forEach(b => b.onclick = () => {
      if (b.dataset.c !== 'the_bhyt') { okCard = false; b.disabled = true; api.oops('Cô cần thẻ bảo hiểm y tế cơ.', 'shock', 1300); return; }
      api.sfx.good(); w.remove(); d.insertAdjacentHTML('beforeend', '<div class="hc-me">Dạ em gửi cô thẻ bảo hiểm y tế.</div><div class="hc-dr">Cảm ơn em. Em thấy trong người thế nào?<small>Quên thẻ cứng thì mở thẻ điện tử trên VNeID hoặc VssID.</small></div>');
      const c = choose(api, d, C.say, 'Nói ngắn gọn: bị gì, ở đâu, bao lâu rồi. Không tự chẩn đoán.', (ok, el) => { el.remove(); d.insertAdjacentHTML('beforeend', `<div class="hc-me">${esc(C.say[0])}</div><div class="hc-dr">Cô ghi rồi nhé. Đây là sổ bệnh án của em, em đọc kỹ khoa cần khám.</div>`); api.coach('Nhận được sổ bệnh án rồi!', 'love');
        cont(d, 'Mở sổ bệnh án', () => next((okCard ? .5 : .2) + (ok ? .5 : .2), [rv(okCard, 'Xuất trình thẻ BHYT ở quầy tiếp tân', 'Đưa thẻ ngay từ đầu để được tính quyền lợi BHYT. Thẻ điện tử trên VNeID hoặc VssID cũng dùng được.', 'Đưa nhầm giấy'), rv(ok, 'Trình bày tình trạng rõ ràng', C.say[0], 'Chọn lại')])); }, 'Câu này chưa giúp cô xếp đúng khoa. Thử câu khác nhé.');
      c.querySelector('button').focus({ preventScroll: true });
    });
  }
  const bookHtml = cls => `<div class="hc-paper ${cls}"><h3>Sổ bệnh án</h3><dl><dt>Người bệnh</dt><dd>Mochi</dd><dt>Tình trạng</dt><dd>${esc(C.note)}</dd><dt>Khoa cần khám</dt><dd>${esc(khoa.name)}</dd><dt>Nơi khám</dt><dd>${esc(C.phong)}</dd></dl></div>`;
  function book(box, next) {
    box.innerHTML = bookHtml('open') + '<div id="bk"></div>';
    cont(box.querySelector('#bk'), 'Đọc xong, mở bản đồ', () => { st.scrollTop = 0; api.coach('Sổ ghi khoa nào thì mình tới khoa đó!');
      mapStep(api, box, { map: 'benh_vien', from: R.E.door, goal: C.khoa, ask: 'Bấm vào đúng khoa ghi trong sổ bệnh án.', side: `<details class="hc-note" style="margin:0"><summary>Xem lại sổ bệnh án</summary><p>${esc(C.note)}<br>Khoa cần khám: <b>${esc(khoa.name)}</b></p></details>`, okText: `Sổ ghi ${khoa.name}, ${C.phong.toLowerCase()}.`, cta: 'Vào khám', no: x => `Sổ của bạn không ghi ${x.name}. Mở lại sổ để xem khoa cần khám.` }, next); });
  }
  function docs(box, next) {
    box.innerHTML = `<div class="hc-lab" style="background:linear-gradient(${khoa.c} 0 70%,#f0dcc0 70%)"><div>${api.mochi({ mood: 'idle', size: 170 })}</div>${ic(khoa.ic)}<div>${doctor(api, 170)}</div></div><div id="dw"></div>`; const w = box.querySelector('#dw');
    ring(api, w, 3, 'Bác sĩ đang khám cho Mochi', () => { api.sfx.whoosh(); api.coach('Có đủ hai tờ giấy rồi. Cầm chắc nhé!', 'love');
      w.innerHTML = `<div class="hc-papers"><div class="hc-paper open"><h3>Giấy bệnh án</h3><dl><dt>Khoa</dt><dd>${esc(khoa.name)}</dd><dt>Tình trạng</dt><dd>${esc(C.note)}</dd><dt>Chẩn đoán</dt><dd>${esc(C.dx)}</dd></dl><div class="hc-sign">Bác sĩ Mèo Xám</div></div><div class="hc-paper open"><h3>Đơn thuốc</h3><ol>${C.rx.map(n => `<li><b>${esc(n)}</b><small>Cách dùng: theo lời dặn của bác sĩ và nhãn thuốc.</small></li>`).join('')}</ol><div class="hc-sign">Bác sĩ Mèo Xám</div></div></div><p class="small muted" style="text-align:center;margin:14px 0 0">Giấy tờ minh họa, không dùng để tự mua thuốc.</p>`;
      cont(w, 'Cầm giấy, đi tìm y tá', () => next(null)); });
  }
  function hand(box, next) {
    const d = api.dnd(), first = {}; let left = 2; const obs = new MutationObserver(() => st.classList.toggle('hunting', !!st.querySelector('.picked'))); obs.observe(st, { subtree: true, attributes: true, attributeFilter: ['class'] }); api.onCleanup(() => obs.disconnect());
    box.innerHTML = `<div class="hc-hand"><div class="hc-pack" id="pp"></div><div class="hc-drop" id="yt" aria-label="Đưa giấy cho y tá">${nurse(api)}<div>Em đưa chị giấy bệnh án và đơn thuốc nhé.</div><div id="yg" style="display:flex;justify-content:center;gap:8px"></div></div></div><div id="hr" aria-live="polite"></div>`;
    d.target(box.querySelector('#yt'), (p, tile) => {
      if (!p.need) { first[p.id] = false; api.oops(p.no, 'shock', 1500); return; }
      tile.remove(); api.sfx.good(); box.querySelector('#yg').insertAdjacentHTML('beforeend', `<span style="width:52px;display:block">${ic(p.id).replace('<svg', '<svg style="width:52px!important"')}</span>`); left--; api.coach(left ? 'Còn một tờ nữa!' : 'Đủ giấy rồi!', 'love');
      if (!left) { obs.disconnect(); st.classList.remove('hunting'); const bad = Object.keys(first).length, r = box.querySelector('#hr'); r.innerHTML = pop('Y tá đã nhận đủ giấy.', 'Chị đang in phiếu thu và chuẩn bị thuốc cho em.'); cont(r, 'Xem phiếu thu', () => next(1 - bad * .3, D.papers.filter(x => x.need).map(x => rv(true, `Nộp ${x.name.toLowerCase()}`, x.why)).concat(bad ? [rv(false, 'Đưa nhầm giấy tờ khác', 'Xếp giấy khám riêng một túi để khỏi lẫn.', 'Nhầm lần đầu')] : []))); }
    });
    api.shuffle(D.papers).forEach(p => { const t = document.createElement('div'); t.className = 'hc-it'; t.innerHTML = ic(p.id) + esc(p.name); box.querySelector('#pp').appendChild(t); d.item(t, p); });
  }
};
})();
