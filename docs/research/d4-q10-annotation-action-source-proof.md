# D4 — Chứng minh chữ thao tác Phô chú đúng khoản Q10; không mượn ngoại lệ

**Trạng thái:** sửa sai lệch nguồn ở lõi Phô chú SHADOW, thêm dấu vết chữ Hán gốc cho các thao tác có căn cứ. **Chưa giải phép cân cát–hung của ngày thực, chưa được phô chú và chưa chọn ngày.**

## 1. Lỗi nguồn phát hiện được

Theo Hán **Q10 PC25**, nguyên văn `凡吉凶相抵有宜安葬不註忌啟攢有宜啟攢不註忌安葬`. Nó chỉ định trường hợp **cát–hung cân bằng mà vẫn có Nên** của việc **安葬/啟攢** và việc liên hệ không ghi Kị. **Không có câu `遇徳猶忌` hoặc `仍註忌`** trong khoản 25.

Trước khi sửa, nguồn mô phỏng nhận `phepCan=CAT_HUNG_CAN_BANG_CO_NEN` cùng `ducVanKy=true`, bật `chuKy=true` và ghi lý do `DUC_VAN_KY_GIU_KY` với **PC25**. Đây là **mượn ngoại lệ sai khoản**, không có chứng cứ Hán cho thao tác, bất kể giả thiết cân ngày có vẻ hợp lý.

Hai sai lệch liên quan cũng được khóa:

- Nếu `phepCan=THEO_KY_KHONG_THEO_NEN`, Kị gốc **đã được giữ**, không được gán một quyết định Đức vẫn Kị cho **PC04** vốn có tiền đề `吉足勝凶從宜不從忌`.
- PC06 chỉ cho phép giữ Kị do `從忌不從宜` trong trường hợp **có chính trigger cát thần PC06** và thuộc tám mục PC06; không tự ghi một trace PC06 chỉ vì tồn tại cờ `theoKyKhongTheoNghi=true`.

Đây là thiết kế **ưu tiên và ngoại lệ theo khoản**, không thể thay bằng xét vài boolean Nên/Kị ngang hàng.

## 2. Cổng chữ Hán nguyên bản ở đúng nơi tạo trace

- `q10-original-action-proof.ts`: đối chiếu `maKhoan` + `maMucNguon` + `lyDo` với **chữ thao tác đúng khoản Hán** đã ghim `DIEU_LE_PHO_CHU_Q10`, trả `chuThaoTacHan`, vị trí ký tự, trang WYG, cùng nhãn `CHU_THAO_TAC_HAN_Q10_CHUA_KHOA_ORACLE_CAN_CAT_HUNG`, `duocPhepPhoChu=false`.
- Với PC02/03 chứng minh chữ `止註宜`; PC04/05 có `從宜不從忌` hoặc `如遇徳猶忌之事則仍註忌`; PC06 phân biệt `不註忌` và `從忌不從宜`; PC07/10/13/14 kiểm `不註宜`; PC25 chỉ cho phép `有宜安葬` hoặc `有宜啟攢`, đúng source section 72/73.
- Những trace **thực hiện thao tác annotation** nhưng thiếu đúng chữ phải **ném lỗi ngay lúc ghi trace** (`kiemTraVetThaoTacGocQ10`); các trạng thái **chưa khóa**, không có quyết định source-local hoặc dòng theo Kị Q10:01 vẫn được ghi là **chưa có phép chứng minh thao tác cụ thể** thay vì bịa một đoạn Hán.
- Nhánh PC25+Đức vẫn Kị chuyển `phepCan` về `CHUA_KHOA_PHEP_CAN`, giữ nguyên Nên/Kị gốc và các cờ input trong bản sao trạng thái, không áp PC25 để lược Kị liên thông. Nhánh `THEO_KY` không phát exception PC04; PC06 phải có trigger cát thần PC06 mới có thể ghi ngoại lệ PC06.

Không thay ngày production, không đưa kết quả mô phỏng vào source-witness Q11 và không nâng 31 khoản thành full oracle.

## 3. Kiểm chứng và ranh giới

Bộ thử dùng **nguyên chữ Hán đã có checksum**, kiểm cả trường hợp trước đây phát sai:

- **PC25** `ducVanKy=true`: `CHUA_KHOA_NGU_CAN` đúng §72/73, không ghi `DUC_VAN_KY_GIU_KY` PC25, không tác động dây chuyền đến Kị §73.
- **PC04/05**: ngoại lệ Đức vẫn Kị vẫn có đúng câu Hán và giữ chứng cứ Kị gốc; `THEO_KY` không giả mượn PC04; PC06 không tự chạy khi thiếu trigger.
- Một tập thao tác có căn cứ ở PC02/03/04/05/06/07/10/13/14/25 phải trả **nguyên chữ và vị trí trong đúng khoản**; các trace bị giả nội dung/loại thao tác sai khoản bị cổng nguồn từ chối.
- Trạng thái `coNenGoc/coKyGoc` không được đổi thành kết luận ngày tốt/xấu; mọi `vetChuNguonThaoTac` luôn ghi `duocPhepPhoChu=false`.

**Chưa hoàn tất:** chữ thao tác là phép kiểm **đúng provenance**, không phải oracle kích hoạt **đủ phép cân theo Q10 PC01**, độ đủ 73 mục Q11, hay các ngoại lệ toàn Quyển 10. PC23 bản Việt bị lược, Q12 Hai Xã và chuyên luận người/phương/giờ vẫn còn chặn. Tiếp tục theo đúng [thiết kế một kernel](../system-blueprint.md), [đối chiếu nguyên Hán Q10](d1-q10-31-verbatim-han-integrity.md) và [Q10 PC08 ↔ Q11 §56](d4-q10-pc08-q11-56-source-condition-link.md).
