> **D9 43 ROUTES CHỈ TẢI KHI MỞ:** [Route.lazy cho 38 nghiệp vụ + 5 điều hướng, giữ nguồn/nghiệp vụ nguyên vẹn và kiểm AST module/export thực](research/d9-lazy-43-routes-source-safe-build.md). Giảm JS entry Vite 511,91→329,34 kB; gzip 152,28→103,55 kB; không phải LCP thực đo, không phải oracle chọn ngày. **D9 PARTIAL / D4 0/31**.

> **A3 #442 Q11 §36 — ORACLE RANH NGÀY CÓ GIỚI HẠN, CHƯA NGHIỆM THU:** [Đối chiếu Q10 `朔弦朢` WYG_010-71a với Q11 `朔弦望` WYG_011-16a..16b; tách `每月十五日`](research/d4-q11-section-36-independent-civil-oracle.md). Oracle IANA từ timestamp **giả lập được ghi tay**, không import ephemeris nguồn chung, kiểm 4 pha/4 múi giờ/ranh ngày/năm 1900–2100; nguồn Hán có SHA; **đã mở đúng ảnh Việt T1 PDF836/PDF860**, đủ 979 trang, SHA canonical khớp. Dù ngày thiên văn trùng vẫn `CHUA_DU_CHUNG_CU` nguyên thư, `duocKetLuanNgay=false`. **Bridge §36 đọc bundle Q10/Q11 thật + ngày 15/tháng nhuận hiện đại có kiểm giới hạn; 8 related spec 53/53 PASS + public-API noninterference 1/1 PASS, typecheck/build API PASS, CI NOT_RUN; vẫn BLOCKED_SOURCE_DAY_CONVENTION, PR Draft, Q10 0/31**.

# Research Index

> **A3 #442 M3 — Q9/Q12/Q11 §33 SOURCE-ONLY NGÀY:** [Đối Q12 in870/PDF877 + Hán WYG_012-10b, Q9 WYG_009-33a..34b](research/a3-q9-q12-shared-day-context-gate.md). Read-only typed adapter lấy **bundle Q10/Q11 thực**, ba mốc Tam Phục, Hai Xã hòa 2026, Tứ Ly Q9 quanh Đông chí, 12 Jie ×3 IANA; không dùng Canh/Mậu để tự ghi Kị. **VERIFIED_SUBSET, NOT_PRODUCTION_WIRED, focused A3 PASS, CI NOT_RUN**.

> **A3 #442 M4 — Q32 HOUR SOURCE-ONLY:** [Ảnh Việt T2 in667/PDF670, in671/PDF674, in677/PDF680, in683/PDF686; Hán WYG_031-1a..45a](research/a3-q32-iana-hour-source-admission-gate.md). Typed IANA/giờ Tý/leap-day gate, 60 hàng/720 ô **chỉ nguồn hẹp**, Nhâm Tý thiếu Hán, Kỷ Hợi sai header Hán, Quý Đăng Thiên Môn/Tứ Đại Cát vẫn UNKNOWN; **DST nhảy/lặp giờ tại LA đã kiểm, không chọn giờ, NOT_PRODUCTION_WIRED, focused A3 PASS, CI NOT_RUN**.

> **D6 PARITY REGISTRY Q11 THẬT VỚI 38 ROUTES:** [Dùng 73 mục gốc API và 38 URL frontend, không phải fixture giả](research/d6-real-backend-q11-catalog-parity.md). 3 test, 35 mục chưa vertical vẫn source-only; chưa migrate evaluator và **D6 Gate CHƯA ĐẠT**.

> **D7 Q3 HOÀNG PHAN / 豹尾 — ALIAS VÀ SAI KHÁC NGUỒN:** [4 tam hợp, Hán WYG_003-36b..38a, Việt T1 p254–256](research/d7-q3-huangfan-baowei-source-aliases.md). Hán 豹尾, bản Việt in CẨU VĨ; Hán 38a ghi 己 thay vì 巳, giữ nguyên hai nguồn. 6 tests; chặn đếm lặp tên cùng ô Q3, không luận ngày. **D7 Gate CHƯA ĐẠT**.

> **D7 Q3 QUAN PHÙ / SÚC QUAN / BẠCH HỔ — ANNUAL SPATIAL:** [Quan Phù và Súc Quan +4 chi, Bạch Hổ −4 chi, song bản Việt T1 p250–253/Hán WYG_003-33b..35b](research/d7-q3-guanfu-sucquan-baihu-source-only.md). Cùng ô nhưng khác việc; 6 tests, không nhập Q4/day factor hay phán ngày tốt/xấu. **D7 gate CHƯA ĐẠT**.

> **D7 Q3 TANG MÔN, THÁI ÂM/ĐIẾU KHÁCH (NIÊN THẦN):** [Vị trí trước/sau Thái Tuế hai chi, Việt T1 p243–244/Hán WYG_003-28b..30b](research/d7-q3-tang-mon-thai-am-dieu-khach-source.md). Giữ Thái Âm Q3 KHÁC phép 四利三元 同名不同位. 5 tests, không phán ngày; **D7 gate CHƯA ĐẠT**.

> **D7 Q3 THÁI TUẾ/TUẾ PHÁ — ANNUAL SPATIAL SOURCE-ONLY:** [12 chi năm → hai ô đối vị Q2, Hán WYG_003-13b..17a và Việt T1 p222–227](research/d7-q3-thai-tue-sue-pha-annual-spatial-source.md). Chỉ kiểm đồng vị, không nhận DOB/năm dân sự, không phán ngày/hướng tốt/xấu. 5 tests. **D7 gate CHƯA ĐẠT**.

> **D7 Q2 TÁM CUNG BA SƠN HÁN–VIỆT ĐÃ ĐỐI:** [Việt Tập I PDF148–149/p147–148; Hán WYG_002-2b..3a pin SHA256](research/d7-q2-eight-palaces-dual-original.md). 8 cung ×3 sơn, đối hướng nguồn; bảo tồn sai khác Hán 戊巳 / Việt Mậu Kỷ, không hiệu đính giả. 12 test Q2, không độ la bàn, không kết luận phương/ngày. **D7 Gate CHƯA ĐẠT**.

> **D7 Q2 24 SƠN–HƯỚNG ĐỐI VỊ, CHỈ NGUỒN VIỆT:** [Tập I PDF148/in p147, hình 24 phương vị](research/d7-q2-24-mountain-source-only-context.md). Định danh 4 duy+8 can+12 chi, đúng 12 cặp sơn/hướng, không tự gán độ la bàn hay tốt/xấu; Hán WYG_002 chưa đối chứng từng cặp. **D7 Gate CHƯA ĐẠT**.

> **D8 DEEP LINK ĐẾN ĐÚNG MỤC HÁN Q11:** [D5/D6 việc → nguyên văn Q11 qua query an toàn](research/d8-q11-source-deep-link-j1-j2.md). Chỉ prefills 01–73 theo catalog đã pin, không tự fetch/tạo verdict hay mang DOB, 4 bài chống giả; **D8 Gate CHƯA ĐẠT**.

> **D6 Q11 CATALOG API INGRESS:** [Kiểm 73 IDs thực, 38 vertical không trùng và 35 source-only trước khi public UI dùng payload](research/d6-q11-ingress-catalog-validation.md). Chặn dữ liệu giả/route giả, không tăng mức oracle chọn ngày.

> **D6 43 ROUTES THỰC + IMPORT CONTRACT:** [Test AST createBrowserRouter, 38 vertical gắn registry Q11 nguyên bản + 5 route điều hướng](research/d6-router-real-registration-import-parity.md). Chặn route thiếu, trùng, sai mã và renderer không import; đây là coverage định tuyến, không phải phô chú đã qua oracle.

> **D6 38 LEGACY ROUTES → MỘT CATALOG Q11:** [Ánh xạ source-only, deep-link tháng và giữ đường cũ](research/d6-legacy-canonical-source-links.md). 38/73 mục có vertical, 35/73 không; một mã/route chỉ một source ID, không DOB, không tạo evaluator hoặc phán ngày. **D6 gate CHƯA ĐẠT**.

> **D5 J1/J2 CHUNG CHỨNG CỨ NGUỒN (CHƯA CHỌN NGÀY):** [Tra một việc Q11 trong khoảng 1–31 ngày và mở từng ngày lịch](research/d5-shared-source-range-j1-j2.md). Một kernel hai chiều, 73 mục; mỗi ngày 1 factor pass, giữ UNKNOWN khi 0 Nghi nguồn, không DOB, không xếp hạng. 6 API + 7 web tests. **D4/D5 gate CHƯA ĐẠT**, Q10 oracle 0/31.

> **D4 Q10 PC30 — SAI KHÁC CHỨNG BẢN:** [Hán WYG_010-77a 月厭 Nguyệt Yếm vs Việt Tập I p837/PDF844 Nguyệt kiến](research/d4-q10-pc30-bilingual-nguyet-kien-yem-conflict.md): PC30 BI_CHAN_NGUON, cả hai tên hiển thị API/Web; Hán WYG_010-48b bổ sung đúng **2/8** cặp 亦不從德願所宜 ở nguồn ngày, không cho xóa Nên/Kị; **Q10 0/31**.

> **D4 Q10 PC29 — HAI TIỀN ĐỀ Q6 + BA NGOẠI LỆ Q4/Q5 ĐÃ CÓ TOÁN HẠNG NGÀY, CHƯA KẾT LUẬN TỬ/BẠI:** [Tứ Phế Q5 + Tuế Bạc/Trục Trận Q4 đúng ba tên khoản 29](research/d4-q10-pc29-three-original-exceptions-day.md). 12×60 Can Chi, 365+366 ngày, 12 Jie×3 IANA, cùng bundle Q10/Q11 một factor pass; giao tiết UNKNOWN; không bỏ Kị, Q10 0/31.

> **D4 Q10 PC29–31 — ỨNG VIÊN NGUỒN, KHÔNG CHỌN NGÀY:** [Bảng Q4 Tuế Bạc/Trục Trận, tám cụm Hán PC31 theo Can Chi ngày, không giả tháng âm](research/d4-q10-pc29-pc31-source-day-candidates.md). 60 Can Chi, 8 hàng Q4, 365 ngày; chưa có tháng âm/tháng nhuận hoặc oracle Đức Hợp–Xá–Nguyện, không xóa Kị hoặc tuyên bố mọi việc không Kị.

> **D4/Q6–Q9 THƯỢNG SÓC — HAI GIẢ THUYẾT CAN NĂM THÁNG 1–2 KHÔNG PHÁN NGÀY:** [Ảnh T1 Q6 in556–557/PDF563–564 và Hán Q6 WYG_006-70b/Q9 WYG_009-33a](research/d4-q6-q9-shangshuo-year-stem-epoch-counterfactual.md). Giữ hai Can năm giả định liền kề, kiểm mọi Jan–Feb 201 năm ×3 IANA, 731 ngày, Jie, anti-tamper; giữ chính thức UNKNOWN, #390 vẫn mở, không nhập ngày Kị.

> **D4 Q6/Q9 上朔 — 50/60 NGÀY CHẮC CHẮN NGOÀI CẢ MƯỜI CAN NĂM:** [Q9 WYG_009-33a/b mười Can năm→mười cặp Can Chi ngày, Q6 WYG_006-70b/71a](research/d4-q6-q9-shangshuo-universal-ten-year-stem-day-pair-negative.md). Dù chưa biết mốc Can năm, mọi cặp ngày ngoài 10 cặp Hán Q9 đều phủ định điều kiện cần 上朔. Nhưng Q11 §2 vẫn có 等日, tháng 1–2 vẫn UNKNOWN về Can năm, không cấp Kị/phô chú. #390 còn OPEN.

> **D8 Q10 ĐỌC SÁU ĐẲNG VÀ CHUYÊN KỊ NGUYÊN HÁN TRÊN WEB (02/12/2026):** [GET read-only lời dẫn WYG_010-33b..34a và hai ví dụ Thổ Phủ/Huyết Chi WYG_010-27a/37b](research/d8-q10-six-grade-han-commentary-public-reader.md). Hiện trực tiếp ở trang Tra cứu cùng 31 khoản Q10, có cảnh báo chưa có oracle ngày, không hỏi DOB, không sửa kết luận hoặc tự chấm ngày. Bộ nguồn sáu đẳng và hai ví dụ được dùng chung với PC01. **Q10 0/31 full-day**, #388 vẫn OPEN.

> **D4 Q10 專忌 CHUYÊN KỊ — HAI VÍ DỤ RIÊNG VIỆC TỪ HÁN NGUYÊN THƯ (02/12/2026):** [Thổ Phủ WYG_010-27a 15 cụm xây dựng; Huyết Chi WYG_010-37b chỉ 針刺](research/d4-q10-two-explicit-special-taboo-scoped-han-examples.md). Hai đoạn `又為...專忌...` là chứng thư chữ nguồn, **không phải** 2 phép quyết định ngày hoặc danh mục đầy đủ mọi Chuyên Kị. Gắn vào PC01 sáu đẳng để chống nhầm Kị riêng việc thành Kị chung; Q10 full-day vẫn 0/31.

> **D4 Q10 平日(死神) THÁNG HỢI — NHÁNH CÂN RIÊNG NHÂN TỐ ĐƯỢC NGUYÊN THƯ KHÓA (02/12/2026):** [T1 in790–793/PDF797–800, Hán WYG_010-31a..33b](research/d4-q10-ping-hai-month-balanced-ji-source-day.md). Hợi tháng + Bình nhật xác nhận `其吉已足勝凶`, **chỉ bốn mục Q11 §20/21/22/36 giữ Kị Bình/Tử Thần**, các mục khác giải **riêng Kị của đúng nhân tố đó**; Kị khác, giờ/hướng/người và toàn ngày không được suy. 731 ngày 2026+2028, 36 Jie×3 IANA, 73 nguồn Q11 chung kernel và cổng nguồn theo việc, HTTP/Web cùng chứng cứ, chống giả. Các tháng khác/Bình giao tiết UNKNOWN; **Q10 0/31 full-day, #388 vẫn mở**.

> **D4 Q10 SÁU ĐẲNG — PHẠM VI LOẠI TRỪ TRỰC KIẾN/PHÁ THEO Q4 (02/12/2026):** [Nguyên chữ Hán WYG_010-33b..34a và chứng Trực Q4](research/d4-q10-six-grade-q4-kien-pha-explicit-exclusion-day-witness.md). Ngày KHÔNG giao tiết và Trực Kiến/Phá được chứng nằm ngoài phép sáu đẳng; các Trực khác hoặc ngày đổi tháng vẫn UNKNOWN vì nguyên văn còn `等日`, `專忌`. Cùng PC01 Q10/Q11 một factor pass; không gán đẳng/ngày tốt, Q10 0/31 toàn ngày.

> **D4 Q10 SÁU ĐẲNG CÁT–HUNG TỪ HÁN NGUYÊN BẢN:** [Nguồn WYG_010-33b..34a, sáu câu gốc và 12 tình huống gặp/không gặp Đức](research/d4-q10-original-six-grade-balance-source-matrix-no-day-oracle.md). Giữ riêng ngoại phạm vi Kiến/Phá/Chuyên Kị, sáu hậu quả chữ nguồn và không tự bổ sung mệnh đề không gặp Đức của đẳng cuối. Gắn vào PC01 của một Q10/Q11 day kernel, mọi ngày vẫn KHÔNG được tự gán đẳng/không phô chú; Q10 0/31 full-day.

> **D4 Q12 TAM PHỤC — TRƯỚC CANH THỨ BA SAU HẠ CHÍ KHÔNG THỂ LÀ PHỤC:** [Việt T1 in870/PDF877 và Hán Q12 WYG_012-10b xác nhận nếu Hạ chí gặp Canh thì tính Canh đầu](research/d4-q12-sanfu-third-geng-earliest-onset-negative-q11-33.md). Thử ba ngày sát Hạ chí và bảo vệ một ngày trước Canh thứ ba sớm nhất; chỉ phủ định Q11 §33 trước ranh đó, còn Phục/Xã tranh chấp giữ UNKNOWN. Không chọn ngày, Q10 0/31.

> **D4 Q10 PC28 — 4 NGUYÊN LIỆU Q5/Q11, PHỦ ĐỊNH ĐIỀU KIỆN CẦN:** [Xem Việt Q5 in439–440/PDF446–447 và Q10 in837/PDF844; Hán Q5 WYG_005-42a/b, Q10 WYG_010-76b, Q11 §71/72/73](research/d4-q10-pc28-q5-necessary-source-negatives-four-factors.md). Tứ Kị mọi mùa Chi Tý, Tứ Cùng mọi mùa Chi Hợi: tất cả Chi khác phủ định hai nguồn kể cả giao tiết. Ô Phệ/Ô Phệ Đối không có thì phủ định vế “như gặp”; không cấp Q10 phô chú hay ghi Kị, full-day 0/31.

> **D4 Q12 HAI XÃ — CAN MẬU BẮT BUỘC, PHỦ ĐỊNH Q11 §33 TRONG CỬA SỔ XÃ:** [Đối chiếu trực tiếp Việt T1 in870/PDF877, T1 Q11 in853/PDF860, Hán Q12 WYG_012-10b](research/d4-q12-she-mau-stem-necessary-negative-q11-section-33.md). Ngoài mùa Phục và không mang Can Mậu thì phủ định riêng Kị 忌伏社日 cả khi ở vùng hai Phân/hai Lập tranh chấp. Mậu chỉ là điều kiện cần, các kỳ Phục vẫn UNKNOWN; Q10 0/31 oracle ngày.

> **D4 Q10 PC08/09/11 — 5 CHỮ THAO TÁC ĐÚNG PHẠM VI VIỆC CON:** [Việt T1 in835/PDF842, Hán Q10 WYG_010-74a/74b và Q11 §19/22/34/56](research/d4-q10-pc08-pc09-pc11-exact-han-subactivity-operation-source.md). Khóa hai việc con cùng §56, hai đích PC09, dị tự 夘/卯; thêm gate chống mượn chữ thao tác các khoản PC02/03/06/07/10/13/14 (18/511 cặp đúng, 493 bác bỏ). Source-consistency tái kiểm 5 chứng thư đúng một kernel; KHÔNG cho lược Nên theo ngày, Q10 0/31 full-day.

> **D5 J2 ↔ D8 ↔ J1 — ĐÚNG NGÀY + ĐÚNG MỤC NGUỒN:** [Mọi hàng kết quả chứng cứ 1–366 ngày giữ đồng thời ngày và 73 IDs Q11 khi mở chứng thư; D8 quay lại J1/J2 với cùng ngày/mục](research/d5-j2-d8-j1-exact-source-day-section-roundtrip.md). Không chọn/ngầm xếp ngày, không thêm factor pass, chống URL giả; Q10 0/31 full-day, D5 tiếp tục PARTIAL.

> **D5 J1 NGÀY ĐÃ CHỌN → D8 NGUỒN Q11 / J2 CHỨNG CỨ VIỆC:** [Deep link ngày–mục Q11 và hủy HTTP cũ](research/d5-j1-calendar-source-day-deeplink-stale-response-guard.md). Một ngày dân sự qua lịch/tra cứu/chọn việc, URL có kiểm ngày nhuận + 73 IDs; reader chỉ prefill, không tự fetch. Cổng yêu cầu chung loại bỏ source response cũ ngay cả nếu proxy trả muộn; tuyệt đối không đổi Nên/Kị toàn ngày. D5 D8 vẫn PARTIAL.

> **D8 Q10 PC31/Q5 — FOUR-SOURCE DAY READER TỪ CÙNG KERNEL:** [Q5 Việt in398–399/PDF405–406 và Hán WYG_005-12b–13a](research/d8-q10-pc31-q5-four-source-factors-public-day-replay.md). HTTP GET nguồn Q11 theo ngày hiện trả bốn Q5 source operands độc lập, client anti-tamper và panel giải thích tháng trọng chỉ có phương quẻ. Không thêm factor pass hoặc quyền xóa Kị, Q10 0/31 full-day.

