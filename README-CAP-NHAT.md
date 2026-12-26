# Best Sen – Mèo Tự Lập: Nhật ký cập nhật

Tổng hợp các phần đã thêm vào bản Web và các lỗi đã sửa. Thông tin chung về dự án xem ở `README.md`.

> **Lưu ý về số bài.** Tài liệu thiết kế `ĐỜI SỐNG.md` đánh số 6 bài. Trong game, chương Đời sống hiện có 9 bài (thêm Vali, Hợp đồng, VNeID), nên số bài khác nhau. File này gọi bài bằng tên để khỏi nhầm.
>
> | Trong `ĐỜI SỐNG.md` | Trong game |
> |---|---|
> | Bài 1 · Quản lý tài chính | Bài 2 · Chia 3 Quỹ Tiền |
> | Bài 2 · Đầu bếp tập sự | Bài 6 · Đầu Bếp Tập Sự |
> | Bài 3 · Cứu lấy căn phòng | Bài 7 · Cứu Lấy Căn Phòng |
> | Bài 4 · Quản lý thời gian | Bài 5 · Biểu Đồ 24 Giờ |
> | **Bài 5 · Chuyện ở khu trọ** | **Bài 8 · Chuyện Ở Khu Trọ** (mới) |
> | **Bài 6 · Thám tử mạng** | **Bài 9 · Thám Tử Mạng** (mới) |

## Chơi thử

- Bản trên mạng: https://micath2906.github.io/BestSen/ (chưa có các thay đổi trong file này cho tới khi được đẩy lên).
- Trên máy: mở `index.html` bằng Chrome hoặc Edge, không cần cài đặt.
- Vào thẳng một bài: thêm `?game=<mã bài>` vào cuối link. Link này chỉ để xem thử, không ghi đè file lưu thật.

| Bài | Mã |
|---|---|
| Chuyện Ở Khu Trọ (mới) | `?game=giao_tiep` |
| Thám Tử Mạng (mới) | `?game=tham_tu_mang` |
| Biểu Đồ 24 Giờ | `?game=gio_24` |
| Đầu Bếp Tập Sự | `?game=nau_an` |
| Cứu Lấy Căn Phòng | `?game=don_phong` |
| Màn Nhà (bỏ qua phần mở đầu) | `?demo=1` |

## Các phần đã thêm

### 26 bài, Chuyện hôm nay và sửa lỗi (26/12/2026)

- **Thêm 5 bài Sức khỏe** (`health-*.js`, `health2-*.js`): thủ tục phòng khám, bệnh viện, giấc ngủ mùa thi, bụng ổn, sơ cứu. Tổng cộng 26 bài.
- **Ôn lại và nhiệm vụ tuần:** ý sai trong "Nhìn lại" thành thẻ ôn, mỗi tuần có 3 nhiệm vụ.
- **Tách file:** CSS sang `css/`, script sang `js/main.js`; bài học nạp khi cần qua `js/loader.js`; phông chữ lưu trong repo.
- **Chuyện hôm nay** (`daily.js`): mỗi ngày một tình huống khoảng 1 phút, 21 chuyện. Chọn chưa ổn thì chuyện quay lại sau 3 ngày. Nghỉ một ngày không mất gì; quà tính theo số ngày ghé trong tuần (3 và 5 ngày).
- **Sổ đời thật:** mỗi chuyện kèm một việc nhỏ làm ngoài đời, người chơi tự đánh dấu.
- Nhật ký nghiên cứu có thêm sự kiện `chuyen_ngay` và `viec_that`. File lưu cũ vẫn dùng được.
- **Sửa:** nhiệm vụ tuần "Lên thêm 2 sao" và "Học 1 bài chương…" không tính tiến độ; nền lộ trình chương bị sọc chấm; bản đồ bài Thổ Địa Lập Route bị cắt trên điện thoại (nay xoay dọc).
- **Cần nhóm duyệt:** nội dung 21 chuyện và 21 việc thật (cờ `can_tham_dinh`).

### Chương Di chuyển: 4 bài "Di chuyển thông minh"

Chương Di chuyển giờ có 9 bài. Bốn bài mới nằm ở Bài 6 tới Bài 9. Nội dung ở `smart-data.js`, code chơi ở `smart-games.js`. Mọi giờ giấc và giá tiền là **số liệu mô phỏng**; cẩm nang có cờ `can_tham_dinh`.

| Bài | Mã | Cách chơi |
|---|---|---|
| Bài 6 · Tối Ưu Hành Trình (The Route Optimizer) | `?game=toi_uu_lich` | Xếp 3–5 điểm đến, chọn phương tiện từng chặng, kiểm tra và tính lại. 3 cấp, cấp 3 có biến cố mưa lớn và đổi giờ hẹn. |
| Bài 7 · Khủng Hoảng Giữa Hành Trình (Urban Crisis) | `?game=khung_hoang` | Đi phỏng vấn lúc 9:00: chuẩn bị đồ, để dành tiền, chọn cách đi, xử lý 2 sự cố phân nhánh, báo trễ khi cần. 3 cấp. |
| Bài 8 · Quản Lý Phương Tiện (Personal Vehicle Manager) | `?game=quan_ly_xe` | Chọn xe máy hoặc xe điện, quản lý tiền 4 tuần. Mỗi tuần tự kiểm tra 5 bộ phận và xử lý sự kiện. Cuối tháng có bảng thu chi và biểu đồ cơ cấu. |
| Bài 9 · Thám Tử Rủi Ro (Risk Detective) | `?game=tham_tu_rui_ro` | Chạm chọn chi tiết nguy hiểm trong tranh, xếp vào 5 nhóm, chọn mức ưu tiên và 3 việc nên làm. 3 màn. |

