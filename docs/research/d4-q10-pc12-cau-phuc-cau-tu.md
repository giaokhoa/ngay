# D4: Q10 PC12 — Cầu phúc → Cầu tự, một chiều trong kernel phô chú chung

**Nguồn:** Quyển 10 `鋪註條例`, khoản 12, Hán WYG_010-74b;
Việt Tập I Quyển 10, phần Điều lệ Phô chú (trang in 836, PDF 843).

> 凡吉凶相抵不註忌祈福亦不註忌求嗣

Diễn giải sát nghĩa: **khi cát hung cân nhau khiến không chú Kị Cầu
phúc, cũng không chú Kị Cầu tự**. Nguyên văn **không nói ngược**
từ Cầu tự sang Cầu phúc, cũng **không** có ý nghĩa xóa dữ kiện Kị gốc
hoặc xác nhận ngày tốt để cầu tự.

## Đã đưa vào hệ thống

- `Q11:CAU_PHUC` = **祈福**; nguồn Hán Q11 section 2
  WYG_011-6a, Việt Tập I trang in 844; legacy
  `LoaiCongViec.CAU_PHUC`.
- `Q11:CAU_TU` = **求嗣**; Q11 section 3
  WYG_011-6b, Việt Tập I trang in 844 (PDF 851, cùng trang với §2); legacy
  `LoaiCongViec.CAU_TU`.
- Crosswalk này **tăng 9 → 11 Q11 canonical IDs** nhưng
  **không tăng** số 38 vertical đã có hay 73 source sections.
- `LIEN_KET_PHO_CHU_CANONICAL` nay có **13 cạnh**: PC12 mới
  **Cầu phúc → Cầu tự**, cùng PC19/22/24/25. Các cạnh
  đều `choPhepRuntime=false`.
- `thuKernelPhoChuQ10Shadow` không thêm handler riêng:
  chỉ nhận cùng đầu vào Q11 `SECTION_02` và `SECTION_03`,
  chạy cân bằng ở stage 1, rồi PC12 ở stage 2. Giữ
  `coKyGoc` và trace source `Q10:PHO_CHU_12`.
- Validator source Q11 73 sections, admission gate và tests
  9-ID cũ đã được nâng tương ứng 11 IDs.

## Kiểm chứng và giới hạn

Test tích hợp cố tình có hai tình huống đối xứng:

1. Cầu phúc cân bằng không chú Kị: Cầu tự có Kị theo quy tắc gốc
   vẫn được _không chú Kị_ ở layer phô chú.
2. Chỉ Cầu tự cân bằng: Cầu phúc **vẫn có Kị**, vì PC12 không
   cấp phép suy ngược.

Các tình huống là **fixture tổng hợp của phép luận**, không phải
ngày được chứng minh bằng dữ liệu lịch pháp thực. Không thay
`date-selection.service.ts`, `evaluation.service.ts`, API kết luận,
hay giao diện lịch; chưa có independent date oracle để bật production.

**Khoản 15 về đổi 宣政事 thành 布政事 khi gặp 往亡**
là phép _đổi nhãn được chú_, **khác** phép lược Kị.
Khoản 13/14/16 còn có nhiều mục gộp và điều kiện phải đối chiếu
kỹ trước khi mã hóa. Không đẩy các khoản này vào phép PC12.

Xem [Q10 clause inventory](d1-q10-pho-chu-clause-matrix.md),
[canonical graph](d1-q10-q11-canonical-links.md) và
[unified shadow kernel](d4-unified-annotation-shadow.md).

## Source-day bridge §2–§3 (30/11/2026, Q10 chưa được cấp phép phô chú)

Module q10-pc12-q11-day-source-bridge.ts liên kết **một bundle chứng cứ ngày**
với **Q10 PC12 Hán WYG_010-74b, Việt Tập I p836**, đúng nguyên văn
凡吉凶相抵不註忌祈福亦不註忌求嗣. Cạnh duy nhất **§2 祈福 → §3 求嗣**
được kiểm lại bằng **hai chứng nhận toàn văn nguồn Q11**:
§2 Việt p844/Hán 6a có **16 Nghi, 14 Kị gốc + một chú Q10 UNKNOWN**;
§3 cùng trang Việt p844/Hán 6b có **12 Nghi/14 Kị gốc**.
Chỉ tiêu soMenhDeKyGoc của §2 nay **14**, không cộng chú
(又忌禄空上朔等日/見鋪註條例餘倣此) thành điều Kị nguyên tử thứ 15.

- Không tạo bộ tính ngày thứ hai: kernel Q10/Q11 vẫn gọi thần sát **đúng
  một lần**, thêm trường nguồn quanHeCauPhucCauTuPC12 vào bundle read-only.
- Điều kiện Q10 **吉凶相抵** chưa có oracle xác định cân cát–hung trên
  ngày dân sự, nên tinhTrangCanBang=CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10,
  duocPhepPhoChu=false, duocKetLuanNgay=false. **Giữ nguyên**
  Kị Cầu tự ở lớp nguyên văn; không lấy việc §2 hoặc §3 có Nên/Kị làm
  chứng đã cân để lược Kị.
- kiemTraTinhNhatQuanNguonQ10Q11 tái lập cùng chứng cứ và từ chối
  nếu ngày, nguồn, hướng cạnh, số mệnh đề, trang Việt/Hán, chú
  CHUA_KHOA hoặc output bị giả để chuyển từ UNKNOWN sang lược Kị.
- Kiểm thử **365 ngày thực năm 2026**, **12 Jie × 3 múi giờ IANA**,
  chứng một lượt tính yếu tố/ngày, nguồn giả và trạng thái giả;
  không có output ngayTot, chuKy hoặc xác nhận chọn ngày.
- Đây là **đóng gói quan hệ nguồn theo ngày**, không phải khóa toàn
  khoản PC12 hay tăng **0/31** phép Phô chú Q10 đầy đủ. Mọi logic cân
  cát–hung và ngoại lệ tiếp tục bị chặn trước runtime.
