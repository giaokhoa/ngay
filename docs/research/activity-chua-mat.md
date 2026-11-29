# Chữa mắt / 療目 — source lock

Status: ORACLE_TESTED / PRODUCTION

## Q11 baseline

Nguồn exact:

- Việt Tập I p.854, mục **Chữa mắt**;
- Hán Q11 `WYG_011-16b`, `療目 忌閉日`.

**0 Nên / 1 Kị**: chỉ Kị **Bế nhật (`閉日`)**. Q11 không có Nên riêng; một ngày không Kị **không được nâng thành Nên**.

## Q10 semantics

Q10 `WYG_010-37b..38a`, `閉日(血支)` liệt kê `療目` trong các Kị Bế nhật, rồi phân biệt ba nhánh:

- **Tứ Trọng** (`子午卯酉`) và **Tứ Mộ** (`辰戌丑未`): gặp Thiên Đức, Nguyệt Đức, hai Đức Hợp, Thiên Xá hoặc Thiên Nguyện thì không ghi Kị, cũng **không ghi Nên** (`凡所忌者則不註宜所宜者亦不註忌`). Thiếu nhánh giải hợp lệ thì Bế vẫn Kị.
- **Tứ Sinh** (`寅申巳亥`): Bế nhật `從月煞論`. `療目` không có Kị Nguyệt Sát activity-specific, nên Kị Bế được bỏ; nếu ngày rơi vào hội `諸事皆忌` theo Nguyệt Sát hoặc yếu tố khác, global-hard Q10 vẫn chặn.
- Các trường hợp còn lại: Bế nhật Kị.

Production tái dùng đúng ba nhánh `閉日` đã source-lock trong khai trương, chuyển `DELEGATE Nguyệt Sát` sang bỏ **Kị Bế riêng** của Chữa mắt (không thay global-hard). Tất cả các hard-day `諸事皆忌` được lấy từ resolver Q10 toàn cục đã source-lock ở Nhập học; không kéo toàn bộ hung của Cầu y/trị bệnh sang.

`閉日` còn mang tên `血支`, nhưng Q10 nói Huyết Chi **chuyên Kị châm cứu**, không thêm identity Huyết Chi Kị riêng cho Chữa mắt.

## Không được gộp với Cầu y/trị bệnh

Q11 `求醫療病` có một bảng Nên/Kị dài, còn `療目` chỉ có `忌閉日`. Đây là hai section khác nhau. Không clone Kị Nguyệt Phá, Tứ Phế, Ngũ Mộ, Tử Khí... từ Cầu y/trị bệnh sang Chữa mắt.

## Q7 và shared calendar

Hoàng/Hắc đạo Q7 là lớp supplementary, không blanket-block Chữa mắt. Vì `療目` không thuộc nhóm miễn Vô Lộc/Thượng Sóc/Tứ Ly/Tứ Tuyệt/Hối của Q10, shared annotations vẫn xét theo quy tắc chung; dù không có Nên Q11, tuyệt đối không tạo Nên khi gỡ Kị.

## Product mapping

- code: `CHUA_MAT`;
- title: **Chữa mắt**;
- Hán: `療目`;
- route: `/chua-mat`;
- API: `/date-selection/chua-mat`.

Chức năng đối chiếu văn bản lịch thư, không thay thế việc khám và điều trị y khoa.

## Oracles

- `chua-mat-rules.spec.ts`: exact 0 Nên / 1 Kị;
- `chua-mat-conflict.spec.ts`: Bế thường giữ Kị, giải theo tháng và Đức/Xá, Tứ Sinh theo Nguyệt Sát, ordinary hung không invent Kị, global hard vẫn thắng;
- `han-q11-oracle.spec.ts`: independent `療目` fixture;
- `han-q10-semantic-oracle.spec.ts`: independent Bế monthly/hard cases;
- service/controller regression: 38 hoạt động trong tổng quan tháng.

## D4 — Chứng nhận trọn văn bản nguồn không có Nên

[Chứng nhận nguồn §37 療目](d4-q11-negative-only-section-37.md) đã xác nhận **null Nên, duy nhất Kị 閉日** từ Việt Tập I tr.854/Hán WYG_011-16b và lời kết 療目針刺無宜日. Đây là **mệnh đề Q11 nguồn-only**; source kernel vẫn khóa Q10 final oracle, không đồng nhất kết quả đánh giá legacy chuyên việc Chữa mắt với lời khuyên chọn ngày đủ Hiệp Kỷ.
