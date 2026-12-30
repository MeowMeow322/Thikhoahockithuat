# PROJECT_CONTEXT.md

## 1. Tech Stack (Kiến trúc Lai — Hướng C)
- **Frontend UI (Static PWA — GitHub Pages)**: Single-page Vanilla HTML5, CSS3 (**Apple iOS Liquid Glass Design System**), ES6+ JavaScript (`index.html` tích hợp UI + logic điều phối), Tailwind CSS (CDN), Lucide Icons, HTML5 Canvas 2D, Web Audio API, `localStorage`, Service Worker (`sw.js`, `manifest.webmanifest`).
- **Core Graphics Engine (Rust → WebAssembly `.wasm` + JS Fallback — Hướng C)**:
  - Thư mục `wasm-core/` (`Cargo.toml` + `src/lib.rs`, `#![no_std]`, target `wasm32-unknown-unknown`, 0 crate phụ thuộc ngoài) biên dịch ra `./mindart_core.wasm` (kèm cờ trạng thái `./wasm_status.js` và GitHub Actions `.github/workflows/build-wasm.yml`).
  - Tăng tốc phần tính toán điểm ảnh nặng trên bộ nhớ tuyến tính WebAssembly: (1) tô màu thông minh Scanline `flood_fill_rgba`, (2) chuyển ảnh tải lên thành tranh nét `to_line_art_rgba` (Integral Image + Dilation + Gaussian AA), và (3) quét phổ màu & độ phủ `analyze_canvas_rgba`.
  - Cầu nối `window.MindArtWasm` trong `index.html` tự động nạp `.wasm` bất đồng bộ khi sẵn sàng và tự động chuyển về JS thuần (`fallback`) không gây lỗi console hay 404 khi chạy trên máy chưa biên dịch `.wasm`.
- **Backend (Serverless — Cloudflare Workers)**: `worker.js` + `wrangler.jsonc`, tích hợp Google Gemini/Gemma API (`gemini-2.5-flash`, `gemini-2.5-flash-lite`, `gemini-2.0-flash`, `gemma-4-*`) và Cloudflare Workers AI (`flux-1-schnell` tạo tranh tô màu/mẫu vẽ, `llama-3.3-70b`/`llama-3.1-8b` dự phòng).

## 2. Sơ đồ Thư mục Chính (`d:\Test`)
- `index.html`: Toàn bộ giao diện, CSS nền tảng (`<style id="calm-mode">`) + hệ thống kính lỏng iOS (`<style id="liquid-glass">`), cầu nối `window.MindArtWasm`, logic DASS, 7 chế độ hội họa trị liệu, Chat AI, CBT, SOS 5-4-3-2-1, i18n (VI/EN).
- `wasm-core/`: Mã nguồn Rust (`Cargo.toml`, `src/lib.rs`, `build.ps1`) cho bộ xử lý đồ họa `.wasm`.
- `wasm_status.js` & `mindart_core.wasm` *(sinh từ bước build/CI)*: Khai báo trạng thái sẵn sàng của bản build `.wasm` để tránh lỗi mạng 404 khi môi trường cục bộ chưa cài `cargo`.
- `.github/workflows/build-wasm.yml`: Pipeline CI tự động biên dịch `wasm-core` ra `mindart_core.wasm` khi đẩy lên GitHub.
- `style.css`: CSS bổ sung tối giản.
- `sw.js` & `manifest.webmanifest`: Cấu hình PWA và cache offline (`CACHE = 'mindart-v...'`).
- `dass21_data.js` & `mandalas_data.js`: Bộ câu hỏi DASS và dữ liệu tranh Mandala.
- `lanterns_sheet_data.js`: Dữ liệu data-URI tối ưu cho bộ tranh mẫu Phòng tranh 3D, giúp tải tức thì và tránh lỗi taint WebGL trên cả `https://` lẫn `file://`.
- `worker.js` & `wrangler.jsonc`: API proxy bảo mật, lọc khủng hoảng (111/115), Vision & tạo ảnh.
- `fire.mp3`, `forest.mp3`, `rain.mp3`, `sea.mp3`, `favicon.png`, `icon-*.png`: Tài nguyên âm thanh và biểu tượng.

