# Tắm gội / 沐浴 — source lock

Status: PRODUCTION LEGACY / Q11 RULES VERIFIED; **Q12 Hai Xã source-discrepancy, NOT VERIFIED**. Xem [ADR 0015](../decisions/0015-q12-she-date-source-discrepancy.md).

**Cảnh báo nguồn (29/11/2026):** Hán Q12 `WYG_012-10b` và Việt Tập I trang in 870 / PDF 877 định nghĩa `二社` theo ngày Mậu gần Xuân/Thu phân. Code production hiện tính Xuân/Thu Xã theo Mậu thứ năm sau Lập Xuân/Lập Thu; hai phương pháp có thể lệch 10 ngày (ví dụ Xuân Xã 2001). Trường hợp cách đều 5 ngày (Xuân Xã 2026) nguyên văn chưa chỉ phép chọn. Vì vậy những câu bên dưới mô tả **hành vi legacy**, không chứng nhận hợp chuẩn Q12 của nguyên thư, và không được dùng như oracle Q11 Phục/Xã. Đã có [bộ đối chiếu source-only](d4-q12-two-she-source-discrepancy.md); chưa thay production.

## Q11 baseline

Nguồn:

- Việt Tập I p.853, mục **Tắm gội**;
- Hán Q11 `WYG_011-15b`, mục `沐浴`.

Hai bản khớp **5 Nên / 1 Kị**:

- **Nên:** Trừ nhật (`除日`), Giải Thần (`解神`), Trừ Thần (`除神`), ngày Hợi (`亥日`), ngày Tý (`子日`).
- **Kị:** Phục Xã (`伏社日`).

`除神` dùng canonical factor `NGU_LY / 五離`, alias đã verified `Trừ Thần`; không tạo factor trùng tên mới.

## Q10 semantics

### Phục Xã / 伏社

Q10 `WYG_010-70b..71a` ghi `伏社 忌沐浴`, giải thích `伏為金伏 ... 社為土旺`. Đây là Kị riêng của Tắm gội, không đồng nhất với Thổ Vượng dùng cho các việc đất.

Typed calendar primitive `tinhCacNgayPhucXa` xác định **năm ngày mốc trong năm** theo lịch pháp:

- Sơ Phục: ngày Canh thứ 3 sau Hạ Chí;
- Trung Phục: ngày Canh thứ 4 sau Hạ Chí;
- Mạt Phục: ngày Canh thứ 1 sau Lập Thu;
- Xuân Xã: ngày Mậu thứ 5 sau Lập Xuân;
- Thu Xã: ngày Mậu thứ 5 sau Lập Thu.

Quy ước engine theo ngày dân sự tại múi giờ được chọn:

- **Tam Phục:** tính **cả ngày Hạ Chí/Lập Thu** nếu ngày giao tiết cũng mang can **Canh**. Đây là quy tắc tính từ ngày tiết khí, không phải bắt đầu cứng từ hôm sau. Đã xác nhận trường hợp Hạ Chí là Canh ngày **2021-06-21** và **2023-06-21** (Sơ Phục đều rơi **11/7**); bug đếm bỏ ngày Hạ Chí đã được sửa.
- **Xuân/Thu Xã:** đếm ngày **Mậu** kể từ **hôm sau** Lập Xuân/Lập Thu. Đây là quy tắc legacy theo chú giải/truyền thống ngoài câu `二社` của Hán Q12, **không phải quy tắc chính trong nguyên văn Q12**; cổng nguồn đang chặn chứng nhận khi chưa giải mâu thuẫn.

Đây là phép triển khai lịch pháp cho identity Phục Xã, **không phải** một bảng năm-ngày trích nguyên văn Q10. Production chỉ đánh dấu **ngày mốc** Sơ/Trung/Mạt Phục và Xuân/Thu Xã, không tự đánh dấu mọi ngày của cả khoảng Tam Phục là ngày Kị; phạm vi này là **quy ước sản phẩm** cần phân biệt với lịch kỳ Tam Phục (10/20/10 ngày).

Fixture **lịch legacy** 2026 ở `Asia/Ho_Chi_Minh` (không phải oracle nguồn Q12 cho Xuân/Thu Xã):

| Mốc        | Ngày dương |
| ---------- | ---------- |
| Sơ Phục    | 2026-07-15 |
| Trung Phục | 2026-07-25 |
| Mạt Phục   | 2026-08-14 |
| Xuân Xã    | 2026-03-25 |
| Thu Xã     | 2026-09-21 |

