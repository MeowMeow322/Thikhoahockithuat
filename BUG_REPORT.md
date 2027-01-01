# BUG_REPORT.md — Xác minh `mindart-v135` (7 thẻ cân đều tuyệt đối trên `#dass-right-col`) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v135` (`d:\Test\sw.js`, `d:\Test\index.html`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket

## 1. Bảng kết quả tổng hợp (`mindart-v135`)

| Viewport / Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **`1366×768`** | **PASS** | `heights = [71, 71, 71, 71, 71, 71, 71]` (**`hSpreadPx = 0`**), `gapRow3ToAiPx = 7.2px`, **`bottomDiffPx = 0`**, `pageOverflowY = 0`, `secOverflowY = 0`. |
| **`1920×1080`** | **PASS** | `heights = [84, 84, 84, 84, 84, 84, 84]` (**`hSpreadPx = 0`**), `gapRow3ToAiPx = 8.6px`, **`bottomDiffPx = 0`**, `pageOverflowY = 0`, `secOverflowY = 0`. |
| **Mobile `375×812` & Hygiene** | **PASS** | `scrollWidth = 375`, SW runtime `mindart-v135`, `0` comment (`sw.js`, `index.html`). |

## 2. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v135_tab1_1366x768.png`
