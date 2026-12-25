# BUG_REPORT.md — Xác minh bản vá Vẽ Canvas (`mindart-v117`) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v117` (sau khi Neon sửa `BUG-04 [UI]` & `BUG-05 [Logic]`)
- **Môi trường**: Chrome Headless (`--headless=new` + WebGL SwiftShader) qua CDP WebSocket
  - HTTP server cục bộ: `http://127.0.0.1:<port>/index.html`
  - Viewport: Desktop `1440×900`, `1280×660 → 1920×1080`, Mobile `375×812`
  - Kịch bản tự động: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\draw_canvas_qa.py`
  - Kết quả JSON: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\draw_canvas_results.json`

---

## 1. Bảng kết quả tổng hợp (`mindart-v117`)

| Hạng mục | Kết quả | Số đo & Chi tiết xác minh | Bằng chứng |
|---|---|---|---|
| **1. Màu mặc định & `.is-active`** | **PASS** | `#palette-row` ô 1 là `#1f5c4a`, `class="is-active"`, `aria-pressed="true"`, không còn `#2dd4bf`. Pill `#canvas-mode-switch` hiển thị ở `trame` (`activeModeBtn: "trame"`). | `draw_canvas_results.json` |
| **2. `trame` — Click đơn** | **PASS** | Kỳ vọng `(735.7, 498.0)`, thực tế `(733.84, 496.91)`, sai số `[1.86, 1.09] <= 2px`, `606 px`, `bbox 28×28`. | `draw_canvas_results.json` |
| **3. `trame` — Kéo chuột chuỗi chấm** | **PASS** | `20768 px`, `bbox w=1050, h=28` (đúng đường kính `2 × dotR = 28px`, tâm lệch `0.5px` do làm tròn), bám sát quỹ đạo thẳng `expectedY=622.5`, không văng hạt ngẫu nhiên. | `canvas_draw_verified.png` |
| **4. `doodle` — Click đơn & 3 đầu cọ (`100%` / zoomed)** | **PASS** | Click đơn: sai số `[1.67, 1.16]`, `860 px`. `solid`, `watercolor`, `calligraphy` ở `100%` và zoom (`225%` sau 2 lần bấm `+`) đều liền nét, sai số tâm `1.05–6.01 px`. | `draw_canvas_results.json` |
| **5. Pill `#canvas-mode-switch` giữ nguyên tranh** | **PASS** | Chuyển `trame → doodle`: số pixel giữ nguyên `20768 → 20768`, `activeBtnAfterSwitch: "doodle"`. | `draw_canvas_results.json` |
| **6. Resize `1280×660 → 1920×1080`** | **PASS** | `rectRatio = 1.6916`, `bufRatio = 1.6884`, `ratioDiff = 0.0033 < 0.02`. Pixel giữ nguyên `48045 → 48045`, vẽ tiếp tăng lên `48901`. | `draw_canvas_results.json` |
| **7. Canvas-Guard (`LG-06` — `BUG-04`)** | **PASS (FIXED)** | `violations: []`. Đáy khung `#art-canvas` nằm gọn phía trên `<footer>` với khoảng hở rõ ràng, thanh `[data-zoomctl]` sạch sẽ trong góc phải dưới. | `canvas_draw_verified.png` |
| **8. Mobile `375×812` — Touch & LG-10 (`BUG-05`)** | **PASS (FIXED)** | `scrollWidth === 375` (không tràn ngang), kéo cảm ứng `touchstart`/`touchmove` vẽ được `27253 px`. | `draw_canvas_results.json` |
| **9. LG-12 & LG-13 — SW `mindart-v117`, console, comments** | **PASS** | Runtime `caches.keys() = ["mindart-v117", "mindart-sounds"]`, `0` console error, `0` exception, `0` local 404, `0` comment, `0` emoji thừa. | `draw_canvas_results.json` |

---

## 2. Trạng thái các lỗi

- **BUG-04 `[UI]`** — Đáy `#art-canvas` đè sau `<footer>` kính mờ trên `1440×900` (`LG-06`): **FIXED & VERIFIED PASS** (`violations: []`).
- **BUG-05 `[Logic]`** — Cảm ứng vẽ trên Mobile `375×812` không sinh nét: **FIXED & VERIFIED PASS** (`touchPixels: 27253`, `scrollWidth: 375`).
- **Không còn lỗi `[UI]` hay `[Logic]` chặn phát hành.**

---

## 3. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\canvas_draw_verified.png` — Khung vẽ MindArt `1440×900` sạch đẹp, không giao `<footer>`, nét `doodle` liền mạch và chuỗi chấm `trame` đều chuẩn.
