# D4 — Q10 PC02/PC03: gộp ghi Nên theo thứ tự ưu tiên, chưa được lược Nên nguyên thư

**Nguồn Quyển 10, Hán WYG_010-73b, Việt Tập I trang in 835.**

- **PC02:** 凡宜宣政事布政事之日止註宜宣政事.
  Khi đã chứng nhận **cả hai Nghi sau phép cân Phô chú**
  mới được giữ 宣政事 (§12) mà không ghi thêm
  布政事 (§13). Không có phép cho rằng một Nghi gốc
  của Q11 còn là Nghi cuối của Q10.
- **PC03:** 凡宜營建宫室修宫室之日止註宜營建宫室.
  Khi đã có cả hai Nghi chú sau cân, chỉ giữ
  營建宮室 (§40), không thêm 修宮室 (§41).
  Nguyên văn Quyển 10 dùng 宫, còn nhan đề Q11
  dùng 宮; giữ cả hai hình chữ theo nguồn tương ứng.

## Bốn chứng nhận Q11

| Mục Q11      | Hán WYG_011 | Việt T1 | Nghi gốc | Kị gốc | Phần chưa đủ                                           |
| ------------ | ----------- | ------- | -------: | -----: | ------------------------------------------------------ |
| §12 宣政事   | 9a          | 847     |        9 |     11 | Mệnh đề tổ hợp 又天恩與驛馬天馬建日併者                |
| §13 布政事   | 9b          | 847     |        1 |     10 | Nghi 天恩 theo bảng 15 Can Chi; không đủ quyết phô chú |
| §40 營建宮室 | 17a         | 854     |        6 |     18 | Kị 土王用事後                                          |
| §41 修宮室   | 17b         | 854     |        6 |     18 | Kị 土王用事後                                          |

§12 là **9 mệnh đề Nghi** gồm một mệnh đề
tổ hợp cần giữ UNKNOWN, không tự suy AND/OR.
Ở §40/§41, 土王用事後 là **sau Thổ Vượng**;
không áp cờ Q1 DURING thành câu trả lời.
§13 Nghi Thiên Ân có bảng ngày nguồn, nhưng một
token được đọc được chưa chứng minh hai Nghi
**đã được chú cuối sau cân**.

Module q10-pc02-pc03-priority-source-day.ts đọc
bốn chứng nhận Hán/Việt trên **một kernel chứng
cứ ngày** và đối chiếu chính xác hai hướng với
shadow gộp Nghi hiện có. Cổng khước từ giả trang,
nhan đề, token Nghi/Kị, đảo hướng hoặc cấp quyền
lược Nghi giả. Chứng từ chỉ là source-only:
coDuHaiNghiSauCan=CHUA_CO_ORACLE_Q10_CHU_NEN_SAU_CAN,
duocPhepBoChuNen=false, duocKetLuanNgay=false.

Kiểm thử **12 tháng ×60 Can Chi**, **365 ngày thực 2026**,
**12 Jie ×3 múi giờ IANA**, kiểm một lần tính
yếu tố/ngày. Không sửa 765 production rule hoặc
cho phép chọn ngày; **Q10 vẫn 0/31** hợp đồng
đã có phép cân cát–hung/ngoại lệ đầy đủ.
