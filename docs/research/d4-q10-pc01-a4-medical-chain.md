# A4 · Issue #443 — PC01: chuỗi chứng cứ hẹp cho §36 Cầu thầy, chữa bệnh

**Ngày khảo chứng:** 02/12/2026. **Trạng thái:** đã đối chiếu trực tiếp hai bản cho _câu nguồn có điều kiện_; **chưa có oracle độc lập cho ngày dân sự**, vì vậy **không đạt DoD đóng issue**. Q10 **31/31 inventory, 0/31 oracle phô chú cả ngày**; Q11 §36 không phải giấy phép chọn ngày.

**Branch/PR dành riêng:** `agent/a4-q10-pc01-balance`, Draft PR #448. Thay đổi này chỉ thêm chứng minh A4, fixture, spec, không sửa source-day bundle, consistency/readiness gate, resolver, selection outcome hoặc UI/API.

## 1. Nguồn đã MỞ TRỰC TIẾP trong lượt A4

**Bản Hán** tại `apps/api/src/sources/source-archive`:

- Q10 `KR3g0051_010.txt`, SHA256 **`48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`**. WYG_010-31a..33b: Bình/Tử Thần và riêng nhánh tháng Hợi; WYG_010-33b..34a: sáu đẳng; WYG_010-73b..74a: PC01, PC04, PC05.
- Q11 `KR3g0051_011.txt`, SHA256 **`b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be`**. WYG_011-16a..16b: `求醫療病`, có hàng **宜** và **忌** gốc.

**Bản Việt**: mở lại **ảnh chính file người dùng đính kèm**, Tập I, PDF **979 trang**, SHA256 **`60908370f63cbb0e7c8d14a3a977053198e0aa8d0d732ef7f553e0df56d9829d`**.

- Trang **in 790–794**, PDF **797–801**: mục **Ngày Bình – Tử Thần**. In **791/PDF798** ghi tháng Hợi ngày Tương trực có Thời Đức và Lục Hợp, chỉ giữ Kị quân sự/chữa bệnh; in **792/PDF799** giải thích cát đã đủ thắng hung nhưng vẫn Kị quân sự/chữa bệnh; in **793–794/PDF800–801** giải thích và nêu sáu bậc.
- Trang **in 831/PDF838**, **Biểu thứ tự các bậc nghi và kị**: nhìn trực tiếp hàng **Ngày Bình**, cột **Thượng**, ô **“Tháng Hợi: ngày Tương – Thời đức – Lục hợp”**. Đây là **oracle bảng nguồn độc lập** cho _đẳng của tổ hợp loại ngày_, không phải oracle ngày dương lịch. Hán Q10 WYG_010-32b..34a xác nhận bằng văn xuôi `亥月值相日又值時德六合...其吉已足勝凶` và `其上吉足勝凶從宜不從忌`. **Sai khác phương tiện nguồn**: Hán archive WYG_010-72b..73a có nhan đề `宜忌等第表` nhưng **không chép các ô bảng**; không giả đây là bản đối chiếu từng ô Hán–Việt.
- Trang **in 835/PDF842**, tiêu đề **Điều lệ Phụ chú**: trước tra Nghi/Kị theo thứ bậc công việc, sau so sánh cát–hung nặng nhẹ rồi mới quyết ghi/bỏ; hai câu kế tiếp giữ Kị việc **gặp Đức vẫn Kị** cả trong trường hợp cát thắng hoặc cát–hung chống nhau.
- Trang **in 853/PDF860**, đề mục **Cầu thầy, chữa bệnh**: Nghi có **Thời Đức**; Kị có **ngày Bình** và **Tử thần**, cùng các yếu tố khác. Bản Việt còn có **ngày Phá** trong hàng Nghi; điều đó KHÔNG cho phép đánh đồng với phép sáu đẳng chung mà Q10 Hán đã loại trừ ngày Phá.

