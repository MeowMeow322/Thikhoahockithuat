# SPEC.md — Đặc Tả Thiết Kế Giao Diện Apple iOS Liquid Glass & Lõi Đồ Họa Lai Rust WebAssembly (Hướng C)

Tài liệu đặc tả chính thức từ **Carbon** bàn giao cho **Gemini Neon** triển khai trên ứng dụng MindArt (`d:\Test`), tuân thủ 100% `PROJECT_CONTEXT.md`. Bản đặc tả gồm hai phần tích hợp chặt chẽ:
- **Phần A (`[STANDARD]` + `[CORE]`)**: Thiết kế lại toàn bộ bề mặt giao diện theo ngôn ngữ **Apple iOS Liquid Glass** (nền thiên nhiên đa sắc khúc xạ, mặt kính mờ trong suốt thực sự, viền thấu kính bắt sáng 3D, thẻ con bán trong suốt đồng tâm, thanh điều hướng/công tắc/tab viên thuốc chuẩn iOS, cách ly 100% vùng vẽ `<canvas>`).
- **Phần B (`[CORE]` + `[STANDARD]`)**: Tích hợp mô-đun **Rust → WebAssembly (`wasm-core` → `mindart_core.wasm`)** theo **Hướng C (Kiến trúc Lai)** để tăng tốc 3 tác vụ xử lý điểm ảnh nặng (`floodFill`, `toLineArt`, `analyzeCanvasPixels` + `renderColorSpectrum`) kèm cơ chế tự động dự phòng JS (`0` lỗi console, `0` lỗi 404).

---

# PHẦN A — HỆ GIAO DIỆN KÍNH LỎNG CHUẨN APPLE iOS (`<style id="liquid-glass">`)

## 1. Nguyên Nhân Giao Diện Cũ Chưa Giống iOS & Giải Pháp Triệt Để

1. **Khắc phục nền phẳng đơn sắc**: Lớp kính mờ chỉ hiện rõ chất liệu "thủy tinh lỏng" khi phía sau có dải màu thiên nhiên chuyển sắc mềm để khúc xạ qua rìa kính. Thay nền trắng/xám phẳng bằng nền CSS Mesh hữu cơ tĩnh đa tầng (biển ngọc, đồng cỏ nắng sớm ở Light Mode; núi đá sương đêm, rừng thông ánh trăng ở Dark Mode).
2. **Gỡ bỏ các "viên gạch đục" trong `<style id="calm-mode">`**: Hiện tại `calm-mode` (dòng 151–222 `index.html`) đang ép `background-color: #ffffff !important` / `#303134 !important`, `border-top: 4px solid #1a73e8 !important` và `border-radius: 8px / 6px !important` lên hầu hết thẻ con bên trong, che kín 80% diện tích kính. Khối `<style id="liquid-glass">` phải ghi đè có chủ đích các selector này trên màn không vẽ để chuyển thẻ con sang lớp bán trong suốt đồng tâm (`.lg-inner`), xóa vạch `border-top: 4px` cứng và mở rộng bo góc chuẩn iOS (`26px` → `16px` → `12px` / `9999px`).
3. **Mang kính lỏng thực thụ lên cả Mobile (Tier 2)**: Cho phép thẻ `main > section` đang hiển thị trên Mobile nhận `blur(14px) saturate(175%)`, đồng thời tự động tạm ngắt blur của `section` nền khi mở modal/popover (`html[data-overlay-open="1"]`) để tổng số lớp kính đồng thời trên Mobile luôn `<= 3`.

---

## 2. Nền Dải Lụa 3D Mịn Dịu Chuẩn Trị Liệu Tâm Lý (`bg-calm-dark.jpg` & `bg-calm-light.jpg`) `[STANDARD]`

Sử dụng cặp ảnh nền lụa 3D siêu mịn dung lượng nhẹ (`~59–64 KB`, lưu cache offline trong `sw.js`, không dùng đường kẻ vector cứng, không tím/indigo, không `animation`):

- **Mặc định mở Dark Mode (`mindart_theme_v2 !== 'light'`) — *"Twilight Jade & Sea-Mist Silk"* (`./bg-calm-dark.jpg`)**: Dải lụa 3D mềm mại uốn chữ S tông xanh ngọc biển dịu, xanh sương mờ và ánh ngọc trai ấm trên nền biển đêm tĩnh lặng (`#091821`), tạo cảm giác an toàn, thư giãn sâu cho người dùng đánh giá tâm lý.
- **Light Mode — *"Morning Sea-Glass & Warm Sand Silk"* (`./bg-calm-light.jpg`)**: Cùng bố cục dải lụa 3D mịn màng với sắc xanh bạc hà nhạt, sương mai và nắng cát ấm (`#dcebe8`).
- **Chế độ Nền Phẳng Tĩnh (Tier 3 / `prefers-reduced-transparency: reduce` / `html[data-hc="1"]`)**:
  - Light: `background-image: none !important; background-color: #f5f7f9 !important;`
  - Dark: `background-image: none !important; background-color: #10171d !important;`
- **Đồng bộ xuyên suốt toàn ứng dụng**: Giữ nguyên nền lụa 3D / hình nền cá nhân cùng `header.lg-surface` và `footer.lg-surface` trên cả Trang chủ, Phòng vẽ/tô màu (`#screen-canvas`, `#screen-melody`, `#mx2-studio`) và Trò chuyện AI (`#screen-ai`, `#ai-side-panel`), sử dụng hệ **Smoked Crystal** trung tính (không dùng viền/nút gradient neon hay biểu tượng robot hoạt hình), đồng thời đảm bảo `0` phần tử có `backdrop-filter` giao cắt với `<canvas>`.

---

## 3. Hệ Thống Design Tokens Bề Mặt Kính Lỏng iOS (`<style id="liquid-glass">`) `[STANDARD]`

| Token CSS | Tier 1 — Light (`data-glass="1"`) | Tier 1 — Dark (`dark` + `data-glass="1"`) | Tier 2 — Light (`data-glass="2"`) | Tier 2 — Dark (`dark` + `data-glass="2"`) | Tier 3 / Mặc định — Light | Tier 3 / Mặc định — Dark |
|---|---|---|---|---|---|---|
| `--lg-blur` | `blur(28px) saturate(195%)` | `blur(28px) saturate(195%)` | `blur(14px) saturate(180%)` | `blur(14px) saturate(180%)` | `none` | `none` |
| `--lg-bg` *(modal, popover, toast)* | `rgba(255, 255, 255, 0.50)` | `rgba(10, 20, 42, 0.48)` | `rgba(255, 255, 255, 0.60)` | `rgba(12, 22, 44, 0.60)` | `#ffffff` | `#1e252e` |
| `--lg-bg-bar` *(`header` & `footer` nổi)* | `rgba(255, 255, 255, 0.44)` | `rgba(8, 18, 38, 0.40)` | `rgba(255, 255, 255, 0.54)` | `rgba(10, 20, 40, 0.50)` | `#ffffff` | `#181e26` |
| `--lg-bg-section` *(vỏ thẻ `main > section`)* | `rgba(255, 255, 255, 0.46)` | `rgba(10, 18, 38, 0.44)` | `rgba(255, 255, 255, 0.56)` | `rgba(12, 22, 44, 0.54)` | `#ffffff` | `#1e252e` |
| `--lg-inner-bg` *(thẻ con lồng bên trong, 0 blur)* | `rgba(255, 255, 255, 0.46)` | `rgba(186, 230, 253, 0.065)` | `rgba(255, 255, 255, 0.50)` | `rgba(186, 230, 253, 0.075)` | `#f8fafc` | `#242b33` |
| `--lg-inner-hover` *(hover thẻ con)* | `rgba(255, 255, 255, 0.72)` | `rgba(186, 230, 253, 0.13)` | `rgba(255, 255, 255, 0.74)` | `rgba(186, 230, 253, 0.14)` | `#f1f5f9` | `#2d3640` |
| `--lg-inner-border` *(viền mảnh thẻ con)* | `rgba(255, 255, 255, 0.68)` | `rgba(186, 230, 253, 0.16)` | `rgba(255, 255, 255, 0.64)` | `rgba(186, 230, 253, 0.16)` | `#cbd5e1` | `#3c4652` |
| `--lg-plate-bg` *(tấm đọc DASS & Chat AI)* | `rgba(255, 255, 255, 0.90)` | `rgba(12, 20, 36, 0.90)` | `rgba(255, 255, 255, 0.92)` | `rgba(12, 20, 36, 0.92)` | `#ffffff` | `#1e252e` |
| `--lg-border` / `--lg-border-bar` | `rgba(255, 255, 255, 0.78)` | `rgba(186, 230, 253, 0.28)` | `rgba(255, 255, 255, 0.72)` | `rgba(186, 230, 253, 0.24)` | `#d0d7de` | `#3c444d` |
| `--lg-shadow` / `--lg-shadow-bar` | `inset` viền sáng 3D mép trên/trái + phản quang đáy + bóng mềm xanh biển sâu | `inset` viền băng sáng `rgba(224,242,254,0.46)` + phản quang cyan nhẹ + bóng sâu | `inset 0 1px 0` + bóng mềm nhẹ | `inset 0 1px 0` + bóng mềm nhẹ | `0 2px 6px rgba(15,23,42,0.08)` | `0 2px 8px rgba(0,0,0,0.32)` |
| `--lg-radius-card` *(vỏ section/modal)* | `26px` | `26px` | `22px` | `22px` | `14px` | `14px` |
| `--lg-radius-bar` *(đảo nổi `header` & `footer`)* | `22px` | `22px` | `18px` | `18px` | `0px` | `0px` |
| `--lg-radius-float` *(popover)* | `22px` | `22px` | `18px` | `18px` | `12px` | `12px` |
| `--lg-radius-inner` *(thẻ con lồng bên trong)* | `16px` | `16px` | `14px` | `14px` | `10px` | `10px` |
| `--lg-accent` *(xanh hệ thống iOS)* | `#0071e3` | `#64b5f6` | `#0071e3` | `#64b5f6` | `#0071e3` | `#64b5f6` |

