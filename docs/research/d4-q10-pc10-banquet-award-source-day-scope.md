# D4 — PC10: ngày Dậu Kị yến tiệc, không chú Nên chúc mừng ban thưởng

**Trạng thái: đã đối chiếu điều kiện Can Chi và phạm vi việc con, chưa phô chú hoặc phán ngày.**

## Chứng cứ đúng hai bản

Đã mở trực tiếp bản Việt canonical **Tập I trang in 835 (PDF page 842)**: “Phàm ngày Dậu kị yến tiệc, cũng không chú nên chúc mừng ban thưởng, thưởng người có công”. Hán **Quyển 10 WYG_010-74b / PC10** là: 凡酉日忌宴㑹亦不註宜慶賜賞賀. Giữ chữ 宴㑹 theo Q10, không âm thầm chuẩn hóa thành 宴會.

Đã mở trực tiếp bản Việt **Tập I trang in 848 (PDF page 855)** cho các mục **Chúc mừng, ban thưởng** và **Yến tiệc, họp họ hàng/bạn bè**. Hán **Quyển 11 §16 WYG_011-10b**, tiêu đề 宴會(㑹親友同/), có nguyên câu Kị kết thúc **酉日**; đây là **mục nguồn của điều kiện Kị**. Hán **Q11 §15 WYG_011-10a**, 慶賜賞賀 là **mục đích không chú Nên**. Hai mục không thể tráo đổi chỉ vì tên gần nhau.

## Một kernel, không tạo thêm bộ chọn ngày

Bổ sung khoản PC10 vào **cùng một source reader PC09/11** tại đường dẫn apps/api/src/evaluation/q10-q11-pc09-pc11-source-day-clauses.ts, không xây engine hay API riêng. Có **bốn quan hệ của ba khoản Q10**: PC09 có hai việc đích, PC10 có một việc đích §15 từ §16, PC11 có một việc đích §34. Parser kiểm chuỗi Hán gốc Q10, đúng phía 忌 Q11, đoạn chữ 酉日 tại offset, các heading §15/16, trang Việt/Hán và biểu thức Chi ngày Dậu. Ba trạng thái KHOP/KHONG_KHOP/CHUA_DU_CHUNG_CU là về **điều kiện ngày**, không về Nên/Kị toàn bộ việc.

Trường giao tiếp đã công khai trước đó giữ các tên lịch sử lienHeNgayCanChiQ10Q11, lienHeKhongChuNenPC09PC11 và phamVi PC09_PC11_CHI_DOI_CHIEU_NGAY_VA_PHAM_VI_CHUA_PHO_CHU, dù hiện chứa PC10, để không phá client. Định dạng mới vẫn **duocPhepBoChuNen=false** và **duocKetLuanNgay=false** trong mọi dòng. Ngay cả ngày Dậu khớp điều kiện cũng không cho phép bỏ Nên, vì phép cân/ngoại lệ toàn Quyển 10 chưa chứng thực.

API hiện có GET /book/volumes/11/day-source-evidence trả bốn quan hệ; khi chọn Q11:SECTION_15 chỉ trả **một quan hệ PC10**. Web kiểm mẫu Hán Q10/Q11 độc lập và không trình bày một ngày khả dụng.

## Test và chưa hoàn thành

Test nguồn kiểm đúng các ký tự khác biệt **㑹/會**, PC10 nằm ở WYG_010-74b, Ji 酉日 cuối câu §16 và target §15, thứ tự bốn quan hệ. Kiểm **60 Can Chi** (Tỵ 5/60, Dậu 5/60, Đinh 6/60), **365 ngày thực 2026**, **ba múi giờ IANA**, hai chiều giữ cùng source object, một lượt tính factor/ngày. Backend, API HTTP, web kiểm các phản chứng sai mã, sai phía nguồn, sai offset, sai ngày Dậu, giả quyền thực hiện phô chú hoặc mất dòng.

Độ phủ Q11 vẫn **7/73 đủ văn bản song bản; 6/73 đủ tất cả predicate trên ngày ổn định**. Quyển 10 vẫn **0/31 khoản đã khóa đủ phép cân toàn ngày**. Vì vậy kết quả này **không** phải một “khoản Phô chú đủ vận hành”, không được suy ngày Nên/Kị hoặc quyết định ngày chọn.

Liên hệ: [PC09/11](d4-q10-pc09-pc11-source-day-scope.md), [cổng nguồn Q10/Q11](d4-q10-q11-source-readiness-gate.md), [source-policy](../source-policy.md).
