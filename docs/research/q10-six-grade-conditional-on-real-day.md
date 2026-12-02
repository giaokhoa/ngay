# Q10: thực thi phép sáu bậc × gặp Đức trên chứng thư Q11 của ngày thật

**02/12/2026 — một bộ luận Q10/Q11 dùng chung. Không cấp phán quyết ngày tốt/xấu.**

## Chứng bản nguyên thư

- **Việt Tập I in tr.793–794 (PDF trang 800–801)**, đã đọc ảnh scan gốc của người dùng. Đoạn trước sáu bậc ghi phải xét Cát và Hung nặng nhẹ, ngoại lệ các ngày **Trừ/Kiến/Phá...** cùng ngày Chuyên Kị. Kế đó sáu cấp từ Thượng đến Tối hạ, với các nhánh gặp/không gặp Đức.
- **Hán Q10 WYG_010-33b..34a** từ SHA đã ghim 48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5: bắt đầu `除建破等日條例簡易及專忌之日無庸分别外餘分為六等`. Sáu câu nguyên Hán đối chiếu chính xác bằng nguồn `q10-six-grade-original-balance-source.ts`.

| Cấp nguồn Q10         | Khi giả định gặp Đức    | Khi giả định không gặp Đức               |
| --------------------- | ----------------------- | ---------------------------------------- |
| Thượng (吉足勝凶)     | Theo Nên, không theo Kị | Theo Nên, không theo Kị                  |
| Thượng thứ (吉足抵凶) | Theo Nên, không theo Kị | Theo cả Nên và Kị                        |
| Trung (吉不抵凶)      | Theo Nên, không theo Kị | Theo Kị, không theo Nên                  |
| Trung thứ (凶勝於吉)  | Theo cả Nên và Kị       | Theo Kị, không theo Nên                  |
| Hạ (凶又逢凶)         | Theo Kị, không theo Nên | Mọi việc đều Kị                          |
| Tối hạ (凶叠大凶)     | Mọi việc đều Kị         | **Nguyên văn không có nhánh 不遇 riêng** |

Đây là bảng cách **đọc câu cân Q10**, không phải công thức tự động xác định ngày thuộc cấp nào. Đặc biệt, không lấy số lượng thần sát Cát/Hung làm phép cân trọng lượng, không tự suy nhánh không gặp Đức của cấp Tối hạ.

## Phép thực thi trên ngày đã cài đặt

`apps/api/src/evaluation/q10-six-grade-conditional-day.ts` được gọi trong bộ nguồn Q10/Q11 chung khi người dùng tra một mục Q11:

1. Lấy chứng thư **toàn bộ mệnh đề Nên/Kị Q11 đã đối chiếu Hán và Việt**, đúng ngày dân sự/múi giờ và đúng mục công việc. Ghi số mệnh đề Nên/Kị gốc chứng minh được **khớp** và số mệnh đề còn UNKNOWN.
2. **Trước** khi xử lý bảng sáu bậc, kiểm ngày Kiến/Phá và Chuyên Kị đúng việc bằng chứng thư Q10 hiện có (57 quan hệ Chuyên Kị–việc). Không mượn Kị của việc khác; §58 vá tường `補垣` vẫn riêng, không gán sang `塞穴`.
3. Nếu đã chắc chắn thuộc trường hợp **loại trừ**, **không** dựng 12 nhánh giả định. Nếu chưa chứng minh loại trừ, dựng **12 nhánh có điều kiện** theo chính sáu câu nguồn và cùng chứng thư Q11 đang tra — nhưng không tự nâng thành **đủ điều kiện áp dụng**, vì chữ `等日`, trọng lượng Cát/Hung và Đức áp dụng vẫn chưa khóa.
4. Mỗi nhánh mang `duocChonNhanhChoNgay=false`, `duocPhepPhoChu=false`. Kết quả toàn ngày mang `daXacDinhDangThucTe=false`, `daXacDinhDucApDung=false`, `duocKetLuanNgay=false`. Chỉ diễn giải **nếu** các điều kiện nguồn được chứng minh về sau.
5. API một ngày, tra khoảng và phân trang đều nhận **cùng một lần luận** trong `q11-dual-source-query.ts`, không tạo evaluator Q11 riêng, không tính lại thần sát. Giao diện J4 mở bảng sáu cấp trong chi tiết, J2 báo rõ chưa biết bậc thực. Web kiểm cùng nguồn, hai trường hợp Đức, thứ tự Hán, metadata Q11 và cổng loại trừ; cấm giả quyền phô chú.

## Kết quả kiểm chứng thực tế

Chạy API build thực trên **112 ngày dân sự**, bốn mục Q11 §§19, 51, 9, 58, thuộc tháng 11/2026, 3/2026 và 1/2026, múi giờ Asia/Ho_Chi_Minh. **93 ngày/việc có đúng 12 nhánh giả định**, **19 ngày/việc chứng minh loại trừ**, **77 bộ Q11 đủ mệnh đề nguồn**, **35 bộ Q11 còn UNKNOWN**. Đây là số đếm **mẫu thử**, không phải độ phủ toàn sách.

- **01/11/2026 — §19**: mệnh đề Kị gốc khớp 1, Nên gốc khớp 0, còn UNKNOWN 0; bảng giả định đủ 12 nhánh. Chưa biết ngày ở bậc nào.
- **01/03/2026 — §51**: mệnh đề Nên gốc khớp 1, Kị gốc khớp 1, còn UNKNOWN 0; bảng giả định đủ 12 nhánh. Chưa xác định Đức hoặc trọng lượng Cát–Hung, nên chưa thể chọn ngày.
- **01/01/2026 — §9**: Nên/Kị gốc đều có mệnh đề khớp, nhưng còn 2 UNKNOWN; vẫn không kết luận.
- **01/03/2026 — §58**: một mệnh đề Kị khớp và một UNKNOWN; phạm vi việc con vẫn giữ đúng.

Test bộ luận nguồn và các ngày thật nằm trong `q10-six-grade-conditional-day.spec.ts`, UI chống giả trong `q10-six-grade-conditional.spec.tsx`. Đã kiểm cả ba API thật có cùng kết quả ngày/việc, không ngày nào được chọn. Cổng Q10/Q11 hiện hành vẫn chặn công bố.

## Điều chưa được giải

**Quan trọng nhất:** chưa có oracle gán được **bậc thực của ngày và Đức ứng dụng**, cũng chưa hoàn thiện toàn bộ ngoại lệ và phép cân 31 khoản Q10. Do đó đây **không** phải thuật toán chọn ngày/giờ hoàn chỉnh. Để kết luận ngày phải chứng nhận được bậc từ quan hệ trọng lượng cát–hung theo nguyên thư, rồi xét lại Nghi/Kị và các Chuyên Kị đúng việc. Tuyệt đối không tự dùng điểm số hoặc chỉ đếm thần sát.
