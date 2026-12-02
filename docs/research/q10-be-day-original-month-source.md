# Q10 閉日 (Bế nhật) — 12 tháng và Huyết Chi châm cứu

02/12/2026. Đây là phép luận nguyên thư theo ngày thật và công việc Q11, không phải kết luận chọn ngày.

## Hai chứng bản đã mở trực tiếp

- **Việt Tập I in trang 797–798/PDF 804–805**: trang 797 ghi “Ngày Bế – Huyết Chi”, danh mục Kị Bế, “Huyết Chi, chuyên kị châm cứu”; Tý/Ngọ/Mão/Dậu theo Vương nhật, Thìn/Tuất/Sửu/Mùi theo Quan trực và Thiên Lại cùng Đức, Dần/Thân/Tị/Hợi theo Nguyệt Sát.
- **Hán Q10 WYG_010-37a..38a**, SHA 48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5: 閉日(血支/), 又為血支專忌針刺, 子午夘酉月值王日, 辰戌丑未月值官日天吏與天德月德天德合月德合天赦天願併 ... 不與德合赦願併如常例, 寅申巳亥月值月煞從月煞論.

## Phép thực thi nguồn

Module apps/api/src/evaluation/q10-be-day-original-priority.ts chạy trong cùng q10-six-grade-conditional-day.ts, không tính lại lịch/thần sát.

| Tháng tiết đúng Trực Bế | Điều kiện nguồn                                                    |
| ----------------------- | ------------------------------------------------------------------ |
| Tý, Ngọ, Mão, Dậu       | 王日 / Vương nhật; Đức chưa đủ để quyết Nên/Kị                     |
| Thìn, Tuất, Sửu, Mùi    | 官日天吏 / Quan nhật–Thiên Lại; Đức/Hợp/Xá/Nguyện phải chứng riêng |
| Dần, Thân, Tị, Hợi      | 月煞 / Nguyệt Sát; xét đúng lá Kị Q11 của công việc                |

Ngày giao tiết chuyển tháng giữ **chưa xác định trọn ngày**. Nếu mục Q11 không có lá Kị 月煞, không tự tạo Kị mới.

**Chuyên Kị đúng việc:** Q11 §38 Châm thích / 針刺 ghi **忌血支血忌**. Huyết Chi (血支) gắn Q4 Trực Bế, khác Huyết Kị (血忌) và đã có chứng thư ngày độc lập. Trực Bế ổn định, lá Huyết Chi §38 khớp thì Q10 **không cho phép sáu bậc chung xóa Kị châm cứu**. Không đổi Huyết Kị, không làm cả ngày thành “xấu”, không gán sang §51 Khai thị.

**17/03/2026**: tháng tiết Mão, Trực Bế, Q11 §38 **Huyết Chi khớp** nhưng **Huyết Kị không khớp**. Đây là phản chứng hai nhân tố không được nhập nhằng.

Kiểm 731 ngày thật 2026/2028 đủ 12 tháng, 36 giao tiết ba múi giờ, bản Hán SHA ghim, Q11 Nguyệt Sát và Huyết Chi theo việc, chống giả source. API ngày/khoảng/trang và J2/J4 cùng một chứng thư.

**Chưa hoàn tất:** nguyên thư Đức cho Vương/Quan nhật theo việc, phân bậc thực cả ngày, 31 khoản Q10 và nhiều điều kiện Q11 UNKNOWN. Không kết luận chọn ngày/giờ.

## Smoke HTTP thực tế trên bản API build

Ba ngày **04/03, 17/03, 29/03/2026**: cùng ngày, Q11 §38 Châm cứu có lá **血支 khớp** và cổng sáu bậc **0 nhánh giả định** vì Kị chuyên biệt; còn Q11 §51 Khai thị **không** có 血支, vẫn có **12 nhánh giả định** mà không chọn bậc thật. **17/03 và 29/03** đặc biệt có **血忌 không khớp**, cho thấy không hề gộp hai nhân tố. Cả ba API một ngày/khoảng/phân trang đều trả cùng chứng thư Q10/Q11, không công bố ngày được chọn hay quyền xếp hạng.
