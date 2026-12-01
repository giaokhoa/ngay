# D4 / PC01 — Phủ định câu Nghi ghép §6/§12 khi không có Thiên Ân (Q5)

**Khảo chứng song bản trực tiếp 01/12/2026 — CHỈ PHỦ ĐỊNH MỘT CÂU NÊN GỐC, KHÔNG CHỌN NGÀY.** Phạm vi là hai mục Quyển 11 ban chiếu/tuyên bố chính sự, không phải hai vertical/engine riêng.

## Các trang nguyên thư đã mở lại

- **Việt canonical Tập I, Quyển 11, trang in 845/PDF 852**: mục **BAN CHIẾU** ghi “Lại Thiên ân với Dịch mã, Thiên mã, Nhật kiến gộp vào”. **Quyển 11 in847/PDF854**: **TUYÊN BỐ CHÍNH SỰ** ghi “Lại: Thiên ân cùng gộp với Dịch mã, Thiên mã, ngày Kiến”. Đã kiểm trên ảnh thực trang PDF, không OCR.
- **Hán Quyển 11** từ bản ghim `KR3g0051_011.txt` SHA256 `b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be`, **WYG_011-7b** (Q11 §6 頒詔) và **WYG_011-9a** (Q11 §12 宣政事) đều in nguyên văn riêng mệnh đề Nghi **`又天恩與驛馬天馬建日併者`**.
- **Việt canonical Tập I, Quyển 5**, in404–405/PDF411–412: mục **THIÊN ÂN**, biểu vòng và Lịch lệ xác nhận 15 ngày Can Chi. **Hán Quyển 5 WYG_005-18b..19a**, đoạn `天寳歴曰天恩者...` / `歴例曰常以甲子至戊辰巳卯至癸未巳酉至癸丑凡一十五日`. Chữ `巳` trong hai nhóm sau theo **Hán transcription** cần được phân biệt với Can **`己`** được định danh trong 15 cặp nguồn Q5 đã kiểm độc lập ở mã hiện có. **Không sửa byte Hán, không ghi đè bất đồng tự dạng bằng diễn giải.**

Mười lăm Can Chi của oracle Q5 đã có: **Giáp Tý, Ất Sửu, Bính Dần, Đinh Mão, Mậu Thìn, Kỷ Mão, Canh Thìn, Tân Tị, Nhâm Ngọ, Quý Mùi, Kỷ Dậu, Canh Tuất, Tân Hợi, Nhâm Tý, Quý Sửu**. Bộ test này cố ý sao chép **độc lập** danh sách ngày từ chứng cứ Q5, không sinh expected từ bộ tính production. Hai nguồn Hán/Vietnamese nguồn Q5 đã có test song bản của tính Can Chi 15 ngày.

## Phép logic an toàn: một điều kiện bắt buộc không có thì cả câu Nghi ghép không khớp

`q11-compound-source-proposition.ts` đã kiểm từ nguyên Hán **một nhóm trước `天恩`** và **nhóm sau `驛馬天馬建日`**, giữ đúng marker `又 / 與 / 併者`. Bản nguồn **không cho phép gỡ cả câu thành bốn Nên độc lập**. Ngay cả khi cách nối giữa Dịch Mã, Thiên Mã và ngày Kiến chưa có oracle, **Thiên Ân vẫn là điều kiện cần** để toàn bộ câu ghép ứng nghiệm.

| Thiên Ân (15 ngày Q5)      | Các yếu tố còn lại           | Kết quả cả câu Nghi Q11 §§6/12                           | Quyền kết luận          |
| -------------------------- | ---------------------------- | -------------------------------------------------------- | ----------------------- |
| **Chắc chắn không có**     | Bất kỳ/UNKNOWN               | **`KHONG_KHOP_DIEU_KIEN`** (Nghi ghép **không áp dụng**) | **Không** kết luận ngày |
| **Chắc chắn có**           | Chưa có oracle tổ hợp đầy đủ | **`CHUA_DU_CHUNG_CU`**                                   | **Không** kết luận ngày |
| Không có ngữ cảnh Q5 chung | Không rõ                     | **`CHUA_DU_CHUNG_CU`**                                   | **Không** kết luận ngày |

