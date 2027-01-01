# BUG_REPORT.md — Xác minh `mindart-v136` (`#screen-melody` & `#mx2-cbt-card` → `#screen-ai`) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v136` (sau khi Neon sửa `BUG-08 [Logic]`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket (`1366×768`)

## 1. Bảng kết quả tổng hợp (`mindart-v136`)

| Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **Test 1 — `4. Vẽ Ra Nhạc` (`#screen-melody`)** | **PASS** | `melVisible = true`, `canvasHidden = true`, `resultHidden = true`, `boxH = 472px`, `pageOverflowY = 0`, `melodyBackOk = true`, đủ 8 nút nhạc cụ (`Sáo`, `Piano`, `Đàn hạc`, `Kèn`, `Cello`, `Chuông`, `Pha lê`, `Bass`) hiển thị trọn vẹn không bị cắt. |
| **Test 2a — `#mx2-cbt-card` gọn 1 hàng ở Tab 2** | **PASS** | `cardH = 59px`, nút `data-a="cbt-open"`, đã xóa `#mx2-cbt-in`, `#mx2-cbt-out`, `cbt-chip`, `cbt-go`, `pageOverflowY = 0`, `secOverflowY = 0`. |
| **Test 2b — `[data-cbtsug]` & `[data-cbtdraw]` (`BUG-08`)** | **PASS (FIXED)** | `aiCbtSugCount = 4`, bấm gợi ý đầu trả về 1 tin nhắn trợ lý chia 3 phần kèm nút **`"Vẽ ngay đề bài này →"`** (`hasDrawBtn = true`), `mainHidden = true`, `pageOverflowY = 0`. |
| **Hygiene (`LG-12`/`LG-13`)** | **PASS** | SW runtime `mindart-v136`, `0` exception, `0` comment (`sw.js`, `index.html`). |

## 2. Trạng thái lỗi

- **BUG-08 `[Logic]`** — Thiếu `[data-cbtsug],[data-cbtdraw]` trong `onClick` `closest(...)` (`d:\Test\index.html` L9484): **FIXED & VERIFIED PASS**.

## 3. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v136_melody_1366x768.png` — `#screen-melody` tách riêng hoàn toàn, đủ 8 nút nhạc cụ rõ đẹp.
- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v136_tab2_cbt_compact_1366x768.png` — `#mx2-cbt-card` gọn 1 hàng (`59px`) ở Tab 2.
- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v136_ai_cbt_1366x768.png` — `#screen-ai` chế độ gỡ rối trả lời 3 phần kèm nút `"Vẽ ngay đề bài này →"`.
