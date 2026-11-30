# D4 — Q10 PC24/25: Hai cặp liên thông nhưng hai tiền đề cân Nghi–Kị khác nhau

**Đối chiếu 30/11/2026 theo _Hiệp Kỷ Biện Phương Thư_ (Việt Tập I và bản Hán WYG).**

## Q10 PC24 — Mục dưỡng ↔ Nạp súc

- Hán Quyển 10 **WYG_010-76a**, Việt Tập I **trang in 837**:
  凡吉凶相抵不註忌牧養亦不註忌納畜不註忌納畜亦不註忌牧養.
  Đây là **hai cạnh** giữa §69 牧養 và §70 納畜, tiền đề
  là cát–hung cân **không chú Kị**.
- Quyển 11 §69 牧養, Hán **24b**, Việt **p861**; §70 納畜,
  Hán **25a**, Việt **p861**; mỗi mục có **13 Nghi/13 Kị**
  nguyên thư. Yếu tố 母倉/Mẫu Thương của Quyển 5 liên quan
  trường hợp 土王後 chưa có oracle hoàn chỉnh; không tự
  biến việc có mệnh đề Hán thành trạng thái đúng/sai trên
  toàn bộ ngày thực.

## Q10 PC25 — An táng ↔ Khải toàn

- Hán Quyển 10 **WYG_010-76b**, Việt Tập I **p837**:
  凡吉凶相抵有宜安葬不註忌啟攢有宜啟攢不註忌安葬.
  Khác PC24, tiền đề là cát–hung cân **CÓ Nghi**;
  không được thay bằng điều kiện “không chú Kị”.
- Quyển 11 §72 安葬, Hán **25b**, Việt **p862**:
  **8 Nghi/16 Kị**, cuối dòng Nghi **鳴吠** (13 Can Chi
  theo chứng bản Quyển 5). §73 啓攢, Hán **26a**,
  Việt **p862**: **1 Nghi/14 Kị**, Nghi **鳴吠對**
  (11 Can Chi khác, KHÔNG phải tên khác của 鳴吠).
  Kị 復日 và 重日 là hai yếu tố riêng cả ở §72/§73.
  Q10 viết 啟攢 và Q11 viết 啓攢: khác hình chữ
  trong hai chứng bản, không phải hai việc Q11 mới.

## Cổng chứng cứ nguồn một ngày

Module q10-pc24-pc25-livestock-burial-source-day.ts
trích bốn bản chứng nhận Q11 trong **một** kernel nguồn
Q10/Q11, không tính sao thần sát lần hai. Hai cặp đều
có hai cạnh đảo hướng _riêng_, không tạo quan hệ
chéo giữa chăn nuôi và tang sự.

- PC24: dieuKien=CAT_HUNG_CAN_BANG_KHONG_CHU_KY.
- PC25: dieuKien=CAT_HUNG_CAN_BANG_CO_NEN.
- Cả hai: trangThaiCanBang=CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10,
  duocPhepBoChuKy=false và duocKetLuanNgay=false.

Kiểm thử **12 tháng ×60 Can Chi**, **365 ngày dân sự năm
2026**, **12 Jie ×3 múi giờ IANA**, từ chối giả trang
Hán/Việt, giả mệnh đề 鳴吠/鳴吠對, thiếu Kị, giả
lệnh lược Kị, cùng kiểm đúng một lượt tính yếu tố/ngày.
Ngày Jie giữ các yếu tố theo tháng UNKNOWN trong khi
bảng Can Chi cố định được phép đọc nếu chứng nguồn độc lập.
**765 production rule không thay đổi**, không mở chọn ngày.
Q10 vẫn **0/31** hợp đồng đầy đủ phép cân/ngoại lệ.