---

## 4. Đặc Tả Chi Tiết Các Thành Phần Giao Diện Chuẩn iOS `[STANDARD]`

### 4.1 Vỏ Thẻ Kính Chính (`.lg-surface.lg-card-sec`) & Xóa Dải Viền Biểu Mẫu Cũ
- Gắn class `lg-surface lg-card-sec` vào 5 màn không vẽ: `#screen-welcome`, `#screen-dass-choice`, `#screen-dass21`, `#screen-dass-result`, `#screen-gallery`.
- Gỡ bỏ `border-top: 4px solid #1a73e8` / `#8ab4f8` của `calm-mode` trên Tier 1 & Tier 2 (`border-top: 1px solid var(--lg-border) !important;`), áp dụng `border-radius: var(--lg-radius-card) !important`, `background-color: var(--lg-bg-section) !important`, `backdrop-filter: var(--lg-blur) !important`, `-webkit-backdrop-filter: var(--lg-blur) !important`, `box-shadow: var(--lg-shadow) !important`.
- **Cơ chế tự nhường lớp trên Mobile Tier 2 (`<= 3` lớp kính đồng thời)**:
  - Khi bất kỳ hộp phủ nào mở (`#calm-menu-panel:not(.hidden)`, `#music-panel:not(.hidden)`, `.fx-modal:not(.hidden)`, `#ai-result-modal:not(.hidden)`, `.mx2-modal:not(.hidden)`, hoặc `#mx-modal` đang `display: flex`), hàm đồng bộ đặt `document.documentElement.dataset.overlayOpen = '1'` (khi đóng hết thì xóa attribute).
  - Quy tắc CSS:
    ```css
    html[data-glass="2"][data-overlay-open="1"] main > section.lg-card-sec {
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      background-color: rgba(255, 255, 255, 0.88) !important;
    }
    html.dark[data-glass="2"][data-overlay-open="1"] main > section.lg-card-sec {
      background-color: rgba(24, 30, 38, 0.88) !important;
    }
    ```
  - Kết quả: Bình thường trên điện thoại người dùng nhìn thấy kính lỏng iOS tuyệt đẹp trên cả `header` + `section` chính (`2` lớp); khi mở menu/modal + toast, `section` nền tự động tắt blur, giữ tổng số lớp blur hiển thị đồng thời luôn `<= 3` (`header` + `1 modal/popover` + `tối đa 1 toast`).

### 4.2 Thẻ Con Bán Trong Suốt Đồng Tâm (`.lg-inner` — Thay Khối Đục Cũ)
Trên các màn không vẽ (`html:not([data-canvas-active="1"]):not([data-hc="1"])`), ghi đè nền đặc `#ffffff` / `#e8f0fe` / `#303134` của `calm-mode` bằng lớp kính con bán trong suốt (`backdrop-filter: none` để không tốn thêm lớp blur GPU, xuyên thấu trực tiếp nền kính của thẻ cha):
- **Áp dụng cho**:
  - `#screen-welcome #audience-picker > button` (trạng thái chưa chọn: `background: var(--lg-inner-bg) !important; border: 1px solid var(--lg-inner-border) !important; border-radius: 12px !important;`; trạng thái đang chọn `[class*="border-[#1a73e8]"]`: `background: rgba(0, 113, 227, 0.14) !important` Light / `rgba(100, 181, 246, 0.18) !important` Dark, `border-color: var(--lg-accent) !important`).
  - `#screen-dass-choice .btn-dass-version`, `#screen-dass-result .btn-art-mode`, `#calm-grid > button`, `#mx-ai-open`, `#dass-rec-box`, `#ai-mandala-box`, các thẻ điểm DASS (`.grid.grid-cols-3 > div` trong `#screen-dass-result`), các thẻ thông tin trong `#mx-body` (ngoài tab `chat`):
    - `background-color: var(--lg-inner-bg) !important;`
    - `border: 1px solid var(--lg-inner-border) !important;`
    - `border-radius: var(--lg-radius-inner) !important;`
    - `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42) !important;` (Dark: `inset 0 1px 0 rgba(255, 255, 255, 0.08) !important`).
    - Khi `:hover` trên thiết bị có chuột: `background-color: var(--lg-inner-hover) !important; border-color: var(--lg-accent) !important;` (không `translateY`).

### 4.3 Thanh Điều Hướng Nổi Header, Nút Viên Thuốc Tròn & Sửa Lỗi Gắn Nút Menu
- **Sửa lỗi selector bị lệch ở dòng 3931 & 4365 `index.html`**:
  - Tại hàm `addButton()` (dòng 3931) và `addButtons()` (dòng 4365), đổi `document.querySelector('header > div.flex.items-center.space-x-2')` thành `document.querySelector('header > div:last-child')` để nút chuyển ngôn ngữ `#btn-lang` và nút Tính năng `#mx-open` luôn được tạo và tự động gom vào `#calm-menu-panel`.
- **Nút biểu tượng tròn chuẩn iOS trên Header** (`header > div:last-child > button`, gồm `#music-toggle-btn`, `#btn-theme-toggle`, `#calm-menu-btn`):
  - Kích thước `40px × 40px` (`border-radius: 9999px !important`), nền kính viên thuốc `rgba(255, 255, 255, 0.46)` (Light) / `rgba(255, 255, 255, 0.09)` (Dark), viền `1px solid var(--lg-inner-border) !important`, `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.60)`.
  - Giữ nguyên `padding` của `header` (`py-3 px-4` + `safe-area-inset-top`) để chiều cao `header` trên Mobile `375x812` giữ nguyên `~69px`, bảo đảm đỉnh `#art-canvas` luôn có `y < 210px`.

### 4.4 Thanh Tab Kiểu iOS Segmented Control (`#dass-tabs` & Tab `#mx-modal`)
- Khung bao `#dass-tabs`: biến thành khay viên thuốc mờ (`background: rgba(15, 23, 42, 0.06)` Light / `rgba(255, 255, 255, 0.08)` Dark, `padding: 4px`, `border-radius: 14px`, `border-bottom: 0 !important`, `gap: 4px`).
- Nút `.dass-tab-btn`: `border-radius: 10px !important; border-bottom: 0 !important; min-height: 38px !important;`.
- Khi `.dass-tab-btn.is-active`: nổi lên như viên thuốc kính sáng kiểu iOS (`background: rgba(255, 255, 255, 0.88) !important` Light / `rgba(255, 255, 255, 0.16) !important` Dark, `color: #0f172a !important` Light / `#f8fafc !important` Dark, `box-shadow: 0 2px 8px rgba(15, 23, 42, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.80) !important`).
- Các nút tab `[data-act^="tab:"]` trong `#mx-modal`: bo góc viên thuốc `9999px`, tab đang chọn dùng nền xanh iOS `--lg-accent`, tab chưa chọn dùng `var(--lg-inner-bg)`.

### 4.5 Công Tắc Gạt Viên Thuốc Chuẩn iOS (iOS Pill Switches) & Ô Nhập Liệu Kính Mờ
- **Công tắc gạt iOS** cho các checkbox cài đặt (`#mx-hc`, `#mx-rm`, `#mx-gl`, `#mx-ron` trong `#mx-modal`):
  - Dùng CSS thuần `appearance: none; -webkit-appearance: none; width: 44px !important; height: 26px !important; min-width: 44px !important; border-radius: 9999px !important; position: relative; cursor: pointer; background-color: rgba(120, 120, 128, 0.28) !important; border: 1px solid rgba(255, 255, 255, 0.25) !important; transition: background-color 0.2s ease;`.
  - Nút tròn trượt bên trong `::after`: `content: ""; position: absolute; top: 2px; left: 2px; width: 20px; height: 20px; border-radius: 50%; background: #ffffff; box-shadow: 0 2px 5px rgba(0, 0, 0, 0.22); transition: transform 0.2s ease;`.
  - Khi `:checked`: `background-color: #34c759 !important; border-color: #34c759 !important;` (chuẩn xanh lá công tắc iOS) và `::after { transform: translateX(18px); }`.
