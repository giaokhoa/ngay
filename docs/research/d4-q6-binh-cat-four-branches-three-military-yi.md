# D4 — Quyển 6 兵吉 / Binh Cát: **12 tháng × 4 Chi ngày**, ba lá Nên quân sự Q11; không chọn ngày xuất quân

**Khảo chứng trực tiếp 01/12/2026:** Việt _Hiệp Kỷ Biện Phương Thư_ Tập I Quyển 6, **trang in 504–505/PDF scan 511–512**, đã xem toàn trang bảng vòng **BINH CÁT**, đoạn “Lịch lệ”, “Xét”, “Thích ý”. Hán _欽定協紀辨方書_ Quyển 6 **WYG_006-28b..29a**, pinned Kanripo `KR3g0051_006.txt`, revision `8b5522eb0299afbd575f1cb556e972c71c40c42a`, SHA256 `f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a`. Bản Hán nguyên byte đã lưu trong repo cùng PR Lâm Nhật, không sửa chữ `夘` sang `卯` khi quote.

## Đúng bảng Lịch lệ và bốn Chi của từng tháng tiết khí

Hán WYG_006-28b `歴例曰兵吉者正月子丑寅卯二月亥子丑寅...十二月丑寅夘辰`. Bảng **không** phải ngày CanChi cố định/không căn theo lịch âm hiện đại: số tháng chính là _tháng tiết khí_ theo quan hệ Q6, từ Dần→Sửu. Một tháng có **bốn** Chi ngày.

| Tháng tiết khí (Chi tháng) | Bốn Chi ngày Binh Cát (Việt/Hán Q6) |
| -------------------------- | ----------------------------------- |
| Giêng (Dần)                | Tý, Sửu, Dần, Mão — `子丑寅卯`      |
| Hai (Mão)                  | Hợi, Tý, Sửu, Dần — `亥子丑寅`      |
| Ba (Thìn)                  | Tuất, Hợi, Tý, Sửu — `戌亥子丑`     |
| Tư (Tỵ)                    | Dậu, Tuất, Hợi, Tý — `酉戌亥子`     |
| Năm (Ngọ)                  | Thân, Dậu, Tuất, Hợi — `申酉戌亥`   |
| Sáu (Mùi)                  | Mùi, Thân, Dậu, Tuất — `未申酉戌`   |
| Bảy (Thân)                 | Ngọ, Mùi, Thân, Dậu — `午未申酉`    |
| Tám (Dậu)                  | Tỵ, Ngọ, Mùi, Thân — `巳午未申`     |
| Chín (Tuất)                | Thìn, Tỵ, Ngọ, Mùi — `辰巳午未`     |
| Mười (Hợi)                 | Mão, Thìn, Tỵ, Ngọ — `夘辰巳午`     |
| Mười một (Tý)              | Dần, Mão, Thìn, Tỵ — `寅夘辰巳`     |
| Chạp (Sửu)                 | Sửu, Dần, Mão, Thìn — `丑寅夘辰`    |

**Chính chú giải `按` của sách** ghi `兵吉者皆太陽後四辰也`: tương quan bốn vị trí **sau** Thái Dương theo tháng, không phải `兵福/Binh Phúc` của Q4 Trực Kiến hoặc `兵寶/Binh Bảo` của Q4 Trực Trừ. Q6 giải thích quân dùng binh không vội vàng, biết tiến/lui; không tự thêm điều kiện tác chiến hoặc chọn ngày hiện đại. Q10 Hán WYG_010-22b có nhắc Binh Cát trong phạm vi việc quân sự, nhưng **không tự đưa quyền phô chú toàn ngày**.

## Phạm vi rất hẹp của phép đọc Q11

Ba Nghi nguyên bản có **tên riêng 兵吉**: **§20 安撫邊境** (An phủ biên cảnh), **§21 選將訓兵** (Chọn tướng luyện binh), **§22 出師** (Xuất sư). Việt Tập I in p849–850; Hán Q11 WYG_011-11b..12a. Chỉ chuyển ba **lá nguồn Nên này** từ `UNKNOWN` sang `KHOP_DIEU_KIEN`/`KHONG_KHOP_DIEU_KIEN` khi biết trọn Chi tháng theo tiết khí ổn định cả ngày và Chi ngày. **Không** tự mở các lá Binh Phúc, Binh Bảo hay Binh Cấm/Đại Sát/Chuyên Nhật/Phạt Nhật còn thiếu oracle/điều kiện hướng quân địch của Q4. **Không** tạo factor legacy, không tạo bộ chọn ngày quân sự, không dự đoán giờ tốt.

Bộ Q11 source compiler dùng `doiChieuBinhCatNguonQ6` trong **chính một Q10/Q11 source bundle**, một lần gọi factor/ngày. Ngày có giao tiết đổi Chi tháng: trả `CHUA_DU_CHUNG_CU` **cho toàn ngày** dù chiều/trưa có một Chi tháng. Các kết quả không có `duocKetLuanNgay=true`.

**Chứng thư độc lập:** 12 bảng chép trực tiếp từ hình Việt và Hán nguồn, **12×60 = 720** tổ hợp (240 khớp, 480 không), cùng **3 lá Nên Q11** mỗi ca; 365 ngày thực năm 2026 với một factor pass; 12 giao Jie ×3 IANA ×3 lá = **108 ca UNKNOWN**; kiểm giả bảng gốc, giả tên `兵吉→兵福`, giả SHA, giả ngày, giả source Yi và Q10 verdict. Hán SHA/folio được kiểm từ byte ghim. Không hardcode kết quả theo từng ngày.

**Sau phép nguồn Binh Cát** tại 29/11/2026: Q11 vẫn **41/73 mục đủ toàn bộ điều kiện nguồn**, vì ba mục quân sự vẫn thiếu những lá khác; nhóm UNKNOWN từ 20 xuống **19**, số lá từ 52 xuống **49**. Đó **không** là 41 ngày tốt hoặc 41 việc nên làm. Q10 **0/31** khoản có oracle toàn ngày cân cát–hung và ngoại lệ; Q11 chưa có phép quyết định ngày quân sự.
