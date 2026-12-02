# A1 / issue #440 — Chứng thư 15 Kị `土王用事後`: 15/15 _xác định câu_, 0/15 _xác định ranh ngày_

**Revision 02/12/2026 · Trạng thái: BLOCKED_SOURCE_BOUNDARY / CHUA_DU_CHUNG_CU.** Đây là nghiên cứu **phạm vi A1**, **không** cấp phép quy tắc Kị hay ngày tốt/xấu. PR #445 phải giữ **Draft**; issue #440 giữ **OPEN**.

## Chứng bản thực sự mở lại và fingerprint

- **Việt Tập I**: file canonical do người dùng cung cấp, **979 trang PDF**, SHA-256 `60908370f63cbb0e7c8d14a3a977053198e0aa8d0d732ef7f553e0df56d9829d`. Đã xem trực tiếp PDF 84 (in83, Q1), 422–423 (in415–416, Q5), **861–869** (in854–862, Q11), không lấy một lần chép của tài liệu cũ làm chứng bản.
- **Việt Tập II**: file canonical do người dùng cung cấp, **1001 trang PDF**, SHA-256 `2bd06dc981e8146c7de68243ebcf58d063ed7a9961c66dc66c3d5f173772672c`. Đã xem trực tiếp **PDF368 (in367), PDF453 (in451), PDF538 (in535), PDF625 (in622)**, phần đầu tháng các quyển 22,25,28,31.
- **Hán**: `欽定協紀辨方書` Kanripo WYG revision `8b5522eb0299afbd575f1cb556e972c71c40c42a`; Q11 `apps/api/src/sources/source-archive/KR3g0051_011.txt` SHA-256 `b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be`. Đã mở nguyên chữ `忌`, tên việc và tờ WYG_011-17a…25a cho 15 mục trên bản Hán ghim; source archive là transcription đã pin, **không tự nhận là Hán scan do người dùng upload**.
- Hán tháng 3/6/9/12: lần lượt `KR3g0051_021.txt` WYG_021-2b; `_024.txt` WYG_024-2b; `_027.txt` WYG_027-2a; `_030.txt` WYG_030-2b. SHA từng file thuộc `apps/api/src/sources/han-source-manifest.ts`. Các token đầu tháng trong `hiep-ky-q20-q31-after-earth-month-headings.ts` cần giữ nguyên.

## Ba ngữ cảnh **không thể thay thế nhau**

1. **Q1 (Ngũ hành dụng sự)**, Việt T1 in83/PDF84; Hán Q1 `惟土居無所定乃於四立之前各旺一十八日`: mỗi Tứ Lập có 18 ngày hành Thổ trước đó. Dự án chuyển thành **interval ngày dân sự** `[ngayLap - 18, ngayLap)`, sau khi đổi instant tiết khí sang IANA timezone. Đó là convention kỹ thuật để biết **đang** Thổ Vượng, không diễn giải chữ `後` trong Q11.
2. **Q5 (Mẫu Thương)**, Việt T1 in415–416/PDF422–423: câu `Sau Thổ vượng là Tị Ngọ`. Hán WYG_005-26b..27a: `如遇土王後則以巳午為之`. Đây là thay chi Mẫu Thương **có điều kiện**, không chứng minh ngày đầu `後`. Q5 không biến một Kị Q11 thành Nghi hoặc ngược lại.
3. **Q11 (Dụng sự)**: 15 nhóm `忌…土王用事後` độc lập theo **tên công việc**. Q11 không ghi `土王用事中`; không có ngày âm/dương/giờ/ngày giao tiết để chốt chính xác interval hoặc point. Quyển 20–31 **chỉ** ghi thêm `土王用事後忌修造動土` ở đầu tháng 3/6/9/12; ghi chú tháng **không phải bảng ngày và không giải điểm bắt đầu `後`**.

## Sổ 15/15 theo từng mệnh đề nguyên thư

Mỗi dòng đều có chữ Hán **`土王用事後` ở phía Kị (忌)**. Mã Q11 là `Q11:SECTION_NN`. Trong bảng dưới, cột cuối ghi **scope theo tựa đề gốc**, không giả rằng mệnh đề Kị áp dụng cho mọi việc.

