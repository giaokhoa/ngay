# A4 · Issue #443 · M2–M4: 31 khoản, cổng cân nguồn và adapter canonical

**Thực trạng 02/12/2026 — M1/M3 chưa đủ ngày oracle; M2 có ma trận 31 nguồn, M4 có contract SHADOW, KHÔNG production-wired.** Đây là tiếp nối [M1 chữa bệnh §36](d4-q10-pc01-a4-medical-chain.md), không thay [D1.3 31 khoản](d1-q10-pho-chu-clause-matrix.md). Chủ repo **CHO PHÉP kiểm thử cục bộ**, **CHỈ CẤM CI/GitHub Actions** theo đính chính mới của issue #443.

## M2 · Ma trận 31/31 khoản điều lệ, KHÔNG phải 31 quyết định ngày

Dữ liệu có cấu trúc: `apps/api/src/evaluation/q10-a4-31-clause-operation-matrix.ts`, mỗi hàng có **đúng đoạn Hán** từ archive pin, WYG folio, trang in Việt (hoặc `null` nếu không có khoản), tác động theo tên việc, trigger, phép toán nguồn, precedence/ngoại lệ, trạng thái và **3 cờ false** (oracle ngày, bật production, quyền phô chú). Test riêng kiểm **31/31 byte Hán nguyên thư** sau bỏ phân trang, SHA, trang nguồn, 31 operation bằng expected chép độc lập, ba discrepancy và ba trạng thái được phép.

|   # | WYG     | Việt in      | Điều kiện / tác động bảo toàn                                                           | Operation     | State    |
| --: | ------- | ------------ | --------------------------------------------------------------------------------------- | ------------- | -------- |
|  01 | 73b     | 835          | Đọc Q11 từng việc → cân → ngoại lệ → phô chú                                            | THU_TU        | SEMANTIC |
|  02 | 73b     | 835          | 宣政事 / 布政事: chỉ ghi 宣                                                             | CHI_NEN       | SEMANTIC |
|  03 | 73b     | 835          | 營建宮室 / 修宮室: chỉ ghi 營建                                                         | CHI_NEN       | SEMANTIC |
|  04 | 73b     | 835          | Cát thắng hung nhưng **遇徳猶忌** giữ Kị                                                | GIU_KY        | SEMANTIC |
|  05 | 74a     | 835          | Cát–hung cân nhưng **遇徳猶忌** giữ Kị                                                  | GIU_KY        | SEMANTIC |
|  06 | 74a     | 835          | Tám việc thương mại/đời sống: miễn Kị có điều kiện, trừ **徳猶忌** và **從忌不從宜**    | MIEN_KY       | SEMANTIC |
|  07 | 74a     | 835          | 天狗寅日 Kị tế tự → không Nghi cầu phúc/cầu tự                                          | CHAN_NEN      | SOURCE   |
|  08 | 74a     | 835          | 夘日/壬日 và giếng/mương: hai hướng khác nhau                                           | CHAN_NEN      | SOURCE   |
|  09 | 74a     | 835          | 巳日 Kị đi → không Nghi xuất binh/sứ                                                    | CHAN_NEN      | SOURCE   |
|  10 | 74b     | 835          | 酉日 Kị yến tiệc → không Nghi khánh thưởng                                              | CHAN_NEN      | SOURCE   |
|  11 | 74b     | 835          | 丁日 Kị cạo tóc → không Nghi chỉnh dung                                                 | CHAN_NEN      | SOURCE   |
|  12 | 74b     | 836          | 祈福 không chú Kị do cân → 求嗣 không chú Kị                                            | LAN_KY        | SOURCE   |
|  13 | 74b     | 836          | Kị chiếu mệnh → không Nghi phong chức nhóm liên quan                                    | CHAN_NEN      | SOURCE   |
|  14 | 74b     | 836          | Kị phong chức nhóm liên quan → không Nghi chiếu mệnh                                    | CHAN_NEN      | SOURCE   |
|  15 | 74b     | 836          | 宣政事 Nghi gặp 往亡: đổi chữ 宣 → 布                                                   | DOI_CHU       | SOURCE   |
|  16 | 75a     | 836          | 月厭 Kị hành may/nhận chức; đổi 宣 → 布 khi cần                                         | DOI_CHU       | SOURCE   |
|  17 | 75a     | 836          | 結婚姻 không Kị do cân → các việc hôn nhân liên quan; Đức giữ Kị                        | LAN_KY        | SOURCE   |
|  18 | 75a–75b | 836          | 嫁娶 không Kị do cân → 6 đích; 不將, 亥日/厭對/八專/四忌/四窮                           | LAN_KY        | SEMANTIC |
|  19 | 75b     | 836          | 般移 ↔ 安牀 hai hướng, Đức giữ Kị                                                       | HAI_CHIEU     | SEMANTIC |
|  20 | 75b     | 836          | 解除 không Kị do cân → chỉnh dung/cạo tóc/móng                                          | LAN_KY        | SOURCE   |
|  21 | 75b–76a | 836          | Nhóm 修造動土豎柱上梁 → 14 chữ đích; Đức giữ Kị                                         | LAN_KY        | SOURCE   |
|  22 | 76a     | 837          | 開市 ↔ 立劵交易 ↔ 納財: 3 cạnh, không PC23                                              | HAI_CHIEU     | SEMANTIC |
|  23 | 76a     | **KHÔNG CÓ** | 開市/立劵交易 → 開倉庫出貨財; **專忌 vẫn Kị**                                           | LAN_KY        | SOURCE   |
|  24 | 76a     | 837          | 牧養 ↔ 納畜 hai hướng                                                                   | HAI_CHIEU     | SOURCE   |
|  25 | 76b     | 837          | **Có Nghi** 安葬 ↔ 啟攢 mới không ghi Kị đối ứng                                        | CO_NEN        | SEMANTIC |
|  26 | 76b     | 837          | 土府/土符/地囊: chỉ Kị 補垣, không Nghi 塞穴                                            | GIOI_HAN      | SOURCE   |
|  27 | 76b     | 837          | 開日: không ghi Nghi/Kị 破土/安葬/啟攢; gặp Kị vẫn ghi                                  | GIOI_HAN      | SOURCE   |
|  28 | 76b     | 837          | 四忌/四窮: chỉ Kị 安葬, 鳴吠/鳴吠對 hạn chế Nghi khác                                   | GIOI_HAN      | SOURCE   |
|  29 | 76b     | 837          | 天吏/大時 không luận tử bại; gặp 四廢/嵗薄逐陣 vẫn luận                                 | NGOAI_LE      | SOURCE   |
|  30 | 77a     | 837          | 嵗薄逐陣: Hán **月厭**, Việt **Nguyệt kiến** → giữ khác biệt                            | NGOAI_LE      | SOURCE   |
|  31 | 77a     | 837          | 8 cặp Hán, 7 cặp Việt (thiếu **七月戊申**); điều kiện **徳合與赦願** mới xét `諸事不忌` | NGAY_DAC_BIET | SOURCE   |

