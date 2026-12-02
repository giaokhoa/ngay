# Kiểm toán mã nguồn và trạng thái triển khai Ngày

**Snapshot nền:** 02/12/2026, `main@9af749a`; kiểm bổ sung trên `main@541929c` và thay đổi web sau đó, clone `/home/vscode/ngay`. Đây là báo cáo **đọc code tại chỗ**, không suy đoán từ số PR, issue đóng hay file roadmap. [Roadmap thực thi duy nhất](implementation-roadmap.md); [đối chiếu bản sách](han-source-completeness.md); [chứng cứ kỹ thuật](research-index.md).

## 1. Dấu vết mã nguồn đã đối chiếu

| Năng lực               | Code thật đã kiểm                                                                                                                                                                                                                                                              | Kết luận chính xác                                                                                                                                                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Điều hướng web         | [`router.tsx`](../apps/web/src/router.tsx), [`routes.ts`](../apps/web/src/routes.ts)                                                                                                                                                                                           | 43 route: 5 entrypoint lịch/chọn/tra và 38 route Dụng sự legacy. Dùng lazy loading; migration D6 **chưa dỡ** route cũ.                                                                                                             |
| Trang lịch J1          | [`public-calendar-page.tsx`](../apps/web/src/pages/public-calendar-page.tsx), [`calendar-public.controller.ts`](../apps/api/src/calendar/calendar-public.controller.ts)                                                                                                        | Trang gốc `/`/`/lich` và ngày riêng có dữ kiện lịch pháp không cần sinh nhật. API `GET /calendar/months/:year/:month` và `/calendar/days/:date` trả `DU_KIEN_LICH_PHAP_CHUA_PHO_CHU`.                                              |
| Chọn ngày J2           | [`chon-ngay-page.tsx`](../apps/web/src/pages/chon-ngay-page.tsx), [`home-page.tsx`](../apps/web/src/pages/home-page.tsx), [`selection-candidate-window.ts`](../apps/api/src/date-selection/selection-candidate-window.ts)                                                      | `/chon-ngay` chỉ hiển thị tra chứng cứ nguồn 1–366 ngày/31 ngày mỗi trang, **không bắt ngày sinh, không lồng `TrangChu` legacy**. Chưa có oracle Q10 cho phép chọn ngày.                                                           |
| Bộ luận legacy         | [`date-selection.service.ts`](../apps/api/src/date-selection/date-selection.service.ts), [`q10-rule-resolver.ts`](../apps/api/src/evaluation/q10-rule-resolver.ts)                                                                                                             | Đường legacy `xem()` tính lịch/factor rồi gọi `danhGia()`, `xepLoaiNgay()` vẫn xuất `TOT/TRUNG_BINH/NEN_TRANH/DAI_KY/XUNG_TUOI`. Resolver Q10 có precedence/delegate/loại Nên nhưng **không chứng minh** oracle nguyên thư đầy đủ. |
| Đường chứng cứ Q10/Q11 | [`book-day-evidence.controller.ts`](../apps/api/src/sources/book-day-evidence.controller.ts), [`q10-pc01-day-source-readiness.ts`](../apps/api/src/evaluation/q10-pc01-day-source-readiness.ts), [`selection-outcome.ts`](../apps/api/src/date-selection/selection-outcome.ts) | Có API tra ngày, dải và phân trang, shared source certificate và chống giả quyền kết luận. Contract explicit `duocKetLuanNgay: false`; không lẫn source evidence với kết luận phô chú.                                             |
| Danh mục/nguồn         | [`hiep-ky-registry.ts`](../apps/api/src/sources/hiep-ky-registry.ts), [`hiep-ky-q10-pho-chu.ts`](../apps/api/src/sources/hiep-ky-q10-pho-chu.ts), [`hiep-ky-q11-73-sections.ts`](../apps/api/src/sources/hiep-ky-q11-73-sections.ts)                                           | Có registry 36 quyển, 31 khoản Q10, 73 mục Q11 và source revision; **inventory khác semantic verdict**.                                                                                                                            |
| Q32 giờ                | [`q32-all-narrow-hour-coverage.ts`](../apps/api/src/date-selection/q32-all-narrow-hour-coverage.ts) và [test](../apps/api/src/date-selection/q32-all-narrow-hour-coverage.spec.ts)                                                                                             | **60/60 hàng, 720/720 ô** chứng phạm vi Thần giờ/Ngũ Bất Ngộ hẹp; nguồn Hán thiếu nguyên hàng Nhâm Tý, có dị bản. Không suy thành máy chọn giờ tốt.                                                                                |
| Reader J4              | [`book-public.controller.ts`](../apps/api/src/sources/book-public.controller.ts), [`q11-day-source-explorer.tsx`](../apps/web/src/components/q11-day-source-explorer.tsx)                                                                                                      | Đọc nguyên thư Q10/Q11/Q33, dị bản và chứng cứ ngày; UI chủ động ghi không phải lời khuyên/chọn ngày.                                                                                                                              |
| Test/build/CI          | [`package.json`](../package.json), [`testing.md`](testing.md), [`verify-local.sh`](../scripts/verify-local.sh)                                                                                                                                                                 | Có format/lint/typecheck/test/build, source guards ở startup và nhiều tests độc lập. GitHub workflow **disabled_manually**; local PASS không phải GitHub PASS.                                                                     |

