# D4 / PC01 — Q11 §33 伏社日: chỉ phủ định ngoài những khoảng Q12 có thể Phục/Xã

**Khảo chứng trực tiếp ngày 01/12/2026. KHÔNG xác nhận ngày Phục/Xã dương tính; KHÔNG khuyên ngày tắm gội hoặc bất kỳ giờ nào.** Điều kiện gốc §33 là **một Kị** `忌伏社日` trong Quyển 11, chứ không phải một phép thêm Kị của Q10 đã được cân.

## Hai bản nguồn thật được mở lại

- **Việt canonical Tập I, Quyển 11 in 853/PDF860**, mục **TẮM GỘI (沐浴)** ghi Nên 5 mệnh đề và **Kị “Phục, Xã nhật”**. **Hán pinned Q11 WYG_011-15b**: `宜除日解神除神亥子日`, `忌伏社日`.
- **Việt canonical Tập I, Quyển 12 in 870/PDF877** đã mở lại dưới dạng ảnh PDF: **Hai Xã** theo _ngày Mậu gần hai phân (Xuân phân, Thu phân)_; chú thích truyền bản khác dùng **ngày Mậu thứ năm sau Lập Xuân/Lập Thu**, **không được tự hòa giải**. **Tam Phục**: sau Hạ chí Canh 3 = sơ phục, Canh 4 = trung phục; sau Lập Thu Canh đầu = mạt phục; nếu đúng ngày tiết là Canh thì tính nó.
- **Hán pinned Quyển 12 `KR3g0051_012.txt`, SHA256 `0583e8a3b3b07435d3aba8d56d0387bac5f5621dd183447ad22640b0ea0e61cb`**, folio **WYG_012-10b**:
  - `二社　歴例曰二分前後近戊為社`
  - `三伏　夏至後三庚為初伏四庚為中伏立秋後初庚為末伏如庚日夏至即為初庚庚日立秋即為末伏`
- File gốc Hán Quyển 12 được **thêm nguyên 491 dòng vào source-archive** với chính SHA đã có trong `HAN_CORPUS_MANIFEST`. Không lấy mẫu từ một lịch mạng hoặc mã hóa lại chữ Hán.

## Khác biệt nguồn buộc giữ UNKNOWN

`q12-two-she-source-proof.ts` trước đây đã chứng thực Quyển 12 bằng **shadow comparator** và tìm thấy Xuân phân **20/03/2026 có hai ngày Mậu cách đều năm ngày: 15/03 và 25/03**. Mã production `tinhCacNgayPhucXa` dùng **Mậu thứ năm sau Lập**, đôi khi **khác** phép gần phân gốc. Không được chọn 25/03 chỉ vì trùng lịch production; không chuyển comparator shadow thành oracle Ji trực tiếp. Các mốc Tam Phục có thể còn chỉ **khởi đầu những kỳ Phục**, không chứng thư đầy đủ chiều dài kỳ Phục từ trang Q12.

Vì vậy phép đọc Q11 §33 **không dùng 5 ngày legacy để phát `KHOP_DIEU_KIEN` hay `KHONG_KHOP_DIEU_KIEN` từng ngày**. Thay vào đó, xây dựng **tập siêu phủ bảo thủ** (overinclusive) chỉ nhằm **chứng chắc chắn KHÔNG CÓ**:

| Khả năng theo Quyển 12           | Khoảng **có thể** được giữ UNKNOWN                               | Lý do an toàn                                                                       |
| -------------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Ba Phục, có thể kèm thời kỳ Phục | **Hạ chí −1 ngày → Lập Thu +60 ngày** (ngày dân sự theo múi giờ) | Rộng hơn cả ba mốc Canh và khoảng sau mạt phục, **không** khẳng định độ dài kỳ Phục |
| Xuân Xã                          | **Xuân phân ±8 ngày**                                            | Chứa mọi Mậu gần phân ≤5 ngày, gồm **cả hai** khi hòa                               |
| Thu Xã                           | **Thu phân ±8 ngày**                                             | Chứa mọi Mậu gần phân và các sai khác ngày dân sự quanh giờ tiết                    |

Nếu ngày **ngoài cả ba** khoảng rộng, **Kị gốc `伏社` chắc chắn không khớp** theo các mốc của Quyển 12: `KHONG_KHOP_DIEU_KIEN`. Trong bất kỳ khoảng nào, kể cả ngày trùng một Canh/Mậu hoặc ngay tại ngày Jie: **`CHUA_DU_CHUNG_CU`**. Không bao giờ trả `KHOP_DIEU_KIEN`. **Các khoảng là rào loại trừ bảo thủ do triển khai, KHÔNG phải các ngày/tên lễ được sách quy định**, không được dùng làm oracle Phục/Xã tích cực.

