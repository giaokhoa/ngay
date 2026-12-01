# D4 / PC01 — Tích hợp phủ định Nghi mùa vụ Q11 §§63/65/66 vào cùng chứng thư gốc

**Khảo chứng trực tiếp 01/12/2026:** Việt Tập I **in 860/PDF 867** (ảnh trang gốc) và Hán Q11 nguồn ghim **WYG_011-23b–24a**, SHA256 file `KR3g0051_011.txt` = `b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be`. Phạm vi **điều kiện cần để loại trừ một Nghi ghép**; **không** cấp Nghi, Kị, giờ hay kết luận ngày.

## Ba câu nguyên thư phải giữ một mệnh đề ghép

| Mục Q11      | Việt Tập I in860, tên việc | Nguyên Hán thuộc dòng 宜     | Nghĩa logic kiểm chứng được                                                               |
| ------------ | -------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------- |
| **§63 伐木** | Chặt cây, đốn gỗ           | `宜立冬後立春前危日午日申日` | Khoảng **sau Lập Đông, trước Lập Xuân** **và** (Trực Nguy **hoặc** chi Ngọ **hoặc** Thân) |
| **§65 畋獵** | Săn bắt                    | `宜霜降後立春前執日危日收日` | Khoảng **sau Sương Giáng, trước Lập Xuân** **và** (Trực Chấp, Nguy hoặc Thu)              |
| **§66 取魚** | Đánh bắt cá                | `宜雨水後立夏前執日危日收日` | Khoảng **sau Vũ Thủy, trước Lập Hạ** **và** (Trực Chấp, Nguy hoặc Thu)                    |

Đây là đúng các **chuỗi gốc liền nhau**, không phải 3 tên Trực Nên tách riêng để chiếu ngày. Cấu trúc kiểm tra nhánh ngày/Trực đã có tại `q11-seasonal-necessary-predicate.ts` và khoảng tiết khí `q11-seasonal-source-interval.ts`; không đặt thêm thuật toán lịch.

## Thay đổi đường dữ liệu của một bundle

- Trong `lapBoChungCuNguonQ10Q11TheoNgay`, tính một lần **chứng cứ khoảng tiết gốc Q11** và **phủ định điều kiện cần** **trước khi** biên dịch chứng thư Q11. Cả hai dùng cùng `TinhLichService`, `TinhYeuToNgayService` đã tính **một** lần/ngày, và một chi tháng Q4.
- Truyền kết quả phủ định vào **chính** `lapChiMucChungCuNguonQ11` → `chungNhanTronMenhDeNguonQ11`, **chỉ** ba ID mệnh đề gốc nguyên thư. Nếu một thời hạn **hoặc** một nhóm Trực/Chi chắc chắn không khớp: kết quả mệnh đề Nên **`KHONG_KHOP_DIEU_KIEN`**. Ngược lại, kể cả khi cả hai toán hạng khớp, trả **`CHUA_DU_CHUNG_CU`**. **Không bao giờ** trả `KHOP_DIEU_KIEN` từ phép phủ định này.
- Ngày **đúng mốc tiết** chưa chứng được ranh cho cả ngày dân sự, khoảng luôn UNKNOWN; tuy nhiên nếu **Trực/Chi** được chứng **không khớp độc lập** thì AND vẫn có thể FALSE. Ngày giao Jie không cho giả kết quả Trực theo giờ trưa; chi ngày vẫn cố định và có thể cung cấp toán hạng. Nhiều múi giờ IANA được thử riêng.
- Các lời **Kị riêng** (§63 có 3, §65 có 7, §66 có 12) và các phép xác nhận nguồn của chúng không đổi. `daKhoaToanBoMucQ11TrongNgay` có thể thành true khi **tất cả mệnh đề nguồn** đều đã định, gồm một Nghi **FALSE**, **không** suy ngày là Kị hay được phép dùng. `duocKetLuanNgay=false` cố định; Q10 PC01 vẫn thiếu phép cân cát–hung và ngoại lệ.

## Kết quả kiểm thử & sổ trở ngại

Bộ kiểm `q11-seasonal-necessary-predicate.spec.ts` có **12 chi tháng ×60 Can Chi** ×3 điều khoản. Các test tích hợp xét **365 ngày thực 2026**, biên cả hai đầu tại **3 múi giờ**, **29 phép tra hai chiều**, nguồn Hán/Việt, một lần tính factors/ngày, và anti-tamper: giả Nghi TRUE, giấu một chứng cứ FALSE, hoặc giả sửa cả chứng thư và mảng phủ định đều bị cổng kiểm nhất quán từ chối.

**Snapshot PC01 2026-11-29, Asia/Ho_Chi_Minh:** trước ghép nguồn có **41/73** mục Q11 khóa điều kiện và **15 nhóm/37 lá** UNKNOWN (PR #375). Sau ghép vào chính chứng thư gốc có **44/73** mục khóa điều kiện, còn **12 nhóm/34 lá** chưa định trên **ngày khảo sát này**, do **ba mệnh đề Nghi** bị chứng **không khớp**, **không phải** vì đã mở quyền Nghi. Trên ngày khác một hoặc cả ba Nghi vẫn có thể UNKNOWN; **15 nhóm/37 lá** là lịch sử trước tích hợp, **không** là danh sách cố định cho mọi ngày.

Để mở một kết luận ngày tốt: vẫn cần oracle tích cực độc lập cho nhóm Nghi trong đúng mùa nếu muốn dùng, 15 Kị `土王用事後` và bốn Mẫu Thương `母倉` chưa đủ mốc `後`, Binh Phúc/Binh Bảo thiếu điều kiện quân sự, và **31 khoản Q10** chưa có full-day balancing oracle. Q10 **0/31**, D4/D5 **PARTIAL**, chưa chọn ngày/giờ tốt.