> **D4 Q10 PC31/Q5 — BỐN THÁNG TRỌNG THIÊN ĐỨC HỢP PHẢI UNKNOWN:** [Việt T1 in398–399/PDF405–406, Hán WYG_005-12b–13a](research/d4-q10-pc31-q5-directional-cells-unknown-shared-bundle.md). Sửa lỗi nhầm ô trống Can ngày thành điều kiện âm tính: 240/720 tháng×Can Chi Thiên Đức Hợp UNKNOWN, giữ 48 ngày có Can gốc và 4 factor Q5 độc lập, gắn một snapshot Q10/Q11 + anti-forgery; PC31 vẫn không phô chú, Q10 full-day 0/31.

> **D4 Q10 PC31 — PHỦ ĐỊNH ĐIỀU KIỆN CẦN CAN CHI NGÀY:** [T1 Q10 in837/PDF844 và Hán WYG_010-77a, tám cặp Hán/bảy cặp Việt](research/d4-q10-pc31-day-can-chi-necessary-negative-bilingual.md). 54/60 ngày Can Chi không thể nằm trong tám cặp Hán, 55/60 không có cặp Việt; Mậu Thân Hán vẫn UNKNOWN, Việt thiếu. Không giải tháng nguồn/Đức Hợp Xá Nguyện, không xóa Kị/cho ngày tốt, Q10 0/31 full-day.

> **D4 Q10 SÁU KHOẢN CÒN LẠI PC01/23/28–31: HOÀN TẤT 31/31 NGUỒN, KHÔNG CHỌN NGÀY:** [Quyển 10 Hán WYG_010-73b..77a; Việt T1 p835–837 ngoại trừ PC23](research/d4-q10-remaining-six-source-clauses.md). PC01 thứ tự tra–cân–ghi; PC23 bị lược Việt, giữ 專忌; PC28 Tứ Kị/Tứ Cùng/鳴吠/鳴吠對 với Q11 §71–73; PC29/30 chết–bại và 月厭; PC31 có tám cặp tháng–CanChi chữ Hán 九月辛夘 và kết 德合/赦願. 720 tháng–CanChi, 365 ngày, 36 Jie×3 IANA, một factor pass. **31/31 chứng cứ nguồn, 0/31 oracle chọn ngày cuối**.

> **D4 Q10 PC21 HAI NGUỒN XÂY DỰNG — 14 TÊN ĐÍCH/13 MỤC Q11:** [Hán WYG_010-75b–76a/Việt p836](research/d4-q10-pc21-construction-group-source-day.md). §44 修造動土 + §45 豎柱上梁 là cụm nguồn chưa khóa AND/OR; 14 đích Hán có 開渠/穿井 cùng §56. Tổng 15 Q11 heading nguyên thư; hai mục §47/§48 có 0 Nghi, giữ alias/glyph khác và Kị Thổ Vượng SAU UNKNOWN. 720 tháng–CanChi, 365 ngày, 36 Jie×3 IANA; **không bỏ Kị/chọn ngày, Q10 0/31**.

> **D4 Q10 PC04–06 NGOẠI LỆ GIỮ KỊ VÀ 8 VIỆC CÁT THẦN:** [Hán WYG_010-73b–74a/Việt p835, tám mục Q11 §28/31/49/50/51/52/53/54](research/d4-q10-pc04-pc06-virtue-ji-exceptions-day.md). PC04 cát thắng, PC05 cát–hung cân, PC06 tám đích và hai ngoại lệ Đức vẫn Kị/Theo Kị không theo Nghi. Dị tự Q10 醖釀 khác chữ Q11 醞釀 nhưng cùng §50. 720 tháng–CanChi, 365 ngày, 36 Jie×3 IANA; không bỏ Kị/chọn ngày, **Q10 0/31**.

> **D4 Q10 PC18 GIÁ THÚ — SÁU ĐÍCH VÀ NGOẠI LỆ KHÔNG RÚT GỌN:** [Q10 Hán WYG_010-75a–75b/Việt p836, Q11 §§18/25/26/27/28/29/31](research/d4-q10-pc18-wedding-exception-source-day.md). Không đảo PC17. Q11 §27 10 Nghi/20 Kị, giữ riêng Bất Tương và năm Kị 亥日/厭對/八專/四忌/四窮; thiếu oracle cân, Đức vẫn Kị và phép từng việc. 720 tháng–CanChi, 365 ngày, 36 Jie×3 IANA. Không lược Kị/chọn ngày, **Q10 0/31**.

> **D4 Q10 PC02/03 GỘP NGHI — CHỈ KHI HAI NÊN SAU CÂN ĐỀU CÓ:** [Q10 Hán WYG_010-73b/Việt p835; Q11 §12/13 Hán 9a/9b, §40/41 Hán 17a/17b](research/d4-q10-pc02-pc03-priority-yi-source-day.md). PC02 giữ §12 thay §13; PC03 giữ §40 thay §41; bốn chứng thư Q11 (9/11, 1/10, 6/18, 6/18). Mệnh đề tổ hợp §12 và 土王用事後 §40/41 chưa đọc được; 720 tháng–CanChi, 365 ngày, 36 Jie×3 IANA, không tự lược Nghi. Q10 vẫn **0/31**.

> **D4 Q10 PC26 BỔ VIÊN–SẮC HUYỆT: CHÚ PHẠM VI, KHÔNG TÁCH VIỆC:** [Q10 Hán WYG_010-76b/Việt p837; Q11 §58 Hán 22a/Việt p859](research/d4-q10-pc26-scoped-wall-source-day.md). §58 2 Nghi/12 Kị; 止忌補垣 thuộc riêng Bổ viên, không là Kị thứ 13. 土府/土符/地囊 tách nhau; 土王用事後 chưa có oracle “sau”. 720 tháng–CanChi, 365 ngày, 36 Jie×3 IANA; không ghi Kị/bỏ Nghi/chọn ngày, **Q10 0/31**.

> **D4 Q10 PC22 BA VIỆC THƯƠNG MẠI — SÁU HƯỚNG, KHÔNG NHẬP PC23:** [Q10 Hán WYG_010-76a/Việt p837, Q11 §51–53 Hán 20a–20b/Việt p857](research/d4-q10-pc22-commercial-source-day.md). §51 6 Nghi/19 Kị, §52 7 Nghi/19 Kị, §53 12 Nghi/16 Kị với 母倉 Q5 UNKNOWN. PC23 có Hán nhưng bị lược ở Việt: không lấy cớ đó để cấp quyền phô chú. Kiểm 720 tháng–CanChi, 365 ngày, 36 Jie×3 IANA; Q10 vẫn **0/31**.

> **D4 Q10 PC24/25 CHĂN NUÔI–AN TÁNG: KHÁC TIỀN ĐỀ CÂN:** [Q10 WYG_010-76a–76b, Việt T1 p837; Q11 §§69,70,72,73](research/d4-q10-pc24-pc25-source-day.md). PC24 §69↔§70 yêu cầu cân không chú Kị; PC25 §72↔§73 yêu cầu cân **có Nghi**, tuyệt đối không gộp. Q11 §72 鳴吠 khác §73 鳴吠對; 720 tháng–Can Chi, 365 ngày, 36 Jie×3 IANA, không lược Kị/chọn ngày. Q10 vẫn **0/31**.

> **D4 Q10 PC19 DI CHUYỂN ↔ AN GIƯỜNG — HAI HƯỚNG NGUỒN, CHƯA PHÔ CHÚ:** [Q10 Hán WYG_010-75b/Việt p836, Q11 §29/§31 Hán 14b/15a/Việt p852](research/d4-q10-pc19-reciprocal-source-day.md). §29 14 Nghi/15 Kị với 驛馬 khác 天馬; §31 1 Nghi/14 Kị, Kị ngày Thân vẫn đọc trên Jie. Không có oracle cân cát–hung và Đức vẫn Kị; 720 tháng–CanChi, 365 ngày, 36 giao tiết×3 IANA; **không bỏ Kị hoặc chọn ngày**, Q10 **0/31**.

> **D4 Q10 PC17/20 HÔN SỰ–GIẢI TRỪ — 6 CẠNH/8 MỤC NGUYÊN VĂN THEO NGÀY:** [Q10 Hán WYG_010-75a–75b/Việt p836](research/d4-q10-pc17-pc20-source-relations.md). PC17 §25 → §18/§26/§27/§28; PC20 §32 → §34/§35. Cả cát–hung cân và ngoại lệ Đức vẫn Kị chưa có oracle; 365 ngày, 36 giao tiết×3 IANA, 1 lượt yếu tố/ngày; **không lược Kị hoặc chọn ngày**, Q10 **0/31**.

> **D4 Q10 PC13/14 PHONG CHỨC — CHỨNG CỨ §8/9/10 THEO NGÀY:** [Q10 Hán WYG_010-74b/Việt p836; Q11 §§8–10 Hán 8a–8b/Việt p846](research/d4-q10-pc13-taboo-source.md). PC13 §9 Kị → không Nên §8/§10; PC14 là tập con giao hai Kị §8+§10 **đã phép chú**, không đoán OR. Alias 襲爵受封 thuộc §8. Kiểm 720 tháng–CanChi, 365 ngày, 36 giao tiết×3 IANA; không lược Nên, Q10 **0/31**.

> **D4 Q10 PC10 DẬU NGÀY — CHỨNG CỨ NGUỒN, CHƯA GHI NÊN:** [Q10 Hán WYG_010-74b, Việt T1 p835; Q11 §16 Yến hội → §15 Khánh thưởng p848](research/d4-q10-conditional-no-nen.md). Kị 酉日 cố định đọc true/false cả trên Jie, 720 tháng–CanChi, 365 ngày và 36 Jie×3 IANA. Điều khoản chính xác nhưng đầy đủ ngoại lệ Q10 vẫn chưa được khóa: duocPhepBoChuNen=false, duocKetLuanNgay=false, **Q10 vẫn 0/31**.

> **D4 Q10 PC07 THIÊN CẨU–DẦN NGÀY — HAI CHỨNG CỨ, KHÔNG ĐOÁN AND/OR:** [Q10 p835/Hán WYG_010-74a, Q11 §1 祭祀 → §2 祈福/§3 求嗣, Q4 Thiên Cẩu p311](research/d4-q10-conditional-no-nen.md). Thiên Cẩu Q4 chỉ tháng Thân/ngày Tuất; 寅日 là ngày Dần riêng. Kiểm 720 tháng–CanChi, 365 ngày 2026 và 36 giao tiết/3 IANA. Chữ 天狗寅日 chưa đủ ngữ pháp phân giải, duocPhepBoChuNen=false, Q10 vẫn **0/31** phô chú ngày thực.

> **D4 Q10 PC12 NGÀY THỰC — NGUỒN, CHƯA PHÉP CÂN CÁT–HUNG:** [Cầu phúc §2 → Cầu tự §3, Việt Q10 p836, Hán WYG_010-74b](research/d4-q10-pc12-cau-phuc-cau-tu.md). Chứng nhận Q11 nguyên văn §2 **16 Nghi/14 Kị + chú Q10 chưa khóa** và §3 **12 Nghi/14 Kị**; kiểm 365 ngày 2026, 36 giao tiết/3 IANA và một lần tính yếu tố/ngày. duocPhepPhoChu=false và duocKetLuanNgay=false; **Q10 vẫn 0/31** phép cân đầy đủ.

> **D4 Q11 HOÀN TẤT 73/73 VĂN BẢN §§2–3–36 (祈福/求嗣/求醫療病):** [Việt T1 p844/PDF851 và p853/PDF860, Hán WYG_011-6a/6b/16a, đối chiếu Q10 p828–829](research/d4-q11-final-sections-02-03-36.md). §2 **16 Nghi/14 Kị nguyên tố + chú Q10 UNKNOWN**, §3 **12 Nghi/14 Kị riêng** (không tự kéo 5 khoản Q10 thành nguyên thư), §36 **15 Nghi/22 Kị** (天后 = 驛馬, 天醫 Q4 Trực Thành, Sóc–Huyền–Vọng chưa đủ oracle). Đủ **73/73 nguồn văn bản**, nhưng **Q10 0/31** và nhiều ngày UNKNOWN; **không chọn ngày**.

> **D4 Q11 §19 XUẤT HÀNH (行幸遣使〈出行同〉):** [Việt T1 p849/PDF856, Hán WYG_011-11a, Q10 Nguyệt Yếm Việt p806](research/d4-q11-travel-section-19.md). **Hán 16 Nghi/16 Kị, Việt 16 Nghi/15 Kị** thiếu 月厭; giữ **1 ref Hán Q11 +2 ref Q10 Việt/Hán** cho rule hiện có, tuyệt đối không giả Việt Q11. Dịch Mã Q6 ≠ Thiên Mã Q6, Tỵ nhật cố định. 720/365/36 Jie/29 hai chiều; sau merge **70/73 Q11 toàn văn, 20 universal +16 conditional, Q10 0/31**. Rule code 765 không đổi, audit **759/749/6/10**.

> **D4 Q11 §27 CƯỚI HỎI (嫁娶):** [Việt T1 p851/PDF858, Hán WYG_011-14a, Q4 Âm Dương Bất Tương và Yếm Đối](research/d4-q11-wedding-section-27.md). **10 Nghi/20 Kị** đúng gốc, `不將` là tập **CanChi 12×60** Q4 p356–358, `厭對` độc lập với `月厭` Q4 p353; `八專` Q5 năm CanChi và 亥日 vẫn rõ trên Jie. 720/365/36 Jie/29 hai chiều; sau merge **69/73 full text Q11, 20 stable-day universal +15 conditional, Q10 0/31**, kiểm toán 765 rule **727/717/38/10** không thay đổi.

> **D4 Q11 §29 DI CHUYỂN / DỜI BẾP (般移〈移徙同〉):** [Việt T1 p852/PDF859, Hán WYG_011-14b](research/d4-q11-relocation-section-29.md). **14 Nghi/15 Kị**, Q6 Dịch Mã **tháng Dần/Thân** khác Thiên Mã **tháng Dần/Ngọ** và Quy Kị **tháng Dần/Sửu**, cả ba bảng 12 tháng nguồn riêng; không dùng Q10 Quy Kị để quyết ngày. 720/365/36 Jie/29 hai chiều; **68/73 full text, 20 stable-day universal +14 conditional, Q10 0/31** sau merge. 765 rule không đổi; **audit code chuyển 698→727 Q11-locked / 688→717 readable / 67→38 outside, 10 unresolved**.

> **D4 Q11 §68 TRỒNG TRỌT (栽種):** [Việt T1 p861/PDF868, Hán WYG_011-24a](research/d4-q11-sowing-section-68.md). **13 Nghi/21 Kị** chính xác, `地火` Q4 p347 cùng vị trí `月厭` nhưng là thần nguồn khác; `土府` Q4 ≠ `土符` Q6, `死神` Bình ≠ `死氣` Định; Ất nhật cố định. **母倉 Q5** và Kị **土王用事後** (SAU Thổ Vượng ≠ ĐANG) còn UNKNOWN. 720/365/36 Jie/29 hai chiều, 34 production rules không đổi; sau merge **67/73 full text, 20 stable-day universal +13 conditional, Q10 0/31**; không chọn ngày.

> **D4 Q11 §71 PHÁ, VỠ ĐẤT (破土):** [Việt T1 p862/PDF869, Hán WYG_011-25a, Q5 Ô Phệ và Ô Phệ Đối](research/d4-q11-excavation-section-71.md). **2 Nghi/18 Kị**, Ô Phệ 13 CanChi ≠ Ô Phệ Đối 11, `土王用事後` là **SAU** Thổ Vượng, không được nhận Q1 flag **ĐANG** Thổ Vượng; luôn UNKNOWN cho đến khi có oracle kỳ sau. 720/365/36 Jie/29 hai chiều; **66/73 Q11 full-text, 20 universal stable-day +13 conditional, Q10 0/31** sau merge, không chọn ngày, 765 production rules giữ nguyên.

> **D4 Q11 §72 AN TÁNG (安葬):** [Việt T1 p862/PDF869, Hán WYG_011-25b, Q5 Ô Phệ 13 CanChi](research/d4-q11-burial-section-72.md). **8 Nghi/16 Kị** nguyên bản, Ô Phệ `鳴吠` **13 Can Chi** khác Ô Phệ Đối `鳴吠對` **11 Can Chi** §73, và Phục Nhật theo Can tháng ≠ Trọng Nhật Tỵ/Hợi. Q5 Thiên Đức quẻ 4 tháng UNKNOWN; 720/365/36 Jie/29 hai chiều, không đổi 24 rule, không chọn ngày. Sau merge **65/73 Q11 full text, 20/73 stable-day universal +13 conditional, Q10 0/31**.

> **D4 Q11 §73 CẢI TÁNG (KHAI TOẢN):** [Việt T1 p862/PDF869, Hán WYG_011-26a, Q5 Ô Phệ Đối và Phục Nhật/Trọng Nhật](research/d4-q11-reinterment-section-73.md). **1 Nghi Ô Phệ Đối /14 Kị**, 11 CanChi Ô Phệ Đối Q5 đã hiệu chỉnh (khác Ô Phệ 13 CanChi), Phục Nhật đổi Thiên Can theo tháng ≠ Trọng Nhật Chi Tỵ/Hợi cố định. 720/365/36 Jie/29 hai chiều, nguồn toàn văn giữ riêng §71/§72/§73, Q10 vẫn không cho phép chọn ngày. **64/73 full text, 20/73 universal stable-day +12 conditional, Q10 0/31** sau merge; 765 code rules giữ nguyên.

> **D4 Q11 §32 GIẢI TRỪ / 解除:** [Việt T1 p852–853/PDF859–860; Hán WYG_011-15a; Q10 Thiên Nguyện, Q6 遊禍 p499](research/d4-q11-release-section-32.md). Hán có **12 Nghi/15 Kị**, bản Việt **thêm Thiên Nguyện Nghi** phải giữ discrepancy và không cho thành Hán Yi; Q4 `死神` Bình ≠ Q4 `死氣` Định, Q6 Du Họa có bảng riêng 12 tháng. 720/365/36 Jie/29 hai chiều; không tạo phép chọn ngày. Sau merge **63/73 full-text Q11, 19 stable-day universal +12 conditional, Q10 0/31**, 765 production rules không đổi.

> **D4 Q11 §34–35 — CHỈNH DUNG CẮT TÓC / SỬA MÓNG TAY CHÂN, NGÀY ÂM THEO SÓC:** [Việt T1 p853/PDF860, Hán WYG_011-15b/16a](research/d4-q11-grooming-sections-34-35.md). §34 có **3 Nghi/10 Kị** (Đinh nhật; âm **12/15**), §35 có **3 Nghi/13 Kị** (âm **1/6/15/19/21/23**); **除日 khác 除神=五離**. Chứng cứ âm lịch dùng **một** Sóc/lịch chung, ngày Sóc là mùng một theo múi giờ, fail closed nếu mất Sóc. 720×CanChi/365 ngày/36 Jie/29 hai chiều, kiểm nguồn Hán–Việt và không đổi code rule. Sau merge **62/73 nguyên văn Q11, 19 universal stable-day +11 conditional, Q10 0/31**; không chọn ngày.

> **D4 Q11 §1 祭祀 / CÚNG TẾ — 16 NGHI HÁN, 2 KỊ, VIỆT p844 LƯỢC PHÚC SINH:** [Hán WYG_011-6a; Việt I p844/PDF851; Q6 Phúc Sinh Hán WYG_006-40b..41a](research/d4-q11-ritual-section-01.md). Giữ sai khác `Q11_TE_TU_VIET_THIEU_PHUC_SINH`: **15 Nghi Việt**, nhưng **16 Nghi Hán**. Riêng Phúc Sinh dùng **2 Hán Q11+Q6** thay vì giả Việt Q11. Thiên Vu Q4 Trực Mãn p308, Thiên Cẩu Q4 **chỉ 申月戌日** p311, 5 bảng Q6 Phổ Hộ/Phúc Sinh/Thánh Tâm/Ích Hậu/Tục Thế p516–522. 720 tháng×CanChi, 365 ngày, 36 Jie, 29 hai chiều, 480/720 đầy đủ phép nguồn tám tháng, 240/720 UNKNOWN bốn tháng trigram. Audit **698/688/67/10** trên 765 rule cũ. Sau merge **60/73 Q11 full text, 17/73 universal stable-day +11 conditional, Q10 0/31 full-day**, không chọn ngày.

