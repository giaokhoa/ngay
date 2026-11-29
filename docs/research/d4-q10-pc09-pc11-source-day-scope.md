# D4 — Hai khoản Phô chú Q10 PC09/PC11: điều kiện Can Chi và việc con (chưa được phép thực hiện phô chú)

> Cập nhật: [PC10 Yến tiệc–Chúc mừng](d4-q10-pc10-banquet-award-source-day-scope.md) được đối chiếu trên cùng kernel; chưa thực thi Phô chú.

**Trạng thái: ĐÃ ĐỐI CHIẾU NGUYÊN VĂN HÁN + BẢN VIỆT VÀ CÓ CHỨNG CỨ NGÀY CHO CHI TỴ / CAN ĐINH; VẪN CHƯA KHOÁ PHÉP CÂN Q10 VÀ CHƯA ĐƯỢC XOÁ CHÚ NÊN.**

## 1. Nguồn trực tiếp

Đã xem ảnh scan _Hiệp Kỷ Biện Phương Thư_, **Tập I trang in 835**, mục **Điều lệ phụ chú**:

- “**Phàm ngày Tị kị xuất hành, không chú nên xuất quân, sai sứ.**”
- “**Phàm ngày Đinh kị cạo đầu cắt tóc, cũng không chú nên trang điểm dung nhan.**”

Bản Hán Q10 `鋪註條例`, **WYG_010-74a và 74b**, trong registry `sources/hiep-ky-q10-pho-chu.ts`:

- **PC09:** `凡巳日忌出行不註宜出師遣使`.
- **PC11:** `凡丁日忌剃頭亦不註宜整容`.

Nguyên văn Quyển 11 được đối chiếu theo đúng mã **73 đề mục sách**, không tách thêm vertical:

| Khoản Q10 | Mệnh đề ngày Q10           | Việc gốc bị Kị       | Mục gốc Q11                                                    | Việc đích Q10 nói không chú Nên | Mục đích Q11                                      |
| --------- | -------------------------- | -------------------- | -------------------------------------------------------------- | ------------------------------- | ------------------------------------------------- |
| PC09      | **`巳日`** — ngày Chi Tỵ   | `出行`               | **§19 行幸遣使(出行同/)**, WYG_011-11a, đoạn Kị cuối có `巳日` | `出師` (xuất sư)                | **§22 出師**, WYG_011-12a                         |
| PC09      | **`巳日`** — ngày Chi Tỵ   | `出行`               | **§19** như trên                                               | `遣使` (sai sứ)                 | **§19** (_việc con_, không phải toàn bộ §19)      |
| PC11      | **`丁日`** — ngày Can Đinh | `剃頭` (cạo/cắt tóc) | **§34 整容剃頭**, WYG_011-15b, đoạn Kị có `丁日`               | `整容` (chỉnh dung)             | **§34** (_việc con khác với 剃頭 trong cùng mục_) |

**Quan trọng:** Việc Q10 nói “ngày Tỵ **Kị xuất hành**” **không** chứng minh mọi mệnh đề Kị của cả §19 đã đầy đủ, hay ngày Tỵ lúc nào cũng Kị toàn mục. Việc Q10 nói “ngày Đinh **Kị cạo tóc**” cũng không được biến thành kết luận Kị mọi hoạt động thuộc §34. Đây là **quan hệ phạm vi giữa các việc con**; dữ liệu chỉ là điều kiện ngày nguồn.

## 2. Một nguồn ngày, hai phép chiếu, không engine thứ hai

`evaluation/q10-q11-pc09-pc11-source-day-clauses.ts` là **một bảng hợp đồng nguồn ba liên hệ** cho hai khoản Q10, **không** là engine chọn ngày/giải thích thần sát. Mỗi hàng được kiểm:

1. Đúng **toàn nguyên văn Q10** PC09/PC11 và chứng cứ Hán WYG_010-74a/b, đúng trang Việt **835**, không bị đánh dấu lược bản dịch.
2. Đúng **hai mục nguồn Kị** Q11 §19 và §34, giữ đúng `巳日`/`丁日` ở **vị trí ký tự trong dòng Kị Hán**, cùng mã Q11 đích §19/§22/§34.
3. Điều kiện `CHI_NGAY:TI` hoặc `CAN_NGAY:DINH` chạy qua **đại số ba trạng thái `docBieuThucDieuKienNguon` đã dùng chung Q10/Q11**, với `CanChi` từ lịch dân sự trong **cùng bundle**. Nếu thiếu ngữ cảnh: **UNKNOWN**, không phải “không phạm”. Can Chi lục thập hoa giáp không hợp lệ: **throw**, không ghi nhận.
4. Mỗi hàng **luôn** `duocPhepBoChuNen=false`, `duocKetLuanNgay=false`. **Khớp điều kiện ngày ≠ có Kị nguồn toàn mục; khớp Kị nguồn ≠ có Nên để xóa; cũng ≠ đã đủ cân Q10**.

