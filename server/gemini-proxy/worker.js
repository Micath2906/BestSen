// PROTOTYPE - NOT FOR PRODUCTION
// Máy chủ trung gian cho trợ lý @be-adulting của Best Sen khi chạy trên GitHub Pages.
// Giữ Gemini API key trong biến bí mật (GEMINI_API_KEY), trình duyệt KHÔNG BAO GIỜ thấy key.
//   POST /ask    {messages:[{role,content}], json?:bool}  → {text}
//   POST /image  {scene:"mô tả cảnh bằng tiếng Anh"}       → {mime, data(base64)}
//   GET  /health                                           → {ok, text, image}
// Không ghi log nội dung câu hỏi (quy định dự án: không lưu câu hỏi của người chơi).
// Biến môi trường (Settings > Variables and Secrets của Worker):
//   GEMINI_API_KEY   (Secret, bắt buộc)
//   ALLOWED_ORIGINS  ví dụ "https://micath2906.github.io" (nhiều trang thì ngăn bằng dấu phẩy)
//   TEXT_MODEL       mặc định "gemini-3.5-flash", lỗi thì thử "gemini-2.5-flash"
//   IMAGE_MODEL      mặc định "gemini-2.5-flash-image" (vẽ ảnh cần bật thanh toán Google AI)
//   IMAGES           "off" để tắt vẽ ảnh
//   PER_MINUTE       số lượt mỗi phút cho một địa chỉ IP, mặc định 12

const API = 'https://generativelanguage.googleapis.com/v1beta/models/';
const STYLE = 'Cute cozy 2D cartoon illustration for a Vietnamese life-skills game for university students. ' +
  'Main character: Mochi, a chubby round orange-and-white calico cat with big shiny eyes and pink cheeks. ' +
  'Style: thick warm-brown outlines, flat pastel colors (cream, coral, mustard yellow, sage green, soft teal), soft shadows, simple cozy background, square-ish composition. ';
const RULES = ' Rules: no text, no letters, no numbers, no logos, no real people or celebrities, no blood, no visible injuries, no pills or syringes in close-up, no weapons, calm and reassuring mood, family-friendly.';
const hits = new Map(); // giới hạn lượt theo IP, tốt nhất có thể trong một isolate

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const allowed = (env.ALLOWED_ORIGINS || 'https://micath2906.github.io').split(',').map(s => s.trim()).filter(Boolean);
    const okOrigin = allowed.includes(origin) || allowed.includes('*');
    const cors = { 'Access-Control-Allow-Origin': okOrigin ? origin : allowed[0], 'Access-Control-Allow-Methods': 'POST, GET, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' };
    const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const path = new URL(req.url).pathname.replace(/\/+$/, '') || '/';
    if (path === '/health') return json({ ok: !!env.GEMINI_API_KEY, text: env.TEXT_MODEL || 'gemini-3.5-flash', image: env.IMAGES === 'off' ? null : env.IMAGE_MODEL || 'gemini-2.5-flash-image' });
    if (!okOrigin) return json({ error: 'origin_not_allowed' }, 403);
    if (req.method !== 'POST') return json({ error: 'method' }, 405);
    if (!env.GEMINI_API_KEY) return json({ error: 'missing_key' }, 500);

    // Giới hạn lượt
    const ip = req.headers.get('CF-Connecting-IP') || 'x', now = Date.now(), lim = +(env.PER_MINUTE || 12);
    const arr = (hits.get(ip) || []).filter(t => now - t < 60000); arr.push(now); hits.set(ip, arr);
    if (arr.length > lim) return json({ error: 'rate_limited' }, 429);

    const raw = await req.text();
    if (raw.length > 40000) return json({ error: 'too_large' }, 413);
    let body; try { body = JSON.parse(raw); } catch (e) { return json({ error: 'bad_json' }, 400); }

    const call = async (model, payload) => {
      const r = await fetch(API + encodeURIComponent(model) + ':generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY }, body: JSON.stringify(payload) });
      const d = await r.json().catch(() => ({}));
      return { status: r.status, d };
    };

    if (path === '/ask') {
      const msgs = Array.isArray(body.messages) ? body.messages.slice(-9) : [];
      if (!msgs.length) return json({ error: 'empty' }, 400);
      const contents = msgs.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: String(m.content || '').slice(0, 16000) }] }));
      const payload = { contents, generationConfig: { temperature: 0.4, maxOutputTokens: 1500, ...(body.json ? { responseMimeType: 'application/json' } : {}) } };
      const models = [env.TEXT_MODEL || 'gemini-3.5-flash', 'gemini-2.5-flash'];
      let last = null;
      for (const m of models) {
        const { status, d } = await call(m, payload); last = status;
        if (status === 429) return json({ error: 'rate_limited' }, 429);
        if (status === 200) {
          const text = ((d.candidates || [])[0]?.content?.parts || []).map(p => p.text || '').join('');
          if (!text) return json({ error: 'blocked' }, 422);
          return json({ text, model: m });
        }
        if (status !== 404 && status !== 400) break; // chỉ thử model dự phòng khi model không tồn tại
      }
      return json({ error: 'upstream', status: last }, 502);
    }

    if (path === '/image') {
      if (env.IMAGES === 'off') return json({ error: 'images_off' }, 403);
      const scene = String(body.scene || '').replace(/[\r\n]+/g, ' ').slice(0, 300);
      if (!scene) return json({ error: 'empty' }, 400);
      const prompt = STYLE + 'Scene: ' + scene + '.' + RULES;
      const base = { contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['IMAGE'] } };
      const model = env.IMAGE_MODEL || 'gemini-2.5-flash-image';
      let { status, d } = await call(model, { ...base, generationConfig: { ...base.generationConfig, imageConfig: { aspectRatio: '4:3' } } });
      if (status === 400) ({ status, d } = await call(model, base)); // model không nhận imageConfig
      if (status === 429) return json({ error: 'rate_limited' }, 429);
      if (status !== 200) return json({ error: 'upstream', status }, 502); // thường là chưa bật thanh toán cho model vẽ ảnh
      const part = ((d.candidates || [])[0]?.content?.parts || []).find(p => p.inlineData || p.inline_data);
      const inl = part && (part.inlineData || part.inline_data);
      if (!inl) return json({ error: 'no_image' }, 422);
      return json({ mime: inl.mimeType || inl.mime_type || 'image/png', data: inl.data });
    }
    return json({ error: 'not_found' }, 404);
  },
};