| §   | Công việc / tựa Hán                              | Việt T1 (in / PDF) | Hán WYG_011 | Scope và chú giải thêm                                                                        | Day result |
| --- | ------------------------------------------------ | ------------------ | ----------- | --------------------------------------------------------------------------------------------- | ---------- |
| 40  | Xây dựng cung thất / `營建宮室`                  | 854 / 861          | 17a         | Xây dựng cung thất                                                                            | UNKNOWN    |
| 41  | Sửa cung thất / `修宮室`                         | 854–855 / 861–862  | 17b         | Sửa cung thất, câu Kị nối trang                                                               | UNKNOWN    |
| 42  | Tu bổ thành quách / `繕城郭`                     | 855 / 862          | 17b         | Tu bổ thành quách                                                                             | UNKNOWN    |
| 43  | Tu bổ đê điều / `築隄防`                         | 855 / 862          | 18a         | Tu bổ đê điều                                                                                 | UNKNOWN    |
| 44  | Khởi tạo động thổ – tu tạo / `興造動土(修造同/)` | 855 / 862          | 18a         | Tu tạo gộp qua ghi chú `修造同`, không là mọi việc                                            | UNKNOWN    |
| 46  | Sửa kho tàng / `修倉庫`                          | 856 / 863          | 19a         | Sửa kho tàng, khác mở kho §54                                                                 | UNKNOWN    |
| 55  | Bố trí/sửa buồng sản phụ / `修置産室`            | 858 / 865          | 21b         | Sửa buồng sản phụ                                                                             | UNKNOWN    |
| 56  | Khai mương, cừ – đào giếng / `開渠穿井`          | 858 / 865          | 21b         | Có hậu tố **`壬日止忌開渠卯日止忌穿井`**, không xóa giới hạn riêng hai việc                   | UNKNOWN    |
| 57  | Đặt cối xay, giã / `安碓磑`                      | 859 / 866          | 22a         | Cối xay, giã                                                                                  | UNKNOWN    |
| 58  | Vá tường, lấp hầm hố, hang / `補垣塞穴`          | 859 / 866          | 22a         | Hậu tố **`止忌補垣`** hạn riêng việc vá tường                                                 | UNKNOWN    |
| 60  | Trang trí tường / `修飾垣墻`                     | 859 / 866          | 22b         | Trang trí tường, khác vá tường §58                                                            | UNKNOWN    |
| 61  | Sửa sang đường sá / `平治道塗`                   | 859 / 866          | 23a         | Đường sá                                                                                      | UNKNOWN    |
| 62  | Phá nhà, hủy tường / `破屋壊垣`                  | 860 / 867          | 23a         | Tháo dỡ, không phải xây cất                                                                   | UNKNOWN    |
| 68  | Trồng trọt / `栽種`                              | 861 / 868          | 24a         | Có thêm `乙日` đứng trước `土王用事後` trong danh sách Kị, không hiểu là một khoảng `乙`–`後` | UNKNOWN    |
| 71  | Phá, vỡ đất / `破土`                             | 862 / 869          | 25a         | Phá thổ, khác động thổ §44                                                                    | UNKNOWN    |

**Không thấy đủ để chứng minh** `後` là: (a) **point** mốc khởi `土王用事`, sau mốc chính xác ấy; (b) **interval** 18 ngày Thổ Vượng kể từ/qua mốc; hoặc (c) khoảng sau khi 18 ngày kết thúc. Cả ba cách hiểu tạo câu trả lời khác nhau trên ít nhất **ngày đầu kỳ** và **ngày Lập**, chưa có oracle-ngày nguyên thư để loại trừ. Thậm chí nếu giả định (a), còn câu hỏi **ngay ngày marker** hay **ngày kế tiếp**, và thời điểm giao tiết trong mỗi IANA timezone.

## Đối chứng Q10 được mở lại: cùng 15 việc, **khác biểu thức thời gian**

