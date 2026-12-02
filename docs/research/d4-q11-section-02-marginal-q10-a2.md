# A2 · Issue #441 — Q11 §2 `禄空上朔等日`: toàn phụ chú vẫn UNKNOWN

**02/12/2026 · Nghiên cứu / typed proof riêng A2 / PR #446 Draft.**
Đây là **một mệnh đề nguồn**, không phải hai Kị độc lập, cũng không phải
một bộ chọn ngày. **Không đạt DoD để đóng #441**: chữ `等日`, phép cân
Q10, ngữ cảnh điền thực và mốc năm đầu năm chưa có oracle đủ. Cấm coi
`KHONG_KHOP_DIEU_KIEN` của một toán hạng là câu ghép đã sai.

## 1. Nguồn vừa mở trực tiếp trong lượt A2

Đã **đọc file Hán nguyên byte trong source-archive** và kiểm trực tiếp
SHA-256 bằng `sha256sum`, không lấy checksum từ code tính ngày:

| Quyển | Byte SHA-256 Hán đã đối chiếu | Folio | Điều khoản |
| --- | --- | --- | --- |
| Q5 | `93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4` | WYG_005-54b..55b | `無禄`, mười ngày và `填實則不空` |
| Q6 | `f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a` | WYG_006-70b..71a | `上朔`, `年干`; đoạn `陽¶年` chia dòng gốc |
| Q9 | `22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a` | WYG_009-33a..33b | bảng `無禄` và 10 Can năm `上朔` |
| Q10 | `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5` | WYG_010-67a..69b; 73b..74b | `無禄日`, 4 loại ngày, phô chú PC01/04–06/12 |
| Q11 | `b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be` | WYG_011-6a..6b | `祈福`, nguyên dấu ngoặc `(又忌禄空上朔等日/見鋪註條例餘倣此)` |

Bản Việt đã có **địa chỉ trong catalog và hồ sơ đối chiếu trước**:

- Tập I Q5 in **455–456**, full-PDF **462–463**: Vô Lộc / điền thực;
- Tập I Q6 in **556–557**, full-PDF **563–564**: Thượng Sóc / Can năm;
- Tập I Q10 in **828**, full-PDF **835** (nhóm Thượng Sóc–Tứ Ly–Tứ Tuyệt–Hối);
  Điều lệ Phô chú in **835–837**, full-PDF **842–844**, đặc biệt PC12 in **836/PDF843**;
- Tập I Q11 §2 in **844**, full-PDF **851**: Cầu phúc.

**Giới hạn kiểm nguồn hiện tại:** exact canonical Việt Tập I 979 trang,
SHA-256 catalog `60908370f63cbb0e7c8d14a3a977053198e0aa8d0d732ef7f553e0df56d9829d`,
**chưa truy cập được từ máy kết nối trong lượt A2 này**; các đường trang
Việt trên là từ catalog/biên bản repo, **không nhận là mới mở lại**. Tệp
PDF Tập I rút gọn (151 trang) trong phiên chat không đồng nhất với full
scan và không có các trang PDF462–463, 563–564, 835–851. Vì thế
**bilingual page-level revalidation = BLOCKED_SOURCE**, phải mở lại exact
tệp canonical và xác nhận cặp câu Việt–Hán trước review.

## 2. Mười ứng viên Vô Lộc Q5/Q9 (không phải mười ngày luôn Kị)

Hán Q5 WYG_005-54b..55a liệt kê (thứ tự văn xuôi):
`甲辰 乙巳 庚辰 辛巳 丙申 戊戌 丁亥 己丑 壬申 癸亥`.
Bảng Q9 WYG_009-33a sắp:
`甲辰 乙巳 丙申 丁亥 戊戌 己丑 庚辰 辛巳 壬申 癸亥`.
Đây là **cùng tập 10**, không thay quy tắc bằng thứ tự bảng.

**Nếu Can Chi ngày nằm ngoài tập này** ⇒ chỉ yếu tố `無禄` Q5/Q9
có thể bị loại theo điều kiện cần, không suy §2 `等日` đã FALSE.
**Nằm trong tập** ⇒ chỉ là ứng viên, KHÔNG tự suy `禄空` TRUE.

Q10 WYG_010-67a..68b ghi đầy đủ các họ cần đối chiếu **ngữ cảnh**:

1. Thiên Đức/Nguyệt Đức cùng ngày (`與天德月德併`);
2. Tuế/Nguyệt điền thực (`歲月填實禄空`), theo Can Chi năm/tháng;
3. Thái Dương điền thực theo trung khí (`雨水後…小雪後…`);
4. Tuế Đức Hợp và Nguyệt Đức Hợp hội (`嵗德合月德合`);
5. Thiên Đức Hợp và Tuế Đức hội (`天徳合歳徳`);
6. Tam bằng thiên can với Tuế Đức/Tuế Đức Hợp (`天干三朋`);
7. **Quý Hợi `癸亥`**: nguồn ghi `惟癸亥為干支俱盡…仍以無祿論` —
   trường hợp riêng **không bị xóa bởi các điền thực vừa nêu**.

Đặc biệt Q5 WYG_005-55a bác bỏ cách **luôn mặc định 10 ngày**:
`填實則不空非不論年月而概以此十日為禄空也`.
Mỗi ngoại lệ phải biết năm/tháng theo nguồn, thời điểm trung khí và
yếu tố đi cùng; chưa có oracle độc lập cho **tổng hợp Q10 cả ngày**.
Trường hợp Quý Hợi không cấp quyền gắn nhãn Nên/Kị cho hoạt động cầu phúc.

## 3. Mười Can năm và bảng Thượng Sóc Q6/Q9

Bảng Q9 WYG_009-33a..33b, đúng thứ tự Can năm:

| Can năm | Ngày | Can năm | Ngày |
| --- | --- | --- | --- |
| 甲 Giáp | 癸亥 Quý Hợi | 己 Kỷ | 癸巳 Quý Tị |
| 乙 Ất | 己巳 Kỷ Tị | 庚 Canh | 己亥 Kỷ Hợi |
| 丙 Bính | 乙亥 Ất Hợi | 辛 Tân | 乙巳 Ất Tị |
| 丁 Đinh | 辛巳 Tân Tị | 壬 Nhâm | 辛亥 Tân Hợi |
| 戊 Mậu | 丁亥 Đinh Hợi | 癸 Quý | 丁巳 Đinh Tị |

Q6 WYG_006-70b nói theo `年干` và hai cách đếm âm/dương,
**không quy định tại đó mốc đổi Can năm trên một ngày dân sự thuộc
tháng 1–2**. Vì vậy:
- tháng **1–2**, gồm ngày Lập Xuân và ngày nhuận 29/02, giữ
  `CHUA_DU_CHUNG_CU` cho toán hạng Thượng Sóc thật, bất kể hai giả
  thuyết Can năm liền kề cùng không khớp;
- tháng **3–12** theo chứng thư đã có chỉ xác nhận **một toán hạng**
  khớp/không khớp theo cách dùng lịch chung, **không** nhận §2 kị hoặc
  kết luận ngày;
- ngoài miền năm **1900–2100** theo chứng thư hiện hữu cũng UNKNOWN.

Sự bất định tháng 1–2 là **guard của mã**, không phải một câu mới của
nguyên thư. `上朔` (tên ngày) **khác** `朔` (trăng non).

## 4. Tại sao `等日` chưa thể đóng và phải đi qua Q10?

Q11 WYG_011-6a..6b: mục `祈福` có **16 Nghi, 14 Kị gốc**,
sau cùng **một chú dẫn Q10**. Không có danh sách thứ 15 mang tên
`禄空` hoặc thứ 16 `上朔`. Cụm `餘倣此` là dẫn chiếu,
không phải một dấu ngắt xác nhận mọi tên đã liệt kê.

Q10 WYG_010-69a..69b ghi cùng dòng:
`上朔 四離 四絶 晦日`; sách xác định **phạm vi những việc có thể không
Kị / không chú Nên**, và `與徳合赦願併猶忌`. Riêng `晦日` có diễn giải
khác `上朔` (`晦日雖不與上朔同凶`). Đọc cùng `無禄日` WYG_010-67a..68b:
phạm vi công việc, cách loại trừ và thứ tự ngoại lệ **không giống nhau**.
Bốn tên trên cung cấp **đầu mối cho `等日`**, KHÔNG chứng được rằng chữ
`等` chỉ đúng bốn loại hoặc kết thúc ngay sau `晦日`. Q10 còn `反支`,
các ngày khác và 31 khoản `鋪註條例`; không mở rộng bừa mọi mục thành
Kị §2 nhưng cũng không đóng miền bằng tập 5 do chương trình chọn.

Q10 `鋪註條例` WYG_010-73b..74a:
- PC01: xem Nên/Kị **theo việc**, rồi cân `吉凶輕重`;
- PC04–06: khi Kị chuyên biệt/`遇德猶忌`, **Kị có thể vẫn được ghi**
  dù cát thắng hoặc cân; không gộp raw Kị với **Kị được chú**;
