# Quyển 11 — Dụng sự full inventory

Status: COMPARED / INVENTORIED / ORACLE_PARTIAL\n\n**Hiệu đính mốc nguồn 29/11/2026:** 11 tham chiếu WYG mở đầu mục đã được sửa bằng cách đọc lại trực tiếp Hán bản Q11 pinned, xem [bảng sửa trang và danh mục 73 mục trong code](d1-q11-73-han-source-index.md). Mốc trong bảng dưới đây là **trang mở đầu** của mục, không mặc định phạm vi trọn đoạn.

## Denominator thực của quyển

Bản Việt T1 mở Q11 tại **PDF 846 / trang in 839**. Lời mở đầu nói sách hợp ba catalog:

- Ngự dụng: **67 việc**;
- Dân dụng: **37 việc**;
- Thông thư tuyển trạch: **60 việc**.

Ba số này là catalog nguồn **có overlap**, không được cộng thành 164 rule. Sau khi hợp/canonicalize các việc gần nhau, thân quyển có **73 section Dụng sự chi tiết**. Hán `KR3g0051_011.txt` xác nhận 73 heading nội dung từ `祭祀` đến `啓攢` trước trang kết.

Đây là denominator semantic đúng của Q11. List 60 Thông thư không phải full quyển vì sẽ bỏ sót các section như `修宮室` đang được production consume.

## Product policy

- 38 section hiện có vertical production được exact Hán oracle.
- 35 section còn lại là `OUT_OF_SCOPE_CURRENT_VERTICALS`, **không phải chưa locate**.
- Không tự map một việc ngoài scope vào vertical gần tên chỉ để tăng coverage.
- Nếu mở vertical mới, phải research exact Q11 section + Q10 conflict semantics tương ứng trước.

## Inventory 73/73 section canonical

