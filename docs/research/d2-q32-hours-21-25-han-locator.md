# D2.4 — Định vị Hán bản Nhật biểu, hàng 21–25 (CHƯA ĐỐI CHIẾU VIỆT)

**Ngày định vị:** 01/12/2026. **Trạng thái:** `HAN_LOCATED_ONLY`, **không được nâng số ô oracle song ngữ**.

- Hán bản archive `apps/api/src/sources/source-archive/KR3g0051_031.txt`, SHA-256 `6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce`.
- Phạm vi chính xác: `甲申日十二時` đến trước `己丑日十二時`, thuộc `六十日時辰定局` quyển 32.
- Bản Việt Tập II **chưa đọc ảnh gốc** cho năm hàng này trong lần định vị; không ghi kết quả cặp thần giờ, không xử lý sai khác dịch/transcript và không cấp phép chọn giờ.

| Ngày (Hán)       | Folio xuất hiện trong vùng hàng | Giờ chứa `五不` trong transcript Hán |
| ---------------- | ------------------------------- | ------------------------------------ |
| 甲申 (Giáp Thân) | WYG_031-11a                     | 午 (Ngọ)                             |
| 乙酉 (Ất Dậu)    | WYG_031-11b                     | 巳 (Tị)                              |
| 丙戌 (Bính Tuất) | WYG_031-12a                     | 辰 (Thìn)                            |
| 丁亥 (Đinh Hợi)  | WYG_031-12b                     | 夘 (Mão)                             |
| 戊子 (Mậu Tý)    | WYG_031-13a                     | 寅 (Dần)                             |

`q32-hours-21-25-han-locator.spec.ts` kiểm SHA pinned, thứ tự sáu heading ranh giới, 5×12 khung giờ và năm marker `五不` ngay trong Hán archive. **Đây là test định vị chứng cứ, không phải oracle hoạt động:** chưa nhập bất kỳ hàng giờ nào vào registry/startup guard, không tăng `soDongGioQ32DaKhoaNguon` hoặc `soOGioQ32DaKhoaNguon` (giữ **22/60 hàng, 264/720 ô hẹp** đã đối chiếu trước đó).

**Bước còn thiếu:** mở và đọc ảnh scan đúng trang Việt Tập II tương ứng; đối chiếu cả 60 tên Thần giờ với Hán theo từng ô; đăng ký mọi sai khác; chỉ khi đó mới xem xét ledger production cùng source gate/test chống sửa. Chưa đủ cơ sở phát hành giờ tốt hoặc ngày tốt (Q10 vẫn thiếu full-day oracle).

## Đã hoàn tất giai đoạn đối chiếu Việt sau locator (01/12/2026)

Bản Việt Tập II **PDF 664–665 / trang in 661–662** đã được đọc trực tiếp; xem [sổ song ngữ cùng 60 ô mới](d2-q32-hours-21-25-bilingual-source.md). Số 22/60 và 264/720 ở trên chỉ là ảnh chụp tiến độ **trước** lần đối chiếu này; hiện **27/60 và 324/720** phạm vi hẹp. Không cấp phép kết luận ngày/giờ.
