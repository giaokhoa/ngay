# D4/Q10 Bình nhật (平日／死神) tháng Hợi — phép cân Kị riêng theo ngày, chưa luận cả ngày

**Tình trạng 02/12/2026: đã biên dịch MỘT nhánh Q10 Hán–Việt cụ thể (tháng Hợi + Trực Bình), gắn cổng nguồn chung Q10/Q11 và hai API/Web. Không công bố ngày Nên/Kị cuối cùng: 0/31 điều lệ Phô chú Q10 đủ oracle cả ngày, #388 vẫn OPEN.**

## Hai chứng bản được mở trực tiếp

Đã xem **ảnh PDF gốc người dùng tải lên**, tập 1 trang in **790–793/PDF 797–800**, tiêu đề **NGÀY BÌNH – TỬ THẦN**. Hán văn gốc **KR3g0051_010.txt** đoạn **WYG_010-31a..33b**, SHA256 \`48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5\`; Q11 WYG_011 toàn 73 mục SHA256 \`b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be\`.

**Chính nguồn, KHÔNG là bảng điểm do phần mềm bịa:**

- Q10 heading \`平日(死神/)\` liệt kê nhiều việc Kị và phần \`又為死神\` Kị riêng.
- Q10 **WYG_010-32a**: \`寅申巳亥月值相日亥月又值時德六合止忌安撫邊境選將訓兵出師求醫療病餘皆不忌\` (nguyên văn xuống dòng trong folio). Bản Việt in trang 791/PDF798 ghi tương ứng **tháng Hợi, Tướng trực, Thời Đức, Lục Hợp; chỉ giữ Kị an phủ biên cảnh, chọn tướng luyện binh, xuất quân, cầu thầy chữa bệnh**, còn lại không Kị vì _nhánh Bình/Tử Thần_.
- Q10 **WYG_010-32b..33a** nhấn mạnh \`亥月值相日又值時德六合即不與德願併其吉已足勝凶故止忌軍事療病餘皆不忌\`: **không cần giả định hội Đức hay Nguyện** cho nhánh tháng Hợi; tương đương bản Việt in trang 792/PDF799.
- Q10 **WYG_010-33b..34a** trình bày sáu đẳng; không được áp sáu đẳng chung vào mọi ngày hoặc bỏ các Kị chuyên biệt đã nêu. Bản Việt in trang 793/PDF800 cũng giới hạn Kiến/Phá/Chuyên Kị ngoài sáu đẳng.

**Phải giữ UNKNOWN ở các tháng khác:** tháng Thân gặp Nguyệt Hại và điều kiện hội \`天德月德合\`, bản Việt in trang 791 ghi cách diễn đạt Đức/Hợp khác, không lấp sai khác; tháng Dần/Tị/Tý theo Nguyệt Hình, tháng Thìn/Tuất/Sửu/Mùi theo Nguyệt Sát, Mão/Dậu/Ngọ có điều kiện Đức/Hợp riêng. Đoạn chứng nguồn này **chưa phân giải đủ** các hội đó theo toàn ngày.

## Logic được khóa, không ngụy tạo verdict

\`apps/api/src/evaluation/q10-ping-hai-month-balanced-source-day.ts\` đọc **cùng một** Q10 calendar context và 73 Q11 source original-section certificates đã qua \`q10-q11-source-day-bundle.ts\`. Trong ngày dân sự địa phương không giao tiết đổi tháng:

- Nếu **Trực Bình + Chi tháng tiết Hợi**: nhận đúng một nhánh Hán Q10 \`亥月…其吉已足勝凶\`. Tìm riêng những **mệnh đề Kị Q11 ghi chữ Hán chính xác \`平日\` hoặc \`死神\`** và chứng thư Q11 đã xác nhận trùng; không dựa vào phép đồng danh giả hay tên UI. Với **Q11 §20 \`安撫邊境\`, §21 \`選將訓兵\`, §22 \`出師\`, §36 \`求醫療病\`**, **giữ Kị của chính Bình/Tử Thần**. Với đề mục khác chứa Kị Bình/Tử Thần, Q10 cho **giải riêng Kị do hai nguồn đó**. Không đụng tới những Kị gốc còn lại, nhất là chuyên Kị có \`與德合赦願併猶忌\`.
- Nếu **Trực Bình nhưng không thuộc tháng Hợi**: \`BINH_NHAT_NGOAI_THANG_HOI_CHUA_KHOA_NHANH_KHAC\`. Không mượn nhánh Hợi để miễn Kị.
- Nếu **ngày dân sự chứa Jie đổi Chi tháng**: \`CHUA_DU_CHUNG_CU_GIAO_TIET\` bất kể Trực lúc giữa ngày; **không giải Kị** bằng dữ liệu buổi trưa.
- Nếu không phải Trực Bình, không tự suy có Nên; số mệnh đề Kị Bình/Tử Thần được miễn/giữ bằng nhánh này đều 0.

Các trường kết quả \`soKyNhanToDuocGiaiRieng\`, \`soKyNhanToVanGiu\` là **số mệnh đề nguồn có phạm vi** (không phải số ngày, điểm tốt, thứ hạng và không trừ vào mọi Kị gốc!). \`duocPhepKetLuanCaNgay=false\` và \`duocPhepGhiNenKy=false\` ở mọi cấp; \`Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE\` vẫn nằm trong mỗi cổng việc.

**Kiến trúc không nhân đôi:** cổng \`q10-q11-source-consistency.ts\` tái tính chứng thư từ đúng cùng một bundle, chặn giả ngày/mục/trạng thái/permission; cổng \`q10-q11-readiness-gate.ts\` đưa đúng các cặp thuộc **mục Q11 được hỏi** vào nguồn sẵn sàng cho Phô chú tương lai, không mở cổng thành công. REST \`GET /book/volumes/11/day-source-evidence\` và \`GET /book/volumes/11/activity-source-range\` xuất **cùng** kết quả theo ngày và theo việc; Web hiện mục nguồn Hán/Việt và không chọn ngày. Client kiểm source/permission/counters và không nhận tình huống đổi Hợi thành Thân để giả ngày Bình đủ điều kiện.

## Chứng minh/kiểm thử

- Bản Hán SHA byte-exact, nguyên câu Hán, 4 mục giữ Kị và PDF gốc Việt p790–793; không lấy điểm số từ folklore.
- **365 ngày năm 2026 + 366 ngày nhuận 2028**: so Trực Q4 và Chi tháng theo tiết, đối chiếu từng mục Kị Q11 đã xác nhận; không bỏ Kị quân sự và cầu y, không giải cả ngày.
- **12 Jie đổi tháng × 3 múi giờ IANA**: mọi nhánh giữ UNKNOWN và không ghi Kị/Nên.
- Hai luồng ngày↔việc dùng một factor pass và cùng chứng thư, đúng 73 mục; các phép giả Kị, giả section, giả số lượng, giả mở cổng bị từ chối.
- Route HTTP Nest thật và kiểm payload Web, giữ quyền kết luận **false** kể cả khi một Kị nhân tố được giải riêng.

## Công việc còn nguyên

**Issue #388 vẫn mở.** Chưa có bảng/ngữ pháp đầy đủ cho tất cả nhánh Bình của các tháng còn lại, mọi Trực/nhân tố, phép sáu đẳng theo điều kiện Đức/Hợp/Xá/Nguyện, các khoản PC01–31 và ngoại lệ giờ/hướng/người. **Không được nâng Q10 từ 0/31 oracle Phô chú toàn ngày** hay phát hành bộ tuyển trạch ngày dựa trên nhánh cục bộ này. Đối chiếu thêm #377, #390, #395 trước các phép liên quan.
