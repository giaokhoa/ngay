# D4 — Chứng cứ ngày thực tế cho Q10 PC27 từ **cùng bộ lịch**

**Nguồn/Hạn mức:** Hán Q4 建除十二神 (đã có oracle 12×12 Chi tháng/Chi ngày), bản Việt Tập I trang in 837 / PDF 844 và Hán Q10 \`WYG_010-76b\` câu \`凡開日不註宜破土安葬啟攢亦不註忌遇忌則註\`. Bản thân bộ tính lịch tại chính ngọ **không** phải oracle cho toàn bộ 31 khoản Q10 hoặc lịch vạn niên đã phô chú.

## Vấn đề được giải quyết

D4 trước đây cho \`context.ngayKhaiPC27\` một trạng thái chuẩn nhưng chỉ
cấp bằng synthetic test fixture. Nay \`lapChungCuNgayKhaiPC27(ngayDanSu,
muiGio, lich)\` có thể xây một mẩu chứng cứ PC27 từ **ngày dân sự thực
tế** bằng các phép đang có trong \`TinhLichService\`:

- \`taoThoiDiemGiuaNgayTaiMuiGio\`: lấy chính ngọ tại múi giờ IANA.
- \`lich.tinhChiThangTaiThoiDiem\`: Chi tháng theo **tiết khí** tại thời điểm, không đổi thành tháng âm dân gian.
- \`lich.tinhCanChiNgay\`: Chi ngày tại ngày dân sự.
- \`lich.tinhTruc\`: dùng đúng Thập nhị Trực **đã chạy**. Đối chiếu lại với \`tinhThapNhiTruc\` và fail closed nếu không khớp; Hán Q4 có test \`han-q4-month-table-oracle.spec.ts\` cho đủ 144 kết hợp.
- \`lich.tinhTietKhiTrongNgay\`: nếu trong **cùng ngày địa phương** có tiết khí _đổi Chi tháng_, nhãn Trực lúc 12:00 **không đủ** chứng minh trạng thái Trực của cả ngày, trả \`CHUA_XAC_MINH\`.

Bởi vậy hàm trả một \`nguCan: Pick<NguCanPhoChuQ10, 'ngayKhaiPC27'>\`
đúng contract của **một** kernel \`thuKernelPhoChuQ10Shadow\`,
không mở activity/evaluator/API/date engine. Nhóm nguồn trả
\`Q4:建除十二神\` + \`Q10:PHO_CHU_27\`, kèm ngày, múi giờ,
Chi tháng/ngày, Trực tại giữa ngày, tiết khí chuyển tháng.

## Chứng cứ và kết quả

| Bối cảnh ngày thực tế                                     | PC27 cung cấp                                                        |
| --------------------------------------------------------- | -------------------------------------------------------------------- |
| Không có tiết đổi tháng, Trực tại chính ngọ **Khai**      | \`DA_XAC_MINH_NGAY_KHAI\`                                            |
| Không có tiết đổi tháng, Trực tại chính ngọ **khác Khai** | \`DA_XAC_MINH_KHONG_KHAI\`                                           |
| **Có tiết chuyển Chi tháng trong ngày**                   | \`CHUA_XAC_MINH\`, ngay cả khi nhãn lúc 12:00 là Khai hoặc khác Khai |
| Ngày/múi giờ sai, hoặc hai cách tính Trực mâu thuẫn       | Throw, không cấp chứng cứ                                            |

Nếu PC27 đã xác minh Khai, kernel vẫn **chỉ lược \`chuNen\`**
cho \`Q11:SECTION_71 破土\`, \`SECTION_72 安葬\`,
\`SECTION_73 啓攢\`; \`coNenGoc\`, \`coKyGoc\`, \`chuKy\`
giữ nguyên theo phạm vi PC27 partial. **Đặc biệt**:
\`亦不註忌遇忌則註\` còn cần oracle Kị độc lập, không
cấp phép xóa mọi Kị trong ngày Khai.

## Kiểm chứng

7 test mới tại \`q10-calendar-evidence.spec.ts\`:

- Duyệt cả tháng 11/2026, kiểm chứng **mỗi ngày** bằng chính
  \`LichCongKhaiController.xemNgay\` (một phép tính lịch);
  có ít nhất một ngày Khai và một ngày không phải Khai.
- Với ngày Khai thực, truyền chứng cứ vào shared Q10 shadow:
  chỉ đổi \`chuNen\` dựa trên các **Q11 synthetic fixture**
  có gắn \`daKhoaNguon\` trong test; không hề khẳng định
  Q11 facts của ngày ấy đã được source oracle sinh ra.
- Lập Xuân 2026: tìm ngày địa phương theo **mốc giao tiết thực**
  cho Việt Nam, Los Angeles và Auckland. Cả ba trả
  \`CHUA_XAC_MINH\`, không suy cả ngày từ lúc giữa ngày.
- Vũ Thủy (trung khí **không đổi Chi tháng**) không tự
  làm chứng cứ UNKNOWN; guard chỉ tác động đến 12 tiết giao tháng.
- Input lịch mâu thuẫn bị từ chối; ngày và timezone sai cũng bị từ chối.

**Chưa làm:** tạo toàn bộ \`DuKienPhoChuQ10[]\` từ thần sát
ngày thực và các ngoại lệ Q10/Q11, hay xuất ngày tốt/xấu
cho API; **không cấp \`DA_TEST_ORACLE\` cho khoản PC27 đầy đủ**.

Xem [cùng adapter lấy Vãng vong PC15 từ Quyển 6](d4-q10-pc15-real-day-evidence.md),
[chứng cứ Nên nguồn Q11 từng rule cho §71/72/73](d4-q11-native-positive-witness.md),
[PC27 partial](d4-q10-pc27-open-day-partial.md),
[context chung](d4-q10-single-context-contract.md),
[Q10 shadow](d4-unified-annotation-shadow.md).