## 3. Quy ước Code & Ngôn ngữ Thiết kế Đang Dùng
- **Tuyệt đối 0 comment** (`//`, `/* */`, `<!-- -->`) và **0 emoji thừa** trong mọi file code chạy (`index.html`, `style.css`, `sw.js`, `worker.js`, `wasm_status.js`, `wasm-core/src/lib.rs`).
- **Hệ thiết kế Apple iOS Liquid Glass (Therapeutic Serenity Edition)**:
  - Font chữ: `'Be Vietnam Pro', 'Roboto', -apple-system, BlinkMacSystemFont, sans-serif`.
  - Bảng màu dải lụa 3D trị liệu tâm lý chuẩn Apple Mindfulness & iOS Liquid Glass (không dùng tím/violet/indigo chói kiểu AI-slop, không dùng nền `#000000` đặc):
    - **Mặc định mở giao diện Tối (`mindart_theme_v2 !== 'light'`)**: Nền ảnh lụa 3D mịn dịu nhẹ `bg-calm-dark.jpg` (`~59 KB`, tông xanh biển đêm tĩnh lặng `#091821` kết hợp dải lụa ngọc bích dịu `#5eead4`, sương biển và ánh ngọc trai ấm) mang lại cảm giác an toàn, thư thái đúng tinh thần trị liệu tâm lý.
    - **Giao diện Sáng (`Light Mode`)**: Nền ảnh lụa 3D `bg-calm-light.jpg` (`~64 KB`, tông xanh bạc hà sương sớm, xanh trời nhạt và kem nắng ấm `#dcebe8`).
    - **Hình nền Không gian An toàn Cá nhân (Custom Wallpaper — Local-First)**: Người dùng có thể tải ảnh cá nhân lên làm nền phía sau lớp kính iOS; ảnh được nén tự động qua `<canvas>` (`<= 1920×1080`, WebP/JPEG) lưu trong `IndexedDB` (`mindart_custom_bg_db`, tốn `0 byte` ảnh trong `localStorage`), tự động đo độ sáng `luminance` để phủ màng cân bằng tương phản (`--lg-user-scrim`) giữ chữ đạt chuẩn WCAG AA (`>= 4.5:1`), và tự động ẩn khi vào màn vẽ (`Canvas-Guard`) hoặc Tier 3.
    - **Chất liệu kính lỏng quang học trong suốt kiểu iOS 26 (Crystal-Clear Liquid Glass, không làm mờ đục)**: Dùng kính trong vắt (`0px–1px` blur tối đa, `alpha 0.045–0.10` ở Dark Mode và `alpha 0.14–0.22` ở Light Mode), kết hợp viền vát 3D meniscus (`1.5px` + chuỗi `inset` highlight/refraction shadow đa hướng) và khúc xạ viền `#lg-refract` trên Tier 1 Chromium thay cho kính mờ sương đục. Nút CTA, segmented pills và nút capsule hiển thị dạng giọt nước trong suốt nổi khối với chữ active vàng nắng `#fef08a` (Dark) / `#78350f` & `#151510` (Light).
  - Hình học đồng tâm chuẩn iOS & Tỷ lệ chữ tinh gọn (`16px` gốc):
    - Thanh đầu trang (`header.lg-surface`) & thanh chân trang (`footer.lg-surface`): dải kính trong suốt tràn ngang liền mạch (`width: 100%`, `border-radius: 0`), viền sáng mảnh `1px`, không đóng hộp rời để tôn thẻ chính nổi bật ở trung tâm.
    - Vỏ thẻ chính & Modal: bo góc lớn `28px` (Tier 1), `24px` (Tier 2), `16px` (Tier 3); thẻ con bên trong bo đồng tâm `18px`, các phương pháp trị liệu có huy hiệu icon squircle `40×40px` phát sáng dịu, nút hành động chính/phụ bo viên thuốc (`9999px`).
    - Thẻ con lồng bên trong (`.btn-art-mode`, `.btn-dass-version`, `#dass-rec-box`, ô điểm, ô chọn nhóm): bo góc đồng tâm `14px–16px`, dùng nền bán trong suốt hài hòa (`--lg-inner-bg`) thay vì khối trắng/xám đục 100% che mất hiệu ứng kính của thẻ cha.
    - Thanh công cụ tròn, công tắc gạt kiểu iOS (`44x26px` pill switch), thanh trượt âm lượng, nút biểu tượng header và segmented tabs được phép dùng dáng viên thuốc (`rounded-full` / capsule) chuẩn iOS.
- **Mobile & Phát hành**: Không tràn ngang (`scrollWidth <= 375px`), Canvas-First (`y < 210px`), vùng chạm `>= 32–36px`, giữ footer thực với đường dây nóng `111`/`115`, đồng bộ VI/EN, luôn tăng phiên bản `CACHE` trong `sw.js` khi cập nhật frontend.

