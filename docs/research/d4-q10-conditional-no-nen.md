# D4 — Q10 PC07–11: chặn ghi Nên theo Kị liên quan, không san phẳng việc con

**Trạng thái:** PC07/10 shadow semantic proof; PC08/09/11 **blocked** đợi tách hành vi con và oracle. Ngày 29/11/2026.

## 1. Nguồn được đối chiếu

- **Việt Tập I**, Quyển 10 “Điều lệ phụ chú”, trang in **835**
  (PDF 842), năm câu từ “Phàm ngày Dần, Thiên cẩu, kị cúng tế”
  đến “Phàm ngày Đinh kị cạo đầu…”.
- **Hán pinned** `KR3g0051_010.txt`, `鋪註條例`
  `WYG_010-74a..74b`, các khoản:
  - **PC07:** `天狗寅日忌祭祀不註宜求福祈嗣`;
  - **PC08:** ngày `卯` kị `穿井` thì không chú Nên
    `開渠`, ngày `壬` kị `開渠` thì không chú Nên
    `穿井`;
  - **PC09:** ngày `巳` kị `出行`, không chú Nên
    `出師/遣使`;
  - **PC10:** `酉日忌宴㑹亦不註宜慶賜賞賀`;
  - **PC11:** ngày `丁` kị `剃頭` không chú Nên
    `整容`.

Trong cách đọc PC07, cặp `天狗寅日` có thể cần phân tích
chính xác là tổ hợp điều kiện gì. Bộ mã hiện **không tự suy**
AND/OR hoặc lấy một `DiaChi` riêng để làm phép; nó yêu cầu
một đầu vào `daKhoaNguCan` từ nghiên cứu sau.

## 2. Mã đã chạy kiểm thử, không chạm runtime

Mở rộng **cùng một** `q10-annotation-priority-proof.ts`,
không dựng module/endpoint/evaluator độc lập cho mỗi việc:

- `QUAN_HE_CHAN_NEN_Q10`: **PC07/PC10** là quan hệ
  `Kị nguồn → không ghi Nên việc liên quan` theo
  `Q11:SECTION_XX`, chỉ khi trigger và việc
  đều có chứng cứ đã khóa. PC07 map
  `求福/祈嗣` trong Q10 về section `祈福/求嗣` của
  Q11 theo cách đọc bản Việt; đây là crosswalk nguồn,
  không phải hai hoạt động mới.
- PC07: **祭祀** → **祈福 / 求嗣**.
  PC10: **宴會** → **慶賜賞賀**.
- Luôn kiểm Kị nguồn `coKyGoc + chuKy` sau bước phô chú;
  nếu nguồn không còn Kị phải ghi thì không tự chặn Nên việc khác.
  Chỉ lược `chuNen` của target, không xóa `coNenGoc`.
- Thêm trạng thái `THEO_KY_KHONG_THEO_NEN`
  trong bản thử theo thuật ngữ `從忌不從宜` Q10:
  có thể giữ Kị khi hung thắng, không ngụy tạo Nên.
- Không có condition proof thì không áp PC07/10.
  Thiếu target, source-locked facts hoặc trigger thì ghi
  trace, không tự thêm section/đoán ngày tốt.

**Ranh giới quan trọng:**

- PC08: Q11 `開渠穿井` là một heading **gộp**,
  nhưng Q10 cấm **hai việc con dưới các điều kiện khác**.
  Chưa được tạo rule trên toàn section 56.
- PC09: Q10 nêu `出行`, `出師`, `遣使`;
  Q11 có `行幸遣使(出行同/)` và `出師`.
  Chưa tự gộp phép của công vụ và chuyến đi.
- PC11: Q11 section 34 là `整容剃頭`,
  nhưng điều khoản nói `剃頭` và `整容` như hai đích.
  Không biến cả section thành một Kị hoặc Nên.

Ba khoản này có `chanRuntime:true` trong danh mục
`KHOAN_CAN_TACH_TAC_VU_Q10` cho tới khi mô hình sub-action
được source-lock, không có endpoint riêng.

## 3. Kiểm thử và giới hạn

8 synthetic tests mới kiểm:

- câu Hán nguyên của cả 5 khoản;
- PC07 chặn hai Nên sau Kị tế tự, PC10 chặn Nên khánh thưởng
  sau Kị yến hội;
- không tự chạy khi không có trigger, không hợp thức hóa
  fact chưa khóa;
- thiếu target, hoặc nguồn Kị đã được chú giải bỏ, không
  tạo kết quả giả;
- PC08/09/11 vẫn bị chặn vì thiếu sub-action;
- từ chối trigger lặp.

Bộ thử mới chỉ là **phép biến đổi phô chú** trên dữ liệu
tổng hợp, chưa là lịch ngày có oracle độc lập. Không thay
`evaluation.service.ts`, `date-selection.service.ts`,
source status hay API kết luận.

## 4. Tiếp nối

- Chuẩn hóa sub-action Q11 mục 34/56 và mối liên hệ với
  mục 19/22 theo đúng hai bản, rồi giải PC08/09/11.
- Q10 PC12–31: điều kiện, ngoại lệ, precedence và oracle.
- Chỉ sau khi full source-based resolver có independent
  date vectors mới kết nối daily annotation và chọn ngày.

Xem [Q10 priority PC02–06](d4-q10-priority-proof.md),
[Q10 clause registry](d1-q10-pho-chu-clause-matrix.md),
[Q11 73 sections](d1-q11-73-han-source-index.md).

