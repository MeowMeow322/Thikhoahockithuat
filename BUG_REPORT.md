# BUG_REPORT.md — Xác minh `mindart-v141` (`#mx2-sci` nằm ngang, nút `Vẽ` kem ấm, `<footer>` trong `#mx2-studio`) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v141` (`d:\Test\index.html`, `d:\Test\sw.js`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket (`1366×768`)

## 1. Bảng kết quả tổng hợp (`mindart-v141`)

| Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **Hộp thoại `Cơ sở khoa học` (`#mx2-sci`)** | **PASS** | `visible = true`, **`1056×691px`** (nằm ngang, `w >= 950`, `w > h`), lưới **3 cột** (`lg:grid-cols-3`), `overflowY = 192` (cuộn mượt xuống phần `Giới hạn cần biết`), nền tối đục đồng bộ. |
| **Nút `Vẽ` ở Tab 2 (`#dass-tab-today`)** | **PASS** | Sau khi chọn chip `"Bồn chồn, lo lắng"`, cả 3 nút `[data-a^="open:"]` (`"Vẽ"`, `"Vẽ"`, `"Vẽ theo đề này"`) đều **`bg = rgb(245, 239, 226)`** (`--iuh-cta-bg`), **`color = rgb(21, 21, 16)`**, không còn xanh lá/teal. |
| **Thanh `<footer>` trong `#mx2-studio`** | **PASS** | `studioVisible = true`, `studioBottom = 730`, `footerVisible = true`, `footerTop = 735` (**`noOverlap = true`**, khe hở `5px`), hiển thị rõ `Tổng đài 111 · Cấp cứu 115`. |
| **Hygiene (`LG-12`/`LG-13`)** | **PASS** | SW cache `mindart-v141`, runtime `["mindart-v141", "mindart-sounds"]`, `exceptions = []`, `consoleErrors = []`, `0` comment (`sw.js`, `index.html`). |

## 2. Kết luận

- **0 lỗi `[UI]` hay `[Logic]` mới.** `mindart-v141` đạt **PASS 100%**, sẵn sàng duyệt phát hành.
- *Ghi chú nhỏ (không phải lỗi)*: trong `#mx2-sci`, một số thẻ ít trích dẫn hơn (`Gọi tên cảm xúc`, `Thở chậm`, `Quét cơ thể`) có khoảng trống dọc giữa mô tả và dòng trích dẫn do căn đáy đồng đều.

## 3. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v141_sci_1366.png` — Hộp thoại `Cơ sở khoa học` nằm ngang `1056×691px`, lưới 3 cột.
- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v141_today_btns_1366.png` — Tab 2 chọn `"Bồn chồn, lo lắng"`, 2 nút `Vẽ` màu kem ấm `rgb(245, 239, 226)`.
- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v141_studio_footer_1366.png` — `#mx2-studio` (`5. Vẽ cảm xúc bằng màu`) hiển thị đầy đủ `<footer>` (`Tổng đài 111 · Cấp cứu 115`) không chồng lấp.
