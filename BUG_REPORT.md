# BUG_REPORT.md — Xác minh Single-Frame `100dvh` & Auto-Fullscreen (`mindart-v122`) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v122` (`d:\Test\sw.js`, `d:\Test\index.html`)
- **Môi trường**: Chrome Headless (`--headless=new` + WebGL SwiftShader) qua CDP WebSocket
  - Kịch bản: `v122_single_frame_qa.py`, `v122_full_verify.py`
  - Kết quả JSON: `v122_single_frame_results.json`, `v122_full_verify.json`

## 1. Bảng kết quả tổng hợp (`mindart-v122`)

| Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **Auto-Fullscreen spy (`#btn-aurevon-enter`)** | **PASS** | `fsSpyCalled = true` (`requestFullscreen()` được gọi đúng). |
| **Header `#btn-fullscreen-toggle`** | **PASS** | Hiển thị `36×36` ngay trong `<header>` (không bị kéo vào `#calm-menu-panel`). |
| **`#screen-dass-result` (skip mode) `1280×680`, `1366×768`, `1440×900`, `1920×1080`** | **PASS** | `pageOverflowY=0`, `secOverflowY=0`, `headerOverlap=false`, `footerOverlap=false`, `headerPos='relative'`. |
| **`#screen-dass21`** | **PASS** | `pageOverflowY=0`, `secOverflowY=0`, `headerOverlap=false`, `footerOverlap=false`. |
| **`#screen-gallery` (`1366×768`)** | **PASS** | `pageOverflowY=0`, `secOverflowY=0`, `headerOverlap=false`, `footerOverlap=false`. |
| **`#screen-canvas` (`1366×768` & `1280×680`)** | **PASS** | `pageOverflowY=0`, `secOverflowY=0`, `headerOverlap=false`, `footerOverlap=false`; `canvasH = 516px` (`>=320px`) ở `1366×768` (cả khi mở `#ai-side-panel`) và `428px` (`>=240px`) ở `1280×680`. |
| **`#screen-melody` (`1366×768`)** | **PASS** | `pageOverflowY=0`, `secOverflowY=0`, `headerOverlap=false`, `footerOverlap=false`. |
| **`#screen-ai` (`1366×768`)** | **PASS** | `pageOverflowY=0`, `secOverflowY=0`, `headerOverlap=false`, `footerOverlap=false`. |
| **`#btn-ai-explain-dass`** | **PASS** | Render giải thích `textLen = 309` ký tự, 0 lỗi đỏ. |
| **Mobile `375×812` & Code Hygiene (`LG-13`)** | **PASS** | `scrollWidth = 375`, `sw.js = 'mindart-v122'`, `0` comment, `0` emoji thừa. |
| **Ghi chú trung thực** | **NOTE** | Trong `v122_full_verify.py`, luồng trả lời tự động 21 câu chưa kịp ẩn `#screen-dass21` để chụp lại `#screen-dass-result` bản đầy đủ `14,14,14` (`#dass-tabs` + `#mx-support`); nếu cần ảnh đầy đủ điểm `14,14,14` có thể gọi trực tiếp hàm hiển thị kết quả hoặc dùng worker khác (quota Helium còn `2%`). |

## 2. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v122_result_1366x768.png`
