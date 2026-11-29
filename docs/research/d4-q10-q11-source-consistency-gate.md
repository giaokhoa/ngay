# D4 — Cổng kiểm **nhất quán nguồn Q10/Q11 cùng ngày** trước khi dùng chứng cứ

**Trạng thái:** lớp kiểm định read-only và fail-closed của **một** bộ chứng cứ nguồn theo ngày; **không** phải một evaluator, không phải cổng mở nguồn cho API chọn ngày.

## Vì sao cần cổng này

Hán Quyển 10 `鋪註條例` xác định cách ghi lịch sau khi cân cát–hung, còn Hán Quyển 11 `用事` là các điều kiện Nên/Kị **gốc** cho từng Dụng sự. Khi đọc hai quyển theo **cùng một ngày**, không thể xảy ra các mâu thuẫn như:

- Q10 ghi **không có Nguyệt yếm** nhưng Q11 lại nói có raw Kị từ `月厭` trên cùng ngày;
- Q10 ghi **không Vãng vong** nhưng Q11 `§64 捕捉` có raw Kị `往亡`;
- Q11 ghi Nên từ Trực **Thu** trong lúc Trực theo Q4 tại cùng ngày là **Chấp**;
- Q11 có chứng cứ ngày âm **15** nhưng cùng bundle ghi ngày âm **12** theo Sóc;
- Q11 bị chèn Kị `土王用事後` dựa chỉ vào cờ Q1 **đang trong** 18 ngày Thổ vượng trước Lập. Chữ “sau” của Q11 chưa được chứng minh, kể cả khi lịch Q1 hoàn toàn đúng;
- Chỉ mục 73 mục bị thay tên, mất danh sách nguyên bản hoặc tự gắn cờ **đã giải đầy đủ**.

Các sai lệch này cần **bị chặn trước** khi cấp dữ kiện vào phép cân Q10 tương lai.

## Thay đổi trong một bộ luận nguồn

Thêm `kiemTraTinhNhatQuanNguonQ10Q11` và **gọi ngay trong** `lapBoChungCuNguonQ10Q11TheoNgay` trước khi trả kết quả. Không thêm endpoint hay vertical; không phát triển một phép xét Nên/Kị mới.

Cổng kiểm chỉ đọc và so:

1. **Ngày và múi giờ** Q10 khớp ngày dân sự Sóc Q11 và Thổ vượng Q11; Chi ngày cùng một `TinhLichService`.
2. **Một lần** tính factor đúng phạm vi `D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT`; vẫn chỉ là raw witnesses.
3. Q10 PC15 `往亡`, PC16 `月厭` và PC27 `開日` không được tự mâu thuẫn với ngữ cảnh nguồn, bảng thần sát/Trực và guard ngày giao tiết.
4. **Đúng 73 section Hán theo thứ tự nguyên bản**. Các tập `maMucCoNenChungCu` và `maMucCoKyChungCu` phải đồng bộ với danh sách witness từng section; không cho `daKhoaToanBoMucQ11=true` khi nguyên bản chưa đủ oracle.
5. Mỗi trace nguyên bản Q11 phải có source refs **Quyển 11 đúng `tenHan`**, đã xác minh, không pha Q10.
6. Mỗi `YEU_TO` được chứng minh phải nằm trong **cùng factor-result**; riêng `月厭`/`往亡` phải nhất quán với Q10 và không được có witness **cả ngày giao tiết đổi tháng**.
7. `TRUC` khớp Trực Q4 tại ngày ổn định; `CAN_NGAY`/`CHI_NGAY` khớp Can Chi ngày dân sự; `NGAY_AM` khớp nguồn Sóc. **`THO_VUONG`: cửa sổ Q1 đang Thổ vượng không chứng minh chữ Q11 `土王用事後`. Mọi raw witness mạo nhận chữ “sau” bị cổng ngữ pháp chặn, dù cờ Q1 đúng.**
8. Mất bất kỳ bất biến nào thì **throw/fail closed**, không lặng lẽ sửa dữ liệu và không cấp một kết luận “ngày tốt”.

Kết quả vẫn có `soLanTinhYeuToNgay:1`, `q10`, `q11`, nguồn ngày âm, Thổ vượng, và `phamVi` source-only. Không xuất `ngayTot`, `xepLoai`, `chuKy` phô chú cuối.

## Kiểm thử

10 tests `q10-q11-source-consistency.spec.ts`:

- 30 ngày thực tháng 11/2026 và ngày Lập Xuân 2026 ở ba múi giờ đều **không mâu thuẫn**.
- Cố ý làm sai Nguyệt yếm Q10 trong khi Q11 §72 có raw Kị, và sai Vãng vong Q10 trong khi Q11 §64 có raw Kị → **phải từ chối**.
- Cố ý thay Trực, ngày âm Q11 hoặc chèn Kị `土王用事後` từ nguồn lịch chỉ có cờ đang Thổ vượng Q1 → **phải từ chối**.
- Q11 có trace Q5 Ô phệ nhưng danh sách factor dùng chung không có sao đó → **phải từ chối**.
- Thay heading 73 mục, xóa kết quả chỉ mục hoặc đổi `daKhoaToanBoMucQ11` sang true → **phải từ chối**.
- Trộn ngày hoặc múi giờ giữa Q10/Q11, hoặc mạo nhận bundle “đã verified best date” → **phải từ chối**.

**Giới hạn:** cổng nhất quán không chứng minh có đủ tất cả Q11 rules. Nó cũng không cân cát–hung, không giải hết 31 điều lệ Q10, không thay ngoại lệ `遇德猶忌`, không xét Q33/Q34 nếu không có người/hướng, và không thay `calendar/date-selection` production.

Xem [kiểm nhất quán các thần sát theo Trực Q4](d4-q11-q4-officer-factor-witness.md),
[một bundle Q10/Q11](d4-q10-q11-one-day-source-bundle.md), [chỉ mục 73 Q11](d4-q11-one-book-index.md), [Thổ vượng Q11](d4-q11-earth-reign-witness.md), [ngày âm Q11](d4-q11-lunar-day-witness.md).
