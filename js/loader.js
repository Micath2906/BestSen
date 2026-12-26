// PROTOTYPE - NOT FOR PRODUCTION
// Tải lười các file bài học: trang đầu chỉ nạp phần chung, bài của chương nào thì mở bài mới tải gói của chương đó.
// Gần một nửa dung lượng trang là code bài học, nên tải lười giúp vào game nhanh hơn trên điện thoại.
// Thêm bài mới: ghi file vào đúng gói bên dưới (theo chương của bài).
(() => {
  const PACKS = {
    core: ['games.js'], // 14 bài gốc thuộc cả 3 chương, luôn tải trước
    ds: ['life-data.js', 'life-games.js'],
    sk: ['health-data.js', 'health-games.js', 'health2-data.js', 'health2-games.js'],
    dc: ['smart-data.js', 'smart-games.js'],
  };
  const got = {};
  const script = src => got[src] || (got[src] = new Promise(res => {
    const s = document.createElement('script'); s.src = src; s.async = false;
    s.onload = () => res(true); s.onerror = () => { delete got[src]; res(false); }; // thiếu file (vd. gói chưa có) thì bỏ qua
    document.body.appendChild(s);
  }));
  const pack = k => Promise.all((PACKS[k] || []).map(script));
  window.LOADER = {
    // Tải gói chung rồi gói của chương; trả về khi hàm bài đã sẵn sàng
    async forGame(id, chapterId) { await pack('core'); await pack(chapterId); return !!(window.GAMES && window.GAMES[id]); },
    prefetch(chapterId) { pack('core').then(() => pack(chapterId)); },
    all() { return pack('core').then(() => Promise.all(Object.keys(PACKS).map(pack))); },
  };
})();
