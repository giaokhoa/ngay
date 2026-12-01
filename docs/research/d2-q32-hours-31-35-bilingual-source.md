# D2.4 Q32 — Giáp Ngọ đến Mậu Tuất, đối chiếu 60 ô giờ

Ngày đọc ảnh gốc **01/12/2026**. Bản Việt _Hiệp Kỷ Biện Phương Thư_, Tập II **PDF trang 668–669 / trang in 665–666**, bảng `Giáp Ngọ`: Giáp Ngọ, Ất Mùi, Bính Thân, Đinh Dậu, Mậu Tuất. PDF SHA-256 `2bd06dc981e8146c7de68243ebcf58d063ed7a9961c66dc66c3d5f173772672c`. Transcript Hán pinned `KR3g0051_031.txt` SHA-256 `6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce`, folios `WYG_031-15a..17a`.

| Ngày             | Ngũ Bất Ngộ, hai bản | Hán folio |
| ---------------- | -------------------- | --------- |
| Giáp Ngọ (甲午)  | Ngọ                  | 15a–15b   |
| Ất Mùi (乙未)    | Tị                   | 15b–16a   |
| Bính Thân (丙申) | Thìn                 | 16a–16b   |
| Đinh Dậu (丁酉)  | Mão                  | 16b       |
| Mậu Tuất (戊戌)  | Dần                  | 16b–17a   |

**60 ô Việt đã đọc từ ảnh** chỉ chứng minh tên Thần giờ và 5 dấu Ngũ Bất Ngộ. Transcript Hán: **55 ô tên sao liền chữ, 4 ô chia chữ qua bố cục và 1 ô thiếu tên**. Giáp Ngọ, **giờ Sửu**, bản Việt ghi **Bảo Quang** nhưng Hán có `丑時(天乙貴人/日害)` và **không ghi `寶光`/`寳光`**; ghi rõ `HAN_THIEU_BAO_QUANG`, không tự sửa transcript, không giả định bản nào đúng tuyệt đối. Các tách bố cục giữ nguyên: **Ất Mùi–Tý** `天乙貴人刑/日害 天` (Thiên Hình), **Bính Thân–Hợi** `天乙貴人陳/日害 勾` (Câu Trận), **Mậu Tuất–Sửu** `天乙貴人武/路空 元` (Huyền Vũ), **Mậu Tuất–Mùi** `天乙貴人雀/日刑 朱` (Chu Tước). Các chỗ này không được gộp thành tên Hán liền chữ.

**Đặc biệt:** ranh sau Mậu Tuất trong Kanripo transcript viết nhầm heading Kỷ Hợi thành `巳亥` (đã đăng ký trước đây); test dùng đúng chuỗi có thật để chặn lấy nhầm giờ qua hàng kế. Phần này không thay đổi nhận định Kỷ Hợi bản Việt.

Mã `q32-hours-31-35-source.ts` giữ ledger từng ô của hai trang Việt; `kiemTraNamDong31_35Q32` kiểm cả trang, ID, tên Thần giờ, Ngũ Bất Ngộ, status Hán và hai cờ **không được phép kết luận giờ/ngày**. Test kiểm 60 đoạn Hán độc lập, đúng **55/4/1** và 5 Ngũ Bất Ngộ; cùng hàm giờ sản phẩm, không bổ sung engine mới. Bộ source gate khởi động và fingerprint dùng cùng ledger.

Tổng sau đối chiếu: **37/60 hàng ngày, 444/720 ô giờ phạm vi hẹp; 35 hàng đầu có đối chiếu Hán transcript** (cộng 2 hàng Việt Kỷ Hợi/Nhâm Tý đã kiểm). **D2.4/D4 chưa đạt**, Q10 **0/31 full-day oracle**. Không phát giờ tốt, ngày tốt hoặc khẳng định đã kiểm hết mọi dấu trong 60 ô.
