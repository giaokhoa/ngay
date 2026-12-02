# Q6/Q9 上朔 — hai giả thuyết Can năm liền kề, không tự phân xử mốc năm

> **CẬP NHẬT 02/12/2026:** Hai giả thuyết _riêng lẻ_ vẫn không đủ kết luận mốc năm hoặc ngày nằm trong bảng, nhưng [phép phủ định độc lập trên đủ cả mười Can năm Hán Q9](d4-q6-q9-shangshuo-q9-all-year-stems-necessary-negative.md) đã chứng 50/60 Can Chi ngày không thể là Thượng Sóc bất kể năm. Phần “kết quả chính thức không đổi, mọi Jan–Feb UNKNOWN” dưới đây là **lịch sử trước bước nguồn mới**, không áp dụng cho 50/60 Can Chi ngoài bảng. Q11 §2 và Q10 vẫn UNKNOWN.

**02/12/2026. Issue #390 REMAINS OPEN; đây là một đối chiếu PHẢN VÍ DỤ nguồn, không phải lịch ngày Thượng Sóc hay bằng chứng đổi Can năm.**

## Nguồn Việt gốc mở lại, không mượn lời giải lịch hiện đại

Đã trực tiếp mở lại PDF quét **Tập I, Quyển 6, trang PDF563–564, in trang 556–557**, chú ý trang in 556 mang tiêu đề **THƯỢNG SÓC** cùng sơ đồ năm Can và văn bản:

> “'Kham dư kinh' nói rằng: Ngày Thượng sóc kị yến hội, cưới gả, đi xa, lên quan.”

> “'Lịch lệ' nói rằng: Năm dương lấy can của năm gia vào Dần, thuận số đến Hợi. Năm âm lấy can của năm gia vào Sửu, thuận số đến Tị.”

Câu này **không nói Can năm đổi vào Lập Xuân hay Tết âm**. Trang PDF564/in557 là phần tiếp dẫn giải Hợi/Tị và các mục sau, không cung cấp mốc đổi Can năm cho Thượng Sóc. Không biến suy diễn từ các lịch hiện đại thành kết luận của sách.

Bản Hán ghim:

- Q6 KR3g0051_006.txt, **SHA256 f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a**, WYG_006-70b..71a: 堪輿經曰上朔日忌宴㑹嫁娶逺行上官; 歴例曰陽年以年干加寅順數至亥隂年以年干加丑順數至巳.
- Q9 KR3g0051_009.txt, **SHA256 22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a**, WYG_009-33a..33b: **甲癸亥 乙己巳 丙乙亥 丁辛巳 戊丁亥 己癸巳 庚己亥 辛乙巳 壬辛亥 癸丁巳**, mười dòng **cho một Can năm đã biết**, không chứng mốc dương lịch.

Đây là đọc từ tài liệu dự án Hán ghim + ảnh nguồn Việt thật của người dùng, không phải một công thức truyền khẩu có thể bổ sung khi thiếu sách.

## Hai phép tính phản thực, không phải hai oracle nguyên thư

Ở một ngày dân sự tháng 1–2 trong khoảng 1900–2100 và cùng múi giờ IANA đang xét, đối chiếu năm dương lịch liền trước và năm dân sự hiện tại theo mốc Giáp Tý 1984 của **lịch chung project**. Tra **bảng Q9 đã ghim** riêng cho từng Can năm giả thuyết, đem Can Chi ngày vốn đã có trong kernel so sánh:

- giaDinhCanNamTruoc — giả sử Can năm còn là năm dương lịch trước.
- giaDinhCanNamHienTai — giả sử Can năm là năm dương lịch đang tra.

Mỗi giả thuyết chứa ngày Q9 tương ứng và boolean **trungCanChiNgayNeuGiaDinh** (mệnh đề **nếu giả sử**, không phải kết quả Thượng Sóc). **haiGiaDinhChoKetQuaKhacNhau** chứng được chỗ hai giả định thật sự dẫn đến hai câu trả lời trái nhau trên một ngày. Nếu **hai bên đều FALSE**, vẫn KHÔNG cấp âm tính nguyên thư: chưa chứng hai giả thuyết này bao trùm tất cả quy ước năm của tác phẩm. Không phân xử cách đếm năm, không dùng kết quả giả thuyết làm Ji.

**Tất cả ngày tháng 1–2 vẫn ketQuaMenhDeNguon = CHUA_DU_CHUNG_CU**, **duocQuyetDinhCanNamGoc=false**, **duocPhepPhoChu=false**, **duocKetLuanNgay=false**. Các ngày tháng 3–12 và ngoài 1900–2100 trả **null** để không lạm dụng chứng thư giả định. Kết quả chính thức Q6/Q9 từ nguồn hiện có **không hề bị đổi**, riêng Q11 §2 còn chữ “禄空上朔等日” và đủ Q10 cân cát–hung vẫn thiếu.

## Kiểm chứng và chống tráo chứng thư

- Đóng checksum byte-exact nguyên hai quyển Hán, kiểm folio/câu năm Can và bảng mười hàng độc lập với bảng production.
- **201 năm 1900–2100 × 3 múi giờ × mọi ngày tháng 1–2**: tính hai giả thuyết từ bảng độc lập, phân loại ngày khác nhau, ngày cùng không trùng (đều không nâng kết quả nguồn), kiểm Can Chi ngày chung.
- **731 ngày dân sự 2026 + 2028 nhuận**: 119 chứng thư tháng 1–2, 612 ngày các tháng còn lại null; Q11 §2 vẫn UNKNOWN, Q10 không quyết định, một factor pass/ngày.
- **12 Lập Xuân ×3 múi giờ ×3 ngày kề tiết**: hai khả năng không trở thành lời quyết định vì giữa trưa khác nguồn năm.
- **29 ngày hai chiều nguồn** dùng chung factor pass; chứng thư phản thực không chạy lại vòng tính thần sát.
- **Phép kiểm nhất quán nguồn duy nhất** tái tính chứng thư từ ngày/múi giờ/Can Chi đã khóa; bác bỏ giả nguồn Hán/Viet, tráo Can năm, đổi dấu giả định, thêm quyền ghi chú hay ngày tốt.

**Gỡ #390 vẫn cần:** một đoạn nguyên thư Việt/Hán hoặc lịch ví dụ có năm Can đổi ở ngày dân sự cụ thể, phân xử đúng lúc và múi giờ IANA, không tự chọn Lập Xuân. #388 nguyên Q10 0/31 full-day và Q11 §2 còn mở ngay cả nếu #390 giải; #377/#395 không đổi. Không khai ngày tốt/giờ tốt.