- Bài có cấp: cấp 1, 2, 3 cho tối đa 1, 2, 3 sao.
- Chọn phương án mất an toàn bị giới hạn điểm (Quản Lý Phương Tiện: chọn từ 2 lần trở lên thì không qua trạm).
- Kết quả hiện theo 4 tiêu chí và phần Nhìn lại giải thích từng quyết định.
- **Cần nhóm duyệt:** giá tiền, thời gian, tên địa điểm; nội dung an toàn giao thông và sạc xe điện.


### Bài mới theo `ĐỜI SỐNG.md`

**Chuyện Ở Khu Trọ** (Bài 5 trong tài liệu, mã `giao_tiep`). Chủ đề: Sống tự lập nhưng không sống một mình!
- Có 4 tình huống, mỗi tình huống một giai đoạn:
  - Bạn cùng phòng không giữ vệ sinh chung.
  - Bạn bè rủ đi nhậu khuya rồi tự chạy xe về, ngay trước hôm thi.
  - Bị hiểu lầm gây ồn trong nhóm chat khu trọ.
  - Ốm một mình, cần nhờ người giúp.
- Mỗi tình huống có 4 cách phản hồi, xếp loại *Nên làm*, *Tạm được* hoặc *Không nên*.
- Chọn sai thì xem giải thích ngay và chọn lại. Chọn đúng thì hiện giải thích cho **tất cả** phương án.
- Điểm tính theo lần chọn đầu: Nên làm 100%, Tạm được 50%, Không nên 0%.
- Thưởng lần đầu: 150 XP và huy hiệu "Hàng Xóm Thân Thiện".

**Thám Tử Mạng** (Bài 6 trong tài liệu, mã `tham_tu_mang`). Chủ đề: Thông minh trong thế giới số!
1. **Soi tin nhắn lạ:** chạm vào 4 dấu hiệu lừa đảo trong một tin nhắn ngân hàng giả (hù dọa khóa tài khoản, link lạ, đòi mã OTP, quà hấp dẫn bất thường). Chạm nhầm phần bình thường bị trừ 15%.
2. **Link nào đáng ngờ?:** phân loại 6 đường link vào "Có vẻ an toàn" hoặc "Đáng ngờ". Có các bẫy như chữ "rn" giả chữ "m", tên miền mồi kiểu `meobank.vn.xac-minh.info`, đuôi lạ. Chạm-chạm hoặc kéo thả đều được.
3. **Bạn thân hỏi mượn tiền:**
   - Chọn cách xác minh khi tài khoản mạng xã hội của bạn nhắn mượn tiền vào tài khoản người lạ.
   - Sau đó chọn tất cả việc nên làm khi đã lỡ chuyển tiền: báo ngân hàng, giữ bằng chứng, trình báo công an phường, báo bạn bè.
   - Có bẫy "chuyển phí để lấy lại tiền" và "xóa tin nhắn".
- Thưởng lần đầu: 150 XP và huy hiệu "Công Dân Số Thông Thái".
- Ngân hàng MeoBank, trường `truongsen.edu.vn` và các link đều là **tên giả lập trong game**.

**Chung cho hai bài**
- Nội dung nằm ở `life-data.js`, có cờ `can_tham_dinh`: cần giảng viên hoặc chuyên gia duyệt trước khi khảo sát.
- Code chơi nằm ở `life-games.js`, dùng chung khung với Đầu Bếp và Dọn Phòng.
- Cẩm nang và icon đặt ở `data.js` và `art.js`. Lộ trình chương Đời sống được dàn lại cho 9 bài.
- **Chưa làm:** "Mở khóa tính năng kết bạn" (phần thưởng của Chuyện Ở Khu Trọ trong tài liệu). Game chưa có tính năng kết bạn, nên hiện bài chỉ thưởng XP và huy hiệu.

### Đã có trên nhánh `main` (theo lịch sử commit)
- **Bản Web** thay cho bản Godot. Bản Godot vẫn giữ ở nhánh `godot`.
- **3 chương học:** Đời sống, Sức khỏe (3 bài), Di chuyển (5 bài). Mỗi chương có một cảnh nền và đường lộ trình nối các bài.
- **Trạm "Tối Ưu Hành Trình"** (chương Di chuyển): xếp lịch đi nhiều điểm đến trong một ngày. Code ở `smart-data.js` và `smart-games.js`.
- **Đầu Bếp Tập Sự**, gồm 3 giai đoạn:
  - Đi chợ với 50.000đ sao cho đủ 3 nhóm chất.
  - Xếp 5 bước nấu ăn an toàn, có trừ điểm an toàn.
  - Cất 7 thực phẩm vào đúng chỗ.
  - Thưởng lần đầu: 100 XP và Bộ dụng cụ nhà bếp.