**Sai khác hai chứng bản được bảo tồn:** Hán Q11-16b ghi Kị `平日死神收日`; Việt in853/PDF860 sắp **ngày Bình, ngày Thu, Tử thần**. Đây là khác **thứ tự chép**, không có chứng cứ là đảo phép Kị; thuật toán A4 giữ đúng chữ Hán của từng mệnh đề nguồn và không trộn thứ tự với mức mạnh yếu. Q10 Hán Bình/Hợi ghi `時德`, Q11 ghi `時徳`, bản Việt đều gọi Thời đức; không dùng sự khác dạng tự để sinh hai thần khác nhau. Ngoài những điểm này, **chưa tuyên bố đã xử lý hết mọi dị biệt giữa hai bản**.

## 2. Chuỗi xử lý bắt buộc và thứ tự ưu tiên (một việc, một ngày, một múi giờ)

| Bước                  | Đầu vào cần chứng thực                                                                                                                         | Hệ quả được phép rút ra                                                                                                                                                       | Nếu thiếu                                                                                                               |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **1. Q11 §§36**       | Một bundle ngày dân sự, múi giờ `Asia/Ho_Chi_Minh`, đúng định danh `Q11:SECTION_36/求醫療病`, toàn bộ Nghi/Kị nguyên chữ đã xác nhận ngày      | Đếm **mệnh đề Nghi/Kị gốc đã khớp**, phân loại CHỈ NGHI / NGHI+KỊ / CHỈ KỊ / KHÔNG KHỚP                                                                                       | `CHUA_DU_CHUNG_CU_Q11`; KHÔNG coi UNKNOWN là Kị không khớp                                                              |
| **2. Nặng nhẹ Q10**   | Bảng Việt T1 in831/PDF838 và giải thích Hán WYG_010-32b..34a: **đúng nhánh Bình tháng Hợi** thuộc **Thượng** (_cát đủ thắng hung_)             | Ghi **chứng thư loại ngày** `THUONG_THEO_BANG_NGUON_BINH_THANG_HOI`, không cộng số sao, không nâng thành chứng nhận ngày dân sự khi thiếu oracle lịch độc lập và các ngoại lệ | Nếu sai tháng, khác Trực hoặc giao Jie, không áp hàng này; kết luận ngày vẫn `CHUA_CO_ORACLE_GAN_DANG_CHO_NGAY_VA_VIEC` |
| **3. Ngoại lệ riêng** | Tháng Hợi + Trực Bình **trọn ngày không đổi chi tháng tại Jie**, và Q11 Kị `平日/死神` cùng ngày; kiểm các Chuyên Kị, PC04/05/06 đúng tên việc | Nguyên thư Q10 **chỉ** cho Kị của Bình/Tử Thần **vẫn giữ** với `求醫療病`, dù nhiều việc khác được miễn chính hai Kị này                                                      | Không giải Kị theo nhánh khác, không đưa Chuyên Kị của châm cứu `針刺` sang chữa bệnh                                   |
| **4. Phô chú PC01**   | Hoàn tất các khoản Q10 liên quan (kể cả PC02–31, điều kiện `遇徳猶忌`, `專忌` và `諸事皆忌`), không còn thiếu ngữ cảnh                         | Mới có thể phát _Nên/Kị/không chú_ đúng việc                                                                                                                                  | **Luôn `CHUA_DU_CHUNG_CU`** ở chứng thư A4 này                                                                          |

Trong nhánh tháng Hợi/Trực Bình, Q10 WYG_010-32a ghi `亥月又值時德六合止忌...` và WYG_010-32b..33b nhấn mạnh chỉ còn Kị quân sự/chữa bệnh, không cần giả định đồng hội Đức/Nguyện. Q11 §36 đồng thời có `時徳` ở hàng Nghi, `平日` và `死神` ở hàng Kị. Đây là **oracle gốc về quan hệ có điều kiện theo loại ngày**, KHÔNG phải oracle ngày dương lịch trọn 24 giờ. Khi chưa xác định ngày/các Kị khác, không được phô chú hoặc chọn ngày.

## 3. Ba loại đối chứng bắt buộc — tình trạng thực, không tự sinh oracle

Fixture độc lập với hàm tính ở `apps/api/src/evaluation/q10-pc01-a4-medical-oracle-candidates.json`, ghi câu Hán, ảnh/trang Việt, SHA và từng blocker; **`ngayDanSu:null` có chủ ý**. Cả ba **`BLOCKED` về oracle NGÀY**, không giả một ngày đối chứng bằng cách gọi chính implementation.

