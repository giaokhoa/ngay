# D7 — Quyển 3: Thái Tuế / Tuế Phá (Đại Hao), chỉ đối chiếu phương vị theo năm

**30/11/2026 — SOURCE-LOCKED cho hai mục Q3, KHÔNG phải oracle chọn ngày hay hướng tốt/xấu.**

## Hai chứng bản đã trực tiếp mở

- Việt Tập I do người dùng cung cấp: Quyển 3 Nghĩa lệ I, **Thái Tuế** PDF p228–231 / trang in 222–225 có hình 12 chi năm, mỗi năm chuyển một vị; **Tuế Phá–Đại Hao** PDF p233 / trang in 227 có hình 12 chi đối và ví dụ năm Tý ở Ngọ.
- Hán WYG_003 từ Kanripo revision 8b5522eb0299afbd575f1cb556e972c71c40c42a, file KR3g0051_003.txt, SHA256 44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616. Đã mở WYG_003-13b (太歲), 15b (đối phương), 16b (歲破, 子年在午順行十二辰), 17a (大耗 chính là 歲破).
- Hai hình Việt và câu Hán 歲破者太歲所衝之辰也 cùng định danh Tuế Phá là chi xung Thái Tuế theo năm. Cùng nguồn Hán có 按大耗即係歲破. Đây là đồng vị/đồng nghĩa trong Q3, KHÔNG gộp với thần sát ngày DAI_HAO thuộc Q4.

## Hợp đồng rất hẹp, chống kết luận giả

Module spatial Q3 nhận CHỈ một Địa chi năm chữ Hán từ 12 chi. Năm dân sự, mốc đổi năm hay Lập Xuân cần oracle lịch riêng trước khi gọi; module KHÔNG nhận Gregorian year, DOB, ngày hoặc giờ. Vòng 24 sơn Q2 đã có chứng bản đối chiếu: Thái Tuế là đúng ô chi năm; Tuế Phá (Đại Hao Q3) là ô cách 12/24 vị trí; mỗi ô có cung Q2.

Sơn tác động (nếu có) phải thuộc đúng 24 sơn Q2, không là la bàn, vĩ độ, địa chỉ hoặc phương công trình tự suy. Quan hệ trả về chỉ có: CHUA_CO_SON_TAC_DONG; TRUNG_O_THAI_TUE; TRUNG_O_TUE_PHA_DAI_HAO; KHONG_TRUNG_HAI_O_DA_DOI_CHIEU. Không trùng hai ô này KHÔNG có nghĩa phương/ngày còn lại đều tốt.

Mọi đầu ra giữ duocPhepKetLuanPhuongTotXau=false, duocKetLuanNgay=false; không sửa calendar/factor/hoạt động production, không suy ranh đổi năm, không phán cát/hung. Toàn Q3 có 36 mục đánh số; PR này chỉ khai thác hai mục có liên quan, Q3 vẫn chưa được nâng status oracle.

## Tests và blockers

5 test nguồn và tính toán: checksum cùng 4 marker trang Hán, đối chiếu các câu Hán gốc; 12 địa chi năm / 12 chi đối; 12 x 24 sơn tác động; dữ liệu UNKNOWN thiếu hướng, đầu vào sai; chặn verdict/đo la bàn/DOB.

**D7 gate CHƯA ĐẠT:** Thiếu xử lý ranh năm đã thẩm định, độ và phương thực địa, điều kiện hiệu lực Q3 từng việc/người, Q8, Q14–19, Q32, Q33–34, bộ ngày kiểm chứng độc lập và phép cân Q10.
