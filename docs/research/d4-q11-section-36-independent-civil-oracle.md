# A3 / issue #442 — Q11 §36: oracle ngày dân sự không biến thiên văn thành nguyên thư

**Trạng thái: PARTIAL / BLOCKED_SOURCE_DAY_CONVENTION / REVIEW_PENDING (02/12/2026).**
Đây là chứng cứ hẹp **cho một mệnh đề**; không phải lịch chữa bệnh, không là Nên/Kị cả ngày.
Không thay đổi `q10-q11-source-day-bundle.ts`, `q10-q11-source-consistency.ts`,
`q10-q11-readiness-gate.ts`, ephemeris hoặc helper múi giờ chung.

## 1. Văn bản kiểm lại và tính độc lập của hai điều kiện

- **Hán Q10**: `apps/api/src/sources/source-archive/KR3g0051_010.txt`,
  SHA256 **48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5**,
  `WYG_010-70b..71b`. Đã mở tại file thực tế ngày 02/12/2026.
  Đề mục **`朔弦朢`**; `WYG_010-71a`:
  `忌求醫療病`; `按朔為日月同度弦為近一逺三朢為日月相對`.
  Sau đó `WYG_010-71b` có đề mục **`十五日`** riêng: `忌求醫療病`, `義同朢日`.
- **Hán Q11**: `apps/api/src/sources/source-archive/KR3g0051_011.txt`,
  SHA256 **b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be**,
  `WYG_011-16a..16b`. Đã mở tại file thực tế ngày 02/12/2026.
  `求醫療病` có chuỗi Kị kết thúc bằng `未日每月十五日朔弦望日`.
  Vậy `每月十五日` và `朔弦望日` là **hai leaf riêng**, không thay thế cho nhau.
  **Giữ nguyên dị bản `朢` (Q10) / `望` (Q11)**.
- **Việt Tập I canonical**: đã mở lại **ảnh chính trang** từ PDF người dùng
  đính kèm ngày 02/12/2026, đủ **979 trang**, SHA256 xác minh trên chính
  tệp `60908370f63cbb0e7c8d14a3a977053198e0aa8d0d732ef7f553e0df56d9829d`.
  **Q10 trang in 829 / PDF trang 836** có đề mục `SÓC - HUYỀN - VỌNG`,
  `Kị: Cầu thầy chữa bệnh`; giải thích Sóc: nhật nguyệt đồng độ,
  Huyền: gần một xa ba, Vọng: nhật nguyệt đối nhau.
  **Q11 trang in 853 / PDF trang 860** có mục `CẦU THẦY, CHỮA BỆNH`,
  ghi ở cuối phần Kị hai vế liên tiếp: `Mỗi tháng ngày 15, ngày Sóc, Huyền, Vọng.`
  Hai vế không được gộp. Đã đối chiếu cả hai ảnh với Hán WYG tương ứng;
  **không thấy quy định thời điểm UTC hoặc cách xác định ngày theo múi giờ**.

### Tìm bổ sung trong corpus Hán đã pin

Đã tìm trên toàn bộ `apps/api/src/sources/source-archive/KR3g0051_*.txt`
với các cụm `定朔`, `平朔`, `定望`, `朔弦`, `朔望`,
`日月同度`, `上弦`, `下弦`, `朢日`, `望日`. Các vị trí
liên quan trực tiếp chỉ thấy tại Q10 (hai dòng mục lục/đoạn
`WYG_010-71a..71b`) và Q11 `WYG_011-16b`; không thấy
bảng timestamp hay mệnh đề gán mỗi pha vào một ngày dân sự.
Đây là **tìm có giới hạn bằng từ khóa**, không chứng minh toàn tác phẩm
không có phép lịch tương đương diễn đạt bằng cách khác. Corpus Kanripo
này còn thiếu bản Q14 theo `docs/source-catalog.md`. Không dùng
kết quả tìm âm tính để giả định một phép gán ngày đã xác minh.

## 2. Kết luận được và chưa được

Q10 giải thích **hình học** của Sóc, hai Huyền và Vọng. Sách tại các vị trí
nêu trên **không cung cấp timestamp UTC, sai số ephemeris, thời chuẩn, timezone,
quy ước ngày có chứa sự kiện hay ngày theo lịch Phô chú, bảng 4 thời điểm của
một tháng cụ thể hoặc quy tắc cho tháng âm nhuận**. Không có oracle dương tính
của **ngày theo nguyên thư** để copy từ nguồn.

- **Phần mềm**: `timThoiDiemPhaTrang(0/90/180/270)` tính bốn góc, quy đổi
  sang ngày dân sự IANA. Kết quả này là **một mô hình thiên văn phần mềm**,
  không đủ chứng cứ để gọi là ngày `朔弦望` theo nguyên thư.
- **Phép âm tính cũ**: `q11-q10-lunar-phase-negative.ts` giữ siêu khoảng
  ±3 ngày dân sự quanh **mỗi** pha. Ngoài cửa sổ, leaf riêng §36 được
  `KHONG_KHOP_DIEU_KIEN` theo một **giả thiết bao phủ bảo thủ của mã**,
  không phải ngày/phương pháp đã được sách chép. Trong siêu khoảng
  `CHUA_DU_CHUNG_CU` và không được suy `KHOP_DIEU_KIEN`.