| Loại phải chứng         | Hiện có bằng chứng nào?                                                                                                                                                        | Thiếu gì để đóng thành ngày thật?                                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Chỉ Nghi Q11**        | Q11 §36 có 15 Nghi gốc và bảng Kị gốc để loại trừ                                                                                                                              | Một ngày có oracle ngoài implementation chứng ít nhất một Nghi khớp, tất cả Kị Q11 không khớp, không UNKNOWN; cần cân Q10                      |
| **Đồng thời Nghi + Kị** | **Oracle theo LOẠI NGÀY đã có**: bảng Việt in831/PDF838 xác nhận Hợi + Bình là **Thượng**, Q10 Hán WYG_010-32b nêu Thời Đức/Lục Hợp; Q11 §36 ghi Nghi `時徳` và Kị `平日/死神` | **Vẫn BLOCKED ở mức ngày dương lịch**: một ngày thật có chứng thư lịch/ngữ cảnh Jie độc lập, toàn mệnh đề Q11/các khoản Q10                    |
| **Kị không được giải**  | **Oracle theo LOẠI NGÀY đã có**: Q10 Hán WYG_010-32a..33b và Việt in791–792 tuy cùng **Thượng** vẫn giữ Kị chữa bệnh Bình/Tử Thần                                              | **Vẫn BLOCKED ở mức ngày dương lịch**: nguồn lịch độc lập, tất cả Kị khác/Chuyên Kị và ngoại lệ; **không** tự gọi quy tắc này là mọi Chuyên Kị |

**Ba ngày ứng viên KỸ THUẬT mới để tái hiện:** 2026-05-01 (tìm ca chỉ Nghi), 2026-11-24 (thử giao Nghi+Kị Hợi/Bình), 2028-11-25 (thử giữ Kị Hợi/Bình), cùng múi giờ `Asia/Ho_Chi_Minh`. **Hai ngày Hợi/Bình** có thể được nhận dạng bằng bộ lịch chung + Trực Q4; điều này **không phải oracle độc lập cho ngày dương lịch**, chưa chứng toàn bộ Nghi/Kị Q11 và ngoại lệ Q10. Trong fixture `ngayUngVienKyThuatKhongPhaiOracle` là danh sách tham khảo; ba trường `doiChung[].ngayDanSu=null` về oracle thật được cố ý giữ nguyên. Không gọi ngày 2026-05-01 là chỉ Nghi khi chưa chứng đủ tất cả Kị gốc.

**Phản ví dụ không được tự hòa giải:**

1. Cũng ở Hợi/Bình, Q10 giải **Kị riêng của Bình/Tử Thần** đối với những việc ngoài bốn nhóm giữ Kị, nhưng **không** giải Kị `求醫療病`; cùng ngày không có nghĩa tất cả Q11 Kị mất tác dụng.
2. Q11 §38 `針刺` có `血支/血忌` và Q10 ghi Huyết Chi là **Chuyên Kị châm cứu**, nhưng **không** suy đó là Chuyên Kị cho §36 `求醫療病`.
3. Ngày có **Jie đổi chi tháng** không được suy “Hợi + Bình cả ngày” từ dữ liệu giữa trưa; ngày **Phá** thuộc ngoại lệ ngoài sáu đẳng chung dù §36 có Nghi `破日`.

## 4. Code và kiểm chứng A4 — đã chạy focused tests cục bộ

