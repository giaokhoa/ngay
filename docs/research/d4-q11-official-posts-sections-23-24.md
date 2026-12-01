# D4 — Quyển 11 §§23–24: Lên quan nhậm chức / Làm chính sự, thân dân

**29/11/2026 — 19/73 mục Q11 khóa trọn văn bản Việt–Hán; 12/73 mục đủ điều kiện Q11 trên mọi ngày ổn định, thêm bốn mục đủ có điều kiện trong tám tháng có Can ngày. Q10 vẫn 0/31 khoản đủ full-day oracle, mọi ngày duocKetLuanNgay=false.** Hai mục mới khóa nguyên văn nhưng còn bốn Nghi chưa có phép kiểm nguyên thư theo ngày.

## Hai chứng bản

Ảnh canonical Việt Tập I trang in **850 / PDF page 857** đã trực tiếp mở; Hán nguyên bản Quyển 11 **WYG_011-12b**.

- **§23 上官赴任 — LÊN QUAN NHẬM CHỨC**, 18 Nghi: 宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日官日守日相日臨日建日吉期天喜開日; 15 Kị: 忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓往亡.
- **§24 臨政親民 — LÀM CHÍNH SỰ, THÂN DÂN**, cùng 15 Kị; 19 Nghi, tức thêm **六儀 Lục Nghi ở cuối**: 宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日官日守日相日臨日建日吉期天喜開日六儀.
- Giữ rõ danh tính 官日 (Quan Nhật), 守日 (Thủ Nhật), 相日 (Tướng Nhật), 臨日 (Lâm Nhật) là **bốn Nghi khác nhau**. Q10 có chỗ chuyển chú/cách gọi 官日 với 王日, chưa khóa phép ngày độc lập từng danh tính; **không lấy Vượng Nhật làm oracle thay cho cả bốn**.

## Phép nguồn và giới hạn

Mười bốn Nghi §10 dùng lại cùng compiler Q11: Q5 Thiên Đức/Nguyệt Đức/hợp, Thiên Xá/Thiên Nguyện, Nguyệt Ân, Tứ Tướng, Thời Đức, Vượng Nhật, và Q4 Kiến/Khai/Cát Kỳ/Thiên Hỷ. **§24 Lục Nghi 六儀** dùng Q4 Việt Tập I in p353, Hán Q4, vòng 12 Chi tháng→Chi ngày (cùng vị trí Yếm Đối/Chiêu Diêu nhưng danh tính không đồng nhất).

Mười ba Kị §10 dùng chung bảng Q4/Q5/Q6/Q20. Thêm **五墓 Ngũ Mộ Q5 Việt p435** đọc **cả Can+Chi ngày** theo tháng, và **往亡 Vãng Vong Q6 Việt p550** đọc Chi ngày theo tháng, không đồng nhất với 氣往亡 p555. Trên ngày không giao tiết thuộc tám tháng có Can ngày, đã kiểm được **14/18 Nghi của §23**, **15/19 Nghi của §24** và **15/15 Kị**, nhưng bốn danh tính Quan/Thủ/Tướng/Lâm giữ CHUA_KHOA/UNKNOWN. Trong bốn tháng Mão/Ngọ/Dậu/Tý còn thiếu hai Nghi Thiên Đức và Thiên Đức Hợp có nguồn phương quẻ, tổng sáu Nghi UNKNOWN.

Ngày giao tiết đổi Chi tháng trong một ngày dân sự IANA: **toàn bộ 18/19 Nghi và 15 Kị UNKNOWN**. Không lấy điều kiện giữa trưa làm phép cả ngày. Hai hợp đồng nguyên bản là **source-only** trong cùng compiler Q10/Q11, không thêm vertical, rule Nên/Kị, endpoint hay engine. **Không có quyền đưa ra ngày tốt/xấu.**

## Kiểm chứng

