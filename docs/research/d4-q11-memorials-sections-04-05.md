# D4 — Q11 §§4–5: Dâng sớ, dâng biểu chương, 9/11 Nghi và 15 Kị

**29/11/2026.** Hai hợp đồng được chứng nhận **đủ chữ Việt–Hán**, chưa đủ mệnh đề ngày vì **臨日 Lâm Nhật không có original-day oracle độc lập**. Sau merge: **25/73 mục Q11 đủ trọn văn bản**, **13/73 mục đủ nguồn trên mọi ngày không giao tiết**, thêm bảy mục đầy đủ có điều kiện trong tám tháng có Can ngày. Q10 **0/31 full-day oracle**; không được phán ngày.

## Chứng bản Việt–Hán

Ảnh canonical **Việt Tập I trang in 845 / PDF page 852** đã được mở trực tiếp, đối chiếu Hán Q11:

- **§4 DÂNG SỚ, DÂNG BIỂU CHƯƠNG (DÂNG SỚ THỤ PHONG)**: Hán WYG_011-6b, nhan đề đầy đủ **上冊進表章(上冊受封同/)**, trong khi danh mục hiển thị ngắn **上冊進表章**. **9 Nghi** 宜天徳月徳天徳合月徳合天赦天願臨日福徳開日; **15 Kị** 忌月建月破平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢往亡. Dấu ngoặc trong nhan đề Hán là chú thích phạm vi, không phải một mệnh đề ngày.
- **§5 DÂNG BIỂU CHƯƠNG**, Hán WYG_011-7a, tên 上表章: **11 Nghi** 宜天徳月徳天徳合月徳合月空天赦天願臨日福徳開日解神, cùng **15 Kị** như §4. §5 có thêm **月空 Nguyệt Không** ở giữa Đức Hợp và Thiên Xá, cùng **解神 Giải Thần** ở cuối. Không chuyển hai Nghi này vào §4.

## Chứng minh nguồn và ranh giới

Sáu Nghi đầu §4 (Thiên/Nguyệt Đức, hai Đức Hợp, Thiên Xá, Thiên Nguyện) tái sử dụng Q5 source verifier của §10. **臨日 Lâm Nhật** giữ danh tính **Q11:SOURCE:臨日** và kết quả **CHUA_DU_CHUNG_CU**, không mượn công thức 王日 hoặc 官日.

**福徳 Phúc Đức** Q4 Việt Tập I **p308**, Hán Q4 福德, ứng vị trí **Trực Mãn** nhưng là một tên Nghi riêng, không cấp quyền “Nên” cho hoạt động khác; 開日 Khai theo 12 Trực. §5 thêm **月空 Nguyệt Không Q5 Việt p402**, Can ngày ứng Chi tháng theo bảng Nhâm–Canh–Bính–Giáp luân phiên bốn tháng qua **cùng extended Q5 verifier**; **解神 Giải Thần Q5 p462**, Hán WYG_005-59b..60a, Chi ngày theo Chi tháng, hai tháng liền nhau ứng Thân, Tuất, Tý, Dần, Thìn, Ngọ.

15 Kị của hai mục: Nguyệt Kiến (Trực Kiến Q4), Nguyệt Phá Q20 Việt Tập II p311; Trực Bình/Thu/Bế Q4; Kiếp/Tai/Nguyệt Sát, Nguyệt Hình/Nguyệt Hại, Đại Thời/Thiên Lại, Vãng Vong Q6 p550; Nguyệt Yểm Q4; Tứ Phế Q5 hai cặp Can Chi–mùa. Các phép dương tính và âm tính đều source-verified, không suy từ việc factor vắng trong danh sách.

- **Ngày không giao tiết thuộc tám tháng có Can ngày Thiên Đức:** §4 kiểm được **8/9 Nghi, 15/15 Kị**; §5 **10/11 Nghi, 15/15 Kị**. Hai mục vẫn không source-complete vì Lâm Nhật.
- **Bốn tháng Mão/Ngọ/Dậu/Tý:** thêm hai Nghi Thiên Đức và Thiên Đức Hợp UNKNOWN vì nguyên Q5 chỉ ghi phương quẻ và ô trống, thành **ba Nghi UNKNOWN** gồm Lâm Nhật. Không biến thiếu nguồn thành kết luận “không Nên”.
- **Ngày giao tiết đổi Chi tháng trong IANA:** toàn bộ 9/11 Nghi và 15 Kị đều UNKNOWN cho **cả ngày dân sự**, không lấy phép tháng ở giữa trưa làm kết luận cả ngày.

Hai hợp đồng source-only đi qua **một compiler Q11**, cùng factor pass, backend consistency, API và web kiểm đúng **nhan đề Hán đầy đủ của §4 và tên hiển thị ngắn**, chặn giả Lâm Nhật có phép ngày, thừa/thiếu Nghi/Kị, bịa raw rule, giả hoàn tất hay phán ngày. **duocKetLuanNgay=false trong mọi trường hợp** vì Quyển 10 chưa đủ phép cân Cát/Hung và ngoại lệ.

## Kiểm thử và còn thiếu

**720 = 12 Chi tháng × 60 Can Chi**, nguồn Q5 Nguyệt Không, Q5 Giải Thần, Q4 Phúc Đức, sáu Nghi Q5, 15 Kị; **365 ngày thực năm 2026**, **36 mốc giao tiết (12×3 múi giờ IANA)**, **29 ngày truy vấn hai chiều mỗi mục**, một factor pass/ngày. API/web mutation tests từ chối sửa nguyên văn, giả dương tính/âm tính Lâm Nhật, giả hoàn thành ngày hoặc nguồn Q10.

**Chưa xong:** 48/73 Q11 chưa có toàn văn song bản, §38 thiếu Huyết Kị oracle, §4/5 thiếu Lâm Nhật, Q10 0/31 full-day và các quyển về giờ/hướng/người chưa hoàn tất. Tham khảo [§10](d4-q11-upright-section-10.md), [§§23/24](d4-q11-official-posts-sections-23-24.md), [Q5 bảy Nghi](d4-q5-seven-yi-original-oracles.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md).

**Cập nhật 01/12/2026 — Lâm Nhật 臨日 Q6:** [Việt I p479–480/PDF486–487, Hán WYG_006-6b..7a](d4-q6-lam-nhat-author-corrected-four-q11-yi.md) cho 12 Chi ngày theo tháng tiết khí; chính tác giả bác lịch cổ Kị dân/kiện tụng. Lá Nghi Lâm Nhật §4/§5 có phép TRUE/FALSE ngày không giao tiết, vẫn UNKNOWN khi giao Jie, trong bốn tháng thiếu quy tắc quẻ Thiên Đức/Hợp các Nghi tương ứng vẫn UNKNOWN. Không mở phô chú Q10; Q10 0/31 full-day.
