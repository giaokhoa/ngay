# D8 — Tra cứu 73 mục Q11: kiểm kê code, không đánh đồng với độ đầy đủ của sách

**Trạng thái:** chức năng tra nguồn chỉ đọc, không phải chọn ngày; thêm một API metadata duy nhất và bổ sung vào giao diện Tra cứu nguyên thư có sẵn. Chỉ dùng một tác phẩm Hiệp Kỷ, bản Việt và Hán như hai chứng bản.

## Hợp đồng công khai và giới hạn

Hán Quyển 11 `用事` có 73 đề mục theo mục lục đã pin; sách quy định tra ngày→việc và việc→ngày dùng chung quan hệ thần sát–Dụng sự. Hiện source registry chỉ có **38 crosswalk với code, 35 mục chưa có**, không tương đương số rule nguồn đã được đọc hết. Quyển 10 `鋪註條例` yêu cầu cân–ngoại lệ, còn khoản PC23 [thiếu câu Việt tương ứng](d1-q10-pc23-vietnamese-omission.md).

`GET /book/volumes/11/code-evidence-audit` dùng đúng `kiemKeRuleNguonQ11` và `MUC_NGUON_PHO_CHU_Q10`, trả **duy nhất metadata** đã được kiểm, không thêm 73 evaluator, không gọi calendar/factors/selection và không nhận ngày sinh:

- 73 mục theo thứ tự gốc, định danh Hán, `coCrosswalk`, và trên từng mục: số **rule trong code**, số có ref Q11 đã khóa, số có phương pháp đọc, số code rule chưa có phương pháp, số code rule không đáp ứng nguồn gốc nguyên bản Q11; không tiết lộ nội dung từng rule hoặc kết luận ngày.
- Tổng các **quy tắc code** hiện tại: 765 (624 có ref Q11 đã khóa; 141 không đủ gốc Q11); trong 624 có **441** phương pháp đã đọc, còn **183** chưa có phương pháp. Không diễn giải `441/624` như tỉ lệ số hóa sách!
- Q10: 31 khoản gốc, hiện **0 khoản có oracle đầy đủ** theo `DA_TEST_ORACLE` + fixture test độc lập; PC23 bị chặn nguồn; không suy mệnh đề PC23 áp vào tất cả 73 đề mục.
- API có marker chính xác `KIEM_KE_CODE_SOURCE_ONLY_KHONG_PHAI_DO_PHU_SACH_HAY_NGAY_TOT`, **không** có `ngayTot/ngayXau/xepLoai/duocTuyen`. Các dòng theo thứ tự 73 là source identities, không phải danh sách lựa ngày được sắp hạng.

Giao diện `/tra-cuu` nay kèm **một đoạn giải thích chung** với các con số thực tế và bên cạnh mỗi mục một dòng kiểm kê code (nếu đã tải được). Luôn ghi rõ "chưa chứng nhận đủ mệnh đề nguyên thư" hoặc "chưa có crosswalk quy tắc". Khi API thất bại vẫn còn mục lục nguồn, không suy mệnh đề trống nghĩa là ngày xấu.

## Kiểm thử và bảo toàn

- API: 4 tests direct + HTTP qua app thật, kiểm 73/38/35, 765/624/441/183/141, Q10 31/0/PC23, phân hoạch từng mục, không lộ mã quy tắc riêng tư/không trả verdict, endpoint mục lục gốc vẫn hoạt động.
- Web: 2 tests mới kiểm đúng source marker/73 thứ tự/phân hoạch và từ chối dữ liệu bị sửa hoặc đảo mã; frontend hiện trạng thái trước khi người dùng bấm, UI dùng cùng route `/tra-cuu` hiện có.
- Không thay production `date-selection`, các kết quả legacy tiếp tục có cảnh báo từ [D5](d5-legacy-outcome-scope.md), không cần DOB cho tra cứu sách.

Xem [Q11 original source catalog](d1-q11-73-han-source-index.md), [Q10/Q11 readiness gate](d4-q10-q11-source-readiness-gate.md), [current Q11 code audit](d4-q11-rule-implementation-coverage-audit.md) và [ADR 0014](../decisions/0014-product-first-complete-system.md).