- **Nút hành động chính (Primary CTA)**:
  - `#btn-start-dass`, `#btn-finish`, `#btn-ai-result-done`, `#ai-mandala-btn`, `#ai-send`, `#music-url-play`, `#btn-rec-start`: dùng màu xanh hệ thống iOS `#0071e3` (Light, chữ `#ffffff`) và `#64b5f6` (Dark, chữ `#0b1219`), `border-radius: 14px !important`, có ánh phản quang mép trên `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.38), 0 6px 16px -4px rgba(0, 113, 227, 0.35) !important`.
- **Ô nhập liệu kính mờ** (`#user-name-input`, `#music-url-input`, `#mx-dt` trên màn không vẽ):
  - `border-radius: 14px !important`, Light `background: rgba(255, 255, 255, 0.68) !important; border: 1px solid rgba(15, 23, 42, 0.14) !important;`, Dark `background: rgba(15, 22, 30, 0.56) !important; border: 1px solid rgba(255, 255, 255, 0.16) !important;`.
- **Nút đóng `×` trong `#mx-modal`** (`#mx-modal button[data-act="close"]`):
  - Đặt `width: 36px; height: 36px; min-width: 36px; min-height: 36px; border-radius: 9999px;` (dáng nút đóng tròn mờ kiểu iOS, đồng thời triệt tiêu luôn ghi chú kích thước `30px < 32px` trước đây).

---

## 5. Bảng Phân Vùng Hiệu Ứng Kính, Tấm Đọc WCAG AA & `Canvas-Guard` `[CORE]`

### 5.1 Bảng Allow-list & Deny-list
| Bề mặt & Selector | Tier 1 (Desktop) | Tier 2 (Mobile) | Tier 3 / `Canvas-Guard` |
|---|---|---|---|
| `header.lg-surface`, `footer.lg-surface` *(2 thanh đảo kính lỏng nổi đầu & chân trang)* | Kính `--lg-bg-bar`, `--lg-blur` + `url(#lg-refract)` (Chromium), bo `22px`, nổi cách viền `max-width: 72rem` | Kính `--lg-bg-bar`, `--lg-blur`, bo `18px` *(`footer` tự nhường về đặc khi mở overlay/toast)* | Đặc `#ffffff` / `#181e26`, full-width `border-radius: 0`, `backdrop-filter: none` |
| `#calm-menu-panel.lg-surface`, `#music-panel.lg-surface` | Kính `--lg-bg`, `--lg-blur`, bo `22px` | Kính `--lg-bg`, `--lg-blur`, bo `18px` | Đặc `#ffffff` / `#1e252e`, `backdrop-filter: none` |
| `#rest-toast.lg-surface`, `#mx2-toast.lg-surface` *(gán `id="mx2-toast"` cho `toastEl` dòng 4726)* | Kính `--lg-bg`, `--lg-blur`, bo `9999px` (viên thuốc nổi kiểu Dynamic Island iOS) | Kính `--lg-bg`, `--lg-blur`, bo `9999px` | Đặc `#ffffff` / `#1e252e`, `backdrop-filter: none` |
| Vỏ hộp thoại Modal:<br>- `#ai-result-modal > div.lg-surface`<br>- `.fx-modal:not(#replay-modal) > div.lg-surface`<br>- `#mx-modal > div.lg-surface`<br>- `.mx2-modal:not(#mx2-fin) > div > div:first-child.lg-surface` *(reset `.mx2-modal > div` về `background: transparent !important; border: 0 !important; box-shadow: none !important`)* | Kính `--lg-bg`, `--lg-blur` + `url(#lg-refract)` (Chromium), bo `26px` | Kính `--lg-bg`, `--lg-blur`, bo `22px` | Đặc `#ffffff` / `#1e252e`, `backdrop-filter: none` |
| Vỏ thẻ chính màn không vẽ (`main > section.lg-surface.lg-card-sec`) | Kính `--lg-bg-section`, `--lg-blur`, bo `26px` | Kính `--lg-bg-section`, `--lg-blur`, bo `22px` *(tự nhường về đặc khi `data-overlay-open="1"`)* | Đặc `#ffffff` / `#1e252e`, `backdrop-filter: none` |
| **CẤM TUYỆT ĐỐI `backdrop-filter` (Deny-list)**:<br>- Lớp phủ tối `.fixed.inset-0[class*="bg-black"]`<br>- Toàn bộ màn vẽ & công cụ vẽ: `#screen-canvas`, `#canvas-top-bar`, `#canvas-draw-bar`, `#canvas-extra-drawer`, `[data-zoomctl]`, `#custom-color-panel`, `#screen-melody`, `#mx2-studio`, `#mx2-fin`, `#replay-modal > div`<br>- Tất cả 7 `<canvas>`, ô màu `.btn-palette`, `.mx2-sw`, tranh mẫu `#gallery-grid > *`<br>- Tấm đọc DASS & Chat AI (`--lg-plate-bg`) | Không `backdrop-filter` | Không `backdrop-filter` | Không `backdrop-filter` |

### 5.2 Tấm Đọc Dịu Mắt Chuẩn WCAG AA (`>= 4.5:1`)
1. **Khung câu hỏi & lựa chọn DASS (`#screen-dass21`)**:
   - Hộp chứa `#dass-question-text` và các nút lựa chọn `#dass-options-container > button` dùng nền `--lg-plate-bg` (`rgba(255, 255, 255, 0.90)` Light / `rgba(20, 27, 36, 0.90)` Dark), bo góc mềm `16px`, viền mảnh `1px solid var(--lg-inner-border)`, `backdrop-filter: none !important`.
   - Màu chữ `#111827` (Light) đạt tương phản tối thiểu **`13.8:1`**; màu chữ `#f1f5f9` (Dark) đạt tương phản tối thiểu **`13.1:1`** (vượt xa ngưỡng `4.5:1`).
2. **Toàn bộ vùng Chat AI (`#screen-ai`, `#ai-side-panel`, tab `chat` trong `#mx-modal`)**:
   - Khung hội thoại và ô nhập tin nhắn dùng nền `--lg-plate-bg` (`alpha 0.90–0.92`, `backdrop-filter: none !important`), bo góc `20px`.
   - Mọi chữ phụ, nhãn thời gian, ghi chú và `::placeholder` trong vùng chat bắt buộc dùng màu `#475569` ở Light Mode (tương phản **`>= 5.7:1`** trên nền tấm đọc chồng lên `#ffffff`) và `#cbd5e1` / `#94a3b8` ở Dark Mode (tương phản **`>= 5.3:1`** trên nền tấm đọc chồng lên `#000000`).

### 5.3 Hợp Đồng Phân Tầng (`<script id="lg-tier-boot">`), Khúc Xạ SVG (`#lg-refract`), `Canvas-Guard` & Công Tắc `mx-gl`
- **`<script id="lg-tier-boot">`**: Đặt ngay sau script `dark` mode trong `<head>`, đánh giá `html[data-glass="1|2|3"]` và `data-glass-svg="1"` (chỉ Tier 1 trên Chromium) theo đúng 7 điều kiện phần cứng/pin/accessibility trong `PROJECT_CONTEXT.md` mục 4.1. Công khai `window.__lgEvaluate` để gọi lại ngay khi người dùng gạt công tắc `#mx-gl` hoặc `#mx-hc`.
- **SVG tĩnh `#lg-refract`**: Đặt 1 thẻ `<svg width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none" aria-hidden="true">` ngay đầu `<body>` với `<filter id="lg-refract" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="1" seed="7" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>`. Chỉ kích hoạt trên `header.lg-surface` và vỏ modal khi `html[data-glass="1"][data-glass-svg="1"]:not([data-canvas-active="1"])`.
- **`Canvas-Guard` (`html[data-canvas-active="1"]`)**:
  - Một `MutationObserver` nhẹ theo dõi thuộc tính `class` / `style` và sự xuất hiện của `#screen-canvas`, `#screen-melody`, `#mx2-studio`. Hễ bất kỳ 1 trong 3 vùng này hiển thị (`!classList.contains('hidden')` và `offsetParent !== null` hoặc `display !== 'none'`), gán ngay `document.documentElement.setAttribute('data-canvas-active', '1')`; ngược lại gỡ bỏ attribute.
  - Kết hợp bộ chọn CSS dự phòng `:has(#screen-canvas:not(.hidden))`, `:has(#screen-melody:not(.hidden))`, `:has(#mx2-studio:not(.hidden))` để ép toàn bộ `.lg-surface` về `backdrop-filter: none !important; -webkit-backdrop-filter: none !important;` tức thì không trễ 1 khung hình nào.