- `q10-pc01-a4-medical-source-proof.ts`: **read-only** nhận cùng `BoChungCuQ10Q11TheoNgay`, kiểm một factor pass, đúng §36, nhóm Nghi/Kị từ 73 chứng thư Q11; kiểm **toàn bộ chữ Nghi/Kị** theo chính chứng thư văn bản Q11 đã pin (không chỉ tiền tố `宜`/`忌`), đối chiếu đúng trang Việt, và kiểm hai Kị `平日/死神` vẫn **KHỚP** trong cả chứng thư §36 khi nhánh Hợi/Bình giữ Kị. Không tự giả điều kiện Q11 từ cờ Q10; đọc chính bridge Bình/Hợi hiện hữu, không tái tính lịch, không mở resolver thứ hai. **Mới bổ sung chứng chỉ điều kiện `dangNhanhTheoBangNguon=THUONG_THEO_BANG_NGUON_BINH_THANG_HOI` khi đúng Hợi/Bình ổn định**, từ bảng gốc in831/PDF838 và Hán WYG_010-32b..34a; nhánh khác UNKNOWN. Không đụng `sauDangCanCatHung` cho ngày thật, trả `duocPhepPhoChu:false`, `duocKetLuanNgay:false` mọi nhánh.
- `q10-pc01-a4-medical-oracle-candidates.json`: có **oracle bảng độc lập theo loại ngày** với đúng hàng/cột và chuỗi Hán, và **toàn văn hai đoạn Nghi/Kị Q11 §36 chép riêng** để pin đối chiếu với Hán archive chứ không lấy expected từ source-ledger trong code. **Riêng ba ca ngày thật tiếp tục BLOCKED**; không lấy expected từ implementation.
- `q10-pc01-a4-medical-source-proof.spec.ts`: đã viết kiểm Hán gốc SHA/đoạn chữ đầy đủ độc lập với source-ledger, hàng bảng gốc nguồn Việt, vòng ngày **chỉ là crosscheck điều kiện** với một bundle (không là oracle lịch độc lập), ba ca `BLOCKED`, chống giả văn bản Nghi/Kị §36, đúng trang, hai Kị Bình/Tử Thần **khớp ngày**, nhánh tháng/Trực/factor pass. **Đã chạy focused tests cục bộ và PASS; vẫn CHƯA phải ba test oracle ngày độc lập.**

**Đính chính mới nhất từ chủ repo ở issue #443:** chỉ **CẤM CI**, cho phép và khuyến khích kiểm thử cục bộ. Trong worktree A4 đã chạy `pnpm install --frozen-lockfile --prefer-offline` **PASS**, A4 focused tests M1/M2/M4 **21/21 PASS**, `pnpm typecheck` **PASS**, `pnpm build` **PASS**, `pnpm format:check` **PASS** trên commit `0c185e9`; ESLint **focused A4 PASS**. `pnpm lint` toàn repo **PASS** khi chạy riêng (lần đầu bị Kill/exit 137 vì tải bộ nhớ, **không tính lượt lỗi là PASS**); regression 7 file Q10/Q11 lượt đầu có **67/69 PASS và 2 TIMEOUT 90s** khi máy chạy nhiều tiến trình; lượt chạy lại 2 file riêng trên tree cuối có **11/12 PASS, 1 TIMEOUT 90s** tại phép duyệt 731 ngày, do spec tự đặt `it(..., 90000)`; không khẳng định suite PASS hoặc kết luận lỗi nghiệp vụ. `pnpm run ci`, GitHub Actions CI và deploy **NOT_RUN**, workflow CI giữ `disabled_manually`. Đừng nhận local PASS là GitHub CI PASS.

## 5. Blocker nghiệm thu còn lại

1. Chưa có **ba ngày dương lịch đối chứng độc lập** đúng mục §36 với đủ mệnh đề Q11 (ít nhất một ca chỉ Nghi, một ca đồng thời Nghi+Kị, một ca Kị không giải).
2. Chưa có phép xác nhận **bậc cát–hung và mọi ngoại lệ Q10** cho _chính những ngày đó_; văn bản sáu đẳng và bridge Bình/Hợi chỉ chứng được quan hệ điều kiện, không xếp bậc toàn ngày.
3. **Kiểm thử cục bộ đã được chủ repo cho phép** và đã chạy các bước nói trên; vẫn thiếu các phép regression dài do timeout tài nguyên và phê duyệt reviewer, PR chưa merge. Do đó **issue #443 giữ OPEN**, PR #448 **Draft**; không dùng từ khóa tự đóng issue.

**Hành động khi có đủ điều kiện:** bổ sung một bảng ngày/bản lịch nguyên thư độc lập có ngày + việc + ngữ cảnh, pin nguồn/chữ/trang và 3 vector thật; tích hợp review A1–A3/A5 trước thay shared kernel/gate; kiểm thử cục bộ trên đúng tree cuối theo quyền đã được chủ repo xác nhận và nghiệm thu reviewer. Không nâng số Q10 từ 0/31 bằng nghiên cứu cục bộ này.
