# BUG_REPORT.md — Xác minh `mindart-v126` (Fix F11 `:focus-visible` Oval Clipping) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v126` (`d:\Test\sw.js`, `d:\Test\index.html`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket
  - Kịch bản: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v126_focus_qa.py`
  - Kết quả JSON: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v126_focus_results.json`

## 1. Bảng kết quả tổng hợp (`mindart-v126`)

| Bước kiểm thử | Kết quả | Số đo thực tế |
|---|---|---|
| **1. Vẽ → Zoom `150%` → Focus `#main-content` (`:focus-visible = true`) → `F11` (`1366×768`)** | **PASS** | `mainBorderRadius = '0px'`, `mainOutlineStyle = 'none'`, `cardBorderRadius = '24px'`, `pageOverflowY = 0`, `headerOverlap = false`, `footerOverlap = false`. |
| **2. Thu nhỏ `1180×660`** | **PASS** | `mainBorderRadius = '0px'`, `mainOutlineStyle = 'none'`, `cardBorderRadius = '24px'`, `pageOverflowY = 0`, `headerOverlap = false`, `footerOverlap = false`. |
| **3. Phóng lại `1366×768`** | **PASS** | `mainBorderRadius = '0px'`, `mainOutlineStyle = 'none'`, `cardBorderRadius = '24px'`, **`pixelsInitial = 44827 → pixelsFinal = 44827`** (`artPreserved = true`). |
| **4. Mở rộng `1920×1080`** | **PASS** | `mainBorderRadius = '0px'`, `mainOutlineStyle = 'none'`, `cardBorderRadius = '24px'`, `pageOverflowY = 0`. |
| **5. `LG-12` & `LG-13`** | **PASS** | SW runtime `mindart-v126`, `0` console error / `0` exception / `0` local 404 / `0` comment / `0` emoji thừa. |

## 2. Kết luận

- **0 lỗi `[UI]` hay `[Logic]` mới.** `mindart-v126` đạt **PASS 100%**, sẵn sàng duyệt phát hành.

## 3. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v126_focus_fixed_1366x768.png` — `#screen-canvas` sau chuỗi vẽ → zoom `150%` → focus `<main>` (`:focus-visible`) → `F11` → `1180×660` → `1366×768`: không bị cắt bầu dục viền trắng, 4 góc bo `24px` nguyên vẹn.