- **Công tắc `"Giảm hiệu ứng kính"` (`#mx-gl` trong tab Giao diện `V.acc`)**:
  - Thêm dòng công tắc iOS `<label class="flex items-center justify-between gap-3 py-2 text-base"><span>` + `t('Giảm hiệu ứng kính', 'Reduce glass effects')` + `</span><input id="mx-gl" type="checkbox"` + `(a.gl ? ' checked' : '')` + `></label>` cùng định dạng công tắc iOS cho `#mx-hc` và `#mx-rm`.
  - Trong `onInput`, xử lý `id === 'mx-gl'` lưu `a.gl = document.getElementById('mx-gl').checked` vào `mx_a11y`, gọi `applyA11y()` và `window.__lgEvaluate && window.__lgEvaluate()`. Khi bấm `accreset`, reset cả `gl` và gọi `window.__lgEvaluate()`.

---

# PHẦN B — KIẾN TRÚC LAI HƯỚNG C: LÕI ĐỒ HỌA RUST + WEBASSEMBLY (`wasm-core`)

## 6. Kiến Trúc Tích Hợp & Cơ Chế Không Lỗi 404 (`Zero-404 Hybrid Loader`) `[CORE]`

Do ứng dụng chạy tĩnh trên GitHub Pages và môi trường máy dev cục bộ có thể chưa cài sẵn trình biên dịch `cargo`/`rustc`, kiến trúc Hướng C được thiết kế 2 lớp an toàn tuyệt đối:

1. **Mã nguồn Rust chuẩn sản xuất (`wasm-core/`)**:
   - `wasm-core/Cargo.toml`: Cấu hình `crate-type = ["cdylib"]`, `opt-level = 3`, `lto = true`, `panic = "abort"`, `strip = true`, `0` dependency ngoài (tạo file `.wasm` siêu gọn `< 12 KB`).
   - `wasm-core/src/lib.rs`: Viết bằng `#![no_std]` thuần Rust, `0` comment, xuất 5 hàm C-ABI thao tác trực tiếp trên bộ nhớ tuyến tính WebAssembly (`wasm_alloc`, `wasm_reset_heap`, `flood_fill_rgba`, `to_line_art_rgba`, `analyze_canvas_rgba`).
   - `wasm-core/build.ps1` & `.github/workflows/build-wasm.yml`: Script PowerShell và GitHub Actions tự động biên dịch `wasm-core` ra `./mindart_core.wasm` và ghi `window.__MINDART_WASM_BUILT = true;` vào `./wasm_status.js`.
2. **Tệp cờ trạng thái `./wasm_status.js` (chống lỗi 404 Console ở môi trường chưa build)**:
   - Khi chưa chạy `cargo` cục bộ, tệp `./wasm_status.js` mặc định chứa `window.__MINDART_WASM_BUILT = false;`.
   - Trong `index.html`, nạp `<script src="wasm_status.js"></script>` trước cầu nối `window.MindArtWasm`.
   - Nếu `window.__MINDART_WASM_BUILT === true`, `MindArtWasm.init()` gọi `fetch('./mindart_core.wasm')` + `WebAssembly.instantiate`, đặt `html[data-wasm="active"]` và chạy thuật toán Rust tốc độ cao.
   - Nếu `window.__MINDART_WASM_BUILT !== true` (hoặc trình duyệt tắt WASM / lỗi mạng), `MindArtWasm` **không gọi `fetch` tới file chưa tồn tại** (nhờ đó giữ `0` lỗi 404 trên DevTools Console, vượt qua tuyệt đối cổng QA `LG-12`), đặt `html[data-wasm="fallback"]` và dùng ngay hàm JS dự phòng tương đương 100% đầu ra!

---

## 7. Đặc Tả Mã Nguồn Rust (`wasm-core/`) `[CORE]`

### 7.1 Tệp `wasm-core/Cargo.toml`
```toml
[package]
name = "mindart_core"
version = "1.0.0"
edition = "2021"

[lib]
crate-type = ["cdylib"]

[profile.release]
opt-level = 3
lto = true
codegen-units = 1
panic = "abort"
strip = true
```

### 7.2 Tệp `wasm-core/src/lib.rs` (0 comment, `#![no_std]`, không cảnh báo compiler)
Xuất đầy đủ bộ cấp phát bump-arena tái sử dụng trang nhớ (không rò rỉ bộ nhớ qua nhiều lần vẽ) và 3 thuật toán cốt lõi khớp chính xác đặc tả toán học của MindArt:

```rust
#![no_std]

use core::cell::UnsafeCell;

#[panic_handler]
fn panic(_info: &core::panic::PanicInfo) -> ! {
    core::arch::wasm32::unreachable()
}

struct HeapState {
    base: UnsafeCell<usize>,
    head: UnsafeCell<usize>,
}

unsafe impl Sync for HeapState {}

static HEAP: HeapState = HeapState {
    base: UnsafeCell::new(0),
    head: UnsafeCell::new(0),
};

#[inline]
unsafe fn ensure_base() -> usize {
    let b = *HEAP.base.get();
    if b == 0 {
        let init = core::arch::wasm32::memory_size(0) * 65536;
        let aligned = if init < 65536 { 65536 } else { init };
        *HEAP.base.get() = aligned;
        *HEAP.head.get() = aligned;
        aligned
    } else {
        b
    }
}

#[no_mangle]
pub unsafe extern "C" fn wasm_reset_heap() {
    let b = ensure_base();
    *HEAP.head.get() = b;
}

#[no_mangle]
pub unsafe extern "C" fn wasm_alloc(size: usize) -> *mut u8 {
    let _ = ensure_base();
    let cur = (*HEAP.head.get() + 7) & !7;
    let next = match cur.checked_add(size) {
        Some(v) => v,
        None => return core::ptr::null_mut(),
    };
    let cap = core::arch::wasm32::memory_size(0) * 65536;
    if next > cap {
        let need_bytes = next - cap;
        let pages = (need_bytes + 65535) / 65536;
        if core::arch::wasm32::memory_grow(0, pages) == usize::MAX {
            return core::ptr::null_mut();
        }
    }
    *HEAP.head.get() = next;
    cur as *mut u8
}

#[inline]
fn color_match(r1: u8, g1: u8, b1: u8, r2: u8, g2: u8, b2: u8, tol: i32) -> bool {
    (r1 as i32 - r2 as i32).abs() < tol
        && (g1 as i32 - g2 as i32).abs() < tol
        && (b1 as i32 - b2 as i32).abs() < tol
}

#[no_mangle]
pub unsafe extern "C" fn flood_fill_rgba(
    px_ptr: *mut u8,
    width: u32,
    height: u32,
    start_x: u32,
    start_y: u32,
    fill_r: u8,
    fill_g: u8,
    fill_b: u8,
    tol: u8,
    stack_ptr: *mut u32,
    stack_cap: usize,
) -> u32 {
    let w = width as usize;
    let h = height as usize;
    let sx = start_x as usize;
    let sy = start_y as usize;
    if w == 0 || h == 0 || sx >= w || sy >= h || stack_cap == 0 {
        return 0;
    }
    let px = core::slice::from_raw_parts_mut(px_ptr, w * h * 4);
    let stack = core::slice::from_raw_parts_mut(stack_ptr, stack_cap);
    let s0 = (sy * w + sx) * 4;
    let sr = px[s0];
    let sg = px[s0 + 1];
    let sb = px[s0 + 2];
    let tolerance = tol as i32;

    if color_match(sr, sg, sb, fill_r, fill_g, fill_b, tolerance) {
        return 0;
    }

    let mut sp: usize = 0;
    stack[sp] = (sy * w + sx) as u32;
    sp += 1;
    let mut filled: u32 = 0;

    while sp > 0 {
        sp -= 1;
        let idx = stack[sp] as usize;
        let y = idx / w;
        let mut lx = idx % w;
        let p_check = idx * 4;
        if !color_match(px[p_check], px[p_check + 1], px[p_check + 2], sr, sg, sb, tolerance) {
            continue;
        }
        while lx > 0 {
            let prev = (y * w + (lx - 1)) * 4;
            if !color_match(px[prev], px[prev + 1], px[prev + 2], sr, sg, sb, tolerance) {
                break;
            }
            lx -= 1;
        }
        let mut rx = idx % w;
        while rx + 1 < w {
            let nxt = (y * w + (rx + 1)) * 4;
            if !color_match(px[nxt], px[nxt + 1], px[nxt + 2], sr, sg, sb, tolerance) {
                break;
            }
            rx += 1;
        }

        let mut span_up = false;
        let mut span_dn = false;
        let mut x = lx;
        while x <= rx {
            let p = (y * w + x) * 4;
            px[p] = fill_r;
            px[p + 1] = fill_g;
            px[p + 2] = fill_b;
            px[p + 3] = 255;
            filled += 1;

            if y > 0 {
                let up = ((y - 1) * w + x) * 4;
                let m_up = color_match(px[up], px[up + 1], px[up + 2], sr, sg, sb, tolerance);
                if !span_up && m_up && sp < stack_cap {
                    stack[sp] = ((y - 1) * w + x) as u32;
                    sp += 1;
                    span_up = true;
                } else if span_up && !m_up {
                    span_up = false;
                }
            }
            if y + 1 < h {
                let dn = ((y + 1) * w + x) * 4;
                let m_dn = color_match(px[dn], px[dn + 1], px[dn + 2], sr, sg, sb, tolerance);
                if !span_dn && m_dn && sp < stack_cap {
                    stack[sp] = ((y + 1) * w + x) as u32;
                    sp += 1;
                    span_dn = true;
                } else if span_dn && !m_dn {
                    span_dn = false;
                }
            }
            x += 1;
        }
    }
    filled
}

#[no_mangle]
pub unsafe extern "C" fn to_line_art_rgba(
    px_ptr: *mut u8,
    gray_ptr: *mut f32,
    integ_ptr: *mut f64,
    dark_ptr: *mut u8,
    tmp_ptr: *mut u8,
    width: u32,
    height: u32,
) {
    let w = width as usize;
    let h = height as usize;
    if w == 0 || h == 0 {
        return;
    }
    let n = w * h;
    let iw = w + 1;
    let px = core::slice::from_raw_parts_mut(px_ptr, n * 4);
    let g = core::slice::from_raw_parts_mut(gray_ptr, n);
    let integ = core::slice::from_raw_parts_mut(integ_ptr, iw * (h + 1));
    let dark = core::slice::from_raw_parts_mut(dark_ptr, n);
    let tmp = core::slice::from_raw_parts_mut(tmp_ptr, n);

    let mut i = 0;
    while i < n {
        let p = i * 4;
        g[i] = 0.299 * (px[p] as f32) + 0.587 * (px[p + 1] as f32) + 0.114 * (px[p + 2] as f32);
        i += 1;
    }

    let mut x = 0;
    while x <= w {
        integ[x] = 0.0;
        x += 1;
    }
    let mut y = 0;
    while y < h {
        integ[(y + 1) * iw] = 0.0;
        let mut row: f64 = 0.0;
        let mut xx = 0;
        while xx < w {
            row += g[y * w + xx] as f64;
            integ[(y + 1) * iw + xx + 1] = integ[y * iw + xx + 1] + row;
            xx += 1;
        }
        y += 1;
    }

    let min_wh = if w < h { w } else { h };
    let r_calc = ((min_wh as f32) / 40.0 + 0.5) as usize;
    let rad = if r_calc < 6 { 6 } else { r_calc };

    y = 0;
    while y < h {
        let y0 = if y > rad { y - rad } else { 0 };
        let y1 = if y + rad + 1 < h { y + rad + 1 } else { h };
        let mut xx = 0;
        while xx < w {
            let x0 = if xx > rad { xx - rad } else { 0 };
            let x1 = if xx + rad + 1 < w { xx + rad + 1 } else { w };
            let area = ((x1 - x0) * (y1 - y0)) as f64;
            let sum = integ[y1 * iw + x1] - integ[y0 * iw + x1] - integ[y1 * iw + x0] + integ[y0 * iw + x0];
            let mean = (sum / area) as f32;
            dark[y * w + xx] = if g[y * w + xx] < mean * 0.9 - 2.0 { 1 } else { 0 };
            xx += 1;
        }
        y += 1;
    }

    let max_wh = if w > h { w } else { h };
    let g_calc = ((max_wh as f32) / 900.0 + 0.5) as usize;
    let grow = if g_calc < 1 { 1 } else { g_calc };

    let mut k = 0;
    while k < grow {
        let mut yy = 0;
        while yy < h {
            let mut xx = 0;
            while xx < w {
                let idx = yy * w + xx;
                let on = dark[idx] != 0
                    || (xx > 0 && dark[idx - 1] != 0)
                    || (xx + 1 < w && dark[idx + 1] != 0)
                    || (yy > 0 && dark[idx - w] != 0)
                    || (yy + 1 < h && dark[idx + w] != 0);
                tmp[idx] = if on { 1 } else { 0 };
                xx += 1;
            }
            yy += 1;
        }
        dark.copy_from_slice(tmp);
        k += 1;
    }

    let at = |xx: isize, yy: isize, buf: &[u8]| -> u32 {
        let cx = if xx < 0 { 0 } else if (xx as usize) >= w { w - 1 } else { xx as usize };
        let cy = if yy < 0 { 0 } else if (yy as usize) >= h { h - 1 } else { yy as usize };
        buf[cy * w + cx] as u32
    };

    y = 0;
    while y < h {
        let yy = y as isize;
        let mut xx = 0;
        while xx < w {
            let xi = xx as isize;
            let cov_num = at(xi - 1, yy - 1, dark)
                + at(xi + 1, yy - 1, dark)
                + at(xi - 1, yy + 1, dark)
                + at(xi + 1, yy + 1, dark)
                + 2 * (at(xi, yy - 1, dark) + at(xi - 1, yy, dark) + at(xi + 1, yy, dark) + at(xi, yy + 1, dark))
                + 4 * at(xi, yy, dark);
            let v = (((16 - cov_num) * 255 + 8) / 16) as u8;
            let p = (y * w + xx) * 4;
            px[p] = v;
            px[p + 1] = v;
            px[p + 2] = v;
            px[p + 3] = 255;
            xx += 1;
        }
        y += 1;
    }
}

#[no_mangle]
pub unsafe extern "C" fn analyze_canvas_rgba(px_ptr: *const u8, byte_len: usize, out_ptr: *mut f32) {
    let px = core::slice::from_raw_parts(px_ptr, byte_len);
    let out = core::slice::from_raw_parts_mut(out_ptr, 7);

    let mut total: u32 = 0;
    let mut colored: u32 = 0;
    let mut hue_sum: f64 = 0.0;
    let mut sat_sum: f64 = 0.0;
    let mut buckets = [0u32; 343];

    let step1 = 28usize;
    let mut i = 0usize;
    while i + 3 < byte_len {
        let r = px[i];
        let g = px[i + 1];
        let b = px[i + 2];
        total += 1;
        if !(r > 235 && g > 235 && b > 235) {
            colored += 1;
            let br = ((r as usize) + 20) / 40;
            let bg = ((g as usize) + 20) / 40;
            let bb = ((b as usize) + 20) / 40;
            buckets[br * 49 + bg * 7 + bb] += 1;

            let rn = (r as f64) / 255.0;
            let gn = (g as f64) / 255.0;
            let bn = (b as f64) / 255.0;
            let mx = rn.max(gn).max(bn);
            let mn = rn.min(gn).min(bn);
            let d = mx - mn;
            let l = (mx + mn) * 0.5;
            let mut h = 0.0;
            let mut s = 0.0;
            if d > 1e-6 {
                s = if l > 0.5 { d / (2.0 - mx - mn) } else { d / (mx + mn) };
                if (mx - rn).abs() < 1e-9 {
                    h = (gn - bn) / d + (if gn < bn { 6.0 } else { 0.0 });
                } else if (mx - gn).abs() < 1e-9 {
                    h = (bn - rn) / d + 2.0;
                } else {
                    h = (rn - gn) / d + 4.0;
                }
                h *= 60.0;
            }
            hue_sum += h;
            sat_sum += s;
        }
        i += step1;
    }

    let coverage = if total > 0 { ((colored as f32) / (total as f32)) * 100.0 } else { 0.0 };
    let thresh_f = (colored as f32) * 0.02;
    let thresh = if thresh_f < 1.0 { 1 } else { (thresh_f + 0.9999) as u32 };
    let mut variety: u32 = 0;
    let mut k = 0usize;
    while k < 343 {
        if buckets[k] >= thresh {
            variety += 1;
        }
        k += 1;
    }

    let mut sp_cool: u32 = 0;
    let mut sp_warm: u32 = 0;
    let mut sp_neu: u32 = 0;
    let mut sp_tot: u32 = 0;
    let step2 = 64usize;
    i = 0;
    while i + 3 < byte_len {
        let r = px[i];
        let g = px[i + 1];
        let b = px[i + 2];
        let a = px[i + 3];
        if a >= 20
            && !(r > 240 && g > 240 && b > 240)
            && !((r as i32 - g as i32).abs() < 12 && (g as i32 - b as i32).abs() < 12 && r < 80)
        {
            sp_tot += 1;
            let rn = (r as f32) / 255.0;
            let gn = (g as f32) / 255.0;
            let bn = (b as f32) / 255.0;
            let mx = rn.max(gn).max(bn);
            let mn = rn.min(gn).min(bn);
            let d = mx - mn;
            let s = if mx == 0.0 { 0.0 } else { d / mx };
            if s <= 0.2 {
                sp_neu += 1;
            } else {
                let mut hue_f = if (mx - rn).abs() < 1e-6 {
                    ((gn - bn) / d) % 6.0
                } else if (mx - gn).abs() < 1e-6 {
                    (bn - rn) / d + 2.0
                } else {
                    (rn - gn) / d + 4.0
                };
                hue_f *= 60.0;
                if hue_f < 0.0 {
                    hue_f += 360.0;
                }
                let hue = (hue_f + 0.5) as i32;
                if hue >= 85 && hue <= 265 {
                    sp_cool += 1;
                } else if hue < 85 || hue > 315 {
                    sp_warm += 1;
                } else {
                    sp_neu += 1;
                }
            }
        }
        i += step2;
    }

    let p_cool = if sp_tot > 0 { (((sp_cool as f32) / (sp_tot as f32)) * 100.0 + 0.5) as i32 } else { 0 };
    let p_warm = if sp_tot > 0 { (((sp_warm as f32) / (sp_tot as f32)) * 100.0 + 0.5) as i32 } else { 0 };
    let p_neu = if sp_tot > 0 { (100 - p_cool - p_warm).max(0) } else { 0 };

    out[0] = coverage;
    out[1] = variety as f32;
    out[2] = if colored > 0 { (hue_sum / (colored as f64)) as f32 } else { 0.0 };
    out[3] = if colored > 0 { (sat_sum / (colored as f64)) as f32 } else { 0.0 };
    out[4] = p_cool as f32;
    out[5] = p_warm as f32;
    out[6] = p_neu as f32;
}
```