> **D4 Q11 §20–22 — PHỦ DỤ BIÊN ẢI, KÉN TƯỚNG LUYỆN QUÂN, XUẤT QUÂN:** [Việt T1 p849–850/PDF856–857; Hán WYG_011-11b/12a](research/d4-q11-military-sections-20-21-22.md). Khóa **13 Nghi/25 Kị (§20), 11/25 (§21), 7/26 (§22)**, §21 bỏ đúng 守日/成日, §22 **thêm riêng 閉日 Kị**. Giữ khác biệt 死神 Q4 Bình vs 死氣 Q4 Định, `八專` ≠ `專日` ≠ `伐日`. Binh Cát, Binh Cấm, Đại Sát, Tứ Kích, Binh Phúc/Bảo chưa khóa phép Q11 và các Chuyên/Phạt còn **UNKNOWN**. No military vertical, no rule mới, 720/365/36 Jie/29 hai chiều; **59/73 Q11 full text khi merge, 17/73 full-source stable-day universal +10 conditional; Q10 0/31 full-day**, không phán ngày.

> **D4 Q11 §6/§8/§9/§12 — BAN CHIẾU / PHONG CHỨC / CHIẾU CÔNG KHANH / TUYÊN CHÍNH SỰ:** [Việt I p845–847/PDF852–854; Hán WYG_011-7b/8a/9a](research/d4-q11-edict-sections-06-08-09-12.md). §6,9,12 có mỗi mục **một Nghi ghép `又…與…併者` UNKNOWN** (không giải thành các Nghi độc lập). §8 **官日守日相日止宜襲爵受封** chỉ Nghi việc con **tập tước/nhận phong**, không phải Nghi chung. Khóa **8+1 Nghi/11 Kị, 14+1/13, 9+1/14, 8+1/11** theo hai chứng bản, 0 raw rule và 0 vertical. 720/365/36 Jie/29 truy vấn hai chiều, kiểm chống giả nguồn. Sau merge **56/73 Q11 nguyên văn, 17/73 full-source stable-day universal +10 conditional; Q10 0/31 full-day**; không chọn ngày.

> **D4 Q11 §46 修倉庫 / SỬA KHO TÀNG VÀ §56 開渠穿井 / KHAI MƯƠNG, ĐÀO GIẾNG:** [Việt I p856/PDF863, p858/PDF865; Hán WYG_011-19a/21b](research/d4-q11-storehouse-waterworks-sections-46-56.md). §46 **8 Nghi nguyên tố + 1 Nghi ghép `又…與…併者` UNKNOWN**, 24 Kị (月煞/月虚 chung vị trí Q10, **không tính Kị kép**). §56 **1 Nghi Trực Khai +14 Kị gốc**; `壬日止忌開渠` chỉ Kị khai mương, `卯日止忌穿井` chỉ Kị đào giếng, **không** nâng thành Kị chung. Cả hai `土王用事後` SAU Thổ Vượng UNKNOWN, không dùng Q1 DURING; 0 vertical, 0 rule mới, 720/365/36 Jie/29 hai chiều. Sau merge **52/73 Q11 full text, 17/73 full-source stable-day universal +10 conditional; Q10 0/31 full-day**, không phán ngày.

> **D4 Q11 §41 修宮室 / SỬA CUNG THẤT và §44 興造動土(修造同/) / KHỞI TẠO ĐỘNG THỔ, TU TẠO:** [Việt T1 p854–855/PDF861–862, Hán WYG_011-17b/18a](research/d4-q11-palace-repair-earthwork-sections-41-44.md). Giữ **6 Nghi/18 Kị** §41 và **11 Nghi/18 Kị** §44, tên gốc có phụ chú `(修造同/)` khác tên hiển thị ngắn. Kị `土王用事後` **SAU Thổ Vượng UNKNOWN**, không lấy Q1 DURING; source Q5 trigram tháng còn UNKNOWN. Giữ 765 rule code cũ, khóa lại nguồn gốc §44: audit **697/687/68/10**. 720/365/36 Jie/29 hai chiều. Sau merge **50/73 Q11 văn bản, 17/73 full-source stable-day universal +10 conditional; Q10 0/31 full-day**, không phán ngày.

> **D4 Q11 §40/42/43 — XÂY CUNG THẤT, TU BỔ THÀNH QUÁCH, TU BỔ ĐÊ ĐIỀU:** [Việt T1 p854–855/PDF861–862; Hán Q11 WYG_011-17a/17b/18a](research/d4-q11-earthworks-sections-40-42-43.md). Khóa lần lượt **6 Nghi/18 Kị**, **12 Nghi/17 Kị**, **2 Nghi/15 Kị**; §42 bỏ Kị 閉日, §43 bỏ 月建/閉日/五墓, không gộp Trực Thành và Bế. Cuối ba dòng Kị **土王用事後 SAU Thổ Vượng = UNKNOWN**, không suy từ Q1 DURING. Giữ source-only 0 vertical, 720 tháng–CanChi/365 ngày/36 Jie/29 hai chiều, không chọn ngày. Sau merge **48/73 Q11 full text, 17/73 universal stable-day +10 conditional, Q10 0/31 full-day**.

> **D4 Q11 §60 修飾垣墻 / TRANG TRÍ TƯỜNG — 1 NGHI HÁN BÌNH NHẬT, 11 KỊ SONG BẢN:** [Việt I p859/PDF866; Hán Q11 WYG_011-22b..23a; Q10 WYG_010-19a](research/d4-q11-wall-decor-section-60.md). **Việt không in dòng Nên**, giữ sai khác `Q11_TRANG_TRI_TUONG_VIET_THIEU_BINH_NHAT`; Hán Q11 宜平日 và Q10 宜修飾垣墻平治道塗 là **hai chứng cứ Hán**, tuyệt đối không tạo provenance Nghi Việt. 10 Kị Q4/Q5/Q6/Q20 true/false ngày ổn định; Kị **土王用事後 SAU Thổ Vượng UNKNOWN** không dùng Q1 DURING. 720/365/36 Jie/29 hai chiều; audit 765 mã quy tắc **668 nguồn, 658 đọc được, 97 chưa match, 10 chưa đọc**. **45/73 nguồn văn bản Q11, 17/73 đủ nguồn trên ngày ổn định phổ quát +10 conditional; Q10 0/31 full-day**, không phán ngày.

> **D4 Q11 §54 開倉庫出貨財 / MỞ KHO TÀNG, XUẤT HÀNG TIỀN — 5 NGHI, 23 TÊN KỊ ≠ 23 RULE:** [Việt I p858/PDF865, Hán WYG_011-21a](research/d4-q11-warehouse-section-54.md). Giữ cả hai chữ **月煞/Nguyệt Sát** + **月虚/Nguyệt Hư**, Hán Q10 WYG_010-41b xác nhận **月煞(月虛/)** cùng một vị trí: **23 lexical Ji = 22 rule Ji**, chỉ **một raw contribution**. Kiểm riêng **天賊 Thiên Tặc Q6 p510**, **五虚 Ngũ Hư Q5 p444–445** theo bốn mùa, **甲日 Giáp Can** cố định kể cả Jie. 720 tổ hợp/365 ngày/36 Jie/29 hai chiều; **44/73 Q11 full text, 17/73 universal stable-day (+1) +10 conditional, Q10 0/31 full-day**, không phán ngày.

> **D4 Q11 §55 修置産室 / BỐ TRÍ VÀ SỬA SANG BUỒNG SẢN PHỤ — 1 NGHI KHAI, 21 KỊ HÁN:** [Việt I p858/PDF865, Hán WYG_011-21b](research/d4-q11-maternity-room-section-55.md). **死神 Tử Thần = Q4 Trực Bình**, **死氣 Tử Khí = Q4 Trực Định**, kiểm bảng riêng trang 312/316; **土府 Thổ Phủ Q4** ≠ **土符 Thổ Phù Q6**, Địa Nang Q6 phải theo bảng 按 đính chính. 20 Kị đầu cùng Nghi Khai có phép nguồn ngày không giao tiết; Kị **土王用事後 SAU Thổ Vượng UNKNOWN** không lấy cờ Q1 DURING. 720 tổ hợp/365 ngày/36 Jie/29 truy vấn, 22 rule code không đổi. Sau merge **43/73 Q11 full-text, 16/73 nguồn đủ ngày ổn định +10 conditional; Q10 0/31 full-day**, không phán ngày.

> **D4 Q11 §58 補垣塞穴 / VÁ TƯỜNG, LẤP HẦM HỐ — 2 NGHI, 12 KỊ VÀ GIỚI HẠN CHỈ KỊ VÁ TƯỜNG:** [Việt I p859/PDF866; Hán WYG_011-22a](research/d4-q11-wall-repair-section-58.md). `止忌補垣` **KHÔNG** phải Kị thứ 13 và không áp tự động cho lấp hố; mệnh đề phạm vi nguồn có riêng và còn UNKNOWN. **土王用事後** SAU Thổ Vượng cũng UNKNOWN, không lẫn Q1 DURING. Q4 Trực Mãn/Bế, Q20 月破, Q4/Q5/Q6 11 Kị còn lại có phép nguồn ngày ổn định. Không vertical/rule, 720/365/36 Jie/29 hai chiều. Sau merge **42/73 Q11 văn bản, 16/73 universal stable-day +10 conditional; Q10 0/31 full-day**, không chọn ngày.

> **D4 Q11 §57 安碓磑 / ĐẶT CỐI XAY, GIÃ — 2 NGHI, 11 KỊ HÁN:** [Việt T1 p859/PDF866; Hán WYG_011-22a](research/d4-q11-millstone-section-57.md). Nghi **三合 Tam Hợp Q6** theo hai Chi ngày/Chi tháng khác **開日 Trực Khai Q4**. Kị 土府 Thổ Phủ Q4 ≠ 土符 Thổ Phù Q6, 四廢 Tứ Phế Q5, 地囊 Địa Nang Q6 按 đính chính; **土王用事後 SAU Thổ Vượng UNKNOWN** không lấy 18 ngày DURING Q1. 720/365/36 Jie/29 tra hai chiều, 13 rule code không đổi; **41/73 Q11 source text, 16/73 full stable-day phổ quát +10 conditional, Q10 0/31 full-day** khi merge. Không chọn ngày.

> **D4 Q11 §62 破屋壊垣 / PHÁ NHÀ, HỦY TƯỜNG — 1 NGHI NGUYỆT PHÁ, 10 KỊ HÁN:** [Việt T1 p860/PDF867, Hán WYG_011-23a](research/d4-q11-demolition-section-62.md). Tên gốc Q11 dùng **壊**, mã cũ/Q10 dùng **壞**; bảo lưu dị thể glyph, không toàn cục hóa. Nguyệt Phá Q20 là **Nghi nguyên bản**, Nguyệt Kiến Q4 là Kị độc lập. Thổ Phủ 土府 Q4 ≠ Thổ Phù 土符 Q6, Địa Nang Q6 theo 按 đính chính. **土王用事後 SAU Thổ Vượng UNKNOWN**, không biến Q1 DURING thành Ji. 720/365/36 Jie/29 hai chiều; audit 765 code: **667 nguồn gốc, 657 có phép đọc, 98 ngoài nguồn, 10 chưa đọc**. Sau merge **40/73 Q11 văn bản, 16/73 đầy đủ ngày ổn định phổ quát + 10 conditional; Q10 0/31 full-day**, không chọn ngày.

> **D4 Q11 §61 平治道塗 / SỬA SANG ĐƯỜNG SÁ — 1 NGHI BÌNH, 5 KỊ HÁN:** [Việt I p859/PDF866, Hán WYG_011-23a](research/d4-q11-road-level-section-61.md). Kị **土府 Thổ Phủ Q4** ≠ **土符 Thổ Phù Q6**; **地囊 Địa Nang Q6** theo bảng 按 đính chính, 月厭 Q4. **土王用事後 sau Thổ Vượng UNKNOWN**, không lấy 18 ngày DURING Thổ Vượng Q1 làm Ji. 720×CanChi, 365 ngày, 36 Jie, 29 tra hai chiều; không thêm rule/vertical, không chọn ngày. Sau merge **39/73 Q11 full text, 16/73 universal stable-day + 10 conditional, Q10 0/31 full-day**.

> **D4 Q11 §33 沐浴 / TẮM GỘI — 5 NGHI, 1 KỊ PHỤC XÃ UNKNOWN:** [Việt I p853/PDF860; Hán WYG_011-15b](research/d4-q11-bathing-section-33.md). Trực Trừ Q4, Giải Thần Q5 theo Chi tháng; Trừ Thần/五離 Q5 theo ngày Thân/Dậu, Hợi/Tý cố định khi Jie. **伏社** đúng chữ nguồn nhưng Q12 Hai Xã gần Xuân/Thu phân còn hòa hai Mậu, không dùng thuật toán legacy “Mậu thứ năm” làm chứng cứ toàn ngày. Kiểm 720/365/36 Jie/29 hai chiều, vẫn `duocKetLuanNgay=false`. **38/73 Q11 full text; 16/73 universal stable-day + 10 conditional; Q10 0/31 full-day**.

> **D4 Q11 §63 伐木 / CHẶT CÂY, ĐỐN GỖ — 1 NGHI GHÉP UNKNOWN, 4 KỊ HÁN:** [Việt T1 p860/PDF867, Hán WYG_011-23b](research/d4-q11-woodcut-section-63.md). Việt Kị 3 tên, Hán Kị thêm **月厭**; giữ nguyên sai khác, không bịa bản dịch. `立冬後立春前危日午日申日` là Nghi mùa vụ kết hợp **UNKNOWN**, không ba Nghi độc lập; `生氣` chưa có source-day oracle. Q4 月建/Nguyệt yếm, Q20 Nguyệt phá vẫn được so độc lập vào ngày không giao tiết. 720 tổ hợp/365 ngày/36 giao tiết/29 truy vấn, Q10 0/31 full-day. **37/73 Q11 full text, 16/73 universal stable-day + 10 conditional**, không chọn ngày.

> **D4 Q11 §66 取魚 / ĐÁNH BẮT CÁ — NGHI VŨ THỦY→LẬP HẠ KẾT HỢP, 12 KỊ:** [Việt I p860–861/PDF867–868; Hán WYG_011-24a](research/d4-q11-seasonal-fishing-section-66.md). `雨水後立夏前執日危日收日` phải coi là **một mệnh đề mùa vụ kết hợp UNKNOWN**, không thành ba Nghi Trực độc lập. `生氣` thiếu source-day oracle; 觸水龍 là Kị Chi ngày cố định vẫn có true/false khi Jie. Không có vertical/rule mới. 720/365/36 Jie + 6 biên mùa/29 queries. **36/73 Q11 full-text, 16/73 nguồn phổ quát ngày ổn định + 10 conditional, Q10 0/31 full-day**; không kết luận ngày.

> **D4 Q11 §65 SĂN BẮT / 畋獵 — MỆNH ĐỀ NGHI THỜI VỤ KẾT HỢP, 7 KỊ:** [Việt I tr.860/PDF867; Hán WYG_011-23b](research/d4-q11-seasonal-hunting-section-65.md). `霜降後立春前執日危日收日` là **một** mệnh đề điều kiện kết hợp, không ba ngày Nghi độc lập; `q11-seasonal-source-interval` mới chứng mốc thời vụ, chưa chứng Nghi cả ngày. `生氣` vẫn UNKNOWN, Thiên Đức/Hợp quẻ phương UNKNOWN 4 tháng. Không có vertical/rule mới. 720/365/36 giao tiết + 6 biên mùa/29 query. **35/73 Q11 full-text, 16/73 nguồn universal ngày ổn định + 10 conditional, Q10 0/31 full-day.** Không chọn ngày.

> **D4 Q11 §70 納畜 / Nhận, nạp gia súc — 13 NGHI/13 KỊ, MẪU THƯƠNG UNKNOWN:** [Việt T1 p861–862/PDF868–869, Hán WYG_011-25a](research/d4-q11-livestock-section-70.md). 26 legacy rule, Nghi riêng Tam Hợp, Thu nhật, Lục Hợp, Thiên Thương (khác §69). Q5 Mẫu Thương `土王後` chưa đủ phép theo ngày; Thiên Đức/Hợp quẻ phương bốn tháng UNKNOWN. 720/365/36 giao tiết/29 hai chiều; **34/73 Q11 full-text, 16/73 phổ quát ngày ổn định + 10 conditional, Q10 0/31 full-day**, audit 656/646/109/10. Không phán ngày.

> **D4 Q11 §69 牧養 / Chăn thả gia súc, gia cầm — 13 NGHI/13 KỊ, MẪU THƯƠNG UNKNOWN:** [Việt I tr.861/PDF868, Hán WYG_011-24b..25a](research/d4-q11-herding-section-69.md). Nguồn đầy đủ 13/13, nhưng Q5 母倉 “sau Thổ Vượng” không đồng nhất với legacy “đang Thổ Vượng”; 4 tháng Mão/Ngọ/Dậu/Tý còn Thiên Đức/Hợp quẻ phương UNKNOWN. 720 tổ hợp/365 ngày/36 giao tiết/29 truy vấn hai chiều; không thay oracle ngày. **33/73 Q11 full-text, 16/73 nguồn universal ngày ổn định + 10 conditional; audit 656/646/109/10, Q10 0/31 full-day.** Không chọn ngày.

> **D4 Q11 §53 NẠP TIỀN CỦA 納財 — 12 NGHI, 16 KỊ, MẪU THƯƠNG UNKNOWN:** [Việt I tr.857–858/PDF864–865, Hán WYG_011-20b..21a](research/d4-q11-funds-section-53.md). Chứng trọn chữ 12/16 qua 28 rule code NAP_TAI cũ, giữ Thu nhật là Nghi và không gán Bế/Ngũ Mộ thành Kị. Q5 母倉 “sau Thổ Vượng” **không cùng** cờ legacy “đang Thổ Vượng”, phép theo ngày UNKNOWN. **32/73 Q11 khóa văn bản; 16/73 đủ nguồn phổ quát ngày ổn định + 10 mục có điều kiện; audit 656/646/109/10 trên 765 rule, Q10 0/31 full-day.** Không chọn ngày.

> **D4 Q11 §§18+39 — BẢN HÁN, VIỆT VÀ RANH GIỚI NGÀY:** [§18 Quan đới](research/d4-q11-ceremony-section-18.md) và [§39 May đo](research/d4-q11-tailoring-section-39.md). §18 1 Nghi/13 Kị Hán, bản Việt thêm Kị Bế được giữ thành discrepancy, Q10 百忌日 chứng riêng Chi ngày Sửu. §39 14 Nghi/9 Kị, Phục Nhật Q5 theo tháng, tháng Thiên Đức/Hợp phương quẻ giữ UNKNOWN. **31/73 Q11 full text, 16/73 hoàn chỉnh phép nguồn trên ngày ổn định phổ quát + 10 mục đủ có điều kiện tám tháng; code 656 rule có nguồn, 646 có phép đọc, 109 không thuộc nguồn Q11, 10 chưa có phép đọc trên 765. Q10 0/31 full-day, không chọn ngày.**

> **D4 Q11 §18 冠帶 / Lễ đội mũ, đeo thắt lưng:** [Việt I p848/PDF855; Hán WYG_011-11a](research/d4-q11-ceremony-section-18.md). Đối chiếu riêng sai khác Kị Bế; hai chứng bản Q11 cùng ref Q10 百忌日 Sửu chỉ ở một rule; kiểm 720/365/36 Jie/29 hai chiều.

> **D4 Q11 §39 MAY ĐO / 裁製(裁衣同/):** [Việt T1 p854/PDF861, Hán WYG_011-17a; 復日 Phục Nhật Q5 p464 theo Can ngày–Chi tháng](research/d4-q11-tailoring-section-39.md). Giữ title Hán có dấu ngoặc và ranh giới ngày giao tiết; 720/365/36 Jie/29 hai chiều.

> **D4 Q11 §§15–16 CHÚC MỪNG BAN THƯỞNG / YẾN TIỆC — 15/18 Nghi, 12/13 Kị:** [Việt T1 p848/PDF855; Hán WYG_011-10a/10b](research/d4-q11-celebrations-sections-15-16.md). §16 nhan đề đủ 宴會(㑹親友同/), riêng Kị 酉日, Nghi 五合 cố định; hai mục có 天恩/五離 cố định qua Jie. Q10 PC10 không phô chú Nghi §15 khi 酉日 §16 chỉ là quan hệ nguồn, không thực thi. **Rule code Q11: 655 có chứng bản (+31), 645 có phép đọc (+31), 110 chưa thuộc nguồn gốc, 10 còn thiếu phép đọc trên tổng 765.** **29/73 Q11 full text, 15/73 đủ phép nguồn phổ quát ngày ổn định + chín mục đầy đủ có điều kiện tám tháng; Q10 0/31 full-day**, không chọn ngày.

