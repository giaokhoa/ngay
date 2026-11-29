# D4 — Địa Nang 地囊 Quyển 6: dùng bảng đính chính 按, loại bảng Lịch lệ sai

**Trạng thái: Q6 corrected source proof, SHADOW, không phải kết luận ngày.**

## Phép quyết định do chính sách đưa ra

Đối chiếu trực tiếp **bản Việt Tập I trang in 540–541 (PDF trang 547–548)** với Hán Quyển 6 **WYG_006-55a..58a**, mục `地囊`. Bản Hán đặt bảng truyền `歴例` ở WYG_006-55a, rồi **phần `按`** từ WYG_006-56b..58a giải thích phép Nạp Giáp của các quẻ theo tam hợp bốn mùa, và chốt **`四十八字中誤二十三字`** — 23 chữ trong 48 chữ bảng truyền bị sai, nay hiệu đính. Bản Việt trang in 540–541 gọi rõ là “Xét” và dẫn bảng tương ứng; không được dùng bảng Lịch lệ đầu mục làm oracle khi chính sách đã bác.

**Một định nghĩa đúng nguồn** `DINH_NGHIA_DIA_NANG` ở `earthwork-factor-definitions.ts` đã giữ **2 ngày Can Chi / Chi tháng** theo bảng `按`, với Hán–Việt references và warning. Không xem Địa Nang như một bảng chỉ Chi ngày, không dùng bảng truyền cũ, cũng không làm phép Ngũ Mộ Q5 thay thế.

## Một kiểm chứng nguồn chung

`q6-dianang-corrected-source-proof.ts` đọc nguyên định nghĩa source-locked, kiểm 12 Chi tháng, mỗi tháng đúng hai Can Chi, thực tế Can Chi của ngày phải trùng và đúng **một factor chung** trong `TinhYeuToNgayService`. Từ chối factor giả/thiếu/trùng, ref giả hoặc không có ghi chú về 48 chữ/23 chữ, Hán gốc khác `地囊`. Nếu cả ngày có giao tiết chuyển Chi tháng, **chưa xác nhận cả ngày**. `q11-native-fact-witness.ts`, `q11-source-coverage-audit.ts` và `q10-q11-source-consistency.ts` dùng cùng proof, không viết evaluator Địa Nang cho riêng từng việc.

**8 tests mới**: oracle độc lập **12 tháng × 60 Can Chi** từ chính `按`, các chữ khác với bảng truyền (ví dụ tháng hai dùng **Ất Mùi**, không phải Quý Mùi), 365 ngày thật, tháng giao tiết Lập Xuân ở 3 múi giờ, nguồn giả/mất/trùng, hai chiều tra cứu cùng một lượt factor mỗi ngày; không có verdict ngày tốt/xấu.

Kiểm kê sau nhóm: **580/624 rule trong code** có gốc Q11 được đọc bởi các phương pháp nguồn, **44** rule code còn chưa có method (765 rule code tất cả, 141 ngoài Q11). **Không dùng 580/624 để suy tỷ lệ số hóa hay độ đầy đủ của toàn bộ 73 mục sách.** Q10 31 khoản phô chú, ngoại lệ, PC23 Hán-only và Q12 Phục/Xã vẫn chặn.

Xem [7 bảng Quyển 6 trước](d4-q6-ritual-branch-monthly.md), [kiểm kê Q11](d4-q11-rule-implementation-coverage-audit.md), [cổng đủ nguồn](d4-q10-q11-source-readiness-gate.md).