- PC12 WYG_010-74b: `凡吉凶相抵不註忌祈福亦不註忌求嗣`, chỉ
  **một chiều** Cầu phúc → Cầu tự khi **đã** có oracle cân cát/hung;
  không biến Cầu tự thành điều Kị gốc §2 hoặc suy ngược.

**Phản ví dụ cần chặn:** (i) một ứng viên Vô Lộc trúng điền thực có thể
khác một ứng viên không điền thực; (ii) Quý Hợi vẫn được luận riêng;
(iii) hai giả thuyết Can năm đầu năm có thể khác kết quả; (iv) **cả hai
toán hạng riêng âm tính**, vẫn chưa biết `等日`; (v) hai ngày có
cùng raw Kị có thể được **chú** khác nhau sau PC01/04–06/12. Đây là
phản ví dụ **ngữ nghĩa**, không phải công bố ngày lịch cụ thể từ sách.

## 5. Bàn giao mã/test chỉ dành cho A2

- `apps/api/src/evaluation/q11-section-02-marginal-proof.ts`:
  chứng thư typed `ChungCuPhuChuCauPhucA2` từ **một bundle Q10/Q11
  đã có**, kiểm nguồn Q11, PC12 và cùng ngày/múi giờ/factor pass;
  tách ba thành tố `禄空`, `上朔`, `等日` **nhưng giữ nguyên một
  phụ chú nguồn**. Danh sách 7 họ ngoại lệ và blocker **riêng biệt**,
  `trangThaiToanPhuChu=CHUA_DU_CHUNG_CU`,
  `duocPhepPhoChu=false`, `duocKetLuanNgay=false` **vĩnh viễn
  trong chứng thư này**. Không nhận một FALSE toán hạng để phủ định chú.
- `apps/api/src/evaluation/q11-section-02-marginal-proof.spec.ts`:
  SHA và câu Hán độc lập, 10 cặp Q5 và 10 Can năm Q9 **fixture thủ công
  từ bảng sách** (không sinh expected từ implementation), ứng viên
  có/không, Quý Hợi, các giả định **có/không** điền thực/Đức/Thái Dương
  có gắn nhãn **counterfactual**, tháng 1–2 gồm ngày nhuận, 12 giao tiết
  × 3 timezone IANA, anti-tamper Q11 chú gốc và PC12.
- Không sửa `q10-q11-source-day-bundle.ts`,
  `q10-q11-source-consistency.ts`, `q10-q11-readiness-gate.ts`,
  không thêm API, rule tác động, source archive hay vertical mới.

**Verification: NOT_RUN** — theo chỉ đạo chủ repo trong issue, không
chạy test/focused spec, lint, typecheck, build, verify, deploy và không
bật GitHub Actions. Test được **viết**, chưa được **nghiệm thu**;
không tuyên bố PASS. Sau khi chủ repo cho phép, reviewer cần chạy lại
đúng tree/commit và xác nhận oracle/tình huống phản ví dụ, bên cạnh
mở exact Việt full scan. Không gán hoàn thành DoD chỉ từ số lượng fixture.

## 6. Điều kiện còn chặn issue

1. **BLOCKED_SOURCE_VIET:** mở lại exact full scan Việt ở các trang
   nêu trên; xác nhận văn bản và sai khác chữ `禄/祿`, nghĩa `等日`.
2. **BLOCKED_Q5_Q10_CONTEXT:** oracle theo năm/tháng/Đức/Thái Dương,
   khi có/không và Quý Hợi, với chứng thư nguồn độc lập theo ngày.
3. **BLOCKED_Q6_EPOCH:** mốc Can năm thực của Thượng Sóc tháng 1–2,
   có mốc giờ/múi giờ, không suy từ lịch ngoài nguyên thư.
4. **BLOCKED_Q10_SCOPE:** chứng toàn bộ `等日`, phạm vi theo việc,
   PC01/04–06/12 và ngoại lệ trước quyết định chú Nên/Kị.
5. **BLOCKED_REVIEW:** toàn bộ focused specs/anti-tamper chưa được chạy,
   chưa có reviewer nghiệm thu, PR #446 vẫn Draft và chưa merge.

**Không đóng #441, không dùng auto-close keyword**. PR chỉ có thể ra
khỏi Draft khi các blocker trên được xử lý bằng nguồn và phép kiểm đúng
quyền hạn.
