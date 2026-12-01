# D4 — Nguyệt biểu Q20–Q31: bốn dòng “Sau Thổ vượng dụng sự”, CHƯA là oracle Kị theo ngày

**Kiểm nguồn 01/12/2026.** Đã mở ảnh gốc Tập II người dùng cung cấp và đối chiếu 12 bản Hán ghim cùng sách Hiệp Kỷ Biện Phương Thư, revision Kanripo **8b5522eb0299afbd575f1cb556e972c71c40c42a**. Không dùng lịch thuật số ngoài nguyên thư.

## Bốn lần ghi chú nguyên bản

| Số tháng theo tiết khí | Việt Tập II đã xem ảnh                                    | Hán WYG đã đối chiếu | Nguyên văn                           |
| ---------------------- | --------------------------------------------------------- | -------------------- | ------------------------------------ |
| **Ba / Thìn**          | **Quyển 22, in 367 / PDF 368**                            | WYG_021-2b           | 土王用事後忌修造動土巳午日添母倉     |
| **Sáu / Mùi**          | **Quyển 25, in 451 / PDF 453**                            | WYG_024-2b           | 土王用事後忌修造動土巳午日添母倉     |
| **Chín / Tuất**        | **Quyển 28, in 535 / PDF 538 — không in dòng Mẫu thương** | WYG_027-2a           | **土王用事後忌修造動土己午日添母倉** |
| **Chạp / Sửu**         | **Quyển 31, in 622 / PDF 625 — không in dòng Mẫu thương** | WYG_030-2b           | 土王用事後忌修造動土巳午日添母倉     |

**ĐÍNH CHÍNH SAU KHI MỞ LẠI BỐN ẢNH PDF GỐC 01/12/2026 (KHÔNG OCR):** Bốn trang Việt đều ghi **“Sau Thổ vượng dụng sự: Kị tu tạo, động thổ”**, nhưng **CHỈ HAI** trang tháng **ba** và tháng **sáu** có thêm dòng **“Ngày Tị Ngọ thêm Mẫu thương”**. Trang tháng **chín** (in535/PDF538) và **chạp** (in622/PDF625) **KHÔNG CÓ DÒNG MẪU THƯƠNG**, trong khi cả bốn đầu tháng Hán đều ghi `日添母倉`. Riêng Hán tháng chín WYG_027-2a ghi **己午** (Can Kỷ, không phải địa chi Tị) khác ba Hán còn lại **巳午** (địa chi Tị/Ngọ). **Không được mô tả Việt Q28/Q31 có “Tị Ngọ” hoặc phục dựng dòng Việt từ Hán.** Đây là **hai loại sai khác độc lập** (lược cả dòng Việt và glyph Hán nội bộ) cần giữ riêng; chưa có ngày Mẫu Thương được xác minh từ ghi chú này.

12 nguyên văn Hán **Q20–Q31** đã được giữ byte-exact trong source-archive (gồm tám đầu tháng không có dòng trên), mỗi file đối chiếu SHA256 và revision từ **han-source-manifest.ts**. Tám tháng **1/2/4/5/7/8/10/11** không thấy dòng ghi chú ở **đầu tháng Hán**; tuyệt đối **không dùng sự vắng mặt của một ghi chú làm oracle phủ định mệnh đề Q11**.

## Phạm vi chứng cứ thực thi

Module **q11-after-earth-four-month-month-table.ts** là một **chứng thư đọc đầu tháng**: từ chi tháng theo tiết khí, phân biệt 4 tháng có ghi chú, 8 tháng không có ghi chú, và ngày dân sự chứa Jie đổi chi tháng (không xác định một đầu tháng duy nhất cho cả ngày). Nguồn của bốn ghi chú được trả lại với quyển/trang Việt/Hán cụ thể, kèm **hai kiểu sai khác bản Hán/Việt**: tháng 9/12 thiếu hoàn toàn dòng Mẫu thương trong Việt, và riêng tháng 9 Hán còn khác glyph 己/巳. Giá trị `mauThuongBanViet:null` **có nghĩa bản Việt không in dòng đó**, không phải lời Việt ngầm đồng ý với Hán.

Chứng thư chạy trên **cùng một Q10/Q11 day bundle**, dùng lại chi tháng sẵn có, không chạy factor thứ hai. Cổng **q10-q11-source-consistency.ts** tính lại chứng thư độc lập và từ chối giả tháng, giả Hán, giả sai khác nguyên văn, hoặc giả giấy phép chọn ngày. Giữ **ba quyền false**: gắn Kị tu tạo/động thổ, gắn Nghi Mẫu Thương và kết luận ngày. Điều kiện nguyên bản **土王用事後** trong **15 đề mục Q11** vẫn là **CHUA_DU_CHUNG_CU**, không chuyển TRUE/FALSE dù có hay không có dòng ở đầu tháng; 18 ngày **đang** Thổ Vượng của Q1 chưa xác định ngày bắt đầu chữ **後**.

Kiểm thử trực tiếp: 12 SHA nguyên Hán + 4 ảnh Việt tự chép, 12 tháng theo tiết khí, **731 ngày thực 2026+2028 ×15 mệnh đề Q11**, 12 Jie × 3 IANA, 29 ngày tra hai chiều §40, một factor pass mỗi ngày và thử sửa chứng cứ giả. Không có oracle đầy đủ Quyển 10 hoặc ngày/giờ tốt.

## Tiến độ và điều kiện gỡ blocker

**73/73** văn bản Q11 đã đối chiếu. Trên **ngày mẫu 29/11/2026**, **56/73** mục có đủ mệnh đề nguồn ngày, còn **3 nhóm/17 lá UNKNOWN**; việc ghim bốn đầu Nguyệt biểu **chưa tăng số 56** vì thiếu ranh ngày. **Q10 0/31** phép cân/ngoại lệ toàn ngày, không có kết luận tuyển trạch. Cần chứng nguồn chính xác **định nghĩa ngày bắt đầu và kết thúc 土王用事後**, cách xử lý giao tiết và **hai dòng Mẫu Thương bị lược ở Việt tháng 9/12 cùng sai khác 己/巳 Hán tháng chín** để tiếp tục [#377](https://github.com/giaokhoa/ngay/issues/377). Q10 [#388](https://github.com/giaokhoa/ngay/issues/388), CI GitHub disabled_manually [#381](https://github.com/giaokhoa/ngay/issues/381) vẫn chặn.

**HIỂN THỊ NGUỒN CÔNG KHAI (PR stack D8):** [Bộ chứng thư theo ngày đã được chiếu ra API + Web cùng một Q10/Q11 snapshot](d8-q20-q31-four-month-public-source-discrepancy.md), diễn đạt minh bạch rằng Việt Q28/Q31 **không in cả dòng** Mẫu thương, không được gọi là `Tị Ngọ` của hai bản. Khi giao tiết đổi chi tháng thì chỉ hiển thị UNKNOWN; không biến ghi chú thành ngày Kị/Ngày tốt.
