# A2 · Issue #441 — Q11 §2 `禄空上朔等日`: toàn phụ chú vẫn UNKNOWN

**02/12/2026 · Nghiên cứu / typed proof riêng A2 / PR #446 Draft.**
Đây là **một mệnh đề nguồn**, không phải hai Kị độc lập, cũng không phải
một bộ chọn ngày. **Không đạt DoD để đóng #441**: chữ `等日`, phép cân
Q10, ngữ cảnh điền thực và mốc năm đầu năm chưa có oracle đủ. Cấm coi
`KHONG_KHOP_DIEU_KIEN` của một toán hạng là câu ghép đã sai.

## 1. Nguồn vừa mở trực tiếp trong lượt A2

Đã **đọc file Hán nguyên byte trong source-archive** và kiểm trực tiếp
SHA-256 bằng `sha256sum`, không lấy checksum từ code tính ngày:

| Quyển | Byte SHA-256 Hán đã đối chiếu                                      | Folio                      | Điều khoản                                                     |
| ----- | ------------------------------------------------------------------ | -------------------------- | -------------------------------------------------------------- |
| Q5    | `93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4` | WYG_005-54b..55b           | `無禄`, mười ngày và `填實則不空`                              |
| Q6    | `f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a` | WYG_006-70b..71a           | `上朔`, `年干`; đoạn `陽¶年` chia dòng gốc                     |
| Q9    | `22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a` | WYG_009-33a..33b           | bảng `無禄` và 10 Can năm `上朔`                               |
| Q10   | `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5` | WYG_010-67a..69b; 73b..74b | `無禄日`, 4 loại ngày, phô chú PC01/04–06/12                   |
| Q11   | `b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be` | WYG_011-6a..6b             | `祈福`, nguyên dấu ngoặc `(又忌禄空上朔等日/見鋪註條例餘倣此)` |

**ĐÃ MỞ LẠI TẬP I CANONICAL CHÍNH XÁC** trong phiên người dùng: file
PDF **979 trang**, SHA256 tính trực tiếp `60908370f63cbb0e7c8d14a3a977053198e0aa8d0d732ef7f553e0df56d9829d`
(khớp `docs/source-catalog.md`). Đã render và đọc trực tiếp **ảnh những trang PDF dưới đây**;
đây là nguồn đính kèm có thể kiểm tra, không phải chỉ lời kể của agent trước:

- **Q5 in 455–456/PDF462–463:** trang in 455 ghi danh sách 10 Vô Lộc,
  trang in 456 phân biệt Lộc rơi Tuần Không với trường hợp điền thực do
  Thái Tuế/Nguyệt Kiến/Thái Dương, bác bỏ cách mặc định 10 ngày luôn Kị.
  Chỗ đối chiếu Hán Q5 WYG_005-54b..55b dùng `禄` (không tự đổi thành `祿`).
- **Q6 in 556–557/PDF563–564:** trang 556 ghi rõ `Lịch lệ` dùng
  `can của năm`, năm dương bắt đầu đếm ở Dần, năm âm ở Sửu;
  trang 557 diễn nghĩa, **không cho mốc đổi Can năm IANA tháng 1–2**.
  Bảng hình 10 Can đã đối chiếu với Hán Q9 WYG_009-33a..33b.
- **Q10 in 825–827/PDF832–834:** đầu mục `NGÀY VÔ LỘC` (p825), các
  ngữ cảnh riêng từng cặp/Can/Chi, tiết khí/Thái Dương (p826),
  **Quý Hợi bất biến** (p827). Hai bản đồng nhất ở việc không lấy
  Vô Lộc làm Kị tuyệt đối theo 10 ứng viên; đây là quy tắc theo ngữ cảnh.
- **Q10 in 828/PDF835:** đầu mục `THƯỢNG SÓC - TỨ LY - TỨ TUYỆT - NGÀY HỐI`,
  rõ các việc không Kị, các việc khác Kị; đoạn sau phân biệt **ngày Hối**
  với Thượng Sóc về mức hung và còn nêu `không chú là nên làm`.
  Cùng nguồn Hán WYG_010-69a..69b.
- **Q10 in 835–837/PDF842–844:** điều lệ Phụ chú:
  PC01 điều kiện so sánh `cát hung (chỗ khinh trọng)`, PC04–06
  các ngoại lệ `gặp Đức mà vẫn phải Kị`; trang 836/PDF843
  PC12 **Cầu phúc → Cầu tự** đúng một chiều (Hán WYG_010-74b).
- **Q11 in 844/PDF851:** 16 Nghi, 14 Kị trực tiếp của Cầu phúc
  và một **phụ chú trong ngoặc** sau `Tứ phế`, dẫn về điều lệ phụ chú;
  tiếp đó là Cầu tự. Hán Q11 WYG_011-6a..6b giữ nguyên
  `(又忌禄空上朔等日/見鋪註條例餘倣此)`.
  **Sai biệt biểu đạt:** bản Việt in dòng ngoặc có câu
  `… Lộc không sớm ngày Thượng sóc xem ở điều về lệ phụ chú. Ngoài ra phỏng theo như thế`
  (chữ đầu scan khó phân biệt), **không viết tường minh `等日` bằng một
  danh sách đóng**. Bản Hán ghi rõ `等日`, không được tự rút chữ này.

