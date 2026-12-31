# BUG_REPORT.md — Xác minh `mindart-v125` (Unified Top Coloring & AI Toolbar) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v125` (`d:\Test\sw.js`, `d:\Test\index.html`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket
  - Kịch bản: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v125_toolbar_qa.py`
  - Kết quả JSON: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v125_toolbar_results.json`

## 1. Bảng kết quả tổng hợp (`mindart-v125`)

| Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **Xóa drawer đáy & gộp vào `#canvas-draw-bar`** | **PASS** | `removedMoreBtn = true`, `removedExtraDrawer = true`, `extraInsideDrawBar = true`, `toolsAboveCanvas = true`. Đầy đủ `#palette-preset`, `#brush-size`, `#brush-style`, `#btn-grid-toggle`, `#sym-wrap`, `#btn-squiggle`, `#btn-dissolve-worry`, `#btn-toggle-starter`, `#btn-toggle-ai-dock`, `#btn-panel-expand`. |
| **Chuyển `trame ↔ doodle` (`1366×768`)** | **PASS** | `pixelsBeforeSwitch = 20643 → pixelsAfterSwitch = 20643` (`preservedArt = true`), `canvasH = 474px`, `pageOverflowY = 0`, `headerOverlap = false`, `footerOverlap = false`. |
| **Mở `#ai-starter-bar` (`Mẫu AI dễ vẽ`) (`1366×768`)** | **PASS** | `starterVisible = true`, `starterAboveCanvas = true`, `refitCanvas()` tự co `#art-canvas` `474px → 360px`, `pageOverflowY = 0`, `footerOverlap = false`, nét vẽ giữ nguyên 100%. |
| **Viewport `1280×680` & Mobile `375×812`** | **PASS** | `1280×680`: `canvasH = 386px >= 240px`, `pageOverflowY = 0`; Mobile `375×812`: `scrollWidth = 375`. |
| **`LG-12` & `LG-13`** | **PASS** | SW runtime `mindart-v125`, `0` console error / `0` exception / `0` local 404 / `0` comment / `0` emoji thừa. |

## 2. Kết luận

- **0 lỗi `[UI]` hay `[Logic]` mới.** `mindart-v125` đạt **PASS 100%**, sẵn sàng duyệt phát hành.

## 3. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v125_canvas_1366x768.png` — Khung vẽ `1366×768` với toàn bộ công cụ vẽ & AI nằm gọn phía trên `#art-canvas`.
- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v125_canvas_starter_1366x768.png` — Khi mở `"Mẫu AI dễ vẽ"` (`#ai-starter-bar`) phía trên `#art-canvas`, giấy tự co còn `360px` giữ nguyên nét vẽ và `pageOverflowY = 0`.
