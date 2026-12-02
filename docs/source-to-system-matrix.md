# Ma trận 36 quyển → năng lực hệ thống Ngày

**Status:** SOURCE COVERAGE ROADMAP / NOT A CLAIM OF FULL IMPLEMENTATION
**Ngày chốt:** 2026-11-29

Nguồn:

- Việt exact Tập I (979 PDF pages), Tập II (1.001 PDF pages), fingerprints
  và các trích dẫn: [source-catalog.md](source-catalog.md);
- Tổng luận Việt Tập I tr. 14–25 (về cấu trúc và phương pháp):
  [t1-tong-luan-system-design.md](research/t1-tong-luan-system-design.md);
- Hán Kanripo/WYG pinned; Q14 dùng Wikisource pinned vì Kanripo thiếu
  quyển; [han-source-completeness.md](han-source-completeness.md);
- [T2 exact crosscheck](research/t2-exact-viet-han-crosscheck.md).

**Quan trọng:** tổng luận bản Việt là diễn giải hệ thống, **không phải
toàn bộ quy tắc cổ**. Bảng dưới đây là **ánh xạ kiến trúc phần mềm**;
mỗi quyển chỉ được đưa vào phép chạy sau khi điều khoản chi tiết
được kiểm tra theo cả nguồn Việt và Hán tại chỗ cần thiết.

## 1. Năm tầng tri thức; không có “Q11 đứng đầu”

```text
[Lý thuyết / legitimacy]          Q1–8 + Q36 (lọc phản chứng)
                │
                ▼
[Calendar & reference system]     Q9, Q12–13, Q14–19, Q20–31, Q32
                │
                ▼
[Chọn đúng yếu tố theo ngữ cảnh]  Q2–8 + các bảng có thật năm/tháng/ngày/giờ
                │
                ▼
[Quy tắc NÊN/KỊ + phô chú]       Q10 ⇄ Q11  (phụ thuộc hai chiều tri thức)
                │
                ▼
[Chọn ngày/giờ/người/phương]      Q33–34 khi có ngữ cảnh chuyên biệt
                │
                ▼
[Reference / negative evidence]   Q35 (chỉ mức hợp lệ) + Q36
```

Đây không phải thứ tự năm bước chạy máy tuần tự. Q10 có thể tham
chiếu điều kiện Q4–8, Q33–34 có thể quyết định việc chọn năm/tháng,
còn Q36 phải kiểm soát tập luật **trước khi** production dùng.

## 2. Bảng triển khai theo nhóm quyển

**Trạng thái thực tế là snapshot của repo ở commit `f50d806`:**
23 quyển `ORACLE_MOT_PHAN`, 13 quyển `CHUA_IMPLEMENT`,
0 quyển `FULL_VOLUME_ORACLE`.
Q11 có 73 section canonical; 38 section ở production
`ORACLE_TESTED`, **không** suy toàn bộ Q11 hoặc toàn hệ thống đã đúng.