|   # | Section Hán              | Product status                 | Ghi chú                                                                            |
| --: | ------------------------ | ------------------------------ | ---------------------------------------------------------------------------------- |
|   1 | 祭祀                     | ORACLE_TESTED                  | `TE_TU`; Hán `WYG_011-6a`; Việt p844 thiếu 福生                                    |
|   2 | 祈福                     | ORACLE_TESTED                  | `CAU_PHUC`; Hán `WYG_011-6a`, Việt p844 khớp direct items                          |
|   3 | 求嗣                     | ORACLE_TESTED                  | `CAU_TU`; Hán `WYG_011-6b`, Việt p845; phụ chú 餘倣此                              |
|   4 | 上冊進表章〈上冊受封同〉 | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|   5 | 上表章                   | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|   6 | 頒詔                     | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|   7 | 覃恩肆赦                 | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|   8 | 施恩封拜〈襲爵受封同〉   | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|   9 | 詔命公卿招賢             | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  10 | 舉正直                   | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  11 | 施恩惠恤孤惸             | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  12 | 宣政事                   | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  13 | 布政事                   | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  14 | 行惠愛雪寃枉緩刑獄       | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  15 | 慶賜賞賀                 | ORACLE_TESTED                  | `KHANH_THUONG`; Hán `WYG_011-10a..10b`, Việt p848 exact                            |
|  16 | 宴會〈會親友同〉         | ORACLE_TESTED                  | `YEN_HOI`; Hán `WYG_011-10b`, Việt p848 khớp exact                                 |
|  17 | 入學                     | ORACLE_TESTED                  | `NHAP_HOC`; Hán `WYG_011-10b..11a`, Việt p848 khớp exact                           |
|  18 | 冠帶                     | ORACLE_TESTED                  | `QUAN_DAI`; Hán `WYG_011-11a`, Việt p848 có Bế discrepancy                         |
|  19 | 行幸遣使〈出行同〉       | ORACLE_TESTED                  | `XUAT_HANH`; WYG_011-11a..11b                                                      |
|  20 | 安撫邊境                 | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  21 | 選將訓兵                 | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  22 | 出師                     | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  23 | 上官赴任                 | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  24 | 臨政親民                 | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  25 | 結婚姻                   | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  26 | 納采問名                 | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  27 | 嫁娶                     | ORACLE_TESTED                  | `CUOI_HOI`; WYG_011-14a..13b                                                       |
|  28 | 進人口                   | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  29 | 般移〈移徙同〉           | ORACLE_TESTED                  | `DI_CHUYEN`; WYG_011-14b                                                           |
|  30 | 遠迴                     | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  31 | 安牀                     | ORACLE_TESTED                  | vertical `AN_GIUONG`; exact Việt p852 + Hán `WYG_011-15a`                          |
|  32 | 解除                     | ORACLE_TESTED                  | `GIAI_TRU`; Hán `WYG_011-15a`; Việt p852 thêm 天願                                 |
|  33 | 沐浴                     | ORACLE_TESTED                  | `TAM_GOI`; Hán `WYG_011-15b`; Việt p853; Phục Xã năm ngày mốc                      |
|  34 | 整容剃頭                 | ORACLE_TESTED                  | `CHINH_DUNG_CAT_TOC`; Hán `WYG_011-15b`; Việt p853                                 |
|  35 | 整手足甲                 | ORACLE_TESTED                  | `SUA_MONG_TAY_CHAN`; Hán `WYG_011-16a`; Việt p853                                  |
|  36 | 求醫療病                 | ORACLE_TESTED                  | `CAU_Y_TRI_BENH`; Hán `WYG_011-16a`; Việt p853                                     |
|  37 | 療目                     | ORACLE_TESTED                  | `CHUA_MAT`; Hán `WYG_011-16b`; Việt p854; 0 Nên / 1 Kị Bế                          |
|  38 | 針刺                     | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  39 | 裁製〈裁衣同〉           | ORACLE_TESTED                  | `MAY_DO`; Hán `WYG_011-17a`; Việt p854                                             |
|  40 | 營建宮室                 | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  41 | 修宮室                   | ORACLE_TESTED                  | `SUA_CUNG_THAT`; WYG_011-17b                                                       |
|  42 | 繕城郭                   | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  43 | 築隄防                   | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  44 | 興造動土〈修造同〉       | ORACLE_TESTED                  | `DONG_THO`; WYG_011-18a                                                            |
|  45 | 豎柱上梁                 | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  46 | 修倉庫                   | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  47 | 鼓鑄                     | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  48 | 苫蓋                     | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  49 | 經絡                     | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  50 | 醞釀                     | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  51 | 開市                     | ORACLE_TESTED                  | `KHAI_TRUONG`; WYG_011-20a                                                         |
|  52 | 立券交易                 | ORACLE_TESTED                  | `LAP_KHE_UOC_GIAO_DICH`; Hán `WYG_011-20b..21a`; Việt p857                         |
|  53 | 納財                     | ORACLE_TESTED                  | `NAP_TAI`; Hán `WYG_011-20b`; Việt p857                                            |
|  54 | 開倉庫出貨財             | ORACLE_TESTED                  | `MO_KHO_XUAT_HANG_TIEN`; Hán `WYG_011-21a..21b`; Việt p858                         |
|  55 | 修置産室                 | ORACLE_TESTED                  | `SUA_BUONG_SAN_PHU`; Hán `WYG_011-21b`; Việt p858                                  |
|  56 | 開渠穿井                 | OUT_OF_SCOPE_CURRENT_VERTICALS | blocked product model: cần tách 開渠/穿井 để biểu diễn 壬日/卯日 source-exact      |
|  57 | 安碓磑                   | ORACLE_TESTED                  | `DAT_COI_XAY_GIA`; Hán `WYG_011-22a`; Việt p859                                    |
|  58 | 補垣塞穴                 | OUT_OF_SCOPE_CURRENT_VERTICALS | blocked product model: cần tách 補垣/塞穴; 土王/土府土符地囊 cho outcome khác nhau |
|  59 | 掃舍宇                   | ORACLE_TESTED                  | `QUET_DON_NHA_CUA`; Hán `WYG_011-22b`; Việt p859                                   |
|  60 | 修飾垣墻                 | ORACLE_TESTED                  | `TRANG_TRI_TUONG`; Hán `WYG_011-22b..23a`; Việt p859 thiếu 宜平日 discrepancy      |
|  61 | 平治道塗                 | ORACLE_TESTED                  | `SUA_SANG_DUONG_SA`; Hán `WYG_011-23a`; Việt p859                                  |
|  62 | 破屋壊垣                 | ORACLE_TESTED                  | `PHA_NHA_HUY_TUONG`; Hán `WYG_011-23a..23b`; Việt p860                             |
|  63 | 伐木                     | OUT_OF_SCOPE_CURRENT_VERTICALS | blocked model: cần seasonal AND condition 立冬後立春前 ∧ (危日/午日/申日)          |
|  64 | 捕捉                     | ORACLE_TESTED                  | `TROC_NA_BAT_BO`; Hán `WYG_011-23b`; Việt p860                                     |
|  65 | 畋獵                     | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  66 | 取魚                     | OUT_OF_SCOPE_CURRENT_VERTICALS | located; no current product vertical                                               |
|  67 | 乘船渡水                 | ORACLE_TESTED                  | `DI_THUYEN_VUOT_SONG_NUOC`; Hán `WYG_011-24a`; Việt p861                           |
|  68 | 栽種                     | ORACLE_TESTED                  | `TRONG_TROT`; Hán `WYG_011-24a`; Việt p861                                         |
|  69 | 牧養                     | ORACLE_TESTED                  | `CHAN_THA_GIA_SUC_GIA_CAM`; Hán `WYG_011-24b..25a`; Việt p861                      |
|  70 | 納畜                     | ORACLE_TESTED                  | `NHAN_NAP_GIA_SUC`; Hán `WYG_011-25a`; Việt p861–862                               |
|  71 | 破土                     | ORACLE_TESTED                  | `PHA_VO_DAT`; Hán `WYG_011-25a`; Việt p862                                         |
|  72 | 安葬                     | ORACLE_TESTED                  | `AN_TANG`; WYG_011-25b..26a                                                        |
|  73 | 啓攢                     | ORACLE_TESTED                  | `CAI_TANG_KHAI_TOAN`; Hán `WYG_011-26a`; Việt p862                                 |

