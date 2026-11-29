# D4 — Sửa ranh chứng cứ Thổ vượng: **Q1 đang trong 18 ngày** ≠ **Q11 土王用事後**

**Trạng thái: ĐÃ SỬA FAIL-CLOSED.** Phép tính Q1 vẫn đúng phạm vi lịch dân sự; chứng cứ Kị Quyển 11 **không còn được tạo sai** từ cờ “đang Thổ vượng”. Không mở phán quyết ngày.

## Hai mệnh đề khác nhau trong cùng hệ sách

- **Quyển 1:** `惟土居無所定乃於四立之前各旺一十八日`. Bản Việt Tập I trang in **83**. Nêu bốn kỳ Thổ vượng, mỗi kỳ 18 ngày **trước** bốn tiết Lập. `TinhLichService.tinhCacKhoangThoVuong` chuyển sang khoảng ngày dân sự IANA `[ngày Lập − 18, ngày Lập)`. Đây là chứng cứ **đang trong kỳ** theo quy ước ngày của dự án.
- **Quyển 11:** §55 `修置産室`, §68 `栽種`, §71 `破土` và nhiều mục khác ghi Kị `土王用事後` (**sau Thổ vượng**), không phải `土王用事中` (**trong Thổ vượng**). Nguyên văn Hán đã pin `KR3g0051_011.txt`, lần lượt tại WYG_011-21b, 24a, 25b; các bản Việt Tập I in trang 858, 861, 862. [Sổ ngữ pháp 73 mục](d4-q11-original-han-grammar-ledger.md) nhận diện `土王用事後` tại **15 mục**.
- Các lịch pháp cổ và phép chuyển mốc sang ngày dân sự cần đối chiếu từng bước; **không đủ bằng chứng để đồng nhất chữ “後” với boolean `dangThoVuong=true`**. Đây là **sai nghĩa**, không phải chỉ thiếu một oracle cát/hung.

## Sửa ngay trong lõi

- `ChungCuThoVuongQ11` vẫn chứa **đúng bốn khoảng** Q1 và nguồn ngày/múi giờ để kiểm chứng, từ chối chứng cứ giả: thiếu kỳ, sai thứ tự, sai độ dài, cờ boolean mâu thuẫn.
- `q11-source-grammar-boundary.ts` đối chiếu ngay **chữ Hán `土王用事後` và offset** với điều kiện `THO_VUONG`; báo `AFTER_EARTH_REIGN_NOT_DURING_18_DAYS`. `q11-native-fact-witness.ts` **không phát raw Kị** từ trạng thái “đang” cả trong lẫn ngoài kỳ; tăng `soRuleChuaDuPhuongPhap`. Ngày “không trong kỳ” cũng **không tự chứng minh không Kị**.
- `q10-q11-source-consistency.ts` từ chối cả bản bundle bị sửa để **bơm một raw Kị giả**, ngay khi chuỗi chữ Hán/nguồn Q11 và ngày lịch có vẻ khớp. Ngữ pháp nguồn là cổng bắt buộc sau chứng cứ lịch, không chỉ là cảnh báo UI.
- Với cùng ngữ pháp chưa khóa, `又…與…併者` không được tách thành Nên đơn lẻ; `止宜/止忌` không mở Nên/Kị khi chưa chọn phạm vi công việc; khoảng tiết khí §63/65/66 không được đọc như một ngày Trực độc lập trước khi xác định mùa; ghi chú dẫn PC10 không tự phát Kị mới.
- Hai truy vấn **ngày→việc** và **việc→ngày** vẫn đi qua **một** source bundle/cùng cổng và không có kết luận ngày tốt/xấu.

## Bộ oracle / hồi quy

Các tests kiểm:

1. Ranh 4 kỳ Thổ vượng năm 2026 ở **ba múi giờ** và ngày kề trước/sau kỳ. Phép tính Q1 đúng nhưng **raw witness Q11 cho chữ “後” luôn UNKNOWN**, không lấy trong kỳ làm Kị.
2. §55/68/71 có đúng nguyên văn Hán và refs Q11, không còn nhãn Kị phát nhầm; nguồn giả/thiếu lịch bị chặn.
3. Hai hướng tra ngày/việc không biến 18 ngày Q1 thành 18 ngày Kị Q11.
4. Ngữ pháp ghép `又`, hạn việc `止`, khoảng tiết khí, nguồn dẫn Q10 vẫn cần bằng chứng riêng. Cổng kiểm nhất quán không nhận witness giả mạo.
5. Toàn bộ `daKhoaToanBoMucQ11=false`, Q10 phô chú vẫn thiếu full oracle, production legacy không thay.

**Tiếp theo để thật sự tính chữ “sau”:** phải đối chiếu Q1, các ghi chú Q5/Q10/Q11 và bản Việt về mốc bắt đầu/kết thúc của “後”, xử lý ngày giao tiết và múi giờ bằng oracle độc lập, rồi mới được mở phương pháp nguồn. Không lấy phép kéo dài hoặc lật cờ 18 ngày làm lời giải mặc định.

Nguồn liên quan: [Thổ vượng tổng quan](tho-vuong.md), [ngữ pháp Q11](d4-q11-original-han-grammar-ledger.md), [Q10/Q11 cùng ngày](d4-q10-q11-source-consistency-gate.md).
