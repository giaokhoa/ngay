# Tổng luận Tập I: cách đọc bộ sách để thiết kế hệ thống Ngày

Status: SOURCE_REVIEWED / SYSTEM_DESIGN_INPUT — 2026-11-29

## 1. Nguồn, giới hạn và phương pháp

Nguồn Việt **đã mở trực tiếp** là file Tập I do người dùng upload vào Project,
979 trang PDF, SHA-256
`60908370f63cbb0e7c8d14a3a977053198e0aa8d0d732ef7f553e0df56d9829d`.
Đã mở cùng file Tập II, 1.001 trang PDF, SHA-256
`2bd06dc981e8146c7de68243ebcf58d063ed7a9961c66dc66c3d5f173772672c`.
Cả hai khớp `docs/source-catalog.md`. Scan PDF là ảnh, không có text layer;
đã đọc trực tiếp các trang ảnh của Tập I, nhất là **trang in/PDF 14–36**.
Không lấy bản repack ở máy remote thay cho bản upload canonical.

**Phân biệt ba tầng nguồn:**

1. Tổng luận tiếng Việt ở phần **Lời nói đầu**, tr. 7–36, là bài tổng thuật/diễn giải
   trong ấn bản do Mai Cốc Thành chủ biên; đây **không phải** từng điều luật nguyên
   văn của bản Thanh. Dùng để hiểu hệ thống và định hướng kiến trúc.
2. Các quyển I–XXXVI của bản Việt cung cấp diễn giải, bảng và điều khoản; phải
   quay về đúng quyển khi biến thành quy tắc chạy được.
3. Hán bản `欽定協紀辨方書` (WYG/Kanripo pin ở `docs/source-catalog.md`)
   dùng kiểm tra cấu trúc, lời dẫn Q10/Q11, các ngoại lệ và thuật ngữ gốc.
   Bản transcription web chỉ là lớp đối chiếu, không tự nhận là ảnh scan Hán.

Đối chiếu Hán **đã đọc trên bản WYG pin ở commit**
`8b5522eb0299afbd575f1cb556e972c71c40c42a` (Kanripo):

- Q10 `KR3g0051_010.txt`, `WYG_010-33b–34a`: sáu đẳng;
  `WYG_010-73b–76b`: `鋪註條例` và quan hệ giữa các việc.
- Q11 `KR3g0051_011.txt`, `WYG_011-1a–1b`: hai hướng phô chú/tuyển trạch,
  danh mục Ngự dụng 67, Dân dụng 37, Thông thư 60.
- Q33 `KR3g0051_032.txt`, `WYG_032-1a`: lời mở `利用一`;
  `WYG_032-32b–33a`: `論相主`. **Chú ý offset của Kanripo**:
  file `_032.txt` chứa **quyển 33**, file `_033.txt` chứa **quyển 34**;
  không suy số quyển theo hậu tố file (xem `docs/source-catalog.md`).

Không có kết luận phần mềm nào bên dưới được ngụ ý là bản văn cổ đã mô tả
giao diện, API hoặc kiến trúc máy tính.

## 2. Những điểm Tập I thực sự nói

| Vị trí Tập I | Nội dung được đọc                                                                                                                                                                                                   | Hệ quả kiến trúc, là SUY LUẬN THIẾT KẾ                                                                           |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Tr. 14–16    | Trạch cát là **hệ thống kết hợp nhiều học thuyết**, gồm Can Chi, âm dương/ngũ hành, quẻ, nạp âm/nạp giáp, Trực, Hoàng/Hắc đạo, phương vị…; lịch dùng Can Chi ghi năm/tháng/ngày/giờ.                                | Không rút cả hệ thống thành một phép tính tốt/xấu hoặc một danh sách công việc.                                  |
| Tr. 16–18    | Thần sát có nguồn, tính chất, mức cát/hung và lực khác nhau theo thời kỳ; cần hiểu Nên/Kị, tương tác và giải pháp khi các yếu tố gặp nhau.                                                                          | Tách **định danh/yếu tố** khỏi **phép luận áp dụng**, không cộng trừ sao/đếm sao.                                |
| Tr. 18–19    | Xét sự việc, mức lớn nhỏ, các sát liên quan, tính chất và phương pháp chọn. Việc nhỏ thường chỉ chọn ngày/giờ; việc lớn có thể phải xem năm/tháng; ví dụ nhập học và các việc công trình không dùng cùng quy trình. | Loại việc và quy mô quyết định **dữ liệu đầu vào, phạm vi xét và lộ trình luận**.                                |
| Tr. 19–20    | Tuyển trạch có thể xét Long–Sơn–Hướng, chủ sự và hoàn cảnh; chọn cát còn phải xét chế sát, hóa sát, tương trợ.                                                                                                      | Tuyển trạch phương vị/đất đai không phải một tab công việc dùng mẫu chung.                                       |
| Tr. 20       | Nêu **sáu bậc** tương quan cát/hung và cách theo Nên/Kị tùy gặp Đức, cùng trường hợp mọi việc đều Kị.                                                                                                               | Mô hình đánh giá phải biểu diễn bậc, điều kiện và ngoại lệ **đúng theo nhóm nguồn**, không phải điểm số tự nghĩ. |
| Tr. 21–22    | Cân nhắc chế sát/hóa sát/tương chủ, không chỉ chọn ngày theo dấu hiệu cát/hung đơn lẻ.                                                                                                                              | Cần lớp luận có trace và quy tắc phối hợp; không tuyên bố một yếu tố tốt luôn thắng.                             |
| Tr. 23–26    | Mô tả chức năng từng phần trong **36 quyển**, từ Bản nguyên đến Biện ngụy.                                                                                                                                          | Chia engine theo **vai trò tri thức** và **đường suy luận**, không chia theo menu 73 việc.                       |
| Tr. 27–36    | Phê bình những cấm kị/giải thích chắp vá, lý giải bằng âm dương/ngũ hành và tính tương đối.                                                                                                                         | Phải có cơ chế loại bỏ quy tắc bị sách bác bỏ; tránh thêm tục lệ từ nguồn khác.                                  |

