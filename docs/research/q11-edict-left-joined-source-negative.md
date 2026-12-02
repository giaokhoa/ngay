# Q11 §9 — phép phủ định Nghi ghép khi toàn nhóm đứng trước 與 vắng mặt

**Ngày 02/12/2026. Chỉ chứng nhận KHÔNG KHỚP một mệnh đề Nghi gốc, không luận ngày tốt/xấu.**

## Đối chiếu đúng hai chứng bản

- **Việt Tập I in trang 846 / PDF 853**, mở trực tiếp ảnh của người dùng: đề mục **“Hạ chiếu lệnh cho công khanh, chiêu hiền”**, dòng Nghi **“Lại Nguyệt ân, Tứ tướng, Thời đức, Cát kỳ, Thiên hỷ gặp với Dịch mã, Thiên mã”**.
- **Hán Quyển 11 WYG_011-8a**, Q11 §9: `又月恩四相時徳吉期天喜與驛馬天馬併者`, đối chiếu chính xác hai nhóm trước/sau chữ `與` bằng offset Hán gốc.
- **Q5 nguồn độc lập**: Việt Tập I tr.**417/PDF424**: **月恩** theo Can tháng; in **420/PDF427**: **四相** theo hai Can mỗi mùa; in **422/PDF429**: **時德** theo Chi mỗi mùa. Đã đọc trực tiếp bảng vòng từng trang.
- **Q4 vị trí Trực**: Việt Tập I in **306** (**吉期** tương ứng Trực **Trừ**), in **323** (**天喜** tương ứng Trực **Thành**); các bảng đã có oracle hai chứng bản trong kernel.
- **Q6**: Việt Tập I p481/532, Hán WYG_006-8b/51b: **驛馬** và **天馬** có hai bảng vị trí riêng. Không đánh đồng hai thần.

## Code theo đúng ngữ pháp

Trong compiler `q11-original-section-closure.ts`, đúng **một** Nghi ghép của §9 là `KHONG_KHOP_DIEU_KIEN` nếu:

1. **Cả hai** toán hạng sau `與` (Dịch Mã, Thiên Mã) đều được Q6 chứng minh là vắng mặt **hoặc**
2. **Cả năm** toán hạng trước `與` (Nguyệt Ân, Tứ Tướng, Thời Đức, Cát Kỳ, Thiên Hỷ) đều được Q5/Q4 chứng minh là vắng mặt.

Đây là phép phủ định cần thiết không phụ thuộc việc bên trong nhóm hiểu VÀ hay HOẶC. Gặp ngày giao tiết chuyển Chi tháng: điều kiện Q5/Q4 và Q6 chưa chứng trọn ngày, giữ **UNKNOWN**, không tính từ Trực giữa ngày. Chỉ cần một toán hạng UNKNOWN thì nhóm không được coi là chắc chắn vắng. Trường hợp có thành viên khớp cũng **KHÔNG** cấp `KHOP_DIEU_KIEN` vì chưa khóa ngữ pháp nhóm.

**Ví dụ phản chứng:** tháng tiết **Dần**, ngày **Giáp Thân** có **Dịch Mã tại Thân** nên nhóm sau **không vắng**; nhưng Nguyệt Ân Q5 tháng Dần chỉ ở Can Bính, Tứ Tướng mùa Xuân chỉ Can Bính/Đinh, Thời Đức Xuân chỉ Ngọ, và Trực ngày Thân tháng Dần không phải Trừ/Thành. Cả năm toán hạng trước đều vắng nên Nghi ghép §9 **không khớp**, không phải Kị.

**Mẫu ngày có thật đã chạy qua API:** **06/01/2026**, `Asia/Ho_Chi_Minh`: ngày **Canh Thìn**, Chi tháng theo tiết **Sửu**, Trực **Bình**. Theo Q6, tháng Sửu có Dịch Mã Hợi và Thiên Mã Thìn, nên nhóm sau có một yếu tố khớp; nhưng cả năm điều kiện Nguyệt Ân, Tứ Tướng, Thời Đức, Cát Kỳ, Thiên Hỷ đều được Q5/Q4 chứng minh vắng. Một câu Nghi ghép §9 trả `KHONG_KHOP_DIEU_KIEN`, `duocKetLuanNgay=false` qua API HTTP 200. Kiểm 365 ngày năm 2026 tại `Asia/Ho_Chi_Minh`: **34 ngày** thỏa trường hợp nhóm sau có yếu tố Mã, nhưng toàn nhóm trước vắng; vẫn có nhiều ngày UNKNOWN.

**Biên giới bất biến:** §46 dùng câu ghép **khác** và nhánh `土王用事後` còn UNKNOWN, nên phép phủ định nhóm trước này **không áp §46**. Không thay đổi phô chú Q10 PC13/14, không loại/nghiệm thu ngày, không suy có Kị cho bổ nhiệm.

## Kiểm thử

`q11-joined-right-group-negative.spec.ts` dùng **bảng độc lập** Q5 12 Can Nguyệt Ân, 4 mùa Tứ Tướng/Thời Đức, vị trí Trực Q4 và 12 bảng cặp Mã Q6, đối chiếu 720 tổ hợp Can Chi/tháng, **365 ngày dân sự thật** năm 2026, **36 ngày giao tiết × 3 IANA** và kết quả hai chiều trên 29 ngày, bảo toàn một lần tính yếu tố/ngày. `q11-original-edict-sections-06-08-09-12.spec.ts` bảo vệ đúng định danh và nguồn 4 mục chiếu chỉ. Còn Q10 toàn ngày, phân đẳng cát–hung và phép Nghi dương tính chưa khóa.
