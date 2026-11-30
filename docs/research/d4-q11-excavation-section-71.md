# D4 — Quyển 11 §71 破土 (Phá, vỡ đất): Ô Phệ, Ô Phệ Đối và _sau_ Thổ Vượng

**Đối chiếu ngày 30/11/2026:** Bản Việt _Hiệp Kỷ Biện Phương Thư_, **Tập I trang in 862 = PDF scan trang 869**, mục **PHÁ, VỠ ĐẤT** đứng riêng trước **AN TÁNG** và **CẢI TÁNG (KHAI TOẢN)**. Hán nguyên bản Quyển 11 `KR3g0051_WYG_011-25a`, đề mục **`破土`**. Tờ `WYG_011-25b` là **An táng §72**; bản tham chiếu cũ §71 trong `pha-vo-dat-rules.ts` ghi 25b đã sửa về **25a**. Không gộp ba công việc tang táng và không mượn mệnh đề của mục kế bên.

## Nguyên văn 2 Nghi / 18 Kị

**Đúng hai Nghi** `宜鳴吠鳴吠對` — **Ô Phệ 鳴吠** và **Ô Phệ Đối 鳴吠對**. Hai nguồn có **bảng CanChi Q5 khác nhau**: Ô Phệ gồm 13 CanChi hiệu chỉnh theo Hán Q5 Lập thành, Ô Phệ Đối 11 CanChi. Q5 Việt Tập I p470 có chứng bản hai bảng; Hán Q5 起例/立成. Không thêm hoặc bớt sao, không lấy trùng chữ “Ô Phệ” làm đồng nhất hai Nghi. Trong mỗi chu kỳ 60 CanChi, Ô Phệ có 13 ngày có chứng cứ, Ô Phệ Đối 11 ngày có chứng cứ; trên **720 tháng×CanChi** tương ứng **156** và **132** nguồn dương tính.

**Mười tám Kị đúng nguyên Hán:** `忌月建土府月破平日收日劫煞災煞月煞月刑月害月厭四廢五墓土符地囊復日重日土王用事後`:

- `月建` Nguyệt Kiến và `土府` Thổ Phủ đều cùng vị trí Q4 Trực Kiến nhưng **hai tên Kị độc lập**; `月破` Nguyệt Phá theo Q20 Chi ngày xung Chi tháng, `平日` Bình nhật, `收日` Thu nhật;
- `劫煞`, `災煞`, `月煞`, `月刑`, `月害` các bảng Q6 theo Chi tháng; `月厭` Q4; `四廢`, `五墓`, `復日`, `重日` các công thức Q5, Phục Nhật đổi Thiên Can theo tháng ≠ Trọng Nhật cố định Chi Tị/Hợi;
- `土符` **Thổ Phù** Q6 và `地囊` **Địa Nang** Q6 theo tháng, **khác** `土府` Thổ Phủ Q4. Không chuẩn hóa ba chữ `土` thành một factor;
- **mệnh đề cuối** `土王用事後` **“sau Thổ Vượng dụng sự”**, nguyên văn Hán có chữ **`後`**. Không được dùng cùng `THO_VUONG` flag **đang trong thời kỳ Thổ Vượng** của Quyển 1 để kết luận điều kiện **sau** thời kỳ đã xảy ra. Chưa đủ oracle Q1/Q10 về mốc **sau**, nên leaf nguyên gốc vẫn **`CHUA_DU_CHUNG_CU` cho tất cả ngày**, kể cả ngày có/không có cờ đang Thổ Vượng. Đây là giữ **nguồn chính xác và chưa đủ phép đọc**, không có nghĩa chắc chắn Kị hay chắc chắn không Kị.

## Cơ chế chứng nhận và kiểm thử

- Hợp đồng `q11-original-section-closure.ts` cho `Q11:SECTION_71` có chính xác `2 Yi + 18 Ji` từ hai bản Việt p862/Hán 25a và **20 rule production hiện hữu**; mỗi rule bắt buộc có đúng Việt Q11 p862, Hán Q11 25a và đúng lexeme ở đúng bên Nghi/Kị. Sự có mặt của `土王用事後` và marker cú pháp `SAU_THO_VUONG` là bắt buộc, đúng **mệnh đề Kị số 18**, không cho phép chuyển thành flag Q1 đang Thổ Vượng. `q10-q11-source-consistency.ts` độc lập kiểm mọi mệnh đề và raw trace qua **cùng một factor pass**, không xây dựng evaluator ngày thứ hai và không sửa 765 rule code.
- Khi ngày chứa **Jie đổi Chi tháng**, các mệnh đề tháng/Trực và mùa Q4/Q5/Q6/Q20 để `UNKNOWN` cho cả ngày dân sự; hai Nghi Ô Phệ và Ô Phệ Đối theo **CanChi ngày cố định** vẫn có thể true/false, Trọng Nhật cố định Chi Tị/Hợi vẫn có thể true/false; `土王用事後` luôn UNKNOWN dù đang giao tiết hay không.
- `q11-original-excavation-section-71.spec.ts` **6 kiểm thử**: Hán–Việt/trang 25a và 2/18 mệnh đề nguyên bản, đúng cú pháp hậu Thổ Vượng; **720 tháng×CanChi** hai bảng 13/11 CanChi Q5 + Q4/Q20 Ji; **365 ngày thực 2026** kiểm cả ngày có và không có cờ Thổ Vượng; **36 Jie trong 3 múi giờ**, **29 tra cứu hai chiều** một factor pass/ngày; chống giả trang Hán, thay 20 rule, gán sai mệnh đề AFTER hoặc tự tạo kết luận cát/hung.

**Tiến độ sau merge cùng các PR §32, §73, §72:** Q11 khóa **66/73 mục nguyên văn Hán–Việt**, nhưng **20/73** phổ quát đủ phép nguồn trên ngày ổn định và **13** mục bổ sung đủ có điều kiện trong tám tháng không-quẻ **không tăng** vì `土王用事後` vẫn chưa đủ phép đọc. Tổng 765 legacy rule, audit 698 Q11 source-locked/688 readable/67 ngoài/10 chưa đủ phép giữ nguyên. Q10 **0/31** oracle phô chú/ngoại lệ cả ngày; tuyệt đối **không** chọn ngày phá đất hay ngày tang táng dựa trên vài chứng cứ Nghi/Kị Q11.