**Đã xử lý blocker mở nguồn Việt của A2**, nhưng việc **có nguyên văn
để đọc** chưa chứng minh đầy đủ _độ đóng của_ `等日` hoặc mốc Can năm.
Do đó **source access = VERIFIED; whole-clause semantic oracle = UNKNOWN**.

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

**Sai biệt tự dạng cần bảo lưu, không lặng lẽ làm sạch Hán:**
tại Hán Q10 WYG_010-67b, nguồn ghim chép `甲巳年亥卯未月己丑日`
và `乙庚年己酉丑月乙巳日`; bản Việt Q10 in826/PDF833 in lần lượt
`năm Giáp, Kỷ tháng Hợi Mão Mùi ngày Kỷ sửu` và
`năm Ất, Canh tháng Tị Dậu Sửu ngày Ất tị`.
Hai chỗ `巳/己` là **sai khác glyph Hán trong nguồn ghim** ở vị trí
một Can năm và một Chi tháng. Probe A2 ghi điều kiện theo bản Việt
và logic từng nhánh nhưng **không tuyên bố chữ Hán được sửa** hoặc
được dùng làm kết luận theo ngày; còn cần reviewer xác nhận ảnh Hán
nguyên bản nếu định nâng oracle. Tương tự nguyên Hán Q10 ghim
`榖雨` (không tự đổi thành `穀雨`) ở nhóm Thái Dương.

Đặc biệt Q5 WYG_005-55a bác bỏ cách **luôn mặc định 10 ngày**:
`填實則不空非不論年月而概以此十日為禄空也`.
Mỗi ngoại lệ phải biết năm/tháng theo nguồn, thời điểm trung khí và
yếu tố đi cùng; chưa có oracle độc lập cho **tổng hợp Q10 cả ngày**.
Trường hợp Quý Hợi không cấp quyền gắn nhãn Nên/Kị cho hoạt động cầu phúc.

## 3. Mười Can năm và bảng Thượng Sóc Q6/Q9

Bảng Q9 WYG_009-33a..33b, đúng thứ tự Can năm:

| Can năm | Ngày          | Can năm | Ngày         |
| ------- | ------------- | ------- | ------------ |
| 甲 Giáp | 癸亥 Quý Hợi  | 己 Kỷ   | 癸巳 Quý Tị  |
| 乙 Ất   | 己巳 Kỷ Tị    | 庚 Canh | 己亥 Kỷ Hợi  |
| 丙 Bính | 乙亥 Ất Hợi   | 辛 Tân  | 乙巳 Ất Tị   |
| 丁 Đinh | 辛巳 Tân Tị   | 壬 Nhâm | 辛亥 Tân Hợi |
| 戊 Mậu  | 丁亥 Đinh Hợi | 癸 Quý  | 丁巳 Đinh Tị |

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
  có/không, Quý Hợi, phản ví dụ **cả hai toán hạng âm tính**, trường hợp
  Thượng Sóc khớp, tháng 1–2 gồm ngày nhuận, 12 giao tiết × 3 timezone
  IANA, anti-tamper Q11 chú gốc và PC12.
- `apps/api/src/evaluation/q11-section-02-vo-loc-q10-context-probe.ts`
  và `.spec.ts`: bảng điều kiện Q10 **9 Chi năm/tháng + 9 ô sau tiết khí
  - 4 tổ hợp Tuế Đức Hợp/Nguyệt Đức Hợp + 4 tổ hợp Thiên Đức Hợp/Tuế Đức
  - 9 Tam bằng Can năm/tháng + Thiên/Nguyệt Đức + Quý Hợi**; fixture
    nguồn riêng kiểm **có/không** từng trường hợp. Mọi đầu vào là
    **ngữ cảnh phản thực được khai báo**, không phải Can năm/tháng hay tiết
    khí của một ngày dân sự đã được khóa và **không** cấp quyền Kị ngày.
- Không sửa `q10-q11-source-day-bundle.ts`,
  `q10-q11-source-consistency.ts`, `q10-q11-readiness-gate.ts`,
  không thêm API, rule tác động, source archive hay vertical mới.

**ĐÍNH CHÍNH KIỂM THỬ (issue cập nhật 02/12/2026):** chủ repo chỉ cấm
chạy `pnpm run ci` và bật GitHub Actions, **cho phép và yêu cầu test,
format, lint, typecheck, build cục bộ**. Phần báo cáo `NOT_RUN` trong
commit khởi đầu A2 đã không còn đúng với tiêu chí issue sau đính chính.
Các kết quả kiểm thử mới và phạm vi M2–M4 được ghi theo commit/tree trong
[d4-q11-a2-73-clause-manifest-workstream.md](d4-q11-a2-73-clause-manifest-workstream.md)
và PR #446. Năm điều khoản PC01/04–06/12 có chứng thư liên kết nguyên văn
chính xác, **không phải đã hoàn tất cân/ngoại lệ Q10**. Reviewer vẫn phải
kiểm tra các phản ví dụ, hai dị văn Hán `己/巳` và nguồn `等日`;
không gán hoàn thành DoD chỉ từ số lượng fixture.

## 6. Điều kiện còn chặn issue

1. **SOURCE_VIET_VERIFIED (không còn blocker truy cập):** đã mở exact full
   scan Việt 979 trang, SHA khớp; đã đối chiếu các trang và ghi sai biệt
   biểu đạt phụ chú. **Vẫn thiếu oracle ngữ nghĩa `等日`** ở mục 4.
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
