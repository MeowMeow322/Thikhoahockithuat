# BUG_REPORT.md — Xác minh `mindart-v146` (Phòng tranh 8 tác phẩm Public Domain) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v146` (`d:\Test\index.html`, `d:\Test\sw.js`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket (`1366×768` & `375×812`)

## 1. Bảng kết quả tổng hợp (`mindart-v146`)

| Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **Hành lang 3D WebGL (`#lanterns-hall`)** | **PASS** | `BUG-10` & `BUG-11` đã sửa dứt điểm: mở mượt lập tức, hiển thị trọn hành lang cong 3D với **8 tác phẩm Public Domain** trong khung vàng nền giấy kem, tiêu đề `PHÒNG TRANH` / `PUBLIC DOMAIN`, nút `PHÒNG 3D | DANH SÁCH`, **`exceptions = []`**. |
| **8 file ảnh `assets/gallery/*.jpg` & gỡ sheet cũ** | **PASS** | `missingFiles = []`, `lanterns-sheet.jpg = 0`, `lanterns_sheet_data.js = 0`, `HAUNTED HALL = 0`. |
| **Bộ lọc `#ln-list-filters`** | **PASS** | Đúng thứ tự: `Tất cả`, `Việt Nam`, `Quốc tế`, `Tranh của tôi`, `Đã đánh dấu`. `all = 8`, `vietnam = 4`, `international = 4`. |
| **Lưới `#ln-list-grid` (Desktop & Mobile)** | **PASS** | Desktop `1366×768`: **4 cột** cân đối (`loaded = 8/8`). Mobile `375×812`: **`scrollWidth = 375`**, **1 cột**. |
| **Lightbox Liquid Glass (`#ln-lightbox`)** | **PASS** | `backdropFilter = blur(18px) saturate(1.6)`, `objectFit = contain`, đủ thông tin nhóm/tên/tác giả/nguồn `(Public Domain)`, nút `×`, `‹`/`›`, `Chi tiết & Đóng khung`, hỗ trợ capture `keydown` `Escape`/`ArrowLeft`/`ArrowRight`. Riêng **Chợ miền núi** áp `.is-lowres` (`350×204px`, sắc nét, không vỡ). |
| **Hygiene (`LG-12`/`LG-13`)** | **PASS** | `sw.js` `CACHE = 'mindart-v146'`, `exceptions = []`, `consoleErrors = []`, `0` comment (`sw.js`, `index.html`). |

## 2. Kết luận

- **0 lỗi `[UI]` hay `[Logic]` còn mở** (`BUG-10` & `BUG-11` đã sửa và xác minh **PASS**). `mindart-v146` đạt **PASS 100%**, sẵn sàng duyệt phát hành.

## 3. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v146_gallery_3d_1366.png` — Hành lang 3D WebGL trưng bày 8 kiệt tác Public Domain dưới ánh đèn bảo tàng, `0` lỗi runtime.
- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v146_gallery_grid_1366.png` — Lưới 4 cột × 2 hàng đủ 8 tác phẩm Public Domain & 5 nút lọc.
- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v146_lightbox_1366.png` — Lightbox Liquid Glass hiển thị *Cánh đồng lúa mì với cây bách*.
- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v146_lightbox_lowres_1366.png` — Lightbox `.is-lowres` giữ *Chợ miền núi* `350×204px` gọn nét.
