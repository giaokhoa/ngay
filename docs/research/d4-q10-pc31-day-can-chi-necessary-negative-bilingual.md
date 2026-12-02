# Q10 PC31 — chỉ PHỦ ĐỊNH phép ngoại lệ ở Can Chi ngày ngoài tám cặp Hán

**02/12/2026. D4 source-only; NOT a full-day Q10 exception/balancing oracle.**
**Issue #388 REMAINS OPEN; không tạo ngày/giờ tốt, không xóa Kị của việc gốc.**

## Mở lại hai nguồn đúng vị trí

- Bản Việt **Tập I, Quyển 10, in trang 837, PDF trang 844** người dùng cung cấp, đã mở ảnh quét trang gốc. Câu cuối liệt kê **bảy** cặp: tháng 2 Giáp Tuất; 4 Bính Thân; 6 Giáp Tý; 8 Canh Thìn; 9 Tân Mão; 10 Giáp Tý; 12 Giáp Tý. Không có tháng 7 Mậu Thân.
- Hán pinned KR3g0051_010.txt, SHA256 **48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5**, **WYG_010-77a**: 二月甲戌四月丙申六月甲子七月戊申八月庚辰九月辛夘十月甲子十二月甲子徳合與赦願所㑹之辰諸事不忌. Hán có **tám** cặp, chữ gốc **夘**, trong đó **tháng 7 Mậu Thân** không được in tại bản Việt. Trước câu này là PC30 Nguyệt Yếm (Hán) so với Nguyệt Kiến (Việt), không hòa giải tự động.

Không phải tám kết quả ngày, mà là tám cặp có điều kiện tháng–Can Chi và Đức/Hợp/Xá/Nguyện. Tập Hán có **sáu** Can Chi ngày phân biệt: **甲戌, 丙申, 甲子, 戊申, 庚辰, 辛夘**; 甲子 xuất hiện ba lần ở các tháng 6/10/12. Tập được IN ở Việt chỉ có **năm** Can Chi ngày phân biệt, thiếu **戊申**.

## Phép nguồn thật sự chứng minh được

Với cùng phép Can Chi ngày dân sự đang dùng chung trong project:

1. Ngày có Can Chi nằm **ngoài** sáu cặp Hán thì điều kiện CẦN để thuộc ngoại lệ PC31 **không khớp** (KHONG_KHOP_DIEU_KIEN); vì không có hàng Hán nào cho Can Chi đó, bất kể tháng là tháng lịch nào, tháng nhuận ra sao, hoặc đồng hội Đức/Hợp/Xá/Nguyện thế nào.
2. Ngày có một trong sáu cặp Hán thì **CHƯA ĐỦ CHỨNG CỨ**, không phải khớp ngoại lệ. Còn phải chứng tháng âm nguyên sách, điều kiện Đức/Hợp/Xá/Nguyện và phép cân thứ tự Q10.
3. Với chữ in Việt, riêng ngày **戊申** không khớp điều kiện CẦN của **danh sách bảy cặp Việt**, nhưng là **ứng viên chưa rõ** của bản Hán. Đây là một **bất đồng chứng bản**, KHÔNG là phép loại trừ song bản hoặc bằng chứng giải quyết dị tự.
4. Quy tắc này KHÔNG phụ thuộc chi tháng theo Tiết tại giữa ngày và KHÔNG được đổi ngày Kị thành không Kị, hoặc ra quyết định Nên/Kị của một công việc. Trên ngày giao Jie, Can Chi ngày dân sự vẫn kiểm được trong mô hình nguồn này, nhưng **tháng nguyên sách và kết quả Q10 vẫn UNKNOWN**.

Mã nguồn thêm ketQuaCanChiCanThietHan, ketQuaCanChiCanThietViet, nguồn hai bản và phamViLoaiTru vào chính chứng thư Q10 PC31 sẵn có (q10-pc29-pc31-source-candidates.ts), được xuất qua một Q10/Q11 source-day bundle đang có. Không dựng evaluator, không thêm factor pass, không đổi public date-selection APIs và không xóa bất kỳ Kị nào.

## Independent source tests

Fixture chép TỰ ĐỘC LẬP tám bộ Hán, bảy bộ Việt; kiểm đúng SHA của archive, nguyên WYG_010-77a và đúng chữ 夘. Kiểm 12 chi tháng theo tiết × 60 Can Chi **720 trường hợp**: đúng **54/60** ngày Hán bị loại trừ theo Can Chi và **55/60** ngày của danh sách Việt, với **戊申** chưa rõ phía Hán. Kiểm 731 ngày dân sự 2026+2028 (gồm năm nhuận) khi bật/tắt cờ ngày giao tiết; mọi trùng hàng vẫn UNKNOWN, mọi ngày ngoài hàng chỉ FALSE cho _ngoại lệ PC31_.

Kiểm 12 ngày giao tháng Jie ×3 IANA múi giờ bằng **bundle Q10/Q11 thực**, giữ một factor pass/date. Kiểm 29 ngày tra hai chiều Q11, chứng thư PC31 độc lập không dùng lại factor. Cổng kiemTraTinhNhatQuanNguonQ10Q11 phải chặn cả chứng thư bị sửa nguồn Hán/Việt, sửa FALSE→UNKNOWN và ngược lại, sửa quyền xóa Kị.

Kết quả **không tăng** Q10 full-day balancing oracle **0/31**, không giải quyết #377/#390/#395, không biến 56/73 Q11 source-day trên mẫu 2026-11-29 thành kết luận tuyển trạch. Đây là phép PHỦ ĐỊNH điều kiện cần của **một khoản ngoại lệ**, không phải dấu hiệu ngày tốt.