### 7.3 Tệp `wasm_status.js`, `wasm-core/build.ps1` & `.github/workflows/build-wasm.yml`
- **`wasm_status.js`** (tại thư mục gốc `d:\Test\wasm_status.js`, 0 comment):
  ```javascript
  window.__MINDART_WASM_BUILT = false;
  ```
- **`wasm-core/build.ps1`**: Kiểm tra nếu máy có `cargo` thì chạy `cargo build --manifest-path wasm-core/Cargo.toml --target wasm32-unknown-unknown --release`, copy file `.wasm` ra `./mindart_core.wasm` và ghi `window.__MINDART_WASM_BUILT = true;` vào `./wasm_status.js`.
- **`.github/workflows/build-wasm.yml`**: Tự động cài Rust stable + target `wasm32-unknown-unknown` trên GitHub Actions khi push lên nhánh chính, biên dịch `mindart_core.wasm`, bật `window.__MINDART_WASM_BUILT = true;` và triển khai lên GitHub Pages.

---

## 8. Cầu Nối JavaScript `window.MindArtWasm` & Tích Hợp `index.html`, `sw.js` `[STANDARD]`

### 8.1 Tích hợp `window.MindArtWasm` trong `index.html`
1. Nhúng `<script src="wasm_status.js"></script>` trong `<head>` hoặc trước script chính.
2. Khởi tạo đối tượng `window.MindArtWasm`:
   - Thuộc tính `ready: false`, `exports: null`.
   - Hàm `init()`:
     - Nếu `!window.__MINDART_WASM_BUILT || typeof WebAssembly !== 'object'` -> đặt `document.documentElement.dataset.wasm = 'fallback'` và thoát sạch (`0` network request lỗi).
     - Nếu `window.__MINDART_WASM_BUILT === true` -> gọi `fetch('./mindart_core.wasm')`, khởi tạo `WebAssembly.instantiate(bytes, {})`, lưu `instance.exports`, đặt `ready = true` và `document.documentElement.dataset.wasm = 'active'`; nếu lỗi mạng bất ngờ thì rơi êm về `'fallback'`.
   - 3 phương thức tăng tốc có `try/catch` tự động rơi về hàm JS gốc nếu `ready === false` hoặc cấp phát bộ nhớ thất bại:
     - `MindArtWasm.floodFill(imgData, width, height, startX, startY, fillColor)`: gọi `wasm_reset_heap()`, cấp phát `pxPtr = wasm_alloc(byteLen)` và `stackPtr = wasm_alloc(width * height * 4)`, chép `imgData.data` vào `new Uint8Array(memory.buffer, pxPtr, byteLen)`, gọi `flood_fill_rgba(...)`, nếu trả về `> 0` thì chép ngược về `imgData.data` và trả `true`.
     - `MindArtWasm.toLineArtBuffer(imgData, width, height)`: gọi `wasm_reset_heap()`, cấp phát `pxPtr`, `grayPtr`, `integPtr`, `darkPtr`, `tmpPtr`, gọi `to_line_art_rgba(...)` và chép kết quả về `imgData.data`.
     - `MindArtWasm.analyzeCanvas(imgData)`: gọi `wasm_reset_heap()`, cấp phát `pxPtr` + `outPtr = wasm_alloc(28)`, gọi `analyze_canvas_rgba(pxPtr, byteLen, outPtr)`, đọc `Float32Array(memory.buffer, outPtr, 7)` trả về `{ coverage, variety, avgHue, avgSat, coolPct, warmPct, neutralPct }`.
3. Nối vào 4 điểm gọi hiện có trong `index.html`:
   - `floodFill(startX, startY, fillColor)` (dòng ~1930): ưu tiên `window.MindArtWasm && window.MindArtWasm.ready`, nếu chưa sẵn sàng thì chạy vòng lặp JS hiện có.
   - `analyzeCanvasPixels()` (dòng ~2069) & `renderColorSpectrum(stats)` (dòng ~2161): nếu `MindArtWasm.ready`, gọi 1 lần `MindArtWasm.analyzeCanvas(imgData)` dùng chung cho cả thống kê phong cách hội họa lẫn thanh phổ màu.
   - `toLineArt(img)` (dòng ~3152): sau `x.getImageData(0, 0, w, h)`, nếu `MindArtWasm.ready` thì xử lý buffer qua `MindArtWasm.toLineArtBuffer(d, w, h)` rồi `x.putImageData(d, 0, 0)`; ngược lại chạy nhánh JS hiện có.

### 8.2 Cập nhật Service Worker (`sw.js`)
- Tăng `CACHE` lên phiên bản kế tiếp (`'mindart-v87'`) mỗi khi cập nhật `index.html`.
- Giữ `'./wasm_status.js'`, `'./bg-calm-dark.jpg'`, `'./bg-calm-light.jpg'` trong mảng `CORE`.
- **Không** đưa `'./mindart_core.wasm'` vào mảng `CORE` cứng để `c.addAll(CORE)` không bao giờ lỗi trên máy chưa chạy `cargo`; tệp `./mindart_core.wasm` sẽ được nhánh runtime `caches.open(CACHE)` trong sự kiện `fetch` tự động lưu cache ngay lần nạp đầu tiên khi `window.__MINDART_WASM_BUILT === true`.

---

# PHẦN C — ĐẶC TẢ TÍNH NĂNG HÌNH NỀN KHÔNG GIAN AN TOÀN CÁ NHÂN (CUSTOM WALLPAPER CHO LIQUID GLASS)

## 10. Kiến Trúc Lưu Trữ, Nén Ảnh & Cân Bằng Tương Phản Tự Động `[CORE]` + `[STANDARD]`

Cho phép người dùng cá nhân hóa không gian thư giãn bằng ảnh riêng từ thiết bị, tận dụng tối đa khả năng tán sắc của mặt kính **Apple iOS Liquid Glass** mà vẫn đảm bảo 100% quyền riêng tư cục bộ, không đầy `localStorage`, không giảm độ đọc chữ và không làm nhiễu vùng vẽ.

### 10.1 Lưu Trữ Cục Bộ Bằng `IndexedDB` (`0 byte` ảnh trong `localStorage`) `[CORE]`
1. **Cơ sở dữ liệu `IndexedDB`**:
   - Tên DB: `'mindart_custom_bg_db'`, version `1`.
   - Object Store: `'wallpapers'` (key cố định: `'active_bg'`).
   - Cấu trúc bản ghi lưu:
     ```javascript
     {
       blob: Blob,
       lum: Number,
       highLum: Boolean,
       lowLum: Boolean,
       width: Number,
       height: Number,
       updatedAt: Number
     }
     ```
   - Lý do bắt buộc dùng `IndexedDB` thay vì `localStorage` hay `Cache Storage`: không bị giới hạn trần `5 MB` của `localStorage`, hoạt động trên mọi môi trường (kể cả `http://` LAN hoặc `file://` nơi `window.caches` có thể không khả dụng), và không bị xóa khi nâng cấp phiên bản `CACHE` trong `sw.js`.
