# Bật AI @be-adulting trên GitHub Pages (Gemini)

Trên GitHub Pages, trình duyệt không được giữ API key, vì ai mở trang cũng xem được code. Nhóm dùng một **máy chủ trung gian** miễn phí trên Cloudflare: máy chủ giữ key, trang web chỉ gọi tới máy chủ đó.

```
Trình duyệt (GitHub Pages) ──► Cloudflare Worker (giữ GEMINI_API_KEY) ──► Google Gemini
```

Mất khoảng 15 phút, chỉ làm một lần. Tên nút trên trang Google và Cloudflare có thể khác đôi chút theo thời gian.

## 1. Lấy Gemini API key

1. Vào **https://aistudio.google.com**, đăng nhập bằng tài khoản Google.
2. Bấm **Get API key**, rồi **Create API key**.
3. Sao chép key (dạng `AIza...`). **Không dán key vào GitHub, Messenger hay file nào trong repo.**

Trả lời bằng chữ dùng được ở gói miễn phí. **Vẽ minh họa thì bắt buộc bật thanh toán**: các model vẽ ảnh không có gói miễn phí. Mỗi ảnh tốn khoảng vài trăm đồng; giá cụ thể xem tại https://ai.google.dev/gemini-api/docs/pricing. Chưa bật thanh toán thì trợ lý vẫn trả lời bằng chữ, chỉ hiện dòng "Chưa vẽ được minh họa lúc này".

## 2. Tạo Cloudflare Worker

1. Đăng ký miễn phí tại **https://dash.cloudflare.com**.
2. Vào **Workers & Pages**, bấm **Create**, chọn **Create Worker** (mẫu "Hello World"). Đặt tên, ví dụ `bestsen-ai`, rồi bấm **Deploy**.
3. Bấm **Edit code**. Xóa hết code mẫu, dán toàn bộ nội dung file [`worker.js`](worker.js) trong thư mục này, rồi bấm **Deploy**.
4. Ghi lại địa chỉ Worker, dạng `https://bestsen-ai.<ten-ban>.workers.dev`.

## 3. Cất key vào Worker

Trong trang Worker, mở **Settings**, mục **Variables and Secrets**, bấm **Add**:

| Tên | Loại | Giá trị |
|---|---|---|
| `GEMINI_API_KEY` | **Secret** | key `AIza...` ở bước 1 |
| `ALLOWED_ORIGINS` | Text | `https://micath2906.github.io` |

Có thể thêm (không bắt buộc):

| Tên | Mặc định | Ý nghĩa |
|---|---|---|
| `TEXT_MODEL` | `gemini-3.5-flash` | model trả lời chữ; báo lỗi thì đổi sang `gemini-2.5-flash` |
| `IMAGE_MODEL` | `gemini-2.5-flash-image` | model vẽ ảnh |
| `IMAGES` | (bật) | ghi `off` để tắt vẽ ảnh, tiết kiệm tiền |
| `PER_MINUTE` | `12` | số câu hỏi tối đa mỗi phút cho một người |

Bấm **Deploy** lần nữa để áp dụng.

Kiểm tra: mở `https://bestsen-ai.<ten-ban>.workers.dev/health` trên trình duyệt. Thấy `{"ok":true,...}` là xong.

## 4. Nối game với Worker

Sửa file [`ba-config.js`](../../ba-config.js) ở thư mục gốc repo (sửa ngay trên GitHub được: mở file, bấm biểu tượng bút chì):

```js
window.BA_CONFIG = { proxy: 'https://bestsen-ai.<ten-ban>.workers.dev', images: true };
```

Bấm **Commit changes**. Đợi 1–2 phút cho GitHub Pages cập nhật rồi mở lại game, bấm nút **@be-adulting** và hỏi thử một câu ngoài Cẩm nang, ví dụ "Nấu cơm thế nào cho ngon?".

## An toàn và riêng tư

- Key chỉ nằm trong Worker. File `ba-config.js` chỉ chứa địa chỉ Worker, không có key.
- Worker chỉ nhận yêu cầu từ trang `micath2906.github.io` (biến `ALLOWED_ORIGINS`) và giới hạn số lượt mỗi phút.
- Worker không ghi lại nội dung câu hỏi. Game cũng không lưu câu hỏi vào nhật ký nghiên cứu.
- Trong game có dòng nhắc người chơi không ghi họ tên, số điện thoại, địa chỉ khi hỏi.
- Ảnh do AI vẽ đều có hình mờ SynthID của Google.
- Lộ key: vào AI Studio xóa key cũ, tạo key mới, rồi cập nhật lại biến `GEMINI_API_KEY` trong Worker.

## Khi chạy trong claude.ai

Bản artifact trên claude.ai dùng Claude có sẵn nên không cần Worker. Trang claude.ai không cho gọi máy chủ ngoài, nên ở đó không có vẽ minh họa.
