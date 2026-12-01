# D4 — Q11 §§2–3–36: khóa toàn văn 73/73 mục nhưng KHÔNG cấp phép chọn ngày

**Đối chiếu 30/11/2026, chỉ từ _Hiệp Kỷ Biện Phương Thư_.** Ba mục sau cùng trong tổng 73 mục 用事 Quyển 11 được đối chiếu theo nguyên bản Hán KR3g0051/WYG với Việt Tập I bản scan. Việc khóa **toàn văn và danh tính** không đồng nghĩa đủ **oracle tính ngày** và càng không cấp phép kết luận cát/hung: Quyển 10 vẫn thiếu khóa 31 khoản phô chú/ngoại lệ; `duocKetLuanNgay=false`.

## §2 祈福 – Cầu phúc

- **Việt Tập I trang in 844 (PDF scan p851); Hán Quyển 11 WYG_011-6a.** 16 Nghi gốc: `宜天徳月徳天徳合月徳合天赦天願月恩四相時徳天巫開日普護福生聖心益後續世`. Đọc riêng `天巫` Q4 và Phổ Hộ/Phúc Sinh/Thánh Tâm/Ích Hậu/Tục Thế Q6, không tự gộp phép.
- **14 Kị nguyên tố**: `忌月建月破平日收日劫煞災煞月煞月刑月害月厭大時遊禍天吏四廢`. Phụ chú Hán **nằm ngay sau đó**, nguyên văn `(又忌禄空上朔等日/見鋪註條例餘倣此)`. Đây là **một câu dẫn tới Quyển 10**, _không_ phải năm Kị nguyên tử mới trong chính danh sách của §2.
- Trong 19 **rule Kị production đã có** của §2, đúng **14** bám nguyên tố gốc và **5** là các phép phụ chú/Quyển 10 kế thừa: Lộc Không, Thượng Sóc, Tứ Ly, Tứ Tuyệt, ngày Hối. Hai cái đầu hiện trong chú Hán, ba mục sau xuất hiện trong dẫn chiếu Q10 Việt p828 và Hán WYG_010-69a..69b. Không “nâng cấp” cả năm thành `cacMenhDeKy` gốc. Chú Q10 riêng được ghi `CHUA_KHOA` và luôn `CHUA_DU_CHUNG_CU`.

## §3 求嗣 – Cầu tự

- **Việt Tập I trang in 844 (PDF scan p851)**, cùng trang với Cầu phúc; Hán Quyển 11 **WYG_011-6b**. Tham chiếu Việt p845 cũ trong `cau-tu-rules.ts` được sửa thành **p844** sau khi nhìn trang in trong scan.
- **12 Nghi gốc:** `宜天徳月徳天徳合月徳合天赦天願月恩四相時徳開日益後續世`.
- **14 Kị gốc:** `忌月建月破平日收日劫煞災煞月煞月刑月害月厭大時遊禍天吏四廢`. **Không** có `禄空`, `上朔`, Tứ Ly, Tứ Tuyệt hay Hối trong **dòng Kị riêng §3**. Chữ `餘倣此` in cuối §2 dẫn đến Q10, không chứng minh năm điều này là nguyên tố Kị riêng của §3; năm rule production tồn tại được kiểm nguồn tách biệt, không xóa nhưng không giả bản Hán §3.

## §36 求醫療病 – Cầu thầy chữa bệnh

- **Việt Tập I trang in 853 (PDF scan p860); Hán Quyển 11 WYG_011-16a**, không phải 16b. **15 Nghi** nguyên văn: `宜天徳月徳天徳合月徳合天赦月恩四相時徳天后除日破日天醫開日解神除神`.
- **22 Kị** nguyên văn: `忌月建平日死神收日滿日閉日劫煞災煞月煞月刑月害月厭大時遊禍天吏死氣四廢五墓往亡未日每月十五日朔弦望日`.
- **`天后` Thiên Hậu = Dịch Mã `驛馬` theo nguồn Q6**, giữ một factor bản chất, không thêm một oracle giả. **`天醫` Thiên Y Q4 p323** có độc lập bảng Trực Thành (theo tháng/Chi ngày) nên phép chứng ngày chỉ dùng khi _không giao tiết_; không dùng công thức y thuật ngoài sách.
- **Kị `未日`** Chi Mùi cố định đọc được không phụ thuộc giao tiết; **`十五日`** là ngày âm 15 cần nguồn Sóc có múi giờ, không tự coi là mọi ngày Vọng. **`朔弦望日`** là điều kiện khác và nguồn Q10 Việt p829 / Hán WYG_010-71a mô tả các pha: cờ pha kế thừa chưa đủ oracle thiên văn theo ngày dân sự được khóa, nên điều kiện Q11 này giữ **UNKNOWN**, không đổi thành âm 15 hoặc phán ngày chữa bệnh.

