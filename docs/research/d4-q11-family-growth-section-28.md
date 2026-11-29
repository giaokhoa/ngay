# D4 — Quyển 11 §28 進人口 / Tăng thêm nhân khẩu: 7 Nghi và 17 Kị

**29/11/2026.** Chứng nhận đúng nguyên văn song bản và tất cả mệnh đề Q11 của riêng §28, không dựng một vertical hoặc bộ chọn ngày khác. Sau khi merge: **22/73 đề mục Q11 đủ văn bản Việt–Hán; 13/73 mục đủ mọi mệnh đề Q11 trên bất kỳ ngày dân sự không giao tiết**. Ngoài ra sáu mục (§7/10/11/14/25/26) chỉ đủ mệnh đề trong tám tháng có Can ngày Thiên Đức, **không phổ quát**. Quyển 10 vẫn **0/31 full-day oracle**, nên **duocKetLuanNgay=false**.

## Hai chứng bản đã kiểm tra trực tiếp

- **Việt canonical Tập I trang in 851–852, PDF pages 858–859:** cuối trang 851 bắt đầu mục **TĂNG THÊM NHÂN KHẨU**. **Nghi** Thiên Nguyện, ngày Dân, Tam Hợp, ngày Mãn, ngày Thu, Lục Hợp, Thiên Thương. Đầu trang 852 tiếp **Kị** Nguyệt Phá, ngày Bình, Tử Thần, ngày Bế, Kiếp Sát, Tai Sát, Nguyệt Sát, Nguyệt Hình, Nguyệt Hại, Nguyệt Yểm, Đại Thời, Thiên Lại, Tứ Phế, Tứ Cùng, Ngũ Mộ, Cửu Không, Vãng Vong.
- **Hán Q11 WYG_011-14a, §28 進人口:** đúng **7 Nghi** 宜天願民日三合滿日收日六合天倉 và **17 Kị** 忌月破平日死神閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四窮五墓九空往亡.
- Không mang 2 Nghi ngày Mãn/Thu sang phía Kị, không lẫn với §27 cưới vợ trước đó hay §29 di chuyển sau đó. §28 chưa có legacy vertical.

## Phép đọc nguồn và ranh giới ngày

Bảy Nghi: **天願 Thiên Nguyện** Q5 Việt p411, Can Chi ngày theo Chi tháng; **民日 Dân Nhật** Q5 p426, Chi ngày theo mùa, khác 王日; **三合 Tam Hợp** Q6 p476, hai Chi ngày theo Chi tháng; **滿日 Mãn** và **收日 Thu** theo 12 Trực Q4; **六合 Lục Hợp** Q6 p502; **天倉 Thiên Thương** Q6 Việt p508, Chi ngày theo Chi tháng. Tất cả dùng cùng source-verifier Q4/Q5/Q6 đã khóa, không dùng yếu tố vắng làm chứng âm tính.

17 Kị: 月破 Nguyệt Phá Q20 Việt Tập II p311; 平日 Bình và 閉日 Bế theo 12 Trực; **死神 Tử Thần Q4 Việt p312** có vị trí **Trực Bình**, nhưng là **một tên Kị gốc riêng** bên cạnh Bình Nhật, không gộp hai mục thành một. Kiếp/Tai/Nguyệt Sát, Nguyệt Hình/Nguyệt Hại, Đại Thời/Thiên Lại và 往亡 Vãng Vong Q6; 月厭 Nguyệt Yểm Q4; 四廢 Tứ Phế Q5 p439 (hai cặp Can Chi theo mùa), 四窮 Tứ Cùng Q5 p440 (cặp Can Chi theo mùa), 五墓 Ngũ Mộ Q5 p435 (Can Chi theo Chi tháng), **九空 Cửu Không Q5 p432** (Chi ngày theo Chi tháng, khác 九坎 Cửu Khảm p442). Hai bảng mới p312/508/432 được kiểm đúng danh tính Hán và Việt của riêng chúng, không mượn bảng chỉ vì tên gần nhau.

- **Ngày dân sự không đổi Chi tháng theo tiết:** có thể kiểm được tất cả **7/7 Nghi và 17/17 Kị** riêng Q11, bất kể tháng nào. Khác các mục có Thiên Đức, §28 không gặp trường hợp bốn tháng phương quẻ.
- **Ngày giao tiết đổi Chi tháng trong múi giờ IANA:** **tất cả 24 mệnh đề** cần tháng/mùa/Trực đều UNKNOWN cho **cả ngày**, không lấy kết quả giữa trưa để tuyên bố trọn ngày.
- **Chứng nhận nguồn Q11 đầy đủ không phải ngày tốt/xấu:** phải qua Quyển 10 Phô chú và phép cân Cát/Hung, hiện chưa đủ full-day oracle cho cả 31 khoản. Không có raw Nên/Kị hoặc vertical thứ 39.

## Thử nghiệm

**720 = 12 Chi tháng × 60 Can Chi** đối chiếu 7 Nghi, 17 Kị theo expected bảng gốc độc lập, xác minh Bình Nhật và Tử Thần đúng cùng vị trí mà vẫn đủ hai mệnh đề; **365 ngày dân sự 2026**, một factor pass/ngày; **36 ngày giao tiết (12×3 IANA)**; **29 ngày tra ngày→việc và việc→ngày** dùng cùng một certificate. Backend independent consistency gate, HTTP API và web kiểm câu Hán exact, trang Việt/Hán, phản chứng sửa tên Tử Thần, bỏ Cửu Không, bịa ngày đủ Q11, giả các Trực cùng khớp, tạo raw Yi/Kị hoặc cấp quyền chọn ngày.

**Còn thiếu:** 51/73 mục Q11 chưa có hợp đồng trọn song bản, §38 chưa đủ oracle 血忌, Q10 0/31 full-day và các quyển giờ/hướng/người chưa có chứng nhận cuối cùng. Xem [§10](d4-q11-upright-section-10.md), [§§25/26](d4-q11-marriage-sections-25-26.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md).
