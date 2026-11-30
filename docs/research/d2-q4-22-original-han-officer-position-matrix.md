# D2.2 — Khóa 22 vị trí thần sát theo Trực từ chính Hán bản Quyển 4

**Đối chiếu ngày 30/11/2026**, hai bản được giữ nguyên tên và chứng cứ: bản Hán Quyển 4 `KR3g0051_004.txt`, commit Kanripo `8b5522eb0299afbd575f1cb556e972c71c40c42a`, SHA-256 **`e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae`** đã lưu byte-exact; bản Việt Tập I các trang in **303, 306, 308, 312, 316, 319, 321, 323, 326, 329, 344** theo registry hiện tại. Bảng Hán **`建除同位異名`**, tờ **WYG_004-1a, 1b, 2a**. Không dùng bảng mạng hoặc tự phát minh cách tính mới.

## Bảng gốc được đối chiếu

| Trực trong sách | Tên thần sát Hán đúng chữ nguyên thư           | Ghi chú                                                                                      |
| --------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 建 (Kiến)       | 兵福、小時、土府                               | Hán **WYG_004-1a**; `月建` là heading riêng tại **WYG_004-2a**, không ghép hai câu thành một |
| 除 (Trừ)        | 吉期、兵寶                                     | **WYG_004-1a**                                                                               |
| 滿 (Mãn)        | 福徳、天巫; còn có 天狗 được in trong bảng Hán | **WYG_004-1a**; registry 22 yếu tố chưa nhận 天狗 như một định nghĩa theo Trực riêng         |
| 平 (Bình)       | 陽月天罡、隂月河魁、死神                       | **WYG_004-1b**, không đổi âm/dương                                                           |
| 定 (Định)       | 時隂、官符、死氣                               | **WYG_004-1b**                                                                               |
| 執 (Chấp)       | 枝徳、小耗                                     | **WYG_004-1b**                                                                               |
| 破 (Phá)        | 大耗                                           | **WYG_004-1b**                                                                               |
| 危 (Nguy)       | Không in danh tính thần sát kèm trên dòng này  | Không tự tạo một yếu tố không có chữ nguồn                                                   |
| 成 (Thành)      | 天醫、天喜                                     | **WYG_004-1b**                                                                               |
| 收 (Thu)        | 陽月河魁、隂月天罡                             | **WYG_004-1b**, đảo so với Bình                                                              |
| 開 (Khai)       | 時陽、生氣                                     | **WYG_004-1b**                                                                               |
| 閉 (Bế)         | 血支                                           | **WYG_004-2a**                                                                               |

Đặc biệt nguồn Hán ghi **福徳** và **時隂** trong dòng bảng; tham chiếu source hiện hành ghi **福德** và **時陰**. Sổ đối chiếu giữ đúng **hai dạng chữ riêng** để không làm mất dấu khác biệt, không khẳng định chúng là quy tắc khác.

## Code chung / gate

- `BANG_22_CHUNG_BAN_TRUC_Q4` ở `apps/api/src/factors/q4-22-original-han-position-ledger.ts` có **22 danh tính**, mỗi dòng ghim mã hiện hành, tên Hán trên source ref, trang Việt, tờ Hán và nguyên dòng bảng Hán. Thiên Cương/Hà Khôi ghim **cả hai dòng Bình/Thu** và hai nhóm tháng âm/dương; không chỉ kiểm tên rời. Chữ Hán được đối chiếu thực tế với byte của archive bằng test độc lập.
- `kiemTra22DinhNghiaNguonQ4` kiểm số danh tính, vị trí/nhóm tháng âm–dương, tên, trang Việt, loại/tập/quyển và trạng thái xác minh **đúng hai nguồn** đối với chính `DINH_NGHIA_YEU_TO_THEO_TRUC` dùng trong cùng `TinhYeuToNgayService`. Tham chiếu bị tráo hoặc thứ tự/tháng bị đảo phải **fail closed**.
- Validator được nối vào `xacNhanRegistryHiepKyTruocKhoiDong` trước `NestFactory.create` và `taoPhienBanKhoNguonHiepKy`. Build revision bây giờ tính nội dung bảng chứng gốc mới, có `soThanTheoTrucQ4=22`. Revision là **fingerprint dữ liệu code/source**, không phải chứng minh phép luận Nên/Kị.
- Đã có test **12 Chi tháng × 60 Can Chi ngày × 22 danh tính = 15.840 đối chiếu sự hiện diện/không hiện diện**, dùng chính `TinhYeuToNgayService` và nguồn vị trí **độc lập**; test âm/dương riêng; phát hiện nguồn giả, sai trang, sai tên Hán, đảo âm/dương, thiếu/trùng hàng. Không tính thêm 22 lượt dịch vụ trong runtime chọn ngày, không đổi con số oracle Q10.

**Ngoại lệ Thiên Cẩu không nằm trong 22 dòng theo Trực đã cấp:** Tờ WYG_004-1a đúng là có \`天狗\` trên dòng Mãn, nhưng **WYG_004-15a/16a phủ nhận mở rộng thành mọi Mãn**, chỉ nhận \`申建戌日\`. [Chứng nguyên thư và 720 trường hợp chống mở rộng sai](d2-q4-thien-cau-shen-xu-exception.md). Đây là **định nghĩa theo Chi tháng riêng** đang dùng trong Q11 §1, không bỏ sót và không chép vào 22 định nghĩa phổ quát.

**Giới hạn:** một định nghĩa theo Trực đúng và có source verified **không** tương đương “thần sát này tự phán tốt/xấu cho một ngày”. Quyển 4 còn các nhóm vị trí/công thức không thuộc 22 yếu tố này. Q4 còn bản Hán/Việt cần tiếp tục chứng cho các nhóm khác; D2.2 vẫn **PARTIAL**, D4 vẫn bị chặn bởi **0/31 Q10 full-day oracle**. GitHub Actions CI vẫn disabled_manually theo yêu cầu; kiểm thử cục bộ đạt, PR #334 vẫn draft và chưa merge.
