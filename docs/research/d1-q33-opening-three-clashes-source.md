# D1 / Q33 — Ba loại xung và phạm vi bảng 60 cặp tương chủ

Đã đọc **trực tiếp hình trang in 739**, tương ứng **PDF trang 742 của Tập II** (_Hiệp Kỷ Biện Phương Thư_, “Bàn về tương chủ”), và đối chiếu **nguyên văn Hán** `KR3g0051_032.txt`, tờ **WYG_032-38a** của `論相主`. Hán được kiểm tra bằng SHA-256 manifest `adef32b89b2d117ec9800a0fef043ee40471db459561852de661f0d44acb5b87`. Không dùng OCR làm nguồn quy tắc.

**Điểm then chốt:** bảng **60 cặp** bắt đầu ở Hán tờ WYG_032-38b, nhưng ngay trước bảng sách còn nói về **hai loại xung** mà bản Hán viết rõ **không liệt kê trong bảng** (`故不列表`). Vì vậy “không tìm thấy một cặp trong 60 dòng” **không chứng minh** cặp đó không thuộc một điều cần tránh khác trong sách.

| Nội dung trong trang in 739                                        | Dẫn Hán chính xác / WYG_032-38a                      | Ví dụ, quan hệ với 60 dòng                                                                           |
| ------------------------------------------------------------------ | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Thiên khắc địa xung**                                            | `天尅地衝年月日時如甲子忌` và `庚午之類`             | Giáp Tý / Canh Ngọ; **không nằm trong 60 dòng**                                                      |
| Bản Việt gọi **thiên tựa địa xung**; Hán viết **`天比地衝`**       | `天比地衝年月日時如甲子忌甲午`                       | Giáp Tý / Giáp Ngọ; **không nằm trong 60 dòng**; giữ nguyên tên từng bản                             |
| **Ngày táng** có Nạp âm khắc Nạp âm Hóa mệnh và địa chi tương xung | `又忌𦵏日納音尅化命納音而地支相衝` và `戊午忌丙子日` | Mậu Ngọ / Bính Tý; **nằm trong bảng 60**; không tự mở rộng sang mọi dụng sự                          |
| Phạm vi của bảng                                                   | `衝天比地衝顯而易明故不列表`                         | Hán nói rõ “không liệt bảng”; bản Việt chỉ tóm lược “rõ ràng mà dễ hiểu”, phải giữ sai khác diễn đạt |

Ảnh Tập II trang in 740 / PDF trang 743 cho thấy bảng tiếp tục trước phần “THÍCH Ý”. Nguồn câu nói lấy năm sinh của chủ nhà cho tu tạo, lấy vong mệnh cho an táng được quản lý ở mệnh đề Q33 role riêng; **không trộn vào** bảng tra cặp.

## Phần đã chuyển vào hệ thống

- `MENH_DE_MO_BANG_TUONG_CHU_Q33` có **4 mệnh đề có ID, scope, nguồn Việt/Hán, nguyên chữ và ví dụ**, gồm ba quan hệ/điều kiện và một ghi chú sai khác trình bày.
- `traViDuMoBangQ33` chỉ tra **nội dung bản sách**, không sinh phép chọn ngày. Cả bốn luôn `duocPhepKetLuanNgay=false`.
- D1.7 `thamDinhRuleHiepKy` nhận tùy chọn `maMenhDeMoBangQ33`: **NGHIEN_CUU** được đọc có nguồn; **KICH_HOAT** bị chặn cho tới khi có oracle Q10/Q11, hoàn thiện ngữ cảnh Q33–34 và ngoại lệ. ID giả bị từ chối.
- `kiemTraMenhDeMoBangQ33` chặn mất/trùng ID, bịa câu Hán, giả phạm vi, sai nguồn và khai sai một ví dụ là có/không có trong bảng 60. Test đọc **chính xác** chứng bản Hán ở tờ WYG_032-38a và so với bốn trích Hán đã khóa.
- Báo cáo năng lực phân biệt **4 mệnh đề đã có bản Việt–Hán** với **0 mệnh đề đủ điều kiện phán ngày**, không gộp tỷ lệ này thành tiến độ hoàn tất toàn sách.

## D1 source lookup hai lớp, không có âm tính giả

Hàm \`traDauVetTuongChuQ33(namSinhCanChi, canChiDangXet)\` kết hợp **hai lớp chứng cứ Q33 có văn bản**: bảng 60 cặp (đủ đôi nguồn Việt–Hán) và **các ví dụ được ghi ngay trước bảng** (có khi không xuất hiện trong bảng). Giao diện giá trị trả về có \`dongBang60\` và \`menhDeTruocBang\` riêng để không trộn mệnh đề định tính với bảng liệt kê. Trạng thái \`CHUA_TIM_THAY_DAU_VET_TRONG_PHAM_VI_DA_NHAP\` tuyệt đối không có nghĩa “không Kị”, và \`duocPhepKetLuanNgay=false\` bất biến. Điểm minh họa:

- Giáp Tý → Mậu Ngọ: có trong bảng 60, không có trong các ví dụ dẫn trước.
- Giáp Tý → Canh Ngọ: có ví dụ **thiên khắc địa xung**, **không có trong bảng 60**.
- Giáp Tý → Giáp Ngọ: có ví dụ **thiên tựa / 天比 địa xung**, **không có trong bảng 60**.
- Mậu Ngọ → Bính Tý: có **cả** bảng 60 và ví dụ **Nạp âm ngày táng**; scope ví dụ vẫn chỉ là an táng, không áp sang việc khác.
- Cặp không thấy trong cả hai phạm vi nhập: trả **chưa tìm thấy chứng cứ**, không trả kết luận an toàn. Không tự suy chiều ngược.

Có kiểm thử trọn **60/60 cặp** và cả các trường hợp ví dụ không có trong bảng, chiều đảo, Can Chi sai. Chức năng là **source lookup** để D1/D8 sau này dùng chung, không mở endpoint hay công thức chọn ngày mới.

**Không được suy ra:** một cặp vắng trong 60 dòng thì an toàn; gặp thiên khắc địa xung thì tự động loại một ngày; Nạp âm khi an táng áp dụng cho khai trương; hay Hán `天比` có thể sửa thẳng tên in “thiên tựa” của bản Việt. Chưa triển khai công thức tổng hợp Can Chi–Nạp âm và phép phân giải ưu tiên Q10.
