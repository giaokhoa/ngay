# D2.2/D4 — Âm Dương Bất Tương Quyển 4: đủ 12 tháng nhưng chứng bản còn sai khác

Ngày đối chiếu: **30/11/2026**. Đã đọc **trực tiếp các ảnh PDF Tập I trang 364, 365, 366 (trang in 357, 358, 359)** và đối chiếu byte text Hán `KR3g0051_004.txt` (SHA-256 `e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae`) đúng đoạn **WYG_004-53a..54a**. Bài này **không** gộp hai bản làm một nếu nguyên văn khác nhau.

## Một bảng nguồn gốc nhưng số cặp **không đồng nhất**

- Chứng bản **Hán Quyển 4**, mục `厯例曰隂陽不將者`, ghi **12 tháng / 150 cặp** Can Chi trên WYG_004-53a..53b, giữ nguyên thứ tự và mọi chữ Hán trong `BANG_12_THANG_BAT_TUONG_HAN_Q4`. Cặp Hán in theo các tháng lần lượt có **13, 12, 13, 13, 12, 13, 12, 13, 12, 12, 13, 12** cặp.
- Chứng bản **Việt Tập I** trang in 357–358/PDF 364–365 ghi **12 tháng / 152 cặp**. Mười một tháng đồng thứ tự, nhưng **tháng tám / tháng Dậu có 15 cặp Việt, chỉ có 13 cặp Hán**. Hai cặp **Canh Thìn (`庚辰`) và Canh Ngọ (`庚午`)** ở cuối dòng Việt **vắng mặt** trên WYG_004-53b. Không tự bổ sung hai chữ này vào chứng bản Hán.
- Tháng tám Hán còn có cặp viết **`癸己`**: chữ sau là **Kỷ** (thiên can), không thành Can Chi. Bản Việt trang in 358/PDF365 đọc **“Quý Tị”**, tương ứng `癸巳`. `SAI_KHAC_BAT_TUONG_Q4` giữ **cả hai** ký tự và đề xuất cách đối chiếu theo chứng bản Việt; **không gọi đó là đã xác minh độc lập từ bản Hán**.
- Đoạn bàn **WYG_004-54a** nói rõ `惟六月戊午為逐陣不可用`, bản Việt Tập I trang in **358–359 / PDF365–366** nêu **tháng sáu ngày Mậu Ngọ không thể dùng**. Cặp `六月戊午` vẫn **có trong bảng Bất Tương cả hai chứng bản**; không xóa nó khỏi văn bản. Cách đọc ngày phải xét ngoại lệ Trục Trận Q4/Q10 độc lập.

Đây là **ba ô bất đồng chữ nguồn cần đối chiếu thêm** (Quý Tị, Canh Thìn, Canh Ngọ tháng tám) và **một ô có cấm dùng rõ ràng** (Mậu Ngọ tháng sáu). Còn nhiều toán tử Q10 chưa được khóa; khác biệt chữ/ngoại lệ không chứng minh tự thân ngày tốt hay xấu.

## Code thay đổi, không viết calculator thứ hai

- `q4-bat-tuong-12-original-han-months.ts`: ledger **12 dòng Hán nguyên văn / 150 cặp**, giữ hai cặp riêng Việt ở tháng tám và một ký tự `癸己` đối chiếu `癸巳` **công khai**. `kiemTraBang12ThangBatTuongHanQ4` khóa đúng 12 tháng, **150 Hán + 152 Việt**, thứ tự/tên gốc, hai bản chứng, và ngoại lệ Mậu Ngọ đang có trong `q4-yem-special-days.ts`. Một thay đổi vô tình trộn hai bản hoặc xóa ô bất đồng sẽ **fail-closed** ở bootstrap.
- `nguonBatTuongQ4ChuaDuPhepNoiNen` chỉ báo đúng bốn ô có vấn đề (một ngoại lệ cấm và ba bất đồng hai bản). Không tự tính bảng mới hoặc đổi một ngày dân sự thành “xấu”.
- Trong **cùng compiler Q11 §27 嫁娶** và adapter `q11-native-fact-witness.ts`, bốn ô trên giữ chứng nhận **`CHUA_DU_CHUNG_CU`** cho đúng mệnh đề Nên `不將` và **không phát raw NÊN** từ một factor dù còn có mặt trong bảng. Điều kiện Kị theo nguồn khác vẫn đi qua pipeline cũ; ngày dân sự tại giao tiết vẫn bị chặn như trước. Không giả định không khớp một mệnh đề Nên là ngày Kị.
- `sourceRegistryRevision` tính cả bảng 12 tháng, hai cặp Việt không có Hán, một ký tự đối chiếu và ngoại lệ Mậu Ngọ. Có các số `soThangBatTuongQ4=12`, `soCapHanBatTuongQ4=150`, `soCapVietBatTuongQ4=152`, `soSaiKhacBatTuongChuaKhoaQ4=3`. Cổng trước Nest startup cũng kiểm nội dung nguồn này.

## Kiểm thử đã thực hiện

- Text byte-exact so 12 chuỗi tháng Hán với chính archive SHA đã ghim; không ghép dòng thành dữ liệu Hán giả. Kiểm 720 tổ hợp **12 Chi tháng × 60 Can Chi ngày** với cùng `TinhYeuToNgayService`, giữ nguyên 152 ô bản Việt; tất cả ô đều có vị trí source độc lập hoặc sai khác được gắn trạng thái.
- Phản ví dụ tháng tám 13 Hán/15 Việt và glyph Hán `癸己`; kiểm thiếu nguồn, đảo thứ tự, mất/độn ô Mậu Ngọ, sai trang/sai hai source ref; chính bốn ô khác nguồn/cấm dùng phải UNKNOWN trong Q11 §27.
- Kiểm 365 ngày 2026 qua bundle Q10/Q11, 36 chuyển tháng tiết ở ba vùng giờ, 29 phép truy vấn hai chiều; không tạo Nên/Kị kết luận toàn ngày. Runtime validator so original Q11 certificate với raw Nên/Kị trace để không có thêm Yi giả.
- **CI GitHub vẫn tắt theo yêu cầu**, chỉ có kiểm thử tập trung, TypeScript và lint cục bộ. PR #334 vẫn là **draft**, chưa merge.

**Giới hạn:** chưa có chứng bản Hán độc lập thứ hai để chốt ba ô tháng tám; không dùng kiến thức ngoài sách để tuyên bản nào “đúng” hơn. Quyển 10 Phô chú và các ngoại lệ quyết định toàn ngày **0/31 oracle đầy đủ**. Tiến độ **D2.2/D4 PARTIAL**.
