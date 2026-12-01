# D2.4 Q32 — Năm ngày cuối Kỷ Mùi–Quý Hợi: khóa 60 ô nguyên thư, phạm vi hẹp

**Ngày đọc bản scan:** 01/12/2026. Bản Việt _Hiệp Kỷ Biện Phương Thư_, Tập II **PDF trang 678–679 / trang in 675–676**, bảng `Giáp Dần (Tiếp theo)`, gồm Kỷ Mùi, Canh Thân, Tân Dậu, Nhâm Tuất, Quý Hợi. PDF Việt gốc SHA-256 `2bd06dc981e8146c7de68243ebcf58d063ed7a9961c66dc66c3d5f173772672c`; transcript Hán pinned `KR3g0051_031.txt` SHA-256 `6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce`, các folio `WYG_031-25b..28a`.

| Ngày (Hán)       | 五不遇 Việt/Hán | Folio Hán |
| ---------------- | --------------- | --------- |
| Kỷ Mùi (己未)    | Sửu, Hợi        | 25b–26a   |
| Canh Thân (庚申) | Tý, Tuất        | 26a–26b   |
| Tân Dậu (辛酉)   | Dậu             | 26b–27a   |
| Nhâm Tuất (壬戌) | Thân            | 27a–27b   |
| Quý Hợi (癸亥)   | Mùi             | 27b–28a   |

**Chỉ có 60 ô tên Thần giờ và bảy marker Ngũ Bất Ngộ được so chứng trong batch này**, không phải đủ mọi cột giờ. Hán transcript: **53 tên Thần giờ viết liền; 6 tên tách chữ qua bố cục; 1 tên không xuất hiện**. Các tên tách: Kỷ Mùi–Tý Thiên Hình (`刑...天`), Canh Thân–Ngọ Bạch Hổ (`虎...白`), Tân Dậu–Tị Chu Tước (`雀...朱`), Nhâm Tuất–Mão Câu Trận (`陳...勾`), Nhâm Tuất–Mùi Chu Tước (`雀...朱`), Quý Hợi–Tị Câu Trận (`陳...勾`). **Canh Thân–Mùi:** bản Việt ghi **Ngọc Đường**, bản Hán ở `未時(天乙貴人/路空)` không ghi `玉堂`; trạng thái nguồn `HAN_THIEU_NGOC_DUONG`, không tự bổ sung Hán. Biên giới hàng Quý Hợi ở trước mục `貴登天門時定局` (WYG_031-28a), được test để không đọc nhầm sang bảng khác.

Các bài `q32-hours-56-60-source.spec.ts` kiểm đúng 60 ô, sáu chữ Hán tách và một chữ thiếu, bảy marker `五不`, SHA pinned và tất cả nhãn giờ Việt độc lập với Hán. Dữ liệu dùng chung `xetCacGioTrongNgay`, guard trước Nest bootstrap và source build fingerprint. Mọi cờ `duocPhepKetLuanGio` và `duocPhepKetLuanNgay` vẫn **false**, vì chưa có trọn chứng cứ Nhật Lộc/Mã/Hình/Không, Ngũ Bất Ngộ cùng ngoại lệ và Q10 ngày dân dụng.

**Mốc đạt ở đúng phạm vi đã kiểm: 60/60 hàng ngày duy nhất, 720/720 ô Thần giờ/Ngũ Bất Ngộ; 58 hàng được so Hán theo từng batch và hai hàng Kỷ Hợi/Nhâm Tý chứng độc lập.** Đây là 100% _phạm vi chứng cứ hẹp_ của bảng, **không phải hoàn thành toàn quyển 32, không phải oracle đầy đủ cho chọn giờ/ngày và không phải 100% toàn ứng dụng**. Q10 vẫn **0/31 full-day oracle**; D2.4/D4 chưa đủ cho quyết định ngày/giờ.
