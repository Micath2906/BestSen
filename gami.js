// PROTOTYPE - NOT FOR PRODUCTION
// Bộ asset gamification vẽ bằng SVG theo phong cách cozy clay: sao, xu, đá XP, lửa chuỗi ngày, lịch tháng,
// rương theo màu Level, cúp, huy hiệu riêng từng trạm, huy hiệu danh hiệu, ruy băng kết quả, pháo giấy.
window.GAMI = (() => {
  const L = '#5a3a2e';
  let uid = 0; const id = p => p + (++uid);
  const sv = (vb, w, h, g, label) => `<svg class="${w >= 48 ? 'art' : ''}" viewBox="${vb}" width="${w}" height="${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${g}</svg>`;
  const shine = (x, y, w = 8, h = 4, r = -25) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#fff" opacity=".7" transform="rotate(${r} ${x} ${y})"/>`;
  const shade = (c, amt) => { const n = parseInt(c.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * amt))); return '#' + [16, 8, 0].map(s => f((n >> s) & 255).toString(16).padStart(2, '0')).join(''); };

  // Sao clay: phồng, có mặt sáng và bóng dưới
  function star(s = 24, on = true) {
    const g = id('st'), P = 'M20 3.5l4.9 10 11 1.4-8 7.6 2.1 10.9L20 28.1l-10 5.3 2.1-10.9-8-7.6 11-1.4z';
    if (!on) return sv('0 0 40 40', s, s, `<path d="${P}" fill="#efe3d2" stroke="#d6c3ab" stroke-width="2.5" stroke-linejoin="round"/>`);
    return sv('0 0 40 40', s, s, `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#f4b23a"/></linearGradient></defs><path d="${P}" transform="translate(0 2)" fill="${L}" opacity=".18"/><path d="${P}" fill="url(#${g})" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/><path d="M13 14.5l5 -0.7 2 -4.2" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>`);
  }
  // Đồng xu VNĐ
  function coin(s = 24) {
    const g = id('co');
    return sv('0 0 40 40', s, s, `<defs><radialGradient id="${g}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffeaa0"/><stop offset="1" stop-color="#e9a72f"/></radialGradient></defs><ellipse cx="20" cy="22" rx="16" ry="16" fill="#c98a24" stroke="${L}" stroke-width="2.5"/><circle cx="20" cy="19" r="16" fill="url(#${g})" stroke="${L}" stroke-width="2.5"/><circle cx="20" cy="19" r="11" fill="none" stroke="#d99a2a" stroke-width="2"/><text x="20" y="24.5" text-anchor="middle" font-family="Baloo2,sans-serif" font-weight="900" font-size="15" fill="${L}">đ</text>${shine(13, 11, 4, 2.2)}`);
  }
  // Đá XP
  function gem(s = 24) {
    return sv('0 0 40 40', s, s, `<path d="M11 6h18l8 10-17 20L3 16z" fill="#7fd1c2" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/><path d="M3 16h34M11 6l5 10 4 20M29 6l-5 10-4 20" fill="none" stroke="${L}" stroke-width="1.8" stroke-linejoin="round"/><path d="M11 6l5 10H3z" fill="#bff0e6"/><path d="M16 16h8l-4 20z" fill="#5fbcaa"/>${shine(15, 10, 3, 1.6)}`);
  }
  // Lửa chuỗi ngày
  function flame(s = 24, on = true) {
    const a = on ? '#ff9a4d' : '#e3d6c3', b = on ? '#ffd35c' : '#f3ebe0';
    return sv('0 0 40 44', s, s * 1.1, `<path d="M20 3c3 9 12 12 12 24a12 12 0 0 1-24 0c0-8 6-10 7-17 2 4 4 5 5 0z" fill="${a}" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 20c2 5 6 6 6 11a6 6 0 0 1-12 0c0-4 4-5 6-11z" fill="${b}"/>${on ? shine(14, 22, 2.5, 4, 15) : ''}`);
  }
  // Lịch tháng
  function calendar(m = 1, s = 24) {
    return sv('0 0 40 40', s, s, `<rect x="4" y="7" width="32" height="29" rx="7" fill="#fffaf2" stroke="${L}" stroke-width="2.5"/><path d="M4 16h32V14a7 7 0 0 0-7-7H11a7 7 0 0 0-7 7z" fill="#f08f86" stroke="${L}" stroke-width="2.5"/><path d="M13 4v7M27 4v7" stroke="${L}" stroke-width="3" stroke-linecap="round"/><text x="20" y="32" text-anchor="middle" font-family="Baloo2,sans-serif" font-weight="900" font-size="${m > 9 ? 13 : 15}" fill="${L}">${m}</text>`);
  }
  // Ổ khóa
  function lock(s = 24) {
    return sv('0 0 40 40', s, s, `<path d="M13 18v-5a7 7 0 0 1 14 0v5" fill="none" stroke="${L}" stroke-width="3.5" stroke-linecap="round"/><rect x="8" y="17" width="24" height="19" rx="6" fill="#e0cfb8" stroke="${L}" stroke-width="2.5"/><circle cx="20" cy="25" r="3" fill="${L}"/><path d="M20 27v4" stroke="${L}" stroke-width="2.5" stroke-linecap="round"/>${shine(13, 21, 3, 1.5)}`);
  }
  // Rương: màu gỗ theo Level, mở thì có ánh sáng và xu
  function chest(s = 64, open = false, tint = '#c9834a') {
    const wood = tint, dark = shade(tint, .78), g = id('cg');
    const body = `<rect x="10" y="40" width="80" height="44" rx="10" fill="${wood}" stroke="${L}" stroke-width="3"/><path d="M10 56h80" stroke="${dark}" stroke-width="5"/><rect x="24" y="40" width="10" height="44" fill="${dark}" opacity=".5"/><rect x="66" y="40" width="10" height="44" fill="${dark}" opacity=".5"/>`;
    const lid = open ? `<path d="M12 40 L20 14 H80 L88 40" fill="${shade(tint, 1.08)}" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M20 14 h60" stroke="${dark}" stroke-width="4"/>` : `<path d="M10 42 Q10 18 50 18 Q90 18 90 42 Z" fill="${shade(tint, 1.08)}" stroke="${L}" stroke-width="3"/><path d="M14 30 Q50 22 86 30" stroke="${dark}" stroke-width="4" fill="none"/>`;
    const glow = open ? `<defs><radialGradient id="${g}" cx=".5" cy=".6" r=".5"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="34" r="46" fill="url(#${g})"/>${[0, 1, 2, 3, 4].map(i => `<path d="M50 34 L${50 + Math.cos(-.3 - i * .64) * 48} ${34 + Math.sin(-.3 - i * .64) * 48}" stroke="#ffe27a" stroke-width="4" stroke-linecap="round" opacity=".7"/>`).join('')}<g transform="translate(30 22)">${'<circle cx="8" cy="14" r="9" fill="#ffd35c" stroke="' + L + '" stroke-width="2.5"/><circle cx="24" cy="10" r="9" fill="#ffd35c" stroke="' + L + '" stroke-width="2.5"/><circle cx="34" cy="18" r="8" fill="#ffe27a" stroke="' + L + '" stroke-width="2.5"/>'}</g>` : '';
    const latch = `<rect x="42" y="${open ? 38 : 34}" width="16" height="18" rx="4" fill="#ffd35c" stroke="${L}" stroke-width="2.5"/><circle cx="50" cy="${open ? 46 : 42}" r="2.6" fill="${L}"/>`;
    return sv('0 0 100 92', s, s * .92, `<ellipse cx="50" cy="86" rx="40" ry="5" fill="${L}" opacity=".14"/>${glow}${body}${lid}${latch}${shine(22, 48, 5, 2.5, 0)}`);
  }
  // Cúp hoàn thành Level
  function trophy(s = 72) {
    const g = id('tr');
    return sv('0 0 80 90', s, s * 1.12, `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe489"/><stop offset="1" stop-color="#eaa731"/></linearGradient></defs><ellipse cx="40" cy="86" rx="26" ry="4" fill="${L}" opacity=".15"/><path d="M18 14 H8 q0 22 16 24 M62 14 H72 q0 22 -16 24" fill="none" stroke="${L}" stroke-width="5" stroke-linecap="round"/><path d="M18 8 h44 v14 a22 22 0 0 1 -44 0z" fill="url(#${g})" stroke="${L}" stroke-width="3"/><path d="M34 52 h12 l2 12 h-16z" fill="#e9a72f" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><rect x="22" y="64" width="36" height="16" rx="5" fill="#c98a5a" stroke="${L}" stroke-width="3"/><rect x="30" y="68" width="20" height="7" rx="2" fill="#ffe27a"/><path d="M40 18l2.6 5.4 5.9.8-4.3 4 1 5.8L40 31.2l-5.2 2.8 1-5.8-4.3-4 5.9-.8z" fill="#fff6c9" stroke="${L}" stroke-width="1.6" stroke-linejoin="round"/>${shine(26, 16, 3, 6, 10)}`);
  }

  // Huy hiệu riêng từng trạm: khung theo lĩnh vực + icon trạm + ruy băng
  const AREA = { 'Sức khỏe & An sinh': ['#f0a3a8', 'flower'], 'Tài chính & Đời sống': ['#f6c86e', 'circle'], 'Pháp lý & An toàn': ['#a9cbe6', 'shield'], 'Di chuyển & Giao thông': ['#9cc9a8', 'hex'] };
  function frame(kind, fill) {
    if (kind === 'shield') return `<path d="M40 6 L68 16 V40 C68 58 56 70 40 76 C24 70 12 58 12 40 V16 Z" fill="${fill}" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>`;
    if (kind === 'hex') return `<path d="M40 5 L70 22 V56 L40 73 L10 56 V22 Z" fill="${fill}" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>`;
    if (kind === 'flower') return Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return `<circle cx="${40 + Math.cos(a) * 22}" cy="${39 + Math.sin(a) * 22}" r="13" fill="${fill}" stroke="${L}" stroke-width="3"/>`; }).join('') + `<circle cx="40" cy="39" r="26" fill="${fill}"/>`;
    return `<circle cx="40" cy="39" r="33" fill="${fill}" stroke="${L}" stroke-width="3"/><circle cx="40" cy="39" r="27" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 5" opacity=".8"/>`;
  }
  function badge(gid, area, on = true, s = 72, giconFn) {
    const [col, kind] = AREA[area] || ['#f6c86e', 'circle'];
    const fill = on ? col : '#e6dccf';
    const tails = `<path d="M24 62 L18 88 L28 82 L33 90 L38 66" fill="${on ? '#d9675f' : '#cfc3b3'}" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/><path d="M56 62 L62 88 L52 82 L47 90 L42 66" fill="${on ? '#5b9cc2' : '#cfc3b3'}" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/>`;
    const inner = on && giconFn ? `<g transform="translate(19 18) scale(1.05)">${giconFn(gid, 40).replace('<svg', '<svg x="0" y="0"')}</g>` : `<text x="40" y="50" text-anchor="middle" font-family="Baloo2,sans-serif" font-weight="900" font-size="30" fill="#b9ab99">?</text>`;
    return sv('0 0 80 92', s, s * 1.15, `<ellipse cx="40" cy="89" rx="22" ry="3" fill="${L}" opacity=".12"/>${tails}${frame(kind, fill)}<circle cx="40" cy="39" r="21" fill="#fffdf8" stroke="${L}" stroke-width="2.5"/>${inner}${on ? shine(24, 20, 5, 2.5) : ''}`);
  }

  // Huy hiệu danh hiệu (5 bậc), mỗi bậc một hình riêng
  const RANK = [
    { col: '#bfe0c6', draw: `<path d="M30 58 h20 l-3 12 h-14z" fill="#e8937a" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 58 V40" stroke="#5f9e6a" stroke-width="4" stroke-linecap="round"/><path d="M40 46 Q26 44 24 32 Q36 32 40 46 Q44 30 58 28 Q56 42 40 46" fill="#8cc49a" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/>` },
    { col: '#ffd9bf', draw: `<ellipse cx="40" cy="52" rx="13" ry="11" fill="#f7b27a" stroke="${L}" stroke-width="2.5"/>${[[26, 38], [35, 31], [45, 31], [54, 38]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5.5" ry="6.5" fill="#f7b27a" stroke="${L}" stroke-width="2.5"/>`).join('')}` },
    { col: '#cfe3f3', draw: `<path d="M22 44 L40 28 L58 44 V64 H22Z" fill="#fffaf2" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/><path d="M18 46 L40 26 L62 46" fill="none" stroke="#d9675f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="40" cy="52" r="5" fill="#ffd35c" stroke="${L}" stroke-width="2"/><path d="M40 57 v6 M40 60 h4" stroke="${L}" stroke-width="2.5" stroke-linecap="round"/>` },
    { col: '#e6d6f3', draw: `<path d="M40 24 L56 30 V44 C56 56 48 62 40 66 C32 62 24 56 24 44 V30 Z" fill="#c9a8dd" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 34l2.6 5.4 5.9.8-4.3 4 1 5.8L40 47.2l-5.2 2.8 1-5.8-4.3-4 5.9-.8z" fill="#ffe27a" stroke="${L}" stroke-width="1.8" stroke-linejoin="round"/>` },
    { col: '#ffe9a8', draw: `${[[22, 46, 10, 18], [33, 38, 9, 26], [43, 32, 10, 32], [54, 42, 9, 22]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#a9cbe6" stroke="${L}" stroke-width="2"/>`).join('')}<path d="M26 30 L30 18 L36 26 L40 14 L44 26 L50 18 L54 30 Z" fill="#ffd34d" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="40" cy="22" r="2.5" fill="#d9675f"/>` },
    // Bậc 6 "Sen Bản Lĩnh": huy chương vàng có mèo
    { col: '#ffd27a', draw: `<circle cx="40" cy="44" r="17" fill="#ffe9a8" stroke="${L}" stroke-width="2.5"/><path d="M29 33 L31 22 L38 29 M51 33 L49 22 L42 29" fill="#f7b27a" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="34" cy="44" r="2.4" fill="${L}"/><circle cx="46" cy="44" r="2.4" fill="${L}"/><path d="M36 51 Q40 54 44 51" fill="none" stroke="${L}" stroke-width="2.2" stroke-linecap="round"/><path d="M22 66 L30 58 M58 66 L50 58" stroke="#d9675f" stroke-width="5" stroke-linecap="round"/>` },
  ];
  function rank(i, s = 48, on = true) {
    const r = RANK[Math.max(0, Math.min(RANK.length - 1, i))];
    return sv('0 0 80 80', s, s, `<circle cx="40" cy="42" r="34" fill="${L}" opacity=".12"/><circle cx="40" cy="40" r="34" fill="${on ? r.col : '#eee5d8'}" stroke="${L}" stroke-width="3"/><circle cx="40" cy="40" r="28" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/><g ${on ? '' : 'opacity=".35" style="filter:grayscale(1)"'}>${r.draw}</g>${on ? shine(24, 20, 6, 3) : ''}`);
  }
  // Huy hiệu Level (khiên có số)
  function levelEmblem(n, col, s = 44, on = true) {
    return sv('0 0 60 64', s, s * 1.07, `<path d="M30 4 L54 12 V32 C54 48 44 56 30 61 C16 56 6 48 6 32 V12 Z" transform="translate(0 2)" fill="${L}" opacity=".15"/><path d="M30 4 L54 12 V32 C54 48 44 56 30 61 C16 56 6 48 6 32 V12 Z" fill="${on ? col : '#e6dccf'}" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M30 10 L48 16 V32 C48 44 40 50 30 54 C20 50 12 44 12 32 V16 Z" fill="none" stroke="#fff" stroke-width="2" opacity=".75"/><text x="30" y="41" text-anchor="middle" font-family="Baloo2,sans-serif" font-weight="900" font-size="24" fill="${L}">${n}</text>${on ? shine(18, 16, 4, 2) : ''}`);
  }
  // Ruy băng tiêu đề kết quả
  function ribbon(text, col = '#d9675f', w = 300) {
    return sv('0 0 300 70', w, w * 70 / 300, `<path d="M8 26 h40 v34 h-40 l12 -17z" fill="${shade(col, .78)}" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M292 26 h-40 v34 h40 l-12 -17z" fill="${shade(col, .78)}" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M36 12 Q150 0 264 12 V50 Q150 38 36 50 Z" fill="${col}" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M48 18 Q150 8 252 18" fill="none" stroke="#fff" stroke-width="2.5" opacity=".5"/><text x="150" y="37" text-anchor="middle" font-family="Baloo2,sans-serif" font-weight="900" font-size="22" fill="#fff">${text}</text>`, text);
  }
  // Ô phần thưởng (icon + số)
  function reward(iconSvg, label, bg = '#fffaf2') {
    return `<span class="rw" style="background:${bg}">${iconSvg}<b>${label}</b></span>`;
  }
  // Pháo giấy: một khoảnh khắc ăn mừng khi qua trạm
  function confetti(root, n = 26) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cols = ['#f6c86e', '#f0a3a8', '#9cc9a8', '#a9cbe6', '#c9a8dd', '#f2a97e'];
    for (let i = 0; i < n; i++) { const p = document.createElement('i'); p.className = 'cf'; const a = (i / n) * Math.PI * 2, d = 90 + (i * 37) % 80;
      p.style.cssText = `background:${cols[i % cols.length]};--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d - 40}px;--r:${(i * 47) % 360}deg;animation-delay:${(i % 5) * 20}ms;${i % 3 ? '' : 'border-radius:50%;'}`;
      root.appendChild(p); setTimeout(() => p.remove(), 1400); }
  }
  return { star, coin, gem, flame, calendar, lock, chest, trophy, badge, rank, levelEmblem, ribbon, reward, confetti, AREA };
})();