**Việt Tập I Quyển 10, in829/PDF836** (đã mở trực tiếp ảnh scan): mục **THỔ VƯỢNG DỤNG SỰ**, ghi nguyên 15 việc Kị và kết **“Nghĩa giống Thổ phủ.”** Không có chữ “sau” trong tên mục. **Hán Quyển 10, WYG_010-70a..70b**, file `KR3g0051_010.txt` SHA-256 `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`, ghi hẳn nhãn `土王用事`, rồi **`忌`** đúng 15 hoạt động: `營建宫室 修宫室 繕城郭 築隄防 興造動土 修倉庫 修置産室 開渠穿井 安碓磑 補垣 修飾垣墻 平治道塗 破屋壊垣 栽種 破土`; sau đó `義同土府`. Đã kiểm chính các dòng chữ Hán gốc trên archive pin, không dựa vào mệnh đề Q11 đã generate. **Q11** liệt kê các đối tượng tương ứng, nhưng các mệnh đề Kị dùng `土王用事後`; §58 Q10 chỉ ghi **`補垣`**, Q11 tiêu đề **`補垣塞穴`** kèm `止忌補垣` (không tự mở rộng sang lấp hố). Ngay tên `營建宫室 / 修宫室` ở Q10 khác nét `營建宮室 / 修宮室` ở Q11.

**Hệ quả chứng cứ**: Q10 xác thực đúng nhóm công việc và một _phủ định theo mốc 土王用事_, nhưng **không giải nghĩa hoặc loại bỏ chữ 後 ở Q11**. Hai mục không được tự ép thành cùng predicate theo ngày, ngay cả khi phạm vi công việc gần khớp. Q10 còn đòi cân Phô chú/ngoại lệ, nên một danh sách trong Q10 không tự sinh phán toàn ngày. Đây là **đối chứng bổ sung**, không phải phép TRUE/FALSE độc lập cho Kị Q11.

Thêm đối chứng nội bộ **Hán Q6 WYG_006-67b** có `皆自交節日數之` nhưng nó giải riêng cách đếm ngày của **氣往亡**, không phải quy tắc tổng quát về `土王用事後`; không chuyển quy ước Q6 vào Q11. Ở Q20–31, bốn dòng điều kiện xuất hiện tại **tháng 3/6/9/12, trước các tiết Lập kế tiếp**; vị trí đầu tháng giúp giới hạn ngữ cảnh mùa, **nhưng không cung cấp một ô ngày xác nhận điểm bắt đầu 後**. Diễn giải `後` là sau marker đầu kỳ, một ngày sau marker, hay sau trọn 18 ngày vẫn cần nguồn chốt ranh; không lựa một phương án bằng suy đoán.

## Dị biệt Việt–Hán Q20–31 đã kiểm lại — không tự sửa nguồn

| Tháng quyển  | Việt T2      | Hán WYG | Hán vế sau `忌修造動土`                | Bản Việt Mẫu Thương               |
| ------------ | ------------ | ------- | -------------------------------------- | --------------------------------- |
| Tháng 3/Q22  | in367/PDF368 | 021-2b  | `巳午日添母倉`                         | In `Ngày Tị, Ngọ thêm Mẫu thương` |
| Tháng 6/Q25  | in451/PDF453 | 024-2b  | `巳午日添母倉`                         | In `Ngày Tị, Ngọ thêm Mẫu thương` |
| Tháng 9/Q28  | in535/PDF538 | 027-2a  | **`己午日添母倉`** (KỶ, không phải TỊ) | **Không in** dòng Mẫu Thương      |
| Tháng 12/Q31 | in622/PDF625 | 030-2b  | `巳午日添母倉`                         | **Không in** dòng Mẫu Thương      |

**Dị bản mới đối chiếu chéo:** Hán **Q10 WYG_010-11a** (đoạn Mẫu Thương/母倉) còn có **`土王後之己午日`**, tức chữ **`己午` cũng xuất hiện tại Q10, không chỉ Q28**. Hán Q5 WYG_005-26b..27a và ba tháng khác vẫn `巳午`. Đây là bất đồng chữ trong _chính tác phẩm_, chưa có quyền sửa bản Hán Q10/Q28 thành Tị Ngọ theo cảm giác hoặc dùng Kỷ–Ngọ làm ngày nguồn.

Các dòng `Sau Thổ vượng dụng sự: Kị tu tạo, động thổ` của Việt có mặt ở cả bốn tháng. Không biến dòng tháng thành dữ kiện ngày, không suy thêm dòng Mẫu Thương Việt ở tháng 9/12 và **không đổi `己午` → `巳午`** của Hán Q28. Chưa có chữ/chứng thư ngày đủ để chọn precedence cho dị bản.

## Oracle âm tính đối với một phép suy sai (không nhận là oracle ngày dương lịch của nguyên thư)

