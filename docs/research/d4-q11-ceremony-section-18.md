# D4 — Q11 §18 冠帶: Lễ đội mũ, đeo thắt lưng; sai khác Kị Bế nhật

**Đối chiếu tại mốc 29/11/2026.** Đây là mục có **legacy production vertical `QUAN_DAI`**; chỉ dùng lại `q11-original-section-closure.ts` với cùng Q10/Q11 source bundle, không tạo công thức thần sát hoặc bộ chọn ngày thứ hai. Q10 **0/31 full-day oracle**, chưa được phép phán ngày.

## Nguyên văn đã ghim và sai khác hai chứng bản

- **Hán gốc Quyển 11**, `KR3g0051_WYG_011-11a`, mục `冠帶`:
  - **1 Nghi:** `宜定日` — Trực Định.
  - **13 Kị:** `忌月破平日收日劫煞災煞月煞月刑月厭大時天吏四廢五墓丑日`.
- **Bản Việt Tập I, trang in 848 (PDF toàn tập trang 855)**: mục **Lễ đội mũ, đeo thắt lưng** có thêm **Kị Bế nhật**. Đây là sai khác nội dung, không được lặng lẽ bỏ khỏi sổ đối chiếu. Registry `Q11_QUAN_DAI_VIET_THEM_BE_NHAT` cho biết cả Hán Q11 lẫn mục Bế nhật của Quyển 10 **không** liệt kê Kị đội mũ do Bế. Chính sách production giữ nguyên **Hán 1 Nghi/13 Kị**, không gắn **Bế** thành Kị Q11 thứ 14 và không gán sai sách nguồn Việt.
- **丑日 ngày Sửu** là mệnh đề Kị theo đúng Chi ngày, có chứng bản Hán **Q10 百忌日** `丑日忌冠帶` bổ sung ngoài _hai_ tham chiếu Việt–Hán Q11. Nó **không** phải Ngũ Mộ, cũng không cần Chi tháng. Không xóa ref Q10 để ép toàn bộ `rule.nguon` thành hai phần tử. Chỉ cho phép **đúng ref Q10 này** và **chỉ trên rule Sửu**, các ref ngoại lai khác phải bị từ chối.

## Giải mệnh đề, ranh giới ngày

- Trực Định/Bình/Thu theo **Q4 Kiến trừ**. **月破 Nguyệt Phá Q20** theo Chi tháng, không đánh đồng với Trực Phá.
- **劫煞/災煞/月煞/月刑/大時/天吏** dùng chứng bản bảng Q6; **月厭** dùng Q4, **四廢/五墓** dùng Q5 Can Chi theo mùa/tháng. Các bảng phải chứng minh cả **có** và **không** khớp, không suy âm tính từ danh sách thần vắng mặt trong lần tính chung.
- Khi **không giao tiết đổi tháng**, cả **1 Nghi và 13 Kị** của nguồn Q11 đều có true/false được chứng minh, nhưng điều đó chỉ là **đủ phép kiểm nguồn** chứ không phải “ngày tốt”.
- Khi **ngày dân sự chứa giao tiết đổi Chi tháng**, Trực và 12 Kị khác theo tháng/mùa đều **UNKNOWN cho cả ngày**. Riêng `丑日` giữ true/false từ Chi ngày chung. Không dùng kết quả giữa trưa để đưa phán quyết ngày dân sự.

## Triển khai / chống giả

- `q11-original-section-closure.ts` có một hợp đồng nguồn `Q11:SECTION_18` với **14 literal predicates** và kiểm đầy đủ 14 rule code. Bảo vệ tên mục Hán, WYG 11a, trang Việt 848, mệnh đề Nghi/Kị và cặp ref Q11. Tham chiếu Q10 Sửu có ngoại lệ **rất hẹp**, không làm lỏng chứng cứ ở 72 mục khác.
- `q11-native-fact-witness.ts` và `q10-q11-source-consistency.ts` dùng cùng điều kiện nhận diện ref Q11, bảo đảm không bỏ sót dấu vết Sửu hoặc tự nhận chứng nhận nguồn. `q11-original-ceremony-section-18.spec.ts` kiểm **720 cặp tháng–Can Chi**, **365 ngày dân sự 2026**, **36 ngày giao tiết theo 3 múi giờ IANA**, **29 tra cứu hai chiều**, một factor pass/ngày, thêm các test giả mạo Bế/nguồn Hán/ref Q10 và cờ kết luận.
- Kiểm kê 765 legacy rule code Q11 tăng **655→656** rule có chứng cứ tên nguồn, **645→646** rule có phép đọc; **110→109** ngoài nguồn Q11 gốc; còn **10** rule gốc chưa đủ phép đọc. Đây là thay đổi phân loại **một** rule Sửu đã tồn tại, **không** tạo thêm rule code.

**Sau khi merge cùng §39:** 31/73 Quyển 11 khóa trọn văn bản Hán–Việt (theo chính sách lưu sai khác), **16/73** đủ mệnh đề nguồn trên mọi ngày dân sự không giao tiết và **10 mục khác** đủ có điều kiện trong tám tháng. **Q10 0/31 full-day, không chọn ngày theo sách.** Các mục chưa chứng nhận phải giữ UNKNOWN.