2. **Metadata siêu nhẹ trong `localStorage`**:
   - Key: `'mindart_bg_meta'` (`< 80 bytes`), giá trị mặc định: `{ mode: 'default', lum: 60, dim: 0 }`.
   - `mode`: `'default'` (dùng cặp nền lụa 3D `bg-calm-dark.jpg` / `bg-calm-light.jpg`) hoặc `'custom'` (dùng ảnh cá nhân từ `IndexedDB`).
   - `dim`: số nguyên `0..60` (bước nhảy `5`, mặc định `0`), biểu thị độ dịu lớp phủ nền do người dùng tùy chỉnh thêm.
3. **Quản lý vòng đời bộ nhớ (`URL.revokeObjectURL`)**:
   - Giữ biến toàn cục nội bộ `activeBgUrl = ''`. Trước mỗi lần gán `URL.createObjectURL(blob)` mới hoặc khi người dùng xóa ảnh / bấm `Về mặc định`, bắt buộc gọi `URL.revokeObjectURL(activeBgUrl)` để tránh rò rỉ RAM.

### 10.2 Quy Trình Kiểm Tra, Thu Phóng Nén HD & Đo Độ Sáng (`Luminance`) `[CORE]`
Khi người dùng chọn tệp từ `<input id="mx-bg-file" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" class="hidden">`:
1. **Kiểm tra đầu vào an toàn**:
   - Nếu không có tệp: thoát êm.
   - Nếu `!file.type || file.type.indexOf('image/') !== 0`: báo lỗi song ngữ `"Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WebP)."` / `"Please choose a valid image file (JPG, PNG, WebP)."` và thoát.
   - Nếu `file.size > 25 * 1024 * 1024` (`25 MB`): báo lỗi `"Ảnh quá lớn (tối đa 25 MB). Bạn hãy chọn ảnh nhẹ hơn nhé."` / `"Image is too large (max 25 MB). Please pick a smaller photo."` và thoát.
2. **Thu phóng & nén trên `<canvas>` ẩn**:
   - Giải mã ảnh qua `new Image()` với `URL.createObjectURL(file)` (thu hồi URL tạm ngay trong cả `onload` lẫn `onerror`).
   - Tính tỷ lệ thu gọn bảo toàn khung hình:
     `scale = Math.min(1, 1920 / img.naturalWidth, 1080 / img.naturalHeight)`
     `w = Math.max(1, Math.round(img.naturalWidth * scale))`
     `h = Math.max(1, Math.round(img.naturalHeight * scale))`
   - Vẽ ảnh lên `<canvas>` kích thước `w × h` (`imageSmoothingEnabled = true`, `imageSmoothingQuality = 'high'`).
   - Xuất `Blob` ưu tiên định dạng `'image/webp'` (`quality = 0.82`); nếu trình duyệt trả `null` hoặc `blob.type !== 'image/webp'` thì xuất fallback `'image/jpeg'` (`quality = 0.84`). Dung lượng sau nén trung bình chỉ `80 KB – 180 KB`.
3. **Đo độ sáng cảm nhận Rec.709 (`Perceptual Luminance`) trong `< 1ms`**:
   - Vẽ ảnh thu nhỏ lên `<canvas>` mẫu `64 × 36`, đọc `getImageData(0, 0, 64, 36).data`.
   - Tính độ sáng trung bình `lum` (`0..255`):
     `L = 0.2126 * R + 0.7152 * G + 0.0722 * B`
   - Ghi nhận thêm cờ cực trị: `highLum = (lum > 165)` (ảnh rất sáng/trắng) và `lowLum = (lum < 85)` (ảnh rất tối/đen).

### 10.3 Thuật Toán Màng Cân Bằng Tương Phản Tự Động (`Adaptive Scrim`) `[CORE]`
Để chữ trên mặt kính luôn đạt chuẩn **WCAG AA (`>= 4.5:1`)** bất chấp người dùng tải ảnh trắng tinh ở Dark Mode hay ảnh đen kịt ở Light Mode:

1. **Hàm `syncCustomBgScrim()`** chạy mỗi khi: (a) khởi động trang có `mode === 'custom'`, (b) tải ảnh mới xong, (c) kéo thanh trượt `#mx-bg-dim`, hoặc (d) bấm nút đổi Sáng/Tối `#btn-theme-toggle`:
   - Đặt thuộc tính trên `<html>` (`document.documentElement`):
     - `data-user-bg="1"` khi `mode === 'custom'` và đã có `activeBgUrl`; xóa `data-user-bg` khi ở `'default'`.
     - `data-user-bg-bright="1"` nếu `lum > 165` (ngược lại xóa); `data-user-bg-dark="1"` nếu `lum < 85` (ngược lại xóa).
   - Tính lớp phủ `--lg-user-scrim` theo chế độ màu hiện tại:
     - **Ở Dark Mode (`html.dark`)**:
       - `autoAlpha = 0.18 + Math.max(0, (lum - 95) / 160) * 0.46` *(dao động từ `0.18` với ảnh tối đến `0.64` với ảnh trắng `#ffffff`)*.
       - `userBoost = (dim / 100) * 0.40`.
       - `a = Math.min(0.80, +(autoAlpha + userBoost).toFixed(3))`, `aEdge = Math.min(0.86, +(a + 0.06).toFixed(3))`.
       - Gán `--lg-user-scrim: linear-gradient(180deg, rgba(6, 14, 20, aEdge) 0%, rgba(6, 14, 20, a) 50%, rgba(6, 14, 20, aEdge) 100%)`.
     - **Ở Light Mode (`html:not(.dark)`)**:
       - `autoAlpha = 0.10 + Math.max(0, (160 - lum) / 160) * 0.46` *(dao động từ `0.10` với ảnh sáng đến `0.56` sương trắng với ảnh đen `#000000`)*.
       - `userBoost = (dim / 100) * 0.40`.
       - `a = Math.min(0.80, +(autoAlpha + userBoost).toFixed(3))`, `aEdge = Math.min(0.86, +(a + 0.06).toFixed(3))`.
       - Gán `--lg-user-scrim: linear-gradient(180deg, rgba(255, 255, 255, aEdge) 0%, rgba(255, 255, 255, a) 50%, rgba(255, 255, 255, aEdge) 100%)`.
   - Gán `--lg-user-bg: url("...")` trỏ tới `activeBgUrl`.

2. **Quy tắc CSS trong `<style id="liquid-glass">`**:
   ```css
   html[data-glass="1"][data-user-bg="1"]:not(.dark):not([data-canvas-active="1"]):not([data-hc="1"]) body,
   html[data-glass="2"][data-user-bg="1"]:not(.dark):not([data-canvas-active="1"]):not([data-hc="1"]) body,
   html.dark[data-glass="1"][data-user-bg="1"]:not([data-canvas-active="1"]):not([data-hc="1"]) body,
   html.dark[data-glass="2"][data-user-bg="1"]:not([data-canvas-active="1"]):not([data-hc="1"]) body {
     background-image: var(--lg-user-scrim), var(--lg-user-bg) !important;
     background-size: cover !important;
     background-position: center center !important;
     background-repeat: no-repeat !important;
   }
   html.dark[data-glass="1"][data-user-bg="1"][data-user-bg-bright="1"] {
     --lg-bg-section: rgba(12, 22, 30, 0.42);
     --lg-bg-bar: rgba(10, 18, 26, 0.38);
     --lg-inner-bg: rgba(12, 22, 30, 0.34);
   }
   html.dark[data-glass="2"][data-user-bg="1"][data-user-bg-bright="1"] {
     --lg-bg-section: rgba(12, 22, 30, 0.50);
     --lg-bg-bar: rgba(10, 18, 26, 0.46);
     --lg-inner-bg: rgba(12, 22, 30, 0.38);
   }
   html:not(.dark)[data-glass="1"][data-user-bg="1"][data-user-bg-dark="1"],
   html:not(.dark)[data-glass="2"][data-user-bg="1"][data-user-bg-dark="1"] {
     --lg-bg-section: rgba(255, 255, 255, 0.66);
     --lg-bg-bar: rgba(255, 255, 255, 0.62);
     --lg-inner-bg: rgba(255, 255, 255, 0.64);
   }
   ```
   - **Cách ly tuyệt đối vùng vẽ (`Canvas-Guard`) & Tier 3**: Khi `data-canvas-active="1"`, `data-glass="3"`, `data-hc="1"` hoặc `@media (prefers-reduced-transparency: reduce)`, quy tắc `background-image: none !important` hiện có tự động ẩn hoàn toàn hình nền cá nhân để bảo vệ cảm nhận màu sắc khi vẽ và tiết kiệm tài nguyên trên máy yếu.

---

## 11. Thiết Kế Giao Diện Chọn Hình Nền Chuẩn iOS & Lối Tắt Menu `[STANDARD]`

