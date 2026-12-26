// PROTOTYPE - NOT FOR PRODUCTION
// Bộ hình hoạt hình 2D vẽ bằng SVG: nét viền nâu tròn, má hồng, mắt to long lanh.
// Mọi nhân vật có dáng riêng (không tô lại một hình cho nhân vật khác).
window.ART = (() => {
  const L = '#5a3a2e'; // màu viền chung
  const sw = 'stroke="' + L + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

  // ---------- Mặt (dùng chung cho thú) ----------
  function eyes(mood, cx1, cx2, cy, s = 1) {
    const e = (cx) => `<ellipse cx="${cx}" cy="${cy}" rx="${5 * s}" ry="${6.5 * s}" fill="#2d1f18"/><circle cx="${cx - 1.6 * s}" cy="${cy - 2.6 * s}" r="${2 * s}" fill="#fff"/><circle cx="${cx + 1.8 * s}" cy="${cy + 2 * s}" r="${.9 * s}" fill="#fff"/>`;
    const arc = (cx, up) => `<path d="M${cx - 6 * s} ${cy + (up ? 2 : -1)} Q${cx} ${cy + (up ? -6 : 5) * s} ${cx + 6 * s} ${cy + (up ? 2 : -1)}" fill="none" stroke="#2d1f18" stroke-width="3" stroke-linecap="round"/>`;
    if (mood === 'happy' || mood === 'love') return arc(cx1, true) + arc(cx2, true);
    if (mood === 'cry') return arc(cx1, false) + arc(cx2, false) + `<path d="M${cx1 - 2} ${cy + 4} q-3 10 1 18" stroke="#7cc8f2" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${cx2 + 2} ${cy + 4} q3 10 -1 18" stroke="#7cc8f2" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    if (mood === 'shock') return `<circle cx="${cx1}" cy="${cy}" r="${7 * s}" fill="#fff" stroke="#2d1f18" stroke-width="2.5"/><circle cx="${cx1}" cy="${cy}" r="${2.6 * s}" fill="#2d1f18"/><circle cx="${cx2}" cy="${cy}" r="${7 * s}" fill="#fff" stroke="#2d1f18" stroke-width="2.5"/><circle cx="${cx2}" cy="${cy}" r="${2.6 * s}" fill="#2d1f18"/>`;
    if (mood === 'sleep') return `<path d="M${cx1 - 6} ${cy} h12 M${cx2 - 6} ${cy} h12" stroke="#2d1f18" stroke-width="3" stroke-linecap="round"/>`;
    if (mood === 'sad' || mood === 'grey') return e(cx1) + e(cx2) + `<path d="M${cx1 - 8} ${cy - 11} l9 3 M${cx2 + 8} ${cy - 11} l-9 3" stroke="${L}" stroke-width="2.5" stroke-linecap="round"/><path d="M${cx1 + 3} ${cy + 7} q-2 6 0 9" stroke="#7cc8f2" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    if (mood === 'cool') return `<rect x="${cx1 - 10}" y="${cy - 6}" width="20" height="12" rx="5" fill="#2b2b33"/><rect x="${cx2 - 10}" y="${cy - 6}" width="20" height="12" rx="5" fill="#2b2b33"/><path d="M${cx1 + 10} ${cy - 2} H${cx2 - 10}" stroke="#2b2b33" stroke-width="3"/><path d="M${cx1 - 6} ${cy - 3} l4 0" stroke="#fff" stroke-width="2"/>`;
    return e(cx1) + e(cx2);
  }
  function mouth(mood, cx, cy) {
    if (mood === 'shock') return `<ellipse cx="${cx}" cy="${cy + 5}" rx="4.5" ry="5.5" fill="#7a2e2e" stroke="${L}" stroke-width="2"/>`;
    if (mood === 'sad' || mood === 'cry' || mood === 'grey') return `<path d="M${cx - 6} ${cy + 7} Q${cx} ${cy + 1} ${cx + 6} ${cy + 7}" fill="none" stroke="${L}" stroke-width="2.5" stroke-linecap="round"/>`;
    if (mood === 'happy' || mood === 'love') return `<path d="M${cx - 7} ${cy + 2} Q${cx - 3.5} ${cy + 11} ${cx} ${cy + 3} Q${cx + 3.5} ${cy + 11} ${cx + 7} ${cy + 2}" fill="#e86a7a" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/>`;
    return `<path d="M${cx - 6} ${cy + 2} Q${cx - 3} ${cy + 6} ${cx} ${cy + 2} Q${cx + 3} ${cy + 6} ${cx + 6} ${cy + 2}" fill="none" stroke="${L}" stroke-width="2.5" stroke-linecap="round"/>`;
  }
  const cheeks = (x1, x2, y) => `<ellipse cx="${x1}" cy="${y}" rx="6" ry="4" fill="#ff8fa3" opacity=".55"/><ellipse cx="${x2}" cy="${y}" rx="6" ry="4" fill="#ff8fa3" opacity=".55"/>`;

  // ---------- Phụ kiện đội đầu / mặt / cổ ----------
  function wearHead(w) {
    if (w === 'mu_len') return `<path d="M27 40 Q30 8 60 8 Q90 8 93 40 Z" fill="#e85d5d" ${sw}/><path d="M26 40 h68" stroke="#fff5e8" stroke-width="9" stroke-linecap="round"/><path d="M26 40 h68" fill="none" stroke="${L}" stroke-width="0"/><circle cx="60" cy="7" r="8" fill="#fff5e8" ${sw}/><path d="M42 18 l4 14 M58 13 l2 16 M75 17 l-3 14" stroke="#c94747" stroke-width="3" stroke-linecap="round"/>`;
    if (w === 'mu_bao_hiem') return `<path d="M24 44 Q24 10 60 10 Q96 10 96 44 Z" fill="#ffc83d" ${sw}/><path d="M22 44 H98" stroke="${L}" stroke-width="5" stroke-linecap="round"/><path d="M40 20 Q50 14 62 15" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="54" y="18" width="12" height="7" rx="3" fill="#4a90d9"/>`;
    if (w === 'mu_tham_tu') return `<path d="M24 40 Q28 12 60 12 Q92 12 96 40 Z" fill="#a0784d" ${sw}/><path d="M18 40 Q60 50 102 40" fill="#8a6440" ${sw}/><path d="M28 34 H92" stroke="#5b3a28" stroke-width="5"/>`;
    if (w === 'mu_bac_si') return `<path d="M30 36 Q30 14 60 14 Q90 14 90 36 Z" fill="#ffffff" ${sw}/><path d="M60 20 c-5 -5 -11 1 -6 6 l6 6 l6 -6 c5 -5 -1 -11 -6 -6z" fill="#ff6b81"/>`;
    if (w === 'mu_phi_hanh') return `<circle cx="60" cy="52" r="44" fill="#cfefff" fill-opacity=".35" ${sw}/><path d="M28 28 Q36 16 50 12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if (w === 'vuong_mien') return `<path d="M36 28 L40 8 L50 20 L60 4 L70 20 L80 8 L84 28 Z" fill="#ffd34d" ${sw}/><circle cx="60" cy="14" r="3" fill="#e85d5d"/>`;
    return '';
  }
  function wearFace(w) {
    if (w === 'kinh_ram') return `<rect x="34" y="45" width="22" height="14" rx="6" fill="#2b2b33"/><rect x="64" y="45" width="22" height="14" rx="6" fill="#2b2b33"/><path d="M56 50 H64" stroke="#2b2b33" stroke-width="3"/><path d="M38 49 l6 0" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`;
    if (w === 'kinh_bao_ho') return `<rect x="30" y="43" width="60" height="18" rx="9" fill="#bfe9ff" fill-opacity=".8" ${sw}/><path d="M36 48 l8 0" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
    if (w === 'kinh_lup') return `<circle cx="96" cy="70" r="12" fill="#dff4ff" fill-opacity=".7" stroke="#8a6440" stroke-width="4"/><path d="M104 79 l9 10" stroke="#8a6440" stroke-width="6" stroke-linecap="round"/>`;
    return '';
  }
  function wearNeck(w) {
    if (w === 'khan') return `<path d="M34 76 Q60 88 86 76 L86 84 Q60 96 34 84 Z" fill="#3fa79c" ${sw}/><path d="M74 86 l6 22 l10 -4 l-6 -18" fill="#3fa79c" ${sw}/>`;
    if (w === 'no_hong') return `<path d="M60 82 L44 74 L44 92 Z M60 82 L76 74 L76 92 Z" fill="#ff7eb3" ${sw}/><circle cx="60" cy="82" r="5" fill="#ff4f93" ${sw}/>`;
    if (w === 'ao_mua') return `<path d="M32 78 Q60 90 88 78 L94 112 Q60 122 26 112 Z" fill="#ffd84d" fill-opacity=".9" ${sw}/>`;
    if (w === 'huy_chuong') return `<path d="M50 76 L58 92 M70 76 L62 92" stroke="#4a90d9" stroke-width="5"/><circle cx="60" cy="96" r="8" fill="#ffd34d" ${sw}/>`;
    return '';
  }

  // ---------- Mèo (Mochi và các mèo khác) ----------
  // opt: mood, fur, fur2 (sọc), wear {head, face, neck}, old (cụ mèo), size
  // Mochi vẽ lại kiểu búp bê giấy: đầu tròn như bánh mochi, lông kem đốm gừng, má chấm tram
  function cat(opt = {}) {
    const mood = opt.mood || 'idle', grey = mood === 'grey';
    const C = grey ? '#d9d3cc' : (opt.belly || '#fff1dc'), P = grey ? '#a8a29b' : (opt.fur || '#f2a64a'), P2 = grey ? '#8f8a84' : (opt.fur2 || '#d9822b');
    const w = opt.wear || {};
    let g = '<defs><pattern id="tram" width="3.2" height="3.2" patternUnits="userSpaceOnUse"><circle cx="1.6" cy="1.6" r="1.05" fill="#ff7a9a"/></pattern></defs>';
    // đuôi cuộn sọc gừng
    g += `<path d="M86 100 Q114 98 110 70 Q108 58 98 62" fill="none" stroke="${L}" stroke-width="15" stroke-linecap="round"/><path d="M86 100 Q114 98 110 70 Q108 58 98 62" fill="none" stroke="${P}" stroke-width="9" stroke-linecap="round"/><path d="M106 86 l7 -2 M109 74 l7 1 M102 64 l4 -6" stroke="${P2}" stroke-width="3" stroke-linecap="round"/>`;
    // thân hình quả lê + yếm kem
    g += `<path d="M36 112 Q30 84 44 74 Q60 66 76 74 Q90 84 84 112 Z" fill="${C}" ${sw}/><path d="M66 74 Q86 78 86 100 Q78 92 68 90 Z" fill="${P}"/>`;
    g += `<path d="M48 112 q0 -16 12 -18 q12 2 12 18" fill="#fffaf0" stroke="${L}" stroke-width="2" stroke-dasharray="3 3" opacity=".9"/>`;
    // chân
    g += `<path d="M38 112 q0 -9 10 -9 q10 0 10 9 z" fill="${C}" ${sw}/><path d="M62 112 q0 -9 10 -9 q10 0 10 9 z" fill="${C}" ${sw}/><path d="M44 109 v3 M48 108 v4 M68 109 v3 M72 108 v4" stroke="${L}" stroke-width="1.6" stroke-linecap="round"/>`;
    // tai: tai trái gừng, tai phải kem
    g += `<path d="M28 44 Q22 18 30 12 Q42 14 52 28 Z" fill="${P}" ${sw}/><path d="M32 36 Q29 23 33 19 Q40 22 45 29 Z" fill="#ffb3c1"/>`;
    g += `<path d="M92 44 Q98 18 90 12 Q78 14 68 28 Z" fill="${C}" ${sw}/><path d="M88 36 Q91 23 87 19 Q80 22 75 29 Z" fill="#ffb3c1"/>`;
    // đầu mochi + đốm gừng quanh mắt trái
    g += `<path d="M22 56 Q22 24 60 24 Q98 24 98 56 Q98 84 60 84 Q22 84 22 56 Z" fill="${C}" ${sw}/>`;
    g += `<path d="M26 44 Q34 26 56 26 Q54 40 48 46 Q38 56 25 58 Q24 50 26 44 Z" fill="${P}"/>`;
    g += `<path d="M56 26 q2 5 0 9 M63 25 q-1 5 0 9" stroke="${P2}" stroke-width="3" stroke-linecap="round" fill="none"/>`;
    if (opt.old) g += `<path d="M40 41 q6 -4 12 0 M68 41 q6 -4 12 0" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>`;
    // má chấm tram
    g += `<ellipse cx="35" cy="67" rx="8" ry="5" fill="#ffb3c1" opacity=".8"/><ellipse cx="85" cy="67" rx="8" ry="5" fill="#ffb3c1" opacity=".8"/>`;
    g += eyes(mood, 45, 75, 56) + `<path d="M55.5 63 q4.5 -3 9 0 q-1.5 4 -4.5 5 q-3 -1 -4.5 -5z" fill="#ff7a9a" stroke="${L}" stroke-width="2" stroke-linejoin="round"/>` + mouth(mood, 60, 67);
    g += `<path d="M14 62 l13 2 M15 71 l12 -2 M106 62 l-13 2 M105 71 l-12 -2" stroke="${L}" stroke-width="1.8" stroke-linecap="round"/>`;
    if (opt.old) g += `<circle cx="45" cy="56" r="10" fill="none" stroke="${L}" stroke-width="2.5"/><circle cx="75" cy="56" r="10" fill="none" stroke="${L}" stroke-width="2.5"/><path d="M55 56 h10" stroke="${L}" stroke-width="2.5"/>`;
    g += wearNeck(w.neck) + wearFace(w.face) + wearHead(w.head);
    if (mood === 'love') g += heart(100, 22, 10) + heart(20, 28, 7);
    if (mood === 'sleep') g += `<text x="92" y="24" font-size="17" font-weight="800" fill="#5b7fd6" font-family="Baloo2,sans-serif">z</text><text x="103" y="12" font-size="12" font-weight="800" fill="#5b7fd6" font-family="Baloo2,sans-serif">z</text>`;
    return svgWrap(g, opt.size, opt.cls);
  }
  function heart(x, y, s) { return `<path transform="translate(${x} ${y}) scale(${s / 10})" d="M0 3 C-2 -3 -10 -2 -9 4 C-8 9 0 13 0 13 C0 13 8 9 9 4 C10 -2 2 -3 0 3Z" fill="#ff6b81" stroke="${L}" stroke-width="2"/>`; }

  // ---------- Chó (tai cụp, mõm dài) ----------
  function dog(opt = {}) {
    const mood = opt.mood || 'idle', F = opt.fur || '#f3d9a8', E = opt.ear || '#b57a45';
    let g = `<path d="M86 92 q20 -6 16 -24" fill="none" stroke="${L}" stroke-width="12" stroke-linecap="round"/><path d="M86 92 q20 -6 16 -24" fill="none" stroke="${F}" stroke-width="6" stroke-linecap="round"/>`;
    g += `<ellipse cx="60" cy="92" rx="28" ry="22" fill="${F}" ${sw}/><ellipse cx="46" cy="112" rx="10" ry="6" fill="${F}" ${sw}/><ellipse cx="74" cy="112" rx="10" ry="6" fill="${F}" ${sw}/>`;
    g += `<ellipse cx="60" cy="52" rx="32" ry="28" fill="${F}" ${sw}/>`;
    g += `<path d="M30 36 Q14 40 18 72 Q30 74 34 56 Z" fill="${E}" ${sw}/><path d="M90 36 Q106 40 102 72 Q90 74 86 56 Z" fill="${E}" ${sw}/>`;
    g += `<ellipse cx="74" cy="48" rx="9" ry="8" fill="${E}" opacity=".6"/>`;
    g += `<ellipse cx="60" cy="68" rx="15" ry="11" fill="#fff6e6" ${sw}/><ellipse cx="60" cy="62" rx="6" ry="4.5" fill="#2d1f18"/>`;
    g += cheeks(38, 82, 64) + eyes(mood, 46, 74, 50) + mouth(mood, 60, 68);
    g += (opt.extra || '');
    return svgWrap(g, opt.size, opt.cls);
  }
  // ---------- Gấu (tai tròn, to con) ----------
  function bear(opt = {}) {
    const mood = opt.mood || 'idle', F = '#a8764d';
    let g = '';
    if (opt.pack === 'back') g += `<rect x="78" y="66" width="34" height="42" rx="10" fill="#4a90d9" ${sw}/><path d="M84 78 h22" stroke="#2f6fb0" stroke-width="4"/>`;
    g += `<ellipse cx="60" cy="92" rx="32" ry="25" fill="${F}" ${sw}/><ellipse cx="60" cy="96" rx="18" ry="15" fill="#e8c9a3"/><ellipse cx="45" cy="113" rx="11" ry="6.5" fill="${F}" ${sw}/><ellipse cx="75" cy="113" rx="11" ry="6.5" fill="${F}" ${sw}/>`;
    g += `<circle cx="30" cy="28" r="12" fill="${F}" ${sw}/><circle cx="30" cy="28" r="6" fill="#e8c9a3"/><circle cx="90" cy="28" r="12" fill="${F}" ${sw}/><circle cx="90" cy="28" r="6" fill="#e8c9a3"/>`;
    g += `<ellipse cx="60" cy="52" rx="34" ry="29" fill="${F}" ${sw}/><ellipse cx="60" cy="64" rx="14" ry="10" fill="#e8c9a3"/><ellipse cx="60" cy="59" rx="5.5" ry="4" fill="#2d1f18"/>`;
    g += cheeks(36, 84, 62) + eyes(mood, 46, 74, 48) + mouth(mood, 60, 64);
    if (opt.pack === 'front') g += `<rect x="40" y="80" width="40" height="34" rx="10" fill="#4a90d9" ${sw}/><path d="M46 92 h28" stroke="#2f6fb0" stroke-width="4"/>`;
    return svgWrap(g, opt.size, opt.cls);
  }
  // ---------- Chuột cống (tai to, mặt nạ đen, đuôi dài) ----------
  function rat(opt = {}) {
    const mood = opt.mood || 'idle', F = '#9aa0a8';
    let g = `<path d="M84 100 Q118 110 112 80 Q108 64 118 58" fill="none" stroke="#e8a0a8" stroke-width="4" stroke-linecap="round"/>`;
    g += `<ellipse cx="60" cy="94" rx="24" ry="20" fill="${F}" ${sw}/><ellipse cx="48" cy="112" rx="8" ry="5" fill="#e8a0a8" ${sw}/><ellipse cx="72" cy="112" rx="8" ry="5" fill="#e8a0a8" ${sw}/>`;
    g += `<circle cx="30" cy="32" r="17" fill="${F}" ${sw}/><circle cx="30" cy="32" r="10" fill="#f2b8c0"/><circle cx="90" cy="32" r="17" fill="${F}" ${sw}/><circle cx="90" cy="32" r="10" fill="#f2b8c0"/>`;
    g += `<path d="M28 56 Q30 30 60 30 Q90 30 92 56 Q80 80 60 82 Q40 80 28 56Z" fill="${F}" ${sw}/>`;
    g += `<path d="M30 48 Q60 40 90 48 L88 58 Q60 52 32 58 Z" fill="#2b2b33"/>`;
    g += `<circle cx="46" cy="52" r="3.5" fill="#fff"/><circle cx="74" cy="52" r="3.5" fill="#fff"/>`;
    g += `<circle cx="60" cy="72" r="4" fill="#f2788f" ${sw}/>` + (mood === 'shock' ? `<ellipse cx="60" cy="80" rx="4" ry="4" fill="#7a2e2e"/>` : `<path d="M54 78 q6 4 12 0" stroke="${L}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`);
    g += `<path d="M40 70 l-14 -2 M40 74 l-14 3 M80 70 l14 -2 M80 74 l14 3" stroke="${L}" stroke-width="1.5"/>`;
    return svgWrap(g, opt.size, opt.cls);
  }
  function svgWrap(g, size = 120, cls = '') { return `<svg class="art fig ${cls}" viewBox="0 0 120 124" width="${size}" height="${size * 124 / 120}" aria-hidden="true"><ellipse cx="60" cy="118" rx="34" ry="5" fill="#5a3a2e" opacity=".12"/>${g}</svg>`; }

  // ---------- Đồ vật nhỏ (biểu tượng) ----------
  const icon = {
    fish: (s = 28) => `<svg viewBox="0 0 40 28" width="${s}" height="${s * .7}"><path d="M4 14 Q14 2 28 10 L36 4 L34 14 L36 24 L28 18 Q14 26 4 14Z" fill="#f2b45a" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="12" cy="12" r="2" fill="${L}"/><path d="M18 9 q3 5 0 10" stroke="#c98a2e" stroke-width="2" fill="none"/></svg>`,
    coin: (s = 24) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}"><circle cx="12" cy="12" r="10" fill="#ffc83d" stroke="${L}" stroke-width="2"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#e0a21a" stroke-width="2"/><text x="12" y="16" font-size="10" font-weight="900" text-anchor="middle" fill="${L}" font-family="sans-serif">đ</text></svg>`,
    star: (s = 24, on = true) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="${on ? '#ffc83d' : '#e3d6c3'}" stroke="${on ? L : '#c9b9a2'}" stroke-width="2" stroke-linejoin="round"/></svg>`,
    lock: (s = 22) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}"><rect x="5" y="10" width="14" height="11" rx="3" fill="#c9b9a2" stroke="${L}" stroke-width="2"/><path d="M8 10V7a4 4 0 018 0v3" fill="none" stroke="${L}" stroke-width="2"/></svg>`,
    chest: (s = 48, open = false) => `<svg viewBox="0 0 48 44" width="${s}" height="${s * 44 / 48}"><rect x="5" y="18" width="38" height="22" rx="5" fill="#c9834a" stroke="${L}" stroke-width="2.5"/>${open ? `<path d="M5 18 L9 4 H39 L43 18" fill="#e0a067" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="12" r="5" fill="#ffe27a"/>` : `<path d="M5 20 Q5 6 24 6 Q43 6 43 20 Z" fill="#e0a067" stroke="${L}" stroke-width="2.5"/>`}<rect x="20" y="16" width="8" height="10" rx="2" fill="#ffd34d" stroke="${L}" stroke-width="2"/></svg>`,
    flame: (s = 22) => `<svg viewBox="0 0 24 28" width="${s}" height="${s * 28 / 24}"><path d="M12 2 C14 8 20 10 20 18 A8 8 0 0 1 4 18 C4 12 9 11 10 6 C11 9 13 10 12 2Z" fill="#ff8a3d" stroke="${L}" stroke-width="2" stroke-linejoin="round"/><path d="M12 13 C13 16 16 17 16 20 A4 4 0 0 1 8 20 C8 17 11 17 12 13Z" fill="#ffd34d"/></svg>`,
    book: (s = 24) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}"><path d="M3 5 Q8 3 12 6 Q16 3 21 5 V19 Q16 17 12 20 Q8 17 3 19Z" fill="#7cc8b9" stroke="${L}" stroke-width="2" stroke-linejoin="round"/><path d="M12 6 V20" stroke="${L}" stroke-width="2"/></svg>`,
    map: (s = 24) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}"><path d="M3 6 L9 4 L15 6 L21 4 V18 L15 20 L9 18 L3 20Z" fill="#ffe08a" stroke="${L}" stroke-width="2" stroke-linejoin="round"/><path d="M9 4 V18 M15 6 V20" stroke="${L}" stroke-width="1.6"/><circle cx="12" cy="11" r="2.2" fill="#e85d5d"/></svg>`,
    home: (s = 24) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}"><path d="M3 11 L12 3 L21 11 V20 H3Z" fill="#ffb38a" stroke="${L}" stroke-width="2" stroke-linejoin="round"/><rect x="9" y="13" width="6" height="7" rx="1.5" fill="#fff" stroke="${L}" stroke-width="1.6"/></svg>`,
    shop: (s = 24) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}"><path d="M4 9 H20 L19 20 H5Z" fill="#9ad0f5" stroke="${L}" stroke-width="2" stroke-linejoin="round"/><path d="M8 9 V7 a4 4 0 0 1 8 0 V9" fill="none" stroke="${L}" stroke-width="2"/></svg>`,
    medal: (s = 24, on = true) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}"><path d="M7 2 L10 10 M17 2 L14 10" stroke="${on ? '#4a90d9' : '#bbb'}" stroke-width="3"/><circle cx="12" cy="15" r="6.5" fill="${on ? '#ffc83d' : '#ddd'}" stroke="${L}" stroke-width="2"/><path d="M12 11.5 l1 2.2 2.4.3-1.8 1.6.5 2.4-2.1-1.2-2.1 1.2.5-2.4-1.8-1.6 2.4-.3z" fill="${on ? '#fff3c4' : '#f4f4f4'}"/></svg>`,
    sos: (s = 22) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}"><circle cx="12" cy="12" r="10" fill="#fff" stroke="${L}" stroke-width="2"/><path d="M12 7 v10 M7 12 h10" stroke="#e85d5d" stroke-width="3.5" stroke-linecap="round"/></svg>`,
  };

  // ---------- Đồ trang trí (vẽ ở tọa độ gốc 400x260, dịch chuyển tự do bằng translate) ----------
  const DECOR = {
      den_day: `<path d="M0 14 Q50 30 100 14 Q150 30 200 14 Q250 30 300 14 Q350 30 400 14" fill="none" stroke="${L}" stroke-width="2"/>` + Array.from({ length: 16 }, (_, i) => `<circle cx="${12 + i * 25}" cy="${21 + 5 * Math.sin(i * 1.6)}" r="5" fill="${['#ffd34d', '#ff8fa3', '#8fe3c7', '#9ad0f5'][i % 4]}" stroke="${L}" stroke-width="1.5"/>`).join(''),
      tham_len: `<ellipse cx="200" cy="212" rx="90" ry="30" fill="#ffb38a" stroke="${L}" stroke-width="3.5"/><ellipse cx="200" cy="212" rx="64" ry="20" fill="#ffd2a8" stroke="#e8876a" stroke-width="3" stroke-dasharray="8 6"/>`,
      cay_xanh: `<g transform="translate(0 72)"><path d="M352 132 h30 l-4 26 h-22z" fill="#e8876a" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M367 132 Q340 110 348 86 Q362 100 367 132 Q372 96 392 84 Q396 112 367 132 Q368 100 366 70 Q380 90 367 132" fill="#6cc48a" stroke="${L}" stroke-width="3" stroke-linejoin="round"/></g>`,
      ke_sach: `<rect x="134" y="20" width="70" height="60" rx="6" fill="#d9a676" stroke="${L}" stroke-width="3"/><path d="M134 50 h70" stroke="${L}" stroke-width="3"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="${140 + i * 12}" y="${26 + (i % 2) * 4}" width="9" height="${22 - (i % 2) * 4}" rx="2" fill="${['#ff8fa3', '#9ad0f5', '#ffd34d', '#8fe3c7', '#c7a4ff'][i]}" stroke="${L}" stroke-width="1.8"/>`).join(''),
      thap_cao: `<rect x="12" y="170" width="44" height="12" rx="5" fill="#a7d8cf" stroke="${L}" stroke-width="3"/><rect x="28" y="120" width="12" height="52" fill="#e8cf9e" stroke="${L}" stroke-width="3"/><path d="M28 132 h12 M28 144 h12 M28 156 h12" stroke="#c9a46a" stroke-width="2"/><rect x="8" y="112" width="52" height="12" rx="6" fill="#a7d8cf" stroke="${L}" stroke-width="3"/><circle cx="54" cy="134" r="6" fill="#ff8fa3" stroke="${L}" stroke-width="2"/><path d="M54 124 v4" stroke="${L}" stroke-width="2"/>`,
      tranh: `<rect x="300" y="36" width="70" height="52" rx="6" fill="#fff" stroke="${L}" stroke-width="3.5"/><path d="M306 80 l18 -22 l14 14 l10 -10 l16 18z" fill="#8fd3a0" stroke="${L}" stroke-width="2" stroke-linejoin="round"/><circle cx="356" cy="50" r="6" fill="#ffd34d"/>`,
      dem_ngoi: `<ellipse cx="300" cy="240" rx="30" ry="12" fill="#c7a4ff" stroke="${L}" stroke-width="3.5"/><circle cx="300" cy="238" r="3" fill="${L}"/>`,
      den_ngu: `<circle cx="248" cy="104" r="14" fill="#fff1a8" stroke="${L}" stroke-width="3"/><rect x="242" y="116" width="12" height="16" rx="3" fill="#c98a5a" stroke="${L}" stroke-width="3"/>`,
  };
  const DECOR_ORDER = ['den_day', 'ke_sach', 'tranh', 'tham_len', 'cay_xanh', 'thap_cao', 'dem_ngoi', 'den_ngu'];
  // ---------- Phòng trọ hoạt hình ----------
  function room(opt = {}) {
    const placed = opt.placed || [], night = opt.night, bare = opt.bare;
    let g = `<rect width="400" height="260" fill="${night ? '#5b5a8a' : '#fbe3cc'}"/>`;
    g += `<path d="M0 0 H400 V150 H0Z" fill="${night ? '#6d6aa0' : '#f9dcc3'}"/><path d="M0 120 H400 V150 H0Z" fill="${night ? '#625f94' : '#f1cba9'}"/><path d="M0 120 H400" stroke="${L}" stroke-width="2" opacity=".5"/>`;
    for (let x = 20; x < 400; x += 40) g += `<circle cx="${x}" cy="40" r="3" fill="${night ? '#7d7ab0' : '#ffcaa3'}"/><circle cx="${x + 20}" cy="90" r="3" fill="${night ? '#7d7ab0' : '#ffcaa3'}"/>`;
    g += `<path d="M0 150 H400 V260 H0Z" fill="${night ? '#8a6a5a' : '#e3b48a'}"/>`;
    for (let y = 165; y < 260; y += 22) g += `<path d="M0 ${y} H400" stroke="${night ? '#7a5a4a' : '#d9a676'}" stroke-width="3"/>`;
    g += `<path d="M0 150 H400" stroke="${L}" stroke-width="4"/>`;
    // cửa sổ
    g += `<rect x="30" y="30" width="90" height="74" rx="10" fill="${night ? '#2e2f63' : '#aee3ff'}" stroke="${L}" stroke-width="4"/>`;
    g += night ? `<circle cx="96" cy="52" r="10" fill="#fff6c9"/><circle cx="101" cy="49" r="9" fill="#2e2f63"/><circle cx="50" cy="48" r="2" fill="#fff"/><circle cx="70" cy="70" r="1.6" fill="#fff"/>` : `<circle cx="96" cy="52" r="11" fill="#ffe27a"/><path d="M44 74 q8 -10 18 -2 q8 -8 16 2 z" fill="#fff"/>`;
    g += `<path d="M75 30 V104 M30 67 H120" stroke="${L}" stroke-width="4"/><path d="M22 26 Q40 70 28 112 H40 Q50 70 40 26Z M128 26 Q110 70 122 112 H110 Q100 70 110 26Z" fill="#ff9eb1" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>`;
    // giường
    g += `<rect x="250" y="118" width="140" height="72" rx="14" fill="#c98a5a" stroke="${L}" stroke-width="4"/><rect x="258" y="126" width="124" height="44" rx="12" fill="#fff" stroke="${L}" stroke-width="3"/><path d="M290 134 h88 v34 h-88z" fill="#8fd3c7" stroke="${L}" stroke-width="3"/><rect x="262" y="130" width="34" height="22" rx="9" fill="#fff6e8" stroke="${L}" stroke-width="3"/>`;
    // bàn học
    g += `<rect x="150" y="96" width="84" height="12" rx="5" fill="#c98a5a" stroke="${L}" stroke-width="3.5"/><path d="M160 108 V150 M224 108 V150" stroke="${L}" stroke-width="6" stroke-linecap="round"/>`;
    g += `<rect x="170" y="72" width="40" height="26" rx="5" fill="#9aa8b8" stroke="${L}" stroke-width="3"/><rect x="175" y="77" width="30" height="16" rx="3" fill="${night ? '#bfe8ff' : '#e6f4ff'}"/><path d="M226 96 V66 l-10 -8" stroke="${L}" stroke-width="3" fill="none"/><path d="M206 56 l18 -6 l4 12 z" fill="#ffd34d" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>`;
    if (night) g += `<circle cx="216" cy="80" r="40" fill="#ffe27a" opacity=".18"/>`;
    // bát ăn
    g += `<path d="M14 230 h40 l-6 14 h-28z" fill="#ff8a7a" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M62 230 h40 l-6 14 h-28z" fill="#7cb8f2" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>`;
    const pos = opt.pos || {};
    DECOR_ORDER.forEach(k => { if (placed.includes(k)) g += pos[k] ? `<g transform="translate(${pos[k][0]} ${pos[k][1]})">${DECOR[k]}</g>` : DECOR[k]; });
    g += night ? `<rect width="400" height="260" fill="#1d1a4a" opacity=".18"/>` : `<defs><radialGradient id="sun" cx=".2" cy=".2" r=".9"><stop offset="0" stop-color="#fff3c4" stop-opacity=".55"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient></defs><rect width="400" height="260" fill="url(#sun)"/>`;
    return `<svg viewBox="0 0 400 260" class="${opt.cls || ''}" preserveAspectRatio="xMidYMid slice">${g}</svg>`;
  }
  function decorThumb(id) { const r = room({ placed: [id] }); return r; }


  // ---------- Tranh minh họa đầu chương (sticker) ----------
  const S = (g, bg) => `<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="120" fill="${bg}"/>${g}</svg>`;
  const cloud = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 14 q0 -12 14 -12 q6 -10 18 -4 q14 -2 14 12 q8 2 6 8 h-50 q-6 0 -2 -4z" fill="#fff" opacity=".9"/></g>`;
  function scene(id) {
    if (id === 'c1') return S(`${cloud(20, 14)}${cloud(200, 8, .8)}<path d="M0 86 Q60 66 130 80 T300 74 V120 H0Z" fill="#b9dba4"/><path d="M0 100 Q80 86 170 98 T300 94 V120 H0Z" fill="#9cc98a"/>
      <g transform="translate(30 46)"><path d="M0 22 L26 2 L52 22 V50 H0Z" fill="#ffe2c4" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/><path d="M-4 24 L26 0 L56 24" fill="none" stroke="#d9675f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="20" y="30" width="12" height="20" rx="3" fill="#c98a5a" stroke="${L}" stroke-width="2"/><rect x="6" y="28" width="10" height="9" rx="2" fill="#bfe3f5" stroke="${L}" stroke-width="2"/></g>
      <path d="M110 112 Q150 92 190 100 Q230 108 270 70" fill="none" stroke="#f3e3c4" stroke-width="10" stroke-linecap="round"/>
      <g transform="translate(232 40)">${[0, 1, 2].map(i => `<rect x="${i * 16}" y="${20 - i * 10}" width="14" height="${30 + i * 10}" rx="2" fill="${['#cfd8e8', '#b9c7dc', '#d8cfe8'][i]}" stroke="${L}" stroke-width="2"/>`).join('')}</g>
      <g transform="translate(150 70)"><rect width="26" height="22" rx="5" fill="#e59a4a" stroke="${L}" stroke-width="2.4"/><path d="M8 0 v-5 h10 v5" fill="none" stroke="${L}" stroke-width="2.4"/><circle cx="6" cy="24" r="3" fill="${L}"/><circle cx="20" cy="24" r="3" fill="${L}"/></g>`, '#fde3cf');
    if (id === 'c2') return S(`<rect x="0" y="0" width="300" height="120" fill="#f6e7d4"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${12 + i * 26}" cy="${10 + (i % 2) * 12}" r="3" fill="#f0d2b6"/>`).join('')}
      <rect x="22" y="18" width="80" height="62" rx="8" fill="#cfe9f5" stroke="${L}" stroke-width="2.6"/><path d="M62 18 V80 M22 49 H102" stroke="${L}" stroke-width="2.4"/>${cloud(30, 30, .6)}
      <path d="M14 82 h96" stroke="#c98a5a" stroke-width="6" stroke-linecap="round"/><g transform="translate(78 56)"><path d="M2 26 h18 l-3 -14 h-12z" fill="#e8937a" stroke="${L}" stroke-width="2"/><path d="M11 12 q-12 -14 -4 -20 q6 6 4 20 q8 -14 14 -12 q-2 10 -14 12" fill="#8cc49a" stroke="${L}" stroke-width="2"/></g>
      <rect x="140" y="50" width="120" height="56" rx="12" fill="#f2b5b0" stroke="${L}" stroke-width="2.6"/><rect x="148" y="40" width="36" height="22" rx="8" fill="#fff6ec" stroke="${L}" stroke-width="2.4"/><path d="M186 58 h66 v30 h-66z" fill="#a8d1b9" stroke="${L}" stroke-width="2.2"/>
      <g transform="translate(206 8)"><rect width="56" height="34" rx="4" fill="#fffaf0" stroke="${L}" stroke-width="2.2"/><path d="M8 10 h40 M8 18 h40 M8 26 h24" stroke="#c9b39a" stroke-width="2.4"/><circle cx="44" cy="26" r="5" fill="none" stroke="#d9675f" stroke-width="2"/></g>
      <path d="M0 106 H300 V120 H0Z" fill="#d9b48c"/>`, '#f6e7d4');
    if (id === 'c3') return S(`${cloud(30, 10)}${cloud(180, 18, .7)}<g>${[[8, 40, 30], [44, 26, 44], [94, 46, 24], [124, 30, 40], [172, 50, 22], [200, 22, 48], [254, 40, 30]].map(([x, h, w], i) => `<rect x="${x}" y="${78 - h}" width="${w}" height="${h + 10}" rx="3" fill="${['#d6dff0', '#e7d8ef', '#d8ecdf', '#f3dfd0'][i % 4]}" stroke="${L}" stroke-width="2"/>`).join('')}</g>
      <rect x="0" y="84" width="300" height="36" fill="#b9b2ab"/><path d="M0 102 H300" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>
      <g transform="translate(26 62)"><rect width="92" height="34" rx="10" fill="#7fbf95" stroke="${L}" stroke-width="2.6"/>${[0, 1, 2, 3].map(i => `<rect x="${8 + i * 18}" y="6" width="13" height="11" rx="3" fill="#e6f4fb" stroke="${L}" stroke-width="1.8"/>`).join('')}<circle cx="20" cy="36" r="6" fill="#6b625b" stroke="${L}" stroke-width="2"/><circle cx="74" cy="36" r="6" fill="#6b625b" stroke="${L}" stroke-width="2"/></g>
      <g transform="translate(160 36)"><rect width="120" height="22" rx="10" fill="#8fb8de" stroke="${L}" stroke-width="2.4"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${10 + i * 21}" y="5" width="14" height="10" rx="3" fill="#fff" stroke="${L}" stroke-width="1.6"/>`).join('')}<path d="M0 26 H120" stroke="${L}" stroke-width="2.4"/></g>`, '#dcecf7');
    if (id === 'c4') return S(`<rect x="0" y="80" width="300" height="40" fill="#d9b48c"/><path d="M0 80 H300" stroke="${L}" stroke-width="2.4"/>
      <g transform="translate(20 14)"><path d="M0 0 h100 l-8 16 h-84z" fill="#e8937a" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${8 + i * 18} 16 q9 10 18 0" fill="#fff6ec" stroke="${L}" stroke-width="2"/>`).join('')}<rect x="10" y="26" width="80" height="40" rx="6" fill="#fff6ec" stroke="${L}" stroke-width="2.4"/><path d="M20 38 h40 M20 48 h56 M20 58 h30" stroke="#c9b39a" stroke-width="2.4"/></g>
      <g transform="translate(170 36)"><path d="M0 8 h44 l-4 36 h-36z" fill="#fff" stroke="${L}" stroke-width="2.6" stroke-linejoin="round"/><path d="M44 16 q14 2 8 16 q-4 6 -10 4" fill="none" stroke="${L}" stroke-width="2.6"/><path d="M4 18 h36" stroke="#c98a5a" stroke-width="6"/><path d="M14 0 q4 -6 0 -10 M26 0 q4 -6 0 -10" stroke="#c9b39a" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
      <g transform="translate(236 30)"><rect width="46" height="50" rx="6" fill="#c9a8dd" stroke="${L}" stroke-width="2.4"/><path d="M10 14 h26 M10 24 h26 M10 34 h16" stroke="#fff" stroke-width="3"/></g>`, '#f3e6f6');
    return S(`${cloud(220, 12, .8)}<rect x="60" y="22" width="180" height="84" rx="10" fill="#fffaf2" stroke="${L}" stroke-width="2.6"/><path d="M50 26 L150 4 L250 26" fill="#f0a3a8" stroke="${L}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M150 34 c-7 -7 -16 2 -9 9 l9 9 l9 -9 c7 -7 -2 -16 -9 -9z" fill="#d9675f" stroke="${L}" stroke-width="2"/>${[0, 1, 2, 3].map(i => `<rect x="${78 + i * 38}" y="62" width="24" height="18" rx="4" fill="#cfe9f5" stroke="${L}" stroke-width="2"/>`).join('')}<rect x="136" y="82" width="28" height="24" rx="4" fill="#9cc9a8" stroke="${L}" stroke-width="2.2"/>
      <path d="M0 106 H300 V120 H0Z" fill="#b9dba4"/><g transform="translate(20 70)"><circle cx="14" cy="14" r="16" fill="#9cc98a" stroke="${L}" stroke-width="2.2"/><rect x="11" y="28" width="6" height="10" fill="#c98a5a"/></g>`, '#fde7ea');
  }
  // ---------- Icon cho từng trạm ----------
  function gicon(id, s = 44) {
    const W = (g) => `<svg viewBox="0 0 40 40" width="${s}" height="${s}" aria-hidden="true">${g}</svg>`, k = `stroke="${L}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`;
    const G = {
      vali: `<rect x="7" y="13" width="26" height="20" rx="4" fill="#e59a4a" ${k}/><path d="M15 13 v-4 h10 v4" fill="none" ${k}/><path d="M7 21 h26" ${k}/><path d="M20 17 v8 M16 21 h8" stroke="#fff" stroke-width="2.4"/>`,
      can_3_hu: `<path d="M20 6 v26 M8 12 h24" ${k} fill="none"/><path d="M3 22 l5 -10 l5 10 a5 4 0 0 1 -10 0z M27 22 l5 -10 l5 10 a5 4 0 0 1 -10 0z" fill="#ffd98a" ${k}/><path d="M13 34 h14" ${k}/>`,
      hop_dong: `<rect x="7" y="5" width="20" height="26" rx="2" fill="#fffaf2" ${k}/><path d="M11 12 h12 M11 17 h12 M11 22 h7" stroke="#c9b39a" stroke-width="2"/><circle cx="25" cy="24" r="7" fill="#cfe9f5" fill-opacity=".8" ${k}/><path d="M30 29 l5 5" ${k}/>`,
      vneid: `<rect x="11" y="4" width="18" height="32" rx="4" fill="#8fb8de" ${k}/><rect x="14" y="9" width="12" height="18" rx="2" fill="#fff"/><path d="M17 18 l3 3 l5 -6" fill="none" stroke="#5fa77a" stroke-width="2.4" stroke-linecap="round"/>`,
      gio_24: `<circle cx="20" cy="20" r="14" fill="#fffaf2" ${k}/><path d="M20 6 A14 14 0 0 1 34 20 L20 20Z" fill="#9db0e0"/><path d="M20 20 L34 20 A14 14 0 0 1 22 34Z" fill="#f4b860"/><path d="M20 11 v9 l6 4" fill="none" ${k}/>`,
      lap_route: `<path d="M6 30 Q14 10 22 22 T34 8" fill="none" stroke="#e59a4a" stroke-width="3" stroke-dasharray="3 4" stroke-linecap="round"/><circle cx="6" cy="30" r="4" fill="#fff" ${k}/><path d="M34 14 s-6 -5 -6 -9 a6 6 0 0 1 12 0 c0 4 -6 9 -6 9z" fill="#d9675f" ${k}/>`,
      cong_tau: `<rect x="5" y="10" width="30" height="20" rx="6" fill="#7fbf95" ${k}/><rect x="9" y="14" width="9" height="7" rx="2" fill="#fff"/><rect x="22" y="14" width="9" height="7" rx="2" fill="#fff"/><circle cx="12" cy="31" r="3" fill="${L}"/><circle cx="28" cy="31" r="3" fill="${L}"/>`,
      khoang_tau: `<rect x="6" y="6" width="28" height="26" rx="8" fill="#8fb8de" ${k}/><rect x="10" y="10" width="20" height="9" rx="3" fill="#fff"/><path d="M14 32 l-4 5 M26 32 l4 5" ${k}/><circle cx="14" cy="25" r="2" fill="${L}"/><circle cx="26" cy="25" r="2" fill="${L}"/>`,
      xe_may: `<circle cx="10" cy="27" r="6" fill="#6b625b" ${k}/><circle cx="30" cy="27" r="6" fill="#6b625b" ${k}/><path d="M10 27 L18 17 H27 L30 27 M24 17 l3 -6 h5" fill="none" ${k}/><path d="M14 18 h10 l-2 5 h-8z" fill="#8fb8de" ${k}/>`,
      va_cham: `<path d="M20 5 L36 33 H4Z" fill="#ffd98a" ${k}/><path d="M20 15 v9" stroke="${L}" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="28.5" r="1.8" fill="${L}"/>`,
      nau_an: `<path d="M6 22h28a14 12 0 0 1-28 0z" fill="#fff8ec" ${k}/><path d="M4 22h32" ${k}/><circle cx="15" cy="18" r="4" fill="#ffd256" ${k}/><path d="M22 19c2-6 8-6 10-2" fill="#7fcf98" ${k}/><path d="M14 12c-2-3 2-4 0-7M21 12c-2-3 2-4 0-7" stroke="#e59a4a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
      don_phong: `<path d="M24 4l-10 22" stroke="#c98b5a" stroke-width="3.4" stroke-linecap="round"/><path d="M8 24h12l4 12H6z" fill="#ffd256" ${k}/><path d="M10 28v6M14 28v6M18 28v6" stroke="#c07c00" stroke-width="1.6"/><path d="M30 8l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff" ${k}/>`,
      giao_tiep: `<path d="M4 8h20a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4H13l-6 5v-5H4a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4z" transform="translate(2 0)" fill="#9cc9a8" ${k}/><path d="M18 18h14a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-2v4l-5-4h-7a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4z" fill="#f4a4b0" ${k}/><path d="M24 24c-2-2-5 0-3 2l3 3 3-3c2-2-1-4-3-2z" fill="#fff"/>`,
      tham_tu_mang: `<rect x="6" y="4" width="18" height="30" rx="4" fill="#8fb8de" ${k}/><rect x="9" y="9" width="12" height="18" rx="2" fill="#fff"/><circle cx="26" cy="22" r="8" fill="#fff8ec" ${k}/><path d="M32 28l5 5" stroke="#c98b5a" stroke-width="4" stroke-linecap="round"/><path d="M23 22h6" stroke="#b8452f" stroke-width="2.4" stroke-linecap="round"/>`,
      toi_uu_lich: `<path d="M8 31 V20 H22 V9 H31" fill="none" stroke="#e59a4a" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="31" r="4.2" fill="#f4a4b0" ${k}/><circle cx="15" cy="20" r="3.6" fill="#ffd98a" ${k}/><circle cx="31" cy="9" r="4.2" fill="#9cc9a8" ${k}/><circle cx="28" cy="28" r="8" fill="#fffaf2" ${k}/><path d="M28 23.5 V28 L31 30" fill="none" ${k}/>`,
      khung_hoang: `<path d="M6 14a14 9 0 0 1 28 0z" fill="#8fb8de" ${k}/><path d="M20 14v16a3 3 0 0 1-6 0" fill="none" ${k}/><path d="M10 20l-2 5M18 22l-2 5M28 20l-2 5" stroke="#5a8fc2" stroke-width="2.2" stroke-linecap="round"/><circle cx="30" cy="30" r="7" fill="#fffaf2" ${k}/><path d="M30 26.5V30l2.4 1.6" fill="none" ${k}/>`,
      quan_ly_xe: `<circle cx="10" cy="28" r="6" fill="#4a3a33" ${k}/><circle cx="31" cy="28" r="6" fill="#4a3a33" ${k}/><path d="M8 22q3-9 13-9h6l4 9-6 4H14z" fill="#e07b5a" ${k}/><path d="M27 13l3-6h4" fill="none" ${k}/><rect x="18" y="2" width="12" height="9" rx="2" fill="#9cc9a8" ${k}/><path d="M21 6.5h6" ${k}/>`,
      tham_tu_rui_ro: `<path d="M20 4l15 27H5z" fill="#ffd256" ${k}/><path d="M20 14v8" stroke="#5a3a2e" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="26" r="1.8" fill="#5a3a2e"/><circle cx="29" cy="27" r="7" fill="#fff8ec" fill-opacity=".7" ${k}/><path d="M34 32l4 4" stroke="#c98b5a" stroke-width="3.6" stroke-linecap="round"/>`,
      phong_kham: `<path d="M5 17 L20 6 L35 17" fill="#d9675f" ${k}/><rect x="8" y="16" width="24" height="19" rx="2" fill="#fffaf2" ${k}/><rect x="16" y="25" width="8" height="10" fill="#9cc9a8" ${k}/><path d="M20 17.5v5 M17.500 20h5" stroke="#d9675f" stroke-width="2.6" stroke-linecap="round"/>`,
      benh_vien: `<rect x="5" y="13" width="30" height="22" rx="2" fill="#fffaf2" ${k}/><rect x="12" y="5" width="16" height="14" rx="3" fill="#8fb8de" ${k}/><path d="M20 8v8 M16 12h8" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="16" y="25" width="8" height="10" fill="#f6c86e" ${k}/><path d="M9 22h3 M28 22h3 M9 28h3 M28 28h3" ${k}/>`,
      lao_dong: `<rect x="6" y="13" width="28" height="20" rx="4" fill="#c9a8dd" ${k}/><path d="M15 13 v-4 h10 v4" fill="none" ${k}/><path d="M6 21 h28" ${k}/><circle cx="20" cy="22" r="3" fill="#ffd98a" ${k}/>`,
      bac_si: `<rect x="16" y="4" width="8" height="24" rx="4" fill="#fff" ${k}/><rect x="18.5" y="14" width="3" height="14" fill="#d9675f"/><circle cx="20" cy="31" r="5" fill="#d9675f" ${k}/>`,
      chuyen_khoa: `<rect x="9" y="6" width="22" height="30" rx="3" fill="#f0a3a8" ${k}/><circle cx="26" cy="22" r="1.8" fill="${L}"/><path d="M20 11 v8 M16 15 h8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
      ngu_thi: `<path d="M24 5a14 14 0 1 0 11 22A12 12 0 0 1 24 5z" fill="#ffd98a" ${k}/><path d="M7 8h7l-7 8h7" fill="none" stroke="#8f86d8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 28l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5z" fill="#fff" ${k}/>`,
      bung_on: `<rect x="9" y="5" width="20" height="31" rx="4" fill="#bfe6ff" ${k}/><path d="M9 15h20M13 9v3M13 19v5" ${k}/><circle cx="28" cy="26" r="8" fill="#fff8ec" fill-opacity=".85" ${k}/><path d="M34 32l4 4" stroke="#c98b5a" stroke-width="3.4" stroke-linecap="round"/><path d="M28 22v5" stroke="#d9604a" stroke-width="2.6" stroke-linecap="round"/><circle cx="28" cy="30" r="1.4" fill="#d9604a"/>`,
      so_cuu: `<rect x="5" y="12" width="30" height="22" rx="4" fill="#fffaf2" ${k}/><path d="M15 12v-4h10v4" fill="none" ${k}/><path d="M20 17v12M14 23h12" stroke="#d9604a" stroke-width="4" stroke-linecap="round"/>`,
      bhyt: `<rect x="8" y="7" width="24" height="29" rx="3" fill="#fffaf2" ${k}/><rect x="14" y="4" width="12" height="6" rx="2" fill="#9cc9a8" ${k}/><path d="M13 17 l2 2 l4 -4 M13 26 l2 2 l4 -4 M22 18 h6 M22 27 h6" fill="none" stroke="${L}" stroke-width="2" stroke-linecap="round"/>`,
    };
    return W(G[id] || G.vali);
  }

  return { cat, dog, bear, rat, icon, room, heart, scene, gicon, L, sw, DECOR, DECOR_ORDER };
})();