**Đã kiểm đường đi:** web route → page → client API, Nest calendar/controller nguồn → calendar/factor/Q11 source proof → Q10 readiness/outcome. Chưa kiểm từng rule trên toàn bộ 663 file TS backend và 101 file TS/TSX frontend; bảng ở trên là **audit theo các lát kiến trúc và hợp đồng chính**, không phải chứng chỉ toàn bộ code.

## 2. Trạng thái sản phẩm, đo trên bốn trục độc lập

| Khả năng                                 | Có code                                                                     | Có nguồn/oracle                                                                            | Phát kết luận an toàn?                                                |
| ---------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| Lịch ngày/tháng, Can Chi, tiết khí, Trực | Có API và UI                                                                | Calendar/factor subset đã test                                                             | **Chỉ dữ kiện lịch**                                                  |
| Catalog 36 quyển và Hán–Việt             | 36/36                                                                       | 23/36 oracle một phần; 13/36 chưa implement; 0/36 full-volume                              | **Chỉ tra nguồn**                                                     |
| Q10 phô chú                              | 31/31 điều khoản có inventory và nhiều chứng hẹp                            | **0/31 oracle quyết định toàn ngày**                                                       | **Không**                                                             |
| Q11 dùng việc                            | 73/73 văn bản, 38/73 legacy activity tests                                  | Snapshot 29/11/2026 **56/73** khóa được mệnh đề nguồn của ngày đó; phụ thuộc ngày/ngữ cảnh | **Không**, cần cân Q10                                                |
| Q32 bảng giờ                             | 60/60 hàng và 720/720 ô tên Thần giờ/Ngũ Bất Ngộ                            | Chứng hẹp, có thiếu Hán/dị bản                                                             | **Không** chọn giờ                                                    |
| J1 lịch và J4 tra chứng cứ               | Có                                                                          | Nguồn có phạm vi rõ                                                                        | Có thể sử dụng **để xem dữ kiện/nguồn**, không phải trạch cát đủ sách |
| J2 chọn ngày, J3 chuyên sâu              | J2 chỉ có tra chứng cứ; legacy tại 38 route riêng, source-only Q2/Q3/Q8/Q33 | Chưa oracle quyết định toàn phần                                                           | **Chưa đạt**                                                          |

## 3. Vấn đề phát hiện cần xử lý

