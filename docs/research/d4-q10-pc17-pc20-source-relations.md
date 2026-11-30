# D4 — PC17/PC20: quan hệ 1→N theo Dụng sự gốc, chưa phải verdict ngày

**Đối chiếu trực tiếp bản Việt–Hán, 29/11/2026.**

## Nguyên văn và cách đặt dữ liệu

- **Bản Việt**, Tập I, trang in **836** (PDF trang 843), mục
  _Điều lệ phụ chú_: cát hung cân bằng, không chú Kị **làm lễ cưới đón
  dâu** là một câu khác với không chú Kị **làm lễ cưới đón dâu theo
  kết hôn nhân**; PC17 nói về **kết hôn nhân** rồi các công việc liên
  hệ, khi gặp Đức vẫn phải Kị thì vẫn chú Kị. Ngay sau khoản hôn sự
  còn có các ngoại lệ phức tạp (PC18), không được đảo chiều tự động.
- **Hán pinned** Q10, `WYG_010-75a`, **PC17**:
  `凡吉凶相抵不註忌結婚姻亦不註忌冠帶納采問名嫁娶進人口如遇徳猶忌之日則仍註忌`.
  Nguồn = Q11 `SECTION_25 結婚姻`; bốn đích chính xác:
  `SECTION_18 冠帶`, `SECTION_26 納采問名`,
  `SECTION_27 嫁娶`, `SECTION_28 進人口`.
- **Bản Việt**, cùng trang in **836**, nói: cát hung chọi nhau
  không chú Kị **giải trừ** thì không chú Kị **trang điểm dung
  nhan, cạo đầu cắt tóc, sửa móng tay chân**, nhưng Đức vẫn
  Kị thì vẫn chú Kị.
- **Hán pinned** Q10 `WYG_010-75b`, **PC20**:
  `凡吉凶相抵不註忌解除亦不註忌整容剃頭整手足甲如遇徳猶忌之日則仍註忌`.
  Nguồn = `SECTION_32 解除`; đích = `SECTION_34 整容剃頭`
  và `SECTION_35 整手足甲`.

Đây là **quan hệ phô chú**, không phải phép truyền “ngày tốt”.
Không thêm dịch vụ, route, enum hoạt động mới. Có những section
chưa có `LoaiCongViec` nên cố tình dùng `Q11:SECTION_XX`
chứ không ép qua 38 vertical hiện có.

## Thay đổi trong kernel

- `LIEN_THONG_MUC_NGUON_Q10` là bảng **hai clause**
  `PC17` và `PC20`, tổng cộng **sáu cạnh một chiều**.
- Nguồn được kiểm tra trên **trạng thái phô chú đã cân** từ
  stage 1: `CAT_HUNG_CAN_BANG_KHONG_CHU`, có Kị gốc
  và thật sự không chú Kị. Không suy từ thiếu dữ liệu hoặc
  một ngày chỉ tình cờ không có Kị gốc.
- Đích chỉ được lược `chuKy` khi đã khóa nguồn/cân và
  còn Kị đang được chú; **`ducVanKy` ở đích ưu tiên giữ Kị**.
- `vetLienThongMucNguon` ghi **source-ID Q11** riêng; không
  lẫn nó với `vetLienThong` dùng canonical activity ID
  cho PC12/19/22/24/25.
- Cùng **một lần chạy** `thuKernelPhoChuQ10Shadow`,
  không có bộ chọn ngày hay dữ liệu factor được thêm vào.
- Không có source section trong input thì không tự thêm
  source/target; thiếu trạng thái kiểm chứng được ghi
  `THIEU_TRANG_THAI_DA_KHOA`. Dữ kiện `coKyGoc`
  giữ nguyên.

## Những khoản chưa được phép rút gọn

- **PC18**: khi hôn sự liên quan `不將`, `亥日`,
  `厭對`, `八專`, `四忌`, `四窮`, sách còn quy
  định từng Kị vẫn phải ghi; **không coi là đảo chiều PC17**.
- **PC21**: nhiều loại tu tạo khác nhau, có phần việc
  gộp như `開渠穿井`, `補垣塞穴`, phải phân tách
  theo tác vụ con trước khi áp quan hệ.
- Các kiểm thử mới là **8 fixture tổng hợp**, không có
  independent calendar date oracle và không bật production.
  Chưa làm thay Q10/11 full-source resolver, tháng/giờ,
  xét hướng hay tương chủ.

Xem [Q10 đủ 31 khoản](d1-q10-pho-chu-clause-matrix.md),
[mục nguồn 73 section Q11](d1-q11-73-han-source-index.md),
[kernel shadow chung](d4-unified-annotation-shadow.md).

## Source-day bridge PC17/PC20 (30/11/2026)

Module q10-pc17-pc20-source-day-bridge.ts nối cùng một
kernel chứng cứ ngày, không tính sao thần sát lần thứ hai.
Hai khoản đều có **hai tiền đề Q10 riêng chưa khóa oracle**:
吉凶相抵 (cát/hung cân để không chú Kị) và ngoại lệ
如遇徳猶忌之日則仍註忌 (gặp Đức vẫn Kị thì giữ ghi Kị).
Chúng **không** được suy từ kết quả Kị nguyên tố Q11.

**PC17 Hán WYG_010-75a / Việt T1 p836:**
§25 結婚姻 (Hán Q11 13a/Việt p850) → §18 冠帶
(Hán 11a/Việt p848), §26 納采問名 (13b/p851),
§27 嫁娶 (14a/p851), §28 進人口 (14a/p851).
Đây là bốn đích khác nhau, không gộp §25 với §27.
§18 có sai khác riêng: Kị Bế thêm trong Việt nhưng
không có trong Kị Hán gốc; không tạo Kị Hán giả.

**PC20 Hán WYG_010-75b / Việt T1 p836:**
§32 解除 (Hán Q11 15a/Việt p852) → §34
整容剃頭 (15b/p853), §35 整手足甲 (16a/p853).
Hai đích khác nhau; Q10 PC11 về cạo đầu/chải sửa
dung nhan vẫn cần tách tác vụ con, không suy từ PC20.
§32 có một Nghi 天願 được thêm trong Việt nhưng vắng
nguyên văn Hán, được giữ đúng nhãn discrepancy.

Tổng **8 chứng nhận toàn văn nguồn Q11/6 cạnh một chiều**.
Mỗi chứng nhận giữ riêng chuỗi token Kị Hán, thứ tự
và tình trạng đọc ngày (KHOP, KHONG_KHOP, UNKNOWN).
Ví dụ ngày giao tiết, sao tháng còn UNKNOWN nhưng
các Kị cố định theo Can Chi hoặc ngày âm đã có phép
chứng có thể vẫn đọc được. Không san bằng mọi mệnh đề
thành UNKNOWN cũng không biến một mệnh đề đọc được
thành phán quyết phô chú.

Kiểm thử 12 tháng ×60 Can Chi cho hai mục Hán gốc
không có vertical, 365 ngày thực 2026, 12 Jie ×3
múi giờ IANA, chống giả nguồn/trang/token và giả
quyền bỏ Kị. Kết quả luôn
tinhTrangCanBang=CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10,
ngoaiLeDucVanKy=CHUA_CO_ORACLE_DUC_VAN_KY,
duocPhepBoChuKy=false, duocKetLuanNgay=false.
Q10 vẫn **0/31** hợp đồng phô chú đầy đủ, không
đưa engine shadow vào chạy production chọn ngày.
