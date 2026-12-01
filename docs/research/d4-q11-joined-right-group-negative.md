# D4 / PC01 — Phủ định có điều kiện nhóm B của hai Nghi ghép Q11 §§9/46

**Đối chiếu trực tiếp 01/12/2026, Hán–Việt một kernel.** Phép đọc nguồn `又 A 與 B 併者` vẫn giữ **một** mệnh đề ghép Nghi nguyên bản, **không** tự xác nhận thứ tự AND/OR giữa các thành phần trong một nhóm. Đợt này chỉ chứng minh **cả nhóm B vắng mặt hoàn toàn** ⇒ câu ghép không thể áp dụng; tuyệt đối **không** chứng minh dương tính một ngày Nên.

## Chứng thư sách đã mở đúng trang

- **Q11 §9 詔命公卿招賢**, Việt canonical Tập I **trang in 846/PDF 853**: “Lại Nguyệt ân, Tứ tướng, Thời đức, Cát kỳ, Thiên hỷ gộp với Dịch mã, Thiên mã”. Hán pin `KR3g0051_011.txt` SHA256 `b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be`, **WYG_011-8a**: `又月恩四相時徳吉期天喜與驛馬天馬併者`. Nhóm B **`驛馬天馬`** có đúng hai tên khác nhau.
- **Q11 §46 修倉庫**, Việt Tập I **trang in 856/PDF 863**: “Lại ngày Thu, Mẫu thương, Lục hợp, Ngũ phú, Thiên thương gộp với Nguyệt đức, Tứ tướng, Thời đức, ngày Khai”. Hán **WYG_011-19a**: `又收日母倉六合五富天倉與月徳四相時徳開日併者`. Nhóm B **`月徳四相時徳開日`** có đúng bốn thành phần.
- **Q6 驛馬 / Thiên Hậu** Việt Tập I in **481/PDF 488**, Hán **WYG_006-8b** (bắt đầu ở Thân, nghịch tứ Mạnh), và **Q6 天馬** Việt Tập I in **532/PDF 539**, Hán **WYG_006-51b** (bắt đầu ở Ngọ, thuận sáu dương). Đã mở lại **hai biểu vòng in** và đối chiếu dòng chú giải: **không đánh đồng Dịch Mã và Thiên Mã**. Ở tháng Hợi hai Chi ngày tương ứng **Tị** và **Tý**, khác ngày Mùi của mẫu 29/11.
- Nhóm B §46 dùng **Nguyệt Đức, Tứ Tướng, Thời Đức của Q5** từ `chungNhanDungYeuToNguon` với các phương pháp Q5 đã được source-oracle ở registry, và **Trực Khai Q4** có phép xoay 12 Trực theo tháng tiết khí. Đợt này không kiểm lại từng trang bảng Q5 riêng, không ghi rằng đã độc lập chứng toàn bộ Q5 trong một trang §46.

## Hai điều kiện phủ định không thể lẫn thành phép phát Nghi

| Mục     | Toán hạng cần đã chứng độc lập                                         | Khi nào cả Nghi gốc **FALSE**                                                        | Khi nào vẫn **UNKNOWN**                                               |
| ------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| **§9**  | Q6 Dịch Mã và Thiên Mã đều ở hai Chi ngày xác định theo tháng tiết khí | **Cả hai** đều chắc chắn không có vào ngày (và tháng tiết khí ổn định cho toàn ngày) | Có ít nhất một Mã, hoặc tháng đổi Jie trong ngày, hoặc thiếu ngữ cảnh |
| **§46** | Q5 Nguyệt Đức + Tứ Tướng + Thời Đức, Q4 Trực Khai                      | **Cả bốn** đều chắc chắn không có (tháng ổn định, không Trực Khai)                   | Có ít nhất một thành phần, thiếu nguồn, hoặc tháng đổi Jie            |

**Không trường hợp nào được trả `KHOP_DIEU_KIEN`.** Không đủ phép chứng dương tính do câu gốc không xác định toán tử nội nhóm; nhóm trước A của §46 còn **Mẫu Thương `土王後`** chưa rõ ngày, nhóm A §9 còn năm yếu tố riêng. Dù cả Nghi ghép §46 bị phủ định, mục §46 vẫn **chưa đủ nguồn cả ngày** vì một **Kị tách biệt** `土王用事後` còn UNKNOWN.

## Triển khai không thêm evaluator

Trong đúng `q11-original-section-closure.ts`, chỉ hai leaf gốc `Q11:SECTION_09:JOINED_YI` và `Q11:SECTION_46:CONJUNCTIVE_YI` có phép nguồn đặc biệt, sau khi **kiểm chính xác** văn bản Hán, hai nhóm B, hai nhóm A và ID mệnh đề. Mỗi thành viên nhóm B được đọc từ **factor pass chung đã tính** hoặc **Trực Q4 đã tính**. Cổng nguồn Q10/Q11 tái chứng cùng câu gốc; không sửa chính `q11-compound-source-proposition.ts` vì AST ngữ pháp **vẫn UNKNOWN**, không nhầm AST với kết quả mệnh đề trong một ngày.

Mã `q11-joined-right-group-negative.spec.ts` có các fixture độc lập **12 tháng ×60 Can Chi** dựa trên hai bảng ngựa Q6 đã đọc, kiểm Q5/Q4 bằng factor method đã có oracle riêng, **365 ngày 2026**, **36 Jie / 3 múi giờ**, **29 ngày tra cứu hai chiều** một factor pass/ngày; chống giả sửa FALSE thành TRUE/UNKNOWN hoặc giả `duocKetLuanNgay`. Các test cũ §9/46 giữ **UNKNOWN hoặc FALSE** đúng bản chất và cấm Nghi TRUE. Không thêm vertical, API, phép chọn giờ, hay ngày được đề nghị.

## Sổ PC01 trên ngày thực mẫu

**2026-11-29, Asia/Ho_Chi_Minh:** §9 Nghi nhóm B Q6 **FALSE** nên cả §9 có đủ kết quả nguồn; §46 Nghi nhóm B Q5/Q4 **FALSE** nhưng Kị `土王用事後` vẫn UNKNOWN. Chuyển:

- **46/73 → 47/73** mục Q11 có đủ kết quả điều kiện nguồn, **không phải 47 ngày được phép chọn**.
- **11 nhóm/32 lá → 9 nhóm/30 lá** còn `CHUA_DU_CHUNG_CU` (hai mệnh đề Nghi ghép đã phủ định). Đây là **snapshot đúng một ngày**, không phải trạng thái chung mọi ngày.
- **Q10 còn 0/31** khoản có oracle cân cát–hung và ngoại lệ toàn ngày; tất cả `duocKetLuanNgay=false`. Các nhóm chặn khác gồm **15 `土王用事後`**, **4 `母倉`**, **兵福/兵寶**, §2, §8, **伏社**, **朔弦望**, **血忌**. D4/D5 **PARTIAL**.

**Phép toán chứng nguồn âm tính không đồng nghĩa với ngày Kị.** Không mở đề nghị ngày/giờ tốt khi thiếu Q10 full-day oracle.
