# D4 — Chứng nhận trọn mệnh đề nguồn Q11: bốn mục §17 / §37 / §59 / §64, một lõi

**Trạng thái: 4/73 mục Quyển 11 đã chứng minh toàn văn Nên/Kị của riêng nguồn gốc trên ngày không giao tiết đổi tháng. KHÔNG có phán quyết chọn ngày.** Các khoản cân/ưu tiên/ngoại lệ Quyển 10 vẫn chưa có full-day oracle; `duocKetLuanNgay=false` đối với cả bốn.

## Nguyên bản hai chứng bản

Đã mở trực tiếp ảnh PDF bản Việt **Tập I** ở các trang in 848, 859, 860; trang in **854** do người dùng kiểm lại (đúng một dòng Kị Bế, không có Nên), đối chiếu với nguồn Hán Quyển 11 đã ghim ở `hiep-ky-q11-han-clause-ledger.ts`. Mọi câu phải có chữ Hán đúng, trang Việt đúng và rule nguyên thư đúng trong một hợp đồng `q11-original-section-closure.ts`:

| Mục nguyên thư Q11                | Bản Việt Tập I | Hán WYG_011 | Toàn dòng Nên Hán    | Toàn dòng Kị Hán |
| --------------------------------- | -------------- | ----------- | -------------------- | ---------------- |
| **§17 入學** — Nhập học           | tr. **848**    | **10b**     | `宜成日開日`         | `忌無`           |
| **§37 療目** — Chữa mắt           | tr. **854**    | **16b**     | _(không có dòng 宜)_ | `忌閉日`         |
| **§59 掃舍宇** — Quét dọn nhà cửa | tr. **859**    | **22b**     | `宜除日除神`         | `忌無`           |
| **§64 捕捉** — Tróc nã, bắt bớ    | tr. **860**    | **23b**     | `宜執日收日`         | `忌往亡`         |

**Nguồn khác bản chất:** `除日` là **Trực Trừ Q4**; `除神` là tên sách cho **Trừ Thần**, tương ứng với `五離` (Ngũ Ly) theo **Q5**, có ngày **申/酉 (Thân/Dậu)** cố định; **không** được đồng nhất hai chữ `除` hoặc tạo ngày Trực Trừ kép. `往亡` (Vãng Vong) dùng **bảng 12 tháng tiết khí → Chi ngày Q6**, **khác** với `氣往亡` tính sau Tứ Lập. `忌無` ở §17 và §59 **chỉ** là không có dòng Kị riêng trong Q11; không miễn `諸事皆忌` hoặc ngoại lệ Phô chú Q10. §37 trái lại có **Kị duy nhất** `閉日` và `nenHan: null`; lời kết Hán `療目針刺無宜日` xác nhận không có Nên riêng. Không được suy Nên từ ngày không Bế.

## Một bộ biên dịch và một AST nguồn

`q11-original-section-closure.ts` là **một** bộ kiểm toàn dòng Nên/Kị cho các hợp đồng được kiểm tra song bản, **không** bốn engine và không suy “đã đủ sách” từ số rule đã code. `source-condition.ts` dùng chung cho Q10/Q11 nay có leaf `TRUC` và `YEU_TO` bên cạnh `CAN_NGAY`, `CHI_NGAY`, `VA`, `HOAC` và `CHUA_KHOA`, tất cả với ba giá trị **KHỚP / KHÔNG KHỚP / CHƯA ĐỦ CHỨNG CỨ**. Một yếu tố vắng mặt trong danh sách nguồn **không** tự động là FALSE: chỉ được cấp phủ định sau kiểm tra bảng Q5/Q6 độc lập.

- Đối với `五離/除神`: chứng minh đúng nguồn Q5 Hán–Việt, đúng bảng hai Chi Thân/Dậu; đối chiếu sự có/vắng của `MaYeuTo.NGU_LY` trong **một** lượt yếu tố chung.
- Đối với `往亡`: chứng minh đúng bảng Q6 tháng→Chi và provider từ cùng source bundle. Nếu ngày có giao tiết đổi Chi tháng, mệnh đề **UNKNOWN** — không được nhận Kị/Vô Kị cho cả ngày bằng cờ giữa trưa.
- Mọi `TRUC` dùng chung `TinhLichService` và quy tắc Kiến trừ Q4. Ngày giao tiết đổi tháng có Trực không đủ để luận cả ngày, **UNKNOWN** kể cả khi giữa trưa tính ra Trực xác định.
- Một mục được chứng nhận **đủ nguồn trong ngày** chỉ khi **tất cả** mệnh đề Nên lẫn Kị đều có TRUE/FALSE được chứng minh riêng, và **khớp chính xác tập dấu vết Nên/Kị nguyên bản** (không trùng một câu để che việc thiếu câu khác).

