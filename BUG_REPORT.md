# BUG_REPORT.md — Xác minh `mindart-v131` (AI Khủng hoảng, Gemini 2.5 & Nút Gắn Khóa API) (`d:\Test`)

- **Người kiểm thử**: Helium (QA)
- **Phiên bản xác minh**: `mindart-v131` (`d:\Test\sw.js`, `d:\Test\index.html`, `d:\Test\worker.js`)
- **Môi trường**: Chrome Headless (`--headless=new`) qua CDP WebSocket (`1366×768` & `375×812`)
  - Kịch bản: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v131_ai_qa.py`
  - Kết quả JSON: `C:\Users\lexua\.gemini\antigravity\brain\453ad382-5091-49bb-ba69-5bb1453b0e9d\scratch\qa\v131_ai_results.json`

## 1. Bảng kết quả tổng hợp (`mindart-v131`)

| Hạng mục | Kết quả | Số đo thực tế |
|---|---|---|
| **1. Chống kẹt lặp câu khủng hoảng & false positive** | **PASS** | Trong cùng 1 phiên chat: `"tôi muốn tự tử"` → khủng hoảng `111`/`115` (`isCrisis = true`); `"tôi tuổi thân"` → thấu cảm tủi thân (`notCrisis = true`); `"bạn có phải là AI ko ?"` → giải thích trung thực chế độ ngoại tuyến & nút gắn API (`notCrisis = true`); `"mình muốn làm từ từ thôi từ hai ngày nay"` → không dính nhầm `"từ từ"`/`"từ hai"` (`notCrisis = true`). |
| **2. Nút trạng thái Cloud AI & Hộp cấu hình (`#ai-conn-btn`, `#ai-sup`)** | **PASS** | Pill vàng cam `"AI Ngoại tuyến · Gắn khóa API"` hiển thị rõ trên header `#screen-ai` (`pageOverflowY = 0`), bấm vào mở `#ai-sup` nền đặc sắc nét, focus đúng ô `[data-cfg="key"]`, đủ `key`, `url`, `Lưu & Kiểm tra`, `Xóa`. |
| **3. Direct Gemini 2.5 (`callDirectGemini`, L10252–10293)** | **PASS (code review)** | Đã rà code thực tế: `models = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemma-3-27b-it']`, `timeout = 10000ms`, `thinkingConfig: { thinkingBudget: 0 }` cho `gemini-2.5-*`, gửi header `x-goog-api-key` qua `f.call(window, ...)` (giải thích lý do monkey-patch `window.fetch` sau boot không chặn được). |
| **4. Mobile `375×812` & Hygiene (`LG-12`/`LG-13`)** | **PASS** | `scrollWidth = 375`, SW runtime `mindart-v131`, `0` console error / `0` exception / `0` local 404 / `0` comment (`sw.js`, `index.html`, `worker.js`) / `0` emoji thừa. |
| **5. Ghi chú nhỏ không chặn (`Low`)** | **NOTE** | Trong câu trả lời dự phòng `m4_tuTuTuHai`: thiếu dấu cách & viết hoa sau dấu chấm (`"mình.nếu lúc này"` → nên là `"mình. Nếu lúc này"`). |

## 2. Ảnh xác minh

- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v131_chat_repro_fixed_1366.png` — Khung chat sau chuỗi `"tôi muốn tự tử"` → `"tôi tuổi thân"` → `"bạn có phải là AI ko ?"` → `"mình muốn làm từ từ thôi từ hai ngày nay"`: hết hẳn kẹt câu khủng hoảng, pill `"AI Ngoại tuyến · Gắn khóa API"` rõ đẹp.
- `C:\Users\lexua\.gemini\antigravity\brain\faace7de-d809-4300-85b1-bfcbc0aa90a6\v131_chat_cfg_modal_1366.png` — Hộp thoại `#ai-sup` nền đặc sắc nét, hiển thị đầy đủ `111`/`115`, ô `Gemini API Key`, `Worker URL`, `Lưu & Kiểm tra`, `Xóa`.
