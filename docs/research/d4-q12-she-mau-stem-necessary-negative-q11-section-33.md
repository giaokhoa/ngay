# D4 Q12 / Q11 §33: Can Mậu bắt buộc đối với Xã — phủ định Kị nguồn, không chọn ngày Xã

**02/12/2026 — witness SOURCE-ONLY của chính Q11 §33, không cấp phô chú toàn ngày. Q10 vẫn 0/31 oracle ngày đầy đủ.**

## Nguyên bản đối chiếu trực tiếp

- **Việt Tập I trang in 870 / PDF 877**, ảnh scan người dùng cung cấp: mục “Hai xã” chính văn “trước sau hai phân (Xuân phân, Thu phân) gần ngày Mậu là Xã”. Trong ngoặc là CHÚ THÍCH của Thiên Chủ, **khác với chính văn**, nói ngày Mậu trước/sau Lập Xuân năm ngày và sau Lập Thu năm ngày; kết thúc “Cần khảo cứu thêm ND”. Cả hai câu đều đòi **Can Mậu**, dù mốc gần hai Phân/hai Lập và chữ “năm ngày” chưa được phân xử.
- **Hán Q12 WYG_012-10b**, pinned archive KR3g0051_012.txt SHA256 0583e8a3b3b07435d3aba8d56d0387bac5f5621dd183447ad22640b0ea0e61cb: nguyên câu “二社 / 歴例曰二分前後近戊為社”, ngày **戊** là điều kiện cần. Hai ngày Mậu 15/03 và 25/03/2026 đều cách Xuân phân 20/03 năm ngày: thiếu phép xử lý hòa, không chọn một.
- **Việt Tập I trang in 853 / PDF 860**, Tắm gội: “Kị: ngày Phục xã”; **Hán Q11 WYG_011-15b**, §33 沐浴 nguyên Kị “忌伏社日”. Đây chỉ là điều kiện Kị của việc Tắm gội.
- **Hán Q12 WYG_012-10b**, Tam Phục: “夏至後三庚為初伏四庚為中伏立秋後初庚為末”. Văn bản cho các ngày Canh bắt đầu ba kỳ Phục nhưng **chưa đủ chứng cứ thời lượng**, nên không được loại trừ ngày trong kỳ Phục chỉ vì ngày đó không mang Can Mậu.

## Quy tắc nguồn đã triển khai

Mệnh đề cần thiết được cả Hán lẫn Việt chứng thực: **nếu là ngày Xã thì mang Can Mậu**. Điều kiện phủ định của riêng leaf Kị Phục Xã:

| Bối cảnh dân sự                                                         | Kết quả leaf 忌伏社日                                                  |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Nằm trong **toàn dải có thể là Phục** Hạ chí−1 tới Lập thu+60           | CHUA_DU_CHUNG_CU với mọi Can; chưa xác minh kỳ Phục dài bao lâu        |
| Ngoài dải Phục, trong một vùng hai Phân/hai Lập, **mang Can Mậu**       | CHUA_DU_CHUNG_CU; không biết ngày Mậu nào được chọn làm Xã             |
| Ngoài dải Phục, trong một vùng hai Phân/hai Lập, **không mang Can Mậu** | **KHONG_KHOP_DIEU_KIEN**; không thể là ngày Xã theo bất kỳ văn bản nào |
| Ngoài tất cả các vùng Phục/Xã                                           | KHONG_KHOP_DIEU_KIEN như trước                                         |

**20/03/2026** Xuân phân là **ngày Can Quý**, không thể là Xã dù còn hai ứng viên Mậu ngang nhau; **04/02/2026** Lập Xuân là **Can Kỷ**, cũng không phải Xã. Ngược lại, ngày **03/02/2026** Can Mậu và **15, 25/03/2026** Can Mậu vẫn UNKNOWN. Không khẳng định những ngày này thực sự là Xã; ngày trong dải Phục đều UNKNOWN.

## Thực hiện và chống giả

Module q11-q12-fu-she-negative.ts dùng Can Chi ngày từ lịch dân sự chung, không tính lại factor. Các trường chứng thư mới canNgay, ketQuaCanMauCanThietChoXa, trongKhoangCoThePhuc, trongMotKhoangCoTheXa làm rõ lý do phủ định, tuyệt đối không có trạng thái Kị TRUE. Gate q10-q11-source-consistency.ts tính lại Can ngày, so với Can ngày đã xác thực của cùng bundle, kiểm 5 vùng điều kiện và không tin các trường đầu ra do khách hàng đưa lên. Q11 §33 vẫn dùng chính một source-day bundle, không thay 73 heading hoặc Q10 balancing.

Test 201 năm 1900–2100 ×3 IANA ×4 mốc Phân/Lập ×5 ngày quanh mốc = **12.060 trường hợp**, cộng **731 ngày thực năm 2026 và năm nhuận 2028**, 365 source-day Q11 và 12 tiết đổi tháng ×3 IANA. Test khác kiểm 29 ngày hai chiều, một factor pass/ngày, chống giả cả Can và kết quả source leaf. Những vùng Mậu/ngày Phục còn tranh chấp không được hạ từ UNKNOWN thành KHONG_KHOP.

## Phần vẫn chưa hoàn thành

Hai Phân khác hai Lập, Can Mậu hòa, nghĩa của “năm ngày” và kỳ Phục dài bao lâu vẫn chưa giải quyết. Giảm UNKNOWN bằng một chứng phủ định **không đồng nghĩa được chọn ngày** hay cấp quyền Kị/Nên. Issue #395 và Q10 #388 vẫn OPEN, cùng với #377/#390. Q10 31/31 chữ gốc nhưng **0/31** đủ phép cân toàn ngày. Không chọn ngày, giờ, hướng hoặc phán tốt/xấu.
