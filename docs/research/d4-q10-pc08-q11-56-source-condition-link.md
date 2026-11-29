# D4 — Quyển 10 khoản 08 và Quyển 11 mục 56: một phép đọc điều kiện nguồn, hai quyển

**Trạng thái:** ĐÃ ĐỐI CHIẾU CHỨNG CỨ ĐIỀU KIỆN. **CHƯA PHÔ CHÚ, CHƯA CÓ QUYẾT ĐỊNH NGÀY.** Bản Hán đã được ghim checksum: Q10 WYG_010-74a và Q11 WYG_011-21b.

## 1. Chính sách: không lẫn “忌” với “不註宜”

Hán **Quyển 10 PC08** ghi nguyên câu:

> 凡夘日忌穿井不註宜開渠壬日忌開渠不註宜穿井

Hán **Quyển 11 §56 開渠穿井** ghi hai mệnh đề có phạm vi:

> 壬日止忌開渠卯日止忌穿井

| Điều kiện ở ngày dân sự | Q11 §56: nguồn Kị của việc con         | Q10 PC08: liên hệ tới việc con còn lại                           |
| ----------------------- | -------------------------------------- | ---------------------------------------------------------------- |
| Chi ngày **Mão**        | `卯日止忌穿井` — phạm vi **đào giếng** | `夘日忌穿井不註宜開渠` — có cấu trúc **không ghi Nên đào kênh**  |
| Can ngày **Nhâm**       | `壬日止忌開渠` — phạm vi **đào kênh**  | `壬日忌開渠不註宜穿井` — có cấu trúc **không ghi Nên đào giếng** |

**Chỉ đọc được điều kiện Can/Chi không đồng nghĩa đã chứng nhận Kị gốc, hoặc được phép bỏ Nên.** `不註宜` là **lược chú Nên** khi điều kiện Kị tương ứng và quy trình phô chú được chứng minh, **không phải một Kị mới cho việc đích**. Bản Hán Q10 viết **`夘`**, Q11 viết **`卯`**; cả hai glyph được giữ nguyên trong chứng cứ, chỉ liên hệ với danh tính Chi Mão đã chứng nhận bằng phép đọc nguồn chính xác này. Không thực hiện thay ký tự Hán toàn cục.

§56 vẫn **chưa có vertical di sản**, cũng không thể kết luận toàn bộ mệnh đề Nên/Kị của chính §56. Khoản Q10 PC08 vẫn ở trạng thái **chưa có full-day oracle**; PC23 Hán-only và Q10 ưu tiên/ngoại lệ vẫn chưa đủ. Không dùng kết quả `KHOP_DIEU_KIEN` để đổi `chuNen` hay `chuKy` cuối.

## 2. Kiến trúc dùng chung một bộ điều kiện

**Một abstract algebra** `evaluation/source-condition.ts` cho **cả Q10 và Q11**, gồm `CAN_NGAY`, `CHI_NGAY`, `VA`, `HOAC`, `CHUA_KHOA`, với đúng ba trạng thái `KHOP_DIEU_KIEN`, `KHONG_KHOP_DIEU_KIEN`, `CHUA_DU_CHUNG_CU`. `q11-source-proposition.ts` giữ các tên export Q11 để tương thích nhưng không chứa một thuật toán khác.

- `q10-q11-scoped-clause-crosswalk.ts`: đúng **một phép chiếu nguồn Hán PC08 ↔ Q11 §56** trong **một source bundle ngày**. Kiểm đúng nguyên văn Q10 từ `DIEU_LE_PHO_CHU_Q10`, trang WYG, đúng **hai mệnh đề Q11** đã biên dịch cùng chữ và offset, đúng tên việc con, cặp quan hệ Q10 source→đích **khác** nhau. Không có 31 evaluator Q10 hoặc danh tính việc thứ 74.
- Mỗi quan hệ mang `chuHanKhoanQ10`/vị trí, `chuHanMucQ11`/vị trí, tên việc con nguồn/đích, trạng thái biểu thức từ **chính Can Chi Q11 đã tính**, các cờ hằng `duocPhepBoChuNen=false`, `duocKetLuanNgay=false`, phạm vi `Q10_PC08_CHI_CHUNG_CU_DIEU_KIEN_CHUA_PHO_CHU`.
- `q10-q11-source-day-bundle.ts` tính **một lần các yếu tố/ngày**, tạo `lienHePhamViQ10Q11` từ **cùng row Q11 §56**, không gọi factor lần hai. `q10-q11-source-consistency.ts` kiểm trước tiên **73 mục Q11 gốc**, tiếp đó mới kiểm liên hệ PC08, chống bundle bị chỉnh sửa để tự phát lược chú Nên.
- `q11-dual-source-query.ts` giữ **cùng object quan hệ** cho hai view **ngày→việc và việc→ngày**, không xây một trình chọn ngày khác. API một ngày trả đúng các liên hệ Q10 khi **chọn §56**, những mục khác có danh sách liên hệ rỗng. UI trình bày **riêng** liên hệ Q10, khác với câu nguồn Q11 và khác hẳn raw chứng cứ Nên/Kị; không có nút chọn ngày.

## 3. Đối chứng độc lập và ranh giới hoàn thành

Kiểm riêng **toàn bộ 60 Can Chi** (Chi Mão xuất hiện 5 lần, Can Nhâm 6 lần; không cùng rơi vào một ngày hợp lệ do âm/dương stem–branch), **365 ngày dân sự 2026**, **ba múi giờ IANA**, chính xác 2 câu Hán gốc và offset của cả hai quyển, một factor call/ngày, hai hướng tra cứu dùng cùng object, thiếu Can Chi → UNKNOWN, source/chữ/vị trí/việc con bị giả hoặc cờ `duocPhepBoChuNen=true` đều bị chặn trong bộ kiểm nhất quán. API/client có thử trả dữ liệu giả.

**Đây không phải oracle trọn khoản PC08**: chưa chứng minh mọi dạng ngày/phạm vi Kị trong Q11 §56, chưa chứng minh phép cân cát–hung/ưu tiên/ngoại lệ Q10, chưa kiểm song bản từng mệnh đề. **0/31 full-day-oracles Q10 vẫn bị chặn** và mọi `duocKetLuanNgay=false`. Không thay lựa chọn ngày production.

Tham chiếu [bốn câu Q11 có phạm vi](d4-q11-scoped-source-propositions.md), [nguồn nguyên văn Q10](d1-q10-31-verbatim-han-integrity.md), [một danh tính liên quyển](d4-q10-q11-original-section-identity.md), [thiết kế hệ thống](../system-blueprint.md).

**Các khoản cùng đại số Can Chi tiếp theo:** [Q10 PC09/PC11: ngày Tỵ Kị xuất hành và ngày Đinh Kị cạo tóc, ảnh hưởng việc con của §19/22/34](d4-q10-pc09-pc11-source-day-scope.md). Cùng AST dùng cho PC08 nhưng là phép đọc chữ ngày/phạm vi nguồn, không cho phép bỏ chú Nên hoặc kết luận.
