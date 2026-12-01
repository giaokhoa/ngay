# D4 / PC01 — Q5 母倉: chỉ loại trừ Nghi nguồn Q11 khi Chi ngày nằm ngoài **cả hai** tập gốc

**Đối chiếu nguồn trực tiếp ngày 01/12/2026, kết quả âm tính theo điều kiện cần.** Không có oracle xác nhận Ngày Mẫu Thương, không đổi các phép tính legacy, không chọn ngày/giờ tốt hoặc xác định Nên/Kị toàn ngày. Quyển 10 vẫn **0/31** khoản có cân cát–hung và ngoại lệ đầy đủ.

## Nguyên văn song bản và quy tắc KHÔNG được hòa giải

- **Việt Tập I, Quyển 5, in trang 415–416, PDF p422–423**, mục **MẪU THƯƠNG** đã mở lại hai **ảnh trang PDF thực**: Xuân **Hợi/Tý**; Hạ **Dần/Mão**; Thu **Thìn/Tuất/Sửu/Mùi**; Đông **Thân/Dậu**; **“Sau Thổ vượng là Tị Ngọ”**. Đoạn Thiên bảo lịch nói khi gặp “sau Thổ vượng” thì lấy Tị, Ngọ. Không biến chữ “sau” thành toàn kỳ 18 ngày trước bốn Lập của Quyển 1.
- **Hán gốc đã pin Quyển 5** `KR3g0051_005.txt`, revision `8b5522eb0299afbd575f1cb556e972c71c40c42a`, SHA256 `93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4`, **WYG_005-26b..27a**: `天寳歴曰母倉者五行當王所生者為母倉如遇土王後則以巳午為之`; `歴例曰春亥子夏寅卯秋辰戌丑未冬申酉土王後巳午`. Không điều chỉnh `巳午` theo variant `己午` ở bản chép/Quyển khác.
- **Q11 nguyên thư §§53 納財, 68, 69 牧養, 70 納畜** có một mệnh đề Nên gốc **`母倉`** mỗi mục, ngoài các Nên/Kị riêng khác. Đây là bốn **leaf nguyên bản**, không phải bốn oracle chọn ngày hay bốn vertical tính thần sát độc lập.

## Lập luận điều kiện cần và bảng phép đọc

Hai danh sách Q5 là **bao phủ mọi khả năng** tên `母倉` trong lời giải gốc: một tập theo mùa và tập thay thế `巳午` khi gặp `土王後`. Lịch ngày có thể chưa chứng rõ khi nào một tập thay cho tập kia, nhưng nếu **Chi ngày không thuộc tập nào**, thì **bất kể** lời giải chữ `後` thế nào, ngày đó không thể có `母倉`.

| Mùa nguồn Q5 | Chi theo mùa         | Tập thay thế `土王後` | Điều kiện để được phủ định                    |
| ------------ | -------------------- | --------------------- | --------------------------------------------- |
| Xuân         | Hợi, Tý              | Tị, Ngọ               | Chi không thuộc Hợi/Tý và không thuộc Tị/Ngọ  |
| Hạ           | Dần, Mão             | Tị, Ngọ               | Chi không thuộc Dần/Mão và không thuộc Tị/Ngọ |
| Thu          | Thìn, Tuất, Sửu, Mùi | Tị, Ngọ               | Chi không thuộc sáu Chi gộp                   |
| Đông         | Thân, Dậu            | Tị, Ngọ               | Chi không thuộc Thân/Dậu/Tị/Ngọ               |

Đây là phép **phủ định cần thiết** theo hai tập hữu hạn, không xác nhận có thần Mẫu Thương trên bất kỳ ngày nào. Khi ngày thuộc **ít nhất một** tập, vẫn `CHUA_DU_CHUNG_CU`, dù trùng tập mùa hay Tị/Ngọ. Nếu **có tiết khí đổi Chi tháng trong cả ngày dân sự**, vẫn UNKNOWN cho trọn ngày, không lấy tháng giữa trưa để phủ định. `ketQuaRanhSauThoVuong` luôn UNKNOWN và `duocKetLuanNgay=false`; kết quả `KHONG_KHOP_DIEU_KIEN` chỉ được gán cho đúng **leaf Nên `母倉`** trong bốn mục. Kết quả **KHOP_DIEU_KIEN tuyệt đối không được sinh từ bộ chứng này**.

