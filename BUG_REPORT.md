# BUG_REPORT.md — Xác minh bản vá F11 Fullscreen Canvas (`mindart-v118`) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v118` (`d:\Test\sw.js`, `d:\Test\index.html`)
- **Môi trường**: Chrome Headless (`--headless=new` + WebGL SwiftShader) qua CDP WebSocket
  - HTTP server cục bộ: `http://127.0.0.1:<port>/index.html`
  - Viewport: `1920×1080` ↔ `1280×650`, Mobile `375×812`
  - Kịch bản tự động: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\f11_canvas_qa.py`
  - Kết quả JSON: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\f11_canvas_results.json`

---

## 1. Bảng kết quả tổng hợp (`mindart-v118`)

| Hạng mục | Kết quả | Số đo & Chi tiết xác minh | Bằng chứng |
|---|---|---|---|
| **1. F11 → Thu nhỏ (`1920×1080` → `1280×650`)** | **PASS** | `widthGap = 0px` (0 mảng đen 2 bên), `bottomGap = 14.4px` (`= cardPadB`, 0 mảng đen đáy thẻ), `footerGap = 26.2px >= 6px` (`LG-06: violations = []`), `aspectDiff = 0.0048 < 0.05` (không méo hình), vẽ sát mép trái (`x=8%`, `+846 px`) & sát mép phải (`x=92%`, `+846 px`) ăn mực chuẩn. | `f11_resize_verified.png` |
| **2. Cửa sổ → F11 (`1280×650` → `1920×1080`)** | **PASS** | `widthGap = 0px`, `bottomGap = 14.4px`, `footerGap = 26.2px`, `LG-06: violations = []`, nét cũ giữ 1:1 (`21035 → 21035 px`), vẽ vùng mới mở rộng sát trên (`+851 px`) & sát dưới (`+848 px`) ăn mực chuẩn. | `f11_canvas_results.json` |
| **3. Khứ hồi `1920×1080 → 1280×650 → 1920×1080` + Undo** | **PASS** | Pixel phục hồi chính xác tuyệt đối (`69122 → 69122`, `bbox` giữ nguyên `{minX: 361, maxX: 1736, minY: 331, maxY: 1256}`); `#btn-undo` hoạt động đúng (`68269 px`), không lệch góc. | `f11_canvas_results.json` |
| **4. Chế độ `coloring` (Mandala) khi đổi `1920×1080 ↔ 1280×650`** | **PASS** | `container` luôn rộng 100% thẻ studio (`widthGap = 0px` ở cả 2 kích thước), tranh Mandala căn giữa đúng tỷ lệ (`ratioDiff1280 = 0.0002`). | `f11_canvas_results.json` |
| **5. Mobile `375×812` & LG-06 / LG-10 / LG-12 / LG-13** | **PASS** | `scrollWidth === 375`, kéo cảm ứng `touchPixels = 27239`, `LG-06: violations = []`, SW runtime `["mindart-v118", "mindart-sounds"]`, `0` console error, `0` exception, `0` local 404, `0` comment, `0` emoji thừa. | `f11_canvas_results.json` |

---

## 2. Kết luận lỗi

- **Không có lỗi `[UI]` hay `[Logic]` mới.**
- Toàn bộ yêu cầu bản vá F11 Fullscreen Canvas (`mindart-v118`) đều đạt **PASS**, sẵn sàng duyệt phát hành.

---

## 3. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\f11_resize_verified.png` — Khung vẽ sau khi thu từ `1920×1080` về `1280×650`: vùng trắng phủ kín 100% chiều rộng & chiều cao thẻ studio, không mảng đen thừa, không đè `<footer>`, nét vẽ giữ nguyên chính giữa đúng tỷ lệ.