Không có nhánh nào phát **`KHOP_DIEU_KIEN`** từ phép phủ định này. **Chỉ một chứng thư nguồn cho 73 mục**, đọc Q5 Thiên Ân từ **factor pass hiện có**, không gọi thêm evaluator. §9/§46 có nhóm ghép khác, **không được nội suy áp chung**. §8 có hạn định việc con cũng không được đổi phạm vi.

## Cổng tính nhất quán và Q10 PC02/03

- `q11-original-section-closure.ts` so exact chữ, ID, nguồn §6/§12 và hai nhóm, rồi dùng `chungNhanDungYeuToNguon(MaYeuTo.THIEN_AN, context)` đã kiểm nguyên Q5 15 Can Chi; FALSE → `KHONG_KHOP_DIEU_KIEN`; TRUE/thiếu ngữ cảnh → UNKNOWN.
- `q10-pc02-pc03-priority-source-day.ts` chỉ nới kiểm điều kiện của **mệnh đề nguồn §12** từ “phải UNKNOWN” thành “**không được TRUE**”. **Không mở bất kỳ thao tác gộp/lược chữ Nên Q10**; Q10 PC02/03 vẫn `CHUA_CO_ORACLE_Q10_CHU_NEN_SAU_CAN`. `kiemTraTinhNhatQuanNguonQ10Q11` kiểm lại nguyên chứng thư và cấm giả sửa FALSE↔UNKNOWN hoặc TRUE.
- Cấu trúc `menhDeToHop` tiếp tục ghi **câu pháp nguyên thư chưa có oracle toàn câu**, tách biệt kết quả một ngày cụ thể từ `chungNhanTronMenhDeNguon`. Cả hai chiều tra cứu dùng cùng chứng thư, **một** factor pass.

## Kiểm thử và thống kê theo đúng một ngày

Các kiểm chứng: **12 tháng × 60 ngày Can Chi**, **365 ngày dân sự 2026**, ngày đổi 12 tiết Jie ×3 IANA zones, tra hai chiều 29 ngày, Q10 PC02/03, HTTP/SSR source-only, thử giả sửa văn bản/điều kiện/phép cân/giấy phép ngày. Kiểm hai tháng và lúc giao Jie: Thiên Ân cố định theo Can Chi nên vẫn có thể phủ định dù các yếu tố Trực/tháng đang UNKNOWN.

**Mẫu 29/11/2026, Asia/Ho_Chi_Minh (ngày Đinh Mùi):**

- Q11 mục có **đủ true/false nguyên mệnh đề nguồn**: **46/73** (từ 44/73 sau PR #378, trước đấy 41/73).
- **11 nhóm/32 lá** vẫn `CHUA_DU_CHUNG_CU` (trước đây 12/34), cụ thể **đã loại từ nhóm UNKNOWN duy nhất** `又天恩與驛馬天馬建日併者` liên quan §§6/12 vì cả hai đều **FALSE** trên ngày mẫu. Không suy rằng hai mục có quyền cấp ngày cát/hung.
- Trên ngày **có** Thiên Ân, hai câu ghép vẫn UNKNOWN; con số 46 **chỉ là snapshot**, không là số thường trực.

**Cổng chưa đạt:** 15 Kị nguyên bản `土王用事後` và 4 Nghi `母倉` thiếu oracle độc lập cho ranh `後`, các nhóm 兵福/兵寶 chưa có điều kiện quân sự, và **31/31 khoản Q10 chưa có phép cân Nên/Kị cùng ngoại lệ trên ngày hoàn chỉnh (0/31 full-day oracle)**. D4/D5 **PARTIAL**, tuyệt đối không chọn ngày/giờ tốt từ Nghi ghép này.
