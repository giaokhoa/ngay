# D4 — Một pipeline phô chú Q10 ở chế độ shadow (chưa là kết luận ngày)

**Trạng thái:** đã có pipeline chung cho một tập điều khoản Q10 có nguồn + test liên kết. **Chưa nối production.**

## 1. Hợp nhất đúng hai cách dùng Q11

Bản Việt Tập I trang in **835–837** (Điều lệ Phô chú), Q11
trang in **839** (Dụng sự), Hán pinned Q10 `鋪註條例`
`WYG_010-73b..76b` xác lập:

- Trước hết xét `宜/忌` theo việc rồi cân cát/hung; kết quả
  phô chú là **việc gì được ghi vào lịch**.
- Không đồng nhất kết luận “không chú Kị” với “việc được làm”.
- Các clause liên thông PC12/19/22/24/25 được áp lên
  quyết định phô chú đã cân, không được làm thay việc
  tra nguồn và ưu tiên chung.
- `CAT_HUNG_CAN_BANG_CO_NEN` khi an táng/khải toản
  (PC25) **khác** `CAT_HUNG_CAN_BANG_KHONG_CHU`
  (PC05). Không xóa Nên ở cả hai tình huống.

## 2. Kernel thử chung

`apps/api/src/evaluation/q10-annotation-unified-shadow.ts`:

[Bundle dùng một lần tính factor ngày cho Q10/Q11](d4-q10-q11-one-day-source-bundle.md) chỉ cung cấp raw witness/conditions, không tạo verdict. Đầu vào raw Q11 phải có nguồn độc lập, [chỉ mục source-positive chung 73 mục](d4-q11-one-book-index.md) để tra cả hai chiều; nguồn Kị [Q4/Q6 theo tiết khí](d4-q11-month-factor-witness.md) cũng không được tự đẩy vào phép cân khi chưa đủ context theo sách. **không** lấy từ coNen/coKy đã qua xung đột Q10. Xem [positive witness Q11 từng rule, chưa đủ để cấp DuKienPhoChuQ10](d4-q11-native-positive-witness.md).

Mọi chứng cứ phụ thuộc ngày/thần sát được truyền bằng **một đối tượng `NguCanPhoChuQ10` có kiểu**, không mở rộng danh sách đối số theo từng khoản. Xem [hợp đồng context chung](d4-q10-single-context-contract.md).

1. Nhận tập `DuKienPhoChuQ10[]` có source-section IDs
   `Q11:SECTION_XX`, kết quả cân và các trigger
   _được khai đã khóa_. Không nhận điểm số UI hoặc
   sự đếm tổng 38 vertical.
2. Gọi **một** phép nền `thuPhoChuNenKyQ10`:
   PC02–07/10/13 có phạm vi, ưu tiên PC04–06; PC14 chỉ
   biên dịch giao hai Kị §8/§10, **không suy OR**.
   PC08/09/11 vẫn chặn đợi phân tách việc con.
3. Chuyển **11 Q11 source sections** đã có crosswalk
   sang cùng `Q11:canonicalId` bằng khóa
   `maVerticalHienTai`. Validator 73 sections chạy trước.
   Không tạo hoạt động mới do alias Hán.
4. Gọi `thuPhoChuLienThongQ10` (PC12/19/22/24/25)
   trên các trạng thái đã cân; việc nào không xuất hiện
   trong input thì không tự sinh.
5. PC17/PC20 chạy trên các source section Q11 **không bắt buộc có vertical**:
   Kết hôn nhân → bốn nghi lễ liên quan, Giải trừ → hai việc chỉnh dung.
   Chỉ lược `chuKy` khi nguồn cân bằng không Kị; Đức vẫn Kị thì giữ.
6. PC15 có [bộ dựng chứng cứ Vãng vong Q6 theo ngày thực](d4-q10-pc15-real-day-evidence.md)
   qua cùng context Q10; PC16 nhận [chứng cứ Nguyệt yếm từ Q4 ngày thực](d4-q10-pc16-real-day-evidence.md)
   gồm ba trạng thái UNKNOWN/VERIFIED_NO/VERIFIED_YES để chặn chú Nên
   ở bốn nhóm công vụ và đổi chữ **Tuyên** thành **Bố** nếu đủ Nên.
   Cả hai là projection chú lịch, không tạo Nên gốc.
