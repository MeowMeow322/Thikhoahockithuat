# BUG_REPORT.md — Xác minh `mindart-v130` (Cân bằng chiều cao 3 Tab `#screen-dass-result`) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v130` (`d:\Test\sw.js`, `d:\Test\index.html`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket (`1366×768`)
  - Kịch bản: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v130_balance_qa.py`
  - Kết quả JSON: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v130_balance_results.json`

## 1. Bảng kết quả tổng hợp (`mindart-v130`)

| Tab / Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **Tab 1 (`#dass-tab-practice`)** | **PASS** | `leftH = 330px`, `rightH = 330px`, **`bottomDiffPx = 0`**, `pageOverflowY = 0`, `secOverflowY = 0`. |
| **Tab 2 (`#dass-tab-today`)** | **PASS** | `leftH = 279px`, `rightH = 279px`, **`bottomDiffPx = 0`**, `hasDashedGuide = true` (lấp gọn khoảng trống khi chưa chọn cảm xúc), `pageOverflowY = 0`, `secOverflowY = 0`. |
| **Tab 3 (`#dass-tab-progress`)** | **PASS** | `leftH = 264px`, `rightH = 264px`, **`bottomDiffPx = 0`**, `hasRefPills = true` (3 pill tham khảo khoa học + 3 pill chỉ số + 2 nút đáy căn ngang), `pageOverflowY = 0`, `secOverflowY = 0`. |
| **Hygiene (`LG-12`/`LG-13`)** | **PASS** | SW runtime `mindart-v130`, `0` console error / `0` exception / `0` local 404 / `0` comment / `0` emoji thừa. |

## 2. Kết luận

- **0 lỗi `[UI]` hay `[Logic]` mới.** `mindart-v130` đạt **PASS 100%**, sẵn sàng duyệt phát hành.

## 3. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v130_tab1_1366x768.png` — Tab 1 cân bằng đáy `0px` (`330 === 330`).
- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v130_tab2_1366x768.png` — Tab 2 cân bằng đáy `0px` (`279 === 279`) với hộp hướng dẫn dashed lấp khoảng trống.
- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v130_tab3_1366x768.png` — Tab 3 cân bằng đáy `0px` (`264 === 264`) với 3 pill chỉ số, 3 pill tham khảo và 2 nút đáy thẳng hàng.
