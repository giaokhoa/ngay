# D4 Q5 專日 / 伐日: 24 cặp Can Chi cố định, ba Kị quân sự Q11; tác giả không nhận Chuyên là Kị mọi việc

**Đọc ảnh scan Tập I bản Việt ngày 01/12/2026**: Quyển 5 **trang in 450–452/PDF457–459**, mục **“BẢO, NGHĨA, CHẾ, CHUYÊN, PHẠT NHẬT”** (hình bảng và phần Lịch lệ, Xét, Thích ý); Quyển 10 **trang in 825/PDF832**, mục **“NGÀY CHUYÊN – NGÀY PHẠT”**. Đối chiếu Hán `_協紀辨方書_` **Quyển 5 WYG_005-51b..52b** và **Quyển 10 WYG_010-66b**, hai archive pin Kanripo revision `8b5522eb0299afbd575f1cb556e972c71c40c42a`, Q5 SHA256 `93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4`, Q10 SHA256 `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`.

## Bảng **Can Chi ngày** gốc, không phải ngày âm/tháng tiết khí

Hai bảng đều **12 cặp**, thứ tự đúng câu Hán `歴例曰` tại WYG_005-52a. Viết chữ Việt theo scan và giữ nguyên tự dạng `夘` tại những chỗ Hán vốn dùng như vậy.

| Thứ tự | Chuyên Nhật `專日` | Phạt Nhật `伐日`   |
| ------ | ------------------ | ------------------ |
| 1      | Giáp Dần — `甲寅`  | Canh Ngọ — `庚午`  |
| 2      | Ất Mão — `乙夘`    | Tân Tỵ — `辛巳`    |
| 3      | Đinh Tỵ — `丁巳`   | Bính Tý — `丙子`   |
| 4      | Bính Ngọ — `丙午`  | Mậu Dần — `戊寅`   |
| 5      | Canh Thân — `庚申` | Kỷ Mão — `己夘`    |
| 6      | Tân Dậu — `辛酉`   | Quý Mùi — `癸未`   |
| 7      | Quý Hợi — `癸亥`   | Quý Sửu — `癸丑`   |
| 8      | Nhâm Tý — `壬子`   | Giáp Thân — `甲申` |
| 9      | Mậu Thìn — `戊辰`  | Ất Dậu — `乙酉`    |
| 10     | Mậu Tuất — `戊戌`  | Đinh Hợi — `丁亥`  |
| 11     | Kỷ Sửu — `己丑`    | Nhâm Thìn — `壬辰` |
| 12     | Kỷ Mùi — `己未`    | Nhâm Tuất — `壬戌` |

Bản gốc phân loại Bảo–Nghĩa–Chế–Chuyên–Phạt theo Can Chi và ngũ hành. Hán Q5 phân biệt **`專日` = ngày Chuyên** với **`八專` = Bát Chuyên** (một tên thần/điều kiện khác); không được lấy toán hạng của Bát Chuyên để đọc Chuyên Nhật hoặc ngược lại.

## Lời hiệu đính có phạm vi thật, không áp Kị cho mọi hoạt động

Hán Q5 WYG_005-52b `按淮南以專日為吉謂以專從事則有功而遁甲則以專日為凶今按專日所忌止在行軍其他固當從淮南並以吉日論`. Bản Việt p451–452 giải rằng **Chuyên Nhật chỉ Kị hành quân, còn những việc khác theo Hoài Nam coi là cát**. Không lấy câu trích Độn Giáp bảo Chuyên là hung để gắn Kị đồng loạt lên tất cả hoạt động; cũng không biến lời nói cát ở Q5 thành tự động Nên mọi việc Q11/Q10.

**Q10 Hán WYG_010-66b và Việt in p825:** `專日伐日 忌安撫邊境選將訓兵出師 與德合赦願併猶忌`: Kị **ba việc** An phủ biên cảnh, Chọn tướng luyện binh, Xuất sư; gặp **Đức Hợp/Xá/Nguyện vẫn phải Kị**. Hai tên được xét riêng, cả khi một ngày Can Chi nằm ngoài bảng.

## Những gì đã/không được lập trong code

`doiChieuChuyenPhatNguonQ5Q10` nhận **chỉ Can Chi ngày** (đã khóa ngày dân sự, đúng một vòng 60 hợp lệ), xác nhận độc lập Chuyên hoặc Phạt `KHOP_DIEU_KIEN` / `KHONG_KHOP_DIEU_KIEN`; thiếu ngày => UNKNOWN; Can Chi giả không nằm trong vòng 60 => throw. Cùng source kernel Q10/Q11 đọc **sáu lá Kị** (§§20,21,22, mỗi mục 2 lá), **không dùng** Chi tháng theo tiết khí, không bổ sung `MaYeuTo`, không chạy lại factor hoặc chọn ngày.

Vì chỉ dùng Can Chi ngày, ngay **ngày giao tiết đổi tháng** Chuyên/Phạt vẫn có phép đọc nguồn theo Can Chi ngày, **khác** Binh Cát/Binh Cấm/Đại Sát/Tứ Kích phụ thuộc tháng. Q10 `duocPhepXoaKyKhiGapDucHopXaNguyen=false`, `duocKetLuanNgay=false` kể cả khi Chuyên/Phạt trùng với sao cát. Không phán ngày tốt/xấu hoặc chọn ngày xuất quân.

Bằng chứng độc lập: **60 Can Chi ngày × 12 bối cảnh tháng × 2 thần** và 3 lá Q11 (24/60 vị trí ngày thuộc một trong hai nhóm, hai nhóm không trùng nhau), 365 ngày thật 2026 và một factor pass, 12 Jie×3 IANA×3 mục×2 lá = **216 tình huống xác nhận Kị theo Can Chi cố định** chứ không UNKNOWN, chống giả nguồn Việt–Hán/Q10, đảo bảng Chuyên/Phạt, ghép giả với `八專`, và cố mở cờ toàn ngày.

**Mốc 29/11/2026**: Q11 vẫn **41/73** mục được biết đủ điều kiện nguồn do ba mục quân sự còn lá Binh Phúc/Binh Bảo; các mệnh đề chưa xác định giảm từ **17 nhóm/43 lá** sau Đại Sát thành **15 nhóm/37 lá**. Với ngày giao Jie, Q11 vẫn có nhiều điều kiện tháng UNKNOWN nhưng **hai lá Chuyên/Phạt không mất chứng cứ**. **Q10 0/31** khoản đủ oracle cân cát–hung/ngoại lệ toàn ngày; D4/D5 và toàn dự án còn PARTIAL.