> **D4 Q11 §§51–52 KHAI TRƯƠNG / LẬP KHẾ ƯỚC GIAO DỊCH — 6/7 Nghi, 19 Kị:** [Việt T1 p857/PDF864, Hán WYG_011-20a/20b; Q4 大耗=Phá p321/小耗=Chấp p319, Q5 四耗 Can Chi mùa p436–437, 五合 Dần/Mão và 五離 Thân/Dậu](research/d4-q11-commerce-sections-51-52.md). Cùng 38 vertical, không engine mới; 720 tổ hợp/365 ngày/36 giao tiết. §52 giữ hai điều kiện cố định khi giao tiết. **27/73 Q11 full-text, 15/73 full source ngày ổn định phổ quát + bảy mục có điều kiện; Q10 0/31 full-day**, không phán ngày.

> **D4 Q11 §§4/5 DÂNG SỚ / DÂNG BIỂU CHƯƠNG — 9/11 NGHI, 15 KỊ:** [Việt T1 trang 845/PDF852, Hán WYG_011-6b/7a, Nguyệt Không Q5 p402, Phúc Đức Q4 p308, Giải Thần Q5 p462](research/d4-q11-memorials-sections-04-05.md). §4 giữ nhan đề gốc Hán có ngoặc (上冊受封同/); §5 thêm 月空/解神. **臨日 vẫn UNKNOWN độc lập**, không mượn 王日. 720 tổ hợp/365 ngày/36 giao tiết. **25/73 Q11 đủ chữ, 13/73 đủ ngày ổn định phổ quát + bảy mục có điều kiện, Q10 0/31 full-day**, không kết luận ngày.

> **D4 Q11 §45 DỰNG CỘT, CẤT XÀ — 11 NGHI/14 KỊ:** [Việt T1 tr.855–856/PDF862–863, Hán WYG_011-18b](research/d4-q11-raise-beams-section-45.md). Tam Hợp hai Chi/tháng, Ngũ Mộ Q5 Can Chi/tháng; 720 tổ hợp/365 ngày/36 giao tiết. **Thiên Đức/Hợp UNKNOWN ở bốn tháng phương quẻ; 23/73 Q11 đủ chữ, 13/73 đủ phép nguồn phổ quát ngày ổn định + bảy mục có điều kiện trong tám tháng; Q10 0/31 full-day**, không chọn ngày.

> **D4 Q11 §28 TĂNG THÊM NHÂN KHẨU — 7 NGHI/17 KỊ:** [Việt T1 tr.851–852/PDF858–859, Hán WYG_011-14a; Tử Thần Q4 p312, Thiên Thương Q6 p508, Cửu Không Q5 p432](research/d4-q11-family-growth-section-28.md). 720 tổ hợp, 365 ngày, 36 giao tiết; 平日 và 死神 là hai Kị cùng vị trí Trực Bình, không gộp. **22/73 Q11 đủ chữ, 13/73 đủ nguồn phổ quát trên ngày ổn định + sáu mục có điều kiện tám tháng; Q10 0/31 full-day**, không phán ngày.

> **D4 Q11 §§25/26 — KẾT MỐI HÔN NHÂN / ĐEM ĐỒ LỄ DẠM HỎI:** [Việt T1 p850–851/PDF857–858, Hán WYG_011-13a/13b](research/d4-q11-marriage-sections-25-26.md). 14/12 Nghi, 20 Kị; §25 có thêm 六合/五合. Q5 五合 Dần/Mão, 五離 Thân/Dậu, 八專 năm cặp Can Chi cố định vẫn biết qua giao tiết. 720 tổ hợp/365 ngày/36 giao tiết. **21/73 Q11 đủ chữ, 12/73 đủ mệnh đề mọi tháng ổn định + sáu mục đủ có điều kiện tám tháng; Q10 0/31 full-day.** Không phán ngày.

> **D4 Q11 §§23/24 LÊN QUAN NHẬM CHỨC / LÀM CHÍNH SỰ THÂN DÂN:** [Việt T1 p850/PDF857, Hán WYG_011-12b](research/d4-q11-official-posts-sections-23-24.md). 18/19 Nghi, 15 Kị; §24 thêm 六儀 Q4 p353. **官/守/相/臨日** bốn Nghi chưa có oracle, không mượn 王日; Q5 五墓 p435, Q6 往亡 p550. 720 tổ hợp/365 ngày/36 giao tiết; **19/73 Q11 đủ chữ, 12/73 đủ điều kiện phổ quát, 4 mục điều kiện tám tháng; Q10 0/31 full-day**.

> **D4 Q11 §10 CỬ NGƯỜI CHÍNH TRỰC — 14 NGHI/13 KỊ GỐC:** [Việt T1 p846/PDF853, Hán WYG_011-8b; Nguyệt Ân Q5 p417, Tứ Tướng Q5 p420, Thời Đức Q5 p422, Cát Kỳ Q4 p306 và Thiên Hỷ Q4 p323](research/d4-q11-upright-section-10.md). **480/720** tổ hợp đủ 27 mệnh đề Q11; **240/720** ở bốn tháng phương quẻ giữ Thiên Đức/Hợp UNKNOWN; 365 ngày, 36 giao tiết. **17/73 đủ văn bản, 12/73 đủ ngày ổn định phổ quát, thêm 4 mục trong tám tháng, Q10 0/31 full-day**. Không chọn ngày.

> **D4 Q11 §§49/50 — ĐAN DỆT / Ủ MEN, 5/4 NGHI VÀ 11 KỊ:** [Việt T1 tr.856–857/PDF863–864, Hán WYG_011-19b/20a; Thiên Nguyện Q5, Tam/Lục Hợp, Ngũ Phú, Nguyệt Hại Q6, Nguyệt Phá Q20](research/d4-q11-weaving-fermentation-sections-49-50.md). **庚日 = Canh nhật, 辛日 = Tân nhật** vẫn biết qua giao tiết; 720 tổ hợp, 365 ngày, 36 giao tiết. **16/73 Q11 đủ chữ, 12/73 đủ mọi mệnh đề ngày ổn định, thêm ba mục đủ có điều kiện tám tháng; Q10 0/31 full-day**. Không có verdict.

> **D4 Q5 BẢY NGHI Q11 §§7/11/14 — NGÀY KHÔNG PHẢI PHƯƠNG QUẺ:** [Đồ hình Việt T1 in 387/PDF394 (Thiên Đức), in 398/PDF405 (Thiên Đức Hợp), cùng Q5 p395/400/407/411/426](research/d4-q5-seven-yi-original-oracles.md). **Bốn tháng Mão/Ngọ/Dậu/Tý:** Thiên Đức và Thiên Đức Hợp UNKNOWN, không suy phủ định Nghi. Tám tháng khác thêm 3 mục đủ mệnh đề Q11 trên ngày ổn định (**13/73 theo tháng, không phổ quát**); vẫn **14/73 đủ chữ, 10/73 đủ mệnh đề phổ quát ngày ổn định, Q10 0/31 full-day**. Không phán chọn ngày.

> **D4 Q6 DƯƠNG ĐỨC/ÂM ĐỨC — HAI ORACLE NGUỒN NẠP GIÁP CÀN/KHÔN:** [Đã mở Việt T1 p527/PDF534 và p529/PDF536, Hán WYG_006-48b..50a: tháng Dần khởi Tuất thuận sáu dương và Dậu nghịch sáu âm](research/d4-q6-yang-yin-virtue-original-oracles.md). §§11/14 nay đọc được hai Nghi theo ngày, 720 tổ hợp/365 ngày/36 giao tiết. **14/73 Q11 đủ chữ, 10/73 đủ mọi mệnh đề ngày ổn định; Q10 0/31**. Còn 7 Nghi UNKNOWN.

> **D4 Q11 §7 覃恩肆赦 / ÂN SÂU, ĐẠI XÁ — 9 NGHI, VÔ KỊ, CHƯA ĐỦ ORACLE:** [Việt T1 tr.845/PDF p852, Hán WYG_011-7b: exact 宜天徳…天願王日開日 và 忌無](research/d4-q11-amnesty-section-07.md). Thiên Ân Q5, Khai Nhật Q4 kiểm được, 7 Nghi khác UNKNOWN. 720 tổ hợp/365 ngày/36 giao tiết; **14/73 đủ chữ Q11, vẫn 10/73 đủ ngày không giao tiết, Q10 0/31 full-day**.

> **D4 Q11 §§11/14 — CÙNG 11 NGHI, VÔ KỊ, NHƯNG CHƯA ĐỦ ORACLE NGÀY:** [Việt T1 tr.847/PDF p854, Hán WYG_011-9a/9b: 宜天徳…陽徳隂徳…開日, 忌無](research/d4-q11-no-ji-headings-11-14.md). 720 tổ hợp, 365 ngày, 36 giao tiết; Dương Đức/Âm Đức nay có oracle Q6; 7 yếu tố khác vẫn UNKNOWN. **14/73 Q11 đủ văn bản, chỉ 10/73 đủ điều kiện ngày ổn định, Q10 0/31 full-day**.

> **D4 Q11 §31 KÊ GIƯỜNG — 1 NÊN NGUY, 14 KỊ:** [Việt T1 tr.852/PDF p859, Hán Q11 WYG_011-15a; Thiên Lại Q6 T1 p500, Ngũ Mộ Q5 T1 p435, Chi ngày 申日](research/d4-q11-bed-placement-section-31.md). 720 tổ hợp, 365 ngày, 36 giao tiết; **11/73 Q11 đủ chữ, 10/73 đủ điều kiện ngày ổn định, Q10 0/31 full-day**. Không cho chọn ngày.

> **D4 §13 布政事 / BAN BỐ CHÍNH SỰ — 1 NÊN THIÊN ÂN, 10 KỊ:** [Việt T1 tr.847/PDF p854, Thiên Ân T1 p404/PDF p411, Hán WYG_011-9b/Q5 WYG_005-18b..19a; mười Kị Q4/Q5/Q6/Q20](research/d4-q11-government-section-13.md). 720 tổ hợp, 365 ngày, 36 giao tiết; Thiên Ân Can Chi cố định vẫn xác định được vào giao tiết. **10/73 mục Q11 đủ văn bản, 9/73 đủ điều kiện ngày không giao tiết, Q10 0/31 full-day**. Không kết luận chọn ngày.

> **D4 Q11 §47 ĐÚC ĐỒ — MƯỜI KỊ NGUỒN Q4/Q5/Q6/Q20:** [Việt T1 tr.856, Hán WYG_011-19b; giữ dị chữ 九焦/Cửu tiêu và nguồn Q5 Cửu Khảm](research/d4-q11-casting-section-47.md). 720 tổ hợp, 365 ngày, 36 giao tiết; **9/73 đủ văn bản hai chứng bản, 8/73 đủ điều kiện Q11 trên ngày ổn định**, Q10 0/31 full-day, không phán ngày.

> **D4 Q11 §67 ĐI THUYỀN VƯỢT SÔNG NƯỚC — TRỌN NGUỒN NĂM KỊ:** [Việt T1 tr.861/Hán Q11 WYG_011-24a, không Nên, Chiêu Diêu Q4/Hàm Trì Q6/Bát Phong–Cửu Khảm–Xúc Thủy Long Q5](research/d4-q11-cross-water-section-67.md). 720 tổ hợp, 365 ngày, 36 giao tiết; **8/73 Q11 đủ chữ**, **7/73 đủ điều kiện ngày ổn định**, Q10 0/31 full-day. Không khuyên chọn ngày.

> **D4 Q10 PC10 NGÀY DẬU / YẾN TIỆC — CHÚC MỪNG:** [Việt T1 tr.835 và 848; Hán WYG_010-74b / Q11 §§15–16](research/d4-q10-pc10-banquet-award-source-day-scope.md). Có bốn quan hệ ở cùng kernel PC09/10/11, nhưng chỉ là chứng cứ ngày và phạm vi; không thực thi bỏ Nên hay chọn ngày.

> **D4 §48 苫蓋 — DỌI, LỢP NÓC NHÀ TRANH:** [Việt T1 p856, Hán Q11 WYG_011-19b: Kị 天火/Thiên Hỏa và 午日/Ngọ nhật; Q10 Việt p800/Hán 40b đồng nhất việc và tên Tai Sát; Q6 Việt p486 khóa bảng tháng/ngày](research/d4-q11-roof-cover-section-48.md). **7/73 Q11 trọn văn bản**, **6/73 đủ điều kiện nguồn trên ngày ổn định**, 0/31 Q10 full-day oracle. Không tạo vertical mới hoặc cho ngày tốt từ vắng Kị.

> **D4 §30 遠迴 / TỪ XA VỀ — FULL Q11 NGUỒN KHÔNG VERTICAL:** [Việt T1 p852, Hán Q11 WYG_011-15a: không có dòng Nên, chỉ Kị 月厭 Q4 và 歸忌 Q6; cả hai bảng Việt/Hán đã khóa, 720 trường hợp + 365 ngày + giao tiết ba múi giờ](research/d4-q11-return-home-section-30.md). **6/73 trọn chữ Q11**, **5/73 đủ các điều kiện Q11 trong ngày ổn định**, Q10 **0/31 full-day oracle**, không khuyên chọn ngày. Lời kết Hán nói rõ `除所忌之外無日不宜也` nhưng không mở quyền phô chú.

> **D4 PHÔ CHÚ Q10 PC09/PC11 THEO ĐIỀU KIỆN CAN CHI VÀ VIỆC CON:** [Ngày Tỵ: Kị 出行, không chú Nên 出師/遣使; ngày Đinh: Kị 剃頭, không chú Nên 整容, trang Việt T1 835/Hán WYG_010-74a/b, giữ 3 liên hệ 2 khoản và 3 mục Q11 §19/22/34](research/d4-q10-pc09-pc11-source-day-scope.md). Chỉ là nguồn ngày/phạm vi, **chưa** được phép thực hiện Phô chú hay chọn ngày.
> **D4 KHOẢNG TIẾT ĐÃ NỐI CÙNG BUNDLE Q10/Q11:** [§63/65/66 có kết quả điều kiện thời gian trên ngày IANA qua một factor pass, hai chiều và API tra nguồn đang có, web fail-closed](research/d4-q11-seasonal-bundle-integration.md). Khớp khoảng **không** suy thành Nên; giao tiết UNKNOWN, Q10 vẫn chặn.

> **D4 KHOẢNG TIẾT KHÍ Q11 (SOURCE-ONLY):** [§63/65/66, Việt Tập I tr.860 và Hán WYG_011-23b/24a: chứng minh sau/trước tiết khí, kiểm ngày ranh theo múi giờ, giữ UNKNOWN khi giao tiết](research/d4-q11-seasonal-source-intervals.md). Chưa sinh Nên từ token ngày, chưa nối vào bundle/API, không nâng độ phủ mục trọn nguồn.

> **D4 NGUYÊN MỤC KHÔNG CÓ VERTICAL VÀ CHƯA KHÓA ORACLE:** [§38 針刺 Châm cứu, Tập I tr.854 / Hán WYG_011-16b: không Nên, Kị 血支 (Huyết Chi=Bế Q4) và 血忌 (Huyết Kị còn UNKNOWN)](research/d4-q11-unmapped-source-only-section-38.md). Có **5/73 trọn chữ Nên/Kị hai bản**, **chỉ 4/73 đủ kiểm tất cả điều kiện Q11 trên ngày ổn định**, không có ngày được kết luận do Q10 còn thiếu. Không tạo vertical thứ 39.

> **D4 CÂU GHÉP Q11 4 MỤC — CHỈ CẤU TRÚC NGUỒN:** [§6/9/12/46 `又…與…併者` đối chiếu đúng trang Việt 845/846/847/856 và Hán WYG 7b/8a/9a/19a, giữ hai nhóm điều kiện và UNKNOWN](research/d4-q11-compound-source-clauses.md). Chưa phát Nên độc lập từ câu ghép, **không** nâng 5/73 mục khóa văn bản hay 4/73 mục đủ mệnh đề trong ngày, không mở quyền chọn ngày.

> **D4 4/73 MỤC Q11 CHỨNG NHẬN TRỌN NGUYÊN MỆNH ĐỀ:** [§37 療目 Chữa mắt, bản Việt T1 tr.854 và Hán WYG_011-16b: KHÔNG CÓ NÊN, duy nhất Kị Bế; lời kết Hán 療目針刺無宜日](research/d4-q11-negative-only-section-37.md). Cùng một bộ giải Q11+Q10, không đảo phủ định Kị thành Nên; tất cả 31 khoản Q10 vẫn bị khóa phán quyết.

> **D4 3/73 MỤC Q11 CHỨNG NHẬN TRỌN NGUYÊN MỆNH ĐỀ:** [Cùng một compiler cho Nhập học §17, Quét dọn nhà cửa §59 và Tróc nã §64, chứng bản Việt/Hán và đầy đủ Nên/Kị; Q5 除神 và Q6 往亡 kiểm riêng](research/d4-q11-full-source-mixed-59-64.md). Cả ba vẫn chưa đủ phép cân Q10; không cho phép kết luận ngày.

> **D4 1/73 MỤC Q11 CHỨNG NHẬN TRỌN NGUYÊN MỆNH ĐỀ:** [Nhập học 入學, bản Việt T1 tr.848 và Hán WYG_011-10b, hai Trực 成/開, 忌無; cùng AST Q10/Q11, 720 case 12×60 và 365 ngày thực, giữ UNKNOWN khi giao tiết](research/d4-q11-full-source-section-17.md). Chứng nhận đủ nguồn Q11 riêng mục, **không** phô chú hay khuyên chọn ngày khi Q10 chưa đủ.

> **D4 gác nguồn Hán đúng thao tác Q10:** [PC25 không có ngoại lệ Đức vẫn Kị, giữ UNKNOWN thay vì giả mượn PC04/05; cổng bắt buộc mỗi thao tác mô phỏng có chữ Hán đúng khoản và offset](research/d4-q10-annotation-action-source-proof.md). PC06 cần trigger riêng, không phát trace ngoại lệ từ cờ Theo Kị đơn lẻ.

> **D4 PC08 Q10 ↔ §56 Q11 một source kernel:** [Hai câu Hán không ghi Nên Q10 nối đúng Kị có phạm vi Q11, cùng Can Chi và bộ điều kiện ba trạng thái, giữ dị thể 夘/卯, không cho phô chú](research/d4-q10-pc08-q11-56-source-condition-link.md). Không nhân bản 31 engine.

> **D4 ĐIỀU KIỆN NGUỒN BA TRẠNG THÁI:** [Một AST chung Can/Chi ngày, VA/HOAC/UNKNOWN, đọc 4 câu 止宜/止忌 từ §8/56/58, giữ việc con và cùng source bundle Q10/Q11 hai chiều; không phán Nên/Kị](research/d4-q11-scoped-source-propositions.md). Đối chiếu 60 Can Chi và 365 ngày thực.

> **D4 CỔNG NGỮ PHÁP NGĂN NGÀY SAI:** [Không phát Nên/Kị đơn lẻ từ 又…與…併者, 止宜/止忌, ranh tiết khí; sửa Q11 土王用事後 “sau” ≠ Q1 đang trong 18 ngày](research/d4-q11-source-grammar-boundary.md). Ở source kernel và kiểm nhất quán, không chỉ UI.

> **D4 cú pháp Hán 73 mục Q11:** [Một ledger dấu hiệu 又…與…併者, 止宜/止忌, 土王用事後, khoảng tiết khí, lời kết sáu mục không có 宜, 忌無 và chú dẫn Q10; có offset chữ nguồn và lý do UNKNOWN theo từng mục](research/d4-q11-original-han-grammar-ledger.md). Chưa tự biên dịch ngữ nghĩa hay ngoại lệ.

> **D4 cổng nguyên chữ Hán từng rule Q11:** [So đúng token/alias Hán trên đúng phía 宜/忌 và đúng mục 73, có vị trí chữ nguồn để tra cứu](research/d4-q11-original-han-lexeme-guard.md); kiểm toàn bộ 614 rule code đã đọc được, không tự đủ cú pháp 又/止/後 hoặc 31 phép cân Q10.