- **720 = 12 Chi tháng × 60 Can Chi**, 15 Kị kiểm đúng cả khớp/không khớp theo nguồn §10/Q5 Ngũ Mộ/Q6 Vãng Vong; Q4 Lục Nghi kiểm riêng §24; bốn Nghi chưa có oracle luôn UNKNOWN. Không lấy sự vắng mặt thần sát làm phép chứng âm tính nếu thiếu nguồn.
- **365 ngày thực năm 2026**, một factor pass/ngày. **36 ngày giao tiết = 12 tiết × 3 múi giờ IANA**, **29 ngày tra hai chiều** cho từng mục. Backend consistency dựng lại chứng cứ; HTTP API và web bác việc sửa Hán văn, giả kết quả của Nghi chưa khóa, giả hoàn tất nguồn hoặc cấp quyền phán ngày.
- Sau thay đổi **19/73 mục Q11 đủ văn bản**, nhưng chỉ **12/73 mục có mọi mệnh đề Q11 chứng được trên mọi ngày ổn định**, cộng 4 mục đủ có điều kiện ở tám tháng Can ngày. **Q10 0/31 full-day**, §38 thiếu 血忌, còn 54/73 Q11 chưa có full-text proof.

Liên quan: [§10](d4-q11-upright-section-10.md), [Q5 phương quẻ](d4-q5-seven-yi-original-oracles.md), [§31 Ngũ Mộ](d4-q11-bed-placement-section-31.md), [Q4 Lục Nghi](q4-aliases-bat-tuong.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md).

**Cập nhật 01/12/2026:** [Quyển 5: Thủ nhật 守日 hiệu chính theo lời biện giải trong nguyên thư](d4-q5-guard-day-author-correction.md) đã có kiểm điều kiện Nghi Q11 độc lập cho riêng §23 và §24: Xuân Thìn, Hạ Mùi, Thu Tuất, Đông Sửu. Vẫn `UNKNOWN` với ba tên riêng **官日, 相日, 臨日** và ngày đổi tháng Jie. Không dùng Vương Nhật làm alias Thủ nhật, không cấp Q10 Nên hay tuyển ngày.

**Cập nhật 01/12/2026 — Quan nhật 官日 không được đảo với Vương nhật 王日:** [Quyển 5 Việt I p426–429/Hán WYG_005-34b..36a, bảng nguồn và lời bình 不如舊說為高](d4-q5-official-day-original-not-swapped.md) xác minh trực tiếp Quan nhật Xuân Mão, Hạ Ngọ, Thu Dậu, Đông Tý là lá Nghi nguồn §§23/24. Quan nhật khác Vương nhật Xuân Dần, Hạ Tỵ, Thu Thân, Đông Hợi. Hai nhãn **相日, 臨日** và câu ghép khác vẫn UNKNOWN; Q10 0/31 full-day oracle, không tuyển ngày.

**Cập nhật tiếp 01/12/2026 — Tướng nhật 相日 và Dân nhật 民日 là hai vị trí KHÁC:** [Quyển 5 Việt I p427–429/Hán WYG_005-34b..37a, bảng 四序相氣 và biện luận 巳陽...故為相也, 午隂...故為民也](d4-q5-minister-day-not-commoner-day.md) xác minh lá Nghi Tướng nhật §§23/24: Xuân Tỵ, Hạ Thân, Thu Hợi, Đông Dần. Cả Quan/Thủ/Tướng ở mức mệnh đề Q11 giờ đều có phép ngày nguồn; **Lâm nhật 臨日** vẫn UNKNOWN, câu ghép §8 chưa khóa và Q10 0/31 đầy đủ, không chọn ngày.

**Cập nhật 01/12/2026 — Lâm Nhật 臨日 Q6:** [Nguồn Việt I p479–480/PDF486–487, Hán WYG_006-6b..7a](d4-q6-lam-nhat-author-corrected-four-q11-yi.md) xác nhận 12 tháng→Chi ngày, **khác** Quan/Thủ/Tướng Q5. Cả bốn Nghi nguyên bản riêng ở §§23/24 có phép nguồn theo ngày không giao Jie, nhưng ở tháng thiếu chứng quẻ Thiên Đức/Hợp và ngày giao Jie vẫn UNKNOWN. Q11 41/73 mục xác nhận toàn mệnh đề trên 2026-11-29; Q10 0/31 phô chú cuối, không chọn ngày.
