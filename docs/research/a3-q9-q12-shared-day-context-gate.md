# A3 M3 — Q9/Q12/Q11 §33: một ngữ cảnh ngày, không nhận Kị dương tính

**Ngày 02/12/2026; trạng thái: VERIFIED_SUBSET / NOT_PRODUCTION_WIRED.**
Đây là audit adapter **trên cùng bundle Q10/Q11 thực**, không phải engine
Tam Phục/Hai Xã mới và không phải lịch chọn ngày.

## Chứng bản đã mở lại

- **Việt Tập I, Q12, trang in 870 / PDF877:** mở **trực tiếp ảnh**
  canonical 979 trang, SHA256
  `60908370f63cbb0e7c8d14a3a977053198e0aa8d0d732ef7f553e0df56d9829d`.
  Mục **Hai xã** ghi **Mậu gần hai Phân**, rồi thêm chú thích Thiên Chủ
  có **Lập Xuân/Lập Thu** và lời **“Cần khảo cứu thêm”**; mục **Tam phục**
  ghi sau Hạ chí Canh thứ ba/thứ tư, sau Lập Thu Canh đầu, có ngoại lệ
  trùng ngày tiết là Canh thì đếm chính ngày đó.
- **Hán Q12** `KR3g0051_012.txt`, SHA256
  `0583e8a3b3b07435d3aba8d56d0387bac5f5621dd183447ad22640b0ea0e61cb`,
  **WYG_012-10b**: `二分前後近戊為社`, `夏至後三庚為初伏四庚為中伏`,
  `立秋後初庚為末伏`, `伏如庚日夏至即為初庚庚日立秋即為末伏`.
  Không lấy diễn giải chú thích Việt thay câu Hán.
- **Hán Q9** `KR3g0051_009.txt`, SHA256
  `22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a`,
  **WYG_009-33a..34b** phân nhóm nhật thần theo Can Chi năm,
  ngày tháng âm, ngày theo Sóc và số ngày theo tiết khí:
  `日神按年取干支者`, `日神按月取日數者`,
  `日神按月朔取日數者`, `日神按節氣取日數者`.
  `四離` là **trước một ngày** của Đông chí, Hạ chí, Xuân phân,
  Thu phân; Q9 **không** nêu quy ước năm âm hay chuyển tháng nguồn
  ở thời điểm tiết gần nửa đêm.
- **Hán Q11** `KR3g0051_011.txt`, WYG_011-15b:
  `沐浴` có **`忌伏社日`**; nguồn không xác nhận toàn bộ
  thời hạn các kỳ Tam Phục hoặc giải hòa Hai Xã.

## Adapter dùng lại đường chung

`apps/api/src/evaluation/q9-q12-day-context-source-proof.ts`
nhận **nguyên bản** `BoChungCuQ10Q11TheoNgay` từ
`lapBoChungCuNguonQ10Q11TheoNgay` và chính calendar + solar
service đang dùng cho bundle, rồi:

1. Khóa lại ngày/múi giờ và số factor pass `1`; nhận leaf **Q11 §33**
   từ cùng `q11.theoMuc[32].chungNhanTronMenhDeNguon`, từ chối bất kỳ
   `KHOP_DIEU_KIEN` giả và so với `phuDinhPhucXaQ12`.
2. Đọc ba **mốc BẮT ĐẦU** Tam Phục từ toán hạng nguồn Q12 hiện có,
   không biến chúng thành tất cả ngày Phục/Kị. Đọc hai tập Mậu gần
   hai Phân (gồm cả **15/03 và 25/03/2026 cách đều**), giữ
   khác biệt chú thích Việt.
3. Ghi `chiThangTaiGiuaNgay` và danh sách Jie đổi tháng **trên cùng
   ngày source**. Trên ngày giao Jie chỉ được
   `CHUA_DU_CHUNG_CU_GIAO_TIET`; ngoài Jie chỉ có **snapshot giữa ngày**,
   không suy “tháng đúng cả ngày” cho mọi quy tắc.
4. Bốn mốc `四離` Q9 lấy ngày dân sự chứa bốn thời điểm tiết của
   **phần mềm**, ứng viên ngày trước là phép chiếu **theo lịch số**,
   **không** phải oracle ngày dân sự của nguyên thư. Đông chí và
   giao tiết vẫn được trace, không phát Kị.
5. `tinhTrangMocNamAmQ9=CHUA_DU_CHUNG_CU_MOC_NAM_THANG_AM`;
   `ketQuaKyDuongTinh=CHUA_DU_CHUNG_CU`;
   `duocKetLuanNgay=false`, `duocChonGio=false`.

Chứng thư này **SOURCE_ONLY**, có thể được reviewer nối vào read-only
bundle API sau khi phê duyệt; `kiemTraChungCuMocLienQuyenQ9Q12`
đối chiếu witness với **ngày/múi giờ yêu cầu truyền riêng**, chống sửa
cả nhãn nguồn, bốn mốc Tứ Ly và cờ quyền công bố; tuyệt đối **không sửa**
`q10-q11-source-day-bundle.ts` hay shared source-consistency khi chưa
có phép của integrator. Q12 negative-only đã **PRODUCTION_WIRED**
trước PR này; adapter **không** được nhận công trạng đó.

## Oracle/test/điểm còn thiếu

`q9-q12-day-context-source-proof.spec.ts`: SHA nguyên Hán Q9/Q12,
literal Hai Xã hòa 2026, ngày mẫu **29/11/2026**, **29/02/2028**,
Đông chí và bốn Tứ Ly; **12 Jie ×3 IANA**, mutation ngày/múi giờ/Kị
nguồn/số factor pass. Kết quả ngày tiết từ **cùng lịch phần mềm** chỉ
được kiểm tính nhất quán, **không** được gọi là bảng ngày nguyên thư.
Không tạo fixture thời gian cho năm/âm lịch bằng output implementation.

**Blocker:** ngày gắn tiết của nguyên thư tại giờ sát 00:00,
sự khác nhau Hai Xã Hán/chú thích Việt, độ dài kỳ Phục, lịch ngày cụ
thể và miền 1900–2100 không có oracle nguyên thư đầy đủ.
Theo đính chính issue, local test/typecheck/build/lint/format được phép chạy:
**A3 focused M3 spec PASS**, Prettier/ESLint scoped PASS, API typecheck/build
PASS ở lượt kiểm chứng đầu sau sửa type narrowing. Bộ 7 spec Q11/Q12/Q32
có **6 PASS, 1 timeout 90 giây** ở test quét 731 ngày của
`q11-q10-lunar-phase-negative.spec.ts` lúc chạy chung; **đã chạy lại
riêng nguyên spec 8/8 PASS (52,73 giây)** với timeout 240 giây,
không sửa assertions. Không ghi toàn suite PASS nếu chưa chạy lại đồng bộ.
**CI tổng hợp, GitHub Actions, deploy = NOT_RUN**. Reviewer độc lập,
phép kiểm cuối tree và merge PR vẫn chưa có.

**Integration noninterference:** test A3 riêng gọi các adapter ngày/giờ
trên bundle thật và so `XemNgayService.xemCauYTriBenh` trước/sau,
**1/1 PASS**, không chỉnh outcome API. Chỉ khi integrator ký duyệt
mới nối read-only trace vào DTO dùng chung; chưa thể tự công bố.

**Final A3 related regression:** 8 spec **53/53 PASS** +
noninterference riêng **1/1 PASS**; 731-day case nguyên bản giữ
assertions và đã PASS sau gia hạn timeout; không phải toàn repo test.
