# ADR 0013 — Kiến trúc Ngày theo tổng luận và phép tuyển trạch của Hiệp Kỷ Biện Phương Thư

Status: **Accepted — architecture direction** (2026-11-29).
Đây là quyết định thiết kế; **không chứng nhận** các rule đang chạy đã đúng
toàn bộ 36 quyển. Rule nào chưa đối chiếu vẫn giữ trạng thái chưa xác minh.

## 1. Bối cảnh và bằng chứng

Tổng luận Tập I do người dùng upload, trang in/PDF 14–25, phân biệt:
nền tảng học thuyết, hệ thần sát, sự mạnh/yếu và giao thoa cát/hung,
quy mô công việc, phương pháp xử lý và chức năng các nhóm trong 36 quyển.
Hán Q10 `宜忌` nhấn việc xét **tính chất và sức mạnh** của thần sát,
Hán `鋪注條例` quy định việc ghi Nên/Kị phải cân nhắc và có quan hệ
chéo giữa các mục; Hán Q11 `用事` phân biệt phô chú lịch với lựa ngày
giờ bắt đầu từ việc định làm. Q33–34 có phép tương chủ, phương vị, dụng thời
cho các bài toán phù hợp.

Bảng trích/dẫn nguồn và sự khác biệt giữa tổng thuật Việt và Hán nguyên văn:
`docs/research/t1-tong-luan-system-design.md`.

### Phản mẫu trong hệ thống hiện tại

- Trang chủ bắt nhập ngày sinh để xem tháng, dù tra lịch thông thường
  không nhất thiết yêu cầu tương chủ.
- UI đưa khoảng 38 Dụng sự thành gần 38 nút lọc và gần 38 thẻ song song;
  API/route/evaluator nở theo số mục tra cứu Q11.
- Một ngày được tóm tắt bằng **số lượng việc tốt/tránh/trung bình**. Khi thêm
  vertical, số đếm đổi dù thiên tượng/ngày không đổi; đây là tỷ lệ triển khai
  phần mềm, không phải tính chất mà sách gán cho ngày.
- Kết luận `TRUNG_BINH` có nguy cơ gộp hai việc rất khác:
  sách đã **cân bằng nên không chú** và **không đủ nguồn/không có rule**.
- Dù có ADR 0008 về Q10 resolver chung, code vẫn chứa nhiều nhánh riêng
  cho từng hoạt động; sửa một ngoại lệ chung dễ không nhất quán.

**Kết luận:** không phát triển tiếp bằng cách thêm một hoạt động =
một trang + endpoint + evaluator.

## 2. Quyết định: phân biệt ba chiều, không san phẳng các việc

### Chiều A — Trật tự tri thức và phép luận

```text
BẢN NGUYÊN + NGHĨA LỆ + BIỆN NGỤY
             │ định nghĩa / căn cứ / loại thuyết sai
             ▼
LỊCH PHÁP + CÔNG QUY + BIỂU TRA (Q9, Q12–32)
             │ năm-tháng-ngày-giờ, tiết khí, dữ kiện tra
             ▼
YẾU TỐ / THẦN SÁT / QUAN HỆ (Q3–8, bảng liên quan)
             │ dữ kiện có định danh và nguồn
             ▼
Q11 DỤNG SỰ (việc ↔ điều NÊN/KỊ ban đầu)
             │
             ▼
Q10 NGHI KỊ + PHÔ CHÚ (ưu tiên, ngoại lệ, tương tác,
                       cân bằng, chế/hóa, giữ kị chuyên biệt)
             │
             ▼
KẾT QUẢ LUẬN CÓ CĂN CỨ VÀ DẤU VẾT
             │
             └──> Q33–34 LỢI DỤNG, khi bài toán cần
                   xét long/sơn/hướng, tương chủ, dụng thời
```

Sơ đồ là **kiến trúc giải thích**, không hàm ý phép luận thực tế luôn
chạy tuần tự tuyến tính; các yếu tố Q33–34 có thể bổ sung dữ kiện và điều
kiện trước khi ra kết luận cuối. Q36 là bộ lọc tính hợp lệ của rule ở
đầu vào, **không** chỉ là nguồn trang trí.

Giữ module hiện có:
`calendar` → `factors` → `activities` + `evaluation`
→ `date-selection`, nhưng chuẩn hóa **kernel chung** và tách rõ
`annotation`, `selection`, `specialized context` tại domain/service
khi cần. Không mở kiến trúc microservice hay database hot-path mới.

### Chiều B — Hai hướng nghiệp vụ cùng một kernel

**A. Xem lịch / phô chú ngày (date → annotated uses).**

Người dùng chọn ngày/tháng, múi giờ (và vị trí chỉ khi thật sự cần).
Tính dữ kiện lịch và thần sát; xét tập mục Dụng sự có nguồn và đã
xác minh; áp Q10/phô chú; hiển thị **Nên, Kị, không chú** cùng chi tiết
và lý do. Ngày sinh **không bắt buộc**. Hệ thống phải công bố phạm vi
mục đã kiểm chứng nếu corpus chưa đủ.

