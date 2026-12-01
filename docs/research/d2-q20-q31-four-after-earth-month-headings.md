# D2/D4 — Bốn Nguyệt biểu Q22/25/28/31 chứng lời «sau Thổ Vượng», chưa có oracle ranh ngày

**01/12/2026 — hai chứng bản đã mở ở đúng bốn trang đầu Nguyệt biểu, Hán pin byte; SOURCE-ONLY / D2–D4 PARTIAL.** Đích là mở nguồn liên quyển **Q1 ↔ Q5 ↔ Q10 ↔ Q11 ↔ Q20–31**, không được xem bốn câu tháng là bốn phép chọn ngày.

## Trang nguồn đã đọc trực tiếp

Bản Việt canonical Tập II, SHA256 `2bd06dc981e8146c7de68243ebcf58d063ed7a9961c66dc66c3d5f173772672c` (1.001 trang). Đã mở **ảnh trang PDF thực tế**, không OCR. Bản Hán Kanripo `8b5522eb0299afbd575f1cb556e972c71c40c42a`, kiểm SHA256 từng archive trong `HAN_CORPUS_MANIFEST` và chữ nguyên văn đúng folio.

| Quyển / tiết tháng                  | Việt Tập II (in / PDF) | Lời sau Thổ Vượng trong Việt                                                                 | Hán WYG & chữ liên quan Mẫu Thương               | Sai khác cần bảo toàn                                                                          |
| ----------------------------------- | ---------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| **Q22 / tháng ba Thìn, Thanh Minh** | **367 / 368**          | “Sau Thổ vượng dụng sự: Kỵ tu tạo, động thổ”; **“Ngày Tị Ngọ thêm Mẫu thương”**              | `WYG_021-2b`: `土王用事後忌修造動土巳午日添母倉` | Hai bản có câu thêm Mẫu Thương                                                                 |
| **Q25 / tháng sáu Mùi, Tiểu Thử**   | **451 / 453**          | “Sau Thổ vượng dụng sự: Kỵ tu tạo động thổ”; **“Ngày Tị Ngọ thêm Mẫu thương”**               | `WYG_024-2b`: `土王用事後忌修造動土巳午日添母倉` | Hai bản có câu thêm Mẫu Thương                                                                 |
| **Q28 / tháng chín Tuất, Hàn Lộ**   | **535 / 538**          | Có lời Kỵ sau Thổ Vượng; **không in dòng “Ngày Tị Ngọ thêm Mẫu thương”** tại trang đầu tháng | `WYG_027-2a`: `土王用事後忌修造動土己午日添母倉` | **Việt lược lời Mẫu Thương; Hán transcript ghi `己午`** thay vì `巳午` của Q5 và ba tháng khác |
| **Q31 / tháng Chạp Sửu, Tiểu Hàn**  | **622 / 625**          | Có lời Kỵ sau Thổ Vượng; **không in dòng “Ngày Tị Ngọ thêm Mẫu thương”** tại trang đầu tháng | `WYG_030-2b`: `土王用事後忌修造動土巳午日添母倉` | **Việt lược lời Mẫu Thương** trong header; không tự bổ sung bản dịch                           |

Tất cả **bốn** Nguyệt biểu Hán dùng `土王用事後忌修造動土`, nhưng Q10 WYG_010-70a..70b ghi đề mục `土王用事` (không chữ `後`) và Q5 WYG_005-26b..27a ghi `如遇土王後則以巳午為之`. **Không được gộp ba câu khác văn cảnh chỉ vì cùng có “Thổ Vượng”.**

## Vì sao chứng cứ mới chưa đủ đóng ranh ngày?

Câu header tháng là **lệnh có điều kiện**: sau mốc Thổ Vượng dụng sự thì Kị hai việc, và ở ngày có chữ được ghi thì thêm Mẫu Thương. Đây **không phải** hàng ngày lịch xác nhận **ngày đầu tiên** mang nhãn `土王用事` hay một bảng cho biết ngày ngay sau marker bắt đầu ra sao. Mỗi Nguyệt biểu liệt kê trọn **60 ngày Can Chi mẫu**, không phải lịch một năm gắn tọa độ ngày dân sự.

Q1 Việt Tập I in83/PDF84 xác nhận **18 ngày trước Tứ Lập** và ADR 0006 quy ước khoảng dân sự `[ngày Lập−18, ngày Lập)`. Nhưng chưa có cell nguồn độc lập chứng minh chính xác chữ **`後`** của Q5/Q11 bắt đầu từ ngày thứ nhất, thứ hai hay một mốc khác; không lấy cờ Q1 `dangThoVuong` gắn vào Q11.

Đặc biệt `己午` của Hán Q28 **không được tự chuyển thành `巳午`** bằng cách giả nhận bản Hán lỗi; cần kiểm thêm ảnh Hán độc lập và các ngày liên quan nếu muốn hiệu đính. Quyển 28 và 31 tiếng Việt không có câu `Ngày Tị Ngọ thêm Mẫu thương` ngay tại header, nên không được báo là đủ đối chiếu song bản riêng câu ấy.

## Triển khai bảo toàn chứng cứ

- Lưu **bốn file Hán nguyên bytes** `KR3g0051_021/_024/_027/_030.txt` trong `apps/api/src/sources/source-archive`; SHA256 khớp manifest của chính tác phẩm. Test độc lập pin **đúng đoạn, trang folio**, không normalize `巳/己`, không suy trang Việt bị lược thành chứng cứ Việt có mặt.
- Một bảng nhỏ `BON_NGUYET_BIEU_HAU_THO_VUONG` trong `sources` ghi trang Việt, folio Hán, cụm nguyên chữ, tình trạng sai khác, ba cờ nguồn/bộ chọn **luôn false**. Cổng kiểm `kiemTraBonNguyetBieuHauThoVuong` được gọi **trước Nest startup** và khi tạo `sourceRegistryRevision`; source fingerprint thay đổi khi sửa dữ liệu.
- Unit chứng minh chính xác **4 archive SHA + 4 folio + 4 câu Hán + 2 omission Việt + 1 dị tự Hán**, trường hợp giả mạo nguồn/mở oracle đều bị từ chối. Không mở engine, vertical, endpoint, cờ kết luận hoặc hạ cổng Q10.
- Chưa có oracle Q5 theo ngày; **15 lá `土王用事後` Q11 và 4 lá `母倉` giữ UNKNOWN**. 41/73 mục Q11 được chứng toàn điều kiện vào 29/11/2026 **không tăng**; 15 nhóm/37 lá UNKNOWN **không giảm**. **Q10 vẫn 0/31** khoản có oracle cân cát–hung/ngoại lệ toàn ngày.

**Bước cần chứng tiếp:** một ngày Thổ Vượng dụng sự có nhãn rõ (tháng/mùa, năm và mốc 18 ngày) từ nguyên lịch nguồn cùng các ô ngày kề; so ngày trước, đúng ngày marker, ngày sau và ngày Lập; xác định tác phẩm có định nghĩa rõ phép `後` theo ngày dân sự hay không; kiểm Q10 precedence và ngoại lệ độc lập trước khi cho kết luận. Nếu vẫn thiếu, giữ blocked-source, không lấp bằng quy tắc lịch phổ thông.
