# D4 — Chứng nhận trọn mệnh đề nguyên thư Q11, trường hợp đầu tiên §17 入學

**Trạng thái: ĐỦ NGUYÊN VĂN VÀ ĐIỀU KIỆN QUYỂN 11 CHO RIÊNG MỤC NHẬP HỌC, NGOÀI NGÀY GIAO TIẾT.** Chưa cân Phô chú Quyển 10; **chưa được chọn ngày**. Đây là một **dạng chứng nhận mệnh đề gốc có thể mở rộng**, không phải một bộ chọn ngày riêng cho Nhập học.

## 1. Nguồn được đối chiếu trực tiếp

- Bản Việt **Tập I**, trang in **848** (PDF scan trang **855**), mục **NHẬP HỌC**: “**Nghi: ngày Thành, ngày Khai**”, tiếp theo “**Vô kị**”. Đã xem hình trang in của tệp đính kèm nguyên bản.
- Bản Hán **Quyển 11**, **WYG_011-10b..11a**, mục **入學**: đúng nguyên văn `宜成日開日`, `忌無`. Nguồn đã ghim tại `apps/api/src/sources/hiep-ky-q11-han-clause-ledger.ts`. Tham chiếu Việt/Hán đúng với hai rule nguyên thư trong `activities/nhap-hoc-rules.ts`.

Đây là **trọn dòng Nên/Kị của mục §17** chứ không chỉ một số tên sao được tìm thấy trong câu dài. Hai mệnh đề đơn lập: `成日` (Trực Thành), `開日` (Trực Khai); **không có mệnh đề Kị được liệt kê ở Q11**. Không có điều kiện ghép `又/併`, giới hạn phạm vi `止宜/止忌` hay `土王用事後` trong mục này.

**Ranh sách quan trọng:** `忌無` của Q11 **không** có nghĩa “ngày này tuyệt đối không có Kị” hoặc “miễn các điều `諸事皆忌` của Q10”. Quyển 10 còn phải cân cát–hung, ngoại lệ và các điều chung. Việc Nhập học đã có xử lý legacy riêng không chứng minh đầy đủ Q10 cho source kernel mới.

## 2. Không dùng một engine thứ 39

`evaluation/q11-original-section-closure.ts` là **cơ chế chứng nhận nguồn trọn mục** có hợp đồng nguyên văn, từ hai bản và hai rule hiện có. Mọi mục được cấp chứng nhận phải **được liệt kê rõ bằng toàn văn**, không suy từ 614/624 rule có method. §17 là **mục đầu tiên**, không còn là mục duy nhất: [cùng compiler hiện đã mở §59 và §64](d4-q11-full-source-mixed-59-64.md), thành **3/73 mục đủ nguồn gốc Q11**.

`source-condition.ts`, đại số điều kiện chung Q10/Q11 đã có, được mở thêm một leaf **`TRUC`** dùng **Trực từ cùng Chi tháng theo tiết và Chi ngày**. Ba kết quả vẫn là `KHOP_DIEU_KIEN`, `KHONG_KHOP_DIEU_KIEN`, `CHUA_DU_CHUNG_CU`. Khi **ngày dân sự có tiết khí đổi Chi tháng**, cả hai điều kiện Trực bị giữ **UNKNOWN**; **không** dùng Trực giữa trưa để xác nhận cả ngày.

Trong `q11-native-fact-witness.ts`, chứng nhận `chungNhanTronMenhDeNguon` sống **ngay trên row Q11 §17** trong **cùng một source bundle/ngày**. Để cấp chứng nhận trọn ngày phải đối chiếu được cả hai predicate với **đúng toàn bộ dấu Nên/Kị nguyên bản đã được admit**: không thừa Nên, không thiếu Nên, không Kị phát sinh, không rule sai nguồn, và không rule thiếu phép đọc. Nếu hai cách tính lệch nhau thì **ném lỗi**, không lặng lẽ đưa “đủ mục” ra giao diện.

Chứng nhận có **hai ranh giới khác nhau**:

- `daKhoaVanBanHaiChungBan=true`: đã khóa **toàn dòng Nên/Kị** của §17 từ bản Việt và Hán, **bất kể có tính được Trực cho cả ngày hay không**.
- `daKhoaToanBoMucQ11TrongNgay=true`: chỉ trên **ngày không có giao tiết đổi Chi tháng** và đã đối chiếu hai điều kiện với Trực chung. Ngày giao tiết trả `false`, trạng thái UNKNOWN.

