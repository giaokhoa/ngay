# Q12 Hai Xã: chú thích “năm ngày” có hai cách đọc, chỉ là đối chiếu bóng

**02/12/2026 — ISSUE #395 VẪN MỞ. Không suy ngày Xã, Kị Phục/Xã, ngày tốt, giờ tốt.**

## Hai chứng bản nguồn đúng trang

Đã mở trực tiếp **PDF Tập I người dùng cung cấp, PDF trang 877 (đếm từ 1), in trang 870**; chính văn dưới tiêu đề **Hai xã** viết: “'Lịch lệ' nói rằng trước sau hai phân (Xuân phân, Thu phân) gần ngày Mậu là Xã.” Câu tiếp theo **nằm trong ngoặc riêng**, không phải chính văn Hán: “Có chú thích của Thiên Chủ nói rằng: Ngày Mậu trước sau ngày Lập Xuân năm ngày là Xuân Xã, ngày Mậu sau ngày Lập Thu năm ngày gọi là Thu Xã. Cần khảo cứu thêm ND.” Phía dưới là **Tam phục** ghi ba mốc Canh, không giải nghĩa từ “năm ngày” của Hai Xã.

Hán KR3g0051_012.txt SHA256 0583e8a3b3b07435d3aba8d56d0387bac5f5621dd183447ad22640b0ea0e61cb, **WYG_012-10b** viết 二社 歴例曰二分前後近戊為社. Không có chú thích Thiên Chủ tại folio đang dùng, không có lời chọn Mậu trước/sau khi cùng gần. Hán chính văn là **hai phân**, chú thích Việt là **hai Lập**, không đồng nhất.

## Các ứng viên được tách riêng, không chứng nhận

Chứng thư nghiên cứu đã có doiChieuHaiXaNguonQ12 vốn liệt kê các ngày Mậu gần **Xuân phân/Thu phân**, giữ **cả hai** ứng viên khi hòa như ngày **15/03/2026 và 25/03/2026** cùng cách Xuân phân năm ngày, và so ngày Mậu thứ năm sau hai Lập của **hàm legacy**, không nhập source Ji.

Bổ sung chuThichVietChuaPhanXu dưới hai bản ghi Xã, với **ba điều riêng**:

1. cacNgayMauNeuDocNamNgayDanSu: phép thử giả thuyết **năm ngày dân sự** quanh Lập xuân [−5,+5], hoặc **sau Lập thu** [0,+5] (bao gồm mốc để không tự phân xử từ “sau”). Đó là **một cách đọc có thể kiểm toán**, không phải tác giả chứng ngày Xã nào trong khoảng.
2. ngayMauThuNamNeuDemLan: phép thử giả thuyết **Mậu thứ năm sau Lập**, trả đúng ngày **legacy** đã tồn tại, nhưng KHÔNG coi legacy chứng minh chú thích muốn nói “thứ năm”.
3. tinhTrang=CHU_THICH_VIET_NAM_NGAY_CHUA_RO_CACH_DEM_KHONG_NHAP_LICH, duocChonNgayXa=false, duocKetLuanNgay=false; ngày nguồn Hán gần hai phân vẫn được giữ **riêng**, không gộp ứng viên hoặc xếp hạng.

Khi phương án “năm ngày dân sự” trống ở mùa Thu, **không thể kết luận không có ngày Xã**, vì còn khả năng đọc Mậu thứ năm hoặc phần chính văn Hán. Hàm này **không đổi** tinhCacNgayPhucXa, các factor, Q10/Q11 bundle, endpoint, Web hay bảng chọn ngày.

## Độc lập và bảo vệ UNKNOWN

Test sử dụng ảnh Việt trên PDF877/Tập I in870 làm **lời chép tay nguồn** (PDF quét không có text), pin SHA và câu Hán tại WYG_012-10b. Với **201 năm 1900–2100 × ba múi giờ IANA = 603 bộ năm/múi giờ, 1.206 mốc Xã**, test tự tính tất cả ngày Mậu giả định từ vòng 10 Can ngày, đối chiếu hai Lập và hai Phân. Với **từng ứng viên** Hán gần phân, giả thuyết năm ngày dân sự hoặc ngày Mậu thứ năm, test gọi **đúng cổng phủ định Q11 §33** và yêu cầu CHUA_DU_CHUNG_CU, không cho KHONG_KHOP_DIEU_KIEN sai hoặc TRUE Kị.

Bộ so sánh kiemTraHaiXaNguonQ12 nhận **năm, múi giờ độc lập của yêu cầu**, tái tạo chứng thư, bác bỏ ngày Mậu giả, đổi chú thích Việt thành Hán, sửa provenance, cờ cho chọn ngày và chỉnh năm/múi giờ. Không phải cổng phát hành kết luận ngày; lớp quan sát này chỉ phân biệt ba kiểu bằng chứng.

**Chưa giải được #395**: chú thích thuộc thẩm quyền ai, chữ “năm ngày” chính xác, tie-break Mậu cùng gần hai phân và phạm vi kéo dài 伏日. Q10 full-day **0/31**, Q11 nguồn ngày mẫu **56/73**; UNKNOWN và cổng chặn chọn ngày giữ nguyên. GitHub Actions CI disabled_manually, chỉ nhận kiểm thử cục bộ trên commit cuối.