**Lưu ý:** Các mô tả tổng luận tr. 18–22 không được tự động biến thành
mệnh lệnh phổ quát cho mọi việc. Khi lập thuật toán, cần tìm lại điều khoản
tương ứng Q10/Q11/Q33–34 và kiểm tra phạm vi áp dụng, ngoại lệ.

## 3. Bản đồ 36 quyển theo nhiệm vụ tri thức, không theo màn hình

| Nhóm sách          | Quyển | Chức năng văn bản                                                             | Vị trí trong hệ thống                                                |
| ------------------ | ----- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Bản nguyên (本原)  | 1–2   | Nền tảng và giải thích gốc                                                    | Ontology/semantic explanation, không phải kết quả xem ngày           |
| Nghĩa lệ (義例)    | 3–8   | Tính chất, danh nghĩa, phép suy dẫn các yếu tố                                | Definitions, factor identities, conditions, derivation               |
| Lập thành (立成)   | 9     | Bảng tra năm/tháng/ngày/giờ                                                   | Reference oracle/checks for calculators                              |
| Nghi kị (宜忌)     | 10    | Công năng Nên/Kị của thần sát, cân nặng nhẹ, tương tác và **Phô chú điều lệ** | Decision rules, exceptions, annotation resolver                      |
| Dụng sự (用事)     | 11    | Nên/Kị đặt dưới từng việc, danh mục để tra                                    | Activity ontology và rule targets, **không phải kiến trúc sản phẩm** |
| Công quy (公規)    | 12–13 | Quy tắc chung, thiên văn/lịch pháp ứng dụng                                   | Calendar conventions và shared rules                                 |
| Niên biểu (年表)   | 14–19 | Tra theo năm và phương vị                                                     | Annual/spatial reference, verification                               |
| Nguyệt biểu (月表) | 20–31 | Tra theo tháng, thần sát và Nên/Kị                                            | Monthly oracle and calendar crosschecks                              |
| Nhật biểu (日表)   | 32    | Bảng ngày và giờ                                                              | Day/hour oracle and time-based rules                                 |
| Lợi dụng (利用)    | 33–34 | Tuyển trạch theo Long–Sơn–Hướng, tương chủ, dụng thời…                        | Specialized selection workflow, conditional context                  |
| Phụ lục (附錄)     | 35    | Bổ trợ tra cứu                                                                | Reference, không tự động hợp thức hóa mọi tập tục                    |
| Biện ngụy (辨訛)   | 36    | Phân biệt/bác các thuyết sai                                                  | Negative evidence, **anti-oracle**; không chỉ là tính năng tra cứu   |

Phép nhóm này là **cách ánh xạ sang software**. Mỗi quyển vẫn có
các quy tắc/phụ biểu riêng và có thể tác động đến hơn một module.

## 4. Đối chiếu Hán bản: điểm trùng và điểm cần phân biệt

### Cấu trúc tác phẩm

Hán mục lục và đề yếu đều xác nhận 36 quyển với chính trật tự:
`本原` 1–2, `義例` 3–8, `立成` 9, `宜忌` 10, `用事` 11,
`公規` 12–13, `年表` 14–19, `月表` 20–31, `日表` 32,
`利用` 33–34, `附錄` 35, `辨訛` 36.
Đối chiếu: https://zh.wikisource.org/wiki/欽定協紀辨方書_(四庫全書本)
và `docs/source-catalog.md`. **Trùng cấu trúc không đồng nghĩa từng
quy tắc/trang dịch trùng từng chữ.**

### Q10: không phải logic boolean/đếm cát-hung

