# BUG_REPORT.md — Xác minh `mindart-v142` (`#st-setup` mood buttons & `#about-modal` cây QR 3D) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v142` (`d:\Test\index.html`, `d:\Test\sw.js`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket (`1366×768`)

## 1. Bảng kết quả tổng hợp (`mindart-v142`)

| Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **Nút chọn tâm trạng 1–5 (`#st-setup button[data-sb="1"]`)** | **PASS** | `emoBorder = rgb(245, 239, 226)`, `emoBg = rgba(245, 239, 226, 0.1)`. Nút `1 / Rất tệ` active: **`bg = rgb(245, 239, 226)`**, `color = rgb(21, 21, 16)`, `opacity = 1`; cả 2 thẻ `<span>` con (`"1"` và `"Rất tệ"`) đều **`color = rgb(21, 21, 16)`**, **`opacity = 1`** — rõ nét hoàn toàn. |
| **Hộp thoại `Về dự án` (`#about-modal`) — bố cục & nút** | **PASS** | `visible = true`, **`800×455px`** nằm ngang 2 cột cân đối, **`overflowY = 0`**, đủ 3 nút (`Xem hướng dẫn`, `Đóng`, `Cơ sở khoa học`) và 2 link (`https://arttherapy.id.vn/`, `Mở QR toàn màn hình`). |
| **`#qr-box iframe` cây QR 3D (`BUG-09 [UI]` — ĐÃ SỬA)** | **PASS** | `#qr-box` `300×350px`, iframe ảo `480×560px` thu tỷ lệ `scale(0.625)`, **`scrolling="no"`**. Hết hoàn toàn lỗi `"This tree needs a bit more room"` và thanh cuộn dọc; hiển thị trọn cây hoa đào QR + mã QR sắc nét + thẻ `arttherapy.id.vn`. |
| **Hygiene (`LG-12`/`LG-13`)** | **PASS** | `sw.js` `CACHE = 'mindart-v142'`, `exceptions = []`, `consoleErrors = []`, `0` comment (`sw.js`, `index.html`). |

## 2. Kết luận

- **0 lỗi `[UI]` hay `[Logic]` còn mở** (`BUG-09` đã sửa và xác minh **PASS**). `mindart-v142` đạt **PASS 100%**, sẵn sàng duyệt phát hành.
- *Ghi chú môi trường*: Trong Chrome Headless không có GPU WebGL, `tree.icqr.com` tự hiển thị bản fallback ảnh cây hoa đào + mã QR quét được; trình duyệt thật có WebGL sẽ render cây hoa đào 3D xoay tương tác đầy đủ.

## 3. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v142_studio_mood_1366.png` — Nút `"Vui"` viền kem ấm, nút `"1 / Rất tệ"` nền kem ấm chữ tối rõ nét.
- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v142_about_qr_1366.png` — `#about-modal` 2 cột `800×455px`, `#qr-box` `300×350px` hiển thị trọn cây hoa đào QR + mã QR không scrollbar.