> **D4 Q10/Q11 một mã nguồn 73 mục:** [Chiếu 11 legacy aliases và 13 cạnh Phô chú PC12/19/22/24/25 về một danh tính Q11:SECTION_XX; kiểm cả câu Hán Q10 lẫn tiêu đề/trang Q11, giữ ngoại lệ không phô chú](research/d4-q10-q11-original-section-identity.md).

> **D1/D4/D8 31 khoản Hán Phô chú Q10:** [Khóa nguyên chữ và checksum WYG từng khoản (30 凡 + 1 đoạn kết), PC23 thiếu câu Việt; một API/form đọc nguồn, không mở phô chú hay verdict](research/d1-q10-31-verbatim-han-integrity.md).

> **D1/D4/D8 73 nguyên văn Hán Nên/Kị Quyển 11:** [Một source-ledger có checksum WYG, 73 câu Kị, 67 câu Nên và 6 mục không có dòng Nên cùng lời kết chung; một form tra chữ Hán không cần ngày, tuyệt đối chưa có verdict](research/d1-q11-73-verbatim-han-clauses.md). Không nhầm nhập đủ chữ Hán với kiểm đủ bản Việt/Q10.

> **D4 Q4 Âm Dương Bất Tương & 10 nguồn còn chặn:** [Một bảng tập Can Chi theo tháng cho 陰陽不將; năm nhóm lý do Mẫu Thương, Vô Lộc, Thượng Sóc, Phục/Xã, Sóc–Huyền–Vọng hiện đúng mục Q11 trong API tra ngày](research/d4-q4-yinyang-set-unread-source-gates.md). Phép đọc code Q11 613→614/624, không kết luận ngày.

> **D4 Q4/Q5 8 thần sát cùng phương pháp:** [Thiên Cẩu, Địa Hỏa, Yếm Đối/Chiêu Diêu, Cửu Khảm, Bát Phong, Xúc Thủy Long, Ngũ Hư](research/d4-q4-q5-month-season-families.md). Phép đọc code Q11 từ 604→613/624, không phô chú.

> **D8 tra chứng cứ gốc Q11 theo ngày:** [Một ngày/múi giờ, đúng 73 mục nguyên thư, trace Hán–Việt từng rule và lý do chưa đủ phép Q10](research/d8-q11-one-day-original-source-explorer.md); một API + một form nguồn trong trang tra cứu, không tạo ứng viên ngày tốt.

> **D4 7 công thức Q5 cuối:** [Dân/Vương Nhật, Phục Nhật, Tứ Hao, Cửu Không, Trọng Nhật, Ngũ Hợp dùng đúng bảng/luật mùa và Chi cố định](research/d4-q5-seven-formulas-source.md). Thêm 24 rule code có phương pháp Q11 580→604/624; không cấp kết luận ngày.

> **D4 Q6 Địa Nang đính chính:** [Chọn đúng bảng 按 (48 chữ có 23 chữ sai trong bảng Lịch lệ lưu truyền), 12 tháng × 2 Can Chi](research/d4-q6-dianang-corrected-monthly.md), kiểm riêng nguồn Việt/Hán; 573→580 rule code đọc được, không phô chú.

> **D4 7 bảng Chi tháng Q6:** [Phổ Hộ, Phúc Sinh, Thánh Tâm, Ích Hậu, Tục Thế, Du Họa và Thổ Phù theo oracle Việt/Hán](research/d4-q6-ritual-branch-monthly.md), chung 1 phép đọc Q11; 551→573 quy tắc code có phương pháp, không đồng nhất alias sai.

> **D4 10 phương pháp Q5 dùng chung:** [Thiên Đức, Nguyệt Đức/Hợp, Nguyệt Ân, Thiên Nguyện/Xá/Ân, Tứ Tướng, Thời Đức; phân biệt ngày với quẻ](research/d4-q5-multiformula-provenance.md). 441→551 quy tắc code Q11 có phương pháp đọc, không giả bốn quẻ thành ngày.

> **D4 Q6 hai vòng Tứ Trọng:** [Đại Thời/Hàm Trì và Thiên Lại/Trí Tử theo Hán Q6 và Việt Tập I trang 496/500](research/d4-q6-four-middle-branches.md), thêm 33 phương pháp đọc Q11 trong code 408→441/624; không biến witness thành phô chú.

> **D8 tra cứu mức độ code thực tế:** [Một endpoint metadata cho 73 section Q11, nguồn Việt/Hán, số quy tắc đã mã hóa và số có phương pháp đọc; Q10 31 khoản/PC23 bị chặn](research/d8-q10-q11-public-implementation-evidence.md). Giao diện Tra cứu nguyên thư giải thích rõ đây KHÔNG phải tỷ lệ đầy đủ sách hay kết luận ngày tốt.

> **D4 cổng đủ nguồn Q10/Q11 trước phô chú:** [Một gate fail-closed ghép chứng cứ từng rule Q11, audit 73 mục, Q10 31 khoản và chặn PC23 thành lý do UNKNOWN theo từng ngày/việc; không tự sinh ngày tốt](research/d4-q10-q11-source-readiness-gate.md). Hai chiều tái dùng cùng gate và 1 lần factor/ngày, không tạo vertical/API.

> **D5 ranh giới legacy:** [API chọn ngày theo 38 việc và tổng quan tháng cũ đều gắn tình trạng chưa qua toàn bộ phép Nghi Kị–Dụng sự; giao diện một cảnh báo dùng chung, không che lấp trạng thái thiếu nguồn](research/d5-legacy-outcome-scope.md). Không tạo vertical, không thay lịch pháp công khai.

> **D1 Q10 PC23 sai khác hai chứng bản:** [Hán WYG_010-76a có khoản về khai kho/xuất hàng và 專忌; bản Việt Tập I p837 lược khoản này](research/d1-q10-pc23-vietnamese-omission.md). Registry chỉ giữ Hán cho PC23, chặn admission/runtime; không tự gán trang Việt kề bên thành chứng cứ của câu thiếu.

> **D4 Nguyệt Phá liên quyển Q4/Q10/Q20:** [Một chứng cứ 月破, Hán 月建所衝 và Việt T2 Nguyệt biểu p311; Q10 có ngoại lệ](research/d4-q11-q20-nguyet-pha-cross-volume.md). Thêm 23 rule Q11 có phương pháp đọc gốc, 385→408/624, chưa phô chú.

> **D4 năm họ Can Chi Q5 dùng chung:** [Tứ Phế, Tứ Kị, Tứ Cùng theo mùa; Ngũ Mộ theo tháng; Bát Chuyên Can Chi cố định](research/d4-q11-q5-can-chi-families.md): +47 rule code có oracle source, 338→385/624, không tạo 5 evaluator/vertical và không cấp kết luận ngày.

> **D4 Q10 MẪU THƯƠNG — CHỮ 吉/次之 LÀ THỨ TỰ TƯƠNG ĐỐI:** [Ảnh Việt T1 in771–772/PDF778–779 + Hán Q10 WYG_010-10b..11a/Q5 WYG_005-26b](research/d4-q10-mau-thuong-relative-strength-bilingual-glyph-conflict.md). Xuân Hợi>Tý, Hạ Dần>Mão, Đông Thân>Dậu; Thu/Thổ Vượng UNKNOWN, Hán Q10 己午 ≠ Q5 巳午/Việt Tị Ngọ. Một bundle/one-factor, HTTP+Web chỉ nguồn, không mở Nên/Kị; #377/#388 OPEN.

> **D4 Q12 HAI XÃ — HAI CÁCH ĐỌC CHÚ THÍCH VIỆT “NĂM NGÀY”:** [Ảnh T1 in870/PDF877, Hán WYG_012-10b, 201 năm ×3 IANA](research/d4-q12-hai-xa-chu-thich-nam-ngay-hai-cach-doc.md). Shadow độc lập kiểm Mậu trong ±5 ngày và Mậu thứ năm, mọi ứng viên còn UNKNOWN tại Q11 §33; không chọn ngày Xã hoặc diễn giải thay Hán, #395 OPEN.

> **D4 Q12 Hai Xã – sai khác nguồn:** [Hán Q12 + Việt Tập I p870 quy định Mậu gần hai phân; code legacy dùng Mậu thứ năm sau bốn Lập; có năm lệch 10 ngày và năm hai Mậu cùng gần](research/d4-q12-two-she-source-discrepancy.md). Shadow comparison, chưa sửa production và không cấp oracle Phục/Xã; [ADR 0015](decisions/0015-q12-she-date-source-discrepancy.md).

> **D4 chứng cứ Q5 dùng chung:** [Giải Thần theo 12 tháng và Trừ Thần/Ngũ Ly theo hai Chi Thân/Dậu, đối chiếu Hán–Việt §33 Tắm gội; còn Phục/Xã](research/d4-q5-shared-witness.md). Thêm 13 rule code có phương pháp nguồn, không mở Q10/date verdict.

> **D4 22 thần sát Q4 theo Kiến trừ:** [Một nguồn Trực–thần sát có oracle 12×12 để mở thêm 39 rule gốc Q11, không biến witness thành ngày tốt](research/d4-q11-q4-officer-factor-witness.md).

> **D4 một registry 11 bảng Q6 có oracle:** [Dùng chung nguồn tháng/Chi ngày để mở thêm 139 phép đọc rule gốc Q11; vẫn source-only, chưa có ngày tốt](research/d4-q11-q6-monthly-registry-witness.md).

> **D4 kiểm kê rule Q11 đang có:** [Tách 73 mục nguồn thành 38 crosswalk/35 chưa có, phân loại rule Hán–Việt gốc, rule bổ sung Q10 và điều kiện chưa đọc](research/d4-q11-rule-implementation-coverage-audit.md). Đây không phải tỷ lệ hoàn tất sách.

> **D4 hai chiều tra nguồn Q11:** [Ngày→chứng cứ Dụng sự và việc→ngày có chứng cứ từ một chỉ mục 73 mục, chưa phải ngày tốt](research/d4-q11-dual-source-views.md). Không tạo evaluator/endpoint theo việc.

> **D4 kiểm nhất quán nguồn Q10/Q11:** [Một cổng fail-closed cho 73 mục, thần sát, Trực, Can Chi, ngày âm, Thổ vượng trong cùng ngày](research/d4-q10-q11-source-consistency-gate.md). Không nâng source-positive thành verdict.

> **D4 Q11 Thổ Vượng nguồn:** [SỬA: Q1 đang trong 18 ngày trước bốn Lập khác chữ Q11 土王用事後 là sau Thổ vượng; chặn raw Kị sai ở §55/§71/§68 và 15 mục Hán có mốc “後”](research/d4-q11-earth-reign-witness.md).

> **D4 Q11 ngày âm theo Sóc:** [Chứng cứ Kị ngày âm của §34/§35 từ lịch thiên văn dùng chung, chống khai sai ngày Sóc và múi giờ](research/d4-q11-lunar-day-witness.md); chưa phải Kị sau Q10.

> **D4 Q11 Can/Chi ngày:** [Chứng cứ Nên Hợi/Tý §33 và Kị Đinh §34 / Giáp §54 từ Can Chi ngày dân sự](research/d4-q11-day-stem-branch-witness.md); không tự coi là phán ngày tốt/xấu.

> **D4 Q11 Thập nhị Trực gốc:** [Quy tắc Kiến trừ Q4 cho Nên Chấp/Thu và Kị Bình/Thu của các mục Q11, không suy ngày tốt](research/d4-q11-twelve-officer-witness.md), bảo vệ ngày giao tiết.

> **D4 một ngày, một nguồn Q10/Q11:** [Lấy factor một lần để dựng chứng cứ lịch Q10 + chỉ mục 73 Dụng sự Q11, không tạo verdict từ raw rule chưa cân](research/d4-q10-q11-one-day-source-bundle.md).

> **D4 Q11 Kị theo tháng thực:** [Nguyệt yếm Q4, Vãng vong Q6 là raw Kị từng rule, giữ guard giao tiết và không trộn supplement Q10 vào nguyên văn Q11](research/d4-q11-month-factor-witness.md).

> **D4 một Q11 source index 73 mục:** [Hai cách tra ngày→việc và việc→ngày dùng cùng chứng cứ source-positive, 35 mục chưa có rule không suy thành không Nên](research/d4-q11-one-book-index.md). Chưa phải kết luận chọn ngày.

> **D4 Q11 raw source witness:** [Nên/Kị gốc _từng rule_ đã source-lock cho §71–73 với factor Q5, không tự nhận là toàn bộ Nên/Kị của ngày](research/d4-q11-native-positive-witness.md). Không vòng lặp từ kết quả Q10 về Q11.

> **D4 Q10 Nguyệt yếm ngày thực:** [Dùng bộ thần sát Q4/Hán–Việt, chứng cứ PC16 trong cùng context PC15/PC27](research/d4-q10-pc16-real-day-evidence.md). Chưa tự tạo Nên Q11.

> **D4 Q10 Vãng vong ngày thực:** [Dùng factor service Q6, oracle 12×12, source Việt–Hán để cấp PC15 vào cùng ngày Khai PC27](research/d4-q10-pc15-real-day-evidence.md). Không dựng Nên nguồn Q11.

> **D4 chứng cứ ngày Khai thực tế:** [Dùng cùng calendar service + Q4 12×12, bảo vệ ngày giao tiết không xác minh cả ngày](research/d4-q10-pc27-real-day-evidence.md). Chỉ cấp context PC27, chưa có Q11 facts thực tế.

> **D4 Q10 PC28 partial:** [Tứ kị/Tứ cùng gặp Minh phệ/đối: không chú Nên Phá thổ/Khải toản khi tổ hợp đã khóa, chưa động Kị](research/d4-q10-pc28-partial-bark.md).

> **D4 Q10 PC14 có giới hạn:** [Chỉ giao hai Kị §8/§10 đã kiểm thì không chú Nên §9, không tự suy phép OR](research/d4-q10-pc14-conservative-intersection.md). Không đủ oracle ngày.

> **D4 Q10 một ngữ cảnh có kiểu:** [Hợp đồng `NguCanPhoChuQ10` chung cho PC07/15/16/27, không tăng tham số theo mỗi khoản](research/d4-q10-single-context-contract.md). Không chạy oracle ngày trong shadow.

> **D4 Q10 PC27:** [Ngày Khai chỉ hạn chế chữ Nên ở Phá thổ/An táng/Khải toản, giữ nguyên Kị vì thiếu oracle cho 遇忌](research/d4-q10-pc27-open-day-partial.md). Chưa đầy đủ khoản 27.

> **D4 Q10 PC16:** [Nguyệt yếm: chặn Nên bốn việc công vụ và đổi nhãn Tuyên → Bố, ba trạng thái chứng cứ](research/d4-q10-pc16-nguyet-yem.md); semantic shadow only.

> **D4 Q10 PC17/20:** [Quan hệ 1→N từ mục Q11 gốc, sáu cạnh, giữ ngoại lệ Đức vẫn Kị](research/d4-q10-pc17-pc20-source-relations.md); PC18/21 chưa đủ phép.

> **D4 Q10 PC13:** [Kị 詔命公卿招賢 chặn chú Nên 施恩封拜/舉正直 theo nguồn; PC14 không suy ngược](research/d4-q10-pc13-taboo-source.md). Vẫn shadow, chưa date oracle.

> **D4 Q10 khoản 15:** [Đổi nhãn Nên Tuyên chính sự → Bố chính sự khi gặp Vãng vong, chỉ là projection phô chú](research/d4-q10-pc15-annotation-rename.md). Không tạo quy tắc Nên mới.

> **D4 PC12:** [Cầu phúc → Cầu tự, một chiều, 13 cạnh/11 canonical Q11 IDs trong cùng shadow kernel](research/d4-q10-pc12-cau-phuc-cau-tu.md). Runtime chưa bật.

> **D4 một shadow kernel:** [Gộp PC02–11 có giới hạn với liên thông PC19/22/24/25, giữ Kị gốc và hai trạng thái cân bằng](research/d4-unified-annotation-shadow.md). Chưa có independent date oracle.

> **D4 PC07–11:** [Chặn ghi Nên khi Kị liên quan theo nguồn; 3 khoản chặn do chưa tách việc con](research/d4-q10-conditional-no-nen.md). Chưa bật production.

> **D4 Q10 ưu tiên phô chú:** [Shadow proof khoản 2–6, giữ Kị ngoại lệ và phân biệt cân bằng Có Nên khoản 25](research/d4-q10-priority-proof.md). Chưa chạy chọn ngày production.

> **Q11 canonical source index:** [73 headings Hán có nguồn, 38/35 scope, và hiệu đính 11 mốc trang WYG](research/d1-q11-73-han-source-index.md). Không biến 73 mục thành 73 phép chọn ngày.

> **D8 tra cứu nguồn công khai:** [36 quyển/12 nhóm và mức kiểm chứng thực tế lấy từ registry, không công bố nội bộ](research/d8-public-source-registry.md).

> **D4 shadow proof:** [Phép xử lý Phô chú Q10 liên thông (giữ nguyên Kị gốc, không cho suy vòng)](research/d4-q10-annotation-relation-proof.md).
> Chỉ có test synthetic, chưa vào kết quả sản xuất.

> **D1.3b:** [Q10–Q11 canonical link subgraph (9 Q11 IDs, 12 hướng)](research/d1-q10-q11-canonical-links.md).
> Chưa bật liên kết vào kết quả đánh giá ngày.

> **D3/D5.1:** [Calendar-first UX — lịch tháng/ngày không DOB, ba điểm vào và proxy](research/d3-calendar-first-interface.md).

> **D2.1:** [API lịch thuần dữ kiện ngày, không cần DOB và chưa gắn phô chú](research/d2-public-calendar-facts.md).

> **D1.7 đang xây:** [Cổng rule admission chung của 36 quyển, Q10 và Q36](research/d1-rule-admission-gate.md).
> Có test, chưa nối compiler/evaluator production.

> **D1.5–D1.6:** [Hồ sơ ngữ cảnh và outcome ba chiều có kiểm chứng nguồn](research/d1-context-outcome-contract.md).
> Cấp contract, chưa thay kết quả chạy.

> **D1.4 đang triển khai:** [Q36 Biện ngụy — 27 headings/26 mục Việt và kiểm soát mệnh đề bị bác](research/d1-q36-negative-evidence-guard.md).
> Không biến heading Biện ngụy thành thần sát production.

> **D1.3 đang triển khai:** [Ma trận Phô chú Q10 — 31 khoản/15 liên hệ Q11, giữ ngoại lệ và provenance](research/d1-q10-pho-chu-clause-matrix.md).
> Đây chưa phải 31 phép luận đã được bật production.

> **Đã triển khai nền D1:** [Registry nguồn Hiệp Kỷ: 36 quyển, Việt/Hán, section ID và validation](research/d1-unified-source-registry.md).
> Đây là cổng cấu trúc, **không** phải chứng nhận đã hoàn thiện Q10/Q11.

> **Hệ thống Hiệp Kỷ thống nhất:** [blueprint](system-blueprint.md) ·
> [ma trận 36 quyển](source-to-system-matrix.md) ·
> [roadmap triển khai](implementation-roadmap.md).
> Q11 chỉ là một nguồn trong hệ, không còn là trục phát triển.

> Tham khảo thị trường (không phải nguồn oracle):
> [Benchmark các website Hoàng lịch Trung Quốc 2026](research/chinese-almanac-sites-benchmark-2026.md).
> Số liệu lưu lượng là ước tính toàn domain; phân biệt tự tuyên bố theo sách và
> quy tắc đã đối chiếu độc lập.

> Tổng luận dẫn đường cho toàn hệ thống (Tập I tr. 14–25; đối chiếu Hán Q10/Q11/Q33):
> [t1-tong-luan-system-design.md](research/t1-tong-luan-system-design.md).
> Cách chuyển từ danh mục Dụng sự sang engine sách: [ADR 0013](decisions/0013-book-led-core-flows.md).

Đây là bảng theo dõi tri thức đã được xác minh. Không đánh dấu VERIFIED nếu chưa đối chiếu đủ nguồn cần thiết.