| Quyển/nhóm                  | Nhiệm vụ nguồn                                               | Đang có                                 | Năng lực sản phẩm cần hỗ trợ                              | Phụ thuộc/gate nguồn                                                  |
| --------------------------- | ------------------------------------------------------------ | --------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------- |
| Q1 **Bản nguyên I** 本原    | Can Chi, thiên văn, căn bản lý thuyết                        | Oracle một phần                         | Lịch pháp minh bạch, thuật ngữ cơ sở, giải thích          | Primitive oracle; không biến mọi mục triết học thành factor           |
| Q2 **Bản nguyên II**        | 24 sơn, không gian, Ngũ hành địa lý                          | **Chưa implement**                      | Kiểu `SpatialContext`, compass/trigram support            | Q2 exact Hán/Việt + orientation data model                            |
| Q3 **Nghĩa lệ I**           | Niên thần/sát và phương hướng năm                            | **Chưa implement**                      | Yearly spatial warnings, phương bị phạm                   | Year + tọa/hướng; không nhập nhầm thần sát trùng tên Q4               |
| Q4–7 **Nghĩa lệ II–V**      | Trực, nguyệt/nhật thần, cát hung và ngày đặc biệt            | Oracle một phần                         | Factor registry, ngày/Trực/yếu tố dùng chung              | Quan hệ năm-tháng-tiết; identities có source                          |
| Q8 **Nghĩa lệ VI**          | Phi cung/Cửu cung/24 sơn                                     | **Chưa implement**                      | Tính vị trí/hướng chuyên sâu                              | Spatial + Nine-Palace model; không fake day factor                    |
| Q9 **Lập thành**            | Bảng tra dựng sẵn                                            | Oracle một phần                         | Máy oracle độc lập với calculator                         | Cell-level pinned tables ở scope dùng; không nhìn bảng rồi hard-code  |
| Q10 **Nghi kị** 宜忌        | Cát/hung nặng nhẹ, ngoại lệ, `鋪註條例`                      | Oracle một phần, 38 vertical            | **Common resolver/annotation semantics**                  | Q10 toàn bộ rule chung; chuyên kị; relation graph; tests              |
| Q11 **Dụng sự** 用事        | Danh mục việc và raw Nên/Kị                                  | 38/73 activity tested                   | Canonical activity registry, activity lookup, effect data | Cần Q10 để thành phô chú **cuối cùng**; không 73 route                |
| Q12–13 **Công quy** 公規    | Thiên văn/lịch dụng, quy chế chung                           | **Chưa implement**                      | Lịch pháp tham chiếu, giờ/kinh vĩ khi nguồn liên quan     | Ranh giới historical convention vs modern timezone                    |
| Q14–19 **Niên biểu** 年表   | 60 năm Can Chi; phương, sơn, đại sát                         | **Chưa implement**                      | Yearly location/orientation facts                         | 6×10 năm, Q14 fallback (Kanripo missing), oracle từng cell cần dùng   |
| Q20–31 **Nguyệt biểu** 月表 | 12 tháng, bảng Can Chi và các yếu tố                         | Oracle một phần                         | Calendar month/day crosschecks và month condition engine  | 12×60 bảng, chưa 720-row full oracle                                  |
| Q32 **Nhật biểu** 日表      | Bảng giờ/Can Chi theo ngày, giờ đặc biệt                     | 720/720 ô **hẹp**, phần còn lại blocked | Day-to-hour matching và qualification                     | Thần giờ/Ngũ Bất Ngộ 60/60 hàng; Hán thiếu Nhâm Tý; không tự chọn giờ |
| Q33–34 **Lợi dụng** 利用    | Thể/dụng, Long/Sơn/Hướng, chế sát, tương chủ, dụng nhật/thời | Oracle một phần                         | **Specialized selection**, công trình/âm trạch/giờ/hướng  | Q2/Q3/Q8/Q14–19/Q32; phải kiểm `論相主` và từng phép                  |
| Q35 **Phụ lục** 附錄        | Các phương pháp phụ/được dẫn để tham khảo                    | **Chưa implement**                      | Glossary, tra cứu; optional verified add-ons              | Hán có `竒門三元` bản Việt lược; không coi mọi phụ lục là chính thống |
| Q36 **Biện ngụy** 辨訛      | Phê những cách hiểu và hệ luật sai                           | **Chưa implement**                      | Negative evidence/blocked-rule registry                   | Phải lọc **trước** khi nạp rule, không chỉ làm trang đọc              |

## 3. Ba capability paths trên bảng trên

### A. Calendar / phô chú: từ ngày sang thông tin

```text
Q1, Q9, Q12–13, Q20–32 (calendar + oracle)
                ↓
Q4–7 + factor phù hợp (không gian/năm nếu có)
                ↓
Q11 raw Nên/Kị + Q10 giải xung đột/phô chú
                ↓
calendar day with annotated uses + coverage + source
```

Nếu chỉ có 38/73 Q11, kết quả `annotateDay` được gắn
`PARTIAL_38_OF_73` theo **scope snapshot**, không tuyên bố đây
là tất cả các điều Nên/Kị trong sách. 38/73 chỉ là ví dụ
snapshot, không nhúng số cố định vào UI; engine trả metadata.

### B. Chọn ngày giờ: từ việc sang ứng viên

```text
Intent → canonical Q11 identity
      ↓
Context requirements (scale, person role, hour, space)
      ↓
For each date/time, FACTS + Q11 + Q10 + relevant specialized rules
      ↓
Eligible / excluded / undecidable + exact reason
```

Luồng B dùng **cùng evaluation outcome** như A. Nếu luồng chỉ kiểm
ngày mà chưa đủ phép `dụng thời`, ghi `DATE_ONLY`; không tự
đánh dấu `HOUR_VERIFIED`.

### C. Tuyển trạch công trình/âm trạch

```text
Intent + site + Long/Sơn/Hướng + roles + time scope
     ↓
Q2 + Q3 + Q8 + Q14–19 → annual/spatial constraints
     ↓
Q32 + Q33–34 → lựa năm/tháng/ngày/giờ theo ngữ cảnh
     ↘   Q10/Q11 → conditional permissible actions
      ↓
Evidence-based plan / blocked if spatial source incomplete
```

Không thể tái sử dụng một ngày tốt chung rồi “thêm hướng”
trong bước sau nếu nguồn đòi xét hướng **trước** khi lựa ngày.

