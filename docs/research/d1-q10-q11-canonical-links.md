# D1.3b — Liên kết canonical Q10 ↔ Q11 (không thêm vertical)

**Status:** SOURCE-BACKED CANONICAL SUBGRAPH / RUNTIME DISABLED, 2026-11-29.

## 1. Tại sao phải làm

Trong Q10 `鋪註條例` (Phô chú điều lệ), nhiều khoản nói
**không chú Kị một việc khi việc khác đã được giải theo điều kiện**.
Nếu dùng tên chữ Hán như mã độc lập hoặc một `LoaiCongViec`
cho cả chuỗi, phần mềm sẽ san phẳng ý nghĩa của sách.

Q11 `用事` định nghĩa tên và Nên/Kị của từng mục. Đây là **một
ontology dữ liệu**, không phải danh sách để tạo menu/page/endpoint.

Nguồn được dùng:

- Việt exact Tập I, Q10 trang in 836–837 và Q11 trang in
  844–845, 852, 857, 861–862 (các mục có nguồn trong code);
- Hán WYG pinned Q10 `WYG_010-74b..76b`,
  Q11 `WYG_011-6a..26a`;
- `docs/research/q11-full-inventory.md`:
  đúng 73 section canonical, hiện chỉ 38 section có full vertical oracle.
- Q10 31 paragraphs ở [ma trận D1.3](d1-q10-pho-chu-clause-matrix.md).

## 2. Kết quả mã hóa có kiểm chứng

`apps/api/src/sources/hiep-ky-q10-q11-canonical.ts`:

- **11 định danh Q11** (`Q11:CAU_PHUC`, `Q11:CAU_TU`, `Q11:KHAI_THI`, `Q11:LAP_KHE_UOC_GIAO_DICH`,
  `Q11:NAP_TAI`, `Q11:BAN_DI`, `Q11:AN_GIUONG`,
  `Q11:MUC_DUONG`, `Q11:NAP_SUC`, `Q11:AN_TANG`,
  `Q11:KHAI_TOAN`) đã đọc Việt–Hán theo từng section.
- Có alias chính xác `立劵交易/立券交易`, `般移/移徙`,
  `安牀/安床`, `啓攢/啟攢`. Không coi variant chữ Hán là
  một Dụng sự khác.
- `maVerticalHienTai` trỏ 11 enum `LoaiCongViec` có trong
  ứng dụng. Không sửa evaluator, không mở route mới.
- **13 liên kết có hướng** và điều kiện:
  - PC12: cầu phúc → cầu tự **một chiều**, khi cân bằng không chú Kị.
  - PC19: dời nhà ↔ an giường, có ngoại lệ
    **`遇德猶忌`** giữ Kị.
  - PC22: khai thị ↔ lập khế ước ↔ nạp tài,
    **6** hướng riêng, khi cát hung cân bằng không chú Kị.
  - PC24: mục dưỡng ↔ nạp súc, 2 hướng.
  - PC25: an táng ↔ khải toản, **chỉ khi có Nên**
    trong trường hợp cát hung cân, 2 hướng.
- Q10 PC23 chứa câu gộp **`開市立劵交易`**. Chưa source-lock
  trigger AND/OR và ngoại lệ **`專忌`**, nên **KHÔNG** ép
  chuỗi đó thành canonical Dụng sự hoặc một phép máy.

Cổng nạp rule D1.7 hiện kiểm thêm **11 mục Q11**, cùng 31 Q10
và 27 Q36 headings; source chi tiết chưa có oracle độc lập
cho phối hợp vẫn bị chặn. Toàn bộ
`LIEN_KET_PHO_CHU_CANONICAL` có **`choPhepRuntime=false`**.

## 3. Trạng thái và giới hạn

| Trục     | Đã có                                        | Chưa có                                            |
| -------- | -------------------------------------------- | -------------------------------------------------- |
| Cấu trúc | 11 canonical use IDs + 73 source-section IDs | 62 source sections chưa có canonical use crosswalk |
| Quan hệ  | PC12/19/22/24/25, 13 hướng và điều kiện      | Các khoản khác và PC23 trigger                     |
| Kiểm tra | 9 test canonical và unit test kernel         | Oracle độc lập cho ngày thực tế                    |
| Runtime  | Cổng biết các nguồn có mặt                   | Cấm bật vào lựa ngày/phô chú                       |

**Không** tính 11 như “11 vertical mới”, không tuyên bố nâng
Q11 từ 38 lên 47/73 và không tự kết luận ngày nào tốt.
Đích là D4: cùng một evaluator dùng Q10 resolver, Q11 data,
trace nguồn và outcomes đã khóa.

[Roadmap active](../implementation-roadmap.md) ·
[ADR 0014](../decisions/0014-product-first-complete-system.md).
