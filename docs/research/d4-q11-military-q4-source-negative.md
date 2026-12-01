# D4 PC01 — Nghi quân sự Q11 §§20–22: phủ định Binh Phúc/Binh Bảo khi Trực nguồn Q4 không khớp

**Đối chiếu trực tiếp 01/12/2026, chỉ chứng âm tính; không chọn ngày quân sự hoặc giờ tốt.** Không đặt thêm một engine Q11 riêng, không coi quy tắc địa lý hướng địch là đã giải.

## Hai chứng bản và giới hạn ý nghĩa nguồn

- **Việt Tập I Quyển 4, trang in 303/PDF 310:** đề mục **KIẾN – BINH PHÚC – TIỂU THỜI – THỔ PHỦ**. Vòng tháng và lời “Binh phúc cùng Nguyệt kiến đồng hành” xác định **vị trí Binh Phúc đúng Trực Kiến**. Cùng trang nói về hướng quân và hướng Ngũ đế khiến _có Binh Phúc không đủ để kết luận ra quân tốt_.
- **Việt Tập I Quyển 4, in 306/PDF 313:** **TRỪ – CÁT KỲ – BINH BẢO**. Vòng tháng và giải thích trước Nguyệt kiến một thời xác nhận **vị trí Binh Bảo đúng Trực Trừ**; không đồng nhất Cát Kỳ, Binh Phúc, Binh Bảo và Binh Cát.
- **Hán Quyển 4, `KR3g0051_004.txt`, SHA256 `e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae`:** `WYG_004-1a` ghi **`建(兵福/) ...`**, **`除(吉期/) (兵寶/)`**; chú giải `厯例曰兵福者與月建同行` và `厯例曰兵寳者月建前一辰也`, có ngoại lệ **`若敵在建方則不利行師`**. Đã đối chiếu ảnh hai trang Việt và nguyên văn Hán ghim. Vị trí chỉ là một điều kiện cần của lời Nên, không là permission.
- **Hán Quyển 11**, `KR3g0051_011.txt` SHA256 `b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be`, WYG_011-11b/12a; **Việt Tập I in849–850**: ba mục §20 **安撫邊境**, §21 **選將訓兵**, §22 **出師** chứa **riêng** hai Nghi `兵福`/`兵寶`, không phải hai nhánh đồng nghĩa. `兵吉` là nguồn Q6 khác, **không** ghép nhầm với Binh Phúc/Binh Bảo.

## Thực hiện trong cùng kernel 73 mục

Trước thay đổi, `chungNhanViTriGocQ4ChoQuanSuQ11` đã kiểm chuẩn Hán/Việt, đưa kèm theo từng leaf Q11 giá trị `ketQuaViTriQ4` TRUE/FALSE/UNKNOWN, nhưng kết quả Nghi Q11 luôn UNKNOWN. Nay dùng **chính** nguồn Q4 đó và **chỉ**:

- Nếu vị trí Binh Phúc không phải **Trực Kiến**, mệnh đề **`兵福`** trong mỗi §20–22 **`KHONG_KHOP_DIEU_KIEN`**.
- Nếu vị trí Binh Bảo không phải **Trực Trừ**, mệnh đề **`兵寶`** trong mỗi §20–22 **`KHONG_KHOP_DIEU_KIEN`**.
- Nếu trùng vị trí, hoặc ngày giao Jie không đủ tháng cả ngày, mệnh đề Nghi vẫn **`CHUA_DU_CHUNG_CU`**; **không bao giờ `KHOP_DIEU_KIEN`** từ vị trí Trực. Trường `viTriNguonQ4.ketQuaNenQuanSuQ11` luôn **UNKNOWN** bởi hướng địch, ngày cát hung và Q10 ngoại lệ chưa có oracle.
- Trực/hướng quân chỉ là dữ kiện nguồn **tháng tiết khí** của Q4; không thay thế oracle hành quân thực tế hay hậu quả ngoài đời. Ba chứng thư Q11 vẫn mang `duocKetLuanNgay=false` dù mọi leaf Nên/Kị có kết quả ngày.

## Kết quả kiểm chứng và điểm chưa đủ

- `q11-military-q4-position-witness.spec.ts`: **12 tháng×60 Can Chi×3 mục×2 tên = 4.320 phép vị trí**; kỳ vọng **360 vị trí TRUE, 3.960 FALSE**, kiểm chính xác rằng Nghi nguồn Q11 ứng với FALSE chỉ nhận **FALSE**, còn vị trí TRUE vẫn UNKNOWN. Không dùng chính ứng dụng để tự dựng expected.
- `q11-original-military-sections-20-21-22.spec.ts`: 720 tháng–Can Chi, 365 ngày thật 2026, 36 Jie/3 múi giờ, 29 tra cứu hai chiều, factor pass một lần/ngày; đối chiếu riêng Binh Cát Q6, các Kị quân sự và chống giả chứng từ âm tính thành TRUE/UNKNOWN hay giả ngày được quyết định.
- HTTP/day-source, readiness PC01 và mixed original 73 mục giữ **source completion** tách **Q10 permission**. Không thêm vertical, endpoint hay khuyến nghị quân sự.

**Snapshot 29/11/2026, Asia/Ho_Chi_Minh:** cả Binh Phúc/Trực Kiến và Binh Bảo/Trực Trừ đều **không khớp**, do đó sáu leaf Nghi gốc trong §§20–22 được phủ định; **48/73 → 51/73** mục Q11 có đủ giá trị predicate nguồn, **8 nhóm/29 lá → 6 nhóm/23 lá** UNKNOWN. Đây là thống kê **riêng một ngày**, không là trạng thái mọi ngày. §20–22 đủ _kết quả từng leaf_ vào ngày này nhưng **không được coi là ngày nên xuất quân**.

**Cổng còn thiếu:** Mẫu Thương Q5 và 15 Kị `土王用事後` vẫn chưa có oracle ranh “sau” chính thức; §2, `伏社`, `朔弦望`, `血忌` chưa đủ kết quả; Q10 **0/31 full-day balance/exception oracles**. D4/D5 **PARTIAL**. Không cho phép kết luận Nên/Kị cả ngày hoặc chọn ngày, giờ, hướng.