- **Cứu Lấy Căn Phòng**, gồm 3 giai đoạn:
  - Tìm 4 mối nguy trong 30 giây.
  - Phân loại 10 món.
  - Xếp 5 món về góc học tập.
  - Thưởng lần đầu: 120 XP, Chậu cây xanh nhỏ và Đèn bàn học mới.
- **`.nojekyll`:** để GitHub Pages phục vụ thẳng các file tĩnh.

### Cải tiến ở bài cũ
- **Biểu Đồ 24 Giờ, nút − / + cho từng hoạt động.** Ngoài cách tô trên vòng tròn, người chơi có thể bớt hoặc thêm từng giờ.
  - Nút + lấp giờ trống sát khối cùng loại. Riêng Ngủ thì ưu tiên ban đêm (22h–6h).
  - Nút − bỏ giờ ở cuối khối.
  - Hết giờ trống thì game nhắc bớt giờ ở hoạt động khác.
- **Đầu Bếp Tập Sự, bỏ đồ ra khỏi giỏ ngay trên kệ.** Món đã vào giỏ đổi nút thành "− Bỏ ra khỏi giỏ". Nút ✕ trong giỏ vẫn dùng được.

## Các lỗi đã sửa

| # | Bài | Lỗi | Cách sửa | File |
|---|---|---|---|---|
| 1 | Biểu Đồ 24 Giờ | Bấm "Chạy thử một ngày" khi chưa tô kín vẫn tính là một lần thử, nên bị trừ 5% mà không báo | Chưa tô kín chỉ nhắc nhở, không tính lượt, không trừ điểm | `games.js` |
| 2 | Biểu Đồ 24 Giờ | Chỉ chỉnh được bằng cách tô lại, không tăng hoặc giảm từng giờ được | Thêm nút − / + cho từng hoạt động | `games.js` |
| 3 | Biểu Đồ 24 Giờ | Tô hoặc tẩy đè được lên giờ học cố định (7h–11h, 13h–15h), có cả nút "Học trên lớp" để tô thêm | Khóa giờ học: chạm thì được nhắc, rê qua thì bỏ qua; bỏ nút "Học trên lớp"; bảng số giờ ghi "(cố định)" | `games.js` |
| 4 | Đầu Bếp Tập Sự | Phần "Nhìn lại" ở bước nấu ghi "Xếp lại" cho cả 5 bước khi lần đầu xếp sai, kể cả bước đã đúng | Ghi nhận từng bước ở lần xếp đầu; chỉ bước sai mới ghi "Xếp sai lần đầu" | `life-games.js` |
| 5 | Đầu Bếp, Dọn Phòng | Thông báo của giai đoạn trước còn nằm trên màn giai đoạn sau | Xóa thông báo cũ khi sang giai đoạn mới; ở chợ chờ 1,5 giây cho kịp đọc | `life-games.js` |
| 6 | Đầu Bếp Tập Sự | Đồ đã bỏ vào giỏ thì nút trên kệ bị khóa, khó bỏ ra lại | Nút trên kệ bấm được hai chiều | `life-games.js` |

Lỗi 1 có từ lần đầu thêm bản Web. Các lỗi 4, 5 và 6 nằm trong code thêm Đầu Bếp và Dọn Phòng. Lỗi 2 và 3 được phát hiện khi chơi thử.

## Đã kiểm tra
Đã chơi thử tự động trên Chrome, ở màn hình laptop (1366px) và điện thoại (390px). Không có lỗi console.
- **Chuyện Ở Khu Trọ:**
  - Chơi hết 4 tình huống, có cố ý chọn sai.
  - Chọn đúng cả 4 thì đạt 100%, nhận huy hiệu "Hàng Xóm Thân Thiện" và tổng +230 XP (80 XP của trạm cộng 150 XP thưởng bài).
- **Thám Tử Mạng:**
  - Chơi hết 3 giai đoạn, có chạm nhầm, xếp nhầm link, chọn "Chuyển ngay" và tick nhầm "Xóa hết tin nhắn".
  - Tin nhắn chạm được bằng bàn phím (Enter).
- **Biểu Đồ 24 Giờ:**
  - Chơi bằng cách tô và chơi chỉ bằng nút − / + đều đạt 100%.
  - Chạm, rê và tẩy đều không đè được giờ học.
- **Đầu Bếp Tập Sự:**
  - Thêm và bỏ đồ trong giỏ bằng cả hai cách.
  - Phần "Nhìn lại" chỉ đánh dấu những bước xếp sai.
- **Cứu Lấy Căn Phòng:** mới kiểm tra mở bài và vào được giai đoạn 1, chưa chơi hết.
- **Bản đồ chương:** hiện đủ 9 bài trên laptop. Trên điện thoại, bản đồ chương vốn đã chật từ bản trước (7 bài), chưa sửa trong đợt này.
