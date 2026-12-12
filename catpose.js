// PROTOTYPE - NOT FOR PRODUCTION
// Bộ dáng hoạt hình của Mochi (nhìn nghiêng 3/4, cùng nét với Mochi đứng thẳng): mỗi dáng có 2–4 khung hình.
// CATPOSE.svg(pose, frame) trả về SVG; CATPOSE.frames[pose] = số khung; CATPOSE.ms[pose] = thời gian mỗi khung.
window.CATPOSE = (() => {
  const L = '#5a3a2e', C = '#fff1dc', P = '#f2a64a', P2 = '#d9822b', F = '#f3dcc0', PK = '#ffb3c1', S = `stroke="${L}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const wrap = g => `<svg class="pose" viewBox="0 0 140 124" aria-hidden="true">${g}</svg>`;
  const shadow = (cx = 70, rx = 46) => `<ellipse cx="${cx}" cy="116" rx="${rx}" ry="6" fill="#6b3a22" opacity=".18"/>`;
  // đầu nhìn nghiêng 3/4 sang phải; eyes: 'open' | 'happy' | 'shut' | 'squeeze' | 'sleep'
  function head(cx, cy, r, eyes = 'open', rot = 0, extra = '') {
    let g = `<g transform="rotate(${rot} ${cx} ${cy})">`;
    g += `<path d="M${cx - r * .75} ${cy - r * .45} L${cx - r * .62} ${cy - r * 1.22} L${cx - r * .1} ${cy - r * .8}Z" fill="${P}" ${S}/><path d="M${cx - r * .6} ${cy - r * .62} L${cx - r * .55} ${cy - r * 1.0} L${cx - r * .28} ${cy - r * .78}Z" fill="${PK}"/>`;
    g += `<path d="M${cx + r * .15} ${cy - r * .85} L${cx + r * .55} ${cy - r * 1.25} L${cx + r * .82} ${cy - r * .5}Z" fill="${C}" ${S}/><path d="M${cx + r * .3} ${cy - r * .82} L${cx + r * .52} ${cy - r * 1.06} L${cx + r * .66} ${cy - r * .62}Z" fill="${PK}"/>`;
    g += `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * .9}" fill="${C}" ${S}/>`;
    g += `<path d="M${cx - r * .95} ${cy - r * .1} Q${cx - r * .7} ${cy - r * .88} ${cx - r * .02} ${cy - r * .86} Q${cx + r * .05} ${cy - r * .35} ${cx - r * .25} ${cy - r * .05} Q${cx - r * .6} ${cy + r * .25} ${cx - r * .95} ${cy + r * .1}Z" fill="${P}"/>`;
    const ex1 = cx + r * .05, ex2 = cx + r * .55, ey = cy - r * .05, er = r * .14;
    const eye = (x) => eyes === 'open' ? `<ellipse cx="${x}" cy="${ey}" rx="${er}" ry="${er * 1.25}" fill="${L}"/><circle cx="${x + er * .35}" cy="${ey - er * .45}" r="${er * .4}" fill="#fff"/>`
      : eyes === 'happy' ? `<path d="M${x - er} ${ey + er * .3} q${er} ${-er * 1.6} ${er * 2} 0" fill="none" stroke="${L}" stroke-width="3" stroke-linecap="round"/>`
      : eyes === 'squeeze' ? `<path d="M${x - er} ${ey - er} l${er * 1.6} ${er} l${-er * 1.6} ${er}" fill="none" stroke="${L}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`
      : `<path d="M${x - er} ${ey} q${er} ${er * 1.3} ${er * 2} 0" fill="none" stroke="${L}" stroke-width="3" stroke-linecap="round"/>`;
    g += eye(ex1) + eye(ex2);
    g += `<ellipse cx="${cx - r * .2}" cy="${cy + r * .32}" rx="${r * .18}" ry="${r * .1}" fill="${PK}" opacity=".85"/><ellipse cx="${cx + r * .72}" cy="${cy + r * .28}" rx="${r * .14}" ry="${r * .09}" fill="${PK}" opacity=".85"/>`;
    g += `<path d="M${cx + r * .78} ${cy + r * .12} q${r * .1} ${-r * .08} ${r * .18} 0 q${-r * .05} ${r * .12} ${-r * .09} ${r * .13}z" fill="#ff7a9a" stroke="${L}" stroke-width="1.8"/>`;
    g += `<path d="M${cx + r * .62} ${cy + r * .34} q${r * .1} ${r * .12} ${r * .2} 0 q${r * .1} ${r * .12} ${r * .18} 0" fill="none" stroke="${L}" stroke-width="2" stroke-linecap="round"/>`;
    g += `<path d="M${cx + r * .95} ${cy + r * .15} l${r * .4} ${-r * .08} M${cx + r * .95} ${cy + r * .28} l${r * .38} ${r * .06}" stroke="${L}" stroke-width="1.6" stroke-linecap="round"/>`;
    return g + extra + '</g>';
  }
  const leg = (x, y0, dx, len, c = C) => `<path d="M${x} ${y0} L${x + dx} ${y0 + len}" stroke="${L}" stroke-width="13" stroke-linecap="round"/><path d="M${x} ${y0} L${x + dx} ${y0 + len}" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`;
  const tail = (d, w = 1) => `<path d="${d}" fill="none" stroke="${L}" stroke-width="${15 * w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${P}" stroke-width="${9 * w}" stroke-linecap="round"/>`;
  const body = (cx, cy, rx, ry, rot = 0) => `<g transform="rotate(${rot} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${C}" ${S}/><path d="M${cx - rx * .85} ${cy - ry * .45} Q${cx - rx * .2} ${cy - ry * 1.15} ${cx + rx * .45} ${cy - ry * .72} Q${cx + rx * .1} ${cy - ry * .25} ${cx - rx * .3} ${cy - ry * .1} Q${cx - rx * .7} ${cy} ${cx - rx * .85} ${cy - ry * .45}Z" fill="${P}"/><path d="M${cx - rx * .1} ${cy - ry * .9} q4 5 0 10 M${cx + rx * .12} ${cy - ry * .82} q4 5 0 9" stroke="${P2}" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;

  const POSES = {
    // đi bộ: 4 khung, chân bước chéo, đuôi vẫy
    walk: f => { const a = [8, 0, -8, 0][f], b = -a, bob = f % 2 ? -2 : 0, sw = [0, 4, 0, -4][f];
      return shadow() + `<g transform="translate(0 ${bob})">` + leg(46, 86, b, 22, F) + leg(84, 86, a, 22, F) + tail(`M30 72 Q${10 + sw} 60 ${16 + sw} 34 Q${22 + sw} 22 ${30 + sw} 30`) + body(60, 76, 36, 22) + leg(52, 88, a, 20) + leg(90, 86, b, 22) + head(104, 50, 26, 'open') + '</g>'; },
    // ăn: cúi đầu vào bát, đầu gật
    eat: f => shadow() + leg(50, 92, -2, 16, F) + leg(84, 94, 4, 14, F) + tail('M28 82 Q8 70 18 50 Q24 40 32 46') + body(58, 84, 34, 19, 6) + leg(56, 94, 2, 14) + leg(90, 96, 2, 12) + head(108, 84 + (f ? 4 : 0), 23, 'happy', 22) + (f ? `<path d="M128 102 l4 -4 M132 106 l5 -2" stroke="#c98a4a" stroke-width="2.4" stroke-linecap="round"/>` : ''),
    // uống: lưỡi thè ra nhịp nhàng
    drink: f => shadow() + leg(50, 92, -2, 16, F) + leg(84, 94, 4, 14, F) + tail('M28 82 Q10 74 16 52 Q22 42 30 48') + body(58, 84, 34, 19, 6) + leg(56, 94, 2, 14) + leg(90, 96, 2, 12) + head(108, 86, 23, 'open', 24) + (f ? `<ellipse cx="128" cy="106" rx="4" ry="6" fill="#ff7a9a" stroke="${L}" stroke-width="1.8"/>` : `<ellipse cx="127" cy="103" rx="3" ry="3" fill="#ff7a9a" stroke="${L}" stroke-width="1.8"/>`),
    // đi vệ sinh: ngồi xổm, đuôi dựng, mắt nhắm chặt, rung nhẹ
    poop: f => `<g transform="translate(${f ? 1.5 : -1.5} 0)">` + shadow(72, 40) + tail('M34 70 Q26 50 30 22', 1) + leg(48, 96, -6, 12, F) + body(62, 84, 30, 22, -24) + leg(78, 92, 2, 18) + leg(90, 92, 4, 18) + head(96, 48, 26, 'squeeze') + `</g>` + (f ? `<path d="M122 26 q4 -6 8 0 M126 16 l2 -6" stroke="${L}" stroke-width="2" stroke-linecap="round" fill="none"/>` : ''),
    // ngủ: cuộn tròn, thở phập phồng
    sleep: f => shadow(70, 50) + `<g transform="translate(70 92) scale(1 ${f ? 1.04 : 1}) translate(-70 -92)">` + `<ellipse cx="66" cy="90" rx="46" ry="${f ? 25 : 24}" fill="${C}" ${S}/><path d="M24 84 Q40 58 80 64 Q66 78 46 84 Q34 92 24 84Z" fill="${P}"/>` + tail('M24 98 Q40 116 80 112 Q100 110 106 104', 1) + head(102, 84, 22, 'sleep', -10) + `</g>`,
    // chơi: rình, nhảy vồ, chụp lông vũ
    play: f => { const toy = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x} ${y} q-6 -16 0 -30 q6 14 0 30z" fill="#c7b4f5" stroke="${L}" stroke-width="2"/><path d="M${x} ${y} v-28" stroke="${L}" stroke-width="1.4"/></g>`;
      if (f === 0) return `<g transform="translate(-8 0)">` + shadow() + toy(126, 108, 20) + leg(50, 92, -10, 14, F) + leg(86, 98, 8, 10, F) + tail('M30 74 Q14 66 12 44 Q18 50 26 52') + body(58, 82, 34, 18, 14) + leg(54, 92, -6, 16) + leg(92, 100, 10, 10) + head(108, 90, 23, 'open', 10) + `</g>`;
      if (f === 1) return `<ellipse cx="80" cy="116" rx="30" ry="5" fill="#6b3a22" opacity=".12"/>` + toy(128, 108, 30) + `<g transform="translate(2 -6) scale(.88) rotate(-14 70 70)">` + leg(40, 80, -16, 18, F) + leg(92, 74, 22, 8, F) + tail('M26 72 Q4 72 0 56') + body(62, 72, 40, 17) + leg(44, 82, -18, 16) + leg(96, 76, 24, 6) + head(112, 56, 24, 'open') + `</g>`;
      return shadow(84) + toy(118, 108, 70) + leg(56, 94, -4, 14, F) + tail('M34 82 Q16 70 22 46 Q28 38 36 44') + body(64, 86, 32, 18, 4) + leg(100, 98, 12, 10) + leg(108, 98, 10, 10) + head(110, 78, 24, 'happy', 8); },
    // học bài: ngồi, đeo kính, cầm sách, lật trang
    study: f => shadow(70, 38) + tail('M40 104 Q14 106 18 80 Q20 70 28 72') + `<path d="M40 112 Q34 76 52 66 Q70 58 88 66 Q104 76 98 112Z" fill="${C}" ${S}/><path d="M44 96 Q46 74 60 68 Q58 84 52 96Z" fill="${P}"/>` + head(72, 42, 28, 'open', 0, `<circle cx="74" cy="41" r="7" fill="none" stroke="${L}" stroke-width="2.2"/><circle cx="88" cy="40" r="7" fill="none" stroke="${L}" stroke-width="2.2"/><path d="M81 40 h0" stroke="${L}" stroke-width="2"/>`) + `<g transform="rotate(-6 74 92)"><path d="M48 80 Q60 74 74 80 Q88 74 100 80 V104 Q88 98 74 104 Q60 98 48 104Z" fill="#fff" ${S}/><path d="M74 80 V104" stroke="${L}" stroke-width="2"/>${f ? `<path d="M74 80 Q84 70 96 76 V98 Q86 94 74 100Z" fill="#fff8ee" ${S}/>` : ''}<path d="M54 86 h14 M54 92 h12 M80 86 h14" stroke="#f2a64a" stroke-width="2"/></g>` + `<ellipse cx="52" cy="96" rx="7" ry="6" fill="${C}" ${S}/><ellipse cx="96" cy="96" rx="7" ry="6" fill="${C}" ${S}/>`,
    // tắm: ngồi trong chậu gỗ, bọt xà phòng
    bath: f => shadow(70, 44) + head(70, 52, 28, f ? 'squeeze' : 'shut', f ? -6 : 6, `<path d="M56 30 q6 -8 14 -2 q6 -8 14 0" fill="#fff" stroke="#9ad8ff" stroke-width="2"/>`) + `<path d="M22 78 h96 l-8 32 q-40 10 -80 0z" fill="#d9a676" ${S}/><path d="M28 92 h84" stroke="#b77d4a" stroke-width="3"/><ellipse cx="70" cy="78" rx="50" ry="9" fill="#e8c39c" ${S}/>` + [[36, 72, 10], [56, 68, 12], [80, 70, 11], [102, 72, 10], [46, 62, 7], [94, 62, 8]].map(([x, y, r], k) => `<circle cx="${x + (f && k % 2 ? 3 : 0)}" cy="${y - (f && k % 2 ? 2 : 0)}" r="${r}" fill="#f3fbff" stroke="#8ccdf0" stroke-width="2"/>`).join(''),
    // vui mừng: nhảy cẫng
    happy: f => shadow(70, f ? 30 : 40) + `<g transform="translate(0 ${f ? -10 : 0})">` + tail(`M34 76 Q${f ? 14 : 20} 60 ${f ? 18 : 24} 36 Q${f ? 26 : 30} 26 ${f ? 36 : 38} 34`) + `<path d="M40 110 Q34 78 52 68 Q70 60 88 68 Q104 78 98 110Z" fill="${C}" ${S}/><path d="M44 96 Q46 76 60 70 Q58 86 52 96Z" fill="${P}"/>` + head(72, 44, 28, 'happy') + `<ellipse cx="54" cy="${f ? 74 : 94}" rx="7" ry="6" fill="${C}" ${S}/><ellipse cx="92" cy="${f ? 74 : 94}" rx="7" ry="6" fill="${C}" ${S}/></g>`,
  };
  const frames = { walk: 4, eat: 2, drink: 2, poop: 2, sleep: 2, play: 3, study: 2, bath: 2, happy: 2 };
  const ms = { walk: 140, eat: 260, drink: 180, poop: 220, sleep: 900, play: 380, study: 700, bath: 220, happy: 260 };
  return { svg: (p, f = 0) => wrap(POSES[p](f % frames[p])), frames, ms, POSES };
})();
