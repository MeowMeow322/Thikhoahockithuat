# BUG_REPORT.md — Xác minh `mindart-v129` (Proportional `F11` Fullscreen Scaling) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v129` (`d:\Test\sw.js`, `d:\Test\index.html`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket
  - Kịch bản: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v129_scale_qa.py`
  - Kết quả JSON: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v129_scale_results.json`

## 1. Bảng kết quả tổng hợp (`mindart-v129`)

| Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **Test 1 — Khứ hồi `1920×1080 → 900×600 → 1920×1080` (`#art-canvas`)** | **PASS** | `before = 393.5×315.2` → `shrunk900 = 255.8×204.8` → `after = 393.5×315.2` (`minX=432.5, minY=216.4`, `87926 px`). **`diffW = 0.0px`, `diffH = 0.0px`**. |
| **Test 2 — Vẽ lúc nhỏ `1150×650` → Phóng to `1920×1080`** | **PASS (proportional)** | Buffer tăng theo chiều rộng `2100 → 2522` (`1.201×`); hình vẽ phóng tỷ lệ thuận chính xác: `cssW = 435.5 → 523.3` (`1.20×`), `cssH = 194.4 → 234.9` (`1.21×`) (giới hạn bởi tỷ lệ chiều rộng, không méo, không co nhỏ). |
| **Test 3 — Cỡ chữ qua `900×600 → 1366×768 → 1920×1080`** | **PASS** | `1366×768` (`rootFs=16`): `title=19.2` (`0.96×`), `tabBtn=13.12` (`0.97×`), `scoreD=20.8` (`0.95×`), `recText=12.8` (`0.98×`), `artMode=16` (`1.00×`). `1920×1080` (`rootFs=19.2`): mọi cỡ chữ phóng đúng **`1.20×`** (`title=23.04`, `tabBtn=15.74`, `scoreD=24.96`, `recText=15.36`, `artMode=19.2`). |
| **Test 3 — Zero Overflow cả 3 tab DASS** | **PASS** | `1366×768`, `1536×864`, `1920×1080`: toàn bộ `practice`/`today`/`progress` đạt `pageOverflowY=0`, `secOverflowY=0`, `headerOverlap=false`, `footerOverlap=false`. (`1280×680`: `practice`/`progress` `0`, `today` cuộn nội bộ nhẹ `17px`, `pageOverflowY=0`). |
| **Test 4 — `#screen-melody` `#ml-box`** | **PASS** | `1366×768`: `474px >= 340px`, `pageOverflowY=0`; `1920×1080`: `580px >= 500px`, `pageOverflowY=0`. |
| **Hygiene (`LG-12`/`LG-13`)** | **PASS** | SW runtime `mindart-v129`, `0` console error / `0` exception / `0` local 404 / `0` comment / `0` emoji thừa. |

## 2. Kết luận

- **0 lỗi `[UI]` hay `[Logic]` mới.** `mindart-v129` đạt **PASS**, sẵn sàng duyệt phát hành.

## 3. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v129_canvas_1920x1080.png` — `#screen-canvas` `1920×1080` sau khứ hồi `900×600` (`diffW = 0.0px`, `diffH = 0.0px`).
- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v129_result_1920x1080.png` — `#screen-dass-result` `1920×1080` chữ phóng tỷ lệ `1.20×` (`rootFs = 19.2px`), `pageOverflowY = 0`.
- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v129_result_1366x768.png` — `#screen-dass-result` `1366×768` (`rootFs = 16px`), gọn 1 khung hình.
