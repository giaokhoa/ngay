# D4 — Kiểm kê quy tắc Q11 đã có trong code, không phải độ phủ toàn sách

**Trạng thái:** kiểm kê triển khai và cổng nguồn của **một bộ Hiệp Kỷ Biện Phương Thư**. Không phải tỷ lệ hoàn thành Quyển 11, không phải nguồn ngày tốt và không mở API kết luận.

## Vì sao không dùng % rule trong code để tuyên bố sách hoàn thiện?

Quyển 11 用事 có **73 đề mục nguồn Hán** theo danh mục đã pin. Repository hiện có **38 đề mục liên kết được** với bộ quy tắc hoạt động cũ và **35 đề mục chưa có crosswalk**. Nhưng một đề mục có crosswalk **không chứng minh đã chép đủ tất cả mệnh đề** của sách. Một quy tắc có source ref và có phép đọc điều kiện **không chứng minh được ngoại lệ, cân cát–hung hoặc kết luận ghi lịch của Quyển 10**.

Do đó `kiemKeRuleNguonQ11` chỉ kiểm kê **các quy tắc hiện có trong code**, đúng thứ tự 73 đề mục:

- `soRuleTrongCode`: số quy tắc lấy từ `DungSuService.layQuyTac`, không phải tổng số mệnh đề của sách.
- `soRuleCoNguonQ11DaKhoa`: những quy tắc có **cả nguồn Việt và Hán Quyển 11**, đúng tên đề mục, đã xác minh; không mạo danh nguyên bản Q11 bằng một quy tắc bổ sung từ Q10.
- `soRuleCoPhepDocTungDieuKien`: tập con có kiểu điều kiện hiện được đọc bởi source-witness interpreter, gồm `TRUC`, `CHI_NGAY`, `CAN_NGAY`, `NGAY_AM`, `THO_VUONG`, cùng nhiều họ factor Q4–Q6/Q20 source-locked (Chi tháng, Can ngày, Can Chi, mùa, Trực, tập Can Chi theo tháng, Địa Nang đính chính), từng nguồn có allowlist; không chỉ bốn yếu tố `O_PHE`, `O_PHE_DOI`, `NGUYET_YEM`, `VANG_VONG`. Có kiểu điều kiện được hỗ trợ **không** đồng nghĩa chứng cứ của ngày đã khớp hoặc toàn đề mục đã đủ nguồn.
- `maRuleChuaCoPhepDoc`: đã khóa nguồn nguyên bản Q11 nhưng điều kiện còn chưa có phương pháp đọc, cần đối chiếu tiếp thay vì lặng lẽ bỏ qua để cho verdict.
- `maRuleKhongThuocNguonQ11`: quy tắc không đáp ứng chuẩn **nguyên bản Q11** (ví dụ bổ sung Q10, sai tên Hán, chưa xác minh), chứ không kết luận rằng bản thân quy tắc đó vô giá trị.

Mỗi đề mục chỉ có một trong hai trạng thái: `CHUA_CO_CROSSWALK` hoặc `CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE`. **Không có trạng thái “hoàn tất Q11”** và không có phần trăm hoàn thành sách.

## Một phép admission nguồn, không nhân 73 evaluator

`q11-source-coverage-audit.ts` đọc cùng `DANH_MUC_73_DUNG_SU_Q11` và `DungSuService` hiện hành, đồng thời **dùng lại đúng** `sourceRuleQ11DaKhoa` của `q11-native-fact-witness.ts`. Như vậy kiểm kê và phép đọc chứng cứ **không có hai chuẩn source khác nhau**.

Các bất biến:

- Rule trùng ID hoặc bị gán sai vertical của đề mục → **throw**.
- `ruleTrongCode = ruleQ11CóNguồn + ruleKhôngThuộcNguồnQ11`.
- `ruleQ11CóNguồn = ruleCóPhépĐọc + ruleChưaCóPhépĐọc`.
- §19 `行幸遣使` có rule Nguyệt yếm bổ sung từ Q10, **không** được đếm thành quy tắc nguồn nguyên bản Quyển 11.
- Các đề mục chưa có crosswalk (§12 `宣政事`, §13 `布政事`, §56/58) vẫn giữ **UNKNOWN**, không đồng nghĩa không Nên/Kị.
- Phạm vi trả về được khóa: `KIEM_KE_RULE_DA_CO_KHONG_PHAI_DO_PHU_HAN_Q11_HAY_ORACLE_NGAY`.

**Cổng kiểm chữ Hán gốc:** [Đối chiếu lexical từng rule](d4-q11-original-han-lexeme-guard.md) nay bắt buộc đúng mục Q11, đúng phía 宜/Kị, đúng chữ Hán/tên khác và vị trí ký tự trước khi tạo positive source witness. Số 614/624 vẫn là quy tắc **code** có method, không phải toàn bộ cú pháp hay phép cân 31 khoản Q10.

## Cập nhật theo các registry đã có oracle (29/11/2026)

Sau các nhóm chứng cứ độc lập Q4–Q6 (bảng Chi tháng, Trực, Can/Chi, Can Chi theo mùa, Tứ Trọng, tháng âm, Thổ vượng) và nguồn liên Quyển 20 Nguyệt Phá, phép đọc chung hiện xử lý **614/624 quy tắc mã hóa có nguồn gốc Q11**; còn **10** quy tắc mã hóa có nguồn Q11 chưa đủ phương pháp. Trong tổng 765 quy tắc code, **141** quy tắc không chứng minh được nguồn Q11 gốc. Mọi mục vẫn **chưa được chứng nhận đủ nguyên văn**, và không phát hành ngày tốt. [Nguyệt Phá liên quyển](d4-q11-q20-nguyet-pha-cross-volume.md), [Q5 Can Chi 5 họ](d4-q11-q5-can-chi-families.md), [Chi tiết Q5](d4-q5-shared-witness.md), [chi tiết Q6](d4-q11-q6-monthly-registry-witness.md).

## Kiểm thử và bước kế tiếp

8 tests trong `q11-source-coverage-audit.spec.ts` đối chiếu danh mục 73, phân hoạch 38/35, số đếm các nhóm, bổ sung Q10, source admission, phương pháp được đọc và thiếu phương pháp, rule trùng/sai hoạt động và source bị chỉnh sửa/không xác minh. Bộ test **không** tạo một ngày tốt, không cộng điểm và không tuyên bố các quy tắc hiện có bao trùm toàn văn.

Tiếp theo phải mở **các điều khoản nguồn Q11 còn chưa đọc được** theo từng nhóm quan hệ và kiểm oracle đầy đủ, rồi mới dùng những đầu vào đó để giải 31 khoản phô chú Q10 và các ngoại lệ. Không dùng số rule đã cài để tự bật production `calendar/date-selection`.

Xem [22 thần sát Kiến trừ Quyển 4 trong cùng kiểm kê](d4-q11-q4-officer-factor-witness.md),
[registry 11 bảng tháng Quyển 6 và thay đổi phạm vi phép đọc](d4-q11-q6-monthly-registry-witness.md),
[chỉ mục Q11 73 mục](d4-q11-one-book-index.md), [tra hai chiều cùng nguồn](d4-q11-dual-source-views.md), [positive witness Q11](d4-q11-native-positive-witness.md) và [ADR book-led](../decisions/0013-book-led-core-flows.md).
