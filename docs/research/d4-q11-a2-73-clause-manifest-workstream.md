# A2 M2–M4 — 73 mệnh đề Q11, grammar, 38 crosswalk, source-day witness

**02/12/2026 — workstream của [#441](https://github.com/giaokhoa/ngay/issues/441), PR #446.**

Issue đã **đính chính ngày 02/12/2026**: chỉ cấm chạy CI `pnpm run ci`
và bật GitHub Actions; **cho phép và yêu cầu chạy các kiểm tra cục bộ**.
M1 là mốc đầu, **không phải toàn bộ phạm vi**. Ghi kết quả các lệnh
kiểm tra ở phần cuối theo commit SHA. Không được biến SOURCE_ONLY thành
PRODUCTION_WIRED khi thiếu Q10 phép cân.

## M2 — một phụ chú §2, các toán hạng Q5/Q6/Q9/Q10/Q11

Chi tiết nguồn Việt–Hán, hash, glyph `巳/己`, `等日`, 10 ứng viên
Vô Lộc, mười Can năm Thượng Sóc, ngữ cảnh điền thực, Quý Hợi và cổng
không cấp Kị:
[d4-q11-section-02-marginal-q10-a2.md](d4-q11-section-02-marginal-q10-a2.md).

**Đã chứng minh theo nguồn**, không phải giờ/ngày tốt:

- Q5 Việt T1 in455–456/PDF462–463 + Hán WYG_005-54b..55b +
  Q9 WYG_009-33a: chỉ mười **ứng viên** `無禄`, ngoài tập mười
  có thể phủ định riêng một yếu tố.
- Q10 Việt T1 in825–828/PDF832–835 + Hán WYG_010-67a..69b:
  các ngoại lệ theo năm/tháng/tiết/Đức, câu riêng Quý Hợi,
  và nhóm Thượng Sóc–Tứ Ly–Tứ Tuyệt–Hối có **phạm vi việc** khác nhau.
  Hai điểm `己/巳` giữa Hán được ghim và Việt được ghi trong ledger,
  không tự sửa nguồn.
- Q6 Việt T1 in556–557/PDF563–564 và Hán Q6 WYG_006-70b..71a:
  bảng Thượng Sóc dùng Can năm, nhưng **không minh thị thời điểm**
  đổi Can năm theo ngày IANA tháng 1–2. Không dùng điều kiện
  1900–2100 như một lời truyền của sách; đây chỉ là ranh code bảo thủ.
- Q11 Việt T1 in844/PDF851 và Hán WYG_011-6a..6b:
  `(又忌禄空上朔等日/見鋪註條例餘倣此)` là **một** chú;
  14 Kị gốc đứng riêng, chú dẫn sang Q10.
- Q10 PC01 WYG_010-73b, PC04–06 73b..74a, PC12 74b:
  đã nối **cùng một chứng thư A2** tới năm khoản có chữ Hán kiểm,
  trang Việt 835–836, nhưng không tự giải các phép chọn và lược chú.

**Còn SOURCE_ONLY:** `等日` không có tập ngày đóng từ nguyên thư,
không thể lấy riêng 5 tên ngày của Q10 để giả rằng đã chứng hết câu.
Thiếu Q10 precedence cát/hung theo việc, cùng oracle Can năm Thượng Sóc
đầu năm. Dù `禄空` và `上朔` **cả hai không khớp**, toàn chú vẫn
`CHUA_DU_CHUNG_CU`.

## M3 — một manifest **theo mệnh đề** của 73/73 mục, không 73 vertical

Các nguồn đã được project khóa Hán toàn văn:

- `apps/api/src/sources/hiep-ky-q11-han-clause-ledger.ts`:
  73 mục, `宜`/`忌`, tên Hán, folio mở đầu WYG_011-6a..26a,
  checksum **b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be**
  (Kanripo commit `8b5522eb0299afbd575f1cb556e972c71c40c42a`).
- `apps/api/src/sources/hiep-ky-q11-73-sections.ts`:
  73 identity canonical có thứ tự, **38** vertical di sản,
  **35** mục chưa có legacy adapter; mapping không phải oracle.
- `apps/api/src/evaluation/q11-original-section-closure.ts` và
  `q11-original-grammar-ledger.ts`: compiler đơn nhất cho các lexeme
  và marker văn phạm, không phải nhiều evaluator.

**Mới:** `apps/api/src/evaluation/q11-a2-clause-manifest.ts` tạo
**một manifest có 73 row từ một source-day bundle hiện có**, mỗi row gồm:

- mã `Q11:SECTION_XX`, tên gốc kể cả ngoặc, folio mở đầu,
  trang Việt từ chứng thư khi thật có, mã vertical hoặc `null`;
- toàn chuỗi `宜`/`忌` nguyên chữ; **danh sách từng lexeme
  được compiler hiện có khóa** và vị trí trong câu; dạng
  `TRUC / YEU_TO / CHI_NGAY / CAN_NGAY / NGAY_AM / THO_VUONG /
CHUA_KHOA`, kết quả `KHOP/KHONG_KHOP/CHUA_DU_CHUNG_CU`
  **của từng điều kiện**, không thay bằng kết luận Nên/Kị toàn mục;
- dấu hiệu source scope `又…併者`, `止宜`/`止忌`,
  `土王用事後`, khoảng tiết khí, dẫn Q10, `忌無` và
  sáu mục không có dòng 宜 riêng (liên hệ lời kết chung);
- ID Q10 liên kết theo đồ thị nguồn, status
  `ketQuaPhoChuQ10=CHUA_DU_CHUNG_CU`,
  `duocKetLuanNgay=false`;
- checksum/revision Hán ghim để **fail-closed khi mutation**.
  Không có API/route/engine mới.

**Đặc biệt §33:** nguyên chữ `亥子日` là hai Chi ngày chia sẻ chữ
`日`; compiler có hai điều kiện, nhưng token thứ hai `子日` là
**sub-span** chứ không phải một chữ đứng riêng tiếp theo. Manifest
bảo toàn cả hai offset mà không lấy `raw.indexOf` nhầm token.
Các mục có `宜` vắng dòng riêng **không** được xem là mệnh đề
`ngày không tốt`; `忌無` **không** miễn Q10.

**Hình ảnh Việt canonical mở lại trong lượt này**:

- PDF p852/in845: §6 `BAN CHIẾU` có `Thiên ân với Dịch mã, Thiên mã,
ngày Kiến kết hợp`; cũng có §8 `Tập tước nhận phong` riêng.
- PDF p853/in846: §9 `HẠ CHIẾU LỆNH CHO CÔNG KHANH, CHIÊU HIỀN`
  có nhóm `Nguyệt ân, Tứ tướng, Thời đức, Cát kỳ, Thiên hỷ` kết hợp
  với Dịch mã, Thiên mã.
- PDF p854/in847: §12 `TUYÊN BỐ CHÍNH SỰ` lặp cấu trúc nhóm Thiên ân
  cùng Dịch mã/Thiên mã/ngày Kiến. `LÀM VIỆC TỪ THIỆN...`
  là `Vô kị` Q11 §14, không phải cát/hung toàn ngày.
- PDF p863/in856: §46 `SỬA KHO TÀNG` tách cụm
  `Thu, Mẫu thương, Lục hợp, Ngũ phú, Thiên thương` kết hợp
  `Nguyệt đức, Tứ tướng, Thời đức, ngày Khai`.
- PDF p865/in858 và p866/in859: §56 `KHAI MƯƠNG, CỪ - ĐÀO GIẾNG`
  ghi rõ **ngày Nhâm chỉ Kị khai mương, ngày Mão chỉ Kị đào giếng**;
  §58 `VÁ TƯỜNG, LẤP HẦM HỐ, HANG` có giới hạn
  `chỉ Kị vá tường`; không mở vertical theo việc con.
  Những mệnh đề `sau Thổ vượng dụng sự` ở cùng mục thuộc A1,
  manifest A2 chỉ giữ dấu hiệu và không tính lại.

Không bóc tách một cụm mơ hồ thành AND tất cả tên hoặc OR tất cả
tên. Như nguyên code compiler `q11-compound-source-proposition.ts`,
chỉ vế `又 A 與 B 併者` chứng được **A cần đi cùng B**;
cách kết hợp _nội bộ_ nhiều tên trong từng nhóm vẫn UNKNOWN.

## M3 — chứng âm tính có nguồn cho **hai mục không vertical** (§6, §12)

`apps/api/src/evaluation/q11-a2-compound-necessary-negative.ts`:

- Dùng **chính bộ chứng thư 73 mục của cùng ngày**, không gọi thêm
  một vòng factor. Nguồn Hán §6 WYG_011-7b và §12 WYG_011-9a,
  bản Việt in845/PDF852, in847/PDF854.
- Nguồn `天恩` trong §11 WYG_011-9a, Việt in847/PDF854
  đã có một mệnh đề gốc độc lập được compiler đối chiếu với bảng
  Q5. Nếu `天恩` chắc chắn **không khớp**, tổ hợp
  `又天恩與驛馬天馬建日併者` ở **cả §6 và §12**
  **không thể khớp** theo quan hệ kết hợp trong nguyên thư.
- Nếu Thiên Ân có khớp, tổ hợp **vẫn UNKNOWN** vì chưa khóa toán
  tử bên Dịch Mã, Thiên Mã, ngày Kiến; không cấp Nên và không
  cấp kết luận ngày. Không dùng việc một ngày không có Thiên Ân
  để bác bỏ **toàn bộ** Nghi §6/12 (còn các điều khác).
- Đây là **VERIFIED_SUBSET: âm tính điều kiện cần có nguồn**
  trên ngày thật, không phải `PRODUCTION_WIRED`.

**Mở rộng §9 — năm yếu tố nhóm trước:** Hán WYG_011-8a,
Việt in846/PDF853 ghi `又月恩四相時徳吉期天喜與驛馬天馬併者`.
Năm tên nhóm đầu cũng là **năm mệnh đề Nên riêng lẻ có thể đối chiếu
ngày** trong §10 `舉正直` ngay cùng trang Việt/PDF và Hán
WYG_011-8b. `phuDinhToHopNamYeuToMuc9A2` tra **cùng một bundle**;
chỉ khi _cả năm_ điều kiện nguồn độc lập đều `KHONG_KHOP_DIEU_KIEN`
trên ngày thật thì tổ hợp phụ ở §9 không khớp theo mọi cách hiểu
bên trong nhóm. Khi ít nhất một tên có mặt hoặc UNKNOWN, vế nhóm phụ
**vẫn UNKNOWN**, tuyệt đối không xác nhận Nên §9; không chạm §46 vì
chưa có oracle độc lập đủ 5 tên nhóm trước. Đã có fixture 31 ngày thật
và anti-tamper riêng cho §9.

Các marker §8/56/58 đã được compiler `q11-source-proposition.ts`
xử lý như scope source; A2 khẳng định lại qua manifest và fixture
đúng ngày/chi. Không thay mã tháng/Thổ vượng A1, lunar A3,
Q10 precedence A4.

## M4 — contract có thể gắn vào cùng kernel khi integrator duyệt

Tất cả hàm A2 **chỉ nhận một `BoChungCuQ10Q11TheoNgay` cũ** hoặc
những trường nguồn được Pick từ nó, không có clock/lunar/factor engine
mới. Tests tự gọi adapter từ `lapBoChungCuNguonQ10Q11TheoNgay`
có thật: một ngày, trang **31 ngày**, khoảng **băng qua tháng**,
**12 Jie × 3 múi giờ IANA**, anti-tamper, SHA revision, crosswalk
38/35, đo `soLanTinhYeuToNgay=1`. Đầu ra luôn chặn
`duocPhepPhoChu` và `duocKetLuanNgay`. Integrator có thể
gắn adapter vào source viewer/query chung khi source gates cho phép;
không tự sửa `q10-q11-source-day-bundle`, consistency/readiness,
API, evaluator Q10 hay route legacy.

**Adapter M4 thực sự dùng chung một bundle:**
`apps/api/src/evaluation/q11-a2-source-day-adapter.ts` có một entrypoint
`lapChungCuA2TuKernelQ10Q11(bundle)` gộp cùng lúc manifest 73 mục,
phụ chú §2 và witness tổ hợp §6/§9/§12. Nhận đúng
`BoChungCuQ10Q11TheoNgay` mà service chung đã tính; kiểm đồng nhất
ngày, múi giờ, số lần tính factor, mã nguồn, các flag chưa được phép.
Kết quả trả về một object chỉ đọc `A2_Q11_73_SOURCE_SUBSET` chứa
mọi chứng cứ, không có `ngayTot`, `chuNen` hay `chuKy`. Đây là
**contract để tích hợp có kiểm soát** sau review, không phải connector
đã được nối production. `q11-a2-source-day-adapter.spec.ts` có
fixture **một ngày + 31 ngày/trang + băng tháng + 12 Jie × 3 IANA**,
chống tráo chứng cứ và khẳng định một lượt factor/ngày. Không sửa
kernel, engine, controller hoặc bất cứ route nào.

**Các mức cam kết:**

| Phạm vi                                                          | Kết luận                                                         |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| 73 identity Hán, 38/35 mapping, từng mệnh đề compiler và grammar | **SOURCE_ONLY** / các leaf đã khóa theo từng ngày                |
| §6/§12 âm tính điều kiện Thiên Ân                                | **VERIFIED_SUBSET** source-negative nếu oracle leaf độc lập khớp |
| Q10 toàn phụ chú §2 `禄空上朔等日`                               | **SOURCE_ONLY / UNKNOWN** (chưa đóng miền `等日`)                |
| Mốc đổi Can năm Thượng Sóc tháng 1–2                             | **UNKNOWN**                                                      |
| Q10 cân cát/hung theo việc, 31 PC full-day                       | **UNKNOWN, 0/31 fully certified**                                |
| Outcome/API chọn ngày/giờ và production annotation               | **NOT PRODUCTION_WIRED**                                         |

**Local verification:** xem kết quả cụ thể trong PR, gắn commit/tree.
Các lệnh **được phép**: `pnpm install --frozen-lockfile`,
focused Vitest, `pnpm format:check`, `pnpm lint`,
`pnpm typecheck`, `pnpm test`, `pnpm build`.
**Không chạy** `pnpm run ci` hay GitHub Actions. Chỉ sau reviewer,
merge và các blocker nguồn được giải mới đóng issue.
