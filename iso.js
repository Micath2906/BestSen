// PROTOTYPE - NOT FOR PRODUCTION
// Bộ vẽ 2.5D isometric cozy: khối hộp 3 mặt sáng/tối, phòng trọ nhỏ/lớn, nội thất,
// đồ trang trí đặt theo ô sàn và các điểm đứng của Mochi (ăn, uống, vệ sinh, ngủ, học, cửa).
window.ISO = (() => {
  const T = 34, LN = '#5b3a32', SW = `stroke="${LN}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"`;
  const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (h, t, k) => { const a = hexRgb(h), b = hexRgb(t); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const lite = (h, k = .18) => mix(h, '#fff8ee', k), dark = (h, k = .16) => mix(h, '#5a2e22', k);

  function make(W, D, H, m = 26) {
    const ox = D * T + m, oy = H * T + m + 6;
    const vbW = (W + D) * T + 2 * m, vbH = H * T + (W + D) * T / 2 + 2 * m + 6;
    const P = (x, y, z = 0) => [ox + (x - y) * T, oy + (x + y) * T / 2 - z * T];
    const pts = a => a.map(p => P(...p).map(v => v.toFixed(1)).join(',')).join(' ');
    const poly = (a, fill, extra = '') => `<polygon points="${pts(a)}" fill="${fill}" ${SW} ${extra}/>`;
    // khối hộp: mặt trên sáng, mặt trước-trái vừa, mặt trước-phải tối
    function box(x, y, z, w, d, h, c, o = {}) {
      let g = '';
      if (!o.noLeft) g += poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], o.left || c);
      if (!o.noRight) g += poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], o.right || dark(c));
      g += poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], o.top || lite(c));
      return g;
    }
    // hình elip nằm trên mặt phẳng sàn (tròn trong không gian iso)
    function disc(cx, cy, z, r, fill, extra = '') { const [sx, sy] = P(cx, cy, z); return `<ellipse cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" rx="${(r * T * 1.414).toFixed(1)}" ry="${(r * T * .707).toFixed(1)}" fill="${fill}" ${SW} ${extra}/>`; }
    function bowl(cx, cy, c, fill) { const [sx, sy] = P(cx, cy, 0); const r = .32 * T * 1.414; return `<g><ellipse cx="${sx}" cy="${sy + 4}" rx="${r + 3}" ry="${r * .5 + 2}" fill="#000" opacity=".1"/><path d="M${sx - r} ${sy - 6} Q${sx - r * .8} ${sy + 7} ${sx} ${sy + 8} Q${sx + r * .8} ${sy + 7} ${sx + r} ${sy - 6}Z" fill="${dark(c, .08)}" ${SW}/><ellipse cx="${sx}" cy="${sy - 6}" rx="${r}" ry="${r * .48}" fill="${lite(c, .3)}" ${SW}/>${fill ? `<ellipse cx="${sx}" cy="${sy - 6}" rx="${r * .78}" ry="${r * .34}" fill="${fill}"/>` : ''}</g>`; }
    return { W, D, H, vbW, vbH, P, pts, poly, box, disc, bowl, T };
  }

  // ---------- đồ trang trí isometric (đặt theo ô sàn tx,ty) ----------
  const DECOR = {
    tham_len: { fw: 2, fd: 2, flat: true, draw: (R, x, y) => R.poly([[x + .1, y + .1, .02], [x + 1.9, y + .1, .02], [x + 1.9, y + 1.9, .02], [x + .1, y + 1.9, .02]], '#f6a7a0') + R.poly([[x + .45, y + .45, .03], [x + 1.55, y + .45, .03], [x + 1.55, y + 1.55, .03], [x + .45, y + 1.55, .03]], '#ffd9a8', 'stroke-dasharray="4 3"') },
    cay_xanh: { fw: 1, fd: 1, draw: (R, x, y) => { const [sx, sy] = R.P(x + .5, y + .5, .62); return R.box(x + .22, y + .22, 0, .56, .56, .55, '#e98a6a') + `<g><circle cx="${sx - 9}" cy="${sy - 14}" r="13" fill="#6cc18a" ${SW}/><circle cx="${sx + 9}" cy="${sy - 18}" r="14" fill="#7fcf98" ${SW}/><circle cx="${sx}" cy="${sy - 32}" r="13" fill="#8ed9a6" ${SW}/><path d="M${sx - 2} ${sy - 30} q4 6 0 12" stroke="#4f9a6a" stroke-width="2" fill="none"/></g>`; } },
    thap_cao: { fw: 1, fd: 1, draw: (R, x, y) => R.box(x + .1, y + .1, 0, .8, .8, .18, '#d9a676') + R.box(x + .4, y + .4, .18, .22, .22, 1.3, '#e8cfa4') + R.box(x + .05, y + .05, 1.48, .9, .9, .16, '#d9a676') + R.box(x + .4, y + .4, 1.64, .22, .22, .8, '#e8cfa4') + R.box(x + .15, y + .15, 2.44, .7, .7, .14, '#c98f5a') + (() => { const [sx, sy] = R.P(x + .9, y + .5, 1.2); return `<path d="M${sx} ${sy - 4} v14" stroke="${LN}" stroke-width="1.5"/><circle cx="${sx}" cy="${sy + 12}" r="4" fill="#ff8fb1" ${SW}/>`; })() },
    dem_ngoi: { fw: 1, fd: 1, draw: (R, x, y) => R.box(x + .12, y + .12, 0, .76, .76, .26, '#a7c8f2') + R.disc(x + .5, y + .5, .27, .22, '#cfe2fb') },
    den_ngu: { fw: 1, fd: 1, draw: (R, x, y) => { const [bx, by] = R.P(x + .5, y + .5, 0), [tx, ty] = R.P(x + .5, y + .5, 1.9); return R.disc(x + .5, y + .5, .01, .25, '#d9a676') + `<path d="M${bx} ${by} L${tx} ${ty}" stroke="${LN}" stroke-width="3" stroke-linecap="round"/><path d="M${tx - 18} ${ty + 10} L${tx - 11} ${ty - 12} L${tx + 11} ${ty - 12} L${tx + 18} ${ty + 10} Z" fill="#ffe08a" ${SW}/><ellipse cx="${tx}" cy="${ty + 10}" rx="18" ry="5" fill="#fff3c4" ${SW}/>`; } },
    ke_sach: { fw: 1, fd: 1, draw: (R, x, y) => { let g = R.box(x + .1, y + .2, 0, .8, .6, 2.1, '#c98f5a'); [.35, 1.0, 1.65].forEach((z, k) => { ['#f2a64a', '#5fa7d9', '#ef7f6a', '#6cc18a', '#a387e6'].forEach((c, j) => { if ((j + k) % 4 === 3) return; g += R.box(x + .16 + j * .14, y + .78, z, .12, .04, .42 - (j % 2) * .08, c, { noRight: true }); }); }); return g; } },
    // Đồ thưởng Bài 6, Bài 7
    bo_bep: { fw: 1, fd: 1, draw: (R, x, y) => { const [hx, hy] = R.P(x + .35, y + .4, 1.02), [ex, ey] = R.P(x + .35, y + .02, 1.02); return R.box(x + .08, y + .12, 0, .84, .76, .9, '#9cc9a8') + R.box(x + .04, y + .08, .9, .92, .84, .08, '#f2d2b0') + R.box(x + .55, y + .25, .98, .32, .5, .05, '#e3c08f') + R.disc(x + .32, y + .5, .99, .2, '#6b625b') + `<path d="M${hx} ${hy} L${ex} ${ey}" stroke="${LN}" stroke-width="5" stroke-linecap="round"/>`; } },
    cay_nho: { fw: 1, fd: 1, draw: (R, x, y) => { const [sx, sy] = R.P(x + .5, y + .5, .4); return R.box(x + .32, y + .32, 0, .36, .36, .36, '#f4a4b0') + `<g><circle cx="${sx - 6}" cy="${sy - 8}" r="9" fill="#6cc18a" ${SW}/><circle cx="${sx + 6}" cy="${sy - 11}" r="9.5" fill="#7fcf98" ${SW}/><circle cx="${sx}" cy="${sy - 20}" r="8" fill="#8ed9a6" ${SW}/></g>`; } },
    den_hoc: { fw: 1, fd: 1, draw: (R, x, y) => { const [bx, by] = R.P(x + .35, y + .5, .76), [mx, my] = R.P(x + .35, y + .5, 1.35), [tx, ty] = R.P(x + .6, y + .5, 1.45); return R.box(x + .12, y + .12, 0, .76, .76, .74, '#c98b5a') + R.disc(x + .35, y + .5, .75, .12, '#5fa7d9') + `<path d="M${bx} ${by} L${mx} ${my} L${tx} ${ty}" fill="none" stroke="${LN}" stroke-width="3" stroke-linecap="round"/><path d="M${tx - 4} ${ty - 6} l14 -2 l4 12 l-16 4 z" fill="#5fa7d9" ${SW}/><path d="M${tx + 6} ${ty + 10} l8 14" stroke="#fff3a0" stroke-width="8" opacity=".45"/>`; } },
    // Đồ thưởng Bài 6–8 chương Sức khỏe
    den_ngu_sao: { fw: 1, fd: 1, draw: (R, x, y) => { const [sx, sy] = R.P(x + .5, y + .5, 1.25), st = (cx, cy, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1); } return d + 'Z'; }; return R.box(x + .2, y + .2, 0, .6, .6, .62, '#c7b4f5') + R.disc(x + .5, y + .5, .62, .12, '#8f86d8') + `<circle cx="${sx}" cy="${sy}" r="26" fill="#fff3a6" opacity=".45"/><path d="M${sx} ${sy + 22} L${sx} ${sy + 8}" stroke="${LN}" stroke-width="3" stroke-linecap="round"/><path d="${st(sx, sy - 2, 18)}" fill="#ffd34d" ${SW}/><circle cx="${sx - 5}" cy="${sy - 6}" r="3" fill="#fffbe0"/>`; } },
    hop_nuoc_loc: { fw: 1, fd: 1, draw: (R, x, y) => { const [tx, ty] = R.P(x + .5, y + .82, .78); return R.box(x + .2, y + .2, 0, .6, .6, .7, '#9cc9a8') + R.box(x + .26, y + .26, .7, .48, .48, .62, '#bfe6ff', { top: '#dff3ff' }) + R.box(x + .22, y + .22, 1.32, .56, .56, .1, '#4fb3ea') + `<path d="M${tx} ${ty} l6 4 v6" fill="none" stroke="${LN}" stroke-width="3" stroke-linecap="round"/><circle cx="${tx + 6}" cy="${ty + 14}" r="2.4" fill="#4fb3ea"/>`; } },
    hop_so_cuu: { fw: 1, fd: 1, draw: (R, x, y) => { const [ax, ay] = R.P(x + .36, y + .84, .55), [bx, by] = R.P(x + .64, y + .84, .55), [ux, uy] = R.P(x + .5, y + .84, .7), [dx, dy] = R.P(x + .5, y + .84, .4); return R.box(x + .14, y + .14, 0, .72, .72, .3, '#c98952') + R.box(x + .2, y + .26, .3, .6, .58, .5, '#fffaf2', { top: '#ffffff' }) + R.box(x + .4, y + .44, .8, .2, .2, .06, '#d9604a') + `<path d="M${ax} ${ay} L${bx} ${by} M${ux} ${uy} L${dx} ${dy}" stroke="#e8624e" stroke-width="6" stroke-linecap="round"/>`; } },
  };
  const WALL = ['tranh', 'den_day'];

  // ---------- phòng ----------
  const ROOMS = { nho: { W: 6, D: 5, H: 4 }, lon: { W: 8, D: 7, H: 4.2 } };
  // nội thất cố định (ô bị chiếm) và điểm đứng của Mochi
  function layout(kind) {
    const r = ROOMS[kind] || ROOMS.nho, W = r.W, D = r.D;
    const f = {
      bed: [W - 2.3, .15, 2.15, 1.55], desk: [.15, 1.4, 1.05, 1.9], chair: [1.35, 2.0, .8, .8],
      litter: [W - 1.1, D - 1.15, .95, .95], bowls: [1.0, D - 1.0, 1.6, .7],
    };
    if (kind === 'lon') { f.sofa = [3.1, .15, 2.2, 1.0]; f.plant0 = [W - 1.0, 2.2, .8, .8]; }
    const A = {
      center: [W * .45, D * .55], bowl: [1.35, D - 1.5], water: [2.15, D - 1.5], litter: [W - .62, D - .62],
      bed: [W - 1.25, .9, .72], desk: [1.75, 2.4, .62], door: [.25, D - .55], play: [W * .6, D * .72],
    };
    return { ...r, f, A };
  }
  function blocked(L) { const s = new Set(); Object.values(L.f).forEach(([x, y, w, d]) => { for (let i = Math.floor(x); i < Math.ceil(x + w); i++) for (let j = Math.floor(y); j < Math.ceil(y + d); j++) s.add(i + ',' + j); }); for (let j = L.D - 2; j < L.D; j++) s.add('0,' + j); return s; }
  const DEFAULT_POS = { nho: { tham_len: [2, 2], cay_xanh: [3, 0], thap_cao: [5, 2], dem_ngoi: [3, 3], den_ngu: [2, 0], ke_sach: [1, 0] }, lon: { tham_len: [3, 3], cay_xanh: [5, 0], thap_cao: [7, 3], dem_ngoi: [5, 4], den_ngu: [2, 0], ke_sach: [1, 0] } };

  // ---------- phòng: phong cách game trang trí nhà isometric (chi tiết, nét nâu mảnh, ấm) ----------
  const PAL = { line: '#5b3a32', wallA: '#f9dcc8', wallB: '#f4cdb6', wallSA: '#f0c9b2', wallSB: '#ebbda4', wain: '#e7a084', wainS: '#dc9478', panel: '#f0b399', rail: '#fff3e4', plank1: '#dc9a63', plank2: '#d18d58', seam: '#b4703f', wood: '#c98952', woodD: '#a86f3e', sage: '#9cc5a1', teal: '#6fb9ad', mustard: '#f2c14e', coral: '#f08a70', pink: '#f4a4b0', cream: '#fff3e0', leaf: '#6fb37a', leafD: '#4f9a62' };
  const sparkle = (x, y, s = 9, o = 1) => `<path d="M${x} ${y - s} Q${x + s * .18} ${y - s * .18} ${x + s} ${y} Q${x + s * .18} ${y + s * .18} ${x} ${y + s} Q${x - s * .18} ${y + s * .18} ${x - s} ${y} Q${x - s * .18} ${y - s * .18} ${x} ${y - s}Z" fill="#fff" opacity="${o}" stroke="#fff" stroke-width=".6"/>`;
  function tree(x, y, r, c1 = '#7cb87a', c2 = '#5e9e64') { return `<g><path d="M${x} ${y} v${r * 1.1}" stroke="${PAL.woodD}" stroke-width="${r * .22}" stroke-linecap="round"/><circle cx="${x - r * .55}" cy="${y + r * .1}" r="${r * .7}" fill="${c2}" ${SW}/><circle cx="${x + r * .55}" cy="${y + r * .05}" r="${r * .72}" fill="${c2}" ${SW}/><circle cx="${x}" cy="${y - r * .45}" r="${r * .85}" fill="${c1}" ${SW}/><circle cx="${x - r * .3}" cy="${y - r * .65}" r="${r * .22}" fill="#a6d49a"/></g>`; }
  function room(kind = 'nho', placed = [], pos = {}, st = {}) {
    const L = layout(kind), R = make(L.W, L.D, L.H, st.outside ? 70 : 26), { P, poly, box } = R, W = L.W, D = L.D, H = L.H, pts = R.pts;
    const wb = (x0, x1, z0, z1, fill, ex = '') => poly([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], fill, ex); // mặt tường sau (y=0)
    const wl = (y0, y1, z0, z1, fill, ex = '') => poly([[0, y0, z0], [0, y1, z0], [0, y1, z1], [0, y0, z1]], fill, ex); // mặt tường trái (x=0)
    const arch = (x0, x1, z0, z1, plane, fill, ex = '') => { const c = (x0 + x1) / 2, r = (x1 - x0) / 2, a = []; a.push(plane(x0, z0)); for (let k = 0; k <= 12; k++) { const t = Math.PI - k * Math.PI / 12; a.push(plane(c + r * Math.cos(t), z1 - r + r * Math.sin(t))); } a.push(plane(x1, z0)); return poly(a, fill, ex); };
    const onB = (x, z) => [x, 0, z], onL = (y, z) => [0, y, z];
    const shadow = (x, y, w, d, k = .16) => `<polygon points="${pts([[x - .08, y - .02, .002], [x + w + .12, y - .02, .002], [x + w + .12, y + d + .14, .002], [x - .08, y + d + .14, .002]])}" fill="#7a3f22" opacity="${k}"/>`;
    let g = '';
    // nền ngoài trời: cây xanh, bụi cây
    if (st.outside) {
      const [lx, ly] = P(-.4, D * .55, 0), [rx, ry] = P(W * .55, -.4, 0), [bx, by] = P(0, 0, H);
      g += tree(bx - 40, by - 10, 46) + tree(bx + 70, by - 30, 40, '#8cc485') + tree(rx + 120, ry - H * R.T + 40, 44) + tree(lx - 90, ly - H * R.T + 60, 42, '#8cc485') + tree(lx - 40, ly - 10, 30);
      g += `<ellipse cx="${P(W / 2, D / 2)[0]}" cy="${P(W, D)[1] + 14}" rx="${(W + D) * R.T * .62}" ry="26" fill="#a6d49a"/>`;
    }
    g += `<ellipse cx="${P(W / 2, D / 2)[0]}" cy="${P(W, D)[1] + 10}" rx="${(W + D) * R.T * .55}" ry="15" fill="#6b3a22" opacity=".16"/>`;
    // đế diorama
    g += poly([[0, D, -.4], [W, D, -.4], [W, D, 0], [0, D, 0]], PAL.wood) + poly([[W, 0, -.4], [W, D, -.4], [W, D, 0], [W, 0, 0]], PAL.woodD);
    // sàn gỗ ghép so le, hai tông
    g += poly([[0, 0, 0], [W, 0, 0], [W, D, 0], [0, D, 0]], PAL.plank1);
    for (let y = 0; y < D; y += .5) { const row = Math.round(y * 2), off = (row % 3) * .6; for (let x = -off; x < W; x += 1.8) { const x0 = Math.max(0, x), x1 = Math.min(W, x + 1.8); if (x1 - x0 < .05) continue; if ((row + Math.round(x)) % 2) g += `<polygon points="${pts([[x0, y, 0], [x1, y, 0], [x1, y + .5, 0], [x0, y + .5, 0]])}" fill="${PAL.plank2}"/>`; g += `<polyline points="${pts([[x1, y, 0], [x1, y + .5, 0]])}" stroke="${PAL.seam}" stroke-width="1" fill="none"/>`; } g += `<polyline points="${pts([[0, y, 0], [W, y, 0]])}" stroke="${PAL.seam}" stroke-width="1" fill="none" opacity=".8"/>`; }
    // tường sau: sọc + ván ốp + nẹp
    g += wb(0, W, 0, H, PAL.wallA);
    for (let x = 0; x < W; x += .5) g += `<polygon points="${pts([[x, 0, 1.25], [x + .25, 0, 1.25], [x + .25, 0, H], [x, 0, H]])}" fill="${PAL.wallB}"/>`;
    g += wb(0, W, 0, 1.25, PAL.wain); for (let x = .15; x < W - .3; x += .95) g += wb(x, x + .75, .22, 1.0, PAL.panel, 'stroke-width="1"');
    g += wb(0, W, 1.2, 1.36, PAL.rail) + wb(0, W, 0, .14, PAL.rail);
    // tường trái
    g += wl(0, D, 0, H, PAL.wallSA);
    for (let y = 0; y < D; y += .5) g += `<polygon points="${pts([[0, y, 1.25], [0, y + .25, 1.25], [0, y + .25, H], [0, y, H]])}" fill="${PAL.wallSB}"/>`;
    g += wl(0, D, 0, 1.25, PAL.wainS); for (let y = .15; y < D - .3; y += .95) g += wl(y, y + .75, .22, 1.0, '#e6a389', 'stroke-width="1"');
    g += wl(0, D, 1.2, 1.36, PAL.rail) + wl(0, D, 0, .14, PAL.rail);
    // mép tường dày
    g += poly([[-.2, -.2, H], [W, -.2, H], [W, 0, H], [0, 0, H], [0, D, H], [-.2, D, H]], PAL.rail) + poly([[W, -.2, H], [W, 0, H], [W, 0, 0], [W, -.2, 0]], PAL.wallB) + poly([[-.2, D, H], [0, D, H], [0, D, 0], [-.2, D, 0]], PAL.wallSB);
    // cửa sổ vòm + bệ cửa + chậu hoa
    const w0 = kind === 'lon' ? 1.1 : .9, w1 = w0 + 1.7;
    g += arch(w0 - .14, w1 + .14, 1.55, 3.75, onB, PAL.cream);
    g += arch(w0, w1, 1.7, 3.6, onB, st.night ? '#3e4d86' : '#bfe8ff');
    if (!st.night) { const [sx, sy] = P(w0 + .5, 0, 2.3); g += `<path d="M${sx} ${sy} q12 -12 26 -3 q12 -8 22 4z" fill="#fff" opacity=".9"/>` + tree(...P(w0 + 1.25, 0, 1.95), 13, '#8cc485'); }
    else { const [sx, sy] = P(w0 + .55, 0, 3); g += `<path d="M${sx} ${sy - 8} a8 8 0 1 0 8 10 a6 6 0 1 1 -8 -10z" fill="#ffe9a8"/>`; }
    const wm = (w0 + w1) / 2; g += `<polyline points="${pts([[wm, 0, 1.7], [wm, 0, 3.6]])}" stroke="${PAL.line}" stroke-width="2.2" fill="none"/><polyline points="${pts([[w0, 0, 2.55], [w1, 0, 2.55]])}" stroke="${PAL.line}" stroke-width="1.8" fill="none"/>`;
    g += box(w0 - .25, 0, 1.55, w1 - w0 + .5, .28, .1, PAL.cream);
    [[w0 + .2, PAL.coral], [w0 + .8, PAL.teal], [w1 - .45, PAL.mustard]].forEach(([x, c]) => { const [sx, sy] = P(x + .1, .14, 1.68); g += box(x, .06, 1.65, .22, .16, .2, c) + `<circle cx="${sx}" cy="${sy - 8}" r="6" fill="${PAL.leaf}" ${SW}/><circle cx="${sx + 5}" cy="${sy - 12}" r="4" fill="${PAL.pink}" ${SW}/>`; });
    // kệ đĩa treo tường + đồng hồ
    const s0 = kind === 'lon' ? 4.2 : 3.4;
    g += box(s0, 0, 2.95, 1.6, .3, .09, PAL.wood);
    [0, 1, 2, 3].forEach(k => { const [sx, sy] = P(s0 + .25 + k * .38, .05, 3.27); g += `<ellipse cx="${sx}" cy="${sy}" rx="8" ry="9" fill="${['#fff', '#cfe9f0', '#fff', '#f7d3d8'][k]}" ${SW}/><ellipse cx="${sx}" cy="${sy}" rx="4" ry="4.5" fill="none" stroke="${['#6fb9ad', '#f08a70', '#f2c14e', '#6fb9ad'][k]}" stroke-width="1.4"/>`; });
    g += box(s0 + .1, .02, 2.62, .28, .2, .3, PAL.teal) + box(s0 + .55, .02, 2.62, .22, .2, .22, PAL.mustard) + box(s0 + 1.05, .02, 2.62, .32, .2, .26, PAL.coral);
    { const [cx, cy] = P(s0 + .9, 0, 3.75); g += `<circle cx="${cx}" cy="${cy}" r="10" fill="${PAL.cream}" ${SW}/><path d="M${cx} ${cy - 6} V${cy} l4 3" stroke="${PAL.line}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`; }
    // cửa ra vào vòm (tường trái)
    const dy0 = D - 1.85, dy1 = D - .45, dz = 3.05;
    g += arch(dy0 - .12, dy1 + .12, 0, dz + .12, onL, PAL.cream);
    if (st.door) g += arch(dy0, dy1, 0, dz, onL, '#fff1b8') + poly([[0, dy1, 0], [.95, dy1 + .25, 0], [.95, dy1 + .25, dz - .4], [0, dy1, dz - .1]], PAL.coral);
    else { g += arch(dy0, dy1, 0, dz, onL, PAL.coral); g += arch(dy0 + .25, dy1 - .25, 1.75, dz - .25, onL, '#fff1b8'); g += wl(dy0 + .25, dy1 - .25, .3, 1.45, '#e47a62', 'stroke-width="1"'); const [kx, ky] = P(0, dy1 - .3, 1.45); g += `<circle cx="${kx}" cy="${ky}" r="3.5" fill="${PAL.mustard}" ${SW}/>`; }
    { const [lx, ly] = P(0, dy0 - .45, 2.7); g += `<path d="M${lx} ${ly + 8} v-6" stroke="${PAL.line}" stroke-width="2"/><path d="M${lx - 8} ${ly + 2} l3 -12 h10 l3 12z" fill="${PAL.mustard}" ${SW}/>`; }
    // thảm tròn giữa phòng
    { const [cx, cy] = P(W * .5, D * .58, 0); g += `<ellipse cx="${cx}" cy="${cy}" rx="${R.T * 2.4}" ry="${R.T * 1.2}" fill="${PAL.teal}" ${SW}/><ellipse cx="${cx}" cy="${cy}" rx="${R.T * 1.9}" ry="${R.T * .92}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/><ellipse cx="${cx}" cy="${cy}" rx="${R.T * 1.2}" ry="${R.T * .55}" fill="#8fcabd"/>`; }
    // đồ treo tường theo đồ trang trí
    const items = []; const add = (k, draw) => items.push({ k, draw });
    if (placed.includes('tranh')) { const x0 = kind === 'lon' ? 3.0 : 2.85; g += wb(x0, x0 + .5, 2.2, 3.0, PAL.mustard) + wb(x0 + .07, x0 + .43, 2.28, 2.92, '#bfe8ff') + poly([[x0 + .08, .01, 2.3], [x0 + .25, .01, 2.7], [x0 + .42, .01, 2.3]], PAL.leaf); }
    if (placed.includes('den_day')) { let s = ''; for (let x = .3; x < W; x += .5) { const [sx, sy] = P(x, 0, H - .3 - Math.sin(x * 1.5) * .15); s += `<circle cx="${sx}" cy="${sy}" r="4" fill="${['#ffd34d', '#ff9fb2', '#9ad8ff', '#a8e6b8'][Math.round(x / .5) % 4]}" ${SW}/>`; } for (let y = .3; y < D - 2.1; y += .5) { const [sx, sy] = P(0, y, H - .3 - Math.sin(y * 1.5) * .15); s += `<circle cx="${sx}" cy="${sy}" r="4" fill="${['#ffd34d', '#ff9fb2', '#9ad8ff', '#a8e6b8'][Math.round(y / .5) % 4]}" ${SW}/>`; } g += s; }
    // nội thất cố định
    const f = L.f;
    add([f.bed[0], f.bed[1]], () => { const [x, y, w, d] = f.bed; let s = shadow(x, y, w, d) + box(x, y, 0, w, d, .4, PAL.wood);
      s += box(x + .05, y + .05, .4, w - .1, d - .1, .26, PAL.cream);
      s += box(x + .05, y + .5, .66, w - .1, d - .55, .07, PAL.pink);
      for (let k = 1; k < 4; k++) s += `<polyline points="${pts([[x + .05 + k * (w - .1) / 4, y + .5, .73], [x + .05 + k * (w - .1) / 4, y + d - .05, .73]])}" stroke="#fff" stroke-width="1.5" fill="none" opacity=".8"/>`;
      s += `<polyline points="${pts([[x + .05, y + .5 + (d - .55) / 2, .73], [x + w - .05, y + .5 + (d - .55) / 2, .73]])}" stroke="#fff" stroke-width="1.5" fill="none" opacity=".8"/>`;
      s += box(x + w - .8, y + .12, .66, .62, .7, .18, '#ffffff') + box(x + w - .8, y + .82, .66, .62, .55, .16, '#fdf3e6');
      s += box(x - .02, y - .05, 0, w + .04, .16, 1.15, PAL.wood) + arch(x + .1, x + w - .1, 1.15, 1.55, (a, z) => [a, y - .05, z], PAL.wood) + arch(x + .3, x + w - .3, 1.0, 1.35, (a, z) => [a, y + .11, z], PAL.mustard, 'stroke-width="1"');
      s += box(x + w - .14, y - .04, 0, .16, d + .06, .7, PAL.wood);
      return s; });
    add([f.desk[0], f.desk[1]], () => { const [x, y, w, d] = f.desk; let s = shadow(x, y, w, d);
      s += box(x, y + d - .7, 0, w, .7, 1.08, PAL.sage); [.3, .62].forEach(z => { s += poly([[x + w, y + d - .65, z], [x + w, y + d - .05, z], [x + w, y + d - .05, z + .26], [x + w, y + d - .65, z + .26]], '#b5d6b8', 'stroke-width="1"'); const [hx, hy] = P(x + w, y + d - .35, z + .13); s += `<circle cx="${hx}" cy="${hy}" r="2.2" fill="${PAL.line}"/>`; });
      s += box(x, y, 0, .1, .1, 1.08, PAL.woodD) + box(x + w - .1, y, 0, .1, .1, 1.08, PAL.woodD) + box(x, y, 1.08, w, d, .12, PAL.wood);
      s += box(x + .2, y + .35, 1.2, .55, .7, .04, '#7d8fa8') + poly([[x + .2, y + .35, 1.24], [x + .2, y + 1.05, 1.24], [x + .03, y + 1.05, 1.72], [x + .03, y + .35, 1.72]], '#cfe9f5');
      s += box(x + .3, y + 1.35, 1.2, .45, .32, .12, PAL.coral) + box(x + .3, y + 1.35, 1.32, .45, .32, .1, PAL.mustard) + box(x + .3, y + 1.35, 1.42, .45, .32, .08, PAL.teal);
      const [lx, ly] = P(x + .3, y + .1, 1.2), [hx, hy] = P(x + .3, y + .1, 1.95); s += `<path d="M${lx} ${ly} L${hx} ${hy} l9 5" stroke="${PAL.line}" stroke-width="2.2" fill="none"/><path d="M${hx + 3} ${hy - 1} l16 3 l-7 12z" fill="${PAL.mustard}" ${SW}/>`;
      { const [mx, my] = P(x + .8, y + .2, 1.2); s += `<rect x="${mx - 4}" y="${my - 12}" width="9" height="11" rx="2" fill="#fff" ${SW}/><path d="M${mx} ${my - 14} q3 -5 0 -9" stroke="#e7c8b0" stroke-width="1.5" fill="none"/>`; }
      return s; });
    add([f.chair[0], f.chair[1]], () => { const [x, y, w, d] = f.chair; return shadow(x, y, w, d, .12) + box(x + .06, y + .06, 0, .08, .08, .6, PAL.woodD) + box(x + w - .14, y + d - .14, 0, .08, .08, .6, PAL.woodD) + box(x, y, .6, w, d, .12, PAL.teal) + box(x + w - .12, y, .72, .12, d, .75, PAL.teal) + box(x + w - .1, y + .2, .9, .02, d - .4, .35, '#8fcabd', { noLeft: true }); });
    add([f.litter[0], f.litter[1]], () => { const [x, y, w, d] = f.litter, dirty = st.litter || 0; let s = shadow(x, y, w, d, .12) + box(x, y, 0, w, d, .34, '#8fb8de') + poly([[x + .08, y + .08, .32], [x + w - .08, y + .08, .32], [x + w - .08, y + d - .08, .32], [x + .08, y + d - .08, .32]], '#f2dfb8'); for (let k = 0; k < dirty; k++) { const [sx, sy] = P(x + .3 + k * .2, y + .4 + (k % 2) * .2, .33); s += `<ellipse cx="${sx}" cy="${sy}" rx="5" ry="3" fill="#a67c52"/>`; } return s; });
    add([f.bowls[0], f.bowls[1]], () => { const [mx, my] = P(1.75, D - 1.25, 0); return `<ellipse cx="${mx}" cy="${my}" rx="${R.T * 1.3}" ry="${R.T * .6}" fill="${PAL.mustard}" ${SW}/><ellipse cx="${mx}" cy="${my}" rx="${R.T * 1.05}" ry="${R.T * .45}" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 4"/>` + R.bowl(1.35, D - 1.25, PAL.coral, st.bowl ? '#c98a4a' : null) + R.bowl(2.15, D - 1.25, '#7cb8f2', st.water === false ? null : '#9ad8ff'); });
    if (f.sofa) add([f.sofa[0], f.sofa[1]], () => { const [x, y, w, d] = f.sofa; return shadow(x, y, w, d) + box(x, y, 0, w, d, .45, PAL.sage) + box(x + .1, y + .3, .45, w - .2, d - .35, .14, '#b5d6b8') + box(x, y, .45, w, .3, .6, PAL.sage) + box(x, y, .45, .25, d, .32, '#8cbc92') + box(x + w - .25, y, .45, .25, d, .32, '#8cbc92') + box(x + .5, y + .32, .6, .4, .2, .35, PAL.pink) + box(x + 1.3, y + .32, .6, .4, .2, .35, PAL.mustard) + box(x + .7, y + 1.3, 0, .9, .6, .5, PAL.wood) + box(x + .75, y + 1.35, .5, .8, .5, .04, PAL.cream); });
    if (f.plant0) add([f.plant0[0], f.plant0[1]], () => DECOR.cay_xanh.draw(R, f.plant0[0] - .1, f.plant0[1] - .1));
    // cây lớn góc phòng
    add([.1, .1], () => { const [sx, sy] = P(.55, .55, .7); return shadow(.2, .2, .7, .7) + box(.25, .25, 0, .6, .6, .7, PAL.coral) + box(.25, .25, .55, .6, .6, .08, '#e47a62') + `<g>${[[-16, -20, 16, PAL.leafD], [14, -26, 17, PAL.leafD], [-6, -42, 18, PAL.leaf], [16, -46, 14, PAL.leaf], [-20, -50, 12, '#8cc485'], [2, -62, 13, '#8cc485']].map(([dx, dy, r, c]) => `<path d="M${sx} ${sy} Q${sx + dx * .4} ${sy + dy * .5} ${sx + dx} ${sy + dy}" stroke="${PAL.leafD}" stroke-width="2" fill="none"/><ellipse cx="${sx + dx}" cy="${sy + dy}" rx="${r}" ry="${r * .62}" transform="rotate(${dx > 0 ? -25 : 25} ${sx + dx} ${sy + dy})" fill="${c}" ${SW}/><path d="M${sx + dx - r * .6} ${sy + dy} h${r * 1.2}" stroke="#a6d49a" stroke-width="1.2" transform="rotate(${dx > 0 ? -25 : 25} ${sx + dx} ${sy + dy})"/>`).join('')}</g>`; });
    // đồ trang trí đặt trên sàn
    const dp = { ...DEFAULT_POS[kind], ...pos };
    placed.filter(k => DECOR[k]).forEach(k => { const [tx, ty] = dp[k] || [1, 1]; add([tx + (DECOR[k].flat ? -9 : 0), ty], () => `<g class="idec" data-id="${k}">${DECOR[k].flat ? '' : shadow(tx + .1, ty + .1, DECOR[k].fw - .2, DECOR[k].fd - .2, .12)}${DECOR[k].draw(R, tx, ty)}</g>`); });
    items.sort((a, b) => (a.k[0] + a.k[1]) - (b.k[0] + b.k[1])).forEach(it => g += it.draw());
    if (st.night) g += `<polygon points="${pts([[0, 0, H], [W, 0, H], [W, 0, 0], [W, D, 0], [0, D, 0], [0, D, H]])}" fill="#1d2550" opacity=".32" pointer-events="none"/>`;
    if (st.sparkle !== false) { const sp = [[W * .3, 0, H + .6, 10], [W * .85, 0, H + .2, 7], [-.3, D * .4, H + .4, 8], [W + .2, D * .5, .8, 9], [W * .5, D + .3, -.1, 6]]; sp.forEach(([x, y, z, s]) => { const [sx, sy] = P(x, y, z); g += `<g class="spk">${sparkle(sx, sy, s, .95)}</g>`; }); }
    return { svg: `<svg class="isoroom" viewBox="0 0 ${R.vbW.toFixed(0)} ${R.vbH.toFixed(0)}" aria-hidden="true" data-noink="1">${g}</svg>`, L, R };
  }
  // vị trí % trên khung của một điểm (x,y,z) để đặt Mochi bằng HTML
  function pct(R, x, y, z = 0) { const [sx, sy] = R.P(x, y, z); return [sx / R.vbW * 100, sy / R.vbH * 100]; }
  // đổi toạ độ màn hình (theo viewBox) về ô sàn
  function toTile(R, sx, sy) { const P0 = R.P(0, 0, 0), u = (sx - P0[0]) / R.T, v = (sy - P0[1]) / (R.T / 2); return [(u + v) / 2, (v - u) / 2]; }
  function fits(kind, id, tx, ty, pos, placed) {
    const L = layout(kind), it = DECOR[id]; if (!it) return false;
    if (tx < 0 || ty < 0 || tx + it.fw > L.W || ty + it.fd > L.D) return false;
    if (it.flat) return true;
    const b = blocked(L), dp = { ...DEFAULT_POS[kind], ...pos };
    placed.filter(k => k !== id && DECOR[k] && !DECOR[k].flat).forEach(k => { const [x, y] = dp[k]; for (let i = 0; i < DECOR[k].fw; i++) for (let j = 0; j < DECOR[k].fd; j++) b.add((x + i) + ',' + (y + j)); });
    for (let i = 0; i < it.fw; i++) for (let j = 0; j < it.fd; j++) if (b.has((tx + i) + ',' + (ty + j))) return false;
    return true;
  }
  // Ngôi nhà mini (thẻ chọn nhà)
  function house(kind) {
    const big = kind === 'lon', R = make(big ? 5 : 3.6, big ? 4.4 : 3.2, big ? 3.6 : 2.6), { box, P, poly } = R, W = R.W, D = R.D, H = R.H;
    let g = `<ellipse cx="${P(W / 2, D / 2)[0]}" cy="${P(W, D)[1] + 6}" rx="${(W + D) * R.T * .55}" ry="12" fill="#7a4a2e" opacity=".14"/>`;
    g += box(-.3, -.3, -.2, W + .6, D + .6, .2, '#a8e6b8');
    g += box(0, 0, 0, W, D, H, big ? '#ffd9bf' : '#ffe7cf');
    // mái: mái sau, đầu hồi, mái trước
    const rc = big ? '#ef7f6a' : '#f2a64a';
    g += poly([[-.25, -.25, H], [W + .25, -.25, H], [W + .25, D / 2, H + 1.4], [-.25, D / 2, H + 1.4]], dark(rc, .25));
    g += poly([[W + .02, 0, H], [W + .02, D, H], [W + .02, D / 2, H + 1.4]], dark(big ? '#ffd9bf' : '#ffe7cf'));
    g += poly([[-.25, D + .25, H], [W + .25, D + .25, H], [W + .25, D / 2, H + 1.4], [-.25, D / 2, H + 1.4]], rc);
    // cửa + cửa sổ
    g += poly([[W * .35, D + .005, 0], [W * .35 + .8, D + .005, 0], [W * .35 + .8, D + .005, 1.7], [W * .35, D + .005, 1.7]], '#c98f5a');
    g += poly([[W + .005, .5, 1.1], [W + .005, 1.5, 1.1], [W + .005, 1.5, 2], [W + .005, .5, 2]], '#bfe6ff');
    if (big) { g += poly([[W + .005, 2.4, 1.1], [W + .005, 3.4, 1.1], [W + .005, 3.4, 2], [W + .005, 2.4, 2]], '#bfe6ff') + box(W * .62, D, 1.9, 1.2, .5, .1, '#f2d2b0') + DECOR.cay_xanh.draw(R, W - .6, D + .1); }
    else g += box(W * .1, D, 0, .5, .5, .45, '#8fb8de');
    return `<svg class="isohouse" viewBox="0 0 ${R.vbW.toFixed(0)} ${(R.vbH + 40).toFixed(0)}" aria-hidden="true" data-noink="1"><g transform="translate(0 40)">${g}</g></svg>`;
  }
  // hình thu nhỏ một món đồ trang trí (kho đồ, cửa hàng)
  // hình thu nhỏ một món đồ trang trí (kho đồ, cửa hàng): khung nhìn bó sát món đồ
  const EXT = { tham_len: [0, 0, 2, 2, .1], cay_xanh: [.5, .5, 1, 1, 1.9], thap_cao: [.5, .5, 1, 1, 2.6], dem_ngoi: [.5, .5, 1, 1, .6], den_ngu: [.5, .5, 1, 1, 2.3], ke_sach: [.5, .5, 1, 1, 2.2], bo_bep: [.5, .5, 1, 1, 1.2], cay_nho: [.5, .5, 1, 1, 1.1], den_hoc: [.5, .5, 1, 1, 1.7], den_ngu_sao: [.5, .5, 1, 1, 1.9], hop_nuoc_loc: [.5, .5, 1, 1, 1.5], hop_so_cuu: [.5, .5, 1, 1, 1] };
  function thumb(id) {
    const R = make(2, 2, 2.8);
    let g, bb;
    if (id === 'tranh') { g = R.poly([[.3, 0, .8], [1.8, 0, .8], [1.8, 0, 2.2], [.3, 0, 2.2]], '#fff8ee') + R.poly([[.45, .005, .95], [1.65, .005, .95], [1.65, .005, 2.05], [.45, .005, 2.05]], '#bfe6ff') + R.poly([[.5, .01, 1], [1, .01, 1.7], [1.3, .01, 1.3], [1.6, .01, 1]], '#7fcf98'); bb = [[.3, 0, .8], [1.8, 0, 2.2], [.3, 0, 2.2], [1.8, 0, .8]]; }
    else if (id === 'den_day') { g = ''; for (let x = .1; x < 2; x += .35) { const [sx, sy] = R.P(x, 0, 2 - Math.sin(x * 2) * .25); g += `<circle cx="${sx}" cy="${sy}" r="5.5" fill="${['#ffd34d', '#ff9fb2', '#9ad8ff', '#a8e6b8'][Math.round(x / .35) % 4]}" ${SW}/>`; } bb = [[0, 0, 1.6], [2, 0, 2.3]]; }
    else { const [x, y, w, d, h] = EXT[id]; g = DECOR[id].draw(R, x, y); bb = [[x, y, 0], [x + w, y, 0], [x, y + d, 0], [x + w, y + d, 0], [x, y, h], [x + w, y, h], [x, y + d, h], [x + w, y + d, h]]; }
    const ps = bb.map(p => R.P(...p)), xs = ps.map(p => p[0]), ys = ps.map(p => p[1]), m = 8;
    const x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m - (id === 'cay_xanh' ? 20 : 0), w0 = Math.max(...xs) - x0 + m, h0 = Math.max(...ys) - y0 + m;
    return `<svg class="isoroom" viewBox="${x0.toFixed(0)} ${y0.toFixed(0)} ${w0.toFixed(0)} ${h0.toFixed(0)}" aria-hidden="true" data-noink="1">${g}</svg>`;
  }
  return { room, layout, pct, toTile, fits, house, thumb, DECOR, WALL, DEFAULT_POS, ROOMS };
})();
