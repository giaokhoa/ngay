# D4 — Chứng cứ Nên/Kị **gốc từng rule Quyển 11** cho luồng Q10 chung

**Trạng thái:** raw-Q11 positive witness **có giới hạn**; đã mở rộng thêm nguồn [Nguyệt yếm Q4 và Vãng vong Q6 có chứng cứ tháng/tiết](d4-q11-month-factor-witness.md); KHÔNG phải bộ phô chú hoàn thiện, không tuyên bố giải hết 73 mục và **không đưa kết quả vào API chọn ngày**.

## Nguồn đã đối chiếu trong repository

- Bản Việt Tập I p.862 và Hán Q11 `WYG_011-25a..26a` có **ba đề mục khác nhau**: `SECTION_71 破土` (Phá thổ), `SECTION_72 安葬` (An táng), `SECTION_73 啓攢` (Khải toản). Các phần đã có bộ quy tắc nguồn trong `activities/pha-vo-dat-rules.ts`, `an-tang-rules.ts` và `cai-tang-khai-toan-rules.ts`, được gắn cả nguồn Việt/Hán Q11.
- Các luật Nên nguồn được kiểm **từng rule** trên thần sát Quyển 5: `鳴吠` (Ô phệ/Minh phệ) và `鳴吠對` (Ô phệ đối/Minh phệ đối). Q5 có bảng **Can Chi ngày cố định**, nguồn Việt T1 p.470 và Hán Quyển 5; đối chiếu với `DINH_NGHIA_O_PHE` / `DINH_NGHIA_O_PHE_DOI`.
- Chính các section Q11 cho Nên: `§71 = 鳴吠 ∨ 鳴吠對`, `§72 = 鳴吠`, `§73 = 鳴吠對`. **Đây chỉ là nhận dạng các positive rule**, không được coi các việc khác của Q11 đã cân hoặc đủ điều kiện cho ngày thực.

## Ngăn nhầm nguồn từ cách cài cũ

Các bộ rule theo hoạt động đã tồn tại, nhưng kết quả
`DanhGiaNgayService.danhGia` đã qua xử lý xung đột Q10
và các phép riêng của từng nhóm. **KHÔNG** được lấy kết quả
`coNen/coKy` đã qua xử lý ấy làm `coNenGoc/coKyGoc` đầu vào
phô chú Q10: sẽ tạo quan hệ vòng lặp sai nguyên sách.

Hàm mới `layChungCuTungRuleNguonQ11` là **một bộ kiểm chứng nguồn chung, đọc-only**:

1. Chỉ nhận quy tắc của đúng `maVerticalHienTai` trong danh mục **73 section Hán**; không tự tạo thêm mục hay tách alias.
2. Chỉ nhận luật có **toàn bộ** source refs thuộc Q11, tên Hán đúng section, và có **cả** `BAN_VIET` cùng `HAN_BAN` ở trạng thái `daXacMinh=true`. Luật đã pha thêm Q10, ref sai/quyển khác, hoặc ref không xác minh bị từ chối.
3. Chỉ áp dụng khi `dieuKien.loai === 'YEU_TO'` và factor thuộc tập có bảng ngày fixed Can Chi đã đối chiếu `O_PHE / O_PHE_DOI`. Mọi yếu tố Trực, Thổ vượng, tháng âm, sao khác và các điều kiện gộp **chưa được diễn dịch** trong phép này.
4. Fact factor phải khớp **đồng thời** code factor mà service trả, **ngày Can Chi** trong bảng Q5, và source refs trong định nghĩa Q5; duplicate/mismatch sẽ throw. Source factor chưa khóa thì không trả positive witness.
5. Chỉ xuất `nenCoChungCu[]` và `kyCoChungCu[]` với `maRule`, `maYeuTo`, `tacDong`, `nguonQ11` và `nguonYeuTo`. Không có kết quả nào đồng nghĩa với “không Nên” hay “không Kị”.
6. Trả **`daKhoaToanBoMucQ11: false`** cố định; tuyệt đối **không** sinh một `DuKienPhoChuQ10` giả khi thiếu trọng số/cân cát hung/ngoại lệ và thứ tự ưu tiên.

## Bài kiểm và ranh giới

8 tests mới trong `q11-native-fact-witness.spec.ts`:

- Duyệt 30 ngày **tháng 11/2026**, dùng chính `TinhLichService` và `TinhYeuToNgayService.tinh` để lấy Can Chi/nguyên thần; assert đúng positive source cho ba section.
- Trường hợp không có matched factor được giữ **UNKNOWN**, không biến thành chứng cứ âm tính.
- Rule pha Q10/Q6, factor có nguồn thiếu kiểm, và factor **giả có tên đúng nhưng sai ngày Can Chi** đều bị khóa.
- Chặn duplicated factor/rule, nhầm vertical và source section chưa có hoạt động.
- Test khẳng định không có `coNenGoc`, `coKyGoc` hay `xepLoai` ở output.

**Cần làm trước khi nối full Q10 vào production:** mở rộng oracle nguyên bản Q11 cho cả các nhóm yếu tố/Trực/Thổ vượng/phần việc con mà sách phân biệt; xây phép cân cát–hung Q10 theo chính 31 điều lệ và exception source facts, không suy “không có match” là negative proof; kiểm soát thứ tự phô chú liên thông và Q33/Q34 khi có ngữ cảnh cá nhân/hướng. D4 shadow hiện chỉ nhận nguồn thực cho PC15/16/27 và witness positive riêng Q11, **chưa nhận các raw Q11 facts này làm đầu vào hoàn chỉnh**.

Xem [Thập nhị Trực gốc Q11 có guard ngày giao tiết](d4-q11-twelve-officer-witness.md),
[một chỉ mục 73 mục dùng cho hai hướng tra cứu](d4-q11-one-book-index.md),
[73 mục Q11](d1-q11-73-han-source-index.md),
[adapter PC27 ngày thực](d4-q10-pc27-real-day-evidence.md),
[phô chú chung](d4-unified-annotation-shadow.md).