Cờ `duocKetLuanNgay=false` **luôn hằng**. Cờ legacy `daKhoaToanBoMucQ11=false` cũ còn được giữ để không tự cấp quyền phô chú theo hệ thống khi Q10 chưa đủ; chứng nhận chi tiết có tên phạm vi rõ hơn, tránh coi kết quả nguồn Q11 là kết luận Q10+Q11.

## 3. Bằng chứng dùng chung cho hai luồng và giao diện

- **Ngày → 73 mục:** danh sách `mucDaKhoaTronNguonQ11` chứa đúng §17 ở ngày Trực ổn định, kể cả ngày **không** Thành/Khai. Đó là **hoàn thành phép kiểm điều kiện**, không phải tập ngày tốt.
- **Mục §17 → ngày:** `chungNhanNguonQ11TheoNgay` giữ **chính object certificate** của row nguồn dùng ở chiều ngày→việc. Không tính lại yếu tố, không có vòng Q10→Q11.
- Cổng `q10-q11-source-consistency.ts` tự đối chiếu lại chứng nhận từ nguồn §17 và **cùng lịch ngày**, từ chối giả chứng bản, thiếu một mệnh đề, đổi `忌無` thành Kị khác, phát Nên/Kị trái Trực hoặc giả mạo chứng nhận cho một mục chưa đủ nguyên thư.
- Cổng `q10-q11-readiness-gate.ts` **không còn nói §17 “chưa khóa toàn bộ mệnh đề nguồn”** khi chứng nhận §17 hợp lệ trên ngày ổn định; **vẫn giữ cổng `Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE`**, và lời chú `忌無` không có nghĩa ngày tốt.
- API **đang tồn tại** `/book/volumes/11/day-source-evidence` trả chỉ mục chứng nhận và chi tiết §17; UI nguồn hiển thị **toàn văn Hán/Việt, từng điều kiện, ngày giao tiết UNKNOWN và cảnh báo Q10 chưa hoàn tất**. Không thêm trang/route mới, không tác động công cụ chọn ngày legacy.

## 4. Kiểm thử và fail closed

- Oracle độc lập **12 Chi tháng × 60 Can Chi ngày** (720 trường hợp), Trực Q4 từ vị trí Chi ngày tương ứng Chi tháng; cả Thành/Khai và các Trực khác.
- **365 ngày dân sự thực năm 2026**, đúng hai mệnh đề Nên gốc, **0 dòng Kị gốc**, một lượt tính thần sát/ngày; tất cả ngày giao tiết không phát chứng nhận trọn ngày.
- **12 tiết đổi tháng × 3 múi giờ IANA** (Việt Nam, Los Angeles, Auckland), bảo đảm ngày chứa giao tiết vẫn UNKNOWN.
- Rule giả/thiếu/thừa, sai Trực, sai tác động, sai refs Việt/Hán hoặc trang in; chứng nhận giả/mất hoặc gán sang một mục khác phải bị từ chối tại lõi.
- Hai hướng tra cứu cùng row và đúng một lượt factor/ngày; API HTTP và web client thử từ chối cả chứng nhận giả hoặc `duocKetLuanNgay=true`.

## 5. Giới hạn không được xóa

Sự kiện **§17 là ca đầu tiên trong 3/73 mục hiện đã chứng nhận nguồn trọn mệnh đề** hoàn toàn **không có nghĩa là 1/73 ngày hoặc việc được lựa chọn theo sách**. Còn **70/73 mục** chưa đủ biên dịch toàn mệnh đề, **31 khoản Q10 chưa có full-day balance/exception oracle**, PC23 thiếu ở bản Việt, Q12 Phục/Xã còn bất đồng, các chuyên khảo người/hướng/giờ chưa được khóa. **Không** lấy `忌無` làm lời khuyên an toàn hoặc ngày có thể chọn.

Tham chiếu [Nguồn Nhập học](activity-nhap-hoc.md), [Kiến trúc một lõi](../system-blueprint.md), [Đại số Q10/Q11 dùng chung](d4-q10-pc08-q11-56-source-condition-link.md), [Chứng cứ source-only 73 mục](d4-q11-one-book-index.md), [Cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md).

**Mở rộng ngay trong cùng lõi:** [§59 Quét dọn nhà cửa / §64 Tróc nã](d4-q11-full-source-mixed-59-64.md) đưa Q5 除神 và Q6 往亡 vào hai phía Nên/Kị, giữ nguyên Q10 chưa đủ.

**Cú pháp tiếp theo:** [§37 không có Nên, chỉ một Kị Bế](d4-q11-negative-only-section-37.md) giúp compiler có thêm nhánh Hán 無宜日, tổng cộng nay **4/73 mục nguyên thư** đã khóa nguồn trọn câu.