Nguồn PC09 cho đích §19/`遣使` và đích §22/`出師` là **một lời điều kiện gốc Q10**, nên hai dòng luôn cùng giá trị ngày Tỵ. PC11 là **một điều kiện Can Đinh** nhưng riêng hai việc con trong cùng §34, không san thành một “kết luận Chỉnh dung, cắt tóc”.

Trong `q10-q11-source-day-bundle.ts`, đúng **một lượt tính yếu tố mỗi ngày** cho Q4/Q5/Q6, và từ cùng Can Chi ngày tạo ra **3 dòng `lienHeNgayCanChiQ10Q11`**, chạy kiểm nhất quán ngay trong `q10-q11-source-consistency.ts`. Không tính lại ngày, không dựng sơ đồ vòng Q10→Q11.

`traChungCuHaiChieuQ11` chiếu chính **cùng object** ngày→việc và việc→các ngày: §19 chỉ thấy quan hệ **`遣使`**, §22 chỉ thấy **`出師`**, §34 chỉ thấy **`整容`**; §56 vẫn giữ riêng **PC08** đúng nguồn. **35 mục chưa có vertical** không bị “làm đầy” chỉ vì có liên hệ sách.

## 3. Công khai và fail closed

Endpoint nguồn có sẵn **`/book/volumes/11/day-source-evidence`** cho biết ba quan hệ gốc trong ngày và chỉ đưa phần việc con phù hợp khi chọn mục nguồn. Giao diện trích đúng chữ Hán, mô tả trạng thái điều kiện ngày, ghi rõ **“Không được phép phô chú”** và **“không được xóa chú Nên hoặc kết luận chọn ngày”**.

Web client kiểm đủ 3 liên hệ cùng nguyên văn Q10, trang Việt/Hán, offset thật trong Hán Q10/Q11, mã mục/việc con, cùng giá trị ngày Tỵ của hai đích PC09 và cờ không được kết luận. Dữ liệu mạo danh trường `duocPhepBoChuNen=true`, đổi Chi Tỵ, Can Đinh, token, offset, đích §19/§22/§34, thiếu/mượn nguồn hoặc thêm liên hệ đều bị từ chối từ server và client.

## 4. Oracle độc lập và giới hạn

- **60 Can Chi nguyên vòng** cho biết **5 ngày Chi Tỵ và 6 ngày Can Đinh**; hai PC09 luôn cùng kết quả. Thiếu Can Chi là UNKNOWN, Can Chi lục thập hoa giáp sai parity bị chặn.
- **365 ngày thực năm 2026** so với lịch Can Chi chung, cùng một lần tính thần sát/ngày, Q10 PC08 hiện hữu không bị ảnh hưởng.
- **Ba múi giờ IANA**, bao gồm ngày tiết khí, vẫn là cùng Can Chi ngày dân sự; không dùng Tiết khí để giả đổi Can/Chi.
- Kiểm hàng giả, thiếu, đổi chữ Hán, sai offset, giả cho phép, sai việc con, giả trạng thái và tra cứu **hai chiều**, HTTP API và web client.

**Không được gọi đây là hai khoản Q10 “đã đủ phô chú”:** mới khóa **điều kiện ngày và cú pháp liên thông riêng**, chưa có oracle **nguồn Kị nguyên bản toàn §19/§34, phép cân và ngoại lệ đủ 31 khoản Q10**, nên không có một ngày nào được thêm hoặc gỡ chú Nên/Kị từ chứng cứ này. Việc tư liệu Hán Q10 PC23 bị lược ở bản Việt, Q12 Phục/Xã khác lịch và cá nhân/hướng/giờ vẫn phải xử lý độc lập.

Xem [PC08 và AST Q10/Q11 dùng chung](d4-q10-pc08-q11-56-source-condition-link.md), [bộ nguồn §38 không vertical](d4-q11-unmapped-source-only-section-38.md), [sơ đồ kiến trúc](../system-blueprint.md), [cổng nguồn Q10/Q11](d4-q10-q11-source-readiness-gate.md).
