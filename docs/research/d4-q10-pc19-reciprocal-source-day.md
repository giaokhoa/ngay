# D4 — Q10 PC19 Di chuyển ↔ An giường: hai chiều nguồn, KHÔNG chọn ngày

**Đối chiếu 30/11/2026, chỉ từ Hiệp Kỷ Biện Phương Thư.**

- **Hán Quyển 10 WYG_010-75b**, Việt Tập I trang in **836**, PDF843:
  凡吉凶相抵不註忌般移亦不註忌安牀不註忌安牀亦不註忌般移如遇徳猶忌之日則仍註忌.
  Nguồn xác nhận **hai hướng**, không phải một chiều: 般移 → 安牀 và
  安牀 → 般移. Mỗi hướng chỉ nói về việc **không chú Kị sau khi
  cát/hung đã cân**; không hề nói cả hai việc luôn tốt cùng ngày.
- **Quyển 11 §29 般移(移徙同/)**: Hán WYG_011-14b,
  Việt T1 p852/PDF859, **14 Nghi/15 Kị gốc**. 移徙 là alias,
  không phải một việc Q11 thứ 74. Trong nguyên văn Nghi,
  **驛馬/Dịch Mã và 天馬/Thiên Mã** là hai yếu tố riêng,
  không dùng ngày Dịch Mã thay ngày Thiên Mã.
- **Quyển 11 §31 安牀**: Hán WYG_011-15a, Việt T1
  p852/PDF859, **1 Nghi (危日)/14 Kị**, Kị cuối
  **申日/ngày Thân**, có thể chứng đúng/sai ngay cả vào
  ngày giao tiết, trong khi các Kị theo tháng vẫn UNKNOWN.

Module q10-pc19-relocation-bed-source-day.ts đọc **một
bundle nguồn Q10/Q11** với hai hướng chính xác, Hán–Việt
của hai mục và kết quả **ngày Thân** độc lập.
Kiểm lại cả ngoại lệ **gặp Đức vẫn Kị** trong quan hệ
source-only. Thiếu Q10 吉凶相抵 (cân cát/hung)
và phép xét Đức vẫn Kị nên kết quả luôn
canBangCatHung=CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10,
ducVanKy=CHUA_CO_ORACLE_DUC_VAN_KY,
duocPhepBoChuKy=false, duocKetLuanNgay=false.

Bộ kiểm thử bao gồm **12 tháng ×60 Can Chi** chứng
Dịch Mã khác Thiên Mã và Kị ngày Thân, **365 ngày thực
2026**, **12 Jie ×3 múi giờ IANA**, chống giả trang
Việt/Hán, alias, mã sao, ngày Thân, thiếu nguyên Kị,
hoặc lệnh bỏ Kị giả. **Chỉ một lượt tính thần sát/ngày**.
Không thay 765 production rule hay mở endpoint chọn ngày.
Q10 vẫn **0/31** khoản đã có đủ oracle cuối.
