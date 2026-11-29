# D1.3 — Quyển 10 Phô chú PC23: khoản Hán có, bản Việt lược câu

**Trạng thái: BLOCKED_SOURCE / HÁN ĐÃ ĐỊNH VỊ / KHÔNG CÓ ĐỐI CHIẾU CÂU VIỆT.** Chưa bật Q10 PC23 vào runtime, không giả rằng cả 31 khoản đã đối chiếu đủ hai chứng bản.

## Phương pháp kiểm

Đã xem trực tiếp bản Việt Tập I (file chuẩn người dùng cung cấp) **trang in 836–837, PDF trang 843–844**, tại cuối `Điều lệ phụ chú`, và so với Hán Quyển 10 trong corpus pinned `KR3g0051_010.txt`, **`WYG_010-76a`**.

- Hán **PC22** quy định liên thông Nghi/Kị Khai thị, Lập khoán giao dịch, Nạp tài khi cát–hung cân.
- Hán **PC23** riêng biệt: `凡吉凶相抵不註忌開市立劵交易亦不註忌開倉庫出貨財如遇專忌之日則仍註忌`. Đây là văn bản Hán pin; cách hiểu nhóm công việc và chuyên Kị chưa khóa oracle.
- **PC24** tiếp theo bắt đầu quan hệ Mục dưỡng/Nạp súc.
- Bản Việt trang in **837 / PDF 844** đi từ PC22 trực tiếp sang PC24; không thấy riêng điều PC23 về khai kho/xuất hàng và ngoại lệ `專忌`. Trang trước (836 / PDF 843) đã xem để loại trừ dòng sang trang. Trang **837 chỉ là vị trí hai khoản kề bên**, **không phải nguồn Việt của PC23**.

Nhận định này chỉ về **hai chứng bản cụ thể**, không suy rằng mọi phiên bản dịch khác đều lược.

## Sửa source registry, chưa diễn giải rule

- 31 khoản `DIEU_LE_PHO_CHU_Q10` và câu Hán giữ nguyên; mã `Q10:PHO_CHU_23` / WYG 76a. `trangViet:837` chỉ là mốc trang khảo sát.
- PC23 gắn `banDichViet:'BI_LUOC_KHOAN'` và discrepancy `Q10_PHO_CHU_PC23_VIET_OMISSION`. Source registry PC23 chỉ chứa `HAN_BAN`, `BI_CHAN_NGUON`, có lý do. 30 khoản còn lại giữ trạng thái định vị hiện hành, không phải đã đạt oracle.
- `han-source-discrepancies.ts` lưu sai khác. `kiemTraMaTranPhoChuQ10` chặn hồi quy gắn ref Việt giả; `thamDinhRuleHiepKy` từ chối kích hoạt PC23 dù có bản Hán.
- Quan hệ Hán PC23 vẫn trong `LIEN_THONG_DUNG_SU_Q10` với `choPhepRuntime:false`; không tự gộp `開市立劵交易` hay xóa Kị chuyên biệt.

## Kiểm thử và điều kiện tháo chặn

Regression kiểm PC22–PC23–PC24, đúng Hán PC23, không có `BAN_VIET` cho PC23, discrepancy ID, validator 31 khoản và cổng chặn kích hoạt. Đây chỉ là test source-admission, không phải date oracle.

Muốn sử dụng PC23 cần phân tích đầy đủ mệnh đề Hán trong cùng tác phẩm, kiểm độc lập nghĩa `專忌`, cân Q10, ngoại lệ và lịch ngày thật. Không được chế một câu Việt cho trang 837.

Xem [ma trận Q10](d1-q10-pho-chu-clause-matrix.md), [Q10 shadow kernel](d4-unified-annotation-shadow.md), [ADR 0014](../decisions/0014-product-first-complete-system.md).
