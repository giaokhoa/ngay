# D4 — Q10 PC21: hai nguồn xây dựng gộp, 14 tên việc nhưng chỉ 13 mục Quyển 11

**Đối chiếu 30/11/2026 theo _Hiệp Kỷ Biện Phương Thư_.**

Nguồn Q10 **WYG_010-75b–76a**, Việt Tập I
**trang in 836**:

凡吉凶相抵不註忌修造動土豎柱上梁亦不註忌修宫室繕城郭築隄防修倉庫鼓鑄苫葢修置産室開渠穿井安碓磑補垣塞穴修飾垣牆平治道塗破屋壊垣如遇徳猶忌之日則仍註忌

Điều kiện **吉凶相抵** và **不註忌** phải
được chứng nhận bằng phép cân sau Q11;
mệnh đề **如遇徳猶忌之日則仍註忌**
là ngoại lệ **giữ Kị**. Hai việc nguồn
**修造動土** và **豎柱上梁** nằm
trong **một cụm Hán**; hiện không có
chứng cứ ngữ pháp để dùng AND/OR cho
cụm này nên không tự cấp quyền truyền
Kị từ một trong hai việc.

## Bảng ánh xạ nguyên thư

| Vai trò         | Chữ nguyên Q10 | Mục Q11                   | Hán WYG_011 | Việt T1 | Nghi/Kị gốc |
| --------------- | -------------- | ------------------------- | ----------- | ------- | ----------- |
| Nguồn           | 修造動土       | **§44** 興造動土(修造同/) | 18a         | 855     | 11/18       |
| Nguồn           | 豎柱上梁       | **§45** 豎柱上梁          | 18b         | 855     | 11/14       |
| Đích            | 修宫室         | **§41** 修宮室            | 17b         | 854     | 6/18        |
| Đích            | 繕城郭         | **§42** 繕城郭            | 17b         | 855     | 12/17       |
| Đích            | 築隄防         | **§43** 築隄防            | 18a         | 855     | 2/15        |
| Đích            | 修倉庫         | **§46** 修倉庫            | 19a         | 856     | 9/24        |
| Đích            | 鼓鑄           | **§47** 鼓鑄              | 19b         | 856     | 0/10        |
| Đích            | 苫葢           | **§48** 苫蓋              | 19b         | 856     | 0/2         |
| Đích            | 修置産室       | **§55** 修置産室          | 21b         | 858     | 1/21        |
| Đích việc con 1 | 開渠           | **§56** 開渠穿井          | 21b         | 858     | 1/14 chung  |
| Đích việc con 2 | 穿井           | **§56** 開渠穿井          | 21b         | 858     | 1/14 chung  |
| Đích            | 安碓磑         | **§57** 安碓磑            | 22a         | 859     | 2/11        |
| Đích            | 補垣塞穴       | **§58** 補垣塞穴          | 22a         | 859     | 2/12        |
| Đích            | 修飾垣牆       | **§60** 修飾垣墻          | 22b         | 859     | 1/11        |
| Đích            | 平治道塗       | **§61** 平治道塗          | 23a         | 859     | 1/5         |
| Đích            | 破屋壊垣       | **§62** 破屋壊垣          | 23a         | 860     | 1/10        |

**Mười bốn tên đích** Q10 ánh xạ đến
**mười ba heading Q11**; gồm **15
heading Q11 khác nhau** nếu tính thêm
hai nguồn §44 và §45. Không tạo việc
nguồn độc lập cho mỗi tên nhóm, và
không đếm §56 hai lần.

### Giữ khác hình chữ và phạm vi

- Q10 viết **修宫室** và **苫葢**, Q11
  viết **修宮室** và **苫蓋**; không
  làm giả mặt chữ để có “đúng tên” giả.
- Q10 **修飾垣牆** so với Hán Q11
  **修飾垣墻**; cùng mục §60. Bản Việt
  p859 thiếu một Nghi mà Hán ghi, không
  được gán nhầm provenance Việt.
- §44 **興造動土(修造同/)** có alias
  修造, không tạo mục thứ 74.
- §47/§48 **không có Nghi gốc Hán**
  (0/10 và 0/2); việc không có Nghi
  không đồng nghĩa Kị có thể xóa.
- §56 có hai câu Kị **có phạm vi**
  壬日止忌開渠 và 卯日止忌穿井,
  chỉ riêng từng việc con, không tự
  lược Kị của cả mục.
- §58 có câu 止忌補垣 riêng việc
  bổ tường; không là Kị nguồn thứ 13.
  Trong 12/15 heading khác nhau,
  điều kiện **土王用事後** (sau
  Thổ Vượng) chưa có oracle, vẫn
  UNKNOWN cả khi cờ Q1 DURING biết được.

## Phép thử và cổng chưa đạt

Module q10-pc21-construction-source-day.ts
kiểm toàn nguyên văn PC21, đúng thứ tự
14 từ Q10, đúng hai nguồn và 13 đích,
cùng **15 chứng thư Q11 nguyên Hán/Việt**
trong **một kernel chứng cứ ngày**.
Không tính thần sát lần hai, không tạo
mười bốn evaluator.

Bài thử: **12 tháng×60 Can Chi**
cho §44/45/56/58, **365 ngày thực 2026**,
**12 Jie×3 múi giờ IANA**, giả trang,
đảo tên con, sai ngữ pháp chỉ Kị, giả
Nghi cho §47/48, giả “sau Thổ Vượng”,
đảo glyph và giả quyền xóa Kị. Kết quả
luôn tienDeCanBang=CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10,
ngoaiLeDucVanKy=CHUA_CO_ORACLE_DUC_VAN_KY,
duocPhepBoChuKy=false và duocKetLuanNgay=false.
Không thay 765 rule production; Quyển 10
vẫn **0/31** hợp đồng cân cuối.