- **Oracle kiểm toán mới**: `q11-section-36-independent-oracle.ts`
  chỉ nhận **timestamp UTC đầu vào do người kiểm chứng cung cấp**, không
  gọi ephemeris, converter hay Julian-day helper production. `Intl`
  chuyển riêng 0/90/180/270 sang ngày IANA, so sánh khoảng cách lịch
  Gregorian, phân loại `CO_PHA_TRONG_NGAY`, `GAN_PHA_TRONG_BA_NGAY`,
  `NGOAI_SIEU_KHOANG` hoặc `KHONG_DU_MOC`. Chỉ khi người cung cấp có
  chứng cứ độc lập **đủ toàn bộ mốc trong miền xét**, phần âm tính có điều
  kiện mới được tính: phải có **hai mốc riêng trước/sau ngày hỏi của mỗi
  góc 0/90/180/270**, trong khung ±40 ngày dân sự. Một mốc lẻ hoặc chỉ
  đặt cờ `daKiemDocLapDuMoc=true` không đủ phép phủ định. Khung ±40 là
  rào kỹ thuật, không phải luật trong sách; không có mốc hoặc ngoài
  1900–2100 luôn UNKNOWN.
  **`ketQuaNguyenThu` luôn `CHUA_DU_CHUNG_CU`**, kể cả đúng ngày
  thiên văn; **`duocKetLuanNgay` luôn `false`**.
- Không thể dùng `ngày âm 15` để xác nhận Vọng, kể cả **tháng nhuận**.
  Cần bảng Sóc/âm lịch nguyên thư có căn cứ tháng nhuận và phép quy đổi ngày
  để giải positive. Giao tiết (Jie) cũng không đổi được sự thiếu này.

## 3. Ma trận chứng minh cơ chế (không phải bảng ngày pha lịch sử)

Test mới `q11-section-36-independent-oracle.spec.ts` có **timestamp giả lập
được ghi tay**, ghi rõ **không phải thời điểm của hiện tượng thiên văn thật**,
với ngày đích được viết literal; không tạo expected từ output production:

| Nhóm | Mốc thử | Kỳ vọng và giới hạn |
| --- | --- | --- |
| 4 góc | 0°, 90°, 180°, 270° | Cả bốn cùng qua projector, đúng ngày mốc nhưng nguyên thư UNKNOWN |
| 4 múi giờ | UTC, Asia/Ho_Chi_Minh, America/Los_Angeles, Pacific/Auckland | 23:59:59 UTC rơi ngày kế tiếp ở VN/NZ, cùng ngày ở LA/UTC |
| Ranh ngày | 29/11/2026 23:59:59 UTC | VN 30/11, LA 29/11; ±3 bao gồm; ±4 chỉ âm tính khi có đủ 8 mốc bao quanh 4 pha |
| Gregorian | 28/02/1900, 29/02/2000, 29/02/2028, 28/02/2100 | Phân biệt hai năm thế kỷ không nhuận, hai năm nhuận |
| Miền | 1900–2100, 1800, 2200 | Ngoài miền và không chứng nhận mốc đầy đủ: UNKNOWN |
| Chống giả | Tráo UTC, góc, múi giờ, mốc trùng, ngày không tồn tại, cờ phủ giả hoặc thiếu một trong 4 góc | Bộc lộ sai lệch/từ chối input giả; không cho âm tính khi thiếu mốc; không Kị dương tính |
| Nguồn | Q10/Q11 Hán SHA + page anchors | Không chuẩn hóa dị tự; giữ độc lập `十五日` |

**Phản ví dụ quyết định:** cùng một mốc UTC
`2026-11-29T23:59:59.000Z` giả lập được gán **30/11** ở
`Asia/Ho_Chi_Minh` nhưng **29/11** ở `America/Los_Angeles`.
Lựa chọn một trong hai ngày để công bố **Kị nguyên thư** sẽ phụ thuộc
quy ước mà hai đoạn sách chưa cho. Vì vậy **không có positive oracle nguồn**.

## 4. Hàng rào nghiệm thu và phép kiểm còn chờ

- Các test hiện có `q11-q10-lunar-phase-negative.spec.ts` chứa các case
  Q11 source-day mẫu 29/11/2026, 29/02/2028, 365/366 ngày, Jie và
  anti-tamper; trong đợt A3 này **không chạy lại** nên chưa thể gọi PASS.
- **NOT_RUN:** focused tests, lint, format, typecheck, build, verify-local,
  GitHub Actions CI, deploy (theo lệnh giao issue và PR #447).
- **Còn blocker:** oracle **independent source** xác định ngày pha cụ thể
  (nếu nguyên thư có quy tắc ngày nào), cách kiểm tháng nhuận theo nguyên thư,
  thời điểm thiên văn được chứng độc lập với code, kết quả test thực tế,
  review/acceptance và merge. **Hai trang Việt đã được mở và đối chiếu lại.**
- Không sửa ba file shared Q10/Q11 bị cấm, không thay helper thời gian,
  không mở công bố Nên/Kị. **PR vẫn Draft, issue vẫn OPEN**; chủ repo/reviewer
  nghiệm thu + merge mới được đóng bằng thao tác riêng.
