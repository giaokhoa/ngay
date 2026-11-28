# D4 (proof) — Phô chú liên thông Q10: giữ riêng Kị nguồn và Kị được chú

**Status:** SHADOW PROOF / NOT CONNECTED TO PRODUCTION (2026-11-29)

## Vì sao cần lớp luận riêng?

Sách không ghi rằng một việc đã được **không chú Kị**
thì mọi Kị gốc của nó đều biến mất. Q10
`鋪註條例` nói về **quyết định ghi/chú vào lịch** sau
khi cân nhắc Q11 dụng sự, cát hung, chuyên kị và ngoại lệ.

Nếu engine lưu một cờ `coKy=false` sau khi ẩn dòng Kị,
nó sẽ đánh mất dữ kiện ban đầu của quy tắc và tự suy
“ngày đã tốt” sai nguồn. Ngoài ra các cặp PC19/22/24/25
có hướng, có thể tạo chu trình nếu engine cứ chuyển
trạng thái từ mục này sang mục khác rồi lại dùng kết quả
mới làm điều kiện cho vòng sau.

## Nguồn gốc chính xác

- **Việt Tập I:** Quyển 10 “Điều lệ phụ chú”, trang in
  **836–837** (PDF **843–844**).
- **Hán pinned:** Quyển 10 `鋪註條例`, WYG_010-75b–76b,
  các khoản PC19 (般移 ↔ 安牀), PC22 (開市/立劵交易/納財),
  PC24 (牧養 ↔ 納畜), PC25 (安葬 ↔ 啟攢).
- **Q11:** 9 canonical ids/aliases đã đối chiếu trong
  [D1.3b](d1-q10-q11-canonical-links.md).

## Bản thử máy đã thực hiện

`apps/api/src/evaluation/q10-annotation-relation-proof.ts`:

- Đầu vào là **trạng thái đã được Q10 xét** cho từng
  `Q11:canonicalId`, chưa phải ngày/giờ trực tiếp.
- Tách rõ `coKyGoc` (raw evidence) và `chuKy`
  (có ghi Kị trên lịch hay không).
- Nếu source có `CAT_HUNG_CAN_BANG_KHONG_CHU_KY`
  thì PC19/22/24 có thể ngăn ghi Kị trên việc liên quan;
  PC25 yêu cầu riêng `CAT_HUNG_CAN_BANG_CO_NEN`
  và `chuNen=true`.
- Nếu target có `giuKyChuyenBiet` thì không lược Kị.
  Không phán định ngoại lệ ngay trong bước này:
  cờ `giuKyChuyenBiet` phải do Q10 resolver
  xác định theo đúng nguồn.
- Tính **mọi điều kiện trên bản đầu vào bất biến**, không dùng
  kết quả vừa lược Kị làm nguồn suy tiếp ở chu trình.
- Dấu vết ghi khoản Q10, source/target IDs,
  kết quả tác động/thiếu nguồn/không khớp/giữ ngoại lệ.
- Trường hợp thiếu source lock của một trong hai việc:
  không sửa annotation, trả `THIEU_TRANG_THAI_DA_KHOA`.

8 fixture tests mới kiểm phần trên trên **dữ liệu đầu vào tổng hợp
để thử phép toán**, không phải ngày lịch được chọn từ Hán.
Test chứng minh nghĩa của một hàm phô chú dự kiến,
**không** là oracle độc lập từ nguyên thư cho một ngày xác định.

## Giới hạn chặn runtime

**Không được gọi hàm này từ `date-selection.service.ts` hoặc
`evaluation.service.ts` trước các gate:**

1. Có Q10 resolver thống nhất trả đúng `tinhTrangCanBang`,
   `giuKyChuyenBiet`, `chuNen`, theo source với oracle.
2. Xử lý trọn các trường hợp `遇德猶忌`, `專忌`,
   `不將`, `亥日厭對`, `四忌/四窮`, `開日`
   và các ngoại lệ có liên quan; không lấy proof 4 khoản
   thay cho 31 điều của `鋪註條例`.
3. Independent date fixtures: cùng ngày, nhiều việc,
   input năm/tháng/ngày/giờ, chặn nguồn thiếu;
   so kết quả từ **Xem lịch** và **Chọn ngày**.
4. Không dùng kết quả `chuKy=false` để kết luận
   `selectionDisposition=ELIGIBLE` thiếu nguồn.
5. Runtime gate D1.7 kiểm oracle/revision và Q36
   trước khi bật.

**Kết quả:** một mảnh _kernel_ có phép kiểm,
không phải tuyên bố engine đã được thay thế.

[Roadmap active](../implementation-roadmap.md) ·
[ADR 0014](../decisions/0014-product-first-complete-system.md).