**B. Chọn ngày giờ cho một việc (use → candidate dates/times).**

Người dùng xác định việc, khoảng ngày và điều kiện; hệ thống xác định
**profile nghiệp vụ** rồi chỉ hỏi dữ liệu thật sự cần cho profile:
mệnh/người có vai trò, mức lớn nhỏ, giờ, địa điểm, phương vị… theo
điều khoản có nguồn. Với từng ứng viên, **dùng cùng factor calculators
và Q10/Q11 evaluation** như (A); lọc, giải thích và trả về ứng viên.
Không phát minh điểm số để xếp hạng; nếu chưa đủ phép chọn ưu tiên
theo sách thì hiển thị tập ứng viên và lý do, không giả làm thứ hạng.

Hai hướng trên được chính lời mở Hán Q11 phân biệt; **không viết hai
engine độc lập** để mỗi bên kết luận khác nhau.

### Chiều C — Profile chuyên biệt thay vì mọi việc đồng cấp

Một mục `DungSu` là **định danh tri thức** (chữ Hán, tên Việt,
alias, parent/child, các phép liên thông, nguồn Q11), không phải route
hay form mặc định. Các **profile** chỉ là phân loại kỹ thuật theo
đầu vào/phép luận cần thiết, ví dụ:

- `NGAY_THONG_THUONG`: những việc chỉ cần dữ kiện ngày/tháng theo nguồn.
- `CO_CHU_SU`: hỏi đúng người có vai trò và quan hệ được sách cho phép;
  không giả định mọi việc đều xét tuổi người đang đăng nhập.
- `CO_GIO`: tra giờ/tiết/khắc khi có công thức đúng nguồn.
- `CO_PHUONG_VI`: tuyến tuyển trạch bổ Long, phù Sơn, Hướng/tương chủ…
  theo Q33–34; không dùng một trường “hướng” chung không rõ nghĩa.
- `PHOI_HOP`: nghiệp vụ có quan hệ điều kiện giữa nhiều Dụng sự/
  bước thực hiện, áp Q10 phô chú chính xác.

Đây là **năng lực có thể phối hợp**, không phải năm hạng việc cổ và
không có nghĩa một việc chỉ thuộc đúng một nhóm. Chính hoạt động có
quy mô khác nhau cũng có thể cần profile khác nhau. Q11 canonical 73
mục không có nghĩa tạo 73 flow UI.

## 3. Contract khái niệm bắt buộc

### Input

- `XemLich`: thời điểm/khoảng thời gian + múi giờ, **không ngày sinh bắt buộc**.
- `ChonNgay`: `dungSuId`, khoảng, timezone; `nguoiLienQuan[]`
  có `vaiTro`, `thongTinSinh` nếu luật yêu cầu; ngữ cảnh không gian,
  giờ, phạm vi sự việc chỉ khi cần.
- Một profile phải khai báo `requirements` và `sourceRefs`; yêu cầu
  dữ liệu không có căn cứ trong sách phải được đánh dấu “product-only”,
  không được lặng lẽ biến thành quy tắc vận hành.

### Evaluation trace

Một kết luận có tối thiểu:
`calendarFacts`, `factorFacts`, `dungSuId`,
`quyTacNenKyBanDau`, `quyTacQ10DaXet`, `quyTacDuocGiu`,
`quyTacBiBo`, `quanHeDungSuDaAp`, `nguon`,
`phamViXacMinh`, `dieuKienThieu`.

**Không dùng enum duy nhất TOT/XAU/TRUNG_BINH làm domain truth.**
Kết quả cần tách hai chiều:

1. **Mức có căn cứ:** `DA_XAC_MINH`, `CHUA_XAC_MINH`,
   `THIEU_DU_LIEU`, `NGOAI_PHAM_VI`.
2. **Nội dung chú và hiệu lực:** `NEN`, `KY`,
   `NEN_VA_KY` (nếu luật giữ cả hai), `KHONG_CHU`,
   `CHU_SU_GIAI_KY`/`CAM_MOI_VIEC` nếu đúng văn bản,
   với lý do chi tiết. `KHONG_CHU` phải biết do **cân bằng**,
   **điều lệ triệt chú**, hay **không có ghi chú xác định**.

Có thể điều chỉnh tên enum sau khi kiểm tra toàn bộ hoạt động,
nhưng **không được làm mất các phân biệt này**.

### Quy tắc xét

- Phải có bước: (a) phát hiện điều kiện; (b) lấy nguyên liệu Nên/Kị;
  (c) áp quy tắc Q10 theo trường hợp và độ ưu tiên **đã đối chiếu**;
  (d) áp phép liên thông/biên soạn **phô chú**; (e) trả trace và độ bao phủ.
