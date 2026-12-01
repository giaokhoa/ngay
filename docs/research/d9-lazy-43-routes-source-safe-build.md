# D9 — Tách module cho đủ 43 tuyến để giảm tải JavaScript ban đầu, không đổi phép chọn ngày

**02/12/2026. Phạm vi: chất lượng vận hành Web, không phải oracle lịch pháp/trạch cát. D9 vẫn PARTIAL.**

## Bối cảnh trên main

Trước thay đổi, `apps/web/src/router.tsx` import tĩnh toàn bộ 38 trang nghiệp vụ cùng với 5 tuyến điều hướng. Build Vite 8.4.0 trên `main` b6e8aa5 có một asset JavaScript đầu vào `index-Cj7glkXR.js` **511,91 kB / gzip 152,28 kB**, cảnh báo chunk lớn hơn 500 kB. Đây là kích thước build do Vite báo, **không phải tốc độ tải, LCP hoặc p95 thực đo**.

## Thay đổi

- Dùng **React Router `route.lazy`** với đường dẫn `import('./pages/...')` tĩnh cho **43/43 tuyến**, giữ nguyên tên đường dẫn từ `DUONG_DAN`. 38 tuyến Q11 legacy tiếp tục đúng một ánh xạ tới 38/73 mục có vertical; 35 mục source-only không được tạo route mới.
- Các tuyến `/`, `/lich`, `/lich/:date`, `/tra-cuu` dùng đúng `TrangLichCongKhai`/`TrangTraCuu` cũ nhưng tải cùng module `public-calendar-page` khi cần.
- Tuyến `/chon-ngay` chuyển JSX wrapper hiện hữu sang `pages/chon-ngay-page.tsx`: `TrangChonNgayChuyenTiep` vẫn bao `TrangChu`. Không thêm DB/API, ngày sinh, engine thứ hai, hay quyền xác nhận Nghi/Kị.
- Cập nhật kiểm tra AST **router thật**: đếm đủ 43 route, khóa 73 Q11 IDs và 38 vertical source links, đọc và kiểm **mỗi file TSX import động thực sự tồn tại với named `export function`**, không cho đường dẫn tính động/traversal, export bịa, đồng nhất route sai hoặc non-async lazy. AST riêng khóa cấu trúc wrapper J1/J2.
- `main.tsx`, các trang nghiệp vụ và API contracts giữ nguyên.

## Kiểm build trước và sau

| Chỉ số build Web production | Trước: main b6e8aa5 |                          Sau: tách 43 route |
| --------------------------- | ------------------: | ------------------------------------------: |
| Asset index khởi tạo        |           511,91 kB |                               **329,34 kB** |
| Gzip asset index            |           152,28 kB |                               **103,55 kB** |
| Chênh lệch index raw        |                   — |                                  **-35,7%** |
| Chênh lệch index gzip       |                   — |                                  **-32,0%** |
| CSS chung                   |            34,43 kB |                                **34,43 kB** |
| Dynamic page modules        |                   0 | **39 module nguồn dùng chung cho 43 route** |

Build sau còn `public-calendar-page` ~87,21 kB, `book` ~55,85 kB, `chon-ngay-page` ~18,78 kB, `activity-date-page` ~16,23 kB, và các trang nghiệp vụ nhỏ hơn 1 kB (đều theo Vite output). Những module dùng chung không bị nhân 43 lần. **Không cộng kích thước chunk để tuyên bố LCP hoặc TTI**; browser thực tế cần đo network/cache/CPU riêng.

## Acceptance và giới hạn

`apps/web/src/api/canonical-q11-real-router.spec.ts` kiểm đủ các route thật và tình huống giả tên/đường dẫn; Web typecheck + unit tests và production build phải xanh. Kiểm thêm khi có thể đường dẫn trực tiếp và assets với local static server, nhưng không dùng proxy này để xác nhận API thật.

D4/Q10 full-day balance vẫn **0/31**, Q11 source-day mẫu 29/11/2026 vẫn **56/73**, các blocker [#377](https://github.com/giaokhoa/ngay/issues/377), [#388](https://github.com/giaokhoa/ngay/issues/388), [#390](https://github.com/giaokhoa/ngay/issues/390), [#395](https://github.com/giaokhoa/ngay/issues/395) không thay đổi. GitHub Actions CI vẫn `disabled_manually`: kiểm local theo [ADR 0016](../decisions/0016-local-verification-while-github-ci-disabled.md), Docker nếu không chạy phải ghi `NOT_RUN`. Không gọi D9 hoặc toàn bộ project là hoàn tất.
