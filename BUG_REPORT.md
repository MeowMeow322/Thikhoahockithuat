# BUG_REPORT.md — Xác minh `mindart-v123` (Sliding Liquid-Glass `#dass-tabs`) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v123` (sau khi Neon sửa `BUG-07 [UI]`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket
  - Kịch bản: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v123_tabs_qa.py`
  - Kết quả JSON: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v123_tabs_results.json`

## 1. Bảng kết quả tổng hợp (`mindart-v123`)

| Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **Chuyển động trượt `#dass-tabs::before`** | **PASS** | `transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)`, trượt chính xác `0 → 349.6 → 699.2px` (`colWidth = 341.594px`, `gap = 8px`), `allBtnsTransparent = true` (`rgba(0,0,0,0)` trên cả 3 nút, không trùng viên nang). |
| **Chất liệu Liquid Glass trên `#dass-tabs::before` (`BUG-07`)** | **PASS (FIXED)** | Dark: `rgba(255, 255, 255, 0.1)` + `radial-gradient(circle at 30% 22%, rgba(255, 255, 255, 0.34)...)`, chữ active `#fef08a` (`rgb(254, 240, 138)`). Light: `rgba(255, 255, 255, 0.24)` + `radial-gradient(circle at 30% 22%, rgba(255, 255, 255, 0.72)...)`. |
| **Zero Page Scroll & Card Overflow trên cả 3 Tab (`1366×768`)** | **PASS** | `practice`, `today`, `progress`: toàn bộ `pageOverflowY = 0`, `secOverflowY = 0`. |
| **Đồng bộ EN/VI `#btn-fullscreen-toggle`** | **PASS** | `vi = "Toàn màn hình"`, `enAfterBtn = "Fullscreen"`, `enAfterAttr = "Fullscreen"`. |
| **Mobile `375×812` & Hygiene (`LG-12`/`LG-13`)** | **PASS** | `scrollWidth = 375`, SW runtime `mindart-v123`, `0` console error / `0` exception / `0` local 404 / `0` comment / `0` emoji thừa. |

## 2. Trạng thái lỗi

- **BUG-07 `[UI]`** — `#dass-tabs::before` rơi về nền đặc do `::before` nằm trong `:is(...)`: **FIXED & VERIFIED PASS**.
- **Không còn lỗi `[UI]` hay `[Logic]` chặn phát hành.**

## 3. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v123_tab1_1366x768.png` — Tab 1 (`Thực hành trị liệu`) với viên kính giọt nước `#dass-tabs::before` trong suốt, gọn 1 khung `1366×768`.
- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v123_tab2_1366x768.png` — Tab 2 (`Gợi ý hôm nay & Lộ trình 7 ngày`), viên kính đã trượt mượt vào giữa (`349.6px`), `secOverflowY = 0`.
