# D4 — Q11 §58 補垣塞穴: Vá tường, lấp hầm hố — 2 Nghi, 12 Kị, 1 giới hạn việc con

**Đối chiếu trực tiếp:** Việt Hiệp Kỷ Biện Phương Thư Tập I **trang in 859 (scan PDF trang 866)**, tiêu đề **“VÁ TƯỜNG, LẤP HẦM HỐ, HANG”**; Hán Quyển 11 **`KR3g0051_WYG_011-22a`**, mục `補垣塞穴`. Đây là một **mục chưa có production vertical**; các dòng nguồn chỉ được chứng nhận văn bản, không thể tự phát sinh nguyên tắc chọn ngày hay một bộ đánh giá riêng.

## Văn bản Hán nguyên bản, điều kiện và phạm vi

- **Hai Nghi** `宜滿日閉日`: **Mãn nhật** (Trực Mãn) và **Bế nhật** (Trực Bế) theo Q4 Kiến trừ. Chỉ là các mệnh đề Nghi nguyên gốc khi xét nguồn, không phải kết quả ngày tốt.
- **Mười hai Kị nguyên văn** `忌月破劫煞災煞月煞月刑月厭四廢九坎土府土符地囊土王用事後止忌補垣`: các mệnh đề Kị trước chuỗi giới hạn là **Nguyệt Phá 月破** (Q20), **Kiếp Sát 劫煞**, **Tai Sát 災煞**, **Nguyệt Sát 月煞**, **Nguyệt Hình 月刑** (Q6), **Nguyệt Yếm 月厭** (Q4), **Tứ Phế 四廢**, **Cửu Khảm 九坎** (Q5), **Thổ Phủ 土府** (Q4), **Thổ Phù 土符** (Q6), **Địa Nang 地囊** (Q6 **按 đính chính**), và **sau Thổ Vượng 土王用事後** (UNKNOWN).
- **`止忌補垣` — “chỉ Kị vá/trát tường” là một GIỚI HẠN CỦA VIỆC CON**, KHÔNG phải Kị thứ 13 hoặc một sao ngày. Bản Việt p859 cũng ghi cuối dòng **“chỉ kị vá trát tường”**. `q11-source-proposition.ts` đã có mệnh đề phạm vi riêng `Q11:SECTION_58` cho `補垣`, nhưng chưa khóa ngữ nghĩa _áp dụng Kị nào cho việc con nào_. Phải giữ nguyên `CHUA_DU_CHUNG_CU` và KHÔNG tự áp toàn bộ Kị cho `塞穴` (lấp hố).

## Phương pháp nguồn và ranh giới ngày

- Q4 Trực Mãn và Trực Bế lấy theo vị trí Chi ngày so Chi tháng tiết khí; Q20 **Nguyệt Phá** là Chi đối xung Chi tháng (không đồng nhất Trực Phá). **Thổ Phủ 土府 Q4** khác **Thổ Phù 土符 Q6**; Q6 **Địa Nang** dùng chính bảng **按 đính chính 24 CanChi**, không dùng bản Lịch lệ truyền cũ. Tứ Phế và Cửu Khảm dùng Q5 source-verified. Trên ngày không đổi Chi tháng, **hai Nghi và 11 Kị nguyên tố đầu** có true/false riêng theo nguồn; trên ngày giao tiết chúng UNKNOWN cho cả ngày.
- **`土王用事後` = SAU Thổ Vượng**, không suy bằng cờ Q1 **ĐANG** Thổ Vượng 18 ngày trước bốn Lập. Chưa chứng ngày cho SAU: **UNKNOWN mọi ngày**. Cùng với giới hạn **止忌補垣** chưa giải theo việc con, §58 không thể được chứng nhận toàn mệnh đề cho một ngày bất kỳ.
- Văn bản Hán/Việt đủ chữ **không có nghĩa đủ phép tuyển ngày**: `duocKetLuanNgay=false`; Q10 vẫn **0/31 điều khoản phô chú có oracle cả ngày**. Chỉ trả chứng cứ nguồn và rào chắn UNKNOWN.

## Tích hợp, kiểm thử

- Thêm hợp đồng `Q11:SECTION_58` vào **cùng** `q11-original-section-closure.ts` dưới phép `VAN_BAN_KHONG_VERTICAL`, không tạo code rule hay vertical; hợp đồng giữ đúng trang Việt **859**, Hán **22a**, hai Nghi và 12 Kị, nguyên dòng Hán có hậu tố `止忌補垣`.
- Cổng ngữ pháp chỉ nới **đúng §58 và đúng hai marker** `GIOI_HAN_CHI_RIENG_VIEC`/`SAU_THO_VUONG` với text Hán nguyên bản. Đây là **source-only evidence**, không làm lỏng các quy tắc dùng để kết luận ngày. `q10-q11-source-consistency.ts` kiểm lại nguyên contract và quan hệ việc con bằng một source bundle/ngày; §58 không được có raw source rule chứng Nghi/Kị khi không có vertical.
- Bộ kiểm thử `q11-original-wall-repair-section-58.spec.ts` đối chiếu **720 tháng×CanChi**, **365 ngày thực 2026**, **36 ngày đổi Chi tháng theo 3 múi giờ IANA**, **29 tra hai chiều**, one factor pass/day, chứng giới hạn `止忌補垣` không biến thành Kị thứ 13 và chống giả full-day/source scope/vertical.

**Sau khi Verify và merge:** **42/73** mục Quyển 11 có văn bản nguồn trọn vẹn, **16/73** universal source-day complete trên ngày không giao tiết, **10** thêm có điều kiện trong tám tháng; §58 **không** nằm trong nhóm hoàn tất ngày vì `止忌補垣` và `土王用事後` còn UNKNOWN. Audit 765 code rules không đổi (**667** source-locked, **657** đọc điều kiện, **98** ngoài nguồn Q11, **10** gốc chưa đọc). Không chọn ngày.