## Cổng chứng cứ và kiểm thử

- Dùng **một compiler trọn nguồn Q11** hiện có, không tạo engine, route hay rule production mới. §2/§3 cho phép đúng **năm** mã bổ sung nguồn Q10 hiện hữu, bắt buộc đủ nguồn §2/§3 + Q10 theo hành vi, loại chúng ra khỏi so khớp Nghi/Kị **nguyên tố**. Bất kỳ sửa sai trang, sai nhan đề, sai số rule, trùng rule, giả một trong các nguồn, thiếu nguồn Q10 hoặc biến việc con thành phép nguồn đều phải bị từ chối.
- §36 khóa 37 production rule **15 Nghi/22 Kị** và chứng từ Q4/Q6 riêng. Các phép theo tháng không được xác định true/false **cả ngày Jie**, ngoại trừ điều kiện ngày cố định; câu Q10 phụ chú hoặc Sóc–Huyền–Vọng không có oracle phải giữ UNKNOWN.
- Test đối chiếu **12 tháng × 60 Can Chi**, **365 ngày dân sự thực năm 2026**, **12 giao tiết × 3 múi giờ IANA**, các ref trang Việt/Hán, lỗi giả nguồn và một lần tính yếu tố/ngày; các dòng `duocKetLuanNgay` vẫn **false**. Sau khóa 3 mục, Q11 đạt **73/73 văn bản nguồn** nhưng **không phải 73/73 phép đọc ngày**.
- **Không thay đổi** tổng **765 rule production**, không thêm sao, không dùng thuyết lịch dân gian bù phần thiếu. Cổng Q10 **0/31** full-annotation đã khóa vẫn không cho phép chọn ngày tốt/xấu. Phần việc kế tiếp là chứng thực từng mệnh đề phô chú Q10 và các nguồn tính ngày còn UNKNOWN, không dựa vào tỷ lệ mục Q11 để tuyên bố hệ thống hoàn chỉnh.

**Bổ sung âm tính Q10–Q11 `朔弦朢/朔弦望` ngày 01/12/2026:** [Đối chiếu lại ảnh Việt Q10 p829/PDF836, Q11 p853/PDF860 và Hán WYG_010-71a, WYG_011-16a..16b](d4-q11-q10-lunar-phase-necessary-negative.md). Câu trên nói `朔弦望` **UNKNOWN ở gần bốn pha**, nhưng chỉ ngoài siêu khoảng ±3 ngày dân sự quanh mọi 0/90/180/270° của **cùng thiên văn** mới chứng Kị gốc **KHONG_KHOP**. `十五日` vẫn là Kị tách biệt; không có Kị dương tính, không chọn ngày chữa bệnh. Mẫu 29/02/2028 Q11 source-day-complete **51→52/73**, mẫu 29/11/2026 không đổi **52/73**; Q10 vẫn **0/31**.

**Bổ sung ngày 01/12/2026 — chỉ **TOÁN HẠNG** Thượng Sóc `上朔`:** [Q6 Việt in556–557/PDF563–564, Hán Q6 WYG_006-70b và bảng 10 Can năm Q9 WYG_009-33a..33b](d4-q11-q6-q9-shangshuo-year-source-operand.md). Toán hạng giờ biết Q9 theo Can năm lịch Lập Xuân **chỉ cho tháng 3–12**, còn **tháng 1–2 UNKNOWN** do nguồn chưa chốt ranh đổi Can năm, cùng chứng thư Q10 PC12; riêng câu `(又忌禄空上朔等日/見鋪註條例餘倣此)` §2 **KHÔNG** được chứng hoàn thành vì `禄空`, `等日`, ngoại lệ/cân Q10 vẫn chưa khóa. Snapshot Q11 **55/73**, Q10 **0/31**; không chọn ngày.

**D4 01/12/2026 — toán hạng `禄空` CHỈ LOẠI TRỪ Q5/Q9:** [Mười cặp Can Chi Vô Lộc gốc Q5 in455–456/PDF462–463 và Q9 WYG_009-33a; ngoại lệ tác giả Q10 WYG_010-67a..68b](d4-q11-q5-q9-vo-loc-ten-candidate-necessary-negative.md). Ngày ngoài 10 cặp chứng `無禄` nguồn không khớp; ngày thuộc 10 cặp (bao gồm Quý Hợi) vẫn UNKNOWN trong bộ chứng vì nhiều ngoại lệ Q10. Như toán hạng Thượng Sóc đã đối chiếu, §2 vẫn một lá `禄空上朔等日` UNKNOWN, số Q11 mẫu **55/73** không tăng, Q10 **0/31**.
