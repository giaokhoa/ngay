# D4 — Câu nguyên thư Q11 không có Nên: §37 療目 (Chữa mắt)

**Trạng thái: TRỌN NGUỒN GỐC CỦA MỘT MỤC (4/73 Q11), KHÔNG CÓ NÊN, KHÔNG CÓ KẾT LUẬN CHỌN NGÀY.**

## 1. Đọc đúng chữ của hai bản

Đã trực tiếp xem ảnh scan PDF _Hiệp Kỷ Biện Phương Thư_, **Tập I trang in 854**: “**CHỮA MẮT — Kị: ngày Bế**”. Mục này **không in dòng Nên**. Ngay sau đó là mục **CHÂM CỨU — Kị: Huyết chi, Huyết kị**, cũng không có Nên nhưng là **mục §38 khác**; không ghép nguồn của hai mục.

Bản Hán **Quyển 11**, mã **WYG_011-16b**, mục **療目**, chỉ có **`忌閉日`**, `nenHan: null`. Quan trọng hơn, đoạn **lời kết chung của Quyển 11** ghi đúng **`療目針刺無宜日`** (không có ngày Nên cho chữa mắt và châm cứu). Đây là nguồn độc lập để xác nhận rằng thiếu dòng Nên không phải do bỏ sót dữ liệu. Chính văn Hán và lời kết đã ghim tại `sources/hiep-ky-q11-han-clause-ledger.ts`, cú pháp `KHONG_CO_DONG_NEN_RIENG` tại `evaluation/q11-original-grammar-ledger.ts`.

Bộ rule có đúng **một** mệnh đề nguồn `CHUA_MAT_KY_BE_NHAT`: `KY`, `TRUC:BE`, hai refs **Việt T1 tr.854** và **Hán WYG_011-16b**. Không tạo bất kỳ mệnh đề `NEN` nào, **kể cả ở ngày không phải Bế**.

## 2. Cùng một compiler, không tạo bộ tính Chữa mắt mới

Cơ chế `q11-original-section-closure.ts` dùng **`nenHan: null` là giá trị nguồn có nghĩa**, hoàn toàn khác chuỗi rỗng, khác `忌無`, khác `KHONG_KHOP_DIEU_KIEN` và khác chứng nhận “có ngày Nên”. §37 bổ sung loại hình mới vào bộ chứng nhận đã có §17 Nhập học, §59 Quét dọn nhà cửa, §64 Tróc nã:

| Cú pháp nguồn Q11            | Ví dụ hiện đã khóa | Hành vi                                                                                   |
| ---------------------------- | ------------------ | ----------------------------------------------------------------------------------------- |
| Có Nên, Kị `無`              | §17, §59           | Kiểm hết các mệnh đề Nên; **không** tạo Kị Q11 giả                                        |
| Có Nên và có Kị              | §64                | Kiểm đủ cả hai phía, không bỏ qua Kị Vãng Vong                                            |
| **Không có dòng Nên, có Kị** | **§37**            | `cacMenhDeNen=[]`, `chuHanNen=null`; kiểm đúng Kị Bế, tuyệt đối không đảo nghĩa thành Nên |

`TRUC:BE` được giải từ **cùng Chi tháng theo tiết và Chi ngày** của một source bundle Q4/Q10/Q11. Cả ngày giao tiết đổi tháng có Kị Bế **UNKNOWN**, không lấy Trực giữa trưa cho cả ngày. Cờ `daKhoaToanBoMucQ11TrongNgay` chỉ nói **đã đọc đủ toàn câu Q11**, kể cả khi Bế **không khớp**. Nó không nói “có Nên”.

Cổng `q10-q11-source-consistency.ts` từ chính **nguồn §37** dựng lại toàn bộ chứng nhận để chặn giả dòng Nên, đổi `忌閉日` sang `忌無`, mất Kị hoặc thay Trực; cùng logic dựng lại như ba mục trước. `readiness-gate` chỉ bỏ lý do `Q11_CHUA_KHOA_TOAN_BO_MENH_DE` khi đủ điều kiện ngày. **Vẫn giữ** nhắc `Q11_NGUON_KHONG_CO_DONG_NEN_RIENG_XEM_LOI_KET`, **vẫn giữ** `Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE` và `duocKetLuanNgay=false`.

## 3. Hai hướng và giao diện

- **Ngày → 73 mục:** §37 có chứng nhận đầy đủ câu nguồn dù ngày không phạm Bế, điều này tuyệt đối **không** làm tăng số mục **Nên** được chứng minh.
- **Việc §37 → các ngày:** giữ **đúng cùng object chứng nhận Q11** từ chiều ngày, một lượt thần sát/ngày.
- API `/book/volumes/11/day-source-evidence` phân biệt nguyên văn `chuHanNen:null`, `chuHanKy:'忌閉日'`, `cacMenhDeNen:[]`, và một mệnh đề `cacMenhDeKy`. Không thêm endpoint/vertical.
- Giao diện ghi rõ **“Không có dòng Nên riêng”**, có trích **`無宜日`**, cùng cảnh báo **“ngày không phạm Kị cũng không tự trở thành ngày Nên”**. Client từ chối null bị đổi chuỗi, phát mệnh đề Nên giả hoặc xóa Kị.

## 4. Oracle và giới hạn

- **12 Chi tháng × 60 Can Chi = 720** trường hợp, kiểm riêng Trực Bế theo thứ tự Kiến trừ Q4 (không dựa vào bộ chọn ngày).
- **365 ngày dân sự thực năm 2026**, ngày Bế vs không Bế, **không phát một dấu Nên nguồn Q11 nào**.
- **12 tiết đổi Chi tháng × ba múi giờ IANA**, giữ UNKNOWN, không nhận nguồn đủ cả ngày khi Trực đổi trong ngày.
- Fail closed khi thay refs/chữ Hán/nhãn Nên–Kị/Trực/tháng, thiếu hoặc thêm mệnh đề, giả kết luận; kiểm hai hướng, HTTP API và UI.

**Phạm vi:** tổng cộng **4/73 mục Q11** đã có chứng nhận nguồn trọn Nên/Kị; **69 mục chưa đủ**, **31 khoản Q10 chưa có full-day balance/exception oracle**, và các mục Q12/người/hướng/giờ còn thiếu. **Không một kết luận ngày tốt/xấu nào được mở bởi thay đổi này.** Logic xung khắc legacy của Chữa mắt có Q10 Bế nhật riêng nhưng không biến chứng nhận nguồn Q11 mới thành kết luận Phô chú đầy đủ.

Xem [ba ca trước (§17, §59, §64)](d4-q11-full-source-mixed-59-64.md), [đọc nguồn và legacy Chữa mắt](activity-chua-mat.md), [sơ đồ hệ thống](../system-blueprint.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md).

**Tiếp nối nguồn mục liền sau:** [§38 Châm cứu](d4-q11-unmapped-source-only-section-38.md) cũng không có Nên nhưng khác §37: **hai Kị Huyết Chi/Huyết Kị**, có một Kị chưa có oracle Q4/5/6 ngày; vì thế 5 mục đã khóa trọn nguyên văn hai bản, **chỉ 4** mục có khả năng kiểm hết mệnh đề Q11 trên ngày ổn định.