Đối chiếu lịch ngoại vi (độc lập với code):

- **Tam Phục 2026:** [Tân Hoa Xã / 七一网 (15/7/2026)](https://m.12371.gov.cn/content/2026-07/15/content_513266.html): Hạ Chí 21/6, Sơ Phục 15/7, Trung Phục 25/7, Mạt Phục 14/8; **40 ngày Tam Phục**.
- **Tam Phục 2021:** [Đại học Nam Kinh, Khoa Thiên văn](https://astronomy.nju.edu.cn/kpgz/lty/20210607/i201971.html) và [Tân Hoa Xã (21/6/2021)](https://www.xinhuanet.com/politics/2021-06/21/c_1127583799.htm): Hạ Chí 21/6 **trùng Canh**, Sơ Phục 11/7; [lịch 2023](https://www.jcgov.gov.cn/dtxx/zxts/202307/t20230710_1820778.shtml) có cùng trường hợp biên.
- **Tam Phục ngắn:** [bảng 2025–2027](https://www.18fzl.com/sanfu/): 2025 Sơ/Trung/Mạt lần lượt 20/7, 30/7, 9/8; 2027 lần lượt 20/7, 30/7, 9/8; mỗi năm **30 ngày**.
- **Xuân/Thu Xã 2026–2027:** [bảng lịch xã nhật độc lập](https://ii-nippon.net/%E4%BA%8C%E5%8D%81%E5%9B%9B%E7%AF%80%E6%B0%97%E3%83%BB%E9%9B%91%E7%AF%80/5571.html): 2026 25/3 và 21/9; 2027 20/3 và 26/9. [Nguồn giải thích lịch cổ](https://www.nydi.gov.cn/sitesources/nysjwjw/page_pc/xcjd/s/article9e31668a88f84f3bb7a9818d6d6ca1f1.html) chép quy tắc Xuân/Thu Xã **sau tiết thứ 5 ngày Mậu**. Lưu ý có những hệ lịch khác dùng quy tắc `Mậu gần Xuân/Thu phân`, có thể khác **10 ngày** ở một số năm; code legacy cố định quy tắc **sau Lập Xuân/Lập Thu**; **Hán Q12 lại ghi gần Xuân/Thu phân**, nên không được kết luận đây là Hán oracle đã khóa. Xem ADR 0015.

Q10 khái quát `沐浴` hợp 申酉亥子日, nhưng exact Q11 chỉ ghi **亥子日** bên cạnh Trừ nhật, Giải/Trừ Thần; production giữ baseline **theo Q11** và không tự đưa 申酉 thành hai Nên bổ sung.

### Hung thường và global hard

Q10 đặt `沐浴` trong nhóm `止不忌` của các hung thông dụng (Nguyệt Phá, Bình, Thu, Tứ Phế). Production không clone Kị thường từ các activity khác, nhưng vẫn áp `諸事皆忌` toàn cục bằng resolver global-hard-only đã source-lock ở Nhập học.

### Shared calendar annotations

`沐浴` thuộc danh sách miễn/được chú theo Q10 đối với:

- `無祿日`: giữ Nên;
- `上朔 / 四離 / 四絶 / 晦日`: không thêm Kị/bỏ Nên do generic annotation;
- `月忌日`: thuộc allowed-note list, không tự suppress Nên.

## Q7

Hoàng/Hắc đạo Q7 supplementary; Tắm gội không nằm trong danh sách năm việc Hắc đạo blanket-block của production.

## Product mapping

- Activity code: `TAM_GOI`;
- API: `/date-selection/tam-goi`;
- web route: `/tam-goi`;
- Hán label: `沐浴`;
- factor bổ sung: `PHUC_XA`, chỉ bật trên ngày lịch Phục/Xã.

## Independent oracle/tests

- `tam-goi-rules.spec.ts`: exact Q11 5 Nên / 1 Kị + provenance;
- `fu-she-day.spec.ts`: năm mốc 2026, trường hợp Hạ Chí trùng Canh (2021/2023), Tam Phục ngắn (2025/2027), Xuân/Thu Xã 2027 và âm tính ngày liền kề;
- `fu-she-factor.spec.ts`: typed calendar → factor;
- `tam-goi-conflict.spec.ts`: Kị Phục Xã, hung thường không Kị, exemptions và hard-day;
- `han-q11-oracle.spec.ts`: independent Hán fixture `沐浴`;
- `han-q10-semantic-oracle.spec.ts`: exemption/semantics cross-check;
- service/controller tests: end-to-end route và 37 hoạt động/tháng.