## 5. PC07 source-day bridge (30/11/2026)

Module q10-pc07-q11-prayer-source-day.ts nhận **một** bundle Q10/Q11
từ cùng kernel và đối chiếu đúng nguồn:

- Hán Q10 WYG_010-74a, Việt Tập I p835/PDF842:
  凡天狗寅日忌祭祀不註宜求福祈嗣. Nguồn Kị Q11 §1 祭祀 (Việt p844,
  Hán WYG_011-6a) có **2 mệnh đề gốc** 天狗 và 寅日; đích
  §2 祈福 (16 Nghi/14 Kị + chú Q10 UNKNOWN) và §3 求嗣
  (12 Nghi/14 Kị), cùng Việt p844/Hán 6a–6b. Cạnh là **§1 → §2/§3**,
  không hoán đổi hướng hoặc dùng việc khác thay nguồn.
- Bảng Q4 **Thiên Cẩu 天狗** Việt Tập I p311 và Hán Q4 chỉ có một
  vị trí: **tháng 申/Thân, ngày 戌/Tuất**; mười một tháng còn lại
  không có vị trí này. Riêng 寅日 là Chi ngày Dần, không phải
  cách viết khác của Thiên Cẩu. Test **12 tháng × 60 Can Chi**
  chứng minh hai điều kiện nguồn độc lập; tại ngày giao tiết, Thiên
  Cẩu UNKNOWN cho _toàn bộ ngày dân sự_, còn Chi Dần vẫn đọc được.
- Câu Hán nối liền **天狗寅日** không có dấu phân tách điều kiện.
  Không được suy ra AND, OR hay một factor tổng hợp; câu không
  có **oracle ngữ pháp để lược Nên**. Trường trả về
  nguPhapKetHop=CHUA_KHOA_TO_HOP_THIEN_CAU_VA_NGAY_DAN,
  duocPhepBoChuNen=false, duocKetLuanNgay=false.
  Kị nguyên văn của Tế tự và các mục đích §2/§3 giữ nguyên.
- Kiểm chứng nguồn Q10 và chứng nhận nguyên văn cả ba mục Q11,
  kiểm **365 ngày thực năm 2026**, **12 Jie ×3 múi giờ IANA**,
  một lần tính thần sát/ngày, từ chối giả trang/nhan đề/mệnh đề,
  trạng thái true/false Thiên Cẩu hoặc quyền lược Nên giả. Một
  kiểm tra độc lập trong kiemTraTinhNhatQuanNguonQ10Q11 so sánh
  lại kết quả trên chính bundle nguồn, **không** tính lịch hai lần.
- Đây là chứng cứ ngày của hai toán hạng và quan hệ nguồn,
  KHÔNG phải phép ngoại lệ Phô chú PC07 đầy đủ. Tổng khoản Q10
  có quyền phô chú ngày thực vẫn **0/31**, không cấp quyền chọn ngày.

## 6. PC10 source-day (30/11/2026): 酉日 rõ ràng, chưa cho phép annotate

PC10 Hán Q10 WYG_010-74b và Việt Tập I p835/PDF842 ghi
**凡酉日忌宴㑹亦不註宜慶賜賞賀**: ngày **酉/Dậu** Kị Yến hội
và không ghi Nên cho Khánh thưởng. Khác PC07, nguồn PC10
**nêu rõ một Chi ngày**, không có chuỗi điều kiện dính liền.

- Q11 §16 **宴會(㑹親友同/)** Việt T1 p848/Hán WYG_011-10b,
  nguyên thư **18 Nghi/13 Kị**, mục Kị sau cùng **酉日**;
  Q11 §15 **慶賜賞賀** cùng trang Việt p848/Hán WYG_011-10a,
  **15 Nghi/12 Kị**. Chứng nhận từng mục giữ nguyên văn
  Việt–Hán, không coi ngày Dậu là một Kị của §15.
- q10-pc10-q11-banquet-awards-source-day.ts lấy **một**
  bundle chứng cứ ngày và chứng nhận đúng chiều nguồn
  **Kị §16 → không chú Nên §15**, kiểm token 酉日 đúng
  Chi ngày Dậu của kernel Q10. Ngày Dậu đọc được ngay cả
  trong **ngày giao tiết Jie**, không trộn ngày Dậu với
  trạng thái UNKNOWN của Kị khác theo tháng.
- Điều kiện nguồn đơn lẻ đã đọc được không đồng nghĩa
  toàn bộ Quyển 10 được phô chú: trả về
  tinhTrangPhoChu=CHUA_CO_TOAN_BO_ORACLE_Q10,
  duocPhepBoChuNen=false, duocKetLuanNgay=false.
  Không xóa bản nguyên Nên/Kị, không triển khai endpoint
  chỉnh lịch, và không tự tuyên bố “ngày tốt”.
- Test **12 tháng ×60 Can Chi**, **365 ngày 2026**,
  **12 Jie ×3 IANA**, chống giả trang Việt/Hán, sai
  nguồn §15/§16, sửa câu Kị 酉日, đảo trạng thái Dậu,
  và giả quyền lược Nên; xác nhận **một lượt tính thần
  sát/ngày** trong source-day kernel.
- Tổng Q10 **0/31 hợp đồng phô chú có đủ phép cân cát–hung**
  không đổi. Cần khóa toàn bộ ngoại lệ/cơ chế ưu tiên
  trước khi dùng thông tin PC10 để cho phép runtime lược Nên.
