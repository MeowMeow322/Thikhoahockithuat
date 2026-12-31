# BUG_REPORT.md — Xác minh `mindart-v124` (Căn giữa `#aurevon-nav-pill` & Hero Copy) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v124` (`d:\Test\sw.js`, `d:\Test\index.html`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket
  - Kịch bản: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v124_intro_qa.py`
  - Kết quả JSON: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v124_intro_results.json`

## 1. Bảng kết quả tổng hợp (`mindart-v124`)

| Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **Căn giữa `#aurevon-nav-pill` (`1440×900`)** | **PASS** | `navDisplay='grid'`, `pillCenter = 720.0`, `vwCenter = 720`, **`centerOffsetPx = 0.0`**. |
| **Căn giữa `#aurevon-nav-pill` (`1366×768`)** | **PASS** | `navDisplay='grid'`, `pillCenter = 683.0`, `vwCenter = 683`, **`centerOffsetPx = 0.0`**. |
| **Nội dung Hero VI** | **PASS** | `#aurevon-h1 = "Art Therapy"`, `#aurevon-sub = "Dự Án Thi Khoa Học Kỹ Thuật của học sinh"` (1 dòng, `height = 28px`). |
| **Nội dung Hero EN** | **PASS** | `#aurevon-h1 = "Art Therapy"`, `#aurevon-sub = "Student Science & Engineering Fair Project"` (1 dòng, `height = 28px`, `centerOffsetPx = 0.0`). |
| **Mobile `375×812` & Hygiene (`LG-12`/`LG-13`)** | **PASS** | `scrollWidth = 375`, `burgerVisible = true`, SW runtime `mindart-v124`, `0` console error / `0` exception / `0` local 404 / `0` comment / `0` emoji thừa. |

## 2. Kết luận

- **0 lỗi `[UI]` hay `[Logic]` mới.** `mindart-v124` đạt **PASS 100%**, sẵn sàng duyệt phát hành.

## 3. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v124_intro_1440x900.png` — Trang mở đầu `#aurevon-intro`: nút `"Điều hướng"` chính giữa tuyệt đối (`offset = 0.0px`), tiêu đề `"Art Therapy"` và mô tả `"Dự Án Thi Khoa Học Kỹ Thuật của học sinh"` gọn 1 dòng.
