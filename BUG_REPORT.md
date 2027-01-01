# BUG_REPORT.md — Xác minh `mindart-v133` (Tích hợp tên miền `arttherapy.id.vn`) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v133` (`d:\Test\CNAME`, `d:\Test\index.html`, `d:\Test\worker.js`, `d:\Test\sw.js`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket tại root `http://127.0.0.1/`

## 1. Bảng kết quả tổng hợp (`mindart-v133`)

| Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **`d:\Test\CNAME`** | **PASS** | Nội dung đúng 1 dòng `arttherapy.id.vn` (`cnameOk = true`). |
| **Thẻ Canonical & Open Graph** | **PASS** | `canonical = "https://arttherapy.id.vn/"`, `og:url = "https://arttherapy.id.vn/"`, `og:title = "Art Therapy — Dự Án Thi Khoa Học Kỹ Thuật"`, `og:type = "website"`. |
| **Tài nguyên tĩnh ở đường dẫn gốc `/`** | **PASS** | `manifest.webmanifest`, `favicon.png`, `icon-192.png`, `lanterns_sheet_data.js`, `bg-calm-dark.jpg`, `sw.js` đều trả **`200`** (`0` lỗi 404). |
| **Tham chiếu cũ & `worker.js` `ALLOWED_ORIGINS`** | **PASS** | `oldRefsInIndex = 0`; `ALLOWED_ORIGINS` chấp nhận cả `https://arttherapy.id.vn`, `https://www.arttherapy.id.vn` và `https://meowmeow322.github.io`. |
| **Hygiene (`LG-12`/`LG-13`)** | **PASS** | SW runtime `["mindart-v133", "mindart-sounds"]`, `0` console error / `0` exception / `0` local 404 / `0` comment (`sw.js`, `index.html`, `worker.js`). |

## 2. Kết luận

- **0 lỗi `[UI]` hay `[Logic]` mới.** `mindart-v133` đạt **PASS 100%**, sẵn sàng duyệt phát hành.
