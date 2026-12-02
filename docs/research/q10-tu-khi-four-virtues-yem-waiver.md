# Q10 死氣 — Tử Khí, bốn Đức và ngoại lệ tháng Thìn/Tuất Nguyệt Yếm

02/12/2026. Hai nguồn được mở và đối chiếu: nguyên thư Hán Quyển 10 **WYG_010-55a..56a**, bản Việt Tập I **trang in 814/PDF trang 821**. Câu chính ghi:

> 與天德月德天德合月德合併(天赦天願不得與死氣併)止忌安撫邊境選將訓兵出師求醫療病餘不忌辰戌月值月厭雖與德合併猶忌

Theo đó, Tử Khí vẫn Kị ở các nhóm quân sự (An phủ biên cảnh, tuyển tướng luyện binh, xuất sư) và **cầu y chữa bệnh**, ngay cả khi có bốn Đức. Với các việc khác, nguồn cho phép bỏ **đúng lá Kị 死氣** nếu gặp **Thiên Đức, Nguyệt Đức, Thiên Đức Hợp hoặc Nguyệt Đức Hợp**; **Thiên Xá/Thiên Nguyện không thay Đức**. Riêng **tháng Thìn/Tuất đồng thời gặp Nguyệt Yếm 月厭**, dù có Đức vẫn Kị, không được áp phép hóa giải.

Đã triển khai trực tiếp trong module `q10-tu-khi-virtue-yem-source-waiver.ts`, lấy **bốn Đức gốc từ Q11 §9**, đối chiếu hai Đức Hợp với Q5 PC31 cùng ngày, và **Nguyệt Yếm gốc từ Q11 §9** chứ không suy từ việc Q11 mục đang xét có/không liệt kê Nguyệt Yếm. Chứng thư Q11 đúng nguồn `死氣` mã `TU_KHI` chỉ hiện ở §§20,21,22,32,36,55,68; giữ mọi mệnh đề khác (bao gồm `月厭`). Giao tiết đổi tháng, chưa khóa việc con hoặc nguồn Kị chưa biết luôn cấm suy ra miễn Kị. Bản gốc Q11 bất biến.

Các ngày/việc đối chứng thực theo **Asia/Ho_Chi_Minh**:

- **31/01/2026 §32 Giải trừ 解除**: Q5 xác nhận **天徳合, 月徳合**, Q11 §32 có một lá Kị gốc **死氣**; Q10 bỏ được riêng lá ấy. **§§20–22 quân sự và §36 chữa bệnh** giữ **死氣**, không được áp cùng miễn Kị.
- **28/04/2026 §32 Giải trừ**: tháng Thìn, Q5 có **天徳, 月徳**, nhưng nguồn Q11 §9 xác nhận **月厭** khớp. Q11 §32 còn cả **月厭, 死氣**; Q10 giữ cả hai, vì đúng ngoại lệ **辰戌月值月厭雖與德合併猶忌**.
- **11/05/2026 §32 Giải trừ**: Q5 Nguyệt Đức Hợp khớp, xử lý riêng **死氣**, trong khi **§36 chữa bệnh** vẫn giữ.

Kết quả được nối vào **một sổ Kị Q11 thô trước/sau ngoại lệ Q10**, cùng các ngoại lệ Kiếp Sát, Trực Thu, Tai Sát, Nguyệt Sát, Nguyệt Hình, Nguyệt Hại, Yếm Đối/Chiêu Dao và Đại Thời/Hàm Trì. Ba API nguồn và UI tra ngày/khoảng/trang cùng phản ánh chứng thư. Không mở kết luận **Nên, ngày tốt hoặc giờ tốt** khi 31 Phô chú Q10, phân cấp sáu bậc theo ngày và các mệnh đề Q11 chưa khóa chưa hoàn thành.