## 4. Liquid Glass Architecture (Quy tắc cứng)

### 4.1 Phân tầng thiết bị — nguồn sự thật duy nhất: `html[data-glass]`
- Script inline `<script id="lg-tier-boot">` trong `<head>` (ngay sau script theme, trước khi render) gán `document.documentElement.dataset.glass = '1' | '2' | '3'`. Chỉ Tier 1 trên Chromium mới gán thêm `data-glass-svg="1"`. Tự động tính lại khi đổi kích thước/hướng màn hình, đổi media query, đổi trạng thái pin và đổi tùy chọn người dùng.
- Khi chưa có `data-glass` (JS lỗi hoặc chưa chạy), giao diện mặc định hiển thị như Tier 3 (đặc, dễ đọc). Kính chỉ bật khi `data-glass` bằng `1` hoặc `2`.
- **Tier 3** khi gặp BẤT KỲ điều kiện nào sau: `prefers-reduced-transparency: reduce`; `navigator.connection.saveData`; `navigator.deviceMemory <= 2`; `navigator.hardwareConcurrency <= 2`; trình duyệt không hỗ trợ `backdrop-filter` hoặc `-webkit-backdrop-filter`; người dùng bật `"Giảm hiệu ứng kính"` (`mx_a11y.gl`) hoặc `"Tăng độ tương phản"` (`mx_a11y.hc`); Battery API báo `!charging && level <= 0.2`.
- **Tier 2** khi không thuộc Tier 3 và (`pointer: coarse` hoặc viewport rộng dưới `1024px`).
- **Tier 1** cho các trường hợp còn lại (desktop có `hover: hover`, `pointer: fine`, rộng từ `1024px`).

### 4.2 Quy tắc từng tầng
| Thuộc tính | Tier 1 — Desktop GPU tốt | Tier 2 — Mobile / Tablet | Tier 3 — Máy yếu / Tiết kiệm pin |
|---|---|---|---|
| `backdrop-filter` | `url(#lg-refract) saturate(135%) contrast(106%) brightness(104%)` (Chromium `data-glass-svg="1"`) hoặc `blur(0.8px) saturate(135%) contrast(105%)` | `blur(1px) saturate(128%) contrast(104%)` (trong suốt sắc nét, `<= 1.5px` blur) | `none` |
| Nền bề mặt kính chính | Trong vắt quang học (`alpha 0.045–0.10` Dark / `0.14–0.22` Light; popover/modal `0.24` Dark / `0.30` Light) | Trong vắt dịu (`alpha 0.08–0.14` Dark / `0.18–0.26` Light) | Nền đặc an toàn 100% (`#ffffff` Light / `#1e252e` & `#181e26` Dark) |
| Viền bắt sáng (Specular Rim & Meniscus) | Viền kính sáng `1.5px` + chuỗi `box-shadow` 6 lớp (`inset` đỉnh/đáy/trái/phải + rãnh tối khúc xạ 3mm + bóng nâng khối) | Viền sáng `1.5px` + `inset` highlight mép trên/dưới + rãnh khúc xạ | Viền `1px` đặc, không `inset` highlight |
| SVG `feDisplacementMap` (`#lg-refract`) | Normal-map PNG `128×128` phẳng ở `74%` tâm (`R=128, G=128`), khúc xạ ở `13%` mép cong meniscus; chỉ khi `data-glass-svg="1"` và không giao `<canvas>` | Cấm | Cấm |
| WebGL | Cấm | Cấm | Cấm |
| Số lớp kính hiển thị đồng thời trong viewport | Tối đa `5` (`header` + `section` + `footer` + `modal/popover` + `toast`) | Tối đa `3` (`header` + `section` + `footer`; khi mở modal/popover/toast trên Tier 2, `section` và `footer` tự động tạm ngắt `backdrop-filter` để nhường ngân sách GPU) | `0` |
- Tier 3 bắt buộc kích hoạt được bằng CSS thuần: `@media (prefers-reduced-transparency: reduce) { ... }` phải cho kết quả giống `html[data-glass="3"]`.
- Luôn khai báo song song `-webkit-backdrop-filter` (Safari iOS).
- Không có chuyển động trang trí trên kính: không highlight chạy theo chuột hay con quay hồi chuyển, không animate `backdrop-filter`. Tôn trọng `prefers-reduced-motion` và `data-rm`.