- **Nguồn của expected**: 18 ngày Q1 được chép riêng thành sáu độ lệch so với _ngày dân sự chứa tiết Lập_: `−19, −18, −17, −1, 0, +1`. Q1 expected lần lượt `FALSE, TRUE, TRUE, TRUE, FALSE, FALSE`; **Q11 expected cả sáu = `CHUA_DU_CHUNG_CU`** (không tạo `TRUE` _hoặc_ `FALSE` giả).
- **Ma trận kiểm tra lập trình được**: 4 Lập (Xuân/Hạ/Thu/Đông) × 3 IANA (`Asia/Ho_Chi_Minh`, `Asia/Shanghai`, `America/Los_Angeles`) × 6 ngày tương đối = **72 ngày**; mỗi ngày 15 Kị = **1.080 expected UNKNOWN**; 36 trường hợp Q1 đang Thổ Vượng, 36 không. Mỗi source bundle một lượt factor; không nới Q10/PC31.
- **Phản ví dụ logic**: ở offset `−18`, Q1 cho `TRUE` trong khi Q11 **không chứng được TRUE**; ở offset `+1`, Q1 cho `FALSE` trong khi Q11 **không chứng được FALSE**. Vì vậy `dangThoVuong` và phủ định của nó đều **không** là oracle `後`.
- **Hạn chế phải ghi nhận**: ngày chứa tiết Lập cho 2026 do calendar core tính, **không phải expected được sao từ ô niên/nguyệt/nhật biểu của nguyên thư**. Bộ fixture này kiểm chống suy sai và timezone, **không đạt** điều khoản DoD “oracle ngày độc lập cho ranh 後”; không được tự quảng cáo `ORACLE_TESTED` theo nghĩa chứng minh ngày Kị.

**File bàn giao A1**: `apps/api/src/evaluation/q11-after-earth-source-evidence.ts` (15 source records + 6 trạng thái), `q11-after-earth-source-evidence.spec.ts` (đặt guard SHA/tựa/viền/chữ Hán Q28 và bảng 4×3×6). Không sửa bundle/compiler hoặc hợp đồng Q10/Q11 dùng chung.

## Gate, tiến độ và blockers không được lách

| Tiêu chí issue #440                                                               | Trạng thái                                                                                                                                                                                                         |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Hai bản Việt exact + đối chiếu Hán Q11 và Q20–31, 15 trang/tựa/scope              | **EVIDENCE_REVIEWED** (Hán là phiên bản transcription pin; chưa có Hán scan user-upload)                                                                                                                           |
| 15 Kị `後` có phép TRUE/FALSE dựa trên ranh thời gian từ nguyên thư               | **BLOCKED**: không đủ điểm bắt đầu/kết thúc `後`                                                                                                                                                                   |
| Oracle ngày **độc lập từ nguyên thư** cho 4 Lập × 3 múi giờ, kể cả ngày giao tiết | **BLOCKED**: chưa có ô/câu chứng ngày và quy ước phút giao tiết                                                                                                                                                    |
| Chặn tạo Kị giả, giữ UNKNOWN Q11, Q10 chưa complete                               | **14/14 focused PASS** trên working tree trước commit cuối                                                                                                                                                         |
| Focused tests/typecheck/lint/build/CI                                             | **Focused 14 PASS; API typecheck PASS; ESLint A1 PASS; Prettier A1 PASS**. Full test/build & GitHub CI **NOT_RUN** tại thời điểm ghi chú; GitHub Actions vẫn disabled_manually. Xem xác nhận commit cuối trong PR. |
| Reviewer nghiệm thu, merge và đóng issue                                          | **NOT_DONE**; PR **Draft**, issue **OPEN**                                                                                                                                                                         |

**Bước tiếp theo cần bằng chứng**: định nghĩa nguyên thư về `土王用事日` và tương quan `後` trong lịch ngày, bao gồm phép xác lập ngày đầu/sau mốc với ngày giao tiết; ghép cùng đối chứng bản Việt/Hán và ít nhất một ô ngày nguồn độc lập thực sự phân biệt hai cách tính. Chỉ sau đó có thể phân loại TRUE/FALSE, đưa oracle vào compiler chung bằng người tích hợp phê duyệt và chạy kiểm chứng trên commit để reviewer nghiệm thu. **Không gỡ UNKNOWN chỉ để đủ chỉ tiêu 15/15.**