### 11.1 Khu vực `"Không gian nền"` trong `#mx-modal` → Tab `Giao diện` (`V.acc`, dòng ~5279)
Đặt ngay đầu hàm `V.acc()` (phía trên phần `Cỡ chữ`), trình bày dạng thẻ con `.rounded-xl` chuẩn iOS:
1. **Tiêu đề & Phụ đề riêng tư**:
   - Tiêu đề: `t('Không gian hình nền', 'Ambient wallpaper')`
   - Ghi chú nhỏ (`text-xs opacity-75`): `t('Chọn ảnh mang lại cảm giác bình yên cho riêng bạn. Ảnh chỉ lưu trên máy bạn và tự ẩn khi vào phòng vẽ.', 'Choose a photo that brings you peace. Stored only on your device and auto-hidden while drawing.')`
2. **Hai ô chọn trực quan (`grid grid-cols-1 sm:grid-cols-2 gap-2.5`)**:
   - **Ô 1 — Mặc định (`data-act="bg:default"`, `id="mx-bg-opt-default"`)**:
     - Hiển thị ô xem trước nhỏ hình chữ nhật bo góc (`44×30px`, gradient ngọc bích dịu) + nhãn `t('Lụa 3D dịu mắt (Mặc định)', 'Calm 3D silk (Default)')`.
     - Khi `mode !== 'custom'`, tô viền sáng trạng thái đang chọn.
   - **Ô 2 — Tải ảnh cá nhân (`data-act="bg:upload"`, `id="mx-bg-opt-upload"`)**:
     - Nếu đã có `activeBgUrl`: hiển thị ảnh thu nhỏ (`44×30px`, `object-cover rounded-lg`) + nhãn `t('Đổi ảnh khác...', 'Change photo...')`.
     - Nếu chưa có ảnh riêng: hiển thị icon khung ảnh SVG + nhãn `t('Tải ảnh từ máy lên...', 'Upload your photo...')`.
     - Kèm `<input id="mx-bg-file" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" class="hidden">` đặt ngay trong khối để bấm `data-act="bg:upload"` sẽ gọi `document.getElementById('mx-bg-file').click()`.
3. **Thanh trượt `"Độ dịu lớp phủ nền"` & Nút xóa nhanh (chỉ hiển thị khi đã có ảnh riêng — `hasCustomBg`)**:
   - Thanh trượt `<input id="mx-bg-dim" type="range" min="0" max="60" step="5" value="' + dim + '" class="w-full">` kèm nhãn `t('Độ dịu lớp phủ nền', 'Background calm veil')` và phần trăm `dim + '%'`.
   - Nút gọn `data-act="bg:clear"` (`id="mx-bg-clear"`): `t('Xóa ảnh riêng', 'Remove custom photo')`.
4. **Đồng bộ nút `Về mặc định` (`data-act="accreset"`)**:
   - Khi người dùng bấm `Về mặc định` trong tab `Giao diện`, ngoài việc xóa `mx_a11y`, đồng thời xóa ảnh riêng trong `IndexedDB`, thu hồi `activeBgUrl`, đặt lại `mindart_bg_meta` về `{ mode: 'default', lum: 60, dim: 0 }` và cập nhật giao diện ngay lập tức.

### 11.2 Lối tắt mở nhanh từ Menu `☰` (`#calm-menu-panel`)
- Tạo thêm 1 nút biểu tượng trên `header > div:last-child` (`id="btn-open-bg"`, `title="Hình nền & Giao diện"` / `"Wallpaper & Appearance"`, icon SVG bức ảnh tối giản `viewBox="0 0 24 24"`) để hệ thống `#calm-menu-panel` tự động thu nhận (`adopt`) thành 1 dòng menu chính thức (xếp hạng `rankRow` ngay cạnh `Tính năng` `#mx-open`), khi bấm gọi trực tiếp mở `#mx-modal` tại tab `'acc'` (`window.__mxOpenTab && window.__mxOpenTab('acc')` hoặc công khai hàm `window.__openMxModal('acc')` từ IIFE của `#mx-modal`).

### 11.3 Bảng Chuỗi Song Ngữ VI / EN Bắt Buộc Đồng Bộ
| Ngữ cảnh | Tiếng Việt (`vi`) | Tiếng Anh (`en`) |
|---|---|---|
| Lối tắt menu `☰` | `Hình nền & Giao diện` | `Wallpaper & Appearance` |
| Tiêu đề mục trong tab Giao diện | `Không gian hình nền` | `Ambient wallpaper` |
| Ghi chú quyền riêng tư | `Chọn ảnh mang lại cảm giác bình yên cho riêng bạn. Ảnh chỉ lưu trên máy bạn và tự ẩn khi vào phòng vẽ.` | `Choose a photo that brings you peace. Stored only on your device and auto-hidden while drawing.` |
| Ô mặc định | `Lụa 3D dịu mắt (Mặc định)` | `Calm 3D silk (Default)` |
| Ô tải ảnh (chưa có ảnh) | `Tải ảnh từ máy lên...` | `Upload your photo...` |
| Ô tải ảnh (đã có ảnh) | `Đổi ảnh khác...` | `Change photo...` |
| Nhãn thanh trượt phủ dịu | `Độ dịu lớp phủ nền` | `Background calm veil` |
| Nút xóa ảnh riêng | `Xóa ảnh riêng` | `Remove custom photo` |
| Thông báo tải thành công | `Đã áp dụng hình nền cá nhân.` | `Custom wallpaper applied.` |
| Thông báo lỗi định dạng | `Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WebP).` | `Please choose a valid image file (JPG, PNG, WebP).` |
| Thông báo lỗi dung lượng | `Ảnh quá lớn (tối đa 25 MB). Bạn hãy chọn ảnh nhẹ hơn nhé.` | `Image is too large (max 25 MB). Please pick a smaller photo.` |

---

## 12. Ma Trận Kiểm Thử Nghiệm Thu Cho Hydrogen (`LG-01` → `LG-13`, `WASM-01` → `WASM-03`, `BG-01` → `BG-06`)

- **LG-01 → LG-13 & WASM-01 → WASM-03**: Giữ nguyên toàn bộ tiêu chuẩn PASS cổng phát hành (lưu ý `CACHE = 'mindart-v87'`, `0` comment, `0` emoji thừa, `-webkit-backdrop-filter` đối xứng 1:1 với `backdrop-filter`).
- **BG-01 (Tải lên, nén & lưu `IndexedDB`)**: Tải ảnh PNG/JPG lớn (`e.g. 2400×1600`) -> tự động thu phóng về `<= 1920×1080`, lưu `Blob` trong `IndexedDB` (`mindart_custom_bg_db`), `localStorage` không phình dung lượng (`mindart_bg_meta < 120 bytes`), tải lại trang (`F5`) vẫn giữ nguyên hình nền cá nhân.
- **BG-02 (Cân bằng tương phản cực trị WCAG AA `>= 4.5:1`)**:
  - Thử tải **ảnh trắng tinh `#ffffff`** khi đang ở **Dark Mode**: `data-user-bg-bright="1"` kích hoạt, chữ trên `#screen-welcome`, `#screen-dass-result`, `#screen-dass21` và `#screen-ai` đều đạt tương phản `>= 4.5:1`.
  - Thử tải **ảnh đen kịt `#000000`** khi đang ở **Light Mode**: `data-user-bg-dark="1"` kích hoạt, chữ tối trên thẻ kính vẫn đạt tương phản `>= 4.5:1`.
- **BG-03 (Thanh trượt độ dịu & Chuyển đổi Sáng/Tối)**: Kéo `#mx-bg-dim` từ `0%` → `60%` làm dịu nền tức thì; bấm `#btn-theme-toggle` đổi Sáng/Tối tự động tính lại `--lg-user-scrim` phù hợp.
- **BG-04 (`Canvas-Guard` & Tier 3)**: Khi đang dùng hình nền cá nhân mà vào bất kỳ màn vẽ nào (`#screen-canvas`, `#screen-melody`, `#mx2-studio`) hoặc bật `#mx-gl` (`Giảm hiệu ứng kính`), hình nền cá nhân tự động ẩn về nền phẳng trung tính; thoát màn vẽ / tắt `#mx-gl` thì hình nền cá nhân hiện lại ngay.
- **BG-05 (Xóa ảnh, Reset & Không rò rỉ bộ nhớ)**: Bấm `Xóa ảnh riêng` hoặc `Về mặc định` (`accreset`) xóa sạch bản ghi trong `IndexedDB`, thu hồi `blob:` URL và quay về nền lụa 3D mặc định.
- **BG-06 (Xử lý tệp lỗi & Song ngữ VI/EN)**: Đưa tệp không phải ảnh (`.txt`) hoặc ảnh lỗi không văng `Uncaught Error` ra Console; toàn bộ nhãn trong tab `Giao diện` và lối tắt menu `☰` đổi đúng VI/EN.
