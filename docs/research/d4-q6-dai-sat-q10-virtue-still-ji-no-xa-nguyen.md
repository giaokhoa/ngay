# D4 Q6/Q10 大煞 Đại Sát: 12 tháng nguyên thư, Đức Hợp vẫn Kị; Xá/Nguyện KHÔNG cùng hội

**Đã xem trực tiếp ảnh nguồn Việt Tập I**: Quyển 6 **trang in 545–546/PDF552–553**, mục **ĐẠI SÁT**, bảng vòng/đoạn Lí Đỉnh Tộ và lời Thích ý, cùng Quyển 10 **trang in 821/PDF828**, ngay sau Binh Cấm. **Hán Quyển 6 WYG_006-61b..62a** và **Hán Quyển 10 WYG_010-62b..63a**; hai archive Kanripo pin revision `8b5522eb0299afbd575f1cb556e972c71c40c42a`: `KR3g0051_006.txt` SHA256 `f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a`, `KR3g0051_010.txt` SHA256 `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`.

## Nguồn chính xác: Lí Đỉnh Tộ mô tả vị trí Đại Sát theo tháng

Nguyên Hán Q6: `李鼎祚曰大煞者正月在戌二月在巳三月在午四月在未五月在寅六月在夘七月在辰八月在亥九月在子十月在丑十一月在申十二月在酉`. Bản Việt tương ứng trang in 545 có bảng và câu tháng. **Lưu nguyên chữ `夘`** (Mão) trong đoạn trích, không tự biến thành `卯` của hệ ký tự khác.

| Tháng tiết khí | Đại Sát Chi ngày | Tháng tiết khí | Đại Sát Chi ngày |
| -------------- | ---------------- | -------------- | ---------------- |
| Giêng (Dần)    | Tuất `戌`        | Bảy (Thân)     | Thìn `辰`        |
| Hai (Mão)      | Tỵ `巳`          | Tám (Dậu)      | Hợi `亥`         |
| Ba (Thìn)      | Ngọ `午`         | Chín (Tuất)    | Tý `子`          |
| Tư (Tỵ)        | Mùi `未`         | Mười (Hợi)     | Sửu `丑`         |
| Năm (Ngọ)      | Dần `寅`         | Mười một (Tý)  | Thân `申`        |
| Sáu (Mùi)      | Mão `夘`         | Chạp (Sửu)     | Dậu `酉`         |

Đoạn Hán Q6 dẫn lịch cổ **Thần Xu kinh** `神樞經曰大煞者月中亷察也所值之日忌出軍征討嫁娶納財豎柱上樑移徙置室`. Đây là **lời trích bản cũ** có Kị dân sự rất rộng, KHÔNG phải sách hiện hành chấp nhận tất cả.

## Q10 là nguồn hiệu đính bắt buộc, không được lấy mọi Kị bản cũ

Hán Q10 tách chính mục **`大煞`** với ba việc Kị nguồn: `忌安撫邊境選將訓兵出師`. Ngay sau đó: **`與德合併猶忌(赦願不得/與大煞併)`** — gặp Đức Hợp vẫn phải Kị, **Xá/Nguyện không thể cùng Đại Sát**. Lời `按` Q10 rất rõ: **`按舊本並忌進人口納財豎柱上梁其義不倫故刪`**. Chính tác giả **bỏ** những Kị cũ như thêm người, nạp tiền của, dựng cột lên xà; không được đưa từ câu trích Q6 vào các mục dân sự khác rồi bảo là nguyên sách.

Cũng không được đảo cùng hệ với **Binh Cấm 兵禁** ở Hán Q10 WYG_010-62b, có chữ **`與德合赦願併猶忌`** (gặp cùng Đức Hợp/Xá/Nguyện cũng Kị). Tại **Đại Sát**, Xá/Nguyện **không thể đồng hội** nên đây không phải cùng một trường hợp và không có lý do giả lập một kết quả đồng hội. [Đối chiếu chi tiết Binh Cấm Q6/Q10](d4-q6-binh-cam-q10-still-ji-with-virtue-no-date-verdict.md).

## Kết quả có giới hạn trong D4

- `doiChieuDaiSatNguonQ6Q10` chỉ tính _nguồn ngày Đại Sát_ qua **một bảng 12 tháng tiết khí → Chi ngày**, dùng `chiThangTheoTiet` ổn định **toàn ngày** và `canChiNgay.chi` từ kernel Q10/Q11 đã có. Thêm đúng ba **lá Kị nguồn Q11** §§**20 安撫邊境**, **21 選將訓兵**, **22 出師**, nguồn Việt in849–850/Hán WYG_011-11b..12a.
- Chứng thư `nguonQ10` chỉ giải thích **sách vẫn Kị nếu gặp Đức Hợp**, Xá/Nguyện không thể đồng hội; không tự tính sự đồng hội Đức/Xá/Nguyện khi thiếu bộ chứng nguồn tương ứng, không xóa Kị, không tạo tuyên bố ngày tốt/xấu. `duocPhepHoaGiaiKyDaiSatBoiDucHop` và `duocKetLuanNgay` **luôn `false`**.
- **Giao Jie đổi Chi tháng trong ngày dân sự** hoặc thiếu ngữ cảnh: trả `CHUA_DU_CHUNG_CU`, không lấy trạng thái ở giữa trưa làm cả ngày. Không tạo MaYeuTo legacy, không chuyển nguồn Kị Đại Sát sang tài chính, hôn nhân, xây dựng. **Quyển 10 vẫn 0/31** khoản đủ cổng cân cát–hung và ngoại lệ toàn ngày.

## Kiểm thử độc lập

Bảng 12 dòng từ nguồn Việt/Hán được chép **độc lập** với implementation, 12×60=**720 vị trí** (60 có Đại Sát, 660 không); ×3 lá Kị Q11. 365 ngày dân sự thực 2026, đúng một lần tính factor/ngày, 12 Jie ×3 IANA ×3 Kị **108 ca UNKNOWN**. Pin byte Hán Q6/Q10, kiểm hai văn bản (một bản trích Kị cũ, một bản hiệu đính), chống giả chương/trang, đổi một hàng tháng, mạo nhận Đức Hợp xóa Kị, bịa Xá/Nguyện cùng Đại Sát hoặc tái nhập các Kị dân sự bị tác giả xóa.

**Tiến độ snapshot 29/11/2026:** Q11 **41/73 mục đủ toàn điều kiện nguồn ngày**; số blocker từ **18 nhóm/46 lá** sau Binh Cấm xuống **17 nhóm/43 lá**. Ba mục quân sự vẫn **chưa đủ điều kiện trọn nguồn** vì còn `兵福`/`兵寶`, `專日`, `伐日`, phép hướng quân địch và Q10 cân tổng; **không có ngày xuất quân được chứng minh**. D4/D5 và toàn dự án **PARTIAL**.
