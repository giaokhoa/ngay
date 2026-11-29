# D4 Q10 khoản 28 — Tứ kị/Tứ cùng gặp Minh phệ: chỉ khóa phép **không chú Nên**

**Trạng thái:** source-based semantic shadow **một phần**, chưa phải oracle độc lập cho ngày/thần sát.

## 1. Nguồn Việt/Hán và hai vế khác loại

- **Việt Tập I, trang in 837** (PDF trang 844), mục
  _Điều lệ phụ chú_, nêu các ngày Tứ kị/Tứ cùng, Kị an táng,
  và điều kiện gặp Minh phệ/Minh phệ đối khiến không chú Nên
  Phá thổ/Khải toản.
- **Hán Q10 pinned**, `KR3g0051_010.txt`, `WYG_010-76b`,
  khoản **PC28**:
  `凡四忌四窮止忌安葬如遇鳴吠鳴吠對亦不註宜破土啟攢`.
- **Q11 nguồn**: `SECTION_71 破土`, `SECTION_72 安葬`,
  `SECTION_73 啓攢`. Khoản này nói Nên §71/§73,
  **không nói lược chú Nên ở §72**.

## 2. Phạm vi máy **có thể kiểm an toàn**

Từ câu Hán chưa đủ để code tự suy toán tử logic cụ thể
giữa `四忌/四窮` và `鳴吠/鳴吠對`.
Do đó không viết phép `AND`/`OR` mới trong engine.
`CanCuPC28` là chứng cứ **tổ hợp đã được external oracle
kiểm nguyên vẹn** của khoản, có ba trạng thái:

| Trạng thái                       | Cách xử lý                                                                   |
| -------------------------------- | ---------------------------------------------------------------------------- |
| `CHUA_XAC_MINH`                  | Giữ nguyên; trace thiếu chứng cứ                                             |
| `DA_XAC_MINH_KHONG_DU_DIEU_KIEN` | Giữ nguyên; trace đã xác minh chưa đủ                                        |
| `DA_XAC_MINH_TO_HOP_PC28`        | Nếu từng mục §71/§73 đã có source-lock và đang chú Nên thì chỉ lược `chuNen` |

Truyền qua **`context.tuKyTuCungPC28`** của **cùng**
`thuKernelPhoChuQ10Shadow`, không tạo evaluator/endpoint riêng.
Không có evidence → **không chạy PC28**.

- **Chỉ thay `chuNen`** ở §71/§73, giữ `coNenGoc`
  và `coKyGoc`.
- Vế đầu **`四忌四窮止忌安葬`** cần oracle Kị riêng;
  không dùng để suy phán Kị cho §72 hoặc xóa Kị khỏi
  §§71/73. Trace `vetPC28[].chuKy` ghi rõ
  `GIU_NGUYEN_CHUA_KHOA_PHEP_GIOI_HAN_KY`.
- Nếu PC27 ngày Khai đã lược Nên, PC28 chỉ ghi
  `KHONG_CO_CHU_NEN`, **không thêm thao tác**.
  §72 không bị PC28 tự ý biến thành Nên/Kị.
- Phần dữ kiện Q11 chưa khóa, không có Nên, hoặc thiếu
  section đều không bị suy thành một kết luận có nguồn.

## 3. Kiểm thử và chưa giải

7 synthetic tests so chính xác nguyên Hán, 2 đích,
3 trạng thái của tổ hợp, không sinh Kị/Nên mới,
giữ Kị An táng gốc, trường hợp PC27→PC28,
input bất biến, không chấp nhận trigger giả.

**Chưa có:** độc lập date/factor oracle cho Tứ kị/Tứ cùng và
Minh phệ/đối; giải đầy đủ vế Kị `止忌安葬`, precedence
với PC27, hay chứng cứ cho phán quyết ngày được chọn.
Không đổi production calendar/date-selection. Đây không
phải công bố PC28 đã triển khai đầy đủ.

Xem [PC27 partial](d4-q10-pc27-open-day-partial.md),
[source 31 Q10 clauses](d1-q10-pho-chu-clause-matrix.md),
[kernel shadow](d4-unified-annotation-shadow.md).