### 4.3 Bề mặt được phép làm kính (Allow-list) & Phân tách thẻ con
- Chỉ phần tử mang class `lg-surface` mới được có `backdrop-filter`.
- **Được phép có `backdrop-filter`**: `header.lg-surface`, `footer.lg-surface`, toast (`#rest-toast.lg-surface`, `#mx2-toast.lg-surface`), thẻ `main > section.lg-surface` của các màn không chứa `<canvas>`, khung bên không giao `<canvas>` (`#screen-canvas .lg-studio-side.lg-surface`, `#ai-side.lg-surface`, `#screen-ai #ai-wrap > div.flex-1.lg-surface`, `#ai-side-panel > div.lg-surface`, `#mx2-studio > div:first-child.lg-surface`, `#st-tools.lg-surface`) — tự động nhường lớp khi mở overlay hoặc trên Tier 2 để giữ đúng ngân sách `<= 5` (Tier 1) / `<= 3` (Tier 2).
- **Hộp thoại Modal & Menu nổi đọc nội dung (`.mx2-modal`, `#mx-modal`, `#ai-result-modal`, `.fx-modal`, `#st-setup`, `#ai-sup`, `#aid-sup`, `#calm-menu-panel`, `#music-panel`)**: Dùng **nền đặc 100% độ tương phản cao (`#fbf8f1` Light / `#16151d` Dark), KHÔNG dùng Liquid Glass (`backdrop-filter: none`)** để tách bạch hoàn toàn khỏi trang nhiều chữ phía sau, tuyệt đối không xuyên chữ nền.
- **Thẻ con lồng bên trong (`.lg-inner`) & Vỏ Studio chứa `<canvas>` (`--lg-studio-bg`)**: Dùng nền kính khói trung tính bán trong suốt + viền mảnh `1px` tinh tế, **KHÔNG gắn `backdrop-filter` riêng** để đồng bộ thẩm mỹ Smoked Crystal với trang chủ mà tốn `0` chi phí blur GPU và không bao giờ làm biến dạng vùng vẽ.
- **Cấm tuyệt đối `backdrop-filter`**:
  - Lớp nền tối của modal (`fixed inset-0 bg-black/..`) và toàn bộ hộp thoại modal / bảng nổi (`.mx2-modal`, `#mx-modal`, `#ai-result-modal`, `.fx-modal`, `#st-setup`, `#ai-sup`, `#aid-sup`, `#calm-menu-panel`, `#music-panel`).
  - Mọi bề mặt chứa hoặc giao với `<canvas>` (`#screen-canvas > div.relative.flex-1`, `#screen-melody`, `#mx2-studio #st-stage`, `#custom-color-panel`, `[data-zoomctl]`, `#replay-modal > div`).
  - Bong bóng tin nhắn, ô nhập liệu và tấm câu hỏi đọc sâu (mục 4.4).
  - Class Tailwind `backdrop-blur-*` / `backdrop-saturate-*` rải rác ngoài `<style id="liquid-glass">`.
- Toàn bộ CSS kính nằm trong một khối duy nhất `<style id="liquid-glass">`, đặt ngay sau `<style id="calm-mode">`.
- Chỉ có một SVG filter tĩnh, id `lg-refract`, trong `<svg width="0" height="0" aria-hidden="true">`.
- Nền ambient phía sau kính phải tĩnh 100% (cặp ảnh lụa 3D nhẹ `~60 KB` `bg-calm-dark.jpg` / `bg-calm-light.jpg` hoặc ảnh cá nhân nén `<= 1920×1080` lưu cục bộ trong `IndexedDB`), duy trì xuyên suốt giữa trang chủ, các phòng vẽ/tô màu và khung AI Chat để tránh đứt gãy thị giác (chỉ chuyển sang nền phẳng đặc ở Tier 3, `data-hc="1"`, hoặc `prefers-reduced-transparency: reduce`).