## Thực hiện trong một compiler nguồn Q11

- `q11-q5-mau-thuong-seasonal-position.ts`: đã có chứng thư nguyên văn song bản với hai tập; thêm **Chi ngày nguồn Q5** `chiNgayXetNguonQ5` và predicate **vắng mặt ở cả hai tập**, không xem legacy `dangThoVuong` là oracle `土王後`.
- `q11-original-section-closure.ts` chỉ dùng bộ chứng thư đó để đánh dấu một **mệnh đề nguyên bản Nên không khớp**; không thêm `KHOP_DIEU_KIEN`, không tạo engine ngày khác. `q11-native-fact-witness.ts` chỉ cho một ngoại lệ thiếu **trace dương tính legacy** ở bốn mục khi leaf gốc đã được phủ định độc lập; `soRuleChuaDuPhuongPhap` vẫn giữ thiếu phương pháp của legacy.
- HTTP và PC01 tiếp tục dùng **chính bundle Q10/Q11**, 73 chứng thư cùng một lần tính yếu tố/ngày. Web `kiemTraChiMuaMauThuongQ5KhongThangHang` từ chối giả source Chi, mùa, hai tập, UNKNOWN→TRUE, kết quả ranh “sau” và kết luận ngày; UI diễn giải rõ **“chỉ loại trừ Nghi Mẫu Thương gốc”**, không biến chứng thư thành nhãn ngày tốt.
- **§68 chưa source-day-complete ngày mẫu** vì còn **Kị `土王用事後` độc lập**, dù lá `母倉` đã được chứng âm tính. §53, §69, §70 có thể source-day-complete ngày mẫu nhưng _vẫn không được kết luận Nên/không Nên cho việc gốc_: đó chỉ là phép xác định từng điều kiện nguồn, không phải phép cân Quyển 10.

## Kiểm thử và thống kê theo đúng ngày

- **SHA toàn bản Hán và câu nguồn Q5**, ảnh Việt in415–416/PDF422–423; **12 Chi tháng ×60 Can Chi ×4 mục =2.880 phép vị trí nguồn**; so sánh kỳ vọng từ bảng độc lập, phân biệt vị trí mùa và phép phủ định hai tập.
- **365 ngày thật 2026 +366 ngày năm nhuận 2028** kiểm tất cả 4 lá Mẫu Thương, **12 Jie ×3 múi giờ IANA** giữ toàn bộ leaf UNKNOWN; **29 ngày tra hai chiều** và một lần factor calculation/ngày; kiểm chống giả đổi sai Chi, tập `巳午`, biến FALSE→TRUE/UNKNOWN, sửa cùng lúc chứng thư/bản thân leaf và tự mở cờ `duocKetLuanNgay`.
- **29/11/2026, Asia/Ho_Chi_Minh**: tháng mùa Đông (Thân/Dậu) và Chi **Mùi** nằm ngoài cả tập **Thân/Dậu** lẫn **Tị/Ngọ**. Bốn leaf gốc `母倉` §§53/68/69/70 đều **KHONG_KHOP**; **52/73 → 55/73** Q11 source-day-complete, **5 nhóm/22 leaf →4 nhóm/18 leaf** UNKNOWN. **Bốn nhóm còn chưa biết** ngày mẫu: `土王用事後` **15 leaf**; câu chú Quyển 10 `禄空上朔等日` của §2 **1**; Sóc Huyền Vọng §36 **1** (có thể gần pha); Huyết Kị §38 **1**. Tổng 18.
- **29/02/2028** Q11 source-day-complete riêng ngày đó **52/73 →55/73**, **01/01/2026** **22/73→23/73**; không khái quát các số cho mọi ngày. Giữ nguyên Q10 **0/31 full-day balance/exception oracles**, D4/D5 PARTIAL.

**Không sửa các mốc `土王後`/18 ngày để phù hợp kết quả code.** Tất cả giới hạn và dấu UNKNOWN vẫn còn cho phép bổ sung nguồn mới; không có khuyến nghị ngày/giờ từ bước này.
