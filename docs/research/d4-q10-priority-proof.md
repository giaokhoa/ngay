# D4 shadow — thứ tự chú Nên/Kị Q10 khoản 1–6, và ranh giới ngoại lệ khoản 25

**Trạng thái:** đã biên dịch bản thử có nguồn + unit test tổng hợp; **không nối production** (29/11/2026).

## 1. Nguồn đã kiểm trực tiếp

- **Việt Tập I PDF 842 / trang in 835**, đầu “Điều lệ phụ chú”:
  - Trước tiên theo từng **Dụng sự** tra Nên/Kị, sau đó cân cát hung
    để quyết định giữ/bỏ trong lịch;
  - Khi cùng Nên tuyên/bố chính sự thì chỉ ghi **tuyên chính sự**;
    khi cùng Nên xây/sửa cung thất thì chỉ ghi **xây cung thất**;
  - **Cát thắng hung** vẫn ghi Kị nếu thuộc loại **gặp Đức vẫn Kị**;
  - **Cát hung cân bằng không chú Nên lẫn Kị**, nhưng **gặp Đức
    vẫn Kị** thì phải giữ Kị;
  - Các ngày thuộc nhóm Đức hợp/Xá/Nguyện/Nguyệt ân/Tứ tương/
    Thời đức **không chú Kị** cho danh sách tám việc nêu trong
    nguồn, **trừ** trường hợp “Đức vẫn Kị” hoặc **theo Kị không
    theo Nên**.
- **Hán pinned** Q10 `鋪註條例`,
  `WYG_010-73b..74a`, `KR3g0051_010.txt` SHA-256
  `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`.
  Bộ thử dùng `DIEU_LE_PHO_CHU_Q10[1..6]` và unit tests
  kiểm trực tiếp từng câu Hán.
- **Một ngoại lệ đối chiếu ranh giới:** Việt Tập I PDF 844,
  trang in 837, và Hán Q10 `WYG_010-76b`, khoản 25:
  **cát hung cân bằng nhưng có Nên An táng hoặc Khải toản**.
  Vì vậy KHÔNG được diễn giải mọi trạng thái “cân bằng” bằng
  phép “không chú Nên/Kị” của khoản 5.

## 2. Bộ thử mới trong code

`apps/api/src/evaluation/q10-annotation-priority-proof.ts`:

- Chỉ nhận `Q11:SECTION_XX` đã có trong 73 source sections,
  không nhận chuỗi tên do UI gõ hay endpoint mới.
- `PhepCanCatHungQ10` gồm bốn trạng thái **phân biệt**:
  `CAT_THANG_HUNG_THEO_NEN`,
  `CAT_HUNG_CAN_BANG_KHONG_CHU`,
  `CAT_HUNG_CAN_BANG_CO_NEN` (hiện **chỉ** Q11 An táng /
  Khải toản theo khoản 25) và `CHUA_KHOA_PHEP_CAN`.
- Dữ kiện gốc `coNenGoc`, `coKyGoc` **không bị xóa**;
  chỉ có `chuNen`, `chuKy` (phô chú) có thể bị đổi.
- Q10 PC02/03: khi hai việc đều Nên và đã có chứng cứ,
  chỉ **lược nhãn Nên lặp**, không thay Kị, không tạo quy tắc
  chọn ngày riêng.
- Q10 PC04/05: sau khi xét cát thắng hoặc cân bằng không chú,
  **遇德猶忌 được ưu tiên giữ Kị**; không dùng tổng điểm đơn giản
  để xóa Kị.
- Q10 PC06: đúng tám source sections:
  `進人口`, `安牀`, `經絡`, `醞釀` (Hán Q10 viết `醖釀`),
  `開市`, `立劵交易`, `納財`, `開倉庫出貨財`.
  Khi có cát thần khoản 6 đã được xác minh, lược chú Kị;
  **遇德猶忌** hoặc **從忌不從宜** phải giữ.
- Chưa đủ nguồn/cân cát hung: **giữ trạng thái, ghi trace
  `CHUA_KHOA`**, không đoán từ Can Chi hay Trực.
- Đầu vào mâu thuẫn (chú Nên/Kị nhưng thiếu chứng cứ,
  alias Q11 ảo hoặc section trùng) bị từ chối.

## 3. Chứng minh bằng test và điều CHƯA đạt

14 unit tests mới:

- kiểm các câu Hán nguyên đoạn làm oracle **cho phép ghi chú**;
- các trạng thái cát thắng, cân bằng không chú, cân bằng
  **có Nên** riêng PC25, và ngoại lệ;
- 8 mục PC06 (không thêm mục 55), ưu tiên PC02/03,
  không lan truyền từ input thiếu nguồn;
- tính bất biến đầu vào, không sinh Dụng sự mới.

Đây là **oracle ngữ nghĩa của đoạn điều lệ**, không phải
independent **calendar-date oracle**. Không có ngày thực tế
được sách xác định đầy đủ cát/hung, thần sát, các ngoại lệ
Q10 7–31 để kiểm thử end-to-end. Không được sử dụng bộ thử
này như `DA_TEST_ORACLE` cho kết luận ngày.

## 4. Cổng trước runtime

1. Q1/Q9/Q14–32: tính đúng từng yếu tố và thời điểm với
   vectors nguồn độc lập.
2. Q10: biên dịch đầy đủ 31 khoản, các ưu tiên và ngoại lệ
   theo việc/tình huống, không chỉ khoản 2–6/19/22/24/25.
3. Hợp nhất với [shadow relation proof PC19/22/24/25](d4-q10-annotation-relation-proof.md)
   bằng một input type, tách `CAT_HUNG_CAN_BANG_CO_NEN`
   khỏi `CAT_HUNG_CAN_BANG_KHONG_CHU`.
4. Independent date fixtures; parity `Xem lịch` ≡ `Chọn ngày`,
   cùng source evidence và ruleset revision.
5. Khi tất cả gate đạt mới tích hợp vào evaluator/product.

Không nâng trạng thái hoặc làm đẹp màn hình khi thiếu oracle.

Xem [Q10 ma trận](d1-q10-pho-chu-clause-matrix.md),
[73 source sections Q11](d1-q11-73-han-source-index.md),
[roadmap](../implementation-roadmap.md).