### 4.4 Luật bất di bất dịch cho UX tâm lý
1. **Cách ly tuyệt đối vùng vẽ (`Canvas-Guard`)**: Không phần tử nào có `backdrop-filter` khác `none` được phép có khung bao giao với bất kỳ `<canvas>` nào đang hiển thị (`#art-canvas`, `#ml-canvas`, `#rp-canvas`, `#color-sv-canvas`, các canvas trong `#mx2-studio`). Mọi `<canvas>` đặt trên nền giấy chuẩn (`#ffffff` hoặc sân khấu nhạc chuyên biệt), ô chọn màu (`.btn-palette`, `.mx2-sw`) và khung xem tranh giữ nguyên màu gốc 100%.
2. **Độ tương phản chuẩn WCAG AA (`>= 4.5:1`) & Ngôn ngữ Smoked Crystal không màu loè loẹt**: Dùng kính khói trung tính (`brightness(0.78)` + nền khói đậm ở Dark Mode; sữa mờ ấm ở Light Mode), chữ phụ rõ nét (`>= 6.3:1`), nút chính đơn sắc tinh tế (`#f1f5f9` Dark / `#111827` Light, không dùng gradient neon). Chữ trong khung câu hỏi & lựa chọn trả lời DASS (`#dass-question-text`, `#dass-options-container`) và bong bóng tin nhắn/ô nhập liệu AI Chat (`#screen-ai`, `#ai-side-panel`, tab `chat` của `#mx-modal`) phải đạt tương phản `>= 4.5:1` ở cả Light và Dark, ở mọi Tier.
3. **Quyền kiểm soát của người dùng**: Luôn có công tắc kiểu iOS `"Giảm hiệu ứng kính"` / `"Reduce glass effects"` trong tab Giao diện (`mx_a11y.gl`). Bật lên chuyển ngay sang Tier 3.

### 4.5 Cổng phát hành — Checklist Helium (không PASS hết thì Carbon không duyệt)
- **LG-01** Phân tầng `html[data-glass]` đúng · **LG-02** Tier 1 đúng thông số kính lỏng quang học trong suốt iOS 26 (`url(#lg-refract)` / `blur <= 1px`, viền meniscus 3D, `<= 5` lớp, không mờ đục) · **LG-03** SVG `#lg-refract` (normal-map phẳng tâm, khúc xạ viền meniscus) trên Chromium Tier 1 · **LG-04** Tier 2 Mobile (`blur <= 1.5px`, tự nhường lớp để giữ `<= 3` lớp kính) · **LG-05** Tier 3 không còn `backdrop-filter`, nền đặc an toàn, khớp media query · **LG-06** Không kính giao `<canvas>` (`Canvas-Guard`) · **LG-07** Hiệu năng khi vẽ mượt mà · **LG-08** WCAG AA `>= 4.5:1` ở khung câu hỏi DASS và khung Chat AI (kể cả khi tải hình nền cá nhân cực sáng/cực tối) · **LG-09** Light/Dark và VI/EN (công tắc iOS `mx-gl` & bộ chọn hình nền hoạt động) · **LG-10** Mobile `375x812` (không tràn ngang, vùng chạm `>= 32–36px`, canvas `y < 210px`) · **LG-11** Chuyển động tĩnh/giảm chuyển động · **LG-12** Hồi quy chức năng, cầu nối `window.MindArtWasm` và bộ tải hình nền `IndexedDB` (`BG-01` → `BG-06`) hoạt động sạch (`0` lỗi console, `0` lỗi 404), Service Worker cập nhật · **LG-13** Quy ước code (`0` comment, `0` emoji thừa, `-webkit-` đối xứng 1:1, một khối `liquid-glass`, mã Rust `wasm-core` hợp lệ, `CACHE` đã tăng).

## 5. Quy trình và phân công
1. **Carbon (Gemini Carbon — Tổng chỉ huy / Orchestrator)**: Lên kế hoạch, chia task, cập nhật `PROJECT_CONTEXT.md`, phân ranh giới file và giao việc cho 3 agent còn lại; duyệt release trước khi giao Neon deploy. Không tự code dài dòng.
2. **Neon (Gemini Neon — UX/UI Frontend & Dựng Web / Logic)**: Đảm nhiệm toàn bộ giao diện (HTML/JSX, CSS/Tailwind, màu sắc, hiệu ứng, responsive) lẫn JavaScript, xử lý sự kiện, state, API, cập nhật `CACHE` trong `sw.js` khi cần. Sửa cả lỗi `[UI]` và `[Logic]` từ `BUG_REPORT.md`, và thực hiện deploy lên GitHub sau khi Helium PASS & Carbon duyệt.
3. **Helium (Gemini Helium — Test Web / QA)**: Kiểm thử toàn diện (gồm checklist `LG-01` → `LG-13`), ghi lỗi vào `BUG_REPORT.md` và gắn nhãn rõ `[UI]` hoặc `[Logic]` (đều gửi Neon sửa). Không tự sửa code chính.
4. **Hydrogen (Gemini Hydrogen — Sai vặt)**: Tạo mock data JSON, viết text/copy giao diện, thêm thẻ `alt`/SEO, soát chính tả, tóm tắt log. Trả lời cực kỳ ngắn gọn.
