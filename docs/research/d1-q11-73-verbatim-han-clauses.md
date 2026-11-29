# D1/D4/D8 — Toàn bộ nguyên văn Hán Nên/Kị 73 mục Quyển 11: corpus, không phải bộ chọn ngày

**Trạng thái:** đã nhập và khóa **nguyên văn Hán của 73 mục**, **chưa** đối chiếu đầy đủ bản Việt cho từng đoạn, chưa phân tách đầy đủ điều kiện hay hoàn tất oracle Q10. Đây là **tài liệu nguồn cấp một**, không có xếp hạng, không có kết luận ngày.

## 1. Nguyên tắc thiết kế lấy từ chính sách

Hán **Quyển 11 用事**, phần lời dẫn tại WYG_011-1a..1b, tách hai hướng cùng một sách:

> 鋪註萬年書則以事為經以神為緯，選擇吉日時則以神為目以事為綱……鋪註以事序而選擇由事起也

Hệ thống đã có **lịch một ngày → chứng cứ cho các việc** và **một việc → chứng cứ trên nhiều ngày**, dùng cùng bộ factor và gate Q10/Q11. Để thực hiện đúng luồng ấy, danh mục 73 mục cần có **chữ gốc**, độc lập với 38 bộ quy tắc di sản. Danh mục tiêu đề đơn thuần, hoặc tổng số rule code, không đủ để biết đã bỏ sót câu nào trong nguyên thư.

## 2. Chứng bản và phương pháp lấy chữ

- File Hán WYG/Kanripo gốc đã ghim `KR3g0051_011.txt`, revision `8b5522eb0299afbd575f1cb556e972c71c40c42a`, **SHA-256 `b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be`**.
- Bản nguyên tệp được giữ tại `apps/api/src/sources/source-archive/KR3g0051_011.txt`; **không** dùng OCR hoặc bản web thay thế. Script `scripts/generate-q11-han-clauses.py` chứng minh lại hash, thứ tự đúng **73** tiêu đề, trang WYG bắt đầu và câu `宜`, `忌`, rồi sinh TypeScript `hiep-ky-q11-han-clause-ledger.ts`. Dữ liệu sinh chỉ nối các dòng do sách xuống trang, không đổi chữ Hán/tự tách tên thần sát. Archive vẫn giữ đủ vị trí xuống dòng và page-break.
- Có đúng **73 câu `忌`**, với sáu mục **không có dòng `宜` riêng**: **§30 遠迴, §37 療目, §38 針刺, §47 鼓鑄, §48 苫蓋, §67 乘船渡水**. Không thể tự tạo một dòng Nên rỗng rồi suy **mọi ngày đều Kị**.
- Quyển 11 có **lời kết chung** ở WYG_011-26a:

> 右用事與宜忌相為經緯療目針刺無宜日與療病同也鼓鑄苫蓋無宜日與修造同也遠迴乘船渡水無宜日除所忌之外無日不宜也

Tác giả chỉ rõ các mục không có ngày Nên riêng có quan hệ với trị bệnh/sửa làm tương ứng; riêng đi xa và vượt sông, **ngoài điều kiện bị Kị, không mặc nhiên không nên**. Đây là **chỉ dẫn liên mục** trong sách, không phải sáu bộ luận tách biệt.

- Các cụm `又天恩與驛馬天馬建日併者` (ví dụ §12) và `壬日止忌開渠卯日止忌穿井` (§56) còn là **điều kiện hợp/có phạm vi**, không được token hóa thành các yếu tố Nên/Kị độc lập khi chưa làm rõ logic và Q10.
- Một số mục `忌無` là **chữ nguyên văn**, không được nâng thành tuyên bố “ngày nào cũng tốt” khi Quyển 10 và quyền hạn áp dụng của người/phương hướng/thời khắc chưa hoàn tất.

**Bản Việt:** Tập I trang in **839** (PDF 846) là lời mở Quyển 11 đã được đối chiếu theo [danh mục](d1-q11-73-han-source-index.md); nhiều đoạn Nên/Kị Việt của cả 73 mục **chưa** được khóa tương ứng từng câu. Không tuyên bố bản Hán đầy đủ là oracle hai chứng bản hoàn chỉnh.