| Chủ đề                    | Module   | Nguồn chính                             | Trạng thái    | Implementation                   | Oracle test                                | Ghi chú                                          |
| ------------------------- | -------- | --------------------------------------- | ------------- | -------------------------------- | ------------------------------------------ | ------------------------------------------------ |
| Thiên Can                 | calendar | T1 Q1 p55, p91 + Hán Q1                 | ORACLE_TESTED | domain/heavenly-stem.ts          | calendar-domain.spec.ts                    | docs/research/heavenly-stems-earthly-branches.md |
| Địa Chi                   | calendar | T1 Q1 p55, p91 + Hán Q1                 | ORACLE_TESTED | domain/earthly-branch.ts         | calendar-domain.spec.ts                    | TY = Tý, TI = Tỵ                                 |
| Vòng 60 Can Chi           | calendar | T2 Q20 + GB/T 33661                     | ORACLE_TESTED | sexagenary-day.ts                | sexagenary-day.spec.ts                     | Epoch 1949-10-01 = Giáp Tý                       |
| Gregorian -> Can Chi ngày | calendar | GB/T 33661 + HKO 2026                   | ORACLE_TESTED | civil-date.ts, sexagenary-day.ts | civil-date.spec.ts, sexagenary-day.spec.ts | Civil-date semantics theo ADR 0005               |
| Tháng theo tiết khí       | calendar | T2 Q20..Q31 + Hán Q20..Q31              | ORACLE_TESTED | solar-term.service.ts            | solar-term.service.spec.ts                 | 12 tiết mở tháng                                 |
| Instant của tiết khí      | calendar | GB/T 33661 + internal ephemeris + HKO   | ORACLE_TESTED | astronomy/ephemeris.ts           | HKO đủ 24 tiết 2026 + transition fixtures  | ADR 0012                                         |
| Thập Nhị Trực             | calendar | T2 Q20 p311, p313-314 + Hán Q20/Q21/Q30 | ORACLE_TESTED | twelve-officer.ts                | twelve-officer.spec.ts                     | Oracle tháng Dần/Mão                             |
| Thổ Vượng                 | calendar | T1 Q1 p83 + Hán Q1 + Thời Hiến lịch     | ORACLE_TESTED | earth-reign.service.ts           | earth-reign.service.spec.ts                | 18 civil days trước bốn Lập; ADR 0006            |

## Factors — Quyển 6 core

| Chủ đề         | Module  | Nguồn chính                     | Trạng thái        | Implementation                      | Oracle test                                                         | Ghi chú                                                          |
| -------------- | ------- | ------------------------------- | ----------------- | ----------------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Tam Hợp        | factors | T1 Q6 p476 + Hán Q6             | ORACLE_TESTED     | factor-definitions.ts               | factors.service.spec.ts                                             | core-monthly-factors.md                                          |
| Dịch Mã        | factors | T1 Q6 p481 + Hán Q6 + Q9        | ORACLE_TESTED     | factor-definitions.ts               | factors.service.spec.ts                                             | Thiên Hậu cùng vị trí                                            |
| Kiếp Sát       | factors | T1 Q6 p485 + Hán Q6 + Q9        | ORACLE_TESTED     | factor-definitions.ts               | factors.service.spec.ts                                             |                                                                  |
| Tai Sát        | factors | T1 Q6 p486 + Hán Q6 + Q9        | ORACLE_TESTED     | factor-definitions.ts               | factors.service.spec.ts                                             | Thiên Hỏa cùng hệ; không tạo Thiên Ngục riêng                    |
| Nguyệt Sát     | factors | T1 Q6 p491 + Hán Q6 + Q9        | ORACLE_TESTED     | factor-definitions.ts               | factors.service.spec.ts                                             | Nguyệt Hư cùng vị trí                                            |
| Nguyệt Hình    | factors | T1 Q6 p493 + Hán Q6 + Lập thành | ORACLE_TESTED     | factor-definitions.ts               | factors.service.spec.ts                                             | explicit lookup                                                  |
| Nguyệt Hại     | factors | T1 Q6 p494 + Hán Q6 + Q9        | ORACLE_TESTED     | factor-definitions.ts               | factors.service.spec.ts                                             | Lục Hại                                                          |
| Lục Hợp        | factors | T1 Q6 p502 + Hán Q6 + Q9        | ORACLE_TESTED     | factor-definitions.ts               | factors.service.spec.ts                                             | Vô Kiều bị sách bác bỏ                                           |
| Ngũ Phú        | factors | T1 Q6 p506 + Hán Q6 + Q9        | ORACLE_TESTED     | factor-definitions.ts               | factors.service.spec.ts                                             | dùng chuỗi thuận theo Lịch lệ/Lập thành                          |
| Thiên Thương   | factors | T1 Q6 p508 + Hán Q6 + Q9        | ORACLE_TESTED     | factor-definitions.ts               | factors.service.spec.ts                                             |                                                                  |
| Thiên Tặc      | factors | T1 Q6 p510 + Hán Q6 + Q9        | ORACLE_TESTED     | factor-definitions.ts               | factors.service.spec.ts                                             |                                                                  |
| Ngũ Hư         | factors | T1 Q5 p444–445 + Hán Q5         | ORACLE_TESTED     | q5-ngu-hu-definition.ts             | q5-ngu-hu.spec.ts + han-q5-oracle.spec.ts                           | mùa -> 3 Chi ngày; prerequisite 開倉庫出貨財                     |
| Vô Lộc         | factors | T1 Q5 p455–456 + Hán Q5/Q10     | ORACLE_TESTED     | vo-loc-definition.ts                | vo-loc.spec.ts + han-q5-oracle.spec.ts                              | context-aware; 癸亥 override; Cầu phúc prerequisite              |
| Giải Thần      | factors | T1 Q5 p462–463 + Hán Q5         | ORACLE_TESTED     | q5-giai-than-definition.ts          | q5-giai-than.spec.ts + han-q5-oracle.spec.ts                        | Giải trừ prerequisite; monthly pair sequence                     |
| Tứ Ly          | factors | T1 Q6 p560 + Hán Q6/Q9          | ORACLE_TESTED     | special-calendar-day-definitions.ts | solar-term.service.spec.ts + han-q6-special-calendar-oracle.spec.ts | ngày dân sự trước phân/chí                                       |
| Tứ Tuyệt       | factors | T1 Q6 p560 + Hán Q6/Q9          | ORACLE_TESTED     | special-calendar-day-definitions.ts | solar-term.service.spec.ts + han-q6-special-calendar-oracle.spec.ts | ngày dân sự trước tứ lập                                         |
| Hối nhật       | factors | T1 Q10 p828 + Hán Q10           | ORACLE_TESTED     | special-calendar-day-definitions.ts | lunar-day.spec.ts + han-q6-special-calendar-oracle.spec.ts          | ngày dân sự trước Sóc kế tiếp                                    |
| Sóc–Huyền–Vọng | factors | T1 Q10 p829 + Hán Q10           | ORACLE_TESTED     | soc-huyen-vong-definition.ts        | lunar-day.spec.ts + han-q10-soc-huyen-vong-oracle.spec.ts           | 0°/90°/180°/270° theo ngày dân sự địa phương; Cầu y prerequisite |
| Trường Tinh    | factors | Hán Q9 `WYG_009-33b` + Q19–30   | ORACLE_TESTED_HAN | q9-long-short-star-definitions.ts   | q9-long-short-star.spec.ts + han-q9-long-short-star-oracle.spec.ts  | tháng tiết khí + ngày âm; Việt exact T2 chưa materialize         |
| Đoản Tinh      | factors | Hán Q9 `WYG_009-33b` + Q19–30   | ORACLE_TESTED_HAN | q9-long-short-star-definitions.ts   | q9-long-short-star.spec.ts + han-q9-long-short-star-oracle.spec.ts  | giữ bảng Q9; không “sửa” theo phép Q35 bất nhất                  |
| Du Họa         | factors | T1 Q6 p499 + Hán Q6             | ORACLE_TESTED     | q6-du-hoa-definition.ts             | q6-du-hoa.spec.ts + han-q6-oracle.spec.ts                           | Cầu phúc prerequisite; `正月起巳逆行四孟`                        |
| Phổ Hộ         | factors | T1 Q6 p516 “Phả Hộ” + Hán Q6    | ORACLE_TESTED     | q6-ritual-factor-definitions.ts     | q6-ritual-factors.spec.ts + han-q6-oracle.spec.ts                   | canonical Phổ Hộ; Việt in Phả Hộ; Tế tự prerequisite             |
| Phúc Sinh      | factors | T1 Q6 p517 + Hán Q6             | ORACLE_TESTED     | q6-ritual-factor-definitions.ts     | q6-ritual-factors.spec.ts + han-q6-oracle.spec.ts                   | Tế tự prerequisite; tháng→chi ngày exact                         |
| Thánh Tâm      | factors | T1 Q6 p518 + Hán Q6             | ORACLE_TESTED     | q6-ritual-factor-definitions.ts     | q6-ritual-factors.spec.ts + han-q6-oracle.spec.ts                   | Tế tự prerequisite; tháng→chi ngày exact                         |
| Ích Hậu        | factors | T1 Q6 p520 + Hán Q6             | ORACLE_TESTED     | q6-ritual-factor-definitions.ts     | q6-ritual-factors.spec.ts + han-q6-oracle.spec.ts                   | Tế tự prerequisite; tháng→chi ngày exact                         |
| Tục Thế        | factors | T1 Q6 p522 + Hán Q6             | ORACLE_TESTED     | q6-ritual-factor-definitions.ts     | q6-ritual-factors.spec.ts + han-q6-oracle.spec.ts                   | không suy Huyết Kị thành alias                                   |

Chi tiết core: `docs/research/core-monthly-factors.md`. Inventory đủ 40/40 mục Q6: `docs/research/q6-full-inventory.md`.

## Factors — Quyển 5 virtue / special days

| Chủ đề         | Module  | Nguồn chính                       | Trạng thái    | Implementation                       | Oracle test                    | Ghi chú                                                |
| -------------- | ------- | --------------------------------- | ------------- | ------------------------------------ | ------------------------------ | ------------------------------------------------------ |
| Thiên Đức      | factors | T1 Q5 p387 + Hán Q5 + Nguyệt biểu | ORACLE_TESTED | heavenly-virtue-definition.ts        | heavenly-virtue.spec.ts        | 8 tháng Can ngày, 4 tháng quẻ; không đổi quẻ thành Chi |
| Nguyệt Đức     | factors | T1 Q5 p395 + Hán Q5               | ORACLE_TESTED | monthly-stem-factor-definitions.ts   | monthly-stem-factors.spec.ts   | chiThang -> Can ngày                                   |
| Thiên Đức Hợp  | factors | T1 Q5 p398 + Hán Q5               | ORACLE_TESTED | monthly-stem-factor-definitions.ts   | monthly-stem-factors.spec.ts   | bốn tháng trọng không có ngày hợp                      |
| Nguyệt Đức Hợp | factors | T1 Q5 p400 + Hán Q5               | ORACLE_TESTED | monthly-stem-factor-definitions.ts   | monthly-stem-factors.spec.ts   | chiThang -> Can ngày                                   |
| Nguyệt Không   | factors | T1 Q5 p402 + Hán Q5               | ORACLE_TESTED | monthly-stem-factor-definitions.ts   | monthly-stem-factors.spec.ts   | chiThang -> Can ngày                                   |
| Thiên Ân       | factors | T1 Q5 p404 + Hán Q5 + Q9          | ORACLE_TESTED | fixed-seasonal-factor-definitions.ts | fixed-seasonal-factors.spec.ts | 15 Can Chi cố định                                     |
| Thiên Xá       | factors | T1 Q5 p407 + Hán Q5               | ORACLE_TESTED | fixed-seasonal-factor-definitions.ts | fixed-seasonal-factors.spec.ts | mùa -> Can Chi                                         |
| Thiên Nguyện   | factors | T1 Q5 p411-412 + Hán Q5           | ORACLE_TESTED | fixed-seasonal-factor-definitions.ts | fixed-seasonal-factors.spec.ts | chiThang -> Can Chi                                    |
| Mẫu Thương     | factors | T1 Q5 p415 + Hán Q5 + Thổ Vượng   | ORACLE_TESTED | maternal-storehouse-definition.ts    | maternal-storehouse.spec.ts    | seasonal set; Thổ Vượng chuyển sang Tỵ/Ngọ             |
| Nguyệt Ân      | factors | T1 Q5 p417-418 + Hán Q5           | ORACLE_TESTED | monthly-stem-factor-definitions.ts   | monthly-stem-factors.spec.ts   | chiThang -> Can ngày                                   |
| Tứ Tướng       | factors | T1 Q5 p420-421 + Hán Q5           | ORACLE_TESTED | fixed-seasonal-factor-definitions.ts | fixed-seasonal-factors.spec.ts | mùa -> 2 Can ngày                                      |
| Thời Đức       | factors | T1 Q5 p422-423 + Hán Q5           | ORACLE_TESTED | fixed-seasonal-factor-definitions.ts | fixed-seasonal-factors.spec.ts | mùa -> Chi ngày                                        |

Chi tiết core: `docs/research/virtue-special-day-factors.md`. Inventory đủ Q5: `docs/research/q5-full-inventory.md`.

## Foundations — Quyển 1

| Scope                              | Trạng thái                   | Product                                                                                   |
| ---------------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------- |
| 17/17 mục Việt = 28/28 heading Hán | INVENTORIED / ORACLE_PARTIAL | Can/Chi, Ngũ Thử/Ngũ Hổ, Thổ Vượng implemented; phần còn lại foundation/reference/spatial |

Chi tiết: `docs/research/q1-full-inventory.md`.

## Foundations — Quyển 2

| Scope         | Trạng thái  | Product        | Ghi chú                                                                 |
| ------------- | ----------- | -------------- | ----------------------------------------------------------------------- |
| 12/12 section | INVENTORIED | CHUA_IMPLEMENT | 24 sơn, compass/ngũ hành địa lý, biến quẻ; thiếu spatial/compass target |

Chi tiết: `docs/research/q2-full-inventory.md`.

## Annual/spatial — Quyển 3

| Scope                                 | Trạng thái  | Product        | Ghi chú                                                                                        |
| ------------------------------------- | ----------- | -------------- | ---------------------------------------------------------------------------------------------- |
| 36/36 mục đánh số + closing Tổng luận | INVENTORIED | CHUA_IMPLEMENT | annual spatial layer; calendar có Can Chi năm nhưng current contracts không có hướng/tọa-hướng |

Chi tiết: `docs/research/q3-full-inventory.md`.

## Factors — Quyển 4 shared positions / Bất Tương

| Chủ đề                          | Module  | Nguồn chính             | Trạng thái    | Implementation                    | Oracle test                        | Ghi chú                                         |
| ------------------------------- | ------- | ----------------------- | ------------- | --------------------------------- | ---------------------------------- | ----------------------------------------------- |
| Thần cùng vị trí 12 Trực        | factors | T1 Q4 p302-329 + Hán Q4 | ORACLE_TESTED | q4-shared-position-definitions.ts | q4-shared-position-factors.spec.ts | giữ identity riêng, dùng chung phép tính vị trí |
| Nguyệt Kiến                     | factors | T1 Q4 p344 + Hán Q4     | ORACLE_TESTED | q4-shared-position-definitions.ts | q4-shared-position-factors.spec.ts | cùng vị trí Trực Kiến                           |
| Nguyệt Yếm / Địa Hỏa            | factors | T1 Q4 p347 + Hán Q4     | ORACLE_TESTED | q4-shared-position-definitions.ts | q4-shared-position-factors.spec.ts | cùng vị trí, identity riêng                     |
| Yếm Đối / Lục Nghi / Chiêu Diêu | factors | T1 Q4 p353 + Hán Q4     | ORACLE_TESTED | q4-shared-position-definitions.ts | q4-shared-position-factors.spec.ts | cùng vị trí nhưng semantics khác nhau           |
| Âm Dương Bất Tương              | factors | T1 Q4 p356-358 + Hán Q4 | ORACLE_TESTED | bat-tuong-definition.ts           | bat-tuong.spec.ts                  | table-driven 12 tháng × Can Chi                 |

Chi tiết core: `docs/research/q4-aliases-bat-tuong.md`. Inventory đủ Q4: `docs/research/q4-full-inventory.md`.

## Spatial/advanced — Quyển 8

| Scope                           | Trạng thái  | Product        | Ghi chú                                                                 |
| ------------------------------- | ----------- | -------------- | ----------------------------------------------------------------------- |
| 22/22 mục Việt (24 heading Hán) | INVENTORIED | CHUA_IMPLEMENT | phi cung, 24 sơn, tọa-hướng, Cửu cung; thiếu spatial/Nine-Palace domain |

Chi tiết: `docs/research/q8-full-inventory.md`.

## Day/hour — Quyển 7

| Chủ đề                     | Trạng thái    | Product     | Nguồn / blocker                                |
| -------------------------- | ------------- | ----------- | ---------------------------------------------- |
| Hoàng/Hắc đạo ngày + giờ   | ORACLE_TESTED | IMPLEMENTED | T1 Q7 + Hán Q7/Q31                             |
| Thiên Ất Quý Nhân          | COMPARED      | BLOCKED     | cần location + sunrise/sunset thực tế          |
| Thiên Quan Quý Nhân        | ORACLE_TESTED | IMPLEMENTED | Q7/Q31                                         |
| Phúc Tinh Quý Nhân         | ORACLE_TESTED | IMPLEMENTED | Q7/Q31                                         |
| Hỷ Thần                    | ORACLE_TESTED | IMPLEMENTED | Q7/Q31; không thắng Nhật Phá                   |
| Bát Lộc                    | ORACLE_TESTED | IMPLEMENTED | Q7/Q31                                         |
| Nhật Kiến/Phá/Hợp/Hại/Hình | ORACLE_TESTED | IMPLEMENTED | Q7/Q31                                         |
| Tứ Đại Cát Thời            | COMPARED      | BLOCKED     | cần model 24 vị trí/khắc giờ                   |
| Quý Đăng Thiên Môn         | COMPARED      | BLOCKED     | cần Nguyệt tướng + sunrise/sunset + time model |
| Ngũ Bất Ngộ                | ORACLE_TESTED | IMPLEMENTED | operational Q32; Q7 prose tension đã registry  |
| Cửu Xú                     | COMPARED      | BLOCKED     | cần Nguyệt tướng tại instant giờ               |
| Tuần trung Không vong      | ORACLE_TESTED | INFO_MARKER | không blanket veto                             |
| Triệt lộ Không vong        | ORACLE_TESTED | INFO_MARKER | không blanket veto                             |

**Inventory Quyển 7: 13/13 đầu mục.** Production vẫn là safe subset, không claim full-volume oracle. Chi tiết: `docs/research/q7-day-hour-auxiliary.md`.

## Factors — Activity dependencies

| Chủ đề     | Module  | Nguồn chính          | Trạng thái    | Implementation              | Oracle test           | Ghi chú                                       |
| ---------- | ------- | -------------------- | ------------- | --------------------------- | --------------------- | --------------------------------------------- |
| Nguyệt Phá | factors | T2 Q20 + Hán Q10/Q20 | ORACLE_TESTED | monthly-break-definition.ts | monthly-break.spec.ts | cùng vị trí Trực Phá nhưng giữ identity riêng |

## Activities — Quyển 11