**Định nghĩa trạng thái:** `SOURCE` = `SOURCE_LOCKED`: Hán đã khóa chữ, Việt được đối chiếu vị trí (PC23 không có câu Việt), chưa chứng semantic source operation đầy đủ. `SEMANTIC` = `SEMANTIC_VERIFIED` **chỉ ở phạm vi mô tả quan hệ theo chữ nguồn**, không phải đã kiểm điều kiện trên một ngày; không được đánh tráo thành `ORACLE_TESTED`. **10/31** hàng `SEMANTIC_VERIFIED`, **21/31** hàng `SOURCE_LOCKED`; **0/31** hàng `ORACLE_TESTED` hoặc `PRODUCTION_ENABLED`. Cả 31 `duocPhepPhoChu=false`.

**Nền chứng bản:** Việt T1 in835–837/PDF842–844 ảnh scan đã đọc; Hán WYG_010-73b..77a, SHA256 `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`. Các dị bản **PC23 Việt vắng hẳn**, **PC30 Nguyệt kiến / 月厭**, **PC31 thiếu tháng 7 戊申** phải ở cổng source khác biệt, không hợp nhất thành “hai bản giống nhau”. Giữ nguyên số khoản **30 凡 + 1 câu cuối mở 二月甲戌**.

## M3 · Typed semantics và 3 nhóm bằng chứng

1. **Q11 raw Yi/Ji first:** dùng `Q11:SECTION_36/求醫療病`, hai mệnh đề nguyên văn đầy đủ Hán–Việt, một bundle/ngày; nếu bất kỳ mệnh đề chưa có nguồn/ngày thì `CHUA_DU_CHUNG_CU_Q11`, không biến `UNKNOWN` thành âm tính.
2. **Q10 grade next:** **độc lập từ bảng Việt in831/PDF838**, Bình tháng Hợi + Tương/Thời Đức/Lục Hợp thuộc **Thượng**. Hán Q10 WYG_010-32b..34a giải thích cát đủ thắng hung. **Thượng của tổ hợp nguồn không là oracle ngày dương lịch**, không phải điểm số hay trọng số thuật toán.
3. **Residual/special Kị after grade:** Hán WYG_010-32a..33b và Việt in791–793 giữ Kị **cầu y/chữa bệnh** của Bình/Tử Thần ngay trong tổ hợp Thượng. Không đồng nhất với `專忌` của **châm cứu 針刺**; chưa khóa **遇徳猶忌** khác, `諸事皆忌` và PC02–31 cho ngày thực.
4. **Publication last:** tất cả các nhóm đều `CHUA_KET_LUAN` và `duocPhepPhoChu=false`. Chỉ Nghi, đồng Nghi+Kị, Kị chuyên/không giải **đã có ba loại hồ sơ và một oracle tổ hợp nguồn**, nhưng **chưa có ba oracle ngày dương lịch độc lập**. `ngayDanSu:null` trong candidate JSON vì **không được lấy kỳ vọng từ implementation**. Đây vẫn là blocker M1/M3 của DoD, không thể coi đã xong.