7. Chứng cứ PC27 từ ngày dân sự dùng cùng \`TinhLichService\`
   và kiểm ngày giao tiết đổi Chi tháng trước khi gắn trạng thái
   Khai/không Khai; xem [adapter ngày thực](d4-q10-pc27-real-day-evidence.md).
   PC27 hạn chế chú Nên Phá thổ/An táng/Khải toản khi ngày Khai
   đã xác minh; **không xóa Kị** vì ngoại lệ 遇忌 chưa được khóa.
8. PC28 khi **toàn bộ tổ hợp** Tứ kị/Tứ cùng gặp Minh phệ/đối
   đã có proof mới không chú Nên Phá thổ/Khải toản; vế giới hạn Kị An táng
   vẫn còn thiếu oracle. PC27 và PC28 giữ dấu nguồn riêng.
9. Chỉ trả `chuKy`/phô chú được sửa vào source-section
   record; `coNenGoc`, `coKyGoc`, `daKhoaNguon`,
   `phepCan` giữ nguyên. Tách dấu vết **nền, canonical-use,
   source-section**, điều kiện Nguyệt yếm và phép đổi nhãn để tránh nhập nhằng ID.
10. `giuKyChuyenBiet` hiện được nối **chỉ từ 遇德猶忌**.
    “Theo Kị không theo Nên” thông thường không tự
    coi là một Kị chuyên biệt bất khả vượt; PC23 `專忌`
    còn cần phép xác minh độc lập.

## 3. Đã kiểm (synthetic, không phải date oracle)

- PC05 → PC22: Khai thị cân bằng không chú Kị có thể
  làm Giao dịch/Nạp tài không chú Kị, **không xóa Kị gốc**.
- PC19: Dời nhà → An giường, nhưng target có
  `遇德猶忌` thì Kị vẫn giữ.
- PC24: Mục dưỡng → Nạp súc, chỉ target Kị cần chú
  có thể được thay đổi.
- PC25: An táng cân bằng **có Nên** không bị PC05 xóa;
  Khải toản có thể lược chú Kị trong điều kiện cho phép.
- PC07: Kị Tế tự → không ghi Nên Cầu phúc/Cầu tự chỉ
  khi source trigger có chứng cứ.
- Thiếu source, thiếu target, đổi thứ tự input, bất biến raw facts,
  không trả `xepLoai` hoặc `khaNangTuyenChon`.

8 test tích hợp mới, cùng tests của từng operator. Đây là
các dữ liệu tổng hợp **được cố tình đưa vào** để kiểm
cách biến đổi, không được dùng như ví dụ ngày thật từ sách.

## 4. Vì sao chưa bật cho người dùng

- Chưa có phép source-lock Q10 cả **31 khoản** và quan hệ
  với Q11 đủ mọi việc/thời điểm.
- Chưa có independent **date + factor + timezone** oracle;
  mọi cờ `daKhoaNguon`/trigger trong test hiện là fixture.
- Chưa có đầy đủ Q10 PC08/09/11 sub-action,
  PC18 hôn sự, PC21 tu tạo, PC23 chuyên Kị,
  PC26–31 điều khoản giới hạn.
- Chưa qua cùng ngày/việc/context/revision parity giữa
  **lịch ngày** và **chọn ngày**.
- Chưa thay `date-selection.service.ts`,
  `evaluation.service.ts`, không đổi xếp hạng cũ.

**Kết quả hiện có là một kernel thử tích hợp duy nhất theo sách,
không phải hệ thống chọn ngày hoàn chỉnh.**

Xem [PC02–06 priority](d4-q10-priority-proof.md),
[PC07–11 suppressions](d4-q10-conditional-no-nen.md),
[PC19/22/24/25 relation proof](d4-q10-annotation-relation-proof.md),
[Q11 73 nguồn](d1-q11-73-han-source-index.md).
