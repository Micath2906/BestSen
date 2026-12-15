// PROTOTYPE - NOT FOR PRODUCTION
// Asset vẽ tay (SVG) cho: 3 hũ tiền, tờ tiền VNĐ, đồ ăn & đồ chăm boss, cảnh bếp nuôi boss,
// phòng thay đồ, và các món đồ xếp vali. Cùng nét viền nâu #5a3a2e với Mochi.
window.HOME = (() => {
  const L = '#5a3a2e';
  const sw = 'stroke="' + L + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

  // ---------- 3 hũ tiền ----------
  const JAR = {
    E: { lid: '#e59a4a', tag: '#fde3c4', ink: '#8a4c14' },
    G: { lid: '#5b9cc2', tag: '#d8ebf7', ink: '#2f6f99' },
    D: { lid: '#5fa77a', tag: '#d8efdf', ink: '#3f7f58' },
  };
  // fill 0..1: mức tiền trong hũ
  function jar(id, fill = 0, s = 120, icon = '') {
    const c = JAR[id], f = Math.max(0, Math.min(1, fill)), top = 150 - f * 92;
    let coins = '';
    if (f > 0) {
      for (let y = 146; y > top + 4; y -= 11) for (let x = 34; x <= 86; x += 13) {
        const jx = x + ((y / 11) % 2 ? 6 : 0);
        if (jx < 92) coins += `<ellipse cx="${jx}" cy="${y}" rx="7.5" ry="4.5" fill="#ffc83d" stroke="#c98a1e" stroke-width="1.6"/>`;
      }
      coins += `<rect x="58" y="${top - 2}" width="22" height="13" rx="3" fill="#9fd6b0" stroke="${L}" stroke-width="2" transform="rotate(-14 69 ${top + 4})"/><path d="M62 ${top + 3} h14" stroke="#3f7f58" stroke-width="1.5" transform="rotate(-14 69 ${top + 4})"/>`;
    }
    return `<svg class="art cut" viewBox="0 0 120 170" width="${s}" height="${s * 170 / 120}" aria-hidden="true">
      <ellipse cx="60" cy="162" rx="44" ry="6" fill="${L}" opacity=".12"/>
      <defs><clipPath id="jc${id}"><path d="M26 50 Q20 58 20 72 V140 Q20 158 40 158 H80 Q100 158 100 140 V72 Q100 58 94 50Z"/></clipPath></defs>
      <path d="M26 50 Q20 58 20 72 V140 Q20 158 40 158 H80 Q100 158 100 140 V72 Q100 58 94 50Z" fill="#eaf6fb" opacity=".9"/>
      <g clip-path="url(#jc${id})">${coins}</g>
      <path d="M26 50 Q20 58 20 72 V140 Q20 158 40 158 H80 Q100 158 100 140 V72 Q100 58 94 50Z" fill="none" ${sw}/>
      <path d="M30 70 Q28 100 32 130" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <rect x="24" y="36" width="72" height="18" rx="7" fill="${c.lid}" ${sw}/>
      <path d="M30 40 h60" stroke="#fff" stroke-width="2.5" opacity=".5" stroke-linecap="round"/>
      <rect x="34" y="84" width="52" height="34" rx="8" fill="${c.tag}" ${sw} opacity=".96"/>
      <g transform="translate(46 88)">${icon || JAR_ICON[id]}</g>
      <path d="M44 26 q16 -14 32 0" fill="none" stroke="${c.lid}" stroke-width="5" stroke-linecap="round"/>
    </svg>`;
  }
  const JAR_ICON = {
    E: `<path d="M14 2 L26 12 V26 H2 V12Z" fill="#fff" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/><rect x="10" y="16" width="8" height="10" fill="#e59a4a" stroke="${L}" stroke-width="2"/>`,
    G: `<path d="M14 2 l3.5 7 7.5 1 -5.5 5 1.5 7.5 -7 -3.7 -7 3.7 1.5 -7.5 -5.5 -5 7.5 -1z" fill="#ffc83d" stroke="${L}" stroke-width="2.2" stroke-linejoin="round"/>`,
    D: `<path d="M14 1 L26 6 V14 Q26 23 14 27 Q2 23 2 14 V6Z" fill="#9fd6b0" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/><path d="M14 8 v12 M8 14 h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  };

  // ---------- Tờ tiền ----------
  const BILL = { 1000000: ['#b7e3c6', '#3f7f58'], 500000: ['#bfdcf2', '#2f6f99'], 200000: ['#f6d3b0', '#a35f1f'], 100000: ['#e2d3f0', '#6b4c8a'], 50000: ['#f8cdd3', '#a8434f'], 20000: ['#cfe6ef', '#2f6f7f'], 10000: ['#efe4bf', '#7a6420'] };
  function bill(v, w = 92) {
    const [bg, ink] = BILL[v] || ['#eee', L], t = v >= 1000000 ? (v / 1000000) + ' triệu' : (v / 1000) + 'k';
    return `<svg class="art cut" viewBox="0 0 92 46" width="${w}" height="${w / 2}" aria-hidden="true"><rect x="2" y="2" width="88" height="42" rx="7" fill="${bg}" ${sw}/><rect x="8" y="8" width="76" height="30" rx="5" fill="none" stroke="${ink}" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="24" cy="23" r="10" fill="#fffdf4" stroke="${ink}" stroke-width="2"/><text x="24" y="28" text-anchor="middle" font-size="13" font-weight="900" fill="${ink}" font-family="Nunito,sans-serif">đ</text><text x="60" y="29" text-anchor="middle" font-size="15" font-weight="900" fill="${ink}" font-family="Nunito,sans-serif">${t}</text></svg>`;
  }

  // ---------- Đồ ăn & đồ chăm boss (viewBox 60x60) ----------
  const ITEM = {
    hat: `<path d="M14 14 h32 l4 40 h-40z" fill="#f2b45a" ${sw}/><path d="M14 14 l4 -8 h24 l4 8" fill="#e59a4a" ${sw}/><circle cx="30" cy="32" r="9" fill="#fffdf4" stroke="${L}" stroke-width="2.4"/><path d="M24 31 q6 -6 12 0 q-6 6 -12 0z M36 31 l3 -3 v6z" fill="#5b9cc2"/><circle cx="20" cy="48" r="2.6" fill="#a35f1f"/><circle cx="27" cy="50" r="2.6" fill="#a35f1f"/><circle cx="36" cy="49" r="2.6" fill="#a35f1f"/>`,
    pate: `<ellipse cx="30" cy="22" rx="20" ry="7" fill="#d9dde3" ${sw}/><path d="M10 22 V44 Q30 54 50 44 V22" fill="#f6d3b0" ${sw}/><path d="M10 30 Q30 38 50 30 V38 Q30 46 10 38Z" fill="#5b9cc2" stroke="${L}" stroke-width="2"/><path d="M22 34 q8 -5 16 0 q-8 5 -16 0z" fill="#fff"/><ellipse cx="30" cy="22" rx="13" ry="4" fill="#c7ccd4"/><path d="M38 18 l8 -6" stroke="${L}" stroke-width="3" stroke-linecap="round"/>`,
    ca: `<ellipse cx="30" cy="42" rx="26" ry="10" fill="#fff" ${sw}/><ellipse cx="30" cy="40" rx="18" ry="6" fill="#e8f1f6"/><path d="M10 34 Q24 20 40 30 L50 22 L48 34 L50 44 L40 38 Q24 46 10 34Z" fill="#f2a97e" ${sw}/><circle cx="18" cy="32" r="2" fill="${L}"/><path d="M26 28 q4 6 0 11 M33 29 q4 5 0 10" stroke="#c9766f" stroke-width="2" fill="none"/><path d="M20 14 q3 -5 0 -9 M30 16 q3 -5 0 -9" stroke="#c9b9a2" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    sua: `<path d="M18 18 h24 v36 h-24z" fill="#fff" ${sw}/><path d="M18 18 l6 -10 h12 l6 10" fill="#d8ebf7" ${sw}/><rect x="26" y="4" width="8" height="5" rx="1.5" fill="#5b9cc2" stroke="${L}" stroke-width="2"/><path d="M18 34 q12 -6 24 0 v10 q-12 6 -24 0z" fill="#9ad0f5" stroke="${L}" stroke-width="2"/><path d="M26 40 q4 -6 8 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="25" cy="38" r="1.4" fill="#fff"/><circle cx="35" cy="38" r="1.4" fill="#fff"/>`,
    snack: `<path d="M6 30 Q18 16 34 24 L46 16 L44 30 L46 44 L34 36 Q18 44 6 30Z" fill="#e0a067" ${sw}/><circle cx="14" cy="28" r="2.2" fill="${L}"/><path d="M20 26 h12 M20 32 h12" stroke="#c98a4a" stroke-width="2.2" stroke-dasharray="3 3"/><path d="M50 10 l2 4 4 .5 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -.5z" fill="#ffc83d" stroke="${L}" stroke-width="1.6"/>`,
    sua_tam: `<rect x="18" y="20" width="24" height="36" rx="8" fill="#f8cdd3" ${sw}/><rect x="24" y="10" width="12" height="12" rx="2" fill="#fff" ${sw}/><path d="M36 14 h10 v4" fill="none" ${sw}/><rect x="22" y="30" width="16" height="16" rx="4" fill="#fff" stroke="${L}" stroke-width="2"/><circle cx="27" cy="37" r="2.6" fill="#9ad0f5"/><circle cx="33" cy="40" r="2" fill="#9ad0f5"/><circle cx="48" cy="28" r="4" fill="#eaf6fb" stroke="#9ad0f5" stroke-width="2"/><circle cx="52" cy="38" r="2.6" fill="#eaf6fb" stroke="#9ad0f5" stroke-width="1.6"/>`,
    cat_vs: `<path d="M14 16 h32 l-3 40 h-26z" fill="#cfe2fb" ${sw}/><path d="M14 16 l4 -8 h24 l4 8" fill="#8fb8de" ${sw}/><circle cx="30" cy="36" r="9" fill="#fff" stroke="${L}" stroke-width="2.2"/><path d="M24 38 q6 -8 12 0" fill="#f2dfb8" stroke="${L}" stroke-width="1.6"/><circle cx="20" cy="50" r="2.4" fill="#e8cfa4"/><circle cx="28" cy="52" r="2.4" fill="#e8cfa4"/><circle cx="38" cy="50" r="2.4" fill="#e8cfa4"/>`,
    can_cau: `<path d="M10 54 L42 10" stroke="#c98a4a" stroke-width="5" stroke-linecap="round"/><path d="M10 54 L42 10" stroke="${L}" stroke-width="1.6" stroke-linecap="round" opacity=".4"/><path d="M42 10 Q54 20 48 34" fill="none" stroke="${L}" stroke-width="2"/><path d="M48 34 l-5 6 4 3 3 -4 3 4 4 -3 -5 -6z" fill="#f0a3a8" stroke="${L}" stroke-width="2" stroke-linejoin="round"/><path d="M44 42 q-4 8 2 12 M50 42 q4 8 -1 12" stroke="#c7a4ff" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
    thu_y: `<rect x="8" y="18" width="44" height="34" rx="8" fill="#fff" ${sw}/><path d="M22 18 v-6 h16 v6" fill="none" ${sw}/><path d="M30 26 v18 M21 35 h18" stroke="#d9675f" stroke-width="6" stroke-linecap="round"/>`,
  };
  const item = (id, s = 52) => `<svg class="art cut" viewBox="0 0 60 60" width="${s}" height="${s}" aria-hidden="true">${ITEM[id] || ''}</svg>`;

  // Bát ăn trong cảnh bếp, đổ đầy theo loại đồ ăn
  function bowlFill(food) {
    if (food === 'hat') return [0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${-16 + i * 5.4}" cy="${-4 - (i % 2) * 3}" r="3.6" fill="#a35f1f" stroke="${L}" stroke-width="1"/>`).join('');
    if (food === 'pate') return `<path d="M-18 -2 Q0 -14 18 -2Z" fill="#e7a98a" stroke="${L}" stroke-width="1.6"/>`;
    if (food === 'ca') return `<path d="M-18 -4 Q-6 -14 6 -8 L14 -14 L13 -4 L14 4 L6 -1 Q-6 4 -18 -4Z" fill="#f2a97e" stroke="${L}" stroke-width="1.6"/>`;
    if (food === 'sua') return `<ellipse cx="0" cy="-3" rx="18" ry="4" fill="#fff" stroke="#9ad0f5" stroke-width="1.6"/>`;
    if (food === 'snack') return `<path d="M-10 -4 Q-2 -12 6 -6 L12 -10 L11 -4 L12 2 L6 -2 Q-2 4 -10 -4Z" fill="#e0a067" stroke="${L}" stroke-width="1.4"/>`;
    return '';
  }

  // ---------- Cảnh bếp nuôi boss (400x260) ----------
  function kitchen(opt = {}) {
    let g = `<rect width="400" height="260" fill="#fdecd8"/>`;
    // giấy dán tường caro + gạch men
    for (let x = 0; x < 400; x += 24) g += `<path d="M${x} 0 V150" stroke="#f6dcc0" stroke-width="10"/>`;
    g += `<path d="M0 104 H400 V150 H0Z" fill="#fff6ea"/>`;
    for (let x = 0; x < 400; x += 26) for (let y = 104; y < 150; y += 23) g += `<rect x="${x + 1}" y="${y + 1}" width="24" height="21" rx="3" fill="#fffaf2" stroke="#ecdcc6" stroke-width="1.5"/>`;
    g += `<path d="M0 150 H400 V260 H0Z" fill="#e8c49c"/>`;
    for (let x = -40; x < 440; x += 40) for (let y = 150; y < 260; y += 28) g += `<rect x="${x + ((y - 150) / 28 % 2 ? 20 : 0)}" y="${y}" width="40" height="28" fill="${((x / 40 + (y - 150) / 28) | 0) % 2 ? '#e3ba8e' : '#ecca9f'}"/>`;
    g += `<path d="M0 150 H400" stroke="${L}" stroke-width="4"/>`;
    // cửa sổ có rèm
    g += `<rect x="150" y="18" width="100" height="70" rx="10" fill="#bfe7ff" ${sw}/><circle cx="222" cy="40" r="10" fill="#ffe27a"/><path d="M164 70 q10 -10 20 -2 q8 -8 18 2z" fill="#fff"/><path d="M200 18 V88 M150 53 H250" stroke="${L}" stroke-width="3"/><path d="M142 14 H258 V30 Q230 40 200 30 Q170 40 142 30Z" fill="#f0a3a8" ${sw}/><path d="M154 92 h92" stroke="#c98a4a" stroke-width="6" stroke-linecap="round"/><path d="M184 92 v-10 q6 -10 12 0 v10" fill="#9cc9a8" stroke="${L}" stroke-width="2.4"/>`;
    // kệ treo có hũ gia vị
    g += `<rect x="20" y="58" width="104" height="8" rx="3" fill="#c98a4a" ${sw}/>` + [0, 1, 2, 3].map(i => `<rect x="${28 + i * 24}" y="${38 + (i % 2) * 4}" width="16" height="${20 - (i % 2) * 4}" rx="4" fill="${['#f6c86e', '#9cc9a8', '#f2a97e', '#c9a8dd'][i]}" ${sw}/>`).join('');
    // tủ lạnh mini
    g += `<rect x="300" y="60" width="74" height="118" rx="12" fill="#d8ebf7" ${sw}/><path d="M300 104 H374" stroke="${L}" stroke-width="3"/><path d="M362 72 v20 M362 116 v24" stroke="${L}" stroke-width="4" stroke-linecap="round"/><circle cx="322" cy="80" r="6" fill="#f0a3a8" stroke="${L}" stroke-width="2"/><rect x="312" y="118" width="22" height="16" rx="3" fill="#fff" stroke="${L}" stroke-width="2"/>`;
    // thảm ăn + bát nước
    g += `<ellipse cx="96" cy="222" rx="74" ry="20" fill="#9cc9a8" ${sw}/><ellipse cx="96" cy="222" rx="58" ry="13" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="7 6"/>`;
    g += `<path d="M118 208 h36 l-6 16 h-24z" fill="#7cb8f2" ${sw}/><ellipse cx="136" cy="208" rx="18" ry="4" fill="#cfeaff" stroke="${L}" stroke-width="2"/>`;
    // bát ăn (vị trí cố định để thả đồ ăn)
    g += `<g transform="translate(70 214)">${bowlFill(opt.bowl)}<path d="M-24 -6 h48 l-8 18 h-32z" fill="#ff8a7a" ${sw}/><path d="M-12 2 q4 4 8 0 M4 2 q4 4 8 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
    if (opt.bubbles) g += Array.from({ length: 9 }, (_, i) => `<circle cx="${200 + Math.cos(i * 1.9) * 60}" cy="${150 + Math.sin(i * 2.3) * 40}" r="${6 + (i % 3) * 4}" fill="#eaf6fb" stroke="#9ad0f5" stroke-width="2" opacity=".9"/>`).join('');
    g += `<defs><radialGradient id="ksun" cx=".5" cy=".15" r=".8"><stop offset="0" stop-color="#fff3c4" stop-opacity=".5"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient></defs><rect width="400" height="260" fill="url(#ksun)"/>`;
    return `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`;
  }

  // ---------- Phòng thay đồ (400x260) ----------
  function dressing() {
    let g = `<rect width="400" height="260" fill="#f6e1ec"/>`;
    for (let x = 0; x < 400; x += 30) g += `<path d="M${x} 0 V150" stroke="#f0d2e0" stroke-width="12"/>`;
    for (let x = 15; x < 400; x += 60) for (let y = 20; y < 140; y += 40) g += `<path d="M${x} ${y} l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1z" fill="#fff" opacity=".7"/>`;
    g += `<path d="M0 150 H400 V260 H0Z" fill="#d9b48c"/>`;
    for (let y = 165; y < 260; y += 22) g += `<path d="M0 ${y} H400" stroke="#cfa57a" stroke-width="3"/>`;
    g += `<path d="M0 150 H400" stroke="${L}" stroke-width="4"/>`;
    // tủ quần áo mở cửa
    g += `<rect x="16" y="30" width="118" height="168" rx="10" fill="#e0a067" ${sw}/><rect x="26" y="40" width="98" height="148" rx="6" fill="#fbe6cf" ${sw}/><path d="M30 58 H120" stroke="${L}" stroke-width="3.5" stroke-linecap="round"/>`;
    const cloth = [['#f0a3a8', 38], ['#9ad0f5', 60], ['#f6c86e', 82], ['#9cc9a8', 104]];
    cloth.forEach(([c, x]) => { g += `<path d="M${x} 58 v5 M${x - 9} 70 l9 -7 l9 7" fill="none" stroke="${L}" stroke-width="2.4"/><path d="M${x - 12} 70 h24 l3 40 h-30z" fill="${c}" ${sw}/>`; });
    g += `<rect x="32" y="146" width="86" height="34" rx="5" fill="#f2c79a" ${sw}/><circle cx="75" cy="163" r="3" fill="${L}"/>`;
    g += `<path d="M16 30 L-6 40 V206 L16 198Z" fill="#c98a4a" ${sw}/><path d="M134 30 L156 40 V206 L134 198Z" fill="#c98a4a" ${sw}/>`;
    // gương đứng
    g += `<path d="M338 210 l-14 30 M362 210 l14 30" stroke="${L}" stroke-width="5" stroke-linecap="round"/><ellipse cx="350" cy="126" rx="38" ry="86" fill="#f6c86e" ${sw}/><ellipse cx="350" cy="126" rx="29" ry="76" fill="#dff2fb" ${sw}/><path d="M334 80 q-6 30 0 60" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/><path d="M346 70 l6 -6" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
    // thảm tròn + đèn
    g += `<ellipse cx="226" cy="228" rx="96" ry="22" fill="#c9a8dd" ${sw}/><ellipse cx="226" cy="228" rx="72" ry="14" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="8 6"/>`;
    g += `<path d="M226 0 V24" stroke="${L}" stroke-width="2.4"/><path d="M206 40 Q226 16 246 40Z" fill="#fff1a8" ${sw}/><circle cx="226" cy="44" r="5" fill="#ffe27a"/>`;
    return `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`;
  }

  // ---------- Đồ xếp vali (1 ô = 40 đơn vị) ----------
  const PACK = {
    thuoc: `<rect x="4" y="10" width="72" height="64" rx="14" fill="#f0a3a8" ${sw}/><path d="M10 22 H70" stroke="${L}" stroke-width="2.4" stroke-dasharray="4 4"/><rect x="54" y="14" width="8" height="12" rx="3" fill="#ffd34d" stroke="${L}" stroke-width="2"/><rect x="26" y="34" width="28" height="28" rx="7" fill="#fff" stroke="${L}" stroke-width="2.4"/><path d="M40 39 v18 M31 48 h18" stroke="#d9675f" stroke-width="5" stroke-linecap="round"/>`,
    ao: `<rect x="6" y="40" width="108" height="34" rx="8" fill="#f6c86e" ${sw}/><path d="M48 40 v10 l12 6 12 -6 v-10" fill="#fff6dc" stroke="${L}" stroke-width="2.4"/><rect x="12" y="10" width="96" height="34" rx="8" fill="#9ad0f5" ${sw}/><path d="M46 10 v10 l14 7 14 -7 v-10" fill="#e8f5ff" stroke="${L}" stroke-width="2.4"/><circle cx="60" cy="34" r="2.4" fill="${L}"/><path d="M20 58 h18 M86 58 h18" stroke="#e0a21a" stroke-width="2.4" stroke-linecap="round"/>`,
    nhiet: `<rect x="8" y="12" width="64" height="16" rx="8" fill="#fff" ${sw}/><rect x="24" y="15" width="26" height="10" rx="2" fill="#bfe7ff" stroke="${L}" stroke-width="1.8"/><text x="37" y="23.5" text-anchor="middle" font-size="8" font-weight="900" fill="${L}" font-family="sans-serif">37.0</text><path d="M60 20 h6" stroke="#5b9cc2" stroke-width="4" stroke-linecap="round"/><circle cx="14" cy="20" r="3" fill="#d9675f"/>`,
    giay: `<rect x="4" y="6" width="50" height="30" rx="5" fill="#fff6dc" ${sw}/><circle cx="16" cy="20" r="6" fill="#f2b45a" stroke="${L}" stroke-width="2"/><path d="M26 16 h22 M26 24 h16" stroke="${L}" stroke-width="2.4" stroke-linecap="round"/><rect x="34" y="12" width="42" height="26" rx="5" fill="#9fd6b0" ${sw}/><text x="55" y="29" text-anchor="middle" font-size="10" font-weight="900" fill="#1f5133" font-family="sans-serif">BHYT</text>`,
    sac: `<rect x="8" y="6" width="20" height="20" rx="5" fill="#fff" ${sw}/><path d="M14 6 v-3 M22 6 v-3" stroke="${L}" stroke-width="2.4"/><path d="M18 26 Q18 36 28 34 Q36 32 30 26 Q24 20 32 18" fill="none" stroke="#5b9cc2" stroke-width="3" stroke-linecap="round"/><path d="M18 12 l-3 6 h6 l-3 6" fill="none" stroke="#e59a4a" stroke-width="2"/>`,
    khau: `<path d="M8 12 Q20 6 32 12 V26 Q20 34 8 26Z" fill="#d8efdf" ${sw}/><path d="M8 16 Q2 18 4 24 L8 24 M32 16 Q38 18 36 24 L32 24" fill="none" stroke="${L}" stroke-width="2"/><path d="M12 16 h16 M12 21 h16" stroke="#5fa77a" stroke-width="1.8"/>`,
    banchai: `<rect x="6" y="6" width="10" height="66" rx="5" fill="#9ad0f5" ${sw}/><rect x="4" y="6" width="14" height="16" rx="3" fill="#fff" stroke="${L}" stroke-width="2"/><path d="M7 10 h8 M7 14 h8 M7 18 h8" stroke="#9ad0f5" stroke-width="1.6"/><rect x="22" y="22" width="14" height="50" rx="5" fill="#fff" ${sw}/><rect x="22" y="22" width="14" height="14" rx="4" fill="#f0a3a8" stroke="${L}" stroke-width="2"/><path d="M26 50 h6" stroke="#5fa77a" stroke-width="3" stroke-linecap="round"/>`,
    gau: `<circle cx="30" cy="22" r="14" fill="#c98a5a" ${sw}/><circle cx="90" cy="22" r="14" fill="#c98a5a" ${sw}/><circle cx="30" cy="22" r="7" fill="#e9b68a"/><circle cx="90" cy="22" r="7" fill="#e9b68a"/><circle cx="60" cy="48" r="34" fill="#c98a5a" ${sw}/><ellipse cx="60" cy="96" rx="40" ry="20" fill="#c98a5a" ${sw}/><ellipse cx="60" cy="58" rx="14" ry="10" fill="#e9b68a" stroke="${L}" stroke-width="2.4"/><circle cx="60" cy="54" r="3.5" fill="${L}"/><circle cx="46" cy="42" r="3.5" fill="${L}"/><circle cx="74" cy="42" r="3.5" fill="${L}"/><path d="M42 74 q18 10 36 0" fill="#f0a3a8" stroke="${L}" stroke-width="2.4"/><circle cx="26" cy="96" r="10" fill="#e9b68a" stroke="${L}" stroke-width="2.4"/><circle cx="94" cy="96" r="10" fill="#e9b68a" stroke="${L}" stroke-width="2.4"/>`,
  };
  // vẽ món vali: w,h theo ô gốc; rot = xoay 90 độ
  function pack(id, w0, h0, rot) {
    const W = w0 * 40, H = h0 * 40;
    return rot ? `<svg class="art cut" viewBox="0 0 ${H} ${W}" preserveAspectRatio="none" aria-hidden="true"><g transform="translate(${H} 0) rotate(90)">${PACK[id]}</g></svg>`
      : `<svg class="art cut" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${PACK[id]}</svg>`;
  }
  // Vali mở nắp (nền), lưới nằm bên trong phần thân
  const suitcaseLid = `<svg viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true"><rect x="6" y="6" width="288" height="62" rx="16" fill="#e59a4a" ${sw}/><rect x="18" y="16" width="264" height="44" rx="10" fill="#f6c86e" stroke="${L}" stroke-width="2.4"/><path d="M18 38 h264" stroke="#e59a4a" stroke-width="3" stroke-dasharray="10 8"/><rect x="128" y="2" width="44" height="14" rx="7" fill="#c9834a" ${sw}/><rect x="60" y="16" width="14" height="44" fill="#c9834a" stroke="${L}" stroke-width="2"/><rect x="226" y="16" width="14" height="44" fill="#c9834a" stroke="${L}" stroke-width="2"/></svg>`;

  // Thẻ thuốc pha 1 (vẽ riêng từng loại)
  const MED = {
    para: `<rect x="6" y="8" width="58" height="36" rx="7" fill="#fff" ${sw}/><rect x="6" y="8" width="58" height="11" rx="5" fill="#9ad0f5" stroke="${L}" stroke-width="2.4"/>` + [0, 1, 2, 3].map(i => `<circle cx="${17 + i * 12}" cy="31" r="4.5" fill="#fff" stroke="${L}" stroke-width="2"/>`).join(''),
    ores: `<path d="M14 6 h42 l-3 40 h-36z" fill="#ffe08a" ${sw}/><path d="M14 6 l3 -3 h36 l3 3" fill="none" stroke="${L}" stroke-width="2"/><path d="M24 24 q11 -10 22 0 q-11 12 -22 0z" fill="#9ad0f5" stroke="${L}" stroke-width="2"/>`,
    berb: `<rect x="20" y="14" width="30" height="34" rx="7" fill="#ffd0a0" ${sw}/><rect x="22" y="4" width="26" height="12" rx="3" fill="#e59a4a" ${sw}/><rect x="25" y="24" width="20" height="14" rx="3" fill="#fff" stroke="${L}" stroke-width="2"/>`,
    povi: `<path d="M22 18 h26 v28 q0 4 -4 4 h-18 q-4 0 -4 -4z" fill="#c98a5a" ${sw}/><path d="M28 18 v-8 h14 v8" fill="#fff" ${sw}/><rect x="26" y="26" width="18" height="12" rx="3" fill="#fff" stroke="${L}" stroke-width="2"/><path d="M35 28 v8 M31 32 h8" stroke="#d9675f" stroke-width="2.4" stroke-linecap="round"/>`,
  };
  const med = (id, s = 72) => `<svg class="art cut" viewBox="0 0 70 52" width="${s}" height="${s * 52 / 70}" aria-hidden="true">${MED[id]}</svg>`;

  // Biểu tượng chỉ số boss
  const STAT = {
    no: `<path d="M3 12 Q10 3 18 9 L23 4 L22 12 L23 20 L18 15 Q10 21 3 12Z" fill="#f2a97e" stroke="${L}" stroke-width="2" stroke-linejoin="round"/>`,
    vui: `<path d="M12 21 C4 15 2 10 5 6 C8 3 11 5 12 7 C13 5 16 3 19 6 C22 10 20 15 12 21Z" fill="#f0a3a8" stroke="${L}" stroke-width="2" stroke-linejoin="round"/>`,
    sach: `<circle cx="9" cy="14" r="6" fill="#eaf6fb" stroke="#5b9cc2" stroke-width="2"/><circle cx="17" cy="8" r="4" fill="#eaf6fb" stroke="#5b9cc2" stroke-width="2"/><circle cx="18" cy="18" r="2.6" fill="#eaf6fb" stroke="#5b9cc2" stroke-width="1.6"/>`,
    nuoc: `<path d="M12 3 C12 3 19 11 19 15 a7 7 0 0 1 -14 0 C5 11 12 3 12 3Z" fill="#9ad8ff" stroke="${L}" stroke-width="2" stroke-linejoin="round"/><path d="M9 15 q0 3 3 3.5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    vs: `<path d="M3 13 h18 l-2 7 h-14z" fill="#8fb8de" stroke="${L}" stroke-width="2" stroke-linejoin="round"/><path d="M5 13 q3 -4 6 0 q3 -4 6 0 q2 -2 3 0" fill="#f2dfb8" stroke="${L}" stroke-width="1.6"/>`,
    nang: `<path d="M15 3 a9 9 0 1 0 6 13 a7 7 0 1 1 -6 -13z" fill="#ffd34d" stroke="${L}" stroke-width="2" stroke-linejoin="round"/>`,
    hp: `<rect x="3" y="3" width="18" height="18" rx="5" fill="#fff" stroke="${L}" stroke-width="2"/><path d="M12 7 v10 M7 12 h10" stroke="#d9675f" stroke-width="3.4" stroke-linecap="round"/>`,
  };
  const stat = (k, s = 24) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${STAT[k]}</svg>`;

  // Nhà Mochi: 3 biểu tượng cho các cảnh
  const NAV = {
    pet: `<ellipse cx="16" cy="22" rx="12" ry="5" fill="#ff8a7a" stroke="${L}" stroke-width="2.2"/><path d="M6 18 h20 l-3 7 h-14z" fill="#ff8a7a" stroke="${L}" stroke-width="2.2" stroke-linejoin="round"/><path d="M8 12 Q14 4 22 9 L26 5 L25 12 L26 18 L22 14 Q14 19 8 12Z" fill="#f2b45a" stroke="${L}" stroke-width="2" stroke-linejoin="round"/>`,
    dress: `<path d="M16 6 v4 M8 14 l8 -5 8 5" fill="none" stroke="${L}" stroke-width="2.2" stroke-linecap="round"/><path d="M6 14 h20 l2 14 h-24z" fill="#f0a3a8" stroke="${L}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="16" cy="5" r="2.4" fill="none" stroke="${L}" stroke-width="2"/>`,
    decor: `<path d="M6 28 h20" stroke="${L}" stroke-width="2.4" stroke-linecap="round"/><path d="M10 28 l-2 -8 h16 l-2 8" fill="#e8876a" stroke="${L}" stroke-width="2.2" stroke-linejoin="round"/><path d="M16 20 Q8 14 11 6 Q16 12 16 20 Q16 10 22 6 Q24 14 16 20" fill="#6cc48a" stroke="${L}" stroke-width="2" stroke-linejoin="round"/>`,
  };
  const nav = (k, s = 30) => `<svg viewBox="0 0 32 32" width="${s}" height="${s}" aria-hidden="true">${NAV[k]}</svg>`;

  return { jar, JAR, bill, item, ITEM, kitchen, dressing, pack, PACK, suitcaseLid, med, stat, nav, bowlFill };
})();
