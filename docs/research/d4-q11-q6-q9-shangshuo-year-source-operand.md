# D4/PC01 — Chứng thư riêng `上朔` từ Q6 + bảng Q9, **không** mở phụ chú Q11 §2

**Đối chiếu trực tiếp 01/12/2026. Trạng thái: một toán hạng chứng cứ nguồn, KHÔNG là Kị ngày tốt/xấu hoặc phép phô chú.**

## Văn bản gốc, bảng ngày, cách hiểu năm

| Nguồn đã đọc                                                                                                                                                       | Bằng chứng và vị trí                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Việt Tập I, Quyển 6, in trang 556–557 / PDF trang 563–564**                                                                                                      | Đã mở lại **hai trang ảnh**: đồ hình 10 thiên can, câu trích “Năm dương lấy can năm gia vào Dần, thuận số đến Hợi. Năm âm lấy can năm gia vào Sửu, thuận số đến Tị” và diễn giải `Thượng sóc`. **Không nhầm tên Sóc trăng Q10 với `上朔`**.                                    |
| **Hán Q6 `KR3g0051_006.txt`**, SHA256 `f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a`, **WYG_006-70b..71a**                                     | `堪輿經曰上朔日忌宴㑹嫁娶逺行上官` và `歴例曰陽¶年以年干加寅順數至亥隂年以年干加丑順數至巳` (chữ “陽/年” **bị chia dòng trong bản ghim**, không nối/sửa file).                                                                                                                 |
| **Hán Q9 `KR3g0051_009.txt`**, SHA256 `22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a`, **WYG_009-33a..33b**                                     | **Bảng đầy đủ 10 thiên can năm**: `甲年癸亥`, `乙年己巳`, `丙年乙亥`, `丁年辛巳`, `戊年丁亥`, `己年癸巳`, `庚年己亥`, `辛年乙巳`, `壬年辛亥`, `癸年丁巳`. Bản Q9 đã ghim nay được sao **nguyên byte** vào `source-archive`, đúng SHA manifest có trước; **không sửa bản gốc**. |
| **Hán Q10 `KR3g0051_010.txt`**, SHA256 `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`, **WYG_010-69a..69b**                                    | `上朔　四離　四絶　晦日` trong phần **宜忌** có phạm vi việc ngoại lệ khác nhau. Phạm vi chung `止不忌…` và cân bằng không thể suy thành một phán quyết từ một sao.                                                                                                            |
| **Hán Q11 `KR3g0051_011.txt`**, SHA256 `b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be`, **WYG_011-6b**, Việt Tập I **§2 Cầu phúc in844/PDF851** | Nguyên chú `(又忌禄空上朔等日/見鋪註條例餘倣此)` vẫn chứa `禄空`, `等日`, dẫn chéo toàn bộ Phô chú Q10; **không** đủ chứng cứ để nhận phụ chú §2 đã giải chỉ nhờ biết một ngày có/không có `上朔`.                                                                             |

## Nguyên tắc thực hiện

Mã không tạo lịch khác hoặc factor service khác. Chỉ từ **đúng ngày dân sự + múi giờ IANA**, lấy **thời điểm Lập Xuân** của lịch chung; xét Can năm ở **trưa địa phương** nhưng **nếu Lập Xuân rơi vào bất kỳ thời điểm nào của cùng ngày dân sự đó thì bỏ cả kết quả Can năm của ngày**: `CHUA_DU_CHUNG_CU`. Như vậy **đổi Can năm giữa ngày** không biến phép tính tại trưa thành chứng cả ngày. Ngày ngoài 1900–2100 cũng UNKNOWN.

Trong ngày Can năm ổn định, dùng **đúng 10 cặp từ bảng nguyên Q9**, so với Can Chi ngày **cùng** lịch chung: chỉ toán hạng `上朔` của Q6/Q9 nhận `KHOP_DIEU_KIEN` hoặc `KHONG_KHOP_DIEU_KIEN`. Cả hai dấu đều chỉ nói **một ngày thuộc/không thuộc tên thần sát nguồn**, không nói có/không có Kị phô chú và **không đủ** chứng `禄空` hoặc `等日`.

Chứng thư `thuongSocQ6Q9` nằm trong **một** `lapBoChungCuNguonQ10Q11TheoNgay`, **một** factor pass/ngày, gắn reference nguồn Q6/Q9, hai đối tượng `canChiNgay` và `canNamTheoLapXuan`, kết quả ba trạng thái, cờ `phuChuGocQ11Muc02=CHUA_DU_CHUNG_CU`, `duocPhepPhoChu=false`, `duocKetLuanNgay=false`. Trong chính chứng thư liên kết Q10 PC12 **Cầu phúc → Cầu tự** chỉ **tham chiếu cùng object** `thuongSocNguon`; quan hệ PC12 vẫn chặn `CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10`, cả phần Q11 §2 và §3 không đổi.

Cổng `kiemTraTinhNhatQuanNguonQ10Q11` kiểm ngày/múi giờ, nguồn gốc Q6/Q9, tên Hán, Can Chi ngày, cờ không kết luận, và **tính lại bảng cùng lịch Lập Xuân** nếu có calendar để chặn giả nguồn. Không mở các luật legacy `THUONG_SOC` thành oracle chung cho mục Q11 khác; không xóa nguyên nhân `Q6_THUONG_SOC_CHUA_ORACLE_CAN_NAM` khi phương pháp rule §2 tổng hợp vẫn chưa khóa. **Q10 vẫn 0/31 phép cân/ngoại lệ toàn ngày.**

## Kiểm chứng

- SHA byte-exact **4 bản Hán Q6/Q9/Q10/Q11**, đúng các dòng Hán bị xuống dòng, 10 cặp `甲→癸亥` ... `癸→丁巳`. Khóa `Q9` vào `source-archive` theo checksum manifest có từ trước.
- **10 Can năm ×10 Can ngày×12 Chi ngày** kiểm bảng Q9 độc lập với legacy Q6; **10 năm 2024–2033** phủ đủ Can năm và so lịch `tinhCanChiNamTaiThoiDiem` tại trưa đúng IANA.
- **365 ngày thật 2026 + 366 ngày năm nhuận 2028**, tách 2 ngày Lập Xuân UNKNOWN; các ngày khác đúng 10 cặp Q9, cùng 1 factor pass và phụ chú §2 vẫn UNKNOWN.
- **12 năm có Lập Xuân ×3 múi giờ IANA ×3 ngày trước/trong/sau**: ngày chứa instant Lập Xuân luôn UNKNOWN, không chọn trưa; 29 ngày kết nối Q10 PC12 và Q11 §2 vẫn chứng một nguồn; chống giả ngày/Can năm/cặp CanChi/đối chiếu Hán/cờ phô chú và JSON cùng tham chiếu.

**Nhóm chưa giải trên mẫu 29/11/2026 sau #386 vẫn 4 nhóm/18 lá, 55/73 source-day-complete, Q10 0/31.** Có thêm một toán hạng nguồn có thể đối chiếu độc lập, không có **bất kỳ** mệnh đề Nên/Kị gốc nào được cấp thêm hay giờ/ngày tốt được chọn.
