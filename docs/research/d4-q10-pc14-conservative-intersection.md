# D4 Q10 khoản 14 — chỉ biên dịch **giao hai Kị đã khóa**, không phỏng đoán phép “hoặc”

**Trạng thái:** subset ngữ nghĩa có nguồn cho shadow pipeline; **không phải giải đầy đủ khoản 14**.

## 1. Nguồn Việt–Hán

- **Việt Tập I, trang in 836** (PDF trang 843), Điều lệ phụ chú:
  khi Kị thi ân phong chức/cử người chính trực/nhận tước phong,
  cũng không chú Nên ra lệnh cho công khanh, chiêu hiền.
- **Hán Q10** pinned `KR3g0051_010.txt`, `WYG_010-74b`:
  `凡忌施恩封拜舉正直襲爵受封亦不註宜詔命公卿招賢`.
- **Hán Q11**: `SECTION_08` là
  `施恩封拜(襲爵受封同/)`, `SECTION_10` là `舉正直`;
  đích `SECTION_09` là `詔命公卿招賢`. Do đó
  `襲爵受封` là **alias sách đã gộp trong §8**,
  không phải Dụng sự thứ 74.

## 2. Cổng thận trọng thay vì tự đoán OR/AND

Câu Q10 liệt kê nhiều mục Kị nhưng không tường minh
cho phép chuyển chúng thành phép `OR` hoặc `AND`
máy tính khi thiếu bằng chứng thấu đáo các ngữ cảnh.

Để không gán nhầm điều kiện, `TO_HOP_KY_THAN_TRONG_PC14`
trong **cùng** `q10-annotation-priority-proof.ts` chỉ
xử lý **tập con chắc chắn hơn**:

1. §8 và §10 **đều có Kị gốc và còn ghi Kị**, cả hai đã
   source-lock và qua bước cát hung/ưu tiên; §9 có Nên
   nguồn và còn ghi Nên.
2. Chỉ trong tình huống giao của **hai Kị** này, không
   chú Nên §9, nhưng vẫn giữ `coNenGoc`, `coKyGoc`.
3. **Chỉ §8 hoặc chỉ §10 có Kị**: không suy phép OR,
   **không lược Nên** của §9; trace
   `KHONG_DU_DIEU_KIEN`.
4. Nguồn thiếu, chưa khóa, không có target: **không sửa**
   và ghi `CHUA_KHOA_NGU_CAN`; không tự tạo các sự kiện.
   Không có §8 lẫn §10: không kích hoạt PC14.
5. Không tự đảo quy tắc PC13; riêng PC13 vẫn là
   nguồn §9 Kị → không chú Nên §8/§10.

**Quan trọng:** Chỉ vì có test chứng minh tập con này
**không được coi toàn bộ Q10 khoản 14 đã có oracle**.
Nguồn chưa giải dứt điểm điều kiện cho _một_ Kị đơn lẻ;
không bật kết luận sản xuất cho ngày thực tế.

## 3. Kiểm thử và ranh giới

Sáu synthetic tests kiểm Hán văn trực tiếp, raw heading,
Kị cả hai, Kị từng bên, Kị gốc đã được PC04 lược,
thiếu nguồn, đổi thứ tự input và bất biến dữ kiện;
hợp nhất qua `thuKernelPhoChuQ10Shadow` chứ không
lập evaluator/endpoint mới.

Phần PC14 còn chưa biết rõ điều kiện một Kị,
các clause Q10 18/21/23/26–31, và oracle
độc lập ngày/thần sát. Vẫn `SHADOW` và không
đổi API `/calendar` hay `/date-selection`.

Xem [nghiên cứu PC13](d4-q10-pc13-taboo-source.md),
[mục nguồn Q11](d1-q11-73-han-source-index.md),
[ngữ cảnh chứng cứ chung](d4-q10-single-context-contract.md).

## 4. Chứng cứ ngày thực không cấp phép lược Nên (30/11/2026)

Kernel D4 xuất ba mục Q11 §8, §9, §10 với
13–14–13 mệnh đề Kị gốc theo ngày. Chứng này
không gắn trạng thái cân cát–hung vào Kị;
không thay điều kiện **giao hai Kị đã được phép
chú** của shadow. Alias 襲爵受封 chỉ nằm §8.
Tất cả ngày thực gồm giao tiết vẫn
duocPhepBoChuNen=false, duocKetLuanNgay=false.
Xem [PC13 source-day bridge](d4-q10-pc13-taboo-source.md).