| Chủ đề                               | Module     | Nguồn chính                     | Trạng thái    | Implementation                                            | Oracle test                                                                        | Ghi chú                                                                                                      |
| ------------------------------------ | ---------- | ------------------------------- | ------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| CUOI_HOI / 嫁娶                      | activities | T1 Q11 p851 + Hán Q11           | ORACLE_TESTED | cuoi-hoi-rules.ts + Q10 resolver                          | cuoi-hoi-rules.spec.ts / cuoi-hoi-conflict.spec.ts                                 | docs/research/activity-cuoi-hoi.md                                                                           |
| DI_CHUYEN / 般移〈移徙同〉           | activities | T1 Q11 + Hán Q11                | ORACLE_TESTED | di-chuyen-rules.ts + data-driven Q10                      | di-chuyen-conflict.spec.ts                                                         | docs/research/activity-di-chuyen.md                                                                          |
| AN_GIUONG / 安牀                     | activities | T1 Q11 p852 + Hán Q11           | ORACLE_TESTED | an-giuong-rules.ts + Q10 resolver                         | an-giuong-rules.spec.ts / an-giuong-conflict.spec.ts                               | docs/research/activity-an-giuong.md                                                                          |
| QUAN_DAI / 冠帶                      | activities | T1 Q11 p848 + Hán Q11/Q10       | ORACLE_TESTED | quan-dai-rules.ts + source-resolved Q10                   | quan-dai-rules.spec.ts / quan-dai-conflict.spec.ts                                 | Việt p848 thêm Bế; Hán Q11 + Việt/Hán Q10 không Kị; docs/research/activity-quan-dai.md                       |
| NHAP_HOC / 入學                      | activities | T1 Q11 p848 + Hán Q11/Q10       | ORACLE_TESTED | nhap-hoc-rules.ts + universal hard Q10                    | nhap-hoc-rules.spec.ts / nhap-hoc-conflict.spec.ts                                 | Q11 `忌無`; chỉ giữ Q10 `諸事皆忌`; docs/research/activity-nhap-hoc.md                                       |
| YEN_HOI / 宴會                       | activities | T1 Q11 p848 + Hán Q5/Q10/Q11    | ORACLE_TESTED | yen-hoi-rules.ts + data-driven Q10                        | yen-hoi-rules.spec.ts / yen-hoi-conflict.spec.ts                                   | Ngũ Hợp/Ngũ Ly production; docs/research/activity-yen-hoi.md                                                 |
| KHANH_THUONG / 慶賜賞賀              | activities | T1 Q11 p848 + Hán Q10/Q11       | ORACLE_TESTED | khanh-thuong-rules.ts + Yến hội Q10 core                  | khanh-thuong-rules.spec.ts / khanh-thuong-conflict.spec.ts                         | Dậu chỉ bỏ Nên, không thành Kị; docs/research/activity-khanh-thuong.md                                       |
| TE_TU / 祭祀                         | activities | T1 Q11 p844 + Hán Q4/Q6/Q10/Q11 | ORACLE_TESTED | te-tu-rules.ts + universal hard Q10                       | te-tu-rules.spec.ts / te-tu-conflict.spec.ts                                       | Việt p844 thiếu 福生; production theo Hán; docs/research/activity-te-tu.md                                   |
| CAU_PHUC / 祈福                      | activities | T1 Q11 p844 + Hán Q5/Q6/Q10/Q11 | ORACLE_TESTED | cau-phuc-rules.ts + source-resolved Q10                   | cau-phuc-rules.spec.ts / cau-phuc-conflict.spec.ts                                 | 上朔等日 expanded by Q10; docs/research/activity-cau-phuc.md                                                 |
| CAU_TU / 求嗣                        | activities | T1 Q11 p845 + Hán Q10/Q11       | ORACLE_TESTED | cau-tu-rules.ts + shared Q10 semantics                    | cau-tu-rules.spec.ts / cau-tu-conflict.spec.ts                                     | 12 Nên; 14 Kị direct + 5 inherited via 餘倣此; docs/research/activity-cau-tu.md                              |
| GIAI_TRU / 解除                      | activities | T1 Q11 p852 + Hán Q5/Q10/Q11    | ORACLE_TESTED | giai-tru-rules.ts + source-resolved Q10                   | giai-tru-rules.spec.ts / giai-tru-conflict.spec.ts                                 | Việt thêm 天願; Nguyệt Phá ordinary exempt; docs/research/activity-giai-tru.md                               |
| TAM_GOI / 沐浴                       | activities | T1 Q11 p853 + Hán Q10/Q11       | ORACLE_TESTED | tam-goi-rules.ts + typed 伏社 + global-hard Q10           | tam-goi-rules.spec.ts / fu-she-day.spec.ts / tam-goi-conflict.spec.ts              | 5 Nên / 1 Kị; Phục Xã năm ngày mốc; docs/research/activity-tam-goi.md                                        |
| CHUA_MAT / 療目                      | activities | T1 Q11 p854 + Hán Q10/Q11       | ORACLE_TESTED | chua-mat-rules.ts + monthly 閉日/global-hard Q10          | chua-mat-rules.spec.ts / chua-mat-conflict.spec.ts                                 | 0 Nên / 1 Kị Bế; không gộp 求醫療病; docs/research/activity-chua-mat.md                                      |
| CHINH_DUNG_CAT_TOC / 整容剃頭        | activities | T1 Q11 p853 + Hán Q10/Q11       | ORACLE_TESTED | chinh-dung-cat-toc-rules.ts + source-resolved Q10         | chinh-dung-cat-toc-rules.spec.ts / chinh-dung-cat-toc-conflict.spec.ts             | typed ngày Đinh + lunar 12/15; docs/research/activity-chinh-dung-cat-toc.md                                  |
| CAU_Y_TRI_BENH / 求醫療病            | activities | T1 Q11 p853 + Hán Q10/Q11       | ORACLE_TESTED | cau-y-tri-benh-rules.ts + medical Q10 resolver            | cau-y-tri-benh-rules.spec.ts / cau-y-tri-benh-conflict.spec.ts                     | 15 Nên / 22 Kị; phase 朔弦望; docs/research/activity-cau-y-tri-benh.md                                       |
| SUA_MONG_TAY_CHAN / 整手足甲         | activities | T1 Q11 p853 + Hán Q10/Q11       | ORACLE_TESTED | sua-mong-tay-chan-rules.ts + grooming Q10 resolver        | sua-mong-tay-chan-rules.spec.ts / sua-mong-tay-chan-conflict.spec.ts               | six typed lunar days; docs/research/activity-sua-mong-tay-chan.md                                            |
| MAY_DO / 裁製〈裁衣同〉              | activities | T1 Q11 p854 + Hán Q9/Q10/Q11    | ORACLE_TESTED | may-do-rules.ts + Q10 supplemental stars                  | may-do-rules.spec.ts / may-do-conflict.spec.ts                                     | 14 Nên / 9 Kị Q11; 長星短星 Q10-only; docs/research/activity-may-do.md                                       |
| LAP_KHE_UOC_GIAO_DICH / 立劵交易     | activities | T1 Q11 p857 + Hán Q9/Q10/Q11    | ORACLE_TESTED | lap-khe-uoc-giao-dich-rules.ts + trade Q10 resolver       | lap-khe-uoc-giao-dich-rules.spec.ts / lap-khe-uoc-giao-dich-conflict.spec.ts       | 7 Nên / 19 Kị; Ngũ Ly relief; 長星短星 Q10-only; docs/research/activity-lap-khe-uoc-giao-dich.md             |
| NAP_TAI / 納財                       | activities | T1 Q11 p857 + Hán Q9/Q10/Q11    | ORACLE_TESTED | nap-tai-rules.ts + filtered trade Q10 resolver            | nap-tai-rules.spec.ts / nap-tai-conflict.spec.ts                                   | 12 Nên / 16 Kị; Thu là Nên; 長星短星 Q10-only; docs/research/activity-nap-tai.md                             |
| MO_KHO_XUAT_HANG_TIEN / 開倉庫出貨財 | activities | T1 Q11 p858 + Hán Q5/Q10/Q11    | ORACLE_TESTED | mo-kho-xuat-hang-tien-rules.ts + warehouse Q10 resolver   | mo-kho-xuat-hang-tien-rules.spec.ts / mo-kho-xuat-hang-tien-conflict.spec.ts       | 5 Nên / 23 source Kị names -> 22 canonical; 月煞/月虚 alias; docs/research/activity-mo-kho-xuat-hang-tien.md |
| SUA_BUONG_SAN_PHU / 修置産室         | activities | T1 Q11 p858 + Hán Q4/Q10/Q11    | ORACLE_TESTED | sua-buong-san-phu-rules.ts + earthwork Q10 resolver       | sua-buong-san-phu-rules.spec.ts / sua-buong-san-phu-conflict.spec.ts               | 1 Nên / 21 Kị; 死神≠平日, 土府≠土符; docs/research/activity-sua-buong-san-phu.md                             |
| DAT_COI_XAY_GIA / 安碓磑             | activities | T1 Q11 p859 + Hán Q10/Q11       | ORACLE_TESTED | dat-coi-xay-gia-rules.ts + filtered earthwork Q10         | dat-coi-xay-gia-rules.spec.ts / dat-coi-xay-gia-conflict.spec.ts                   | 2 Nên / 11 Kị; 平日/死神 không Kị; docs/research/activity-dat-coi-xay-gia.md                                 |
| QUET_DON_NHA_CUA / 掃舍宇            | activities | T1 Q11 p859 + Hán Q10/Q11       | ORACLE_TESTED | quet-don-nha-cua-rules.ts + global-hard-only Q10          | quet-don-nha-cua-rules.spec.ts / quet-don-nha-cua-conflict.spec.ts                 | 2 Nên / 0 Kị; exact exemptions; docs/research/activity-quet-don-nha-cua.md                                   |
| TRANG_TRI_TUONG / 修飾垣墻           | activities | T1 Q11 p859 + Hán Q10/Q11       | ORACLE_TESTED | trang-tri-tuong-rules.ts + filtered earthwork Q10         | trang-tri-tuong-rules.spec.ts / trang-tri-tuong-conflict.spec.ts                   | 1 Nên / 11 Kị; Việt thiếu 宜平日; docs/research/activity-trang-tri-tuong.md                                  |
| SUA_SANG_DUONG_SA / 平治道塗         | activities | T1 Q11 p859 + Hán Q10/Q11       | ORACLE_TESTED | sua-sang-duong-sa-rules.ts + target/global-hard Q10       | sua-sang-duong-sa-rules.spec.ts / sua-sang-duong-sa-conflict.spec.ts               | 1 Nên / 5 Kị; ordinary hung non-Kị; docs/research/activity-sua-sang-duong-sa.md                              |
| PHA_NHA_HUY_TUONG / 破屋壞垣         | activities | T1 Q11 p860 + Hán Q10/Q11       | ORACLE_TESTED | pha-nha-huy-tuong-rules.ts + inverse 月破 Q10             | pha-nha-huy-tuong-rules.spec.ts / pha-nha-huy-tuong-conflict.spec.ts               | 1 Nên / 10 Kị; 月破 Nên; CAN_BANG triệt Nên; docs/research/activity-pha-nha-huy-tuong.md                     |
| TROC_NA_BAT_BO / 捕捉                | activities | T1 Q11 p860 + Hán Q10/Q11       | ORACLE_TESTED | troc-na-bat-bo-rules.ts + global-hard/分至 Q10            | troc-na-bat-bo-rules.spec.ts / troc-na-bat-bo-conflict.spec.ts                     | 2 Nên / 1 Kị; exact 分至 + 月忌 suppressors; docs/research/activity-troc-na-bat-bo.md                        |
| DI_THUYEN_VUOT_SONG_NUOC / 乘船渡水  | activities | T1 Q11 p861 + Hán Q5/Q10/Q11    | ORACLE_TESTED | di-thuyen-vuot-song-nuoc-rules.ts + water Q10 resolver    | q5-water-travel-factors.spec.ts / di-thuyen-vuot-song-nuoc-conflict.spec.ts        | 0 Nên / 5 Kị; Q5 water factors; docs/research/activity-di-thuyen-vuot-song-nuoc.md                           |
| TRONG_TROT / 栽種                    | activities | T1 Q11 p861 + Hán Q5/Q10/Q11    | ORACLE_TESTED | trong-trot-rules.ts + source-resolved earthwork Q10       | trong-trot-rules.spec.ts / trong-trot-conflict.spec.ts                             | 13 Nên / 21 Kị; 九焦=九坎 identity; docs/research/activity-trong-trot.md                                     |
| CHAN_THA_GIA_SUC_GIA_CAM / 牧養      | activities | T1 Q11 p861 + Hán Q10/Q11       | ORACLE_TESTED | chan-tha-gia-suc-gia-cam-rules.ts + shared/Nguyệt Hại Q10 | chan-tha-gia-suc-gia-cam-rules.spec.ts / chan-tha-gia-suc-gia-cam-conflict.spec.ts | 13 Nên / 13 Kị; 死氣 non-Kị; docs/research/activity-chan-tha-gia-suc-gia-cam.md                              |
| NHAN_NAP_GIA_SUC / 納畜              | activities | T1 Q11 p861–862 + Hán Q10/Q11   | ORACLE_TESTED | nhan-nap-gia-suc-rules.ts + 牧養 Q10 + 長短星             | nhan-nap-gia-suc-rules.spec.ts / nhan-nap-gia-suc-conflict.spec.ts                 | 13 Nên / 13 Kị Q11 + 長短星 Q10-only; docs/research/activity-nhan-nap-gia-suc.md                             |
| PHA_VO_DAT / 破土                    | activities | T1 Q11 p862 + Hán Q5/Q10/Q11    | ORACLE_TESTED | pha-vo-dat-rules.ts + earthwork/Phục-Trọng Q10            | an-tang-factors.spec.ts / pha-vo-dat-rules.spec.ts / pha-vo-dat-conflict.spec.ts   | 2 Nên / 18 Kị; 鳴吠對 final 11 ngày; docs/research/activity-pha-vo-dat.md                                    |
| DONG_THO / 興造動土                  | activities | T1 Q11 p855 + Hán Q11           | ORACLE_TESTED | earthwork-rules.ts + full Q10                             | earthwork-rules.spec.ts / earthwork-conflict.spec.ts                               | docs/research/activity-dong-tho-sua-cung-that.md                                                             |
| SUA_CUNG_THAT / 修宮室               | activities | T1 Q11 p854 + Hán Q11           | ORACLE_TESTED | earthwork-rules.ts + full Q10                             | earthwork-rules.spec.ts / earthwork-conflict.spec.ts                               | docs/research/activity-dong-tho-sua-cung-that.md                                                             |
| KHAI_TRUONG / 開市                   | activities | T1 Q11 p857 + Hán Q11           | ORACLE_TESTED | khai-truong-rules.ts + full Q10                           | khai-truong-rules.spec.ts / khai-truong-conflict.spec.ts                           | docs/research/activity-khai-truong.md                                                                        |
| XUAT_HANH / 行幸遣使〈出行同〉       | activities | T1 Q11 p849 + Q10 + Hán Q11/Q10 | ORACLE_TESTED | xuat-hanh-rules.ts + derived Q10 resolver                 | xuat-hanh-rules.spec.ts / xuat-hanh-conflict.spec.ts                               | Q11 Việt thiếu 月厭; bổ sung blocker từ Q10; docs/research/activity-xuat-hanh.md                             |
| AN_TANG / 安葬                       | activities | T1 Q11 p862 + Q5/Q10 + Hán      | ORACLE_TESTED | an-tang-rules.ts + full Q10 resolver                      | an-tang-rules.spec.ts / an-tang-conflict.spec.ts                                   | Ô Phệ final 13 ngày; Phục/Trọng source-lock; docs/research/activity-an-tang.md                               |
| CAI_TANG_KHAI_TOAN / 啓攢            | activities | T1 Q11 p862 + Hán Q5/Q10/Q11    | ORACLE_TESTED | cai-tang-khai-toan-rules.ts + An táng-derived Q10         | cai-tang-khai-toan-rules.spec.ts / cai-tang-khai-toan-conflict.spec.ts             | 1 Nên / 14 Kị; 鳴吠對; Phục/Trọng 亦不註宜; docs/research/activity-cai-tang-khai-toan.md                     |

## Reference tables — Lập thành Q9

Q9 đã inventory full structure 10 niên + 30 nguyệt + 2 trang nhật + 6 biểu thời; xem `docs/research/q9-full-inventory.md`. Đây là double-entry oracle, không phải calculator spec duy nhất.

## Reference tables — Niên biểu

Q14–19 đã inventory đủ 6 block × 10 năm, xem `docs/research/q14-q19-annual-tables.md`. Đây là bảng spatial theo năm để future-oracle Q3/Q8; current date-selection không consume. Q14 giữ Wikisource fallback pin, Q15–19 Kanripo.

## Reference tables — Nguyệt biểu

Q20–31 đã inventory đủ 12/12 volume structure; xem `docs/research/q20-q31-month-tables.md`. Mỗi volume = một tháng tiết khí + design bảng 60 Can-Chi ngày. Current Hán oracle chỉ claim subset đã test, không claim 720-row full oracle.

## Appendix / refutation — Quyển 35–36

| Scope         | Research status                                                      | Product                          |
| ------------- | -------------------------------------------------------------------- | -------------------------------- |
| Q35 Phụ lục   | exact T2 13 items ↔ Hán 16 headings; 竒門三元 omitted                | CHUA_IMPLEMENT / reference       |
| Q36 Biện ngụy | exact T2 26 items ↔ Hán 27 headings; TOC Thiên đạo/body Lục đạo typo | ANTI_ORACLE / source-review only |

Chi tiết: `docs/research/q35-full-inventory.md`, `docs/research/q36-full-inventory.md`.

## Semantics / activities — Quyển 10–11

|      Quyển | Structural inventory                    | Product/oracle                                                                                            |
| ---------: | --------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 10 Nghi kị | 51/51 mục Việt = 99/99 Hán TOC headings | exact semantic oracle cho 38 current vertical; remaining groups explicit source-only/blocked/out-of-scope |
| 11 Dụng sự | 73/73 canonical activity sections       | 38 ORACLE_TESTED; 35 OUT_OF_SCOPE_CURRENT_VERTICALS; source catalogs 67/37/60 overlap                     |

Chi tiết: `docs/research/q10-full-inventory.md`, `docs/research/q11-full-inventory.md`.

## Oracle/reference — Quyển 9, 32–34

| Quyển | Structural inventory                           | Product/oracle                                                    |
| ----: | ---------------------------------------------- | ----------------------------------------------------------------- |
|     9 | 4 phần = 10 niên + 30 nguyệt + 2 nhật + 6 thời | ORACLE_PARTIAL; index/cross-check, không calculator spec duy nhất |
|    32 | exact T2 3/3 mục ↔ Hán 3 headings              | ORACLE_PARTIAL; 60-day hour subset; advanced hour rules blocked   |
|    33 | exact T2 14 items ↔ 15 Hán headings            | ORACLE_PARTIAL; `相主`; compass/spatial remainder blocked         |
|    34 | exact T2 10 items ↔ 12 Hán headings            | ORACLE_PARTIAL; `用時法`; `時刻方位圖` omission registered        |

Chi tiết: `docs/research/q9-full-inventory.md`, `docs/research/q32-full-inventory.md`, `docs/research/q33-full-inventory.md`, `docs/research/q34-full-inventory.md`.

## Exact Tập II cross-check

Canonical Tập II 1001 trang đã được mở trực tiếp và exact-map với Hán Q14–36. Page map + grouping + discrepancy: `docs/research/t2-exact-viet-han-crosscheck.md`.

## Hán double-entry coverage

Bảng này là lớp bổ sung cho `ORACLE_TESTED`. Nó chỉ đánh dấu scope có expected/vector
độc lập từ Hán source pin, không có nghĩa cả quyển đã được implement.

| Scope                           | Hán source pin                     | Trạng thái                | Test                                          |
| ------------------------------- | ---------------------------------- | ------------------------- | --------------------------------------------- |
| Q4 29/29 section inventory      | KR3g0051 WYG Q4/Q10 + Q20..31      | HAN_ORACLE_TESTED_PARTIAL | q4-hard/yem specs + month-table oracle        |
| Q5 30/30 section inventory      | KR3g0051 WYG Q5                    | HAN_ORACLE_TESTED_PARTIAL | han-q5-oracle.spec.ts                         |
| Q7 13/13 mục đã inventory       | KR3g0051 WYG Q7 / Q32              | HAN_ORACLE_TESTED_PARTIAL | hoang-hac-dao.spec.ts / selected-hour.spec.ts |
| Q6 40/40 mục đã inventory       | KR3g0051 WYG Q6                    | HAN_ORACLE_TESTED_PARTIAL | han-q6-oracle.spec.ts                         |
| Q10 semantics của 38 vertical   | KR3g0051 WYG Q10                   | HAN_ORACLE_TESTED_PARTIAL | han-q10-semantic-oracle.spec.ts               |
| Q11 exact 宜/忌 của 38 vertical | KR3g0051 WYG Q11                   | HAN_ORACLE_TESTED         | han-q11-oracle.spec.ts                        |
| 36-volume corpus inventory      | KR3g0051 + Wikisource Q14 fallback | INVENTORIED               | han-source-manifest.spec.ts                   |

Full-volume status: **0/36**.

Chi tiết: `docs/han-source-completeness.md`.

Trạng thái hợp lệ:

- TODO
- LOCATED
- COMPARED
- VERIFIED
- IMPLEMENTED
- ORACLE_TESTED

## Ý nghĩa ORACLE_TESTED

Một mục chỉ được ghi ORACLE_TESTED khi:

1. logic đã được đối chiếu nguồn;
2. implementation đã tồn tại;
3. có test độc lập với implementation;
4. GitHub Actions Verify đã chạy xanh với test đó.

## Quy tắc đọc trạng thái

Một chủ đề lớn có thể tách thành nhiều hàng nếu chỉ một phần đã VERIFIED.

Không được dùng trạng thái VERIFIED/ORACLE_TESTED của một phần để hợp thức hóa phần khác chưa được xác minh.

Khi thêm một thần sát, quy tắc Dụng sự hoặc Nghi kị, thêm dòng vào bảng này hoặc tách thành bảng con theo module nếu danh sách lớn.

## Calendar context — lunar/new-moon

Q10 shared calendar annotations đã source-lock thêm `無祿日` và `上朔 / 四離 / 四絶 / 晦日`: Vô Lộc ngoài nhóm miễn chỉ bỏ Nên; Thượng Sóc/Tứ Ly/Tứ Tuyệt ngoài nhóm miễn tạo Kị bổ sung; Hối nhật chỉ bỏ Nên. Xem `apps/api/src/evaluation/q10-shared-calendar-annotations.ts`.

Q6 `上朔 / 反支 / 月忌日` đã được mở khóa bằng Can Chi năm theo Lập Xuân và astronomical new-moon civil date theo múi giờ. Ngày chứa sóc được coi là mồng 1 cho toàn ngày dân sự địa phương. Xem `apps/api/src/calendar/lunar-day.ts` và `docs/research/q6-full-inventory.md`.

> **ĐÍNH CHÍNH NGUYÊN THƯ Q1/Q5/Q11 (01/12/2026):** [Động thổ/Sửa cung thất: hồ sơ legacy **không chứng** Q11 `土王用事後` từ 18 ngày Q1 DURING](research/activity-dong-tho-sua-cung-that.md); [chứng thư 15 mục Q11 + 900 mệnh đề UNKNOWN](research/d4-q11-all-15-after-earth-source-boundaries.md). Cả lúc đang Thổ Vượng, trước kỳ và ngày Lập, điều kiện AFTER vẫn UNKNOWN; Q10 0/31 oracle.

> **D4 Q6 LÂM NHẬT 臨日 (01/12/2026):** [Việt I p479–480/PDF486–487 và Hán WYG_006-6b..7a, bảng 12 tháng, hiệu đính **cát chứ không Kị theo lịch cổ**](research/d4-q6-lam-nhat-author-corrected-four-q11-yi.md). Bốn lá Nghi §4/5/23/24 đã có phép nguồn ngày ổn định; Jie UNKNOWN; Q11 41/73 đủ điều kiện ngày (29/11/2026), 20 nhóm/52 lá chưa khóa, Q10 0/31 full-day vẫn chặn tuyển ngày.

> **D4 Q6 BINH CÁT 兵吉 (01/12/2026):** [Hán WYG_006-28b..29a / Việt I in504–505/PDF511–512, đúng 12 tháng ×4 Chi, không đồng nhất Binh Phúc/Bảo Q4](research/d4-q6-binh-cat-four-branches-three-military-yi.md). Ba lá Nghi Q11 §§20/21/22 có nguồn, 720/365/108 Jie chứng độc lập, Q11 41/73 trọn condition, UNKNOWN 19 nhóm/49 lá trên 29/11/2026; **Q10 0/31**, không phán ngày xuất quân.

> **D4 Q6/Q10 BINH CẤM 兵禁 (01/12/2026):** [Bảng 12 tháng sáu dương Chi ở Q6, Q10 ghi rõ **gặp Đức Hợp/Xá/Nguyện vẫn Kị**, Việt I in534–535/821, Hán WYG_006-52b..53a/010-62b](research/d4-q6-binh-cam-q10-still-ji-with-virtue-no-date-verdict.md). Ba lá Kị §§20/21/22 có nguồn; không gộp Binh Cấm với Đại Sát, Binh Cát hay Binh Phúc/Bảo, không xóa Kị; **18 nhóm/46 lá UNKNOWN**, Q11 41/73 toàn nguồn ngày, Q10 0/31.

> **D4 Q6/Q10 ĐẠI SÁT 大煞 (01/12/2026):** [Lí Đỉnh Tộ Q6 12 tháng–Chi, Q10 nói **Đức Hợp vẫn Kị; Xá/Nguyện không thể cùng Đại Sát** và xóa Kị dân sự lịch cũ](research/d4-q6-dai-sat-q10-virtue-still-ji-no-xa-nguyen.md). Chỉ ba lá Kị quân sự §§20/21/22, 720/365/108 Jie; Q11 41/73 đủ nguồn, UNKNOWN 17 nhóm/43 lá, Q10 0/31 full-day.

> **D4 Q5 CHUYÊN/PHẠT NHẬT 專日/伐日 (01/12/2026):** [24 cặp Can Chi gốc, không phải 八專; Q5 giới hạn Kị Chuyên ở hành quân, Q10 gặp Đức Hợp/Xá/Nguyện vẫn phải Kị ba việc](research/d4-q5-chuyen-phat-24-fixed-day-pairs-q10-military-ji.md). Sáu Kị Q11 §§20–22, Can Chi ngày ổn định cả khi giao Jie, Q11 41/73 đủ nguồn, UNKNOWN 15 nhóm/37 lá trên 29/11/2026, Q10 0/31.

**D4 Q10 PC01 — ĐỦ DANH SÁCH CHẶN, KHÔNG PHẢI ORACLE (01/12/2026):** [Sổ kiểm toán 15 nhóm/37 mệnh đề gốc Q11 còn UNKNOWN vào 29/11/2026](research/d4-q11-15-unresolved-original-clause-ledger.md) ghi riêng 15 vị trí sau Thổ Vượng, 4 Mẫu Thương, 6 Binh Phúc/Bảo, 2 điều kiện ghép cùng 10 lá khác. Regression khóa đúng cặp `(loại, chữ Hán)` và các mục nguồn của cả 37 lá; không tăng 41/73 mục có phép ngày, không cân cát–hung Q10, không cấp ngày Nên/Kị. Q10 **0/31**.

**D4 Q11 §§63/65/66 — GHÉP PHỦ ĐỊNH VÀO CHỨNG THƯ GỐC (01/12/2026):** [Nguồn Việt Tập I in860/PDF867 và Hán WYG_011-23b/24a; một bundle cho 3 Nghi mùa vụ](research/d4-q11-seasonal-original-negative-integration.md). Khi khoảng tiết hoặc Trực/Chi chắc chắn sai, chỉ mệnh đề Nghi ghép nhận **`KHONG_KHOP_DIEU_KIEN`**; nếu không sai, vẫn UNKNOWN, không bao giờ tự nhận `KHOP_DIEU_KIEN`. Mẫu ngày 29/11/2026 Q11 **44/73** source-day conditions (trước đó 41/73), **12 nhóm/34 lá** UNKNOWN (trước đó 15/37); Q10 **0/31** oracle cân trọn ngày, không chọn ngày.

**D4 PC01 — PHỦ ĐỊNH NÊN GHÉP Q11 §§6/12 BẰNG 15 NGÀY THIÊN ÂN Q5 (01/12/2026):** [Đã mở Việt Tập I p845/PDF852, p847/PDF854, Q5 in404–405/PDF411–412 và Hán WYG_011-7b/9a + WYG_005-18b..19a](research/d4-q11-joined-tianen-necessary-negative.md). Nếu Thiên Ân Q5 chắc chắn không có, **mệnh đề Nghi ghép toàn bộ được chứng không khớp**; nếu có, vẫn UNKNOWN; không phát `KHOP_DIEU_KIEN` hoặc quyền chọn ngày. Mẫu 29/11/2026: Q11 **46/73** source-day predicates, **11 nhóm/32 lá** UNKNOWN; **Q10 0/31**.

**D4 — PHỦ ĐỊNH NHÓM B NÊN GHÉP Q11 §§9/46 (01/12/2026):** [Nguồn Việt Tập I p846/856, Q6 p481/532; Hán WYG_011-8a/19a, WYG_006-8b/51b](research/d4-q11-joined-right-group-negative.md). Nếu **toàn bộ** nhóm B của nguyên câu `又…與…併者` đã chứng đều sai, mệnh đề Nên gốc **không khớp**, còn có bất kỳ thành phần hoặc ngày giao Jie thì UNKNOWN; **không bao giờ phát Nên dương tính**. Ngày 29/11/2026: Q11 **47/73** hoàn tất điều kiện nguồn, **9 nhóm/30 lá** chưa có oracle; Kị `土王用事後` §46 vẫn UNKNOWN, Q10 **0/31**.

**D4 Q11 §8 — NGHI PHẠM VI TẬP TƯỚC: CHỈ PHỦ ĐỊNH KHI BA NGÀY Q5 KHÔNG KHỚP (01/12/2026):** [Ảnh nguyên bản Việt Tập I Q11 in846/PDF853, Q5 in429/PDF436 và Hán WYG_011-8a, WYG_005-34b..37b](research/d4-q11-scoped-official-negative.md). Q5 Quan Xuân Mão/Hạ Ngọ/Thu Dậu/Đông Tý; Thủ Xuân Thìn/Hạ Mùi/Thu Tuất/Đông Sửu (hiệu đính); Tướng Xuân Tị/Hạ Thân/Thu Hợi/Đông Dần. Chỉ khi **cả ba** chắc chắn vắng mới cho `KHONG_KHOP_DIEU_KIEN` của **việc con**, nếu không UNKNOWN, không phát Nên hoặc kết luận ngày. Mẫu 29/11/2026: **48/73** Q11 đủ điều kiện nguồn, **8 nhóm/29 lá** UNKNOWN; Q10 0/31.

**D4 — NGHI QUÂN SỰ Q11 §§20–22 CHỈ PHỦ ĐỊNH KHI TRỰC Q4 SAI (01/12/2026):** [Ảnh gốc Việt T1 Q4 Kiến–Binh Phúc in303/PDF310, Trừ–Binh Bảo in306/PDF313, Hán Q4 WYG_004-1a và Q11 §§20–22](research/d4-q11-military-q4-source-negative.md). Mọi Nghi `兵福`/`兵寶` ở ba mục chỉ nhận `KHONG_KHOP_DIEU_KIEN` khi vị trí Q4 đã chứng **không trùng**, còn trùng Kiến/Trừ là UNKNOWN vì hướng quân, Q10 chưa cân; không thêm permission. Mẫu 29/11/2026: Q11 **51/73** kết quả nguồn, **6 nhóm/23 lá** UNKNOWN; Q10 0/31.

**D4 Q11 §33 — CHỈ LOẠI TRỪ KỊ PHỤC/XÃ NGOÀI SIÊU KHOẢNG Q12 (01/12/2026):** [Hai bản Việt T1 Q11 in853/PDF860, Q12 in870/PDF877 và Hán WYG_011-15b, WYG_012-10b](research/d4-q11-q12-fu-she-source-exclusion.md); ba siêu khoảng rộng Hạ chí−1 đến Lập Thu+60, Xuân/Thu phân ±8 theo ngày dân sự IANA. Ngoài tất cả mới chứng `KHONG_KHOP_DIEU_KIEN` của đúng leaf `伏社`, trong khoảng giữ UNKNOWN kể cả ngày Mậu/Canh và lúc hòa; không có Kị dương tính. Mẫu 29/11/2026: **52/73** Q11 source-day predicates, **5 nhóm/22 lá** UNKNOWN; Q10 0/31.

**D4 Q10–Q11 §36 KỊ SÓC–HUYỀN–VỌNG CHỈ PHỦ ĐỊNH NGOÀI PHA (01/12/2026):** [Hán Q10 `朔弦朢` WYG_010-71a, Q11 `朔弦望` WYG_011-16a và ảnh Việt Q10 in829/PDF836, Q11 in853/PDF860](research/d4-q11-q10-lunar-phase-necessary-negative.md). Bốn mốc 0/90/180/270° của thiên văn dùng chung, mỗi mốc giữ **UNKNOWN** trong ±3 ngày dân sự IANA; chỉ ngày ngoài tất cả mới loại trừ riêng Kị `朔弦望`. Không đồng nhất `十五日`, không xác nhận Kị, không khuyên ngày/giờ khám chữa bệnh. 29/02/2028 Q11 **51→52/73**; mẫu 29/11/2026 giữ **52/73** và 5 nhóm/22 lá, Q10 **0/31**.

**D4 PC01 — Q5 `母倉` CHỈ PHỦ ĐỊNH KHI NGOÀI CẢ TẬP MÙA VÀ TỊ/NGỌ (01/12/2026):** [Ảnh Việt T1 p415–416/PDF422–423; Hán WYG_005-26b..27a](research/d4-q11-q5-mau-thuong-union-necessary-negative.md). Bốn leaf nguyên Q11 §§53/68/69/70 chỉ nhận FALSE nếu Chi ngày không có trong bốn-mùa **và** Tị/Ngọ thay thế; khi khớp một trong hai hoặc giao Jie luôn UNKNOWN; không bao giờ `KHOP_DIEU_KIEN` hoặc ngày tốt. Ngày mẫu 29/11/2026: **55/73** source-day conditions, còn **4 nhóm/18 leaf** UNKNOWN; Q10 full-day **0/31**.

**D4 PC01 — Q6/Q9 `上朔` THƯỢNG SÓC CÓ BẢNG NGÀY NGUỒN, PHỤ CHÚ §2 VẪN UNKNOWN (01/12/2026):** [Đối chiếu trực tiếp T1 Q6 in556–557/PDF563–564 và Hán Q6 WYG_006-70b..71a, Q9 WYG_009-33a..33b, Q10 WYG_010-69a, Q11 WYG_011-6b](research/d4-q11-q6-q9-shangshuo-year-source-operand.md). Bảng 10 Can năm → CanChi ngày từ **Q9 nguyên byte**, dùng Can năm lịch chung **chỉ tháng 3–12**, giữ **cả tháng 1–2 UNKNOWN** vì sách Q6/Q9 chưa chốt ranh đổi năm; thêm toán hạng nguồn cùng PC12, **không** thăng `(又忌禄空上朔等日/…)` thành đủ, không cân/phô chú Q10, mẫu Q11 **55/73, 4 nhóm/18 lá**, Q10 **0/31**.

**D4 Q5/Q9 `無禄` 10 ỨNG VIÊN: CHỨNG NGUỒN CHỈ ÂM TÍNH (01/12/2026):** [Việt T1 Q5 in455–456/PDF462–463; Hán WYG_005-54b..55b, WYG_009-33a, WYG_010-67a..68b và Q11 §2](research/d4-q11-q5-q9-vo-loc-ten-candidate-necessary-negative.md). Bộ nguồn 10 cặp CanChi dùng chung chỉ chứng Vô Lộc **KHÔNG KHỚP** khi ngoài 10 cặp; ngay khi nằm trong một cặp và dù có nguyên tắc đặc thù Quý Hợi, **không cho KHỚP**, giữ toàn bộ phép điền thực Q10 và §2 `禄空上朔等日` UNKNOWN. Một bundle Q10/Q11, một factor pass/ngày, không tuyển ngày/giờ. Mẫu Q11 **55/73**, Q10 **0/31**.

**D4 Q6/Q9 HUYẾT KỊ `血忌` (01/12/2026):** [Đọc lại hai bản gốc vị trí tháng/ngày Tục Thế–Huyết Kị](research/d4-q11-huyet-ki-q6-q9-original-alias-position.md) — Việt Tập I Q6 in522–523/PDF529–530, Q9 in747/PDF754, Hán WYG_006-2b/44b..45a, WYG_010-63a, WYG_011-16b; Hán Q9 OCR text có heading nhưng không có ô bảng. Chỉ §38 `針刺` được chứng ngày vị trí Huyết Kị, **không alias toàn cục Tục Thế Nghi sang Kị**. Mẫu ngày 29/11/2026 nguồn Q11 **56/73**, còn **3 nhóm/17 lá** UNKNOWN, Q10 **0/31** oracle đầy đủ, không cấp ngày/giờ tốt; ngày Jie vẫn UNKNOWN.

**D4/Q12 TAM PHỤC `三伏`: CHỈ BA NGÀY BẮT ĐẦU NGUYÊN THƯ (01/12/2026):** [Đã mở lại ảnh Tập I Q12 in870/PDF877 và Hán Q12 WYG_012-10b nguyên byte](research/d4-q12-three-fu-original-onsets-no-ji.md). Sơ Phục: Canh thứ 3 từ Hạ chí; Trung Phục: Canh thứ 4; Mạt Phục: Canh đầu từ Lập thu, **bao gồm Canh tại đúng ngày chứa tiết**. Khóa ba mốc bằng năm+múi giờ IANA **độc lập của request**, chỉ là bằng chứng khởi kỳ; **KHÔNG chứng độ dài kỳ Phục/Kị Q11 §33**, không chọn Hai Xã nếu hai ngày Mậu gần Xuân phân bằng nhau. Giữ Q11 mẫu **56/73,3 nhóm/17 lá UNKNOWN** và Q10 **0/31**.

**D4 Q12 HAI XÃ — BẢO TOÀN CHÚ THÍCH KHÁC CHÍNH VĂN HÁN (01/12/2026):** [Đọc lại Việt Tập I in870/PDF877, Hán WYG_012-10b; mở rộng vùng UNKNOWN cần thiết thay vì phủ định sai ngày gần Lập xuân](research/d4-q12-two-she-viet-editorial-alternative-negative-guard.md). Năm vùng bất định Phục/Xã trong một nguồn chứng Q10/Q11, ba múi giờ IANA, 731 ngày 2026+2028, anti-tamper. Chính văn Hán _ngày Mậu gần hai phân_ khác **chú thích** Việt _hai Lập_, không phân xử/đặt tên ngày Xã mới; 73/73 mục Q11 đủ văn bản, mẫu 29/11/2026 56/73 đủ điều kiện ngày, Q10 0/31 phép cân; không chọn ngày/giờ.

**D4 Q20–Q31: 12 ĐẦU NGUYỆT BIỂU VÀ BỐN CHÚ THÍCH THỔ VƯỢNG HẬU (01/12/2026):** [Hai sách Việt/Hán, tháng 3/6/9/12; Tập II in367/451/535/622; Hán WYG_021/024/027/030-2a..2b](research/d4-q20-q31-four-after-earth-month-headers-book-only.md). Pin SHA byte của đủ 12 quyển trong archive; **ghi riêng bất đồng 己午 Hán tháng chín / Tị Ngọ Việt**, không tự sửa. Chứng nguồn đầu tháng thuộc ONE Q10/Q11 bundle, không quyết định 15 Kị 土王用事後 hoặc Mẫu Thương; Q11 73/73 **văn bản**, mẫu 56/73 **điều kiện theo ngày**, Q10 **0/31**, không tuyển ngày.

**D8 Q20–Q31 — CÔNG KHAI BỐN GHI CHÚ ĐẦU THÁNG TRONG READER Q11 (01/12/2026):** [API HTTP và Web đối chiếu nguồn Hán/Việt 4 tháng, 2 dòng Mẫu thương Việt bị LƯỢC ở tháng 9/12; Hán tháng 9 己午 khác 巳午](research/d8-q20-q31-four-month-public-source-discrepancy.md). Không tự điền dòng Việt từ Hán, dùng lại ONE day bundle và source validator anti-tamper; không xóa Kị ngày, Q11 73/73 văn bản và 56/73 theo nguồn ngày mẫu, Q10 0/31 full-day.

**D2 Q20–Q31 — KIỂM KHO NGUỒN LÚC API KHỞI ĐỘNG (sau merge #376, 01/12/2026):** [Bốn header Hán–Việt với 2 lời Mẫu Thương bị LƯỢC ở Việt Q28/Q31, Hán 己午 tháng chín khác 巳午, boot guard và sourceRegistryRevision](research/d2-q20-q31-four-after-earth-month-headings.md). Bổ sung cho [chứng thư theo ngày trên API/Web](research/d8-q20-q31-four-month-public-source-discrepancy.md); chỉ chứng vị trí văn bản, không cho phép đánh dấu Nên/Kị hoặc chọn ngày.