- Phép sáu đẳng cát/hung và `遇德` chỉ áp khi **quy tắc cụ thể của Hán Q10
  và bản Việt** cho phép, không tự đặt weight của sao, không áp toàn bộ
  thần sát theo một công thức gộp.
- `遇德猶忌`, `專忌`, các ngày `諸事皆忌`, ngoại lệ theo tháng/Trực,
  quan hệ chéo của Dụng sự đều phải có rule identity và test.
- Không tự chuyển một Kị của hoạt động thành `BO_KY` chỉ do bắt gặp
  Đức/Hợp nếu sách giữ Kị chuyên biệt.
- Mỗi rule có tham chiếu Việt/Hán/độ tin cậy và biên giới áp dụng;
  rule mâu thuẫn chưa xác minh phải **chặn kết luận**, không tự hòa giải.

## 4. Thiết kế sản phẩm (không phải kết cấu trong nguyên thư)

**Điểm vào chính:** lịch tháng/ngày. Sau đó có đường vào
**Chọn ngày giờ cho việc** và **Tra cứu nguồn**. Việc liên quan long/sơn/hướng
đi vào **bước chuyên biệt trong luồng Chọn ngày**, không phải một menu
với hàng chục “công cụ” ngang hàng.

- Lịch tháng hiển thị thông tin lịch (Can Chi, tiết khí, Trực...) và
  Nên/Kị nếu đủ cơ sở; tuyệt đối không dùng `số Dụng sự đã code`
  làm thước đo ngày tốt/xấu.
- Màn hình ngày: chú Nên/Kị và truy nguyên, trạng thái kiểm chứng,
  tùy chọn xét người/giờ/phương hướng khi có căn cứ.
- Màn hình Chọn ngày: hỏi **việc** trước, khoảng thời gian sau;
  phần còn lại hỏi theo `requirements`, không form một cỡ cho mọi việc.
- Menu nhóm đời sống (hôn nhân, nhà cửa, công việc, nông nghiệp…)
  chỉ là **taxonomy UX**, có thể tra tìm và thu gọn; không nhận là phân
  loại chính thức của Q11.
- Dữ liệu thiếu, nguồn chưa xác minh, hoặc chức năng chuyên sâu
  chưa thực hiện phải hiển thị minh bạch, không hiển thị “trung bình”.

### Backward compatibility

Các API/page đang có chưa bị xóa ngay. Chúng trở thành **adapter**
tới kernel khi chuyển đổi, rồi hợp nhất/redirect có regression và
deprecation plan. Không đổi output hợp đồng im lặng; khi kết quả được
sửa theo nguồn, phải có release note và fixture chỉ rõ lý do.

## 5. Phân kỳ triển khai và tiêu chuẩn hoàn thành

Xem `docs/implementation-roadmap.md` (hiện hành); bản kế hoạch migration lịch sử nằm trong Git history.

Quyết định tức thời:

1. **ĐÓNG phát triển thêm Q11 vertical** và việc bổ sung mỗi mục một page/API.
2. Bảo toàn/kiểm định code lịch, factor, source oracle và catalog hiện tại.
3. Làm ma trận nguồn Q10 + `鋪注條例` (ưu tiên các rule chung),
   định nghĩa evaluation contract và profile/relationships trước refactor.
4. Sau đó mới chuyển trang chủ, search và các adapter hiện có.
5. Chỉ mở lại độ bao phủ Q11 sau khi mọi entrypoint đều dùng chung
   kernel và không còn lệch kết luận.

## 6. Hệ quả và nguyên tắc không thay đổi

- **Không** coi bốn chữ “tốt/xấu/trung bình” là nguyên lý của sách.
- **Không** cấm mọi công việc chỉ do một yếu tố hung không liên quan.
- **Không** khẳng định toàn bộ sách đã được implemented chỉ vì
  inventories đủ 36 quyển.
- **Không** cho lĩnh vực y tế thực tế thay thế tư vấn/chăm sóc y khoa
  bằng lịch trạch cát.
- **Không** sửa logic hoặc UI theo ADR này khi chưa có kế hoạch
  migration, oracle regressions và review source riêng.

Thay thế **cách lấy Phase 5 “Activity Coverage” làm trục tiến độ**
trong roadmap Phase 0–6 lịch sử (Git history); không thay thế ADR 0003, 0008 hay ranh giới
module hiện hành, mà đặt chúng trong định hướng tổng thể của sách.

## 7. Nguồn ưu tiên

- Việt Tập I (canonical upload): tr. 14–25 (tổng luận/phương pháp);
  tr. 23–26 (bản đồ 36 quyển); tr. 27–36 (bình luận/phê phán).
- Hán Q10 `宜忌` và `平日`, `鋪注條例`.
- Hán Q11 `用事` mở quyển.
- Hán Q33 `論相主`.
- Danh mục chính thức Hán 36 quyển, `docs/source-catalog.md`.
- Chi tiết URL/giới hạn xem bản
  `docs/research/t1-tong-luan-system-design.md`.