## Cổng nguồn và đường triển khai

- `q11-q12-fu-she-negative.ts` chỉ dùng **chính `TinhLichService.tinhThoiDiemTietKhi`** đang dùng ở Q1/Q10, rồi đọc ngày dân sự theo múi giờ. Không tạo lịch Can Chi/âm lịch/định ngày Phục/Xã thứ hai, không tính lại factor pass.
- `q10-q11-source-day-bundle.ts` tính một chứng thư âm tính Q12 trước biên dịch **cùng Q11 source compiler 73 mục**; `q11-native-fact-witness.ts` đưa vào đúng một leaf `YEU_TO:伏社` của §33; `q11-original-section-closure.ts` kiểm exact `忌伏社日`.
- Legacy raw rule Phục/Xã vẫn **không có oracle dương tính** và tiếp tục được đếm **thiếu phương pháp**, kể cả khi mệnh đề **nguyên thư** đã được nguồn Q12 phủ định. Cổng so sánh trace chấp nhận đúng một chênh hẹp **chỉ §33 có Kị FALSE**, không mở phép ghi nhận `nenCoChungCu`/`kyCoChungCu` dương tính.
- `kiemTraTinhNhatQuanNguonQ10Q11` kiểm cấu trúc khoảng âm tính, nguồn/ID/ngày/múi giờ, kiểm lại **nguyên mốc tiết** khi có calendar; phát hiện giả sửa cả chứng thư Q11 lẫn khoảng Q12. Truy vấn ngày→việc và việc→ngày dùng **chính một** chứng thư.

## Quy mô kiểm thử và tình trạng PC01

Test độc lập kiểm SHA và câu chữ Hán Q12, shadow Hai Xã 2026 hai Mậu, **365 ngày dân sự**, 12 Jie ×3 múi giờ, các năm **2000,2001,2020,2026,2027,2030** kiểm cả ba Canh nằm trong siêu khoảng và **tất cả** các ứng viên Mậu gần phân nằm trong siêu khoảng, 29 ngày tra hai chiều, một factor pass, test chống giả cả proof/bundle và giả một Kị dương tính. Tests §33/PC01/HTTP / 73 Q11 cập nhật; không sửa thuật toán legacy Hai Xã.

**Mẫu riêng ngày 29/11/2026, Asia/Ho_Chi_Minh:** ngoài toàn bộ siêu khoảng Q12, do đó **chỉ leaf Kị `伏社`** của Q11 §33 nhận **KHONG_KHOP**, còn 5 Nghi độc lập đã có oracle ngày. Số mục Q11 có đủ kết quả mệnh đề nguồn **51/73→52/73**, nhóm/lá UNKNOWN **6/23→5/22**, **không phải 52 hoạt động có thể chọn ngày**. Trên ngày bên trong khoảng, §33 vẫn UNKNOWN.

**Chưa hoàn thành dự án:** 15 Kị `土王用事後` và 4 Nghi `母倉` thiếu phép xác định chữ “sau” Q1/Q5; §2 chú thích `禄空/上朔`, §36 `朔弦望`, §38 `血忌` còn không đủ độc lập; **Q10 vẫn 0/31** full-day balancing/exception oracles và D4/D5 **PARTIAL**. Không mở kết luận ngày/giờ tốt.

**CẬP NHẬT AN TOÀN NGUỒN 01/12/2026 (bảo lưu chú thích Việt Q12):** [Xem ảnh gốc và giải thích năm vùng UNKNOWN](d4-q12-two-she-viet-editorial-alternative-negative-guard.md). Chính văn Hán Q12 là Mậu gần **hai phân**, nhưng chú thích Việt I in870/PDF877 có phương án Mậu quanh **Lập xuân/Lập thu**, đồng thời ghi cần khảo cứu. Để không khẳng định thiếu Phục/Xã sai khi xét Q11 §33, thêm **hai vùng bất định riêng ±8 ngày** quanh hai Lập trong khi giữ nguyên chính văn Hán hai phân ±8 và vùng Phục bảo thủ. Ngày Lập xuân 04/02/2026 từ **KHONG_KHOP** chuyển thành **UNKNOWN** riêng nguồn Phục/Xã; tuyệt đối không tạo Kị dương tính, không giải hai ngày Mậu cùng gần phân, không chọn ngày. Các số 73/73 văn bản Q11, 56/73 đủ phép nguồn ngày mẫu 29/11/2026 và Q10 0/31 giữ nguyên.
