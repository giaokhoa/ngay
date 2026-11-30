# D4 — Q10 PC22: Sáu liên thông thương mại theo ngày, không lẫn PC23 bị lược

**Nguồn trực tiếp:** Quyển 10, Điều lệ Phô chú, **Hán WYG_010-76a**,
Việt Tập I **trang in 837**, nguyên văn
凡吉凶相抵不註忌開市亦不註忌立劵交易納財不註忌納財亦不註忌開市立劵交易不註忌立劵交易亦不註忌開市納財.

PC22 nêu **ba nguồn**, mỗi nguồn truyền đến **hai đích**:
Khai thị (§51) → Lập khế ước giao dịch (§52) và Nạp tài (§53);
§52 → §51 và §53; §53 → §51 và §52. Cả sáu hướng dùng
điều kiện cát–hung cân **không chú Kị** (CAT_HUNG_CAN_BANG_KHONG_CHU_KY);
đây chưa phải quyền kết luận thời điểm tốt để kinh doanh.

## Ba bản chứng nhận gốc Quyển 11

- **§51 開市**: Hán WYG_011-20a, Việt T1 p857,
  **6 Nghi / 19 Kị nguyên tố**.
- **§52 立劵交易**: Hán 20b, Việt p857,
  **7 Nghi / 19 Kị**. Không biến 立劵 thành việc con
  tách rời hoặc đồng nhất với §51.
- **§53 納財**: Hán 20b, Việt p857,
  **12 Nghi / 16 Kị**. Nghi 母倉 Q5 có phần
  土王後 cần phép đọc nguồn ngày thực chưa đủ;
  điều kiện này tiếp tục UNKNOWN.

**PC23 Q10 là khoản hoàn toàn khác**:
凡吉凶相抵不註忌開市立劵交易亦不註忌開倉庫出貨財如遇專忌之日則仍註忌
(Hán WYG_010-76a); **bản Việt T1 p837 lược khoản này**,
dù có các khoản kề bên. PC23 bị gắn
BI_CHAN_NGUON và KHÔNG được kế thừa chứng cứ
hay tư cách chú giải của PC22; PC22 chỉ có sáu hướng,
không mở thêm liên hệ kho hàng hay xuất hàng.

Module q10-pc22-commercial-source-day.ts kiểm ba chứng nhận
toàn văn Việt–Hán và sáu cạnh nguyên thư, sau đó
trích token Nghi/Kị cùng các trạng thái chứng ngày
từ **một kernel Q10/Q11**, không tính thần sát lại.
Các yếu tố theo tháng vẫn có thể UNKNOWN tại Jie;
không dùng sự thiếu bằng chứng để suy thành Kị không phạm.

Bộ kiểm thử chạy **12 tháng ×60 Can Chi**, **365 ngày
dân sự 2026**, **12 Jie ×3 múi giờ IANA**, chống giả
trang, token Hán, thứ tự liên kết, nguồn PC23, và giả
trạng thái cát/hung đã cân. Kết quả luôn
nguCanCuCanBang=CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10,
duocPhepBoChuKy=false và duocKetLuanNgay=false.
Không thêm production rule; **Q10 vẫn 0/31**
hợp đồng cuối về cân và ngoại lệ.
