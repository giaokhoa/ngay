# D4 Q10 專忌 — hai ví dụ Hán nguyên thư riêng việc, không là oracle ngày Kị

**02/12/2026. Đây là từ vựng chứng nguồn cho nguyên tắc loại trừ “專忌之日” trong sáu đẳng và ngoại lệ PC23. Không cấp phép ghi Kị, bỏ cân bằng hoặc chọn ngày. #388 còn OPEN (Q10 full-day 0/31).**

## Hai đoạn chứng Hán rõ chữ

Archive gốc `KR3g0051_010.txt`, SHA256 `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`. Không đánh đồng hai câu với bản Việt dịch trực tiếp cùng dòng, vì bản Việt Tập I chỉ đã có chứng riêng những khoản Phô chú 835–837; PC23 còn bị lược câu Hán.

- **WYG_010-27a**, trong đoạn `月建 (土府)`: `又為土府專忌營建宮室修宮室繕城郭築隄防興造動土修倉庫修置產室開渠穿井安碓磑補垣修飾垣墻平治道塗破屋壞垣栽種破土`. **Thổ Phủ** có đúng **15 cụm chữ Hán về công việc** ở vị trí này. Không tự suy ra “ngày Thổ Phủ Kị mọi việc”; không tự đồng nhất sửa cung thất với mọi hoạt động xây dựng khác.
- **WYG_010-37b**, trong đoạn Quyển 10 đối chiếu với `閉日`: `又為血支專忌針刺`. **Huyết Chi** minh thị **Kị riêng việc châm cứu**, không phải một phán Kị chung cho cưới hỏi, xuất hành, an táng hay các việc còn lại.

Văn Q10 **WYG_010-33b..34a** nói `除建破等日條例簡易及專忌之日無庸分别外餘分為六等`, vì vậy không thể tạo cờ ngày `coChuyenKy=true` rồi gán mọi Nên/Kị: phải chứng đúng **ngày + tên yếu tố + công việc hẹp + điều kiện Đức/ngoại lệ**. Q10 **PC23 WYG_010-76a** nói `如遇專忌之日則仍註忌` trong ngữ cảnh thương mại, nhưng **không được mượn ví dụ Thổ Phủ/Huyết Chi** để tự điền phần mệnh đề thương mại khi chưa có oracle đối tượng cụ thể. PC23 bản Việt **bị lược khoản**, giữ nguyên sai khác.

## Chứng thư mới

- `q10-scoped-special-taboo-source.ts`: **đúng hai** dòng Hán nguyên byte, 15+1 tên việc phân đoạn theo thứ tự, tham chiếu folio; không chọn ngày/Chi tháng/Trực, không tạo rule `NEN` hoặc `KY` và không thêm factor pass. Bảng có cờ nguồn `duocPhepGhiKy=false`, `duocPhepBoQuaCanBang=false`, `duocKetLuanNgay=false`.
- Trong `pc01.sauDangLoiDanNguon.haiViDuChuyenKyTheoViec`, nguyên 2 ví dụ từ vựng được kèm `chuaKhoaToanBoChuyenKyTheoViec=true`. **Hai ví dụ không được coi là danh sách mọi loại Chuyên Kị của toàn bộ 36 quyển**.
- Cổng nguồn chung Q10/Q11 tính lại chứng thư từ hàm nguồn và chặn thay tên yếu tố, trang Hán, công việc, trạng thái đầy đủ hoặc cấp phép phán ngày. Bộ mã nguồn hiện có vẫn chỉ tính đúng **một** lần yếu tố theo mỗi ngày.

## Kiểm thử và điều chưa giải

Đối chiếu SHA/folio gốc, chính xác 15/1 tên công việc Hán, byte nối hai câu `又為...`, sự khác biệt nguồn PC23; ba ngày thật gồm ngày giao tiết và 29 ngày Q10/Q11 một factor pass; anti-tamper từ cùng cổng Q10/Q11. **Không có bất kỳ ngày Kị, ngày Nên, giờ tốt hay hướng tốt nào được chứng nhận mới.** Q10 31/31 text nhưng 0/31 oracle toàn ngày; #377 (Thổ Vượng SAU), #390 (Can năm Thượng Sóc), #395 (Phục/Xã) vẫn OPEN.
