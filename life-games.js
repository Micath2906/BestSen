// PROTOTYPE - NOT FOR PRODUCTION
// Bài 6 "Đầu bếp tập sự" và Bài 7 "Cứu lấy căn phòng của Mochi" (chương Đời sống).
// Mỗi bài: Dẫn nhập → 3 giai đoạn minigame → Tổng kết. Nội dung ở life-data.js.
// Sai không Game Over: Mochi phản ứng nhẹ nhàng, người chơi sửa lại được; điểm tính theo lần làm đầu.
// Kéo thả luôn có cách thay thế 1 lần chạm: chạm món → chạm chỗ đặt (và nút "Bỏ vào giỏ" ở chợ). Bàn phím: Enter chọn, Tab tới chỗ đặt, Enter thả.
(() => {
const L0 = '#5b3a32', K = `stroke="${L0}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`, K3 = `stroke="${L0}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const SH = (x, y, rx, ry, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".55" transform="rotate(${r} ${x} ${y})"/>`;
const css = document.createElement('style');
css.textContent = `
.lf{--lf-coral:#d9604a;--lf-sun:#ffd256;--lf-ink:#3b2a20}
.lf h2.lf-rib{display:inline-block;margin:0 0 12px;padding:6px 22px 8px;background:var(--lf-coral);color:#fff;border:3px solid ${L0};border-radius:14px;box-shadow:0 4px 0 ${L0};font:800 22px/1.2 'Baloo 2',Nunito,sans-serif;-webkit-text-stroke:.6px ${L0};paint-order:stroke fill;transform:rotate(-1deg)}
.lf-top{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:10px}
.lf-steps{display:flex;gap:0;list-style:none;margin:0;padding:0;align-items:center}
.lf-steps li{display:flex;align-items:center;gap:6px;font-weight:800;font-size:14px;color:#7a5a4e}
.lf-steps li+li::before{content:"";width:22px;height:4px;border-radius:2px;background:#e3cdb6;margin:0 4px}
.lf-steps li.done+li::before,.lf-steps li.on::before{background:var(--lf-sun)}
.lf-steps .pb{width:42px;height:42px;border-radius:50%;border:3px solid ${L0};background:#fff;display:grid;place-items:center;box-shadow:0 3px 0 ${L0};position:relative}
.lf-steps .pb svg{width:26px;height:26px}
.lf-steps li.on .pb{background:var(--lf-sun);transform:scale(1.12)}
.lf-steps li.done .pb{background:#dff1e2}.lf-steps li.done .pb::after{content:"✓";position:absolute;right:-6px;bottom:-6px;width:18px;height:18px;border-radius:50%;background:#2f6a47;color:#fff;font-size:11px;display:grid;place-items:center;border:2px solid #fff}
.lf-steps li .nm{display:none}.lf-steps li.on .nm{display:inline;color:var(--lf-ink)}
.lf-coach{display:flex;gap:8px;align-items:center;max-width:440px}
.lf-coach .mo{width:64px;flex:none}
.lf-coach .bb{position:relative;background:#fff;border:3px solid ${L0};border-radius:16px;padding:8px 12px;font-weight:700;font-size:15px;line-height:1.4;box-shadow:0 3px 0 ${L0}}
.lf-coach .bb::before{content:"";position:absolute;left:-11px;top:50%;margin-top:-8px;border:8px solid transparent;border-right-color:${L0}}
@media(max-width:640px){.lf-coach{max-width:none;width:100%}.lf-steps li.on .nm{display:none}}
.lf-talk{display:grid;grid-template-columns:120px minmax(0,1fr);gap:14px;align-items:center}
.lf-bub{position:relative;background:#fff;border:3px solid ${L0};border-radius:20px;padding:14px 18px;font-size:17px;line-height:1.6;box-shadow:0 5px 0 ${L0}}
.lf-bub::before{content:"";position:absolute;left:-14px;top:34px;border:11px solid transparent;border-right-color:${L0}}
.lf-bub b.t{display:block;font:800 20px/1.25 'Baloo 2',Nunito,sans-serif;color:#b8452f;margin-bottom:2px}
@media(max-width:560px){.lf-talk{grid-template-columns:76px minmax(0,1fr)}}
.lf-plan{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0 0;padding:0;list-style:none}
.lf-plan li{display:grid;grid-template-columns:48px minmax(0,1fr);gap:8px;align-items:center;background:#fff;border:3px solid ${L0};border-radius:16px;padding:8px 10px;box-shadow:0 3px 0 ${L0};font-weight:800;font-size:15px}
.lf-plan li svg{width:44px;height:44px}.lf-plan small{display:block;font-weight:700;color:#6b4a3f;font-size:13px}
@media(max-width:640px){.lf-plan{grid-template-columns:minmax(0,1fr)}}
.lf-scene{position:relative;border:3px solid ${L0};border-radius:22px;overflow:hidden;background:#fff4e6;box-shadow:0 6px 0 ${L0}}
.lf-scene>svg{display:block;width:100%;height:auto;transition:filter 1s ease}
.lf-scene>svg.lf-spark{position:absolute;width:28px;height:28px}
.lf-scene.dim>svg:first-child{filter:brightness(.6) saturate(.65)}
.lf-scene .lf-cat{position:absolute;pointer-events:none;filter:drop-shadow(0 6px 0 #5b3a3226)}
.lf-scene .lf-cat svg{width:100%!important;height:auto!important;display:block}
.lf-ic{display:inline-grid;place-items:center}.lf-ic svg{width:100%;height:100%;overflow:visible}
.lf-it{position:relative;display:grid;justify-items:center;gap:2px;text-align:center;padding:10px 8px 8px;border:3px solid ${L0};border-radius:18px;background:#fff;box-shadow:0 4px 0 ${L0};cursor:grab;touch-action:none;min-height:44px;font:inherit;color:var(--lf-ink);transition:transform .15s,box-shadow .15s}
.lf-it.tile{display:grid;grid-template-columns:none;justify-items:center;text-align:center;padding:10px 8px 8px;width:auto;min-height:44px;border:3px solid ${L0};background:#fff;box-shadow:0 4px 0 ${L0};border-radius:18px}
.lf-it:hover{transform:translateY(-3px) rotate(-1deg)}
.lf-it.picked{outline:4px solid var(--lf-sun);outline-offset:3px;transform:translateY(-4px) scale(1.04);box-shadow:0 8px 0 ${L0}}
.lf-it .dot{width:76px;height:76px;border-radius:50%;display:grid;place-items:center;background:var(--bg,#fff3e0)}
.lf-it .lf-ic{width:64px;height:64px}
.lf-it b{font-size:15px;line-height:1.2;margin-top:2px}.lf-it small{font-size:13px;font-weight:700;color:#6b4a3f}
.lf-it.in{opacity:.45;filter:grayscale(.6);pointer-events:none;box-shadow:none;transform:none}
.lf-it.in::after{content:"Trong giỏ";position:absolute;top:8px;left:50%;transform:translateX(-50%) rotate(-6deg);background:#2f6a47;color:#fff;font-weight:800;font-size:12px;border-radius:8px;padding:1px 8px;border:2px solid #fff}
.lf-tag{position:absolute;top:-10px;right:-8px;background:#b8452f;color:#fff;font-weight:800;font-size:13px;padding:2px 9px 2px 14px;border:2.5px solid ${L0};border-radius:6px 12px 12px 6px;transform:rotate(8deg);box-shadow:0 2px 0 ${L0};z-index:1}
.lf-tag::before{content:"";position:absolute;left:4px;top:50%;width:5px;height:5px;margin-top:-2.5px;border-radius:50%;background:#fff;border:1.5px solid ${L0}}
.lf-cell{display:grid;gap:6px;justify-items:stretch}
.lf-add.out{background:#fff;color:#b8452f}
.lf-add:disabled{background:#dff1e2;color:#2f6a47;box-shadow:none;cursor:default}
.lf-add{min-height:44px;padding:4px 12px;border:2.5px solid ${L0};border-radius:12px;background:var(--lf-sun);font:800 14px Nunito,sans-serif;color:var(--lf-ink);box-shadow:0 3px 0 ${L0};cursor:pointer}
.lf-add:active{transform:translateY(2px);box-shadow:0 1px 0 ${L0}}
.lf-stall{border:3px solid ${L0};border-radius:22px;overflow:hidden;background:#fbe3c4;box-shadow:0 6px 0 ${L0}}
.lf-awn{height:50px;background:repeating-linear-gradient(90deg,#d9604a 0 44px,#fff8ec 44px 88px);border-bottom:3px solid ${L0};position:relative}
.lf-awn b{position:absolute;left:50%;top:8px;transform:translateX(-50%);background:#fff8ec;border:3px solid ${L0};border-radius:12px;padding:2px 16px;font:800 18px 'Baloo 2',Nunito,sans-serif;white-space:nowrap}
.lf-shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:20px 12px;padding:26px 14px 16px;background:#fbe3c4}
.lf-row{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:16px;align-items:start}
.lf-row.r2{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr)}
@media(max-width:820px){.lf-row,.lf-row.r2{grid-template-columns:minmax(0,1fr)}}
.lf-basket{position:sticky;top:0;display:grid;gap:10px;align-content:start;background:#fff8ec;border:3px solid ${L0};border-radius:22px;padding:12px;box-shadow:0 6px 0 ${L0};z-index:5}
.bkmini{display:none}
.bkhint{font-size:14px}
@media(max-width:820px){
 .lf .lf-basket{position:sticky;top:auto;bottom:0;order:1;grid-template-columns:minmax(0,1fr);gap:6px;padding:8px 10px;border-radius:20px 20px 14px 14px;box-shadow:0 -6px 16px #5b3a3233,0 4px 0 ${L0}}
 .lf .lf-bdrop{min-height:46px;padding:4px}.lf .lf-bdrop svg.bsk{display:none}.lf .bkhint{position:static;font-size:14px}
 .lf .lf-plate{display:none}.lf .lf-meter{grid-template-columns:minmax(0,1fr)}.lf .lf-groups{display:flex;gap:10px;flex-wrap:wrap}.lf .lf-groups span{font-size:13px}
 .lf .lf-bitems{flex-wrap:nowrap;overflow-x:auto;padding-bottom:2px}.lf .lf-bitems:empty{display:none}
 .lf #ck{min-height:48px}
 .lf .lf-shelf{grid-template-columns:repeat(auto-fill,minmax(118px,1fr))}.lf .lf-it .dot{width:62px;height:62px}.lf .lf-it .lf-ic{width:52px;height:52px}}
.lf-bdrop{position:relative;display:grid;place-items:center;min-height:150px;border-radius:18px;background:#fff;border:3px dashed #d9b393;padding:6px;text-align:center;font-weight:800;color:#6b4a3f}
.lf-bdrop.over{background:#e6f3e8;border-color:#3f7f58}
.lf-bdrop svg.bsk{width:min(260px,100%);height:auto}
.lf-meter{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;align-items:center}
.lf-plate{width:92px;height:92px}
.lf-groups{display:grid;gap:4px}
.lf-groups span{display:flex;align-items:center;gap:6px;font-weight:800;font-size:15px;color:#7a5a4e}
.lf-groups span i{width:18px;height:18px;border-radius:50%;border:2.5px solid ${L0};background:#fff}
.lf-groups span.ok{color:var(--lf-ink)}.lf-groups span.ok i{background:var(--c)}
.lf-purse{display:grid;gap:4px}
.lf-purse .bar{height:20px;border-radius:99px;border:3px solid ${L0};background:#fff;overflow:hidden}
.lf-purse .bar i{display:block;height:100%;background:repeating-linear-gradient(135deg,#7fb77e 0 10px,#6aa86a 10px 20px);transition:width .25s}
.lf-purse .bar i.over{background:repeating-linear-gradient(135deg,#d9604a 0 10px,#c24f3a 10px 20px)}
.lf-bitems{display:flex;flex-wrap:wrap;gap:6px}
.lf-bitems button{display:inline-flex;align-items:center;gap:4px;border:2.5px solid ${L0};border-radius:99px;background:#fff;padding:2px 10px 2px 4px;font:800 14px Nunito,sans-serif;cursor:pointer;min-height:44px;box-shadow:0 2px 0 ${L0};color:var(--lf-ink)}
.lf-bitems button .lf-ic{width:32px;height:32px}
.lf-board{border:3px solid ${L0};border-radius:22px;padding:14px;box-shadow:inset 0 0 0 6px #c98952,0 6px 0 ${L0};background:#d9a66b radial-gradient(#c98952 1.4px,transparent 1.6px) 0 0/14px 14px}
.lf-slots{display:grid;gap:10px}
.lf-slot{display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:center;min-height:76px;border:3px dashed #fff9;border-radius:16px;background:#fff6;padding:6px 10px}
.lf-slot .pin{width:40px;height:40px;border-radius:50%;background:#b8452f;border:3px solid ${L0};color:#fff;font:900 18px Nunito,sans-serif;display:grid;place-items:center;box-shadow:0 3px 0 ${L0}}
.lf-slot.over{background:#e6f3e8;border-color:#3f7f58}.lf-slot.bad{border:3px solid #b03f2b;background:#fde8e4}
.lf-card2{display:grid;grid-template-columns:52px minmax(0,1fr);gap:10px;align-items:center;text-align:left;border:3px solid ${L0};border-radius:14px;background:#fffdf6;padding:6px 12px 6px 6px;font-weight:800;font-size:15px;line-height:1.35;box-shadow:0 4px 0 ${L0};cursor:grab;touch-action:none;min-height:60px;width:100%;color:var(--lf-ink);transform:rotate(var(--r,0deg))}
.lf-card2.tile{display:grid;width:100%;justify-items:start;min-height:60px;padding:6px 12px 6px 6px;border:3px solid ${L0};background:#fffdf6;box-shadow:0 4px 0 ${L0};border-radius:14px;text-align:left;font-size:15px}
.lf-card2 svg{width:50px;height:50px}
.lf-card2.picked{outline:4px solid var(--lf-sun);outline-offset:3px}
.lf-pool{display:grid;gap:10px;min-height:120px;padding:12px;border:3px dashed #d9b393;border-radius:18px;background:#fff8ec;align-content:start}
.lf-pool.over{background:#fff3bf}
.lf-zone{position:absolute;border:3px dashed #ffffffd9;border-radius:18px;display:grid;align-content:end;justify-items:center;padding:4px;background:#ffffff1f;min-height:44px;transition:background .15s,transform .15s}
.lf-zone>span{background:#fff8ec;color:var(--lf-ink);border:2.5px solid ${L0};border-radius:10px;padding:1px 10px;font-weight:800;font-size:14px;box-shadow:0 2px 0 ${L0};white-space:nowrap}
.lf-zone .lf-in{display:flex;flex-wrap:wrap;gap:2px;justify-content:center;margin-bottom:4px}
.lf-zone .lf-in .lf-ic{width:38px;height:38px;filter:drop-shadow(0 2px 0 #0003)}
.lf-zone.over{background:#fff7;border-color:var(--lf-sun);transform:scale(1.02)}
@media(max-width:620px){.lf-zone>span{font-size:12px;padding:0 6px}.lf-zone .lf-in .lf-ic{width:26px;height:26px}}
.lf.hunting .lf-zone,.lf.hunting .lf-bin,.lf.hunting .lf-bdrop,.lf.hunting .lf-slot{animation:lfpulse 1s ease-in-out infinite}
@keyframes lfpulse{50%{box-shadow:0 0 0 5px #ffd25699}}
.still .lf.hunting .lf-zone,.still .lf.hunting .lf-bin,.still .lf.hunting .lf-bdrop,.still .lf.hunting .lf-slot{animation:none;box-shadow:0 0 0 4px #ffd256}
.lf-hud{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:8px}
.lf-found{display:flex;gap:6px}.lf-found i{width:46px;height:46px;border-radius:12px;border:3px dashed #c9a27a;background:#fff;display:grid;place-items:center}
.lf-found i.on{border:3px solid #2f6a47;background:#dff1e2}.lf-found i svg{width:32px;height:32px}
.lf-clock{display:flex;align-items:center;gap:8px;font-weight:800}
.lf-clock svg{width:52px;height:52px}
.lf-hit{position:absolute;border:0;background:transparent;cursor:zoom-in;border-radius:14px;min-width:30px;min-height:30px}
.lf-hit:hover{background:#ffffff26;box-shadow:inset 0 0 0 3px #ffffff80}
.lf-hit:focus-visible{outline:4px solid var(--lf-sun);outline-offset:2px}
.lf-hit.found{box-shadow:inset 0 0 0 4px #2f6a47,0 0 0 4px #fff;background:#ffffff30;cursor:default}
.lf-hit.found::after{content:"✓";position:absolute;right:-12px;top:-12px;width:28px;height:28px;border-radius:50%;background:#2f6a47;color:#fff;font-weight:900;display:grid;place-items:center;border:3px solid #fff}
.lf-hit.missed{box-shadow:inset 0 0 0 4px #b03f2b,0 0 0 4px #fff;background:#ffffff30}
.lf-hit.nope{animation:lfno .4s}@keyframes lfno{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.lf-pop{display:grid;grid-template-columns:56px minmax(0,1fr);gap:10px;align-items:start;border:3px solid #2f6a47;border-radius:18px;background:#f1faf0;padding:10px 14px;margin-top:12px;box-shadow:0 4px 0 #2f6a47}
.lf-pop.warn{border-color:#b03f2b;background:#fff1ec;box-shadow:0 4px 0 #b03f2b}
.lf-pop.solo{grid-template-columns:minmax(0,1fr)}
.lf-pop svg.pi{width:52px;height:52px}
.lf-pop b{display:block;font-size:17px}.lf-pop p{margin:4px 0 0}
.lf-pop .lab{display:inline-block;font-size:12px;font-weight:800;color:#fff;background:#b03f2b;border-radius:6px;padding:0 6px;margin-right:6px}.lf-pop .lab.g{background:#2f6a47}
.lf-floor{position:relative;display:flex;flex-wrap:wrap;gap:14px 10px;justify-content:center;align-content:center;padding:18px 12px;border-radius:22px;border:3px solid ${L0};box-shadow:0 6px 0 ${L0};background:repeating-linear-gradient(90deg,#e3b47f 0 60px,#d9a66b 60px 62px,#e8bd8c 62px 120px,#d9a66b 120px 122px)}
.lf-floor.rug{background:radial-gradient(ellipse at 50% 55%,#f4a4b0 0 32%,#f9c9cf 32% 36%,transparent 36%),repeating-linear-gradient(90deg,#e3b47f 0 60px,#d9a66b 60px 62px,#e8bd8c 62px 120px,#d9a66b 120px 122px)}
.lf-floor.counter{background:repeating-linear-gradient(90deg,#f2d2b0 0 80px,#ecc8a2 80px 82px)}
.lf-floor .lf-it{width:120px;transform:rotate(var(--r,0deg)) translateY(var(--y,0px))}
.lf-floor .lf-it:hover{transform:rotate(0) translateY(-3px)}
.lf-bins{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:16px}@media(max-width:720px){.lf-bins{grid-template-columns:repeat(2,minmax(0,1fr))}}
.lf-bin{position:relative;display:grid;justify-items:center;gap:2px;min-height:170px;border:3px solid ${L0};border-radius:20px;padding:8px 6px;text-align:center;background:#fff8ec;box-shadow:0 5px 0 ${L0};font-weight:800;transition:transform .15s}
.lf-bin>svg{width:100px;height:96px}
.lf-bin>span{background:var(--c);color:#fff;border:2.5px solid ${L0};border-radius:10px;padding:1px 10px;font-size:15px;box-shadow:0 2px 0 ${L0}}
.lf-bin.over{background:#e6f3e8;transform:translateY(-4px)}
.lf-bin .lf-in{display:flex;flex-wrap:wrap;gap:2px;justify-content:center}.lf-bin .lf-in .lf-ic{width:28px;height:28px}
@media(max-width:620px){.lf-floor{gap:8px 6px;padding:10px 6px}.lf-floor .lf-it{width:96px;padding:6px 4px}.lf-floor .lf-it .dot{width:48px;height:48px}.lf-floor .lf-it .lf-ic{width:40px;height:40px}.lf-floor .lf-it b{font-size:13px}.lf-bin{min-height:110px;padding:4px}.lf-bin>svg{width:64px;height:60px}.lf-bins{gap:8px;margin-top:10px}}
.lf-score{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin:14px 0}
.lf-score>div{display:grid;grid-template-columns:52px minmax(0,1fr);gap:10px;align-items:center;border:3px solid ${L0};border-radius:18px;padding:10px 12px;background:#fff;box-shadow:0 4px 0 ${L0}}
.lf-score svg{width:48px;height:48px}.lf-score b{display:block;font-size:15px}.lf-score .pct{font:900 22px Nunito,sans-serif;color:#2f6a47}
.lf-score .bar{display:block;height:10px;border-radius:99px;background:#f0e4d4;margin-top:4px;overflow:hidden;border:2px solid ${L0}}.lf-score .bar i{display:block;height:100%;background:#7fb77e}
.lf-gift{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:10px 0}
.lf-gift>span{display:grid;justify-items:center;gap:4px;border:3px solid ${L0};border-radius:18px;background:linear-gradient(#fff,#fff3d6);padding:10px 14px;font-weight:800;font-size:14px;box-shadow:0 4px 0 ${L0};min-width:120px}
.lf-gift .xp{font:900 26px Nunito,sans-serif;color:#7a3fb0}
.lf-spark{position:absolute;width:24px;height:24px;pointer-events:none;animation:lfsp 1.6s ease-in-out infinite}
@keyframes lfsp{0%,100%{transform:scale(.4) rotate(0);opacity:.2}50%{transform:scale(1) rotate(45deg);opacity:1}}
.still .lf-spark{animation:none;opacity:.9}
.lf-steam{animation:lfst 1.4s ease-in-out infinite}@keyframes lfst{0%{transform:translateY(6px);opacity:0}50%{opacity:1}100%{transform:translateY(-10px);opacity:0}}
.lf-flame{transform-box:fill-box;transform-origin:50% 100%;animation:lffl .5s ease-in-out infinite alternate}@keyframes lffl{to{transform:scaleY(1.2)}}
.still .lf-steam,.still .lf-flame{animation:none}
.lf-go{display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;margin-top:14px}
`;
document.head.appendChild(css);
const review = (ok, t, why, noL) => ({ ok, t, why, noL });
const vnd = n => n.toLocaleString('vi-VN') + 'đ';

// ---------- Icon vật phẩm (SVG 64×64, có bóng sáng) ----------
const ICON = {
  uc_ga: `<path d="M10 40c0-14 14-24 30-22 12 2 15 13 9 22-7 11-25 14-34 9-3-2-5-5-5-9z" fill="#f7c4b2" ${K}/><path d="M18 36c7-5 15-6 22-3" fill="none" stroke="#e39b88" stroke-width="2.4" stroke-linecap="round"/><path d="M20 44c6-2 12-2 18 0" fill="none" stroke="#e39b88" stroke-width="2"/>${SH(24, 28, 6, 3, -20)}`,
  trung: `<path d="M8 40c0 8 10 14 24 14s24-6 24-14z" fill="#e8c48f" ${K}/><ellipse cx="22" cy="34" rx="9" ry="12" fill="#fff6e6" ${K}/><ellipse cx="34" cy="31" rx="9" ry="12" fill="#f8e7cf" ${K}/><ellipse cx="45" cy="35" rx="8" ry="11" fill="#fff6e6" ${K}/>${SH(19, 28, 2.5, 4)}${SH(31, 25, 2.5, 4)}`,
  dau_phu: `<path d="M8 26l22-9 26 9-22 10z" fill="#fffbe9" ${K}/><path d="M8 26v16l26 11V36z" fill="#f4e3b8" ${K}/><path d="M34 36v17l22-10V26z" fill="#ead39a" ${K}/><circle cx="18" cy="38" r="1.6" fill="#d9c08a"/><circle cx="25" cy="44" r="1.6" fill="#d9c08a"/><circle cx="44" cy="40" r="1.6" fill="#c9ad72"/>`,
  gao: `<path d="M16 20h32l4 36H12z" fill="#f2e2c4" ${K}/><path d="M16 20l6-8h20l6 8" fill="#e3c99a" ${K}/><path d="M22 12c4 4 16 4 20 0" fill="none" ${K}/><rect x="20" y="30" width="24" height="14" rx="4" fill="#d9604a" ${K}/><path d="M26 37h12" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>${SH(20, 24, 3, 2)}`,
  rau_cai: `<path d="M32 58V28" stroke="#4f9a6a" stroke-width="4" stroke-linecap="round"/><path d="M32 30c-14-2-20-14-16-22 11 0 18 8 16 22z" fill="#7fcf98" ${K}/><path d="M32 30c14-2 20-14 16-22-11 0-18 8-16 22z" fill="#6cc18a" ${K}/><path d="M32 42c-11 3-19-3-21-11 10-3 18 1 21 11zM32 42c11 3 19-3 21-11-10-3-18 1-21 11z" fill="#5fae78" ${K}/><path d="M22 16q6 6 8 14M42 16q-6 6-8 14" fill="none" stroke="#bfeccc" stroke-width="2"/><rect x="26" y="50" width="12" height="6" rx="2" fill="#d9604a" ${K}/>`,
  ca_chua: `<circle cx="24" cy="38" r="13" fill="#e8624e" ${K}/><circle cx="41" cy="36" r="14" fill="#f07a5e" ${K}/><path d="M41 22l-5-5M41 22l5-5M41 22v-6M24 25l-4-4M24 25l4-4" stroke="#3f8f58" stroke-width="3.4" stroke-linecap="round"/>${SH(36, 30, 4, 2.6, -30)}${SH(19, 32, 3, 2, -30)}`,
  mi_goi: `<rect x="8" y="14" width="48" height="38" rx="8" fill="#ffd256" ${K}/><path d="M8 22h48" ${K}/><path d="M16 36c4-4 6 4 10 0s6 4 10 0 6 4 10 0" fill="none" stroke="#c07c00" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="42" r="5" fill="#e8624e" ${K}/><path d="M14 18h6M44 18h6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  xuc_xich: `<rect x="6" y="18" width="52" height="28" rx="8" fill="#ffeac0" ${K}/><rect x="12" y="24" width="40" height="16" rx="8" fill="#d9604a" ${K}/><path d="M22 26v12M32 26v12M42 26v12" stroke="#f3a08e" stroke-width="2.4"/>${SH(18, 28, 3, 1.6)}`,
  tra_sua: `<path d="M18 18h28l-4 40H22z" fill="#e9cfae" ${K}/><path d="M15 14h34l-2 4H17z" fill="#fff8ec" ${K}/><path d="M36 14l6-12" stroke="#f4a4b0" stroke-width="4" stroke-linecap="round"/><g fill="#5b3a32"><circle cx="27" cy="50" r="3"/><circle cx="35" cy="51" r="3"/><circle cx="31" cy="45" r="3"/><circle cx="38" cy="45" r="3"/></g>${SH(24, 28, 2, 6)}`,
  hanh_kho: `<path d="M32 14c-12 8-16 20-11 30 4 7 18 7 22 0 5-10 1-22-11-30z" fill="#c98b6a" ${K}/><path d="M32 14V6M29 50l-3 6M35 50l3 6" ${K}/><path d="M27 26c2 8 2 13 0 18M37 26c-2 8-2 13 0 18" fill="none" stroke="#a96b4c" stroke-width="2.4"/>${SH(26, 26, 2.6, 5, 10)}`,
  toi: `<path d="M32 12c-4 8-18 12-18 26 0 9 8 15 18 15s18-6 18-15c0-14-14-18-18-26z" fill="#fbf4ea" ${K}/><path d="M32 18v34M23 28c-1 8 0 16 4 22M41 28c1 8 0 16-4 22" fill="none" stroke="#d8c8b4" stroke-width="2.4"/><path d="M32 12c2-4 4-6 6-6" ${K} fill="none"/>${SH(24, 32, 2.4, 5, 10)}`,
  nuoc_mam: `<path d="M25 6h14v10l6 8v28a6 6 0 0 1-6 6H25a6 6 0 0 1-6-6V24l6-8z" fill="#c0702a" ${K}/><rect x="22" y="32" width="20" height="14" rx="3" fill="#fff4dc" ${K}/><path d="M27 39h10" stroke="#d9604a" stroke-width="2.4" stroke-linecap="round"/><rect x="24" y="2" width="16" height="7" rx="2" fill="#d9604a" ${K}/>${SH(23, 24, 2, 5)}`,
  vo_rau: `<path d="M8 46c8-14 20-20 38-18-6 12-20 20-38 18z" fill="#e8a25e" ${K}/><path d="M16 30c6-8 16-11 26-8-3 8-14 12-26 8z" fill="#7fcf98" ${K}/><path d="M36 44c6-4 12-4 18 0-4 6-12 6-18 0z" fill="#f07a5e" ${K}/>`,
  com_thua: `<path d="M8 32h48a24 20 0 0 1-48 0z" fill="#9cc5df" ${K}/><path d="M14 32c3-10 33-10 36 0" fill="#fff" ${K}/><g fill="#d8cfc2"><circle cx="24" cy="27" r="2"/><circle cx="33" cy="25" r="2"/><circle cx="40" cy="28" r="2"/></g>`,
  chai_nhua: `<path d="M27 6h10v8l6 8v32a6 6 0 0 1-6 6H27a6 6 0 0 1-6-6V22l6-8z" fill="#bfe6ff" ${K}/><rect x="26" y="2" width="12" height="6" rx="2" fill="#4fb3ea" ${K}/><rect x="21" y="30" width="22" height="12" fill="#4fb3ea" opacity=".6"/>${SH(25, 26, 2, 8)}`,
  lon: `<rect x="17" y="10" width="30" height="46" rx="7" fill="#e8624e" ${K}/><path d="M17 18h30M17 48h30" ${K}/><path d="M24 30c6 6 10 6 16 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="29" y="6" width="8" height="5" rx="2" fill="#c9c4bd" ${K}/>${SH(22, 34, 2, 8)}`,
  hop_giay: `<path d="M10 24l22-10 22 10-22 10z" fill="#f0d0a0" ${K}/><path d="M10 24v20l22 12V34z" fill="#d8ab6c" ${K}/><path d="M32 34v22l22-12V24z" fill="#c9965a" ${K}/><path d="M20 19l22 10" stroke="#fff8ec" stroke-width="4"/>`,
  ao_do: `<path d="M22 10l-14 8 6 12 7-3v29h22V27l7 3 6-12-14-8c-3 5-17 5-20 0z" fill="#8fb8de" ${K}/><g fill="#a3896b" opacity=".85"><circle cx="27" cy="40" r="4"/><circle cx="38" cy="32" r="3"/><circle cx="36" cy="48" r="2.4"/></g>`,
  tat: `<path d="M22 6h16v24l10 10c5 5 0 14-7 11L23 37c-3-3-3-5-3-8V6z" fill="#f4a4b0" ${K}/><path d="M22 14h16" ${K}/><path d="M22 20h16" stroke="#fff" stroke-width="2.4"/><circle cx="35" cy="42" r="3" fill="#a3896b" opacity=".85"/>`,
  sach: `<rect x="10" y="12" width="40" height="40" rx="4" fill="#9cc9a8" ${K}/><path d="M18 12v40" ${K}/><rect x="12" y="52" width="38" height="5" fill="#fff" ${K}/><rect x="24" y="22" width="20" height="8" rx="2" fill="#fff8ec" ${K}/>`,
  sac: `<rect x="18" y="26" width="26" height="22" rx="6" fill="#fff" ${K}/><path d="M26 26v-12M36 26v-12" stroke="${L0}" stroke-width="4" stroke-linecap="round"/><path d="M31 48c0 8-12 8-14 12" fill="none" stroke="${L0}" stroke-width="3" stroke-linecap="round"/><circle cx="31" cy="37" r="3" fill="#7fcf98"/>`,
  chia_khoa: `<circle cx="22" cy="26" r="12" fill="#ffd256" ${K}/><circle cx="22" cy="26" r="4" fill="#fff" ${K}/><path d="M31 33l22 18M44 44l5-5M50 49l4-4" stroke="${L0}" stroke-width="4" stroke-linecap="round"/><rect x="8" y="6" width="12" height="8" rx="3" fill="#f4a4b0" ${K}/>`,
  sach_dung: `<rect x="10" y="10" width="12" height="44" rx="3" fill="#e8624e" ${K}/><rect x="24" y="16" width="12" height="38" rx="3" fill="#8fb8de" ${K}/><rect x="38" y="8" width="14" height="46" rx="3" fill="#9cc9a8" ${K}/><path d="M12 20h8M26 26h8M40 18h10" stroke="#fff" stroke-width="2.4"/>`,
  day_sac: `<circle cx="28" cy="36" r="16" fill="none" stroke="${L0}" stroke-width="8"/><circle cx="28" cy="36" r="16" fill="none" stroke="#fff" stroke-width="4"/><rect x="40" y="10" width="14" height="16" rx="4" fill="#fff" ${K}/><path d="M44 10V5M50 10V5" stroke="${L0}" stroke-width="3" stroke-linecap="round"/>`,
  ao_sach: `<path d="M32 4v6" ${K}/><path d="M24 10h16" ${K}/><path d="M22 14l-14 8 6 12 7-3v27h22V31l7 3 6-12-14-8c-3 5-17 5-20 0z" fill="#fff" ${K}/><path d="M26 30h12" stroke="#bfe6ff" stroke-width="3"/>`,
  but: `<path d="M14 50l6-6 26-26 6 6-26 26-6 6z" fill="#ffd256" ${K}/><path d="M14 50l-4 8 8-4" fill="#e8c48f" ${K}/><path d="M42 22l6 6" ${K}/><path d="M38 14l12 12" stroke="#e8624e" stroke-width="5" stroke-linecap="round"/>`,
  laptop: `<rect x="12" y="12" width="40" height="28" rx="4" fill="#cfe3f4" ${K}/><rect x="16" y="16" width="32" height="20" rx="2" fill="#8fb8de"/><path d="M6 44h52l-4 8H10z" fill="#b8c2cc" ${K}/><path d="M26 48h12" stroke="${L0}" stroke-width="2"/>${SH(22, 22, 4, 2, -20)}`,
};
ICON.ga_song = ICON.uc_ga; ICON.rau_rua = ICON.rau_cai; ICON.trung_le = ICON.trung; ICON.gao_con = ICON.gao;
const ic = (id, s) => `<span class="lf-ic" style="${s ? `width:${s}px;height:${s}px` : ''}"><svg viewBox="0 0 64 64" aria-hidden="true">${ICON[id] || ''}</svg></span>`;
const BG = { dam: '#ffe0d6', tb: '#fff0c2', rau: '#dcf2da', junk: '#efe4f7', dong: '#dff1fb', mat: '#e8f6ff', ke: '#f6e3cb' };
const card = (id, name, sub, bg) => `<span class="dot" style="--bg:${bg || '#fff3e0'}">${ic(id)}</span><b>${name}</b>${sub ? `<small>${sub}</small>` : ''}`;
const decorPic = id => `<span class="lf-ic" style="width:60px;height:60px">${window.ISO && ISO.thumb ? ISO.thumb(id) : ''}</span>`;
const decorName = id => ((window.DATA.shop || []).find(i => i.id === id) || { name: id }).name;
const sparkle = (x, y, d = 0) => `<svg class="lf-spark" style="left:${x}%;top:${y}%;animation-delay:${d}s" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#fff" stroke="#ffd256" stroke-width="1.5"/></svg>`;
const PH = {
  cho: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 12h22l-3 15H8z" fill="#e8c48f" ${K}/><path d="M10 12l5-7M22 12l-5-7" ${K} fill="none"/><path d="M9 18h14M10 23h12" stroke="#c98952" stroke-width="2"/></svg>`,
  bep: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16h22a11 9 0 0 1-22 0z" fill="#8a837c" ${K}/><path d="M25 16h5" stroke="${L0}" stroke-width="3" stroke-linecap="round"/><path d="M10 10c-2-3 2-4 0-7M16 10c-2-3 2-4 0-7" stroke="#e59a4a" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,
  tu: `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="7" y="3" width="18" height="27" rx="4" fill="#bfe6ff" ${K}/><path d="M7 13h18M11 7v3M11 17v4" ${K}/></svg>`,
  nguy: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3l14 25H2z" fill="#ffd256" ${K}/><path d="M16 12v7" stroke="${L0}" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="23.5" r="1.8" fill="${L0}"/></svg>`,
  rac: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 10h16l-2 19H10z" fill="#7fb77e" ${K}/><rect x="5" y="6" width="22" height="5" rx="2" fill="#fff" ${K}/><path d="M13 3h6" ${K}/></svg>`,
  ban: `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="14" width="26" height="4" rx="1.5" fill="#c98952" ${K}/><path d="M6 18v11M26 18v11" ${K}/><rect x="17" y="6" width="9" height="8" rx="1.5" fill="#8fb8de" ${K}/><path d="M8 14V8l4-3" fill="none" ${K}/><path d="M10 4l5 2-2 3-5-2z" fill="#ffd256" ${K}/></svg>`,
};

// ---------- Khung chung: dẫn nhập → 3 giai đoạn → tổng kết ----------
function lesson(st, api, cfg) {
  const $ = id => st.querySelector('#' + id), scores = [], reviews = [];
  st.classList.add('lf');
  const steps = i => `<ol class="lf-steps" aria-label="Giai đoạn ${i + 1} trên ${cfg.phases.length}">${cfg.phases.map((p, j) => `<li class="${j < i ? 'done' : j === i ? 'on' : ''}" ${j === i ? 'aria-current="step"' : ''}><span class="pb">${PH[p.ic]}</span><span class="nm">${p.name}</span></li>`).join('')}</ol>`;
  const talk = (mood, html) => `<div class="lf-talk"><div>${api.mochi({ mood, size: 120 })}</div><div class="lf-bub">${html}</div></div>`;
  const cat = ([x, y, w, mood]) => `<div class="lf-cat" style="left:${x}%;top:${y}%;width:${w}%">${api.mochi({ mood, size: 200 })}</div>`;
  api.coach = (text, mood = 'happy') => { const c = st.querySelector('.lf-coach'); if (!c) return; c.querySelector('.mo').innerHTML = api.mochi({ mood, size: 64 }); c.querySelector('.bb').textContent = text; };
  api.cat = cat;
  st.innerHTML = `<div class="sw">${cfg.scene ? `<div class="lf-scene" style="margin-bottom:16px">${cfg.scene()}</div>` : ''}${talk('happy', `<b class="t">${api.esc(cfg.title)}</b>${api.esc(cfg.story)}`)}
    <ul class="lf-plan" aria-label="Các giai đoạn">${cfg.phases.map((p, j) => `<li>${PH[p.ic]}<span>${j + 1}. ${p.name}<small>${p.short}</small></span></li>`).join('')}</ul>
    <div class="lf-go"><button class="btn go big" id="lfgo">Bắt đầu giúp Mochi</button></div></div>`;
  $('lfgo').onclick = () => { api.sfx.tap(); run(0); };
  function run(i) {
    if (i >= cfg.phases.length) return end();
    const ph = cfg.phases[i];
    st.innerHTML = `<div class="sw"><div class="lf-top">${steps(i)}<div class="lf-coach" aria-live="polite"><div class="mo">${api.mochi({ mood: 'happy', size: 64 })}</div><div class="bb">${api.esc(ph.hint)}</div></div></div><h2 class="lf-rib">${ph.name}</h2><div id="lfb"></div></div>`;
    // Xóa thông báo của giai đoạn trước để không đè lên giai đoạn mới
    const tw = document.getElementById('toasts'); if (tw) tw.replaceChildren();
    st.scrollTop = 0; const h = st.querySelector('h2'); h.tabIndex = -1; h.focus({ preventScroll: true });
    ph.play($('lfb'), (score, rv) => { scores[i] = Math.max(0, Math.min(1, score)); reviews.push(...rv); api.later(500, () => run(i + 1)); });
  }
  function end() {
    const score = scores.reduce((a, b) => a + b, 0) / scores.length;
    st.innerHTML = `<div class="sw">${cfg.final ? `<div class="lf-scene dim" id="lffin" style="margin-bottom:14px">${cfg.final()}</div>` : ''}
      ${talk(score >= .75 ? 'love' : 'happy', `<b class="t">Thông điệp</b>${api.esc(cfg.lesson)}`)}
      <div class="lf-score">${cfg.phases.map((p, j) => `<div>${PH[p.ic]}<span><b>${p.name}</b><span class="pct">${Math.round(scores[j] * 100)}%</span><span class="bar"><i style="width:${scores[j] * 100}%"></i></span></span></div>`).join('')}</div>
      <div class="lf-gift" aria-label="Phần thưởng khi qua bài lần đầu"><span><span class="xp">+${cfg.reward.xp} XP</span>lần đầu qua bài</span>${cfg.reward.items.map(id => `<span>${decorPic(id)}${api.esc(decorName(id))}</span>`).join('')}</div>
      <div class="lf-go"><button class="btn go big" id="lfend">Xem kết quả</button></div></div>`;
    if (cfg.final) { const f = $('lffin'); setTimeout(() => f.classList.remove('dim'), 60); }
    $('lfend').onclick = () => api.done({ score, review: reviews, criteria: cfg.phases.map((p, j) => ({ name: p.name, text: Math.round(scores[j] * 100) + '% đúng ngay lần đầu', v: scores[j] })), detail: { phases: scores } });
  }
}
// Khi đang chọn một món (chạm), các chỗ đặt nhấp nháy để người chơi biết chạm vào đâu
function hunt(st, api, d) {
  const obs = new MutationObserver(() => st.classList.toggle('hunting', !!st.querySelector('.picked')));
  obs.observe(st, { subtree: true, attributes: true, attributeFilter: ['class'] });
  api.onCleanup(() => obs.disconnect());
  return d;
}

// =====================================================================================
// BÀI 6 · ĐẦU BẾP TẬP SỰ
// =====================================================================================
window.GAMES.nau_an = (st, api) => {
  const D = window.LIFE.nau_an, esc = api.esc;
  lesson(st, api, {
    title: 'Mochi đói bụng rồi!', story: D.story, lesson: D.lesson, reward: { xp: 100, items: ['bo_bep'] },
    scene: () => kitchenSvg('intro') + api.cat([7, 34, 20, 'happy']),
    final: () => kitchenSvg('meal') + api.cat([18, 38, 18, 'love']) + [[20, 14], [48, 8], [70, 20], [60, 62]].map(([x, y], i) => sparkle(x, y, i * .3)).join(''),
    phases: [
      { ic: 'cho', name: 'Đi chợ thông minh', short: `Đủ 3 nhóm chất, dưới ${vnd(D.budget)}`, hint: `Chọn món cho đủ Đạm, Tinh bột, Rau xanh mà không quá ${vnd(D.budget)} nhé! Kéo vào giỏ hoặc bấm "Bỏ vào giỏ".`, play: market },
      { ic: 'bep', name: 'Trình tự vào bếp', short: 'Nấu ăn an toàn, đúng thứ tự', hint: 'Xếp 5 thẻ lên bảng theo đúng thứ tự nấu ăn an toàn, rồi bấm "Vào bếp".', play: order },
      { ic: 'tu', name: 'Bảo quản đồ dư', short: 'Ngăn đông, ngăn mát hay kệ bếp?', hint: 'Cất từng món còn dư vào đúng chỗ: chạm món rồi chạm chỗ cất, hoặc kéo thả.', play: store },
    ],
  });

  function market(box, next) {
    const basket = new Set(); let tries = 0; const d = hunt(st, api, api.dnd());
    const G = { dam: '#e8624e', tb: '#ffd256', rau: '#6cc18a' };
    box.innerHTML = `<div class="lf-row"><div class="lf-stall"><div class="lf-awn"><b>Chợ của Mochi</b></div><div class="lf-shelf" id="mk"></div><p class="small" style="margin:0;padding:8px 14px;background:#fff8ec;border-top:3px solid ${L0};color:#6b4a3f">Giá là số liệu mô phỏng trong game.</p></div>
      <div class="lf-basket"><div class="lf-bdrop" id="bk" aria-label="Thả nguyên liệu vào giỏ"></div>
        <div class="lf-meter"><svg class="lf-plate" id="pl8" viewBox="0 0 100 100" role="img" aria-label="Đĩa cân bằng 3 nhóm chất"></svg><div class="lf-groups" id="gr"></div></div>
        <div class="lf-purse"><div class="row" style="justify-content:space-between;font-weight:800"><span>Đã chi <span id="sum">0đ</span></span><span>/ ${vnd(D.budget)}</span></div><div class="bar" aria-hidden="true"><i id="mn"></i></div></div>
        <div class="lf-bitems" id="bi"></div><button class="btn go big" id="ck">Nấu thôi</button></div></div>`;
    const q = id => box.querySelector('#' + id);
    D.market.forEach(m => { const cell = document.createElement('div'); cell.className = 'lf-cell'; const t = document.createElement('div'); t.className = 'lf-it'; t.dataset.m = m.id; t.setAttribute('aria-label', `${m.name} ${m.unit}, ${vnd(m.price)}`); t.innerHTML = `<span class="lf-tag">${vnd(m.price)}</span>${card(m.id, esc(m.name), m.unit, BG[m.bad ? 'junk' : m.g])}`; cell.appendChild(t); q('mk').appendChild(cell); d.item(t, m);
      const add = document.createElement('button'); add.className = 'lf-add'; add.type = 'button'; add.textContent = '+ Bỏ vào giỏ'; add.setAttribute('aria-label', 'Bỏ ' + m.name + ' vào giỏ'); add.addEventListener('pointerdown', e => e.stopPropagation()); add.addEventListener('keydown', e => e.stopPropagation()); add.onclick = e => { e.stopPropagation(); if (basket.has(m.id)) { basket.delete(m.id); api.sfx.tap(); } else { basket.add(m.id); api.sfx.coin(); } draw(); }; cell.appendChild(add); });
    d.target(q('bk'), m => { basket.add(m.id); api.sfx.coin(); draw(); });
    function draw() {
      const items = D.market.filter(m => basket.has(m.id)), sum = items.reduce((a, m) => a + m.price, 0), have = g => items.some(m => m.g === g && !m.bad);
      q('bk').innerHTML = basketSvg(items.map(m => m.id)) + `<span class="bkhint">${items.length ? 'Giỏ có ' + items.length + ' món, thả thêm vào đây' : 'Thả nguyên liệu vào giỏ'}</span>`;
      q('sum').textContent = vnd(sum); q('mn').style.width = Math.min(100, sum / D.budget * 100) + '%'; q('mn').classList.toggle('over', sum > D.budget);
      q('pl8').innerHTML = plateSvg(['dam', 'tb', 'rau'].map(g => have(g) ? G[g] : '#f3e6d6'));
      q('gr').innerHTML = Object.entries(D.groups).map(([g, n]) => `<span class="${have(g) ? 'ok' : ''}" style="--c:${G[g]}"><i></i>${n}${have(g) ? ' ✓' : ''}</span>`).join('');
      q('bi').innerHTML = items.map(m => `<button data-rm="${m.id}" aria-label="Bỏ ${esc(m.name)} khỏi giỏ">${ic(m.id)}${esc(m.name)} ✕</button>`).join('');
      q('bi').querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { basket.delete(b.dataset.rm); api.sfx.tap(); draw(); });
      q('mk').querySelectorAll('[data-m]').forEach(t => { const on = basket.has(t.dataset.m); t.classList.toggle('in', on); const a = t.parentElement.querySelector('.lf-add'); a.classList.toggle('out', on); a.textContent = on ? '− Bỏ ra khỏi giỏ' : '+ Bỏ vào giỏ'; a.setAttribute('aria-label', (on ? 'Bỏ ' + D.market.find(x => x.id === t.dataset.m).name + ' ra khỏi giỏ' : 'Bỏ ' + D.market.find(x => x.id === t.dataset.m).name + ' vào giỏ')); });
      const miss = Object.keys(D.groups).filter(g => !have(g));
      api.coach(!items.length ? `Chọn món cho đủ Đạm, Tinh bột, Rau xanh mà không quá ${vnd(D.budget)} nhé!` : sum > D.budget ? 'Ối, vượt ngân sách rồi! Bớt một món nhé.' : miss.length ? `Còn thiếu ${miss.map(g => D.groups[g].toLowerCase()).join(', ')}.` : 'Đĩa đủ 3 màu rồi! Bấm "Nấu thôi" nào.', sum > D.budget ? 'shock' : miss.length ? 'happy' : 'love');
    }
    draw();
    q('ck').onclick = () => {
      const items = D.market.filter(m => basket.has(m.id)), sum = items.reduce((a, m) => a + m.price, 0);
      if (!items.length) { api.oops('Giỏ còn trống trơn!', 'shock'); return; }
      tries++;
      const bad = items.find(m => m.bad), miss = Object.keys(D.groups).filter(g => !items.some(m => m.g === g && !m.bad));
      if (bad) { api.oops(bad.bad + ' Đổi món khác nhé!', 'sad', 3600); return; }
      if (miss.length) { api.oops(`Còn thiếu ${miss.map(g => D.groups[g].toLowerCase()).join(', ')}. Bữa ăn đủ chất cần cả 3 nhóm.`, 'sad', 3200); return; }
      if (sum > D.budget) { api.oops(`Vượt ngân sách ${vnd(sum - D.budget)}. Bớt một món hoặc chọn món rẻ hơn.`, 'shock', 3200); return; }
      api.yay(`Giỏ đủ chất, còn dư ${vnd(D.budget - sum)}!`); q('ck').disabled = true;
      // Cho người chơi kịp đọc thông báo trước khi sang giai đoạn sau
      api.later(1500, () => next(1 - (tries - 1) * .2, [review(tries === 1, `Đi chợ: ${items.map(m => m.name).join(', ')} (${vnd(sum)})`, 'Bữa ăn đủ chất có chất đạm, tinh bột và rau xanh. Ưu tiên đồ tươi, hạn chế đồ chế biến sẵn và nước ngọt.', 'Phải sửa ' + (tries - 1) + ' lần')]));
    };
  }

  function order(box, next) {
    // firstOk[i]: bước i đã nằm đúng vị trí ngay lần bấm "Vào bếp" đầu tiên hay chưa (dùng cho phần Nhìn lại)
    const put = Array(D.steps.length).fill(null), firstOk = []; let tries = 0, safety = 0; const d = hunt(st, api, api.dnd());
    box.innerHTML = `<div class="lf-row r2"><div class="lf-board"><div class="lf-slots" id="sl"></div></div><div><div class="lf-pool" id="pl" aria-label="Các thẻ chưa xếp"></div><div class="lf-go"><button class="btn go big" id="ck">Vào bếp</button></div></div></div><div id="ck2"></div>`;
    const q = id => box.querySelector('#' + id);
    const slots = D.steps.map((_, i) => { const s = document.createElement('div'); s.className = 'lf-slot'; s.setAttribute('aria-label', 'Bước ' + (i + 1)); s.innerHTML = `<span class="pin" aria-hidden="true">${i + 1}</span><div data-c></div>`; q('sl').appendChild(s); d.target(s, k => { const o = put.indexOf(k); if (o >= 0) put[o] = null; put[i] = k; api.sfx.tap(); draw(); }); return s; });
    d.target(q('pl'), k => { const o = put.indexOf(k); if (o >= 0) put[o] = null; draw(); });
    const pool = api.shuffle(D.steps.map((_, i) => i));
    function cardEl(i, r) { const c = document.createElement('div'); c.className = 'lf-card2'; c.style.setProperty('--r', r + 'deg'); c.setAttribute('aria-label', D.steps[i].t); c.innerHTML = `${stepIc(D.steps[i].id)}<span>${esc(D.steps[i].t)}</span>`; d.item(c, i); return c; }
    function draw() { slots.forEach((s, i) => { s.classList.remove('bad'); const c = s.querySelector('[data-c]'); c.innerHTML = ''; if (put[i] != null) c.appendChild(cardEl(put[i], 0)); }); q('pl').innerHTML = ''; pool.filter(i => !put.includes(i)).forEach((i, k) => q('pl').appendChild(cardEl(i, [-1.5, 1, -.5, 1.5, -1][k % 5]))); }
    draw();
    q('ck').onclick = () => {
      if (put.includes(null)) { api.oops('Còn bước chưa xếp lên bảng.', 'shock'); return; }
      tries++;
      const wrong = put.map((k, i) => k !== i), pos = id => put.indexOf(D.steps.findIndex(s => s.id === id));
      if (tries === 1) D.steps.forEach((_, i) => firstOk[i] = put[i] === i);
      if (!wrong.some(Boolean)) {
        api.yay('Chuẩn quy trình! Mochi vào bếp đây.'); api.coach('Xèo xèo... thơm quá!', 'love');
        q('ck2').innerHTML = `<div class="lf-scene" style="margin-top:14px">${kitchenSvg('cook')}${api.cat([60, 20, 16, 'happy'])}</div>`; q('ck').disabled = true;
        api.later(1800, () => next(1 - (tries - 1) * .25 - safety * .15, D.steps.map((s, i) => review(firstOk[i], `Bước ${i + 1}: ${s.t}`, s.why, 'Xếp sai lần đầu'))));
        return;
      }
      slots.forEach((s, i) => s.classList.toggle('bad', wrong[i]));
      let msg = 'Có bước chưa đúng thứ tự (ô viền đỏ). Thử lại nhé!';
      if (pos('nau') < pos('so_che') || pos('nau') < pos('tay')) { safety++; msg = 'Bật bếp trước khi rửa tay, sơ chế thì vừa mất vệ sinh vừa dễ bỏ quên chảo nóng. Bị trừ điểm an toàn!'; }
      else if (pos('tat') !== D.steps.length - 1) { safety++; msg = 'Tắt bếp, khóa van gas phải là việc cuối cùng, ngay khi nấu xong. Bị trừ điểm an toàn!'; }
      api.oops(msg, 'shock', 3600);
    };
  }

  function store(box, next) {
    const first = {}; let left = D.store.length; const d = hunt(st, api, api.dnd());
    box.innerHTML = `<div class="lf-scene" id="fz" style="max-width:860px;margin:0 auto">${fridgeSvg()}</div><div class="lf-floor counter" id="fl" style="margin-top:14px" aria-label="Thực phẩm cần cất"></div><div id="fp" aria-live="polite"></div>`;
    const q = id => box.querySelector('#' + id);
    const Z = { dong: [5, 9, 37, 27], mat: [5, 40, 37, 52], ke: [52, 9, 43, 83] };
    Object.entries(Z).forEach(([z, [x, y, w, h]]) => { const e = document.createElement('div'); e.className = 'lf-zone'; e.style.cssText = `left:${x}%;top:${y}%;width:${w}%;height:${h}%`; e.setAttribute('aria-label', D.zones[z]); e.innerHTML = `<div class="lf-in"></div><span>${D.zones[z]}</span>`; q('fz').appendChild(e);
      d.target(e, (it, tile) => {
        if (it.z === z) { if (first[it.id] === undefined) first[it.id] = true; tile.remove(); e.querySelector('.lf-in').insertAdjacentHTML('beforeend', ic(it.id)); api.sfx.good(); q('fp').innerHTML = `<div class="lf-pop"><svg class="pi" viewBox="0 0 64 64" aria-hidden="true">${ICON[it.id]}</svg><div><b>${esc(it.name)} → ${D.zones[z]}</b><p>${esc(it.why)}</p></div></div>`; api.coach(left - 1 ? `Đúng rồi! Còn ${left - 1} món nữa.` : 'Gọn gàng hết rồi!', 'love'); if (--left === 0) done(); }
        else { first[it.id] = false; api.oops(`${it.name} không hợp với ${D.zones[z].toLowerCase()}. Thử chỗ khác nhé!`, 'shock', 2600); }
      }); });
    api.shuffle(D.store).forEach((it, k) => { const t = document.createElement('div'); t.className = 'lf-it'; t.style.setProperty('--r', [-2, 1.5, -1, 2, -1.5, 1, 0][k % 7] + 'deg'); t.innerHTML = card(it.id, esc(it.name), '', '#fff8ec'); q('fl').appendChild(t); d.item(t, it); });
    function done() { const ok = D.store.filter(it => first[it.id]).length; api.yay('Tủ lạnh gọn gàng!'); api.later(1000, () => next(ok / D.store.length, D.store.map(it => review(first[it.id], `${it.name}: ${D.zones[it.z]}`, it.why, 'Nhầm lần đầu')))); }
  }

  function stepIc(id) {
    const S = {
      tay: `<rect x="4" y="4" width="56" height="56" rx="14" fill="#dceefb" ${K}/><path d="M20 46c-4-6-4-14 2-18l12-6c4-2 8 4 4 7l-6 4 12-2c4 0 5 6 0 7l-10 2h10c4 0 4 6 0 6l-12 2c-6 2-10 1-12-2z" fill="#ffd9c2" ${K}/><g fill="#fff" ${K}><circle cx="46" cy="16" r="5"/><circle cx="53" cy="26" r="3.4"/><circle cx="38" cy="12" r="3"/></g>`,
      so_che: `<rect x="4" y="4" width="56" height="56" rx="14" fill="#dcf2da" ${K}/><rect x="10" y="32" width="40" height="18" rx="6" fill="#e3c08f" ${K}/><path d="M20 32c0-8 6-14 12-14 0 8-6 14-12 14z" fill="#6cc18a" ${K}/><path d="M38 14l14 14-4 4-14-14z" fill="#dfe6ec" ${K}/>`,
      nau: `<rect x="4" y="4" width="56" height="56" rx="14" fill="#ffe0d6" ${K}/><path d="M10 34h32a16 12 0 0 1-32 0z" fill="#8a837c" ${K}/><path d="M42 34h12" stroke="${L0}" stroke-width="4" stroke-linecap="round"/><path d="M20 56c0-4 4-4 4-8 2 4 6 4 6 8z" fill="#ff9f4d" ${K}/><path d="M20 26c-3-4 3-6 0-10M28 26c-3-4 3-6 0-10" stroke="#e59a4a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
      nem: `<rect x="4" y="4" width="56" height="56" rx="14" fill="#fff0c2" ${K}/><ellipse cx="32" cy="42" rx="22" ry="9" fill="#fff" ${K}/><path d="M18 40c4-6 10-8 14-4 6-6 12-2 14 4" fill="#6cc18a" ${K}/><circle cx="28" cy="36" r="4" fill="#f6c1b0" ${K}/><path d="M44 12l-4 12M50 14l-6 10" stroke="${L0}" stroke-width="3" stroke-linecap="round"/>`,
      tat: `<rect x="4" y="4" width="56" height="56" rx="14" fill="#efe4f7" ${K}/><circle cx="32" cy="34" r="16" fill="#fff" ${K}/><rect x="29" y="18" width="6" height="16" rx="3" fill="#d9604a" ${K}/><path d="M24 52h16" stroke="${L0}" stroke-width="3" stroke-linecap="round"/><path d="M14 22l-4-4M50 22l4-4" stroke="#7a3fb0" stroke-width="3" stroke-linecap="round"/>`,
    };
    return `<svg viewBox="0 0 64 64" aria-hidden="true">${S[id]}</svg>`;
  }
  function basketSvg(ids) {
    const spots = [[78, 50], [112, 42], [146, 50], [94, 30], [130, 28], [60, 38], [164, 38], [112, 18]];
    return `<svg class="bsk" viewBox="0 0 224 150" aria-hidden="true"><path d="M58 70c0-46 108-46 108 0" fill="none" stroke="${L0}" stroke-width="10" stroke-linecap="round"/><path d="M58 70c0-46 108-46 108 0" fill="none" stroke="#c98952" stroke-width="5" stroke-linecap="round"/>
      ${ids.slice(0, 8).map((id, k) => `<g transform="translate(${spots[k][0] - 22} ${spots[k][1] - 4}) scale(.7)">${ICON[id]}</g>`).join('')}
      <path d="M22 70h180l-18 70H40z" fill="#e3b47f" ${K3}/><path d="M16 64h192v12H16z" fill="#c98952" ${K3}/>${[0, 1, 2, 3].map(r => `<path d="M${30 + r * 3} ${88 + r * 13}h${164 - r * 6}" stroke="#c98952" stroke-width="3"/>`).join('')}${[0, 1, 2, 3, 4, 5, 6].map(c => `<path d="M${50 + c * 22} 76l${-2 + c * .6} 62" stroke="#c98952" stroke-width="3"/>`).join('')}</svg>`;
  }
  function plateSvg(cols) {
    const arc = (a0, a1) => { const p = a => [50 + 40 * Math.cos(a), 50 + 40 * Math.sin(a)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M50 50L${x0.toFixed(1)} ${y0.toFixed(1)}A40 40 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z`; };
    const t = Math.PI * 2 / 3, o = -Math.PI / 2;
    return `<circle cx="50" cy="50" r="48" fill="#fff" ${K}/>${cols.map((c, i) => `<path d="${arc(o + i * t, o + (i + 1) * t)}" fill="${c}" ${K}/>`).join('')}<circle cx="50" cy="50" r="40" fill="none" ${K}/>`;
  }
  // Cảnh bếp 800×360: intro (vừa đi chợ về), cook (đang nấu), meal (bữa ăn đã xong)
  function kitchenSvg(mode) {
    const cook = mode === 'cook', meal = mode === 'meal';
    const tiles = Array.from({ length: 9 }, (_, i) => Array.from({ length: 3 }, (_, j) => `<rect x="${250 + i * 34}" y="${110 + j * 30}" width="32" height="28" rx="3" fill="${(i + j) % 2 ? '#e8f6f2' : '#d6efe9'}"/>`).join('')).join('');
    return `<svg viewBox="0 0 800 360" role="img" aria-label="${cook ? 'Mochi đang nấu ăn trên bếp' : meal ? 'Bữa trưa tự nấu đủ chất của Mochi' : 'Góc bếp phòng trọ, Mochi vừa đi chợ về'}">
      <rect width="800" height="360" fill="#ffe7d4"/><g opacity=".35">${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 40}" width="18" height="250" fill="#f9cdb4"/>`).join('')}</g>
      <rect y="250" width="800" height="110" fill="#d9a66b"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 100} 250l-26 110" stroke="#c48f5f" stroke-width="3"/>`).join('')}
      <rect x="40" y="30" width="170" height="130" rx="16" fill="#bfe6ff" ${K3}/><path d="M125 30v130M40 95h170" ${K3}/><path d="M56 52c20-8 40 4 60-4" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
      <path d="M30 24h190" stroke="${L0}" stroke-width="5" stroke-linecap="round"/><path d="M34 26c10 40 20 50 30 60l6-60zM216 26c-10 40-20 50-30 60l-6-60z" fill="#f4a4b0" ${K}/>
      <rect x="150" y="160" width="40" height="14" rx="4" fill="#e98a6a" ${K}/><circle cx="162" cy="148" r="12" fill="#6cc18a" ${K}/><circle cx="178" cy="146" r="13" fill="#7fcf98" ${K}/>
      ${tiles}<rect x="248" y="108" width="310" height="96" fill="none" ${K3}/>
      <path d="M270 40h270" stroke="${L0}" stroke-width="5" stroke-linecap="round"/>
      <path d="M300 40v14" ${K}/><rect x="293" y="54" width="14" height="30" rx="5" fill="#d9604a" ${K}/><path d="M360 40v14" ${K}/><path d="M344 72a16 14 0 0 0 32 0z" fill="#8a837c" ${K}/><path d="M360 54v18" ${K}/><path d="M420 40v14" ${K}/><rect x="413" y="54" width="14" height="30" rx="5" fill="#6fb9ad" ${K}/><path d="M480 40v14" ${K}/><path d="M464 72a16 14 0 0 0 32 0z" fill="#8a837c" ${K}/><path d="M480 54v18" ${K}/>
      <rect x="230" y="200" width="380" height="20" rx="6" fill="#f2d2b0" ${K3}/><rect x="240" y="220" width="360" height="104" fill="#9cc5a1" ${K3}/><path d="M360 220v104M480 220v104" ${K3}/><circle cx="348" cy="270" r="5" fill="${L0}"/><circle cx="372" cy="270" r="5" fill="${L0}"/><circle cx="492" cy="270" r="5" fill="${L0}"/>
      <rect x="380" y="186" width="130" height="16" rx="5" fill="#6b625b" ${K}/><circle cx="410" cy="194" r="6" fill="${cook ? '#ff9f4d' : '#9a918a'}" ${K}/><circle cx="480" cy="194" r="6" fill="#9a918a" ${K}/>
      ${cook ? `<path class="lf-flame" d="M396 186c4-10 8-6 10-14 4 8 10 6 12 14z" fill="#ff9f4d" ${K}/>` : ''}
      ${meal ? '' : `<path d="M384 182c0-22 80-22 80 0z" fill="#8a837c" ${K3}/><path d="M464 176h40" stroke="${L0}" stroke-width="8" stroke-linecap="round"/>`}
      ${cook ? `<g class="lf-steam"><path d="M404 150c-8-10 8-14 0-26M424 146c-8-10 8-14 0-26M444 150c-8-10 8-14 0-26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>` : ''}
      <rect x="640" y="70" width="130" height="254" rx="14" fill="#dff1fb" ${K3}/><path d="M640 150h130" ${K3}/><path d="M754 96v30M754 170v50" stroke="${L0}" stroke-width="6" stroke-linecap="round"/><circle cx="676" cy="110" r="10" fill="#ffd256" ${K}/><rect x="696" y="100" width="22" height="16" rx="3" fill="#f4a4b0" ${K}/>
      ${mode === 'intro' ? `<g transform="translate(250 130)"><path d="M0 50h70l-8 50H8z" fill="#e3b47f" ${K3}/><path d="M12 50c0-26 46-26 46 0" fill="none" stroke="${L0}" stroke-width="5"/><g transform="translate(2 10) scale(.7)">${ICON.rau_cai}</g><g transform="translate(30 16) scale(.6)">${ICON.ca_chua}</g></g>` : ''}
      ${meal ? `<g><ellipse cx="450" cy="190" rx="70" ry="16" fill="#fff" ${K3}/><path d="M406 186c10-14 26-16 36-6 12-12 30-8 40 6z" fill="#6cc18a" ${K}/><path d="M420 178c8-6 18-6 22 0" fill="#f6c1b0" ${K}/><ellipse cx="344" cy="188" rx="32" ry="12" fill="#fff" ${K}/><path d="M318 186c4-14 48-14 52 0z" fill="#fff" ${K}/><path d="M548 196h40" stroke="${L0}" stroke-width="4" stroke-linecap="round"/></g>` : ''}
    </svg>`;
  }
  function fridgeSvg() {
    return `<svg viewBox="0 0 800 420" role="img" aria-label="Tủ lạnh mở cửa với ngăn đông, ngăn mát và kệ bếp bên cạnh"><rect width="800" height="420" fill="#ffe7d4"/><rect y="380" width="800" height="40" fill="#d9a66b"/>
      <rect x="20" y="20" width="330" height="380" rx="24" fill="#dff1fb" ${K3}/>
      <rect x="40" y="36" width="290" height="114" rx="14" fill="#c3e4f7" ${K3}/>${[0, 1, 2, 3, 4].map(i => `<path d="M${60 + i * 60} 50l6 8-6 8 6 8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>`).join('')}<path d="M40 128h290" stroke="#9fcdea" stroke-width="4"/>
      <rect x="40" y="166" width="290" height="216" rx="14" fill="#f4fbff" ${K3}/><path d="M52 250h266M52 320h266" stroke="#b8dbef" stroke-width="5" stroke-linecap="round"/><circle cx="185" cy="182" r="8" fill="#fff6b0" ${K}/><path d="M185 190l-50 60h100z" fill="#fff6b0" opacity=".45"/>
      <rect x="350" y="20" width="30" height="380" rx="8" fill="#cbe6f6" ${K3}/><path d="M362 60v60M362 200v80" stroke="${L0}" stroke-width="6" stroke-linecap="round"/>
      <rect x="410" y="20" width="370" height="370" rx="16" fill="#f2d2b0" ${K3}/><rect x="410" y="20" width="370" height="26" rx="10" fill="#c98952" ${K3}/>
      <path d="M422 146h346M422 270h346" stroke="${L0}" stroke-width="8" stroke-linecap="round"/><path d="M422 146h346M422 270h346" stroke="#c98952" stroke-width="4" stroke-linecap="round"/>
      <rect x="440" y="88" width="46" height="58" rx="8" fill="#fff8ec" ${K}/><rect x="444" y="80" width="38" height="10" rx="3" fill="#d9604a" ${K}/><rect x="700" y="206" width="40" height="64" rx="8" fill="#e3c08f" ${K}/><path d="M640 330c0-20 60-20 60 0v40h-60z" fill="#e3b47f" ${K}/></svg>`;
  }
};

// =====================================================================================
// BÀI 7 · CỨU LẤY CĂN PHÒNG CỦA MOCHI
// =====================================================================================
window.GAMES.don_phong = (st, api) => {
  const D = window.LIFE.don_phong, esc = api.esc;
  const HIC = { o_cam: `<rect x="10" y="22" width="44" height="22" rx="6" fill="#fff" ${K}/><g fill="${L0}"><circle cx="22" cy="33" r="3"/><circle cx="32" cy="33" r="3"/><circle cx="42" cy="33" r="3"/></g><path d="M8 52c10-6 38-6 48 0" stroke="#4fb3ea" stroke-width="5" stroke-linecap="round" fill="none"/>`, ban_ui: `<path d="M10 44l8-24h32l8 24z" fill="#e8624e" ${K}/><path d="M22 20c0-8 22-8 22 0" fill="none" ${K}/><path d="M16 14c-3-6 3-8 0-12M26 12c-3-6 3-8 0-12" stroke="#ff9f4d" stroke-width="3" fill="none" stroke-linecap="round"/>`, hop_com: `<rect x="10" y="24" width="44" height="26" rx="6" fill="#fff" ${K}/><g fill="#8fbf7a"><circle cx="22" cy="34" r="6"/><circle cx="38" cy="36" r="7"/></g><g fill="${L0}"><circle cx="48" cy="20" r="2.4"/><circle cx="54" cy="26" r="2.4"/><circle cx="44" cy="16" r="2.4"/></g>`, dao: `<path d="M6 40l32-12 4 6-32 12z" fill="#dfe6ec" ${K}/><rect x="40" y="26" width="18" height="10" rx="3" fill="#7a4b2a" ${K} transform="rotate(-20 49 31)"/><path d="M4 52h56" stroke="${L0}" stroke-width="4" stroke-dasharray="6 6"/>` };
  lesson(st, api, {
    title: 'Ối, phòng bừa quá!', story: D.story, lesson: D.lesson, reward: { xp: 120, items: ['cay_nho', 'den_hoc'] },
    scene: () => roomSvg({ messy: true }) + api.cat([60, 56, 14, 'shock']),
    final: () => roomSvg({ messy: false }) + api.cat([58, 58, 14, 'love']) + [[12, 20], [46, 14], [70, 30], [88, 60], [30, 62], [62, 74]].map(([x, y], i) => sparkle(x, y, i * .25)).join(''),
    phases: [
      { ic: 'nguy', name: 'Xử lý nguy cơ', short: `Tìm 4 mối nguy trong ${D.seconds} giây`, hint: `Soi thật kỹ căn phòng và bấm vào 4 chỗ có thể gây tai nạn. Có ${D.seconds} giây!`, play: hazards },
      { ic: 'rac', name: 'Phân loại rác & giặt giũ', short: 'Đúng thùng, đúng giỏ, đúng kệ', hint: 'Nhặt từng món trên sàn bỏ vào đúng nơi. Chạm món rồi chạm thùng, hoặc kéo thả.', play: sorting },
      { ic: 'ban', name: 'Sắp xếp góc học tập', short: 'Mỗi đồ vật một chỗ', hint: 'Đặt từng món về đúng chỗ. Căn phòng sẽ sáng dần lên!', play: arrange },
    ],
  });

  function hazards(box, next) {
    const found = new Set(); let wrong = 0, t = D.seconds, paused = false, over = false;
    box.innerHTML = `<div class="lf-hud"><div class="lf-found" role="group" aria-label="Mối nguy đã tìm">${D.hazards.map(h => `<i data-f="${h.id}"></i>`).join('')}</div><div class="lf-clock"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="28" r="20" fill="#fff" ${K3}/><circle id="hring" cx="26" cy="28" r="15" fill="none" stroke="#e59a4a" stroke-width="8" stroke-dasharray="94.2" stroke-dashoffset="0" transform="rotate(-90 26 28)"/><path d="M10 10l7 5M42 10l-7 5" ${K3}/><path d="M26 28v-9" ${K3}/></svg><span>Còn <b id="hs">${t}</b> giây</span></div></div>
      <div class="lf-scene" id="rm">${roomSvg({ messy: true, hazards: true })}</div><div id="hp" aria-live="polite"></div>`;
    const q = id => box.querySelector('#' + id);
    const add = (x, isH) => { const b = document.createElement('button'); const [l, tp, w, h] = x.hit; b.className = 'lf-hit'; b.style.cssText = `left:${l}%;top:${tp}%;width:${w}%;height:${h}%`; b.setAttribute('aria-label', x.label || x.name); b.onclick = () => click(x, isH, b); q('rm').appendChild(b); return b; };
    const hb = {}; api.shuffle([...D.hazards.map(h => [h, true]), ...D.safe.map(s => [s, false])]).forEach(([x, isH]) => { const b = add(x, isH); if (isH) hb[x.id] = b; });
    function click(x, isH, b) {
      if (over) return;
      if (!isH) { wrong++; b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); api.sfx.bad(); q('hp').innerHTML = `<div class="lf-pop warn solo"><div><b>${esc(x.name)}: chỗ này an toàn.</b><p>Tìm chỗ có điện, đồ nóng, đồ sắc hoặc đồ ăn hỏng.</p></div></div>`; api.coach('Chỗ đó ổn mà! Soi chỗ khác nhé.', 'happy'); return; }
      if (found.has(x.id)) return;
      found.add(x.id); b.classList.add('found'); b.setAttribute('aria-label', (x.label || x.name) + ', đã xử lý'); api.sfx.good();
      const slot = box.querySelector(`[data-f="${x.id}"]`); slot.classList.add('on'); slot.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true">${HIC[x.id]}</svg>`;
      paused = true; api.coach(found.size < D.hazards.length ? `Tìm thấy ${found.size}/${D.hazards.length}! Đọc cách xử lý rồi tìm tiếp nhé.` : 'Tìm đủ 4 mối nguy rồi, giỏi quá!', 'love');
      q('hp').innerHTML = `<div class="lf-pop"><svg class="pi" viewBox="0 0 64 64" aria-hidden="true">${HIC[x.id]}</svg><div><b>${esc(x.name)}</b><p><span class="lab">Nguy cơ</span>${esc(x.risk)}</p><p><span class="lab g">Cách xử lý</span>${esc(x.fix)}</p><div class="lf-go" style="margin-top:8px"><button class="btn go" id="hok">${found.size === D.hazards.length ? 'Tiếp tục' : 'Đã hiểu, tìm tiếp'}</button></div></div></div>`;
      q('hok').focus(); q('hok').onclick = () => { paused = false; q('hp').innerHTML = ''; if (found.size === D.hazards.length) finish(); };
    }
    const timer = api.every(1000, () => { if (paused || over) return; t--; q('hs').textContent = t; q('hring').setAttribute('stroke-dashoffset', (94.2 * (1 - t / D.seconds)).toFixed(1)); if (t === 10) api.coach('Còn 10 giây!', 'shock'); if (t <= 0) finish(); });
    function finish() {
      if (over) return; over = true; clearInterval(timer);
      const miss = D.hazards.filter(h => !found.has(h.id)); miss.forEach(h => hb[h.id].classList.add('missed'));
      q('hp').innerHTML = (miss.length ? `<div class="lf-pop warn solo"><div><b>Hết giờ! Còn ${miss.length} mối nguy chưa thấy (viền đỏ):</b>${miss.map(h => `<p><b>${esc(h.name)}.</b> ${esc(h.risk)} ${esc(h.fix)}</p>`).join('')}</div></div>` : '') + `<div class="lf-go"><button class="btn go big" id="hnx">Sang giai đoạn 2</button></div>`;
      q('hnx').focus();
      q('hnx').onclick = () => next(found.size / D.hazards.length - wrong * .05, D.hazards.map(h => review(found.has(h.id), `Phát hiện: ${h.name}`, `${h.risk} ${h.fix}`, 'Bỏ sót')));
    }
  }

  function sorting(box, next) {
    const first = {}; let left = D.sort.length; const d = hunt(st, api, api.dnd());
    const BIN = { huu_co: '#3f7f58', tai_che: '#2b6ea9', giat: '#6b4a3f', ke: '#8f5a00' };
    box.innerHTML = `<div class="lf-floor rug" id="fl" aria-label="Đồ trên sàn"></div><div class="lf-bins" id="bn"></div><div id="sp" aria-live="polite"></div><p class="small muted" style="margin-top:10px">Ở TP.HCM, rác sinh hoạt được phân loại tại nguồn; làm theo hướng dẫn của tổ dân phố nơi bạn ở.</p>`;
    const q = id => box.querySelector('#' + id);
    Object.entries(D.bins).forEach(([b, n]) => { const e = document.createElement('div'); e.className = 'lf-bin'; e.style.setProperty('--c', BIN[b]); e.setAttribute('aria-label', n); e.innerHTML = `${binSvg(b)}<span>${n}</span><div class="lf-in"></div>`; q('bn').appendChild(e);
      d.target(e, (it, tile) => {
        if (it.b === b) { if (first[it.id] === undefined) first[it.id] = true; tile.remove(); e.querySelector('.lf-in').insertAdjacentHTML('beforeend', ic(it.id)); api.sfx.good(); q('sp').innerHTML = `<div class="lf-pop"><svg class="pi" viewBox="0 0 64 64" aria-hidden="true">${ICON[it.id]}</svg><div><b>${esc(it.name)} → ${n}</b><p>${esc(it.why)}</p></div></div>`; api.coach(left - 1 ? `Chuẩn! Còn ${left - 1} món trên sàn.` : 'Sàn nhà sạch bong!', 'love'); if (--left === 0) done(); }
        else { first[it.id] = false; api.oops(`${it.name} không thuộc ${n.toLowerCase()}. Thử chỗ khác nhé!`, 'shock', 2600); }
      }); });
    api.shuffle(D.sort).forEach((it, k) => { const t = document.createElement('div'); t.className = 'lf-it'; t.style.setProperty('--r', [-4, 3, -2, 5, -3, 2, -5, 4, -1, 3][k % 10] + 'deg'); t.style.setProperty('--y', [0, 8, -4, 6, 0, -6, 4, -2, 8, 0][k % 10] + 'px'); t.innerHTML = card(it.id, esc(it.name), '', '#fff8ec'); q('fl').appendChild(t); d.item(t, it); });
    function done() { const ok = D.sort.filter(it => first[it.id]).length; api.yay('Sàn nhà sạch bong!'); api.later(1000, () => next(ok / D.sort.length, D.sort.map(it => review(first[it.id], `${it.name}: ${D.bins[it.b]}`, it.why, 'Nhầm lần đầu')))); }
  }

  function arrange(box, next) {
    const first = {}; let left = D.arrange.length; const d = hunt(st, api, api.dnd());
    const SP = { ke_sach: [5, 6, 32, 30], moc_ao: [73, 4, 24, 44], ban_hoc: [32, 40, 30, 24], ong_but: [10, 46, 15, 24], hop_day: [63, 40, 14, 24] };
    box.innerHTML = `<div class="lf-scene dim" id="dk" style="max-width:880px;margin:0 auto">${deskSvg(false)}</div><div class="lf-floor" id="fl" style="margin-top:14px" aria-label="Đồ cần sắp xếp"></div><div id="ap" aria-live="polite"></div>`;
    const q = id => box.querySelector('#' + id);
    Object.entries(SP).forEach(([s, [x, y, w, h]]) => { const e = document.createElement('div'); e.className = 'lf-zone'; e.style.cssText = `left:${x}%;top:${y}%;width:${w}%;height:${h}%`; e.setAttribute('aria-label', D.spots[s]); e.innerHTML = `<div class="lf-in"></div><span>${D.spots[s]}</span>`; q('dk').appendChild(e);
      d.target(e, (it, tile) => {
        if (it.s === s) { if (first[it.id] === undefined) first[it.id] = true; tile.remove(); e.querySelector('.lf-in').insertAdjacentHTML('beforeend', ic(it.id)); api.sfx.good(); left--; const k = 1 - left / D.arrange.length; q('dk').querySelector('svg').style.filter = `brightness(${.6 + .4 * k}) saturate(${.65 + .35 * k})`; q('ap').innerHTML = `<div class="lf-pop"><svg class="pi" viewBox="0 0 64 64" aria-hidden="true">${ICON[it.id]}</svg><div><b>${esc(it.name)} → ${D.spots[s]}</b><p>${esc(it.why)}</p></div></div>`; api.coach(left ? `Sáng hơn rồi! Còn ${left} món.` : 'Góc học tập sáng bừng!', 'love'); if (left === 0) done(); }
        else { first[it.id] = false; api.oops(`${it.name} để ở ${D.spots[s].toLowerCase()} chưa hợp lý. Thử chỗ khác nhé!`, 'shock', 2600); }
      }); });
    api.shuffle(D.arrange).forEach((it, k) => { const t = document.createElement('div'); t.className = 'lf-it'; t.style.setProperty('--r', [-3, 2, -1, 3, -2][k % 5] + 'deg'); t.innerHTML = card(it.id, esc(it.name), '', '#fff3e0'); q('fl').appendChild(t); d.item(t, it); });
    function done() { const ok = D.arrange.filter(it => first[it.id]).length; const sv = q('dk').querySelector('svg'); sv.outerHTML = deskSvg(true); q('dk').classList.remove('dim'); q('dk').insertAdjacentHTML('beforeend', [[20, 20], [50, 30], [82, 18], [40, 72]].map(([x, y], i) => sparkle(x, y, i * .3)).join('')); api.yay('Góc học tập sáng bừng!'); api.later(1500, () => next(ok / D.arrange.length, D.arrange.map(it => review(first[it.id], `${it.name}: ${D.spots[it.s]}`, it.why, 'Nhầm lần đầu')))); }
  }

  // Tranh căn phòng 800×450 (vùng bấm theo % ở life-data.js). messy: đồ vứt lung tung; hazards: 4 mối nguy.
  function roomSvg(o) {
    const h = o.hazards, m = o.messy;
    return `<svg viewBox="0 0 800 450" role="img" aria-label="${m ? 'Căn phòng trọ bừa bộn của Mochi' : 'Căn phòng trọ sạch sẽ, sáng sủa'}">
      <rect width="800" height="330" fill="#ffe0cc"/><g opacity=".5">${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 40}" y="0" width="20" height="300" fill="#f9c9b0"/>`).join('')}</g>
      <rect y="280" width="800" height="50" fill="#f0a98f"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${8 + i * 80}" y="288" width="64" height="34" rx="6" fill="none" stroke="#d98a70" stroke-width="3"/>`).join('')}<path d="M0 280h800" stroke="#fff3e6" stroke-width="6"/>
      <rect y="330" width="800" height="120" fill="#d9a66b"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 100} 330l-30 120" stroke="#c48f5f" stroke-width="3"/>`).join('')}<path d="M0 390h800" stroke="#c48f5f" stroke-width="2" opacity=".6"/>
      <path d="M430 28c0-20 120-20 120 0v122H430z" fill="#bfe6ff" ${K3}/><path d="M490 10v140M430 84h120" ${K3}/><path d="M442 46c18-8 36 4 52-4" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><rect x="420" y="148" width="140" height="10" rx="4" fill="#fff8ec" ${K}/>
      <circle cx="590" cy="60" r="22" fill="#fff8ec" ${K3}/><path d="M590 60V46M590 60l10 6" ${K3}/>
      <rect x="250" y="40" width="60" height="78" rx="6" fill="#fff8ec" ${K3}/><path d="M258 104l14-24 10 14 8-10 12 20z" fill="#6cc18a" ${K}/><circle cx="292" cy="62" r="8" fill="#ffd256" ${K}/>
      <rect x="690" y="40" width="100" height="160" rx="8" fill="#e3b47f" ${K3}/><path d="M690 92h100M690 146h100" ${K3}/>
      <rect x="700" y="56" width="12" height="36" fill="#e8624e" ${K}/><rect x="714" y="60" width="12" height="32" fill="#8fb8de" ${K}/><rect x="728" y="54" width="12" height="38" fill="#9cc9a8" ${K}/><rect x="742" y="64" width="12" height="28" fill="#ffd256" ${K}/><rect x="704" y="110" width="40" height="36" rx="5" fill="#fff8ec" ${K}/><circle cx="770" cy="132" r="12" fill="#f4a4b0" ${K}/><rect x="700" y="160" width="80" height="40" rx="5" fill="#fff8ec" ${K}/>
      <rect x="0" y="200" width="222" height="130" fill="#9cc5a1" ${K3}/><rect x="0" y="190" width="226" height="14" rx="4" fill="#f2d2b0" ${K3}/><path d="M111 204v126" ${K3}/><rect x="20" y="220" width="76" height="96" rx="6" fill="none" stroke="#7fae86" stroke-width="3"/><rect x="126" y="220" width="76" height="96" rx="6" fill="none" stroke="#7fae86" stroke-width="3"/><circle cx="98" cy="266" r="5" fill="${L0}"/><circle cx="124" cy="266" r="5" fill="${L0}"/>
      <rect x="20" y="176" width="72" height="14" rx="4" fill="#6b625b" ${K}/><path d="M28 176c0-18 56-18 56 0z" fill="#8a837c" ${K}/><rect x="120" y="164" width="22" height="26" rx="5" fill="#ffd256" ${K}/>
      ${h ? `<g><rect x="168" y="186" width="54" height="10" rx="2" fill="#dfe6ec" ${K} transform="rotate(-10 196 190)"/><rect x="214" y="184" width="32" height="12" rx="3" fill="#7a4b2a" ${K} transform="rotate(-10 196 190)"/></g>` : ''}
      <rect x="290" y="226" width="190" height="14" rx="4" fill="#c98b5a" ${K3}/><path d="M302 240v90M468 240v90" stroke="${L0}" stroke-width="9"/><rect x="380" y="240" width="80" height="52" rx="5" fill="#d8a172" ${K3}/><circle cx="420" cy="266" r="4" fill="${L0}"/>
      <rect x="300" y="178" width="64" height="48" rx="5" fill="#cfe3f4" ${K3}/><rect x="306" y="184" width="52" height="34" rx="3" fill="#8fb8de"/><path d="M294 226h76" stroke="${L0}" stroke-width="5"/>
      ${m ? `<g><rect x="410" y="210" width="30" height="16" rx="3" fill="#e8624e" ${K} transform="rotate(-12 425 218)"/><rect x="414" y="196" width="28" height="14" rx="3" fill="#9cc9a8" ${K} transform="rotate(8 428 203)"/></g>` : `<g><path d="M446 226v-32l18-14" fill="none" stroke="${L0}" stroke-width="4"/><path d="M454 176l28 10-8 14-28-8z" fill="#5fa7d9" ${K}/><path d="M470 198l26 28" stroke="#fff3a0" stroke-width="14" opacity=".5"/></g>`}
      ${h ? `<g><rect x="356" y="204" width="46" height="22" rx="4" fill="#fff" ${K}/><circle cx="368" cy="212" r="5" fill="#8fbf7a"/><circle cx="388" cy="214" r="6" fill="#8fbf7a"/><circle cx="378" cy="208" r="3" fill="#6f9e5c"/>${[[410, 222], [418, 218], [426, 224], [404, 228], [432, 220]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.8" fill="${L0}"/>`).join('')}</g>` : ''}
      ${h ? `<g><ellipse cx="370" cy="410" rx="74" ry="16" fill="#9fd4f4" opacity=".9"/><ellipse cx="350" cy="406" rx="20" ry="4" fill="#fff" opacity=".7"/><rect x="306" y="366" width="20" height="26" rx="3" fill="#cfe9f7" ${K} transform="rotate(70 316 378)"/><rect x="340" y="398" width="66" height="14" rx="4" fill="#fff" ${K}/><circle cx="356" cy="405" r="3" fill="${L0}"/><circle cx="372" cy="405" r="3" fill="${L0}"/><circle cx="388" cy="405" r="3" fill="${L0}"/><path d="M406 405c30 0 30-60 60-80" fill="none" stroke="${L0}" stroke-width="3"/></g>` : ''}
      <rect x="504" y="296" width="40" height="34" rx="4" fill="#e98a6a" ${K}/><circle cx="514" cy="282" r="14" fill="#6cc18a" ${K}/><circle cx="534" cy="278" r="15" fill="#7fcf98" ${K}/><circle cx="524" cy="262" r="12" fill="#8ed9a6" ${K}/>
      ${m ? '' : `<g><rect x="244" y="300" width="30" height="30" rx="4" fill="#f4a4b0" ${K}/><circle cx="252" cy="290" r="9" fill="#6cc18a" ${K}/><circle cx="266" cy="288" r="10" fill="#7fcf98" ${K}/></g>`}
      <ellipse cx="520" cy="392" rx="60" ry="18" fill="#f4a4b0" ${K3}/><ellipse cx="520" cy="388" rx="42" ry="10" fill="#ffd0d8"/>
      <path d="M570 256h120" stroke="${L0}" stroke-width="11" stroke-linecap="round"/><path d="M575 256h110" stroke="#8fb8de" stroke-width="6" stroke-linecap="round"/><path d="M600 262l40 68M660 262l-40 68" stroke="${L0}" stroke-width="5"/>
      ${h ? `<g><path d="M598 252l6-20h38l8 20z" fill="#e8624e" ${K}/><path d="M612 232c0-8 22-8 22 0" fill="none" ${K}/><path d="M650 246c40 0 40 40 46 44" fill="none" stroke="${L0}" stroke-width="3"/><rect x="692" y="286" width="16" height="22" rx="3" fill="#fff" ${K}/><path d="M594 226c-4-8 4-10 0-18M606 222c-4-8 4-10 0-18" stroke="#ff9f4d" stroke-width="3" fill="none" stroke-linecap="round"/></g>` : ''}
      ${m ? `<g><path d="M110 352l44-10 22 20-34 16z" fill="#8fb8de" ${K}/><path d="M604 384l36-14 16 18-36 12z" fill="#f4a4b0" ${K}/><g transform="translate(222 360) rotate(30) scale(.6)">${ICON.chai_nhua}</g><path d="M662 412l44-10 10 16-44 10z" fill="#e8c48f" ${K}/><g transform="translate(140 396) scale(.6)">${ICON.vo_rau}</g><g transform="translate(560 410) scale(.5) rotate(-20)">${ICON.lon}</g></g>` : ''}
    </svg>`;
  }
  function binSvg(b) {
    if (b === 'giat') return `<svg viewBox="0 0 100 96" aria-hidden="true"><path d="M14 30h72l-8 60H22z" fill="#f2d2b0" ${K3}/>${[42, 56, 70, 82].map(y => `<path d="M${16 + (y - 30) * .12} ${y}h${68 - (y - 30) * .24}" stroke="#d8ab6c" stroke-width="3"/>`).join('')}<path d="M10 26h80" stroke="${L0}" stroke-width="6" stroke-linecap="round"/><path d="M34 26c0-14 32-14 32 0" fill="none" ${K3}/><path d="M30 30c6 10 20 10 26 0" fill="#8fb8de" ${K}/></svg>`;
    if (b === 'ke') return `<svg viewBox="0 0 100 96" aria-hidden="true"><rect x="14" y="10" width="72" height="80" rx="6" fill="#e3b47f" ${K3}/><path d="M14 50h72" ${K3}/><rect x="22" y="22" width="10" height="28" fill="#e8624e" ${K}/><rect x="34" y="26" width="10" height="24" fill="#8fb8de" ${K}/><rect x="58" y="58" width="20" height="16" rx="3" fill="#fff8ec" ${K}/><circle cx="34" cy="68" r="6" fill="#ffd256" ${K}/></svg>`;
    const c = b === 'huu_co' ? ['#7fb77e', '#5e9c63'] : ['#5fa7d9', '#3f8cc4'];
    return `<svg viewBox="0 0 100 96" aria-hidden="true"><path d="M20 24h60l-6 66H26z" fill="${c[0]}" ${K3}/><path d="M34 34v46M50 34v46M66 34v46" stroke="${c[1]}" stroke-width="4" stroke-linecap="round"/><rect x="14" y="14" width="72" height="12" rx="5" fill="${c[1]}" ${K3}/><rect x="40" y="6" width="20" height="10" rx="4" fill="${c[1]}" ${K}/>${b === 'tai_che' ? `<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M38 62l8-12 8 12M62 66H46"/></g>` : `<path d="M50 70c-10-3-10-16 0-20 10 4 10 17 0 20zM50 50v-6" fill="#fff" stroke="#fff" stroke-width="2"/>`}</svg>`;
  }
  function deskSvg(lit) {
    return `<svg viewBox="0 0 800 450" role="img" aria-label="${lit ? 'Góc học tập gọn gàng, đèn bàn sáng' : 'Góc học tập của Mochi'}"><rect width="800" height="450" fill="#ffe0cc"/><g opacity=".5">${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 40}" width="20" height="360" fill="#f9c9b0"/>`).join('')}</g><rect y="360" width="800" height="90" fill="#d9a66b"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 100} 360l-24 90" stroke="#c48f5f" stroke-width="3"/>`).join('')}
      <path d="M380 30c0-18 110-18 110 0v120H380z" fill="#bfe6ff" ${K3}/><path d="M435 14v136M380 84h110" ${K3}/>
      <rect x="40" y="140" width="250" height="16" rx="5" fill="#c98952" ${K3}/><path d="M60 156l14 20M270 156l-14 20" ${K3}/>
      <path d="M592 50h190" stroke="${L0}" stroke-width="8" stroke-linecap="round"/><path d="M592 50h190" stroke="#c98952" stroke-width="4" stroke-linecap="round"/><path d="M620 50v18c0 8 10 8 10 0M680 50v18c0 8 10 8 10 0M740 50v18c0 8 10 8 10 0" fill="none" stroke="${L0}" stroke-width="4" stroke-linecap="round"/>
      <rect x="230" y="268" width="420" height="20" rx="6" fill="#c98952" ${K3}/><path d="M250 288v72M630 288v72" stroke="${L0}" stroke-width="12"/><rect x="520" y="288" width="100" height="60" rx="6" fill="#d8a172" ${K3}/><path d="M520 318h100" ${K}/><circle cx="570" cy="304" r="4" fill="${L0}"/><circle cx="570" cy="334" r="4" fill="${L0}"/>
      <rect x="80" y="210" width="110" height="150" rx="10" fill="#9cc5a1" ${K3}/><rect x="96" y="230" width="78" height="40" rx="6" fill="none" stroke="#7fae86" stroke-width="3"/><rect x="96" y="290" width="78" height="50" rx="6" fill="none" stroke="#7fae86" stroke-width="3"/>
      <rect x="506" y="236" width="88" height="32" rx="7" fill="#e3c08f" ${K3}/>
      ${lit ? `<g><path d="M300 268v-42l26-18" fill="none" stroke="${L0}" stroke-width="5"/><path d="M314 196l40 14-12 18-40-12z" fill="#5fa7d9" ${K}/><path d="M336 226l60 42" stroke="#fff3a0" stroke-width="30" opacity=".45" stroke-linecap="round"/><g transform="translate(650 214)"><rect x="4" y="30" width="34" height="30" rx="5" fill="#f4a4b0" ${K}/><circle cx="14" cy="22" r="12" fill="#6cc18a" ${K}/><circle cx="30" cy="20" r="13" fill="#7fcf98" ${K}/></g></g>` : `<g><path d="M300 268v-30l20-12" fill="none" stroke="${L0}" stroke-width="5"/><path d="M310 214l30 10-8 14-30-8z" fill="#b8c2cc" ${K}/></g>`}
    </svg>`;
  }
};
// =====================================================================================
// BÀI 5 (ĐỜI SỐNG.md) · CHUYỆN Ở KHU TRỌ — chọn cách phản hồi, xem giải thích từng phương án
// BÀI 6 (ĐỜI SỐNG.md) · THÁM TỬ MẠNG — soi tin nhắn, phân loại link, xử lý yêu cầu chuyển tiền
// =====================================================================================
const css2 = document.createElement('style');
css2.textContent = `
.lf-sit{display:grid;grid-template-columns:96px minmax(0,1fr);gap:14px;align-items:center;background:#fff;border:3px solid ${L0};border-radius:20px;padding:12px 16px;box-shadow:0 5px 0 ${L0};margin-bottom:14px}
.lf-sit svg.si{width:92px;height:92px}.lf-sit .who{display:inline-block;font-weight:800;font-size:13px;color:#fff;background:#7a5a4e;border-radius:8px;padding:1px 8px;margin-bottom:4px}
.lf-sit p{margin:0;font-size:17px;line-height:1.55}
@media(max-width:560px){.lf-sit{grid-template-columns:64px minmax(0,1fr);padding:10px}.lf-sit svg.si{width:60px;height:60px}.lf-sit p{font-size:15px}}
.lf-opts{display:grid;gap:10px}
.lf-opt{display:grid;gap:4px;width:100%;text-align:left;border:3px solid ${L0};border-radius:16px;background:#fffdf6;padding:10px 14px;font:700 16px/1.45 Nunito,sans-serif;color:var(--lf-ink);box-shadow:0 4px 0 ${L0};min-height:56px;cursor:pointer;transition:transform .15s}
.lf-opt:hover:not([disabled]){transform:translateY(-2px)}
.lf-opt:focus-visible{outline:4px solid var(--lf-sun);outline-offset:2px}
.lf-opt[disabled]{cursor:default}
.lf-opt.tot{background:#e9f6ea;border-color:#2f6a47;box-shadow:0 4px 0 #2f6a47}.lf-opt.tam{background:#fff6d6;border-color:#9a6a00;box-shadow:0 4px 0 #9a6a00}.lf-opt.khong{background:#fdece8;border-color:#b03f2b;box-shadow:0 4px 0 #b03f2b}
.lf-opt .tg{justify-self:start;font-size:12px;font-weight:800;color:#fff;border-radius:6px;padding:1px 8px}
.lf-opt.tot .tg{background:#2f6a47}.lf-opt.tam .tg{background:#8a5d00}.lf-opt.khong .tg{background:#b03f2b}
.lf-opt small{font-weight:700;font-size:14px;color:#5b3a32}
.lf-opt.pick{outline:4px solid var(--lf-sun);outline-offset:2px}
.lf-phone{max-width:460px;margin:0 auto;border:4px solid ${L0};border-radius:34px;background:#fbfdff;padding:14px 14px 18px;box-shadow:0 6px 0 ${L0}}
.lf-phone .bar{display:flex;align-items:center;gap:10px;border-bottom:2px solid #e3d5c4;padding:2px 4px 10px;margin-bottom:10px;font-weight:800}
.lf-phone .av{width:38px;height:38px;border-radius:50%;background:#8fb8de;border:2.5px solid ${L0};display:grid;place-items:center;color:#fff;font-weight:900}
.lf-bub2{background:#eef3f7;border:2px solid #c8d6e2;border-radius:18px 18px 18px 6px;padding:10px 12px;margin:8px 0;max-width:92%;font-size:16px;line-height:2.1}
.lf-bub2.me{margin-left:auto;background:#fff3d6;border-color:#e8c48f;border-radius:18px 18px 6px 18px;line-height:1.5}
.lf-seg{display:inline;border:0;background:transparent;font:inherit;color:inherit;padding:8px 1px;border-radius:6px;cursor:zoom-in;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.lf-seg:hover{background:#fff3bf}.lf-seg:focus-visible{outline:3px solid var(--lf-sun)}
.lf-seg.found{background:#ffd9d2;box-shadow:inset 0 -3px 0 #b03f2b;cursor:default}
.lf-seg.ok{background:#e6f3e8;cursor:default}
.lf-seg.missed{background:#ffe9b3;box-shadow:inset 0 -3px 0 #9a6a00}
.lf-link{font:800 15px/1.3 ui-monospace,Consolas,monospace;word-break:break-all;text-align:center}
.lf-it.lnk{width:200px;padding:12px 10px}
.lf-bins.two{grid-template-columns:repeat(2,minmax(0,1fr))}
.lf-bin .lf-in.lnk{display:grid;gap:4px;justify-items:center}.lf-bin .lf-in.lnk span{font:700 12px ui-monospace,Consolas,monospace;background:#fff;border:2px solid ${L0};border-radius:8px;padding:1px 6px;word-break:break-all}
.lf-chk{display:grid;grid-template-columns:34px minmax(0,1fr);gap:10px;align-items:center;width:100%;text-align:left;border:3px solid ${L0};border-radius:16px;background:#fffdf6;padding:8px 12px;font:700 16px/1.4 Nunito,sans-serif;color:var(--lf-ink);box-shadow:0 3px 0 ${L0};min-height:56px;cursor:pointer}
.lf-chk i{width:30px;height:30px;border-radius:8px;border:3px solid ${L0};background:#fff;display:grid;place-items:center;font-style:normal;font-weight:900}
.lf-chk[aria-pressed="true"]{background:#fff3bf}.lf-chk[aria-pressed="true"] i::after{content:"✓"}
.lf-chk.right{background:#e9f6ea;border-color:#2f6a47}.lf-chk.wrong{background:#fdece8;border-color:#b03f2b}
.lf-chk small{display:block;font-size:14px;color:#5b3a32}
`;
document.head.appendChild(css2);

const SI = {
  bat: `<rect x="6" y="34" width="52" height="22" rx="6" fill="#bfe6ff" ${K}/><ellipse cx="22" cy="32" rx="13" ry="5" fill="#fff" ${K}/><ellipse cx="38" cy="26" rx="13" ry="5" fill="#f4e3b8" ${K}/><ellipse cx="28" cy="20" rx="12" ry="4.5" fill="#fff" ${K}/><path d="M46 8l-6 16M52 10l-8 14" stroke="${L0}" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="46" r="2.4" fill="${L0}"/><circle cx="54" cy="42" r="2" fill="${L0}"/><path d="M12 14c2-3 0-5 2-8M18 12c2-3 0-5 2-8" stroke="#9fb38a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  bia: `<path d="M14 18h20l-2 36H16z" fill="#ffe39a" ${K}/><path d="M14 18c0-6 20-6 20 0" fill="#fff" ${K}/><path d="M34 26h5a5 5 0 0 1 0 12h-4" fill="none" ${K}/><circle cx="48" cy="18" r="11" fill="#fff" ${K}/><path d="M44 15c0-5 9-5 8 1-1 3-4 3-4 6M48 26v1" fill="none" stroke="#b8452f" stroke-width="3" stroke-linecap="round"/>`,
  tin: `<path d="M6 12h40a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H22l-10 8v-8H6a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6z" transform="translate(4 0)" fill="#dceefb" ${K}/><path d="M16 24h28M16 32h18" stroke="${L0}" stroke-width="3" stroke-linecap="round"/><path d="M50 40l8 8M58 40l-8 8" stroke="#b8452f" stroke-width="3.4" stroke-linecap="round"/>`,
  sot: `<rect x="26" y="6" width="12" height="38" rx="6" fill="#fff" ${K}/><circle cx="32" cy="48" r="10" fill="#e8624e" ${K}/><rect x="29.5" y="18" width="5" height="26" rx="2.5" fill="#e8624e"/><path d="M44 14h8M44 22h6M44 30h8" stroke="${L0}" stroke-width="2.4" stroke-linecap="round"/><path d="M10 20c-2-4 2-6 0-10M16 22c-2-4 2-6 0-10" stroke="#e59a4a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  sms: `<rect x="16" y="4" width="32" height="56" rx="7" fill="#8fb8de" ${K}/><rect x="20" y="12" width="24" height="38" rx="3" fill="#fff"/><path d="M24 20h16M24 27h12" stroke="${L0}" stroke-width="2.4" stroke-linecap="round"/><circle cx="44" cy="40" r="12" fill="#ffd256" ${K}/><path d="M44 34v7" stroke="${L0}" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="45.5" r="1.8" fill="${L0}"/>`,
  link: `<rect x="6" y="22" width="30" height="20" rx="10" fill="none" stroke="${L0}" stroke-width="7"/><rect x="6" y="22" width="30" height="20" rx="10" fill="none" stroke="#8fb8de" stroke-width="3.4"/><rect x="28" y="22" width="30" height="20" rx="10" fill="none" stroke="${L0}" stroke-width="7"/><rect x="28" y="22" width="30" height="20" rx="10" fill="none" stroke="#f4a4b0" stroke-width="3.4"/>`,
  tien: `<ellipse cx="26" cy="44" rx="18" ry="7" fill="#e3b23c" ${K}/><path d="M8 44v-8c0 4 8 7 18 7s18-3 18-7v8" fill="#ffd256" ${K}/><ellipse cx="26" cy="36" rx="18" ry="7" fill="#ffd256" ${K}/><path d="M40 12l16 16M56 12L40 28" stroke="#b8452f" stroke-width="4" stroke-linecap="round"/>`,
};
const si = (id, cls = 'si') => `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">${SI[id]}</svg>`;
Object.assign(PH, { bat: si('bat', ''), bia: si('bia', ''), tin: si('tin', ''), sot: si('sot', ''), sms: si('sms', ''), link: si('link', ''), tien: si('tien', '') });
const KIND = { tot: 'Nên làm', tam: 'Tạm được', khong: 'Không nên' };
const MOOD = { tot: 'love', tam: 'sad', khong: 'shock' };

// Chọn 1 phương án; sai thì xem giải thích và chọn lại. Chọn đúng xong hiện giải thích cho TẤT CẢ phương án.
// done(firstKind) gọi khi người chơi bấm Tiếp tục.
function chooser(box, api, opts, done, cont = 'Tiếp tục') {
  const order = api.shuffle(opts.map((_, i) => i)); let first = null;
  box.insertAdjacentHTML('beforeend', `<div class="lf-opts" role="group" aria-label="Các cách phản hồi"></div><div aria-live="polite" data-fb></div>`);
  const wrap = box.querySelector('.lf-opts'), fb = box.querySelector('[data-fb]');
  order.forEach(i => { const b = document.createElement('button'); b.type = 'button'; b.className = 'lf-opt'; b.dataset.i = i; b.innerHTML = `<span>${api.esc(opts[i].t)}</span>`; wrap.appendChild(b);
    b.onclick = () => {
      const o = opts[i]; if (first == null) first = o.k;
      b.disabled = true; b.classList.add(o.k); b.innerHTML = `<span class="tg">${KIND[o.k]}</span><span>${api.esc(o.t)}</span><small>${api.esc(o.why)}</small>`;
      api.coach(o.k === 'tot' ? 'Khéo quá! Xem thử các cách khác sẽ ra sao nhé.' : o.k === 'tam' ? 'Cũng được, nhưng còn cách tốt hơn. Chọn lại nhé!' : 'Ối, cách này dễ gây rắc rối. Chọn lại nhé!', MOOD[o.k]);
      if (o.k !== 'tot') { o.k === 'khong' ? api.sfx.bad() : api.sfx.tap(); return; }
      api.sfx.good();
      wrap.querySelectorAll('.lf-opt').forEach(x => { const p = opts[+x.dataset.i]; x.disabled = true; if (!x.classList.contains(p.k)) { x.classList.add(p.k); x.innerHTML = `<span class="tg">${KIND[p.k]}</span><span>${api.esc(p.t)}</span><small>${api.esc(p.why)}</small>`; } });
      wrap.insertBefore(b, wrap.firstChild);
      fb.innerHTML = `<div class="lf-go"><button class="btn go big" type="button">${cont}</button></div>`;
      const nb = fb.querySelector('button'); nb.focus({ preventScroll: true }); nb.onclick = () => { nb.disabled = true; done(first); };
    }; });
}
const KSCORE = { tot: 1, tam: .5, khong: 0 };

window.GAMES.giao_tiep = (st, api) => {
  const D = window.LIFE.giao_tiep;
  lesson(st, api, {
    title: 'Sống tự lập nhưng không sống một mình!', story: D.story, lesson: D.lesson, reward: { xp: 150, items: [] },
    scene: () => hallSvg() + api.cat([40, 40, 17, 'happy']),
    final: () => hallSvg(true) + api.cat([40, 40, 17, 'love']) + [[20, 18], [52, 10], [76, 22]].map(([x, y], i) => sparkle(x, y, i * .3)).join(''),
    phases: D.cases.map(c => ({ ic: c.ic, name: c.name, short: c.short, hint: 'Đọc tình huống rồi chọn cách phản hồi mà bạn thấy khéo nhất.', play: (box, next) => {
      box.innerHTML = `<div class="lf-sit">${si(c.ic)}<div><span class="who">${api.esc(c.who)}</span><p>${api.esc(c.say)}</p></div></div>`;
      chooser(box, api, c.opts, k => { const best = c.opts.find(o => o.k === 'tot');
        next(KSCORE[k], [review(k === 'tot', `${c.name}: ${best.t}`, best.why, k === 'tam' ? 'Chưa khéo nhất' : 'Chọn chưa đúng')]); });
    } })),
  });
  // Hành lang khu trọ 800×360: 3 cửa phòng, chậu cây, dây phơi
  function hallSvg(happy) {
    const door = (x, n, c) => `<rect x="${x}" y="90" width="120" height="190" rx="10" fill="${c}" ${K3}/><rect x="${x + 30}" y="70" width="60" height="26" rx="8" fill="#fff8ec" ${K}/><text x="${x + 60}" y="89" font-size="18" font-weight="800" text-anchor="middle" fill="${L0}">${n}</text><circle cx="${x + 100}" cy="190" r="7" fill="#ffd256" ${K}/><rect x="${x + 22}" y="118" width="76" height="56" rx="6" fill="#fff" opacity=".35"/>`;
    return `<svg viewBox="0 0 800 360" role="img" aria-label="Hành lang khu trọ với ba cửa phòng 201, 202, 203"><rect width="800" height="360" fill="#ffe7d4"/><g opacity=".35">${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 40}" width="18" height="280" fill="#f9cdb4"/>`).join('')}</g>
      <rect y="280" width="800" height="80" fill="#d9a66b"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 100} 280l-26 80" stroke="#c48f5f" stroke-width="3"/>`).join('')}
      ${door(60, '201', '#9cc5a1')}${door(560, '203', '#f4a4b0')}${door(400, '202', '#8fb8de')}
      <path d="M200 40h180" stroke="${L0}" stroke-width="3"/>${[0, 1, 2].map(i => `<path d="M${220 + i * 55} 40l-12 10v28h28V50z" fill="${['#ffd256', '#8fb8de', '#f4a4b0'][i]}" ${K}/>`).join('')}
      <g transform="translate(720 200)"><path d="M-24 40h48l-6 40h-36z" fill="#e8937a" ${K3}/><path d="M0 40C-30 0-20-30 0-50 20-30 30 0 0 40" fill="#8cc49a" ${K3}/></g>
      ${happy ? `<g fill="#f0a3a8" ${K}><path d="M250 150c-8-10 6-18 10-8 4-10 18-2 10 8l-10 10z"/><path d="M520 120c-8-10 6-18 10-8 4-10 18-2 10 8l-10 10z"/></g>` : ''}
    </svg>`;
  }
};

window.GAMES.tham_tu_mang = (st, api) => {
  const D = window.LIFE.tham_tu_mang, esc = api.esc;
  lesson(st, api, {
    title: 'Thông minh trong thế giới số!', story: D.story, lesson: D.lesson, reward: { xp: 150, items: [] },
    scene: () => deskSvg() + api.cat([8, 36, 18, 'happy']),
    final: () => deskSvg(true) + api.cat([8, 36, 18, 'love']) + [[40, 14], [70, 10], [86, 30]].map(([x, y], i) => sparkle(x, y, i * .3)).join(''),
    phases: [
      { ic: 'sms', name: 'Soi tin nhắn lạ', short: 'Tìm 4 dấu hiệu lừa đảo', hint: 'Chạm vào những phần đáng ngờ trong tin nhắn. Có 4 dấu hiệu!', play: sms },
      { ic: 'link', name: 'Link nào đáng ngờ?', short: 'Phân loại 6 đường link', hint: 'Chạm một link rồi chạm ô "Có vẻ an toàn" hoặc "Đáng ngờ" (hoặc kéo thả).', play: links },
      { ic: 'tien', name: 'Bạn thân hỏi mượn tiền', short: 'Xác minh và xử lý sau sự cố', hint: 'Đọc tin nhắn rồi chọn cách xử lý an toàn nhất.', play: money },
    ],
  });

  function sms(box, next) {
    const P = D.sms.parts, total = P.filter(p => p.f).length; let found = 0, miss = 0;
    box.innerHTML = `<div class="lf-hud"><div class="lf-found" aria-label="Dấu hiệu đã tìm">${P.filter(p => p.f).map(() => '<i></i>').join('')}</div><span class="chip" id="fc">0/${total} dấu hiệu</span></div>
      <div class="lf-phone"><div class="bar"><span class="av">M</span>${esc(D.sms.from)}<span class="small muted" style="margin-left:auto">Tin nhắn mô phỏng</span></div><div class="lf-bub2" id="msg"></div></div><div id="fp" aria-live="polite"></div>`;
    const q = id => box.querySelector('#' + id);
    // span role=button (không dùng <button>) để chữ chảy liền thành một đoạn tin nhắn
    P.forEach((p, i) => { const b = document.createElement('span'); b.setAttribute('role', 'button'); b.tabIndex = 0; b.className = 'lf-seg'; b.textContent = p.t; b.dataset.i = i; q('msg').appendChild(b);
      b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.onclick(); } });
      b.onclick = () => {
        if (b.getAttribute('aria-disabled') || b.classList.contains('found') || b.classList.contains('ok')) return;
        if (!p.f) { miss++; b.classList.add('ok'); api.sfx.tap(); api.coach('Phần này chưa có gì lạ. Tìm tiếp nhé!', 'happy'); return; }
        found++; b.classList.add('found'); b.setAttribute('aria-label', p.t + ' (dấu hiệu: ' + p.name + ')'); api.sfx.good();
        box.querySelectorAll('.lf-found i')[found - 1].classList.add('on'); box.querySelectorAll('.lf-found i')[found - 1].innerHTML = si('sms', '');
        q('fc').textContent = `${found}/${total} dấu hiệu`;
        q('fp').innerHTML = `<div class="lf-pop warn"><svg class="pi" viewBox="0 0 64 64" aria-hidden="true">${SI.sms}</svg><div><b><span class="lab">Dấu hiệu</span>${esc(p.name)}</b><p>${esc(p.why)}</p></div></div>`;
        api.coach(found < total ? `Đúng rồi! Còn ${total - found} dấu hiệu nữa.` : 'Đủ 4 dấu hiệu: tin nhắn lừa đảo!', 'love');
        if (found === total) { q('msg').querySelectorAll('.lf-seg').forEach(x => { x.setAttribute('aria-disabled', 'true'); x.tabIndex = -1; }); api.yay('Phá án thành công!');
          api.later(1800, () => next(Math.max(0, 1 - miss * .15), P.filter(p => p.f).map(p => review(miss === 0, `Dấu hiệu: ${p.name}`, p.why, 'Chạm nhầm ' + miss + ' lần')))); }
      }; });
  }

  function links(box, next) {
    const first = {}; let left = D.links.length; const d = hunt(st, api, api.dnd());
    box.innerHTML = `<div class="lf-pop solo" style="margin:0 0 12px"><div><b>Gợi ý của thám tử</b><p>${esc(D.hint)} Đọc kỹ phần đứng ngay trước đuôi tên miền (.vn, .com...).</p></div></div>
      <div class="lf-floor counter" id="fl" aria-label="Các đường link cần phân loại"></div><div class="lf-bins two" id="bn"></div><div id="fp" aria-live="polite"></div>`;
    const q = id => box.querySelector('#' + id);
    Object.entries(D.zones).forEach(([z, n]) => { const b = document.createElement('div'); b.className = 'lf-bin'; b.style.setProperty('--c', z === 'an_toan' ? '#2f6a47' : '#b03f2b'); b.setAttribute('aria-label', n);
      b.innerHTML = `${si(z === 'an_toan' ? 'link' : 'sms', '')}<span>${n}</span><div class="lf-in lnk"></div>`; q('bn').appendChild(b);
      d.target(b, (it, tile) => {
        if (it.z === z) { if (first[it.id] === undefined) first[it.id] = true; tile.remove(); b.querySelector('.lf-in').insertAdjacentHTML('beforeend', `<span>${esc(it.t)}</span>`); api.sfx.good();
          q('fp').innerHTML = `<div class="lf-pop ${z === 'an_toan' ? '' : 'warn'} solo"><div><b>${esc(it.t)} → ${n}</b><p>${esc(it.why)}</p></div></div>`;
          api.coach(--left ? `Chuẩn! Còn ${left} link nữa.` : 'Phân loại xong hết rồi!', 'love');
          if (!left) { const ok = D.links.filter(l => first[l.id]).length; api.yay('Mắt thám tử tinh quá!');
            api.later(1500, () => next(ok / D.links.length, D.links.map(l => review(first[l.id], `${l.t}: ${D.zones[l.z]}`, l.why, 'Nhầm lần đầu')))); }
        } else { first[it.id] = false; api.oops('Chưa đúng. Nhìn kỹ phần tên miền đứng ngay trước .vn hoặc .com nhé!', 'shock', 2400); }
      }); });
    api.shuffle(D.links).forEach((it, k) => { const t = document.createElement('div'); t.className = 'lf-it lnk'; t.style.setProperty('--r', [-1.5, 1, -1, 1.5, -.5, 1][k % 6] + 'deg'); t.setAttribute('aria-label', 'Link ' + it.t); t.innerHTML = `<span class="lf-link">${esc(it.t)}</span>`; q('fl').appendChild(t); d.item(t, it); });
  }

  function money(box, next) {
    const C = D.chat, A = D.after;
    box.innerHTML = `<div class="lf-phone" style="margin-bottom:14px"><div class="bar"><span class="av">N</span>${esc(C.who)}<span class="small muted" style="margin-left:auto">Tin nhắn mạng xã hội</span></div>${C.msg.map(m => `<div class="lf-bub2" style="line-height:1.5">${esc(m)}</div>`).join('')}<div id="rv"></div></div><div id="ch"></div>`;
    const q = id => box.querySelector('#' + id);
    chooser(q('ch'), api, C.opts, k => {
      const s1 = KSCORE[k];
      q('rv').innerHTML = `<div class="lf-bub2 me">${esc(C.reveal)}</div>`; api.coach('May mà Mochi đã gọi hỏi lại! Giờ giúp bạn cùng phòng nhé.', 'happy');
      q('ch').innerHTML = `<h3 style="margin:6px 0 10px">${esc(A.q)}</h3><div class="lf-opts" id="ck"></div><div class="lf-go"><button class="btn go big" type="button" id="sub">Kiểm tra</button></div><div id="fb" aria-live="polite"></div>`;
      const pick = new Set(); let tries = 0;
      api.shuffle(A.opts.map((_, i) => i)).forEach(i => { const b = document.createElement('button'); b.type = 'button'; b.className = 'lf-chk'; b.dataset.i = i; b.setAttribute('aria-pressed', 'false'); b.innerHTML = `<i aria-hidden="true"></i><span>${esc(A.opts[i].t)}</span>`; q('ck').appendChild(b);
        b.onclick = () => { if (b.disabled) return; pick.has(i) ? pick.delete(i) : pick.add(i); b.setAttribute('aria-pressed', pick.has(i)); api.sfx.tap(); }; });
      q('sub').onclick = () => {
        if (!pick.size) return api.oops('Chọn ít nhất một việc nên làm nhé.', 'shock', 1600);
        tries++;
        const wrong = A.opts.map((o, i) => o.ok !== pick.has(i)), nWrong = wrong.filter(Boolean).length;
        if (nWrong) {
          const picksBad = A.opts.filter((o, i) => !o.ok && pick.has(i)), missed = A.opts.filter((o, i) => o.ok && !pick.has(i)).length;
          api.oops(picksBad.length ? picksBad[0].why : `Còn thiếu ${missed} việc nên làm. Thử lại nhé!`, 'shock', 3200); return;
        }
        q('sub').disabled = true; api.yay('Xử lý chuẩn!');
        q('ck').querySelectorAll('.lf-chk').forEach(b => { const o = A.opts[+b.dataset.i]; b.disabled = true; b.classList.add(o.ok ? 'right' : 'wrong'); b.innerHTML = `<i aria-hidden="true">${o.ok ? '✓' : '✕'}</i><span>${esc(o.t)}<small>${esc(o.why)}</small></span>`; });
        q('fb').innerHTML = `<div class="lf-go"><button class="btn go big" type="button" id="nx">Tiếp tục</button></div>`;
        q('nx').focus({ preventScroll: true });
        q('nx').onclick = () => { q('nx').disabled = true; const s2 = tries === 1 ? 1 : tries === 2 ? .6 : .3; const best = C.opts.find(o => o.k === 'tot');
          next((s1 + s2) / 2, [review(k === 'tot', `Bạn hỏi mượn tiền: ${best.t}`, best.why, 'Chưa xác minh ngay'),
            ...A.opts.filter(o => o.ok).map(o => review(tries === 1, `Sau khi lỡ chuyển tiền: ${o.t}`, o.why, 'Phải làm lại')),
            review(tries === 1, 'Không chuyển thêm "phí lấy lại tiền", không xóa bằng chứng', A.opts.filter(o => !o.ok).map(o => o.why).join(' '), 'Phải làm lại')]); };
      };
    }, 'Gọi cho Na');
  }

  // Bàn học 800×360: laptop, điện thoại có thông báo, kính lúp
  function deskSvg(happy) {
    return `<svg viewBox="0 0 800 360" role="img" aria-label="Bàn học có laptop, điện thoại đang báo tin nhắn và một chiếc kính lúp"><rect width="800" height="360" fill="#e8f1fb"/><g opacity=".4">${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 40}" width="18" height="250" fill="#d6e6f5"/>`).join('')}</g>
      <rect x="560" y="40" width="190" height="130" rx="14" fill="#bfe6ff" ${K3}/><path d="M655 40v130M560 105h190" ${K3}/>
      <rect y="250" width="800" height="110" fill="#d9a66b"/><rect x="200" y="236" width="560" height="22" rx="8" fill="#c98952" ${K3}/>
      <rect x="300" y="120" width="200" height="116" rx="10" fill="#cfe3f4" ${K3}/><rect x="312" y="132" width="176" height="92" rx="4" fill="${happy ? '#dff1e2' : '#8fb8de'}"/>
      ${happy ? `<path d="M370 178l20 20 40-40" fill="none" stroke="#2f6a47" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M330 160h120M330 180h90M330 200h110" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`}
      <g transform="translate(560 150)"><rect width="56" height="90" rx="10" fill="#5b3a32" ${K3}/><rect x="6" y="10" width="44" height="66" rx="4" fill="#fff"/>${happy ? '' : `<circle cx="48" cy="6" r="14" fill="#e8624e" ${K}/><text x="48" y="12" font-size="16" font-weight="900" text-anchor="middle" fill="#fff">3</text>`}<path d="M14 26h28M14 38h20" stroke="#8fb8de" stroke-width="4" stroke-linecap="round"/></g>
      <g transform="translate(650 190) rotate(-20)"><circle r="26" fill="#fff8" stroke="${L0}" stroke-width="7"/><circle r="26" fill="none" stroke="#ffd256" stroke-width="3"/><path d="M18 18l26 26" stroke="${L0}" stroke-width="10" stroke-linecap="round"/><path d="M18 18l26 26" stroke="#c98952" stroke-width="5" stroke-linecap="round"/></g>
    </svg>`;
  }
};

})();
