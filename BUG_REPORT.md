# BUG_REPORT.md — Xác minh `mindart-v127` (Ẩn `<main>` khi mở `#screen-ai` & `:not(.hidden)` công cụ vẽ) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v127` (`d:\Test\sw.js`, `d:\Test\index.html`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket
  - Kịch bản: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v127_ai_main_qa.py`
  - Kết quả JSON: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v127_ai_main_results.json`

## 1. Bảng kết quả tổng hợp (`mindart-v127`)

| Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **Mở `#screen-ai` từ `#screen-dass-result` (`1366×768`)** | **PASS** | `mainHiddenClass = true`, `mainDisplay = 'none'`, `aiDisplay = 'flex'`, `aiTop = 57 === headerBottom`, `aiBottom = 735 === footerTop` (chiếm trọn `678px >= 640px`), `headerOverlap = false`, `footerOverlap = false`, `pageOverflowY = 0`. |
| **`:not(.hidden)` trên nút công cụ Mandala `coloring`** | **PASS** | `#btn-grid-toggle` có class `.hidden` và `display = 'none'` (không còn bị ép `inline-flex`). |
| **`LG-12` & `LG-13`** | **PASS** | SW runtime `mindart-v127`, `0` console error / `0` exception / `0` local 404 / `0` comment / `0` emoji thừa. |

## 2. Kết luận

- **0 lỗi `[UI]` hay `[Logic]` mới.** `mindart-v127` đạt **PASS 100%**, sẵn sàng duyệt phát hành.

## 3. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v127_ai_chat_1366x768.png` — Màn `#screen-ai` chiếm trọn `678px` giữa `<header>` và `<footer>`, `<main>` đã ẩn `display: none`.