## 3. Tích hợp kiến trúc, không xây 73 endpoint/bộ máy

- **Dữ liệu nguồn:** `NGUYEN_VAN_HAN_73_MUC_Q11` đánh số, giữ heading và WYG anchor của `DANH_MUC_73_DUNG_SU_Q11`, bản chép `nenHan: string | null`, `kyHan`; `LOI_KET_CHUNG_HAN_Q11` giữ nguyên chỉ dẫn cuối quyển.
- **Tra sách không cần ngày:** đúng **một** endpoint `GET /book/volumes/11/original-clauses?maMucNguon=Q11:SECTION_XX`, từ chối ID sai, công khai **một mục Hán**, nhãn chưa đủ bản Việt/Q10, `duocKetLuanNgay=false` / `duocPhepPhoChu=false`. Không trả 73 mục như 73 nguồn luận máy.
- **Giao diện:** đúng **một selector**, có thể đọc §12 宣政事 (chưa có crosswalk) như §33 沐浴 hoặc §67 乘船渡水. Không cần ngày sinh, không yêu cầu chọn ngày, không gọi factor. Giữ nguyên form tra **chứng cứ theo một ngày** liền kề để người đọc thấy rõ hai lớp riêng.
- **Không thay kernel/production:** 614/624 rule code Q11 có phương pháp đọc chỉ là phân loại tính toán; không tự nâng thành “đã cài đủ 73 mục Hán”, càng không chứng nhận đủ 31 khoản cân Q10. Mọi tính toán nguồn và ngày tốt/xấu giữ gate chặn.

## 4. Kiểm thử độc lập

- Kiểm **SHA-256** nguyên tệp, **73** tiêu đề Hán, thứ tự nguồn, trang WYG chính xác, **toàn bộ chữ 宜/Kị** từ tệp ghim so với từng bản ghi TypeScript (không chỉ chuỗi con hoặc số dòng).
- Kiểm 6 `nenHan=null` và nguyên văn lời kết, gồm §67 `忌招搖咸池八風九坎觸水龍`. Kiểm §12 có `又` tổ hợp, §33 `忌伏社日`, §53 `母倉`, §71 `土王用事後`, và 35 mục chưa crosswalk vẫn truy được chữ gốc.
- Kiểm API trực tiếp cho 73 mục và HTTP trên §12/§67, ID không hợp lệ trả 400, mục lục 36 quyển vẫn hoạt động, không lộ dữ kiện riêng hay kết luận ngày.
- Kiểm frontend selector nguồn **không ngày**, từ chối payload giả đã phô chú/đã kết luận, giữ nguyên lời dẫn Hán chưa kiểm chứng bản Việt.

## 5. Tiêu chuẩn **chưa được đáp ứng** để coi là hoàn thành theo nguyên thư

Muốn khóa toàn bộ một mục Q11 phải có thêm các tầng: **(a)** Hán–Việt từng dòng, ký hiệu điều kiện `又`/`止`/`後` và chú liên mục được kiểm riêng; **(b)** mỗi tên thần sát hoặc điều kiện lịch có method/source oracle chính xác; **(c)** Nên/Kị của **toàn bộ mệnh đề**, kể cả ngoại lệ, được audit; **(d)** các khoản cân/tiêu chí ngoại lệ Q10 áp dụng đúng thứ tự; **(e)** các chuyên luận tương chủ, phương hướng, giờ (Q32–34) khi việc yêu cầu. Không được kết luận bằng số mệnh đề code hoặc 73 đoạn Hán đã chép.

Tham chiếu [ADR 0013](../decisions/0013-book-led-core-flows.md), [roadmap](../implementation-roadmap.md), [kiểm kê rule Q11](d4-q11-rule-implementation-coverage-audit.md) và [cổng nguồn Q10/Q11](d4-q10-q11-source-readiness-gate.md).