Dữ liệu `chungNhanTronMenhDeNguon` của §17/37/59/64 sống ngay trên bốn row nguồn thuộc **một** chỉ mục 73 mục. Dùng chính row đó để chiếu hai hướng **ngày→việc** và **việc→ngày**, chỉ **một factor pass/ngày**. Không phát thêm chứng cứ Kị giả và không nâng cờ legacy `daKhoaToanBoMucQ11=false` (nguồn Q10 chưa hoàn chỉnh).

## Cổng kiểm nhất quán và công khai

`q10-q11-source-consistency.ts` dựng lại bốn chứng nhận từ **rule gốc của đúng bốn heading** và cùng lịch/yếu tố ngày để từ chối chữ Hán bị đổi, lỗi chứng bản Việt/Hán, nhãn Kị/Nên sai, thiếu/thừa/trùng mệnh đề, hoặc chứng nhận giả cho 69 mục chưa khóa. Sau đó cổng kiểm toàn 73 nguyên mục và liên kết Q10 vẫn chạy như trước.

`q10-q11-readiness-gate.ts` chỉ bỏ lý do **Q11 thiếu toàn mệnh đề** của bốn mục trên ngày đã đủ điều kiện. Cờ **`Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE`** vẫn bắt buộc; không tính ngày tốt/xấu từ sự khớp `宜` hoặc vắng Kị gốc.

API **đang tồn tại** `/book/volumes/11/day-source-evidence` trả đúng các chứng nhận đầy đủ trong ngày và chi tiết cả `cacMenhDeNen` / `cacMenhDeKy`. Giao diện phân biệt câu Nên/Kị và từng điều kiện Trực/thần sát; web client kiểm **nguyên chữ Hán, trang in, đoạn Hán, 0/1 mệnh đề Kị, đúng tên YI/JI gốc và nhất quán source trace**. Không tạo trang hoặc endpoint riêng cho từng công việc và không sửa sản phẩm legacy.

## Oracle độc lập đã kiểm thử

- **12 Chi tháng × 60 Can Chi = 720** tình huống, với oracle độc lập **Q4 Kiến trừ**, **Q5 申酉 / 除神**, **Q6 Vãng Vong theo 12 tháng**.
- **365 ngày dân sự năm 2026** phải khớp từng dấu Nên/Kị ở cả bốn mục. §37 có **1 Kị Bế/0 Nên**, §64 có **Kị Vãng Vong**, còn §59 có **0 Kị riêng**, không đồng nhất hai trường hợp.
- **12 ngày giao tiết đổi tháng × ba múi giờ IANA**, không được kết luận đủ cả ngày chỉ từ điều kiện giữa trưa.
- Thiếu yếu tố, thiếu/chỉnh refs, đổi tác động, thay Chi/tháng, hai rule trùng điều kiện nhưng khác ID, giả chứng nhận, nguồn hai chiều bị tráo, request API/HTTP và web giả `duocKetLuanNgay=true` đều phải bị chặn.

## Chưa hoàn tất

**4/73 nguyên mục Q11** là tỷ lệ _chứng nhận đầy đủ toàn câu nguồn_; **69/73 còn chưa khóa**, khác hoàn toàn 614/624 rule code đã có method. **0/31 khoản Q10 đã đạt full original source day-oracle** nên chưa có **một ngày nào** được phép khuyên chọn theo cả sách. PC23 Việt bị lược, Q12 Phục/Xã bất đồng và các chuyên khảo người/phương/giờ vẫn phải giải đúng chứng bản. Tiếp theo cần biên dịch những dạng **ghép `又…與…併`**, **khoảng tiết khí**, **phạm vi việc con `止`** rồi cho qua Q10; không tạo 69 calculator mới.

Xem [ca chỉ có Kị §37](d4-q11-full-source-only-ji-37.md), [ca đầu §17](d4-q11-full-source-section-17.md), [một đại số nguồn](d4-q10-pc08-q11-56-source-condition-link.md), [thiết kế chung](../system-blueprint.md), [cổng readiness](d4-q10-q11-source-readiness-gate.md).