## 4. Các discrepancy và kỷ luật source lock

| Phát hiện thật                                               | Tác động đối với hệ thống                                                      |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| Q14 thiếu trong Kanripo pin, dùng Wikisource revision cụ thể | Mọi oracle từ năm Giáp Tý phải trỏ **đúng corpusId**, không giả là Hán Kanripo |
| T2 bản Việt Q34 lược `時刻方位圖`                            | Tính hướng/giờ cần đọc Hán và ghi gap, không tự “điền” bản Việt                |
| T2 bản Việt Q35 lược `竒門三元`                              | Không dùng mục lục Việt để khẳng định đầy đủ Hán phụ lục                       |
| T2 Q36 mục lục `Thiên đạo`, thân bài `Lục đạo/六道`          | Chặn tạo identity sai vì tên TOC                                               |
| Q11 có năm khác biệt Việt–Hán đã registry                    | UI phải phân biệt raw text, quyết định source policy và result                 |
| Hán `專忌`/ `遇德猶忌` và Q10 có rule giữ Kị                 | Tránh “gặp cát thần => bỏ hết Kị”, tránh fork theo activity                    |

Quy trình source lock của một năng lực:

1. Chọn một **capability** có tác động lên hai user journeys (không
   “thêm một section Q11” làm issue gốc).
2. Xác định quyển/phần cần dùng, mở **exact Việt** và Hán pin, ghi
   page/quote ngắn/variant/discrepancy.
3. Lập semantic definition (scope, điều kiện, trường hợp đối chứng,
   phép tương tác, hierarchy).
4. Viết fixtures độc lập cho **ngày có match, không match, ngoại lệ,
   xung đột, DST/timezone boundary nếu có**.
5. Chỉ đưa vào registry production khi `verifiedScope` rõ,
   không bị Q36 phủ nhận và CI xanh; phát hiện mới có revision.

**Trạng thái hồ sơ quy tắc:** `LOCATED` → `TRANSCRIBED`
→ `VIET_HAN_COMPARED` → `SEMANTIC_VERIFIED`
→ `ORACLE_TESTED` → `PRODUCTION_ENABLED`.
Các trạng thái này là **quy trình kỹ thuật đề xuất**, không phải
tên cấp bậc của sách. `BLOCKED_SOURCE` có thể xuất hiện ở bất kỳ bước nào.

## 5. Thứ tự ưu tiên theo dependency, không theo Q-number

**Làn chung (đưa sản phẩm vào sử dụng có căn cứ):**

1. Lịch pháp + thời gian Q1/Q9/Q12–13/Q20–32 (subset cần thiết).
2. Registry yếu tố chung Q4–7 và phép chiếu Q9/Q20–31.
3. Q10 shared resolution + annotation model; Q11 canonical data.
4. Một luồng xem lịch **và** một luồng chọn ngày đều chạy trên kết quả
   chung, có disclosure phần thiếu.

**Làn chuyên sâu (không được nhảy cóc):**

5. Q2/Q3/Q8 spatial contract, sau đó Q14–19 oracle năm/phương.
6. Q32 + Q33–34 giờ/chủ sự/hướng, profile phức hợp có source.
7. Q35 chọn lọc nếu có quy tắc hợp lệ; Q36 negative guard xuyên suốt.
8. Mở tiếp các Q11 canonical **dữ liệu** dựa trên demand/semantic
   dependencies; không đánh đồng chiều rộng catalog với độ đúng.

Mỗi làn có thể nghiên cứu song song khi không tranh nhau schema; nhưng
không được mở chuyên sâu công trình production nếu spatial domain
chưa có oracle. Cổng thực hiện:
[implementation-roadmap.md](implementation-roadmap.md).

## 6. Tiêu chuẩn đo độ hoàn thiện thật

Báo cáo tiến độ gồm **bốn trục độc lập**:

- **Book coverage:** mỗi quyển: inventories / semantics source-locked /
  oracle theo bảng / runtime usage. Không gộp thành một %.
- **Capabilities:** calendar, annotation, select(date), select(time),
  role-aware, orientation-aware, negative-source guard — tình trạng
  thực sự `UNSUPPORTED / PARTIAL / VERIFIED`.
- **User journeys:** J1 Xem lịch, J2 Tìm ngày, J3 Tuyển trạch sâu,
  J4 Tra nguồn; thời gian thao tác và blocker.
- **Consistency:** cùng ngày/việc/ngữ cảnh, mọi entrypoint cùng kết
  luận và source trace; độ phủ regression và open discrepancies.

**Cấm** đặt một KPI “73/73 việc” thành definition of done cho sản phẩm.
