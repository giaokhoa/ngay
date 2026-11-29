# D4 — Bốn câu ghép `又…與…併者` Quyển 11: giữ hai nhóm, chưa luận Nên

**Trạng thái: ĐÃ KHÓA CẤU TRÚC NGUỒN VIỆT–HÁN / CHƯA KHÓA TOÁN TỬ NỘI BỘ / KHÔNG PHÁN NGÀY.**

## Căn cứ từ trang sách nguyên bản

Đã mở **ảnh PDF bản Việt chính do người dùng upload**, Tập I, trang **in** 845, 846, 847 và 856 (PDF pages **852, 853, 854, 863**, tương ứng). Hán bản pin `KR3g0051_011`, edition **WYG**, cho đúng bốn câu nguyên văn bên dưới. Mỗi vế được chép thành danh sách từ Hán giữ đúng trật tự; không đọc dấu phẩy Việt thành toán tử OR nếu chưa có phép luận trong sách.

| Mục nguồn Q11                      | Việt Tập I  | Hán WYG_011 | Chữ Hán ghép đúng phía 宜                      | Hai nhóm                                             |
| ---------------------------------- | ----------- | ----------- | ---------------------------------------------- | ---------------------------------------------------- |
| **§6 頒詔** — Ban chiếu            | tr. **845** | **7b**      | `又天恩與驛馬天馬建日併者`                     | `天恩` với `驛馬/天馬/建日`                          |
| **§9 詔命公卿招賢** — Chiếu hiền   | tr. **846** | **8a**      | `又月恩四相時徳吉期天喜與驛馬天馬併者`         | `月恩/四相/時徳/吉期/天喜` với `驛馬/天馬`           |
| **§12 宣政事** — Tuyên bố chính sự | tr. **847** | **9a**      | `又天恩與驛馬天馬建日併者`                     | `天恩` với `驛馬/天馬/建日`                          |
| **§46 修倉庫** — Sửa kho tàng      | tr. **856** | **19a**     | `又收日母倉六合五富天倉與月徳四相時徳開日併者` | `收日/母倉/六合/五富/天倉` với `月徳/四相/時徳/開日` |

Bản Việt thể hiện rõ quan hệ **“lại… với… gộp vào”**; ví dụ §46 ghi thêm nhóm **ngày Thu, Mẫu thương, Lục hợp, Ngũ phú, Thiên thương** gộp với **Nguyệt đức, Tứ tướng, Thời đức, ngày Khai**. Bản dịch không đủ để tuyên bố các tên **trong từng nhóm** là `AND` hay `OR`, hoặc phép ưu tiên Q10. Nhóm đầu và nhóm sau phải giữ độc lập; không phá câu thành nhiều ngày Nên đơn lẻ.

## Biểu diễn và invariants

`q11-compound-source-proposition.ts` dùng **một parser nguồn** cho cả bốn câu, kiểm exact `又 + nhóm trước + 與 + nhóm sau + 併者` trên **đúng chuỗi 宜** của source ledger, đúng WYG page, offset, tiêu đề và nhóm token. Mỗi mục có một mệnh đề, với:

- `nhomTruoc` / `nhomSau`: chữ Hán nguyên và danh sách token theo thứ tự, offset trong đoạn `nenHan`.
- `dauHieuGhep='又_與_併者'` và `dieuKien={loai:'VA', cac:[CHUA_KHOA(NHOM_TRUOC), CHUA_KHOA(NHOM_SAU)]}`: cấu trúc **cùng ghép hai nhóm**, nhưng hai lá **UNKNOWN** vì toán tử/chứng cứ của từng nhóm chưa có oracle.
- `ketQuaDieuKien='CHUA_DU_CHUNG_CU'`, `duocKetLuanNgay=false`; không tạo `nenCoChungCu` hay `chungNhanTronMenhDeNguon` từ câu ghép.
- `q11-source-grammar-boundary.ts` **tiếp tục chặn** những tên sao chỉ xuất hiện bên trong `又…與…併者` khỏi danh sách mệnh đề Nên độc lập. Không xóa cổng này khi thêm AST.

`q10-q11-source-consistency.ts` kiểm tính toàn vẹn của **toàn bộ nhóm chữ nguồn** trên mọi ngày, từ chối cả xóa câu, tráo vế, xóa token, sửa vị trí, đổi `YI` sang `JI`, hoặc giả `KHOP`/phán ngày.

Ngày→mục và mục→ngày dùng **cùng một object** trong source bundle hiện hữu; một lượt tính thần sát/ngày; mục §12 **không có crosswalk** vẫn có câu nguồn. API có thêm `mucCoCauGhep` (bốn mục) và `chiTietMucDaChon.menhDeToHop` trong endpoint **đang có** `/book/volumes/11/day-source-evidence`. Web khóa chính xác bốn mẫu nguồn và hiển thị hai nhóm, luôn cảnh báo **chưa phải Nên / chưa đủ quyền chọn ngày**. Không sinh route/vertical/engine mới.

> **Cập nhật sau §30:** việc chứng nhận toàn nguồn của §30 đưa số mục đủ văn bản lên **6/73**, đủ điều kiện ngày ổn định lên **5/73**; bốn câu ghép trong tài liệu này vẫn **chỉ** chứng nhận cấu trúc, không tăng độ phủ. [§30](d4-q11-return-home-section-30.md).

## Kiểm chứng độc lập và phạm vi chưa hoàn tất

- Test chữ Hán, trang Việt–Hán và offset/nhóm **độc lập** với mảng runtime, gồm cả token đầu tiên bị ngữ pháp cấm phát raw Nên.
- **365 ngày năm 2026** giữ đúng cả bốn câu và trạng thái UNKNOWN; không dùng Can Chi/Trực trung gian để suy **nhóm đã hợp**.
- Hai hướng truy vấn chung factor pass, kể cả §12 source-only.
- Test backend/API/web bác certificate bị thêm/bớt/tráo/đổi phép toán hoặc bật verdict; các case kể cả sửa lý do `Q11_NGUON_CO_TO_HOP_CHUA_CO_ORACLE`.
- **5/73 mục Q11** có đủ **chữ Nên/Kị hai bản** (tính cả §38), trong đó **chỉ 4/73** có đủ phép kiểm mọi điều kiện Q11 **trên ngày không giao tiết** (§17/37/59/64); §38 còn thiếu oracle Huyết Kị. Bốn câu ghép này chỉ chứng nhận **cấu trúc**, không tăng độ phủ toàn mục hay mở quyền phán ngày. Toàn bộ 31 khoản Q10 chưa có full-day oracle, `duocKetLuanNgay=false` không thay đổi.

**Bước sau:** đọc Q10 về các trường hợp phối hợp và đối chiếu bảng/tháng/ngày liên quan để chứng minh toán tử _trong mỗi vế_, khi đó mới được phép thử tạo dương tính nguồn cho chính câu phức (vẫn không thành kết luận ngày nếu thiếu full Q10). Không dùng ứng dụng lịch khác làm oracle.

Xem [grammar boundary](d4-q11-source-grammar-boundary.md), [các câu giới hạn việc con](d4-q11-scoped-source-propositions.md), [mục Q11 nguồn đầy đủ](d4-q11-full-source-mixed-59-64.md), [source-policy](../source-policy.md).