Lời dẫn Hán Q10 nói lịch cũ có khuynh hướng gặp hung sát là cấm bất kể
nặng nhẹ, coi đó là không hợp lý; sách cân nhắc tính chất và lực mạnh yếu:
`神煞之有宜忌，情也。有其情即有其力`.
Nguồn: https://www.shidianguji.com/zh/book/SK1619/chapter/1l9llro8ce5n3

Trong lời giải **平日** của Hán Q10 có phép **sáu đẳng** (`餘分爲六等`)
cùng các nhánh `遇德`, `從宜不從忌`, `從忌不從宜` và
`諸事皆忌`. Phù hợp nội dung tổng luận Việt tr. 20.
Nguồn: https://www.shidianguji.com/zh/book/SK1619/chapter/1l9llrodhe0q0

**Giới hạn:** sáu đẳng không phải giấy phép suy ra một hệ trọng số chung;
Hán Q10 nói rõ có các điều về Trực, ngày chuyên kị, tháng và trường hợp
riêng cần xử lý theo văn cảnh.

### Q10: Phô chú có phép riêng và quan hệ chéo giữa các việc

Hán `鋪注條例` mở bằng trình tự: xem Nên/Kị theo việc, **sau đó**
so sánh cát/hung để quyết định ghi/bỏ. Văn bản có ngoại lệ `遇德猶忌`,
`吉凶相抵`; các phép liên thông như `開市` ↔ `立劵交易` ↔
`納財`, `般移` ↔ `安牀`, `牧養` ↔ `納畜`.
Nguồn: https://www.shidianguji.com/zh/book/SK1619/chapter/1l9llrodhvktk

Vì thế engine phải phân biệt: **nguyên liệu Nên/Kị**, **quyết định
điều kiện/ngoại lệ**, và **dòng Nên/Kị được chú ra lịch**.
Không đồng nhất không chú với không có dữ liệu.

### Q11: cùng tri thức, hai hướng hỏi

Hán mở Q11 phân biệt:

- Lập/phô chú lịch: `鋪注萬年書則以事爲經以神爲緯`.
- Chọn ngày giờ: `選擇吉日時則以神爲目以事爲綱`.
  Và nhấn: `選擇由事起` — tuyển trạch bắt đầu từ **việc định làm**.
  Nguồn: https://www.shidianguji.com/zh/book/SK1619/chapter/1l9llrr4rdde7

Q11 còn nói hợp ba danh mục **67 Ngự dụng, 37 Dân dụng, 60 Thông thư**;
đó là ba tập có trùng nhau, không phải 164 nghiệp vụ độc lập.
73 section canonical trong `docs/research/q11-full-inventory.md` là
**số mục tra cứu**, không là số luồng sản phẩm.

### Q33: tương chủ không áp lên mọi việc bằng cùng một công thức

Hán Q33 `論相主` trực tiếp nói `修造以宅長一人之命爲主` và
`葬以亡命爲主`; còn nêu `從來皆論生年不論生日` — trong phép
đang bàn, trọng tâm là **năm sinh**, không mặc định đòi ngày sinh đầy đủ.
Có các quy tắc xét năm mệnh và Long–Sơn–Hướng.
Nguồn: https://www.shidianguji.com/zh/book/SK1619/chapter/1l9lm18lh4d2a

**Hệ quả:** bắt một ngày sinh của người dùng cho mọi lần xem lịch
không đúng ngữ cảnh. Tương chủ là **đầu vào có vai trò**: chủ nhà,
người mất, tế chủ…, tùy phép tuyển trạch có bằng chứng áp dụng.

## 5. Kết luận nguồn và các điểm CHƯA ĐƯỢC SUY DIỄN

- **Có nguồn:** hệ 36 quyển nhiều tầng, phép luận cát hung có phân cấp,
  tuyển nhật theo việc, phô chú có quan hệ chéo, sự kiện quy mô khác nhau
  đòi hỏi thông tin khác nhau, một số việc có tính phương vị/tương chủ.
- **Suy luận sản phẩm hợp lý nhưng KHÔNG phải lời sách:** kiến trúc
  chung một engine và nhiều entrypoint UI, schema state/provenance, API
  đặt tên ra sao, nhóm menu hiện đại.
- **Chưa source-lock:** mọi biến thể Q10 ngoài phạm vi đã xác minh,
  tổng quát hóa phép sáu đẳng cho hoạt động chưa nghiên cứu, lịch giờ
  chuyên biệt Q32–34, cách phối hợp các quy tắc tương chủ/các sát phương.
- **Cấm suy diễn:** không biến lời bình Mai Cốc Thành thành quy tắc Hán;
  không coi một ngày là tuyệt đối tốt/xấu; không dùng số vertical đã code
  để đại diện số việc Nên/Kị của ngày; không dùng sách khác để lấp ô trống.

Tài liệu quyết định áp dụng: `docs/decisions/0013-book-led-core-flows.md`.
