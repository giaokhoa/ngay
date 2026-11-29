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
