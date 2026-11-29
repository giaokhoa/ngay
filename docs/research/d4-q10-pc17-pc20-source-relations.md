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
