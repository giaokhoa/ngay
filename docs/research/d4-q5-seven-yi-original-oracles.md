# D4 — Bảy Nghi Q5 cho Quyển 11 §§7/11/14: Can ngày khác phương quẻ

**29/11/2026:** Đây là chứng nhận **mệnh đề của riêng Quyển 11**, không phải phép chọn ngày theo toàn bộ _Hiệp Kỷ Biện Phương Thư_. **14/73 mục Q11 đã khóa văn bản Việt–Hán**; **10/73 mục đủ các mệnh đề Q11 trên mọi ngày không giao tiết**; riêng ba mục §7/11/14 có thể đủ mệnh đề trên ngày ổn định **trong tám tháng có Can ngày** (tức tối đa 13/73 theo ngày). **Q10: 0/31 full-day oracle, duocKetLuanNgay=false**.

## Đồ hình và lời giải nguồn

Đã mở trực tiếp các đồ hình trong PDF canonical Việt Tập I (số PDF = số trang in + 7):

| Nghi Hán Q5             | Trang in / PDF Việt T1 | Nguyên tắc đọc                                                                                                                                    |
| ----------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 天德 — Thiên Đức        | **387 / 394**          | Tám tháng Dần/Thìn/Tỵ/Mùi/Thân/Tuất/Hợi/Sửu ứng Can ngày. Bốn tháng **Mão/Ngọ/Dậu/Tý** ứng **phương quẻ** Khôn/Càn/Cấn/Tốn, **không có Can ngày** |
| 月德 — Nguyệt Đức       | **395 / 402**          | Can ngày theo Chi tháng                                                                                                                           |
| 天德合 — Thiên Đức Hợp  | **398 / 405**          | Can hợp với Thiên Đức ở tám tháng. **Đồ hình p398 có bốn ô trống Mão/Ngọ/Dậu/Tý**; không có phép ngày để khẳng định âm tính                       |
| 月德合 — Nguyệt Đức Hợp | **400 / 407**          | Can ngày hợp theo Chi tháng                                                                                                                       |
| 天赦 — Thiên Xá         | **407 / 414**          | Can Chi ngày theo mùa                                                                                                                             |
| 天願 — Thiên Nguyện     | **411 / 418**          | Can Chi ngày theo Chi tháng                                                                                                                       |
| 王日 — Vượng Nhật       | **426 / 433**          | Chi ngày theo mùa, đúng thuyết nguyên sách ưu tiên                                                                                                |

Phép nguồn và tham chiếu Hán Q5 tương ứng đã ghim trong **q5-extended-source-proof.ts** và các bộ test độc lập. Quyển 11 **§7 覃恩肆赦** (Việt T1 p845, Hán WYG_011-7b) có chín Nghi: bảy mục trên, Thiên Ân theo Can Chi cố định Q5 và Trực Khai Q4. **§11 施恩惠恤孤惸** và **§14 行惠愛雪寃枉緩刑獄** (Việt p847/Hán WYG_011-9a/b) có thêm Dương Đức và Âm Đức Q6 với hai oracle tháng riêng. Cả ba mục ghi **忌無**: không có Kị riêng cho đúng mục Q11, **không** có nghĩa mọi ngày đều Nên.

## Một source verifier, phạm vi đúng theo sách

- Tất cả bảy mệnh đề dùng chung **layDacTaNguonQ5MoRong** và **kiemTraNguonQ5MoRong** trong original-section-closure Q11; kiểm phương pháp, hai nguồn Việt/Hán, quyền chứng minh cả ngày khớp và không khớp ở tháng có phép ngày. Không sinh evaluator thứ hai, raw Nên/Kị mới hoặc vertical thứ 39.
- **Bốn tháng Mão/Ngọ/Dậu/Tý:** bảng Thiên Đức có **phương quẻ**, không phải Can ngày; bảng Thiên Đức Hợp có ô trống. Verifier Q5 chung được sửa: thiếu Can ứng tháng => **coPhepDocNgay=false**, không suy thiếu yếu tố thành một điều kiện nguồn **KHONG_KHOP_DIEU_KIEN**. Hai Nghi ấy giữ **CHUA_DU_CHUNG_CU**, dù ngày không giao tiết.
- **Tám tháng còn lại:** bảy Nghi Q5 có thể kiểm khớp/không khớp; §7 đủ 9/9 mệnh đề, §11/14 đủ 11/11 mệnh đề **chỉ trong phạm vi nguồn Q11** nếu toàn ngày ổn định cùng Chi tháng.
- **Ngày giao tiết đổi Chi tháng theo IANA:** các Nghi theo tháng/mùa/Trực và hai Đức Q6 đều **UNKNOWN cho cả ngày**; riêng Thiên Ân Q5 fixed Can Chi vẫn xác định được.
- **Ngay cả khi đủ nguyên Q11, quyền chọn ngày vẫn bị chặn**: Quyển 10 Phô chú/cân Cát–Hung và ngoại lệ chưa đủ oracle. Trường duocKetLuanNgay luôn false ở kernel, API và web.

## Chứng minh và ngưỡng chưa hoàn thành

**720 tổ hợp = 12 Chi tháng × 60 Can Chi**, expected Q5 đối chiếu từ bảng nguồn độc lập; **480** tháng-Can Chi có Can ngày, **240** thuộc tháng phương quẻ; kiểm lặp đúng trên §7/11/14. **365 ngày dân sự 2026**, **36 giao tiết = 12×3 múi giờ IANA**; một factor pass/ngày. Test backend, API và web kiểm exact câu Hán, số Nghi/Kị, provenance, giả trạng thái UNKNOWN, giả root complete, giả kết luận ngày.

**14/73 đủ văn bản Q11** không đổi; **10/73 đủ mệnh đề Q11 phổ quát trên ngày ổn định**, **tối đa 13/73** ở tám tháng có Can ngày; **Q10 0/31 full-day oracle**. Còn 59 mục Q11 chưa khóa hai chứng bản, §38 thiếu 血忌 oracle và nguồn giờ/hướng/người chưa đủ để phán theo toàn tác phẩm.

Xem [§7](d4-q11-amnesty-section-07.md), [§§11/14](d4-q11-no-ji-headings-11-14.md), [Dương/Âm Đức Q6](d4-q6-yang-yin-virtue-original-oracles.md), [nguồn Q5 nhiều công thức](d4-q5-multiformula-provenance.md), [readiness gate Q10/Q11](d4-q10-q11-source-readiness-gate.md).
