# BUG_REPORT.md — Xác minh `mindart-v132` (Bỏ nhãn `CBT Reframing` & sửa chính tả fallback) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v132` (`d:\Test\sw.js`, `d:\Test\index.html`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket (`1366×768`)

## 1. Kết quả kiểm thử (`mindart-v132`)

| Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **Tiêu đề `#mx2-cbt-card` (Tab 2)** | **PASS** | `"AI Gỡ Rối Suy Nghĩ & Thiết Kế Bài Vẽ"`, `hasNoCbtReframing = true`, `exactTitle = true`, `pageOverflowY = 0`, `secOverflowY = 0`. |
| **Chính tả fallback `defVi`/`defEn`** | **PASS** | `hasBadFallback = false` (không còn `"mình.nếu"`). |
| **Hygiene (`LG-12`/`LG-13`)** | **PASS** | SW runtime `mindart-v132`, `0` comment (`sw.js`, `index.html`). |

## 2. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v132_tab2_cbt_removed_1366.png`