1. **P0 — Hợp đồng còn tách đôi:** `date-selection.service.ts:xepLoaiNgay` vẫn sinh nhãn `TOT` từ `coNen` legacy, trong khi đường Q10/Q11 nguyên thư công bố `duocKetLuanNgay=false`. UI có cảnh báo, nhưng không được gọi đây là **một evaluator đã migration xong**. Khi chuyển adapter phải có parity/regression và giữ nguyên bản source verdict mới.
2. **P1 — J2 chưa chọn ngày thật:** trang `/chon-ngay` đã bỏ `TrangChu`/DOB và nhãn legacy, nhưng chỉ tra chứng cứ Q11. Chưa có phép cân Q10 hoàn chỉnh nên vẫn không được xếp hạng hoặc đề xuất ngày.
3. **P0 — Độ phủ bản văn bị lẫn với phép quyết định:** 73/73 Q11 text, 31/31 Q10 entry, 720/720 giờ hẹp, và “0/31 Q10 full-day” là **các mẫu số khác nhau**. Phải giữ UNKNOWN/cổng chặn cho phép cân còn thiếu.
4. **P1 — Kỷ luật tài liệu hỏng:** `implementation-roadmap.md` trước dọn là 835 dòng chứa log PR, ghi `#377/#388/#390/#395 OPEN` dù các issue đã đóng; `roadmap.md`, `task-graph.md`, `book-led-migration-plan.md` đều tự nhận bị thay thế mà vẫn nằm trong danh sách đọc của Agent/README. File `current-state-disposition.md` là snapshot 29/11, **không** còn là kiểm toán hiện hành.
5. **P0 — Trạng thái GitHub không phải trạng thái bàn giao:** một số issue cuối (#432–#438) bị đóng do **hủy đợt giao việc** theo lời người quản lý; đóng issue **không** chứng minh acceptance đã thực thi. Không đổi trạng thái code từ issue closed.
6. **P1 — Kiểm thử có giới hạn:** có unit/source/oracle regression nhưng chưa chứng nhận UX tương tác trình duyệt, p95, Docker production smoke hoặc release. CI GitHub tắt theo chủ repo; không âm thầm bật lại.

## 4. Bằng chứng kiểm thử phiên audit

- `pnpm install --frozen-lockfile --prefer-offline`: **PASS** trên clone.
- `pnpm run ci` (format → lint → typecheck → tests → build): **PASS**, exit `0` trên mã nguồn `9af749a`: backend **371/371 file, 16.743/16.743 test**; frontend **36/36 file, 221/221 test**; API/Web build thành công. Format toàn repo kiểm lại sau sửa tài liệu cũng **PASS**. Đây là kiểm thử code từ clone tại SHA nói trên, không có oracle quyết định toàn ngày Q10.
- Smoke từ artifact build: API `/health/live`, `/health/ready`, lịch tháng/ngày, `/book/volumes`, Q11 sections **HTTP 200**; ngày không hợp lệ **HTTP 400**; web `/`, `/lich/:date`, `/chon-ngay`, `/tra-cuu`, proxy `/health/live` **HTTP 200**. Dữ kiện lịch vẫn `DU_KIEN_LICH_PHAP_CHUA_PHO_CHU`.
- Smoke Q11 ngày `2026-11-29`: source-day trả **56/73** điều kiện đã khóa, `duocKetLuanNgay=false`; trang nguồn 2 ngày trả `soDong=2`, `duocPhepXepHangNgay=false`, `ngayDaDuocChon=[]`, `CHUA_DU_ORACLE_Q10_Q11`.
- Docker/Compose và browser E2E tương tác thực: **NOT_RUN** trong phiên này. Kiểm HTTP route không thay thế chạy trình duyệt.
- GitHub Actions `CI`: **NOT_RUN / disabled_manually** (không bật lại).
- Thay đổi chỉ là **tài liệu**, không chỉnh engine/oracle hay code trả Nên/Kị.

## 5. Quy tắc cập nhật để không lặp lại lỗi này

Khi merge thay đổi capability: cập nhật ngay **một** file status này (SHA, code path, điều kiện đã chứng, blocker, kiểm thử) và [research-index.md](research-index.md) nếu có phát hiện nguồn mới. Roadmap chỉ ghi **dependency và việc chưa xong**, không làm nhật ký PR. Nếu chưa đọc code/tests đúng commit, phải viết **CHƯA KIỂM**, tuyệt đối không suy trạng thái từ README, issue, hay docs cũ.

## 6. Cập nhật web sau snapshot nền (02/12/2026)

- `/chon-ngay`: bỏ `TrangChu` legacy khỏi entrypoint chung; 38 đường công việc cũ giữ nguyên, được phân biệt với chứng cứ theo sách.
- Liên kết J1↔J2↔J8 truyền ngày, mã mục Q11 và `muiGio` IANA; trình đọc và lịch kiểm tra tham số, không âm thầm đổi múi giờ khi chuyển trang. Chỗ tra chứng cứ theo dải có đầu vào múi giờ hiển thị.
- Client `source-pages.ts` và `book-outcome.ts` từ chối trạng thái khác `CHUA_KHOA_NGUON` và SHA-256 không đúng fingerprint Hán Q10/Q11 tại `pinned-source-revision.ts`; thay đổi nguồn corpus phải được cập nhật pin có kiểm chứng trước khi UI chấp nhận.
- Focused regression J1/J2/J8, deep link và chống giả chứng cứ PASS. `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm build` PASS; web Vitest toàn bộ **38 file / 230 test PASS** (có test đối chiếu pin SHA với manifest API); API source-focused **3 file / 17 test PASS**. Bộ API toàn phần chỉ chạy một phần, không công bố PASS. Không sửa API nghiệp vụ/Q10, không chạy GitHub CI, không gọi đây là oracle chọn ngày.
- Smoke trên artifact build bằng hai server API/Web riêng (không Docker): 7 URL gồm lịch, chọn ngày, tra cứu, proxy health/calendar/registry **HTTP 200**; 3 URL ngày không tồn tại/múi giờ sai/mục Q11 ngoài 73 mục **HTTP 400**. Trang nguồn Q11 ngày nhuận `2028-02-29`, `America/Los_Angeles` trả đúng fingerprint Q10/Q11, `CHUA_KHOA_NGUON`, `CHUA_KET_LUAN` và không chọn ngày. Đây không phải browser E2E, deployment hay oracle full-day.
- Vẫn thiếu: Q10 31 khoản quyết định toàn ngày, điều kiện Q11 còn UNKNOWN, giờ Q32 đầy đủ, chọn ngày theo sách, chuyên sâu, Docker/e2e và xác nhận phát hành.

## 8. Q10 ghi chú Nên theo việc trên ngày thật (02/12/2026)

- Bộ luận Q10 thực thi 7 khoản PC08/09/10/11/16/26/27, 14 trường hợp theo mục/việc con dựa trên Can Chi ngày, Nguyệt Yếm, Trực Khai và chứng cứ ba yếu tố Thổ phủ/Thổ phù/Địa nang Q11 §58. Đã trực tiếp đối chiếu ảnh scan Việt I tr.837 và 859 cùng Hán Q10 76b, Q11 22a. Xem docs/research/q10-seven-source-backed-no-yi-on-real-days.md. Nối chung vào Q10/Q11 day bundle, ba API Q11, trang /chon-ngay và màn tra chứng thư một ngày; client khóa 14 cặp khoản/mục/việc con nguồn, không tạo máy lịch thứ hai.
- Kết quả KHONG_DUOC_CHU_NEN_THEO_Q10 áp dụng hẹp, không phải ngày Kị hay ngày không tốt. Kết luận phô chú ngày vẫn thiếu oracle Q10 và Q11; Q32 giờ không đổi.

## 9. Q10 sáu bậc: điều kiện loại trừ thực thi theo ngày và việc (02/12/2026)

- Đã mở trực tiếp Việt Tập I in 793–794/PDF 800–801, đối Hán Q10 WYG_010-33b..34a: trước sáu bậc phải bỏ ngày Kiến/Phá và ngày Chuyên Kị. q10-six-grade-source-admission-day.ts thực thi điều kiện loại trừ, dùng Trực Q4 cùng bảy cặp Chuyên Kị Q10/Q11 đã chứng (Hán Q10 62b–63a, Việt in 821–822). Kết quả có cùng trong J2 dải/trang và J4 theo việc; không mượn Chuyên Kị của việc khác. Xem research/q10-six-grade-real-day-admission.md.
- Đây là tính đầu vào của bộ cân, KHÔNG là phép phân sáu bậc đầy đủ. Tất cả nhánh vẫn duocPhepDungSauDang=false, duocKetLuanNgay=false; các trường hợp khác giữ CHUA_DU_CHUNG_CU_DUOC_DUNG_SAU_DANG. Không làm thay đổi 0/31 oracle toàn ngày Q10 hay quyền chọn ngày.

## 10. Q11 §§6/12 — phủ định Nghi ghép qua cả nhóm Mã và Kiến (02/12/2026)

- Đối chiếu lại hai câu nguyên văn **又天恩與驛馬天馬建日併者** tại Việt Tập I p845/PDF852 và p847/PDF854 cùng Hán Q11 WYG_011-7b/9a. Compiler Q11 chung nay trả **KHONG_KHOP_DIEU_KIEN** cho đúng dòng Nghi ghép nếu **Thiên Ân Q5 vắng**, hoặc **cả Dịch Mã Q6, Thiên Mã Q6 và Trực Kiến Q4 đều vắng trọn ngày**. Trường hợp khác giữ UNKNOWN; không có kết luận Nghi dương tính. Xem [đối chứng nguồn độc lập](research/q11-tianen-joined-right-group-negative.md).
- Kiểm 720 tổ hợp tháng/Can Chi, 240 ngày thật hai múi giờ, kiểm ngày giao tiết và phản ví dụ Thiên Ân hiện diện nhưng ba toán hạng nhóm sau vắng. Đây không mở quyền Q10 PC02/03, không giải 15 điều kiện Thổ Vượng SAU, không nâng ngày thành ngày được chọn.

## 11. Q11 §9 — phủ định Nghi ghép khi toàn nhóm năm yếu tố nguồn vắng (02/12/2026)

- Đã mở trực tiếp **Việt Tập I in 846/PDF853**, cùng Q5 in 417/PDF424, 420/PDF427, 422/PDF429, đối chiếu Hán Q11 WYG_011-8a. Với câu Nghi ghép `又月恩四相時徳吉期天喜與驛馬天馬併者`, compiler xác định **không khớp** khi toàn năm toán hạng nhóm **trước** `與` đều vắng có chứng cứ Q5/Q4; hoặc cả hai Mã Q6 nhóm **sau** vắng. Không khẳng định phép VÀ/HOẶC, không cấp Nghi dương tính; Q11 §46 và các UNKNOWN khác giữ nguyên. Xem [bảng, mẫu nguồn và test](research/q11-edict-left-joined-source-negative.md).
- Đối chứng độc lập 720 tổ hợp Can Chi/tháng, 365 ngày thực, 12 giao tiết × 3 IANA (36 ca), 29 truy vấn hai chiều; HTTP thật Q11 §9 ngày **06/01/2026 Canh Thìn** trả phủ định đúng câu ghép và không kết luận. Không thay đổi quyền Q10 PC13/14, chọn ngày hay giờ.

## 12. Q10 mở rộng Chuyên Kị theo ngày: 50 cặp theo việc (02/12/2026)

- Đã mở trực tiếp Việt Tập I in 821–822/PDF828–829, đối Hán Q10 WYG_010-62a..64a và các lá Kị gốc Q11: thêm **50 cặp Chuyên Kị–việc** (Quy Kị ×2 Bàn di/Viễn hồi; Thổ Phù ×15, Địa Nang ×15 việc đất đai; Vãng Vong ×18 mục Q11). Cộng 7 cặp Binh Cấm/Đại Sát/Huyết Kị cũ là 57 **chứng thư yếu tố Kị gốc**, KHÔNG phải 57 khoản Phô chú hay 57 quyết định ngày. Xem research/q10-extra-50-original-nonwaivable-ji.md.
- Đã mở trực tiếp Việt Tập I in 822/PDF829 và Hán Q10 63b..64a: Hán **徃亡 氣徃亡** nhưng chỉ lá Q11 **往亡** được chứng nhận; giữ phân biệt Khí Vãng Vong. Sách xác nhận §8 thi ân phong bái **không Kị**, §§9/12 chiêu hiền/tuyên chính sự **Kị** theo Vãng Vong.
- **§58 Thổ Phù/Địa Nang chỉ cho việc con 補垣 (vá tường), KHÔNG cho cả §58 補垣塞穴 hoặc 塞穴 (lấp hầm hố)**. Cổng sáu bậc chỉ ngăn xóa Kị đúng việc, không mượn Kị của việc khác; API và web J2/J4 giữ nguyên phạm vi. Không đổi Q10 0/31 oracle toàn ngày.
- Bằng chứng: 365 ngày, 12 giao tiết × 3 IANA (36 ca), SHA/nguồn Hán Q10 ghim, chống giả điều kiện và đầu ra của API một ngày/khoảng/trang; còn thiếu cân toàn bộ Q10 và bộ chọn ngày giờ.

## 13. Lõi Q10 thực thi sáu bậc × Đức trên ngày dân sự Q11 (02/12/2026)

- Đối chiếu Việt Tập I **in 793–794/PDF 800–801**, Hán Q10 WYG_010-33b..34a: cài **12 nhánh giả định sáu bậc × gặp/không gặp Đức**, trong đó cấp Tối hạ khi **không gặp Đức** để đúng UNKNOWN vì nguyên văn không có câu riêng. Dùng chứng thư nguyên mệnh đề Q11 của ngày/việc, loại trừ Kiến/Phá/Chuyên Kị trước phép cân, không dùng số sao làm trọng lượng. Nối ba API nguồn và giao diện J2/J4 qua **một** kernel.
- HTTP thật: 112 ngày/việc thuộc §§19, 51, 9, 58; 93 trường hợp có bảng giả định, 19 loại trừ nguồn, 77 trọn Q11 và 35 còn UNKNOWN. **Không có ngày được xếp hạng hoặc chọn**. Chưa có oracle xác định bậc/Đức áp dụng, 0/31 Q10 oracle toàn phần không thay đổi. Xem research/q10-six-grade-conditional-on-real-day.md.

## 14. Q10 Thu nhật — ưu tiên nhân tố theo tháng trên ngày thật (02/12/2026)

- Đối chiếu Việt Tập I **trang in 794–796/PDF 801–803**, Hán Q10 **WYG_010-34b..36a**: Trực Thu tháng **Dần/Thân/Tị/Hợi theo Kiếp Sát**, **Mão/Sửu/Tuất theo Nguyệt Hình** (Mão ưu tiên Hình thay Đại Thời), **Tý/Ngọ/Dậu theo Đại Thời với ngoại lệ Đức chưa khóa**, **Thìn/Mùi phải luận Đức riêng**. Tính trên Trực ngày/tháng tiết thật, đối lá Kị đúng việc trong chứng thư nguyên thư Q11; ngày giao tiết không suy toàn ngày. Cùng kernel Q10/Q11 và API/UI ngày/khoảng/trang. Xem research/q10-thu-day-month-priority.md.
- Test **731 ngày 2026/2028**, 12 giao tiết × 3 IANA (36 ca) và bản Hán đã ghim; nếu mục Q11 không có nhân tố Kị này, không tự thêm. Chưa xác định bậc cát-hung cả ngày, Đức đủ dùng hoặc ngày/giờ được chọn.

## 15. Q10 Thu nhật: Đức Q5 thật kích hoạt quy tắc không chú Nên/Kị chồng nhau (02/12/2026)

- Trực tiếp Việt Tập I **in 795/PDF 802**, Hán Q10 **WYG_010-35a**: Trực Thu tháng Tý/Ngọ khi có **月德合** hoặc tháng Dậu khi có **月德** thì theo mệnh đề nguồn cấm đồng thời chú Nên cho việc Kị và chú Kị cho việc Nên. Đã đọc lại bảng Nguyệt Đức Q5 **in 395/PDF402** và Nguyệt Đức Hợp Q5 **in 400/PDF407**. Kết quả Q5 được kiểm trên chứng thư ngày thật của Q11 §9; riêng 月德合 xác nhận chéo Q10 PC31, không tính lại factor.
- **05/07/2028** Trực Thu tháng Ngọ có **月德合 khớp** nên _kích hoạt quy tắc nguồn_, **10/06/2026** không khớp nên không kích hoạt; cả hai không được công bố Nên/Kị cuối. Tháng Mão vẫn ưu tiên Nguyệt Hình, không mượn ngoại lệ Đại Thời. Xem research/q10-thu-day-month-priority.md.

## 16. Q10 Mãn nhật theo 12 tháng và Thiên Cẩu tế tự (02/12/2026)

- Đọc trực tiếp Việt Tập I in **796–797/PDF803–804**, Hán Q10 **WYG_010-36b..37a**. Mãn Dần/Thân theo Thủ nhật (守日), Tý/Ngọ/Mão/Dậu theo Tướng nhật (相日) còn ngoại lệ Đức, Thìn/Tuất/Sửu/Mùi theo Tai Sát (災煞), Tị/Hợi theo Nguyệt Yểm (月厭), đối đúng lá Q11 theo việc. Hán chép **己亥**, Việt Tị/Hợi, không tự đổi glyph nguồn.
- **16/08 và 28/08/2026** đều tháng Thân + Mãn + Tuất: Q4/Q11 §1 chứng minh 天狗 Kị tế tự dù gặp Đức; đưa vào cổng loại trừ trước sáu bậc **riêng Q11 §1**. Cùng API/UI ngày/khoảng/trang, không suy cả ngày xấu hay ngày giờ đã chọn. Xem research/q10-man-day-original-12-month-source.md.

## 17. Q10 Bế nhật — nguồn theo 12 tháng, giữ Kị Huyết Chi châm cứu (02/12/2026)

- Đã trực tiếp đối Việt Tập I **in 797–798/PDF 804–805**, Hán Q10 **WYG_010-37a..38a**: Bế tháng Tý/Ngọ/Mão/Dậu theo Vương nhật (王日), Thìn/Tuất/Sửu/Mùi theo Quan nhật–Thiên Lại (官日天吏) còn ngoại lệ Đức, Dần/Thân/Tị/Hợi theo Nguyệt Sát (月煞) với đúng lá Kị Q11 của việc. Giao tiết không kết luận trọn ngày.
- **17/03/2026, Q11 §38 Châm thích**: **血支 Huyết Chi khớp**, **血忌 Huyết Kị không khớp**. Q4 Bế–Huyết Chi đã chứng nên **khóa không cho cân sáu bậc xóa Kị chuyên biệt châm cứu**, không gán sang §51 hoặc phán quyết cả ngày. Cùng API/UI ngày, khoảng, trang. Xem research/q10-be-day-original-month-source.md.

## 18. Q10 Kiếp Sát — bắt đầu điều chỉnh Kị thật theo việc, trên ngày Thu Dần/Thân (02/12/2026)

- Đã đọc trực tiếp Việt Tập I **in 798–799/PDF805–806**, Hán Q10 **WYG_010-39a..40a**: Kiếp Sát tháng Dần/Thân gặp Thu và Lục Hợp, tác giả ghi **止忌** cho **§20, §21, §22, §36** nhưng **餘皆不忌** cho các việc còn lại. Đã thực thi phép **bỏ riêng đúng Kị 劫煞 của Q11 đã khớp**, không xóa mọi Kị của công việc; bốn mục quân/y giữ Kị; việc con §58 chưa tự xóa cả mục. Cùng bundle/ba API và J2/J4.
- **06/02/2026** tháng Dần/Thu: Q11 có Kị Kiếp Sát gốc ở **§51 Khai thị** và nhóm quân/y; Q10 gốc **bỏ đúng Kị Kiếp Sát §51** nhưng giữ ở §20/21/22/36. Những Kị khác còn nguyên, không đổi quyền chọn ngày hay gán bậc. Xem research/q10-kiep-sat-thu-original-author-exception.md.

## 19. Kị Q11 thực sự còn sau ngoại lệ nguồn Q10 Kiếp Sát (02/12/2026)

- Đã chuyển từ cờ ngoài lệ sang **sổ lá Kị Q11 gốc có vị trí Hán** trước/sau ngoại lệ Kiếp Sát của Q10 WYG_010-39a..40a: tại 06/02/2026 §51, **bỏ cả 收日 và 劫煞** theo nguyên thư; §§20/21/22/36 **bỏ 收日 nhưng giữ 劫煞**, §58 chưa xóa vì phạm vi con. Mệnh đề Q11 gốc không bị sửa; Kị UNKNOWN vẫn UNKNOWN, các ngoại lệ Q10 khác chưa được cân. API một ngày/khoảng/trang và UI J2/J4 đọc cùng sổ. Xem research/q10-kiep-sat-real-ji-ledger-after-exception.md.
- Cổng phô chú toàn ngày vẫn khóa, chưa coi danh sách sau **một ngoại lệ** là Kị cuối của ngày; không đưa ra ngày hoặc giờ đã chọn.

## 20. Sửa đúng lời bình Quyển 10: Trực Thu và Kiếp Sát là hai lá Kị riêng (02/12/2026)

- Đối chiếu lại **Việt Tập I trang in 799/PDF 806** với **Hán WYG_010-40a**, câu **其吉已足勝凶故止忌軍事療病餘皆不忌而收日更不足言矣**. Q11 thô có hai chứng thư độc lập: **收日 thuộc TRUC:THU** và **劫煞 thuộc YEU_TO:KIEP_SAT**. Chỉ bỏ từng lá khi chứng thư Q11 nguồn của đúng ngày/việc khớp và đủ điều kiện gốc Dần/Thân–Thu; không sửa Q11 gốc, không tự xóa lá chưa xác minh hoặc Kị khác.
- **06/02/2026 §51 Khai thị**: bỏ **cả 收日 lẫn 劫煞**, không còn lá Kị Q11 khớp sau riêng điều khoản này. **§§20–22 và 36 quân sự/chữa bệnh**: bỏ **收日**, vẫn giữ **劫煞**. **§58** có việc con chưa khóa, không được xóa toàn mục. Không mặc nhiên kết luận Nên, ngày tốt hoặc giờ tốt vì 31 điều khoản Q10, phân cấp sáu bậc và các Kị nguồn khác chưa hoàn tất. Cả ba API nguồn và giao diện hiển thị chính các lá đã bỏ/còn lại.

## 21. Q10 Tai Sát gặp Đức — một lá Kị gốc được bỏ theo việc (02/12/2026)

- Hán Q10 WYG_010-40b..41b, Việt Tập I in 800–801: Trực Khai tháng Dần/Thân/Tị/Hợi hoặc Trực Mãn tháng Thìn/Tuất/Sửu/Mùi khi gặp Đức Q5 天徳, 月徳, 天徳合, 月徳合 thì cho bỏ riêng Kị 災煞 ngoài §§20–22/36 quân sự/chữa bệnh; Thiên Xá/Nguyện không được thay Đức. Đã tích hợp vào một sổ nguồn Kị Q11 và UI/API ba đường ngày/khoảng/trang.
- 07/02/2026 §51 Khai thị: Đức Q5 Thiên Đức Hợp khớp, Q11 thô có 災煞 và 四耗; phép nguồn Q10 bỏ 災煞, giữ 四耗. Không kết luận ngày tốt hoặc giờ tốt. Xem research/q10-tai-sat-virtue-source-waiver.md.

## 22. Q10 Nguyệt Sát / Nguyệt Hư — Nguyệt Đức / Thiên Nguyện (02/12/2026)

- Hán Q10 WYG_010-41b..42b, Việt Tập I in 801/PDF808: Trực Nguy tháng Mão/Dậu gặp **月徳 hoặc 天願** thì bỏ riêng Kị **月煞** khỏi việc ngoài bốn nhóm quân sự/y tế; §§20–22/36 vẫn giữ, phạm vi việc con chưa khóa không gán bừa. Thiên Nguyện Q5 được đối chéo chứng thư Q11 §9 và bảng Q5 PC31 một lượt nguồn.
- Ngày thật **28/09/2028 §51 Khai thị** có Thiên Nguyện khớp và Kị 月煞 gốc khớp; được bỏ riêng theo nguyên thư; mục quân sự cùng ngày vẫn giữ 月煞. **27/09/2026** không có Đức/Nguyện khớp nên không xóa. Bộ luận/sổ Kị Q10 duy nhất và UI ngày/khoảng/trang, chưa phán quyết tốt/xấu. Xem research/q10-nguyet-sat-nguyet-duc-thien-nguyen-waiver.md.

## 23. Q10 Nguyệt Hình tháng Tị – Trực Bình, Đức/Nguyện (02/12/2026)

- Hán Q10 WYG_010-43b..44b, Việt Tập I in 802–803: tháng Tị Trực Bình, có Tướng Nhật–Lục Hợp và gặp 月徳, 天徳合 hoặc 天願 nguồn Q5 thì chỉ giữ Kị 月刑 ở §§20–22/36 quân sự/chữa bệnh; các việc khác được bỏ riêng 月刑 nếu Q11 gốc chứng minh lá Kị này khớp. Không dùng quy tắc để tự bỏ 平日, không tự miễn Kị khác, và không công bố ngày/giờ tốt.
- **22/05/2026, §51 Khai thị**: Q11 có Kị 平日 và 月刑; Thiên Đức Hợp Q5 khớp; Q10 bỏ riêng **月刑** nhưng giữ **平日**. Các mục quân/y giữ 月刑. Xem research/q10-nguyet-hinh-ti-binh-virtue-waiver.md.

## 24. Q10 Nguyệt Hại: hai Đức, Thủ Nhật hiệu đính Q5 và Đại Thời Q11 (02/12/2026)

- Hán Q10 WYG_010-45b..46a, Việt Tập I in 804–805/PDF811–812: tháng Mão/Dậu Trực Trừ cùng **守日 (Thủ Nhật)** hoặc Sửu/Mùi Trực Chấp cùng **大時 (Đại Thời)**, gặp Thiên Đức/Nguyệt Đức Q5, có thể bỏ riêng Kị **月害** ở việc ngoài §§20–22/36; không gặp Đức thì giữ. Đã bổ sung cả **bảng Thủ Nhật hiệu đính Q5** và **chứng thư Đại Thời Q11 §9**, chứ không chỉ nhìn tháng/Trực; không xóa Kị khác.
- **31/03/2026 §51 Khai thị:** đúng Q5 Thủ Nhật + Nguyệt Đức, bỏ riêng 月害; §20 quân sự giữ 月害. **19/03/2026** không gặp hai Đức, không bỏ. **08/01/2026** Chấp + Đại Thời mà không gặp Đức, giữ 月害/大時/小耗. Cùng sổ Kị Q10/Q11 và ba API/giao diện; chưa phán đoán ngày/giờ tốt. Xem research/q10-nguyet-hai-two-virtues-guard-day-waiver.md.

## 25. Q10 Yếm Đối / Chiêu Diêu — năm Đức/Xá và ngoại lệ Nguyệt Phá (02/12/2026)

- Đối chiếu đúng Việt **Tập I trang in 811/PDF818** với Hán **WYG_010-51b..52a**. Một vị trí Q4 nhưng các lá Kị nguồn **厭對 của Q11 §27 Giá thú** khác **招搖 của Q11 §§66/67 Đánh cá/Qua thuyền**. Gặp 5 yếu tố Thiên/Nguyệt Đức và Đức Hợp hoặc Thiên Xá, chỉ cho bỏ riêng lá đó ở đúng việc. **Tý/Ngọ gặp 月破 thì càng Kị**, không tự xóa; các chứng thư gốc Q11 khác vẫn giữ nguyên.
- Bản Hán chú **天願**, Việt dịch **“Thiên ân”**: ghi nhận sự lệch chữ, **không tự dùng cả hai làm căn cứ Đức/Xá**. Ví dụ **06/03/2026 §66** bỏ **招搖** nhưng giữ **月徳合**; **04/05/2026 §66** bỏ **招搖** nhưng giữ **天赦** và **生氣**; **01/07/2026 §27/66/67** giữ Kị vì Nguyệt Phá tháng Ngọ. Đã nối cùng sổ Kị thực ngày/việc Q10/Q11, UI/API, vẫn không quyết định ngày/giờ. Xem research/q10-yem-doi-chieu-dieu-q5-virtue-waiver.md.

## 26. Q10 Đại Thời / Hàm Trì: Quan Nhật gốc Q5, Lục Hợp và ngoại lệ quân sự (02/12/2026)

- Hán WYG_010-52a..53b, Việt Tập I in 811–812/PDF818–819: Đại Thời/Đại Bại Kị **大時** ở các việc chung, đồng vị trí Q4 với **Hàm Trì 咸池** nhưng riêng đánh cá/đi thuyền Q11 §§66/67. Dần/Thân/Tị/Hợi **Trực Trừ + Quan Nhật hiệu đính Q5** hoặc Thìn/Tuất **Trực Chấp + Lục Hợp Q4**: ngoài quân sự §§20–22 được bỏ riêng lá Kị gốc không cần Đức. Sửu/Mùi Chấp + Lục Hại chỉ được bỏ khi gặp một trong hai Đức; nhóm Tý/Ngọ/Mão/Dậu Thu **không được biến cơ chế Phô chú trung hòa thành phép xóa Kị**.
- **10/02/2026** §27/36 **大時** và §66/67 **咸池** được bỏ riêng, quân sự vẫn giữ. **17/04/2026** §27 có **四廢**, do ưu tiên khoản Phô chú **29** giữ nguyên **大時 và 四廢**, KHÔNG được bỏ 大時; **08/01/2026** Sửu/Chấp gặp Lục Hại nhưng thiếu hai Đức, giữ **大時**. API/UI dùng cùng sổ Q10/Q11, ngày/giờ cuối cùng chưa được chọn. Xem research/q10-dai-thoi-ham-tri-original-ji-waiver.md.

## 27. Q10 Tử Khí bốn Đức, tháng Thìn/Tuất gặp Nguyệt Yếm vẫn Kị (02/12/2026)

- Đối chiếu chính **Hán WYG_010-55a..56a** và **Việt Tập I in tr.814/PDF821**: chỉ bốn Đức 天徳, 月徳, 天徳合, 月徳合 có thể hóa giải riêng lá Kị **死氣** trong công việc khác quân sự và chữa bệnh. Thiên Xá/Thiên Nguyện không thay Đức. **Thìn/Tuất gặp 月厭**, dù có Đức **vẫn Kị**, không xóa bất kỳ lá Kị Q11 nào; nguồn Đức Hợp Q5 và Nguyệt Yếm Q11 §9 đều đối chéo cùng ngày.
- Ngày thực **31/01/2026 §32 Giải trừ** có Thiên Đức Hợp + Nguyệt Đức Hợp, Q11 gốc Kị 死氣; Q10 cho bỏ riêng 死氣. Cùng ngày các mục quân sự/y tế giữ nguyên. **28/04/2026 §32** có cả Thiên Đức/Nguyệt Đức và Nguyệt Yếm, giữ **月厭** và **死氣**. Nối cùng sổ Kị Q10/Q11, API/UI ba đường, vẫn không công bố ngày/giờ tốt. Xem research/q10-tu-khi-four-virtues-yem-waiver.md.

## 28. Sửa ưu tiên PC29 Tứ Phế/Tuế Bạc/Trục Trận trước khi hóa giải Đại Thời (02/12/2026)

- Hán Q10 WYG_010-76b, khoản Phô chú **29**: `凡天吏大時不以死敗論者遇四廢嵗薄逐陣仍以死敗論`. Điều khoản này ưu tiên hơn ngoại lệ tháng/Trực/Quan Nhật/Lục Hợp của 大時 ở WYG_010-52a..53b. Dùng nguồn Q5 `四廢` (mùa×CanChi), Q4 `嵗薄/逐陣` (tháng×CanChi), và chứng thư Q11 §9 `四廢` cùng một ngày; nếu một trong ba khớp hoặc giao tiết không khóa thì không xóa `大時/咸池`. Chỉ sửa sổ Kị đúng lá, không tự phán đoán sáu bậc cát–hung.
- Đính chính lỗi ở commit 3587c05: **17/04/2026, §27 Giá thú** Q11 gốc có `大時` và `四廢`; dù Trực Chấp, Lục Hợp đúng nguồn, nay **giữ cả hai**. Trước khi sửa đã loại sai `大時`. Giao diện và ba API phải phản ánh rõ lý do PC29 chặn.

## 29. Lõi Bản nguyên Q1: Ngũ hành sinh vượng tính bằng công thức, không chép bảng (02/12/2026)

- Đã mở bản scan Việt T1 **trang in 84–87/PDF85–88** và đối chiếu Hán Q1 mục `五行生旺`: mười Can có vị trí Trường sinh riêng, Can dương tiến / Can âm lùi trong **12 giai đoạn**. Code `calendar/q1-five-elements-life-cycle.ts` tính bằng phép vòng và hướng, **không** lập mảng tra 120 ô. Ba hàng bảng nguyên thư Dần, Tị, Hợi cùng mười vị trí Trường sinh là oracle, còn lại là tính toán.
- Quyển 1 còn phân biệt **Thổ theo Thể sinh tại Thân** và **Mậu/Kỷ theo Dụng ký sinh ở Dần/Dậu**: hai phép tính xuất riêng, không lấy trạng thái một phép thay trạng thái phép kia. Bộ lịch ngày/tháng và giao diện hiện nhận giai đoạn của **Can ngày tại Chi ngày**; chỉ là dữ kiện lịch pháp, tuyệt đối không dùng nó làm nhãn ngày tốt/xấu hoặc cấp sáu bậc Q10.
- Đây là một module lõi được tính thật của Q1, **không** đồng nghĩa đã hiểu hết Q1–Q36 hay đã xong chương Nghĩa lệ.

## Bản thử tách lõi `@ngay/engine` — nhánh riêng (02/12/2026)

- `packages/engine`: **pure TypeScript, zero runtime dependencies**, không dùng NestJS/Web/DB; các phép lõi Q1 Ngũ Hổ, Ngũ Thử, 12 sinh vượng theo Can; Q4 12 Trực, Nguyệt Yếm, Địa Hỏa, Yếm Đối, Lục Nghi, Chiêu Diêu. Cả hai nhóm thần vị trí giống nhau nhưng không gộp Nên/Kị.
- Đã đọc ảnh bản Việt T1 trang in **84–87, 102–104, 303, 347, 353** và đối chiếu Hán Q4 `WYG_004-3b,47a,49a,50b–51b`. Các cặp gốc/đồ hình sách là oracle của package. Demo: `pnpm --filter @ngay/engine demo`.
- Chưa nối backend cũ, chưa tự suy chi tháng theo tiết khí và chưa luận Q10/Q11: `duocKetLuanNenKi=false` cho mọi đầu ra. Đây là **prototype trên nhánh review**, không tăng % full-oracle của 36 quyển và không đổi khả năng chọn ngày sản phẩm.