## Cross-catalog nuance

Current 38 vertical không phải đều đến từ list 60 Thông thư:

- `行幸遣使〈出行同〉`, `嫁娶`, `般移〈移徙同〉`, `興造動土〈修造同〉`, `開市`, `安葬` đều có canonical detailed section;
- `修宮室` là section riêng trong union 73 dù không xuất hiện như một item độc lập trong list 60 Thông thư; vì thế denominator 60 sẽ làm mất một vertical production thật.

## Oracle hiện có

`han-q11-oracle.spec.ts` chép expected `宜/忌` độc lập cho đủ 38 vertical. Kết quả source comparison hiện có năm discrepancy production đã registry: Xuất hành — Hán Q11 có `月厭` nhưng Việt p849 không in; Quan đới — Việt p848 in thêm Bế nhưng Hán Q11 và Việt/Hán Q10 không Kị `冠帶` ở Bế nhật; Tế tự — Hán Q11 có `福生` nhưng Việt p844 lược mục này; Giải trừ — Việt p852 in thêm `Thiên Nguyện` nhưng Hán Q11 không có và Q10 còn bác `天願` cho `解除`; Trang trí tường — Hán Q11 + Q10 đều Nên `平日` nhưng Việt p859 lược toàn bộ dòng Nên. Production policy của từng mục nằm trong registry.

## Kết luận

**Q11 đã inventory đủ 73/73 section Dụng sự canonical.** 38 section là `ORACLE_TESTED`; 35 section còn lại explicit out-of-scope current product. `ORACLE_MOT_PHAN` vẫn là trạng thái book-level đúng.
