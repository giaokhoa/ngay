# D4 — Quyển 11 §32 解除 (Giải trừ): Thiên Nguyện thừa ở bản Việt, Du Họa nguồn Q6

**Ngày đối chiếu 30/11/2026.** Bản Việt Hiệp Kỷ Biện Phương Thư **Tập I trang in 852–853 / PDF scan trang 859–860**, mục **GIẢI TRỪ**; Hán Quyển 11 `KR3g0051_WYG_011-15a`. Trực tiếp mở hai trang Việt nguồn người dùng, không điền kiến thức lịch khác. Tên Hán đúng `解除`. Một tham chiếu rule và mã chênh lệch cũ ghi `WYG_011-15b`; sửa cả hai thành **`15a`** theo trang bắt đầu chính mục gốc, phân biệt với §34 mở đầu `15b`.

## Nguyên văn 12 Nghi / 15 Kị Hán và sai khác Việt–Hán

Hán Q11 Nghi chính xác **12**: `宜天徳月徳天徳合月徳合天赦月恩四相時徳除日開日解神除神`:

- Thiên Đức, Nguyệt Đức, Thiên Đức Hợp, Nguyệt Đức Hợp, Thiên Xá, Nguyệt Ân, Tứ Tướng, Thời Đức;
- Trực Trừ (`除日`), Trực Khai (`開日`), Giải Thần (`解神` Q5), Trừ Thần (`除神` bí danh Q5 `五離` cố định tại Chi ngày Thân/Dậu). Trực Trừ và Trừ Thần không phải cùng một phép đọc.

**Việt Tập I p852, PDF859 ghi thêm “Thiên nguyện”** giữa Thiên Xá và Nguyệt Ân. **Hán Q11 không ghi `天願`** trong Nghi §32. Hơn nữa Hán Q10 mục Thiên Nguyện có câu `不用以解除療病者療解無取合義` không lấy Thiên Nguyện làm Nghi giải trừ/chữa bệnh. Cổng source tiếp tục bảo tồn `Q11_GIAI_TRU_VIET_THEM_THIEN_NGUYEN` thay vì nói hai bản đồng nhất hoặc tự ghép thành **13 Nghi**. Mã nguồn hiện có chỉ nhận **12 rule Nghi** theo Hán Q11+Q10; rule fake thêm Thiên Nguyện phải bị chặn.

Hán Q11 có **15 Kị**: `忌月建平日死神收日劫煞災煞月煞月刑月厭大時遊禍天吏死氣四廢五墓`. Bản Việt p852–853 (PDF859–860) ghi đầy đủ cùng 15 tên: Nguyệt Kiến, Bình nhật, Tử Thần, Thu nhật, Kiếp Sát, Tai Sát, Nguyệt Sát, Nguyệt Hình, Nguyệt Yếm, Đại Thời, Du Họa, Thiên Lại, Tử Khí, Tứ Phế, Ngũ Mộ.

Đặc biệt `平日` **khác** `死神` dù Q4 quy định Tử Thần ở cùng Trực Bình; hai Kị độc lập được giữ nguyên. `死氣` Tử Khí ở **Trực Định** Q4, không thay bằng Tử Thần. `遊禍` Du Họa có **phép Q6 riêng**: Hán WYG_006-22b..23a `正月起巳逆行四孟`, Việt Tập I p499. Nguồn đã có bảng Chi tháng × Chi ngày đủ 12 tháng và Hán oracle độc lập; source compiler mới nhận đúng bảng Hán/Việt này bằng chính factor pass chung, không suy từ vắng tên hoặc từ một thần có chữ “họa”.

## Hợp đồng nguồn, giới hạn ngày và hồi quy

- `q11-original-section-closure.ts`: nguồn Q11 `SECTION_32` thành **một** contract `RULE_GOC` đúng `12 Yi + 15 Ji` theo thứ tự Hán, mỗi rule production phải có **đúng một ref Việt p852 và một ref Hán 15a**. `q10-q11-source-consistency.ts` đối chiếu riêng `QUY_TAC_GIAI_TRU`, không dựng thêm engine tính ngày và không thay thứ tự Q10/Q11. `han-source-discrepancies.ts` tiếp tục ghi Thiên Nguyện là phần thêm **chỉ ở Việt**; không che Hán Q10.
- Tất cả leaf phụ thuộc Chi tháng (Trực Q4, phép Q5/Q6, Q20) phải `UNKNOWN` **cho toàn ngày có tiết Jie đổi tháng**, không quyết từ chính ngọ. `除神` (`五離`) là yếu tố Q5 **theo Chi ngày cố định**, nên vẫn kiểm được true/false trong ngày Jie. Trong các ngày không giao tiết, **8 tháng không vướng quẻ Thiên Đức/Hợp** có thể khóa mệnh đề gốc Q11; **4 tháng quẻ** vẫn `UNKNOWN`. Cả hai trường hợp `duocKetLuanNgay=false` vì **Q10 0/31** điều khoản phô chú/ngoại lệ chưa chứng minh toàn ngày.
- `q11-original-release-section-32.spec.ts` **7 kiểm thử**: chính xác 12 Yi/15 Ji Hán và Việt p852–853; registry sai khác Thiên Nguyện với anchor `15a`; bảng Q6 Du Họa Chi tháng/Chi ngày và hai tham chiếu Việt/Hán; **720 Chi tháng ×60 CanChi** với Trực Kiến/Bình/Thu/Trừ/Khai và các Tử Thần/Tử Khí khác nhau, Q5 Trừ Thần fixed, Du Họa 60/720 matches, **480/720** full-source và **240/720 UNKNOWN**; **365 ngày 2026**, **36 Jie trong 3 múi giờ**, **29 truy vấn hai chiều** đúng một factor pass/ngày, thử nguồn Hán giả, fake Thiên Nguyện, thiếu/trùng rule hoặc fake verdict.
- Sau merge với §34–35: chứng nhận nguyên văn **62→63/73** mục Q11, **19/73** đủ phép nguồn phổ quát cho ngày ổn định mọi tháng (không tăng), **11→12** mục thêm được khóa có điều kiện trong tám tháng không-quẻ. Code **765 rule** giữ nguyên; audit **698 Q11 source-locked/688 readable/67 outside/10 unresolved** không đổi. **Q10 0/31** full-day oracle, không chọn ngày, không kết luận ngày cát hung.
