# Q10 刼煞 — ngoại lệ có hiệu lực thật trên ngày Thu tháng Dần/Thân

Ngày 02/12/2026. Đây là **phép điều chỉnh một lá Kị Q11 theo đúng Q10 gốc**, không phải bậc ngày hay kết luận chọn ngày.

## Chứng bản

- Bản Việt người dùng cung cấp, **Tập I in tr.798–799/PDF805–806**, đã mở trực tiếp ảnh: bốn tháng Dần/Thân/Tị/Hợi khi gặp Kiếp Sát đều có ngày Thu, riêng **Dần/Thân còn là Lục Hợp**, nên **chỉ còn Kị an phủ biên cảnh, tuyển tướng huấn binh, xuất sư, cầu y chữa bệnh; các việc khác không Kị vì Kiếp Sát**.
- Bản Hán ghim SHA 48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5 tại **Q10 WYG_010-39a..40a**: 寅申巳亥月值收日為月令長生, 寅申月又值六合止忌安撫邊境選將訓兵出師求醫療病餘皆不忌, lời giải 寅申月又值六合生則不絶合則不刼.
- Bản Hán Q11 SHA b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be có lá nguyên văn **劫煞** trong các mục liên quan; Q10 dùng glyph **刼煞**. Không thay đổi dấu vết mệnh đề nguồn Q11 (raw), mà **bổ sung phép điều chỉnh Q10**.

## Phép luận thực thi trên ngày

Module apps/api/src/evaluation/q10-kiep-sat-thu-source-exception.ts chỉ xét khi **đồng thời** đúng Trực Thu trọn ngày, tháng tiết Dần/Thân, và chứng thư Q11 của **đúng việc** xác nhận Kị 劫煞 khớp. Nếu có giao tiết hoặc mệnh đề chưa đủ nguồn, tuyệt đối không dùng ngoại lệ.

| Việc Q11                                                                 | Kết quả của riêng Kị Kiếp Sát trên ngày Thu Dần/Thân     |
| ------------------------------------------------------------------------ | -------------------------------------------------------- |
| §20 An phủ biên cảnh                                                     | **Giữ Kị** nguồn Kiếp Sát                                |
| §21 Tuyển tướng huấn binh                                                | **Giữ Kị** nguồn Kiếp Sát                                |
| §22 Xuất sư                                                              | **Giữ Kị** nguồn Kiếp Sát                                |
| §36 Cầu y chữa bệnh                                                      | **Giữ Kị** nguồn Kiếp Sát                                |
| §51 Khai thị và việc khác có lá nguồn 劫煞, không nằm trong bốn mục trên | **Bỏ riêng Kị do Kiếp Sát** theo chữ 餘皆不忌            |
| §58 có cấu trúc việc con riêng trong nguồn                               | **Chưa tự xóa Kị cho toàn đề mục**, giữ biên phạm vi con |

Ngày **06/02/2026** (Asia/Ho_Chi_Minh) đã chứng: tháng Dần, Trực Thu, Kị **劫煞** nguyên Q11 khớp ở §51 và bốn mục quân/y. Sau phép luận gốc Q10, **§51 được bỏ riêng Kị Kiếp Sát**, **§20–22 và §36 vẫn giữ**. Trên §51 còn những Kị nguồn khác; **bỏ một Kị không đồng nghĩa được chú Nên hoặc ngày đã tốt**.

Phép luận đã nối vào **cùng q10-six-grade-conditional-day.ts**, ba API nguồn ngày/khoảng/trang, và giao diện J2/J4. Bộ kiểm phía web chỉ chấp nhận miễn đúng nhân tố nếu chứng thư nguồn Q11 Kị khớp, tháng Dần/Thân và Trực Thu đã chứng; không cho tự mở quyền bỏ Kị khác. Vẫn duocPhepBoKyKhac=false, duocPhepPhoChu=false, duocKetLuanNgay=false.

Test ghim nguyên văn Hán, đối chứng 731 ngày thực 2026/2028, ngày giao tiết không kết luận, bốn nhóm giữ Kị, việc con §58, bản Q11 giả; không sử dụng phép đếm cát–hung tự đặt để xếp ngày.

## HTTP thật — đối chiếu ngày/khoảng/phân trang trên 06/02/2026

Đã chạy trực tiếp API đã build trên cả ba endpoint cho **sáu mục Q11**. Cả sáu mục đều có lá Kị Kiếp Sát **劫煞 khớp gốc Q11**. Sau điều chỉnh nguồn Q10:

- §51 Khai thị: bỏ **đúng** Kị Kiếp Sát, không xóa Kị khác.
- §§20, 21, 22, 36: vẫn **giữ** Kị Kiếp Sát vì thuộc bốn nhóm quân sự/chữa bệnh mà nguyên thư ghi.
- §58 có việc con: **chưa khóa** phạm vi xóa Kị, không tự xóa ở toàn đề mục.

Chứng thư của cả sáu mục **giống từng trường** giữa day-source-evidence, activity-source-range và activity-source-pages, quyền phô chú và kết luận ngày luôn FALSE, không có ngày nào được chọn.
