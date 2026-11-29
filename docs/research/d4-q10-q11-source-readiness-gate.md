# D4 — Một cổng **chứng nhận đủ nguồn** trước phép Phô chú Q10 / tuyển ngày Q11

**Trạng thái: SHADOW / FAIL-CLOSED.** Không phát ngày tốt/xấu, không cấp phép dùng một witness gốc Q11 làm `DuKienPhoChuQ10`. Đây là bước nối lõi thực sự theo [ADR 0013](../decisions/0013-book-led-core-flows.md) và [ADR 0014](../decisions/0014-product-first-complete-system.md), không phải thêm evaluator cho 73 việc.

## Điều kiện căn bản từ sách

- Hán Q11 `用事`: `鋪註萬年書則以事為經以神為緯選擇吉日時則以神為目以事為綱`; tra ngày→việc và việc→ngày là hai cách chiếu **một quan hệ nguồn**. Một mệnh đề Nên/Kị theo yếu tố chỉ là chứng cứ ban đầu.
- Hán Q10 `鋪註條例` WYG_010-73b..77a, Việt Tập I trang in 835–837: phân biệt điều kiện nguồn, cát thắng hung, cân bằng, ghi/không ghi, liên thông việc và các khoản chuyên Kị. **Chưa có oracle date/context chứng nhận toàn 31 khoản**; khoản 23 còn [sai khác Hán–Việt](d1-q10-pc23-vietnamese-omission.md).
- Quyển 11 có 73 đề mục Hán; 38 mới có crosswalk code, 35 chưa. Đã kiểm kê 624 rule trong code có tham chiếu Q11, nhưng có source refs và phương pháp đọc không có nghĩa đã phiên dịch/đối chiếu **đủ mọi mệnh đề** của một section.

## Một gate source-readiness, hai luồng cùng sử dụng

`lapCongNguonKetLuanQ10Q11(bundle, audit)` nhận đúng **một** `lapBoChungCuNguonQ10Q11TheoNgay` đã qua kiểm nhất quán lịch + factor và **một** `kiemKeRuleNguonQ11` cho cả khoảng 1–31 ngày, không gọi lại lịch/phương pháp factor theo việc. Trả **73 bản ghi theo đúng thứ tự sách**, và cổng chung 31 Q10 khoản.

- Mỗi section ghi số raw Nên/Kị **đang match**, số rule _đã lập trình_ có nguồn gốc Q11/phương pháp đọc, IDs không thuộc nguyên bản và IDs còn thiếu phương pháp. **Không** coi số rule code là số mệnh đề toàn sách.
- `lyDoChan` chỉ rõ: chưa crosswalk, chưa khóa đủ Q11, còn rule ngoài Q11, còn phương pháp chưa đọc, Q10 chưa có đầy đủ cân/ngoại lệ, hoặc ngày giao tiết đổi Chi tháng không đủ kết luận cả ngày.
- `soKhoanQ10ChuaCoOracleDayDu` lấy trực tiếp **registry 31 khoản**, phải có `DA_TEST_ORACLE` cùng test độc lập cho từng khoản mới giảm; `maKhoanQ10BiChanNguon` báo **trở ngại toàn cục** (hiện PC23). Không suy PC23 áp vào tất cả 73 việc.
- `daKhoaToanBoMucQ11` từ witness hiện phải **false**: nếu ai sửa thành true hoặc đảo/mất section, thay ngày âm/Thổ vượng, tự chèn source ref không verified hoặc sửa tách bảng maMucCoNen/CoKy → **throw**, tuyệt đối không thăng cấp.
- Kết quả chỉ có `duocPhepPhoChu:false`, `duocKetLuanNgay:false`, `trangThai:CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH`. **Không có nhánh true, không có xếp hạng/ngày được chọn**. Muốn mở nhánh đó phải có milestone khác khóa corpus đầy đủ theo Q10/Q11 và oracle ngày/ngữ cảnh độc lập.

Trong `traChungCuHaiChieuQ11`, ngày→việc có `congNguonMucCoChungCu` (theo đúng những mục raw đang có witness). Việc→ngày có `congNguonTheoNgay` cho **cả 30/31 ngày**, kể cả ngày không match. Khi cùng mục match ở hai hướng, hai phía giữ **cùng object gate** tham chiếu, đồng bộ lý do. Không thêm API, không sửa production `calendar`/`date-selection` và không hiện metadata shadow cho người dùng như ngày tốt.

## Bằng chứng kiểm thử

8 tests `q10-q11-readiness-gate.spec.ts`: ngày thật Q10/73 Q11, global 31 clause oracle gap và PC23, §72 An táng có witness nhưng chưa kết luận, §12 Tuyên chính sự chưa có crosswalk, §33 Tắm gội chưa đủ Phục/Xã (ADR 0015), §19 có rule bổ sung Q10 không mạo danh Q11, chặn forged source-complete/ngày nguồn/section order/raw list, Lập Xuân 3 múi giờ, và hai chiều 30 ngày **30 lần factor** dùng chung cùng gate object. 9 tests tra nguồn Q11 cũ tiếp tục đạt.

Đây là rào kiểm chứng **chưa đủ**, không tuyên bố đã giải xong phép luận. Đường tiếp: hoàn thiện mệnh đề Q11 từ sách, full Q10 clause precedence/exception và oracle độc lập, sau đó mới bật code production dùng cùng gate.

**Tiến độ nguồn trọn mục:** [§17 入學 đã có chứng nhận đầy đủ hai mệnh đề nguồn Q11 song bản Việt/Hán](d4-q11-full-source-section-17.md). Ở ngày Trực ổn định, cổng bỏ lý do **thiếu mệnh đề nguồn Q11 riêng §17**, nhưng vẫn bắt buộc lý do **Q10 chưa đủ cân/ngoại lệ** và không cấp phán quyết. Ngày giao tiết không có chứng nhận đủ cả ngày.

**Mở rộng chứng nhận đủ Q11:** [§17 + §59 + §64, ba loại điều kiện Trực/Q5/Q6](d4-q11-full-source-mixed-59-64.md). Cổng chỉ bỏ nguyên do _thiếu mệnh đề gốc Q11_ trên ngày có mọi yếu tố TRUE/FALSE đã kiểm; luôn giữ Q10 chưa có phép cân và ngoại lệ.

**Đã kiểm cú pháp không Nên:** [§37 療目](d4-q11-negative-only-section-37.md) giữ nguyên lý do Q11_NGUON_KHONG_CO_DONG_NEN_RIENG_XEM_LOI_KET ngay cả khi chứng nhận đủ toàn nguyên văn Q11; đồng thời luôn chặn Q10. Không suy Nên từ việc Kị không khớp.

**§38 針刺 chưa có vertical:** [mục gốc riêng không có Nên, Kị 血支/血忌](d4-q11-unmapped-source-only-section-38.md). Huyết Kị có tên nguyên thư nhưng chưa đủ oracle ngày, cổng ghi Q11_SECTION_38_HUYET_KI_CHUA_CO_ORACLE_NGAY và giữ cả nguồn Q11/Q10 chưa kết luận. Không lấy việc Huyết Chi không khớp làm vắng tất cả Kị.

**Liên thông ngày Can/Chi Q10 PC09/PC11:** [tài liệu nguồn ngày/phạm vi](d4-q10-pc09-pc11-source-day-scope.md) ghi rõ TRUE chỉ là khớp Chi Tỵ/Can Đinh và đúng việc con; luôn duocPhepBoChuNen=false, duocKetLuanNgay=false khi cân Q10 chưa có full-day oracle.
