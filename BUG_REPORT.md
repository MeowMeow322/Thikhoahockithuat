# BUG_REPORT.md — Xác minh `mindart-v128` (Gỡ lỗ sáng theo chuột trên `#lilac-gl`) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v128` (`d:\Test\sw.js`, `d:\Test\index.html`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket (`1366×768`)
  - Kịch bản: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v128_lilac_qa.py`
  - Kết quả JSON: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v128_lilac_results.json`

## 1. Bảng kết quả tổng hợp (`mindart-v128`)

| Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **Xóa biến/shader chuột trong `#lilac-gl`** | **PASS** | `uMouse = 0`, `vHover = 0`, `mouseAnimX = 0`, `petalMouseX = 0`, `mouseTargetX = 0`, `repX = 0` (`zeroLeftovers = true`). |
| **WebGL compile & render `#lilac-valley` (`1366×768`)** | **PASS** | `lilacExists = true`, `lilacW = 1366`, `lilacH = 768`, `glOk = true`, `0` console error / warning. |
| **Di chuột tới `(150, 150)` & `(683, 280)` trên `#screen-dass21`** | **PASS** | Không còn lỗ sáng trắng hay đẩy cụm hoa đi theo chuột phía sau `#screen-dass21`. |
| **`LG-12` & `LG-13`** | **PASS** | SW runtime `mindart-v128`, `0` console error / `0` exception / `0` local 404 / `0` comment / `0` emoji thừa. |

## 2. Kết luận

- **0 lỗi `[UI]` hay `[Logic]` mới.** `mindart-v128` đạt **PASS 100%**, sẵn sàng duyệt phát hành.

## 3. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v128_welcome_1366x768.png` — Màn `#screen-dass21` khi di chuột tại `(683, 280)`: nền hoa tử đằng đều dịu, không còn lỗ sáng trắng đi theo chuột.
