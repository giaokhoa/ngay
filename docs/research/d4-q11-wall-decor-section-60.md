# D4 — Quyển 11 §60 修飾垣墻: Trang trí tường — một Nghi Hán, mười một Kị song bản

**Đối chiếu tại 30/11/2026.** Hán **`KR3g0051_WYG_011-22b..23a`** ghi `修飾垣墻` với **Nghi `宜平日`** và **Kị `忌土府月破劫煞災煞月煞月刑月厭四廢土符地囊土王用事後`**. Bản Việt Tập I **trang in 859, trang PDF scan 866**, mục **“TRANG TRÍ TƯỜNG”**, chỉ in dòng Kị gồm **11 tên**: Thổ Phủ, Nguyệt Phá, Kiếp Sát, Tai Sát, Nguyệt Sát, Nguyệt Hình, Nguyệt Yếm, Tứ Phế, Thổ Phù, Địa Nang, **sau Thổ Vượng dụng sự**. **Bản Việt không in dòng Nên Bình nhật**: đây là **sai khác thực tế**, tuyệt đối không tự bổ sung dòng Nghi cho bản Việt.

## Quyển 10 chứng nhận nguyên văn Nghi, KHÔNG giả bản Việt

- Hán **Q11 `WYG_011-22b..23a`**: `宜平日` trong §60.
- Hán **Q10 `WYG_010-19a`**: điều khoản Trực Bình ghi **`宜修飾垣墻平治道塗`**, chứng cứ **độc lập và trực tiếp** cho cùng công việc.
- Sai khác đã có ID `Q11_TRANG_TRI_TUONG_VIET_THIEU_BINH_NHAT` trong `han-source-discrepancies.ts`. Rule `TRANG_TRI_TUONG_NEN_BINH_NHAT` có **hai tham chiếu Hán** (Q11 và Q10); không hề có tham chiếu Việt cho Nghi. **Cổng §60 duy nhất** cho phép đúng hai tham chiếu Hán này, với `daXacMinh`, đúng tên việc, đúng chương/trang; không nới điều kiện cho Kị hoặc các mục khác. Các **11 rule Kị** đòi đúng Việt T1 p859 **và** Hán Q11 p22b–23a.
- Đây là chứng nhận văn bản gốc **với một sai khác song bản được chỉ rõ**. Không được nói riêng mệnh đề Nghi được Việt chứng thực. `daKhoaVanBanHaiChungBan` nói đến toàn bộ cặp chứng bản được khảo sát, không xóa sự thiếu dòng Nên của bản Việt.

## Điều kiện nguồn và UNKNOWN

- **Nghi Bình nhật** là **Trực Bình Q4**, theo Chi tháng tiết khí và Chi ngày; mệnh đề ngày riêng true/false chỉ khi ngày dân sự không trải qua Jie đổi tháng.
- **Mười Kị đầu** có phương pháp nguồn riêng: **Thổ Phủ 土府 Q4** theo Trực Kiến, **Nguyệt Phá 月破 Q20** theo Chi đối xung; **Kiếp/Tai/Nguyệt Sát, Nguyệt Hình Q6**, **Nguyệt Yếm Q4**, **Tứ Phế Q5 theo CanChi mùa**, **Thổ Phù 土符 Q6** theo bảng Chi tháng; **Địa Nang 地囊 Q6** theo bảng `按` đính chính (hai CanChi ngày/tháng), không phải Lịch lệ bị sách sửa 23/48 chữ. Thổ Phủ 土府 và Thổ Phù 土符 **không** đồng nhất.
- **Kị thứ mười một `土王用事後`** = **SAU Thổ Vượng**, không phải Q1 **ĐANG** Thổ Vượng (18 ngày trước bốn tiết Lập). Bảng Q1 _không_ xác định mốc “sau” theo ngày trong §60. **Luôn `CHUA_DU_CHUNG_CU`**, không dùng cờ `dangThoVuong` hoặc phủ định cờ làm Kị TRUE/FALSE.
- **Ngày giao tiết đổi tháng:** Nghi Bình và 10 Kị có phép tháng/mùa đều UNKNOWN cho **toàn ngày dân sự**, không suy từ Chi tháng lúc giữa trưa. Không có một ngày nào được chứng nhận đủ 12 mệnh đề (1 Nghi +11 Kị) vì Kị **SAU** còn UNKNOWN.
- **Q10 hiện 0/31** điều khoản có oracle phô chú hoàn chỉnh, nên Q11 matching **không** cho phép phán một ngày là tốt/xấu hoặc suy Nghi cuối cùng: `duocKetLuanNgay=false` mọi ngày.

## Tích hợp và kiểm thử

- `q11-original-section-closure.ts` thêm đúng **một** source contract §60 với 1 Nghi/11 Kị, bảo vệ tên Hán, trang Hán và Việt, toàn bộ chuỗi Kị, `SAU_THO_VUONG` duy nhất §60 giữ UNKNOWN. Không thêm rule production hay calendar selector.
- `q11-native-fact-witness.ts` kiểm chứng **duy nhất** Nghi §60 bằng đúng hai nguồn Hán Q11+Q10. `q10-q11-source-consistency.ts` tái kiểm same contract từ shared day kernel, không chấp nhận giả tham chiếu Việt, giả Q10 hoặc giấu bớt Kị.
- Bộ kiểm thử `q11-original-wall-decor-section-60.spec.ts`: **720 Chi tháng×60 CanChi** kiểm vị trí Bình/Thổ Phủ/Nguyệt Phá và 10 Kị có phép; **365 ngày thực 2026**, **36 giao tiết đổi tháng ×3 múi giờ IANA**, **29 truy vấn hai chiều dùng đúng một factor pass/ngày**, kiểm sai khác Hán–Việt và chủ động sửa giả nguồn, thêm tham chiếu Việt không có thật, xóa Kị, nâng cấp sai cả ngày.
- Kiểm kê **765 rule code giữ nguyên**: từ **667→668** rule có bằng chứng nguồn Q11 nguyên bản, **657→658** có phép đọc nguyên điều kiện, **98→97** chưa gắn với source Q11, **10** đã nguồn gốc nhưng chưa đọc không đổi. Chính 1 Nghi Bình đã có hai Hán refs, không thêm quy tắc mới.

**Sau khi Verify và merge:** **45/73** mục Q11 được khóa nguyên văn nguồn cùng sai khác song bản, **17/73** mục đủ phép trọn điều kiện phổ quát ở ngày không đổi tháng, **10** mục thêm có điều kiện trong tám tháng. §60 **không** nằm trong nhóm đủ phép cả ngày vì `土王用事後` chưa chứng được ngày. Q10 **0/31** full-day, **không chọn ngày**.
