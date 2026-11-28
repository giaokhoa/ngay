# D1.5–D1.6 — Context requirements và outcome ba chiều

**Status:** CONTRACT IMPLEMENTED / NOT WIRED TO LEGACY EVALUATOR (2026-11-29)

## 1. Nguồn trực tiếp đã kiểm

- **Việt exact Tập II, Quyển 33**, mục “Bàn về tương chủ”, trang in
  **733–734** (PDF gốc 736–737): khi tu tạo lấy chủ nhà; an táng lấy
  người mất; phép đang bàn xét **năm sinh**, không phải ngày sinh.
- **Hán pinned Q33**, `KR3g0051_032.txt`,
  `WYG_032-32b..33a`:
  `從來皆論生年不論生日`,
  `修造以宅長一人之命為主`,
  `𦵏以亡命為主`.
- **Q10 `鋪註條例`**: các kết quả `吉凶相抵不註宜亦不註忌`
  có điều kiện khác hẳn khi không có source/rule (xem
  [ma trận Q10](d1-q10-pho-chu-clause-matrix.md)).
- **Q36**: mệnh đề bị bác không thể hợp thức hóa thành một rule
  (xem [negative guard](d1-q36-negative-evidence-guard.md)).

Đây là **hợp đồng kỹ thuật suy ra từ quy tắc có nguồn**, không phải
giao diện hay thuật toán đã được mô tả trong cổ thư.

## 2. Hai phần code mới

### `apps/api/src/date-selection/selection-context.ts`

- `LuongSuDungNgay`: **XEM_LICH**, **CHON_NGAY**,
  **TUYEN_TRACH_CHUYEN_SAU**.
- `BoiCanhTuyenTrach`: timezone, range, **người liên quan có vai trò**
  và `namSinh` khi cần, `long` / `son` / `huong`
  **ba trường riêng**; không bắt username/DOB.
- `HoSoNhuCauTuyenTrach` và `kiemTraBoiCanhTuyenTrach()`
  phân biệt:
  - **thiếu input người dùng**;
  - **input sai cấu trúc**;
  - **source chuyên sâu chưa đủ để luận**.
- Các hồ sơ hiện có: xem lịch công khai không DOB, chọn ngày theo việc,
  tu tạo chuyên sâu (chủ nhà), an táng chuyên sâu (người mất).
  Hai hồ sơ chuyên sâu cố ý `daDuNguonDeKetLuan=false` do còn
  Q2/Q3/Q8/Q14–19/Q33–34 và nguồn không gian.
- **Phạm vi**: tên hồ sơ chỉ mô tả _năng lực lựa chọn cụ thể_;
  không yêu cầu Long–Sơn–Hướng cho **mọi** việc xây nhà hoặc an táng
  trong phương pháp ngày-thường. Phải chọn đúng profile/source.

`HO_SO_LICH_CONG_KHAI.daDuNguonDeKetLuan=true` có nghĩa
**không bị chặn do yêu cầu đầu vào**, không được diễn giải là
**đã chứng nhận full oracle 36 quyển**. Dữ kiện lịch và phô chú còn
các mức verified riêng.

### `apps/api/src/date-selection/selection-outcome.ts`

Kết quả có **ba chiều độc lập**:

| Trục        | Các khả năng                                                                                        | Nguyên tắc                                                      |
| ----------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Độ xác minh | `DA_KHOA_TRONG_PHAM_VI` / `THIEU_NGU_CANH` / `CHUA_KHOA_NGUON` / `NGOAI_PHAM_VI`                    | Chưa khóa nguồn không được kết luận ngày                        |
| Phô chú     | `NEN` / `KY` / `CA_HAI` / `KHONG_CHU` / `CHUA_KET_LUAN`                                             | `KHONG_CHU` phải ghi **cân bằng / điều lệ / đã kiểm không chú** |
| Tuyển chọn  | `DU_DIEU_KIEN_TRONG_PHAM_VI` / `BI_LOAI_TRONG_PHAM_VI` / `CAN_XET_CHUYEN_SAU` / `CHUA_THE_KET_LUAN` | Chưa đủ nguồn không được tự coi là được chọn                    |

`BangChungKetQuaHiepKy` mang source refs, factor facts,
Q11/Q10 rule ids, các rule đã bị loại, yêu cầu còn thiếu và
giới hạn đánh giá. Validator chặn outcome ghi Nên/Kị hoặc
“không chú” trong khi source chưa khóa.

Một **constructor an toàn** `ketQuaChuaDuCanCu()` trả
`CHUA_KET_LUAN`, không tạo ra `TRUNG_BINH` giả.

## 3. Phạm vi kiểm thử / giới hạn

16 test mới xác minh:

- Xem lịch không DOB, chọn ngày chỉ hỏi khoảng;
- Chủ nhà ≠ người mất khi Q33 tương chủ;
- Có Sơn/Hướng chưa đồng nghĩa đã có Long;
- Nhập đủ input vẫn bị chặn do thiếu source specialized;
- Validate ngày lịch thực sự tồn tại, timezone IANA, năm sinh;
- Không lấy “chưa có rule” thành “không chú cát hung cân”;
- Đã khóa thì có provenance; Q10 ID phải có trong trace.

**Chưa ghép legacy:** `apps/api/src/evaluation/evaluation.service.ts`
và `date-selection.service.ts` vẫn dùng DTO/status cũ;
màn hình vẫn chưa được thay. Đây là domain contract để sau đó
tái cấu trúc (D4); không thể tuyên bố behavior production đã đổi.
Các fixture outcome đã verified chỉ là **test contract**, không phải
một ngày mới được nghiên cứu và source-lock.

## 4. Bước tiếp theo liên tục theo roadmap

1. D1.7: gom registry Q10/Q11/Q36 và context/outcome
   thành **validator trước khi bật rule**, kiểm missing dependencies.
2. D1.3b: canonical Q11 identities, Q10 operations và precedence
   cùng oracle _Việt/Hán_, trước khi bật relation graph.
3. D2: thêm lịch pháp/factor/tables cần dùng (không lặp code Q11).
4. D4: adapt evaluator và API theo outcomes mới; parity test
   `date + việc + context + revision`.
5. D5: giao diện lịch ngày/tháng không DOB, chọn ngày theo việc
   và tra cứu. Không dựng hàng chục route theo section.

Xem [ADR 0014](../decisions/0014-product-first-complete-system.md),
[roadmap active](../implementation-roadmap.md).