Ngoài ra kiểm **giao Jie** (mệnh đề theo tháng/Trực UNKNOWN cho cả ngày), **missing context**, vi phạm văn bản Hán Q11, giả nhánh Bình/Hợi, sửa Kị vẫn giữ, giả cấp `duocKetLuanNgay=true` đều phải bị từ chối. Không có tài liệu trong nguồn đang đọc nối một bộ 60 Can Chi tháng mẫu với **ba ngày dương lịch năm 2026 đã có phô chú đầy đủ**; không bịa bảng ngày.

## M4 · Contract được thử thật, vẫn ở SHADOW

```text
calendar + factors (ONE Q10/Q11 kernel)
            |
   lapBoChungCuNguonQ10Q11TheoNgay   [đã có]
            |
      Q11 §36 / PC01 + 31-row matrix [A4]
            |
     lapAdapterQ10A4KhongCongBo      [A4, SHADOW]
            |
        ketQuaChuaDuCanCu            [canonical]
            |
 kiemTraKetQuaLuanHiepKyTruocCongBo  [canonical gate]
            |
 CHUA_KET_LUAN / CHUA_THE_KET_LUAN  [không chọn ngày]
```

- Chỉ **một nguồn Q10/Q11**; không gọi `apDungResolverQ10` từ legacy ở adapter, không tính lại factor/calendar, không thay source registry/consistency/readiness gate/outcome.
- Adapter **dùng thật** contract `KetQuaLuanHiepKy`/cổng hiện có; test `q10-a4-canonical-shadow-adapter.spec.ts` xác nhận ngày thường, ngày nhuận, **ngày giao Jie**, phản công tự chèn `NEN` và `DU_DIEU_KIEN_TRONG_PHAM_VI` bị reject.
- Adapter giữ nguyên `muiGio` IANA từ **same-day Q10 witness** trong contract và ghi vào `bangChung.gioiHanPhamVi`; test UTC, America/Los_Angeles, Asia/Ho_Chi_Minh khi giao Jie. Không để đường J1 → J2/J4 làm rơi múi giờ như blocker M4 mà A5 đã phát hiện.
- Chưa nối controller/public `/chon-ngay`: sản phẩm legacy có thể còn label `TOT` hoặc `TRUNG_BINH` từ resolver khác; không coi đây là parity. Muốn migration cần integrator xác nhận nguồn Q11/31 khoản và cho phép sửa shared kernel/gates; trước đó giữ `SHADOW_ONLY_KHONG_NOI_PRODUCTION`, **0 verdict**.
- Mã: `q10-a4-31-clause-operation-matrix.ts`, `q10-a4-canonical-shadow-adapter.ts` và hai spec tương ứng; vẫn giữ M1 proof/fixture/spec.

## Kiểm chứng cục bộ — không chạy CI

**Đính chính chủ repo: chỉ cấm CI.** Lệnh `pnpm install --frozen-lockfile --prefer-offline` **PASS**; focused tests 3 file A4 M1/M2/M4 (bao gồm 3 ngày ứng viên kỹ thuật và múi giờ IANA) **21/21 PASS**; `pnpm typecheck` **PASS**, `pnpm build` **PASS**, `pnpm format:check` **PASS** trên commit `0c185e9`; ESLint riêng sáu file A4 **PASS**. `pnpm lint` toàn repo **PASS** khi chạy riêng, sau lần đầu bị **Killed / exit 137** do thiếu bộ nhớ khi cùng nhiều process (lượt lỗi không được tính PASS). Đợt regression 7 file Q10/Q11 ban đầu có **67/69 PASS**, **2 TIMEOUT 90s**; đợt chạy lại hai file có **11/12 PASS, 1 TIMEOUT 90s** ở vòng 731 ngày (spec đặt trực tiếp timeout 90s), chưa được kết luận là lỗi nguồn hay PASS của cả suite. **Tuyệt đối không chạy `pnpm run ci`, GitHub Actions CI hoặc bật workflow**. Báo PASS/FAIL/NOT_RUN từ chính exit code mỗi lệnh trên tree tương ứng, không từ PR review.

**DoD còn chặn:** (1) 3 ngày dương lịch chứng nguồn độc lập, (2) oracle ngày để áp đủ sáu đẳng/ngoại lệ **kể cả Đức vẫn Kị/Chuyên Kị**, (3) A5 reviewer cho phép production wiring, (4) merge PR và sau đó đóng issue theo owner. Không tăng 31/31 text thành 31/31 full-day, không đổi kết luận UNKNOWN.
