# D1.7 — Dấu vết phiên bản build của một kho nguồn Hiệp Kỷ

Ngày 30/11/2026. Roadmap D1.7 yêu cầu **registry duy nhất** có revision build có thể tái hiện và kiểm tra. `ruleRevision` của các truy vấn Q10/Q11 ngày hiện chỉ là `Q10:<SHA Hán>;Q11:<SHA Hán>`, giúp xác nhận hai bản nguồn nhưng **không phản ánh thay đổi trong toàn bộ dữ liệu rule đã viết**. Không được coi nó là revision cho cả 36 quyển, cũng không được tự viết thêm SHA để giả đã có oracle ngày.

## Đã có một revision nội dung SOURCE riêng biệt

Hàm `taoPhienBanKhoNguonHiepKy` ở `apps/api/src/sources/hiep-ky-source-build-revision.ts` tạo:

- `HIEP_KY_SOURCE_REGISTRY_V1:<SHA256>` tính từ **JSON canonical, xác định ổn định**: 2 bản Việt có SHA upload, 36 bản Hán đã ghim, đủ 31 khoản chữ Q10 + status từng khoản, 73 mục Q11, 60 cặp Q33 có chữ Hán/Việt và bốn mệnh đề tiền bảng, 27 heading Q36 và một claim bác bỏ đã khóa, cùng **8 mệnh đề tu tạo và 8 mệnh đề ba loại tu phương Q33 có nguồn song ngữ** và **38 mảng rule di sản hiện có** theo danh mục (gồm điều kiện, tác động và tham chiếu).
- Validator cấu trúc 38 nghiệp vụ, 60 cặp Q33, bốn mệnh đề trước bảng, tám mệnh đề tu tạo, tám mệnh đề tu phương và các số mốc **fail closed trước khi cấp phiên bản**, không cấp revision hợp lệ cho nguồn bị giả/tập sai/mã quy tắc trùng hoặc thiếu mảng.
- Các trường kiểm kê `soQuyen=36,soKhoanQ10=31,soMucQ11=73,soCapTuongChuQ33=60,soMenhDeTruocBangQ33=4,soMenhDeTuTaoQ33=8,soMenhDeTuPhuongQ33=8,soVerticalDiSan=38,duocPhepKetLuanNgay=false` giữ **số liệu nguồn** tách khỏi oracle.

**Phạm vi revision:** SHA nội dung dữ liệu có thể serial hóa và rule arrays; không bao gồm tất cả hàm tính factor, thuật toán lịch thiên văn, nguyên bộ Q10 conflict resolver hay toàn bộ source scan. **Không phải chữ ký bảo mật, không phải oracle D4** và không thay `ruleRevision` cho outcome Q10/Q11 đang triển khai. Tên `sourceRegistryRevision` ngăn người dùng nhầm hai thứ.

**Bổ sung D2.2 (30/11/2026):** Source build fingerprint gồm cả bảng 22 chứng danh thần sát Quyển 4 theo Kiến trừ, với nguyên văn Hán WYG_004-1a/1b/2a, tên/tháng/vị trí và trang Việt. Có kiểm toán \`soThanTheoTrucQ4=22\` ở revision và fail-closed trước Nest boot. [Chi tiết matrix nguồn Q4](d2-q4-22-original-han-officer-position-matrix.md). Đây không phải phép cân Nên/Kị. Bổ sung khóa ngoại lệ Thiên Cẩu \`申月戌日\` ([nguồn Hán Q4](d2-q4-thien-cau-shen-xu-exception.md)) vào SHA build, không chứng minh Q10 ngày.

**D2.2 Q4 (30/11/2026):** Dấu vết build nay bao gồm độc lập cả **5 nguyên vị trí sao tháng** theo 12 Chi tháng Việt–Hán; đặc biệt không đồng nhất Yếm Đối và Lục Nghi khi trùng vị trí nhưng nguồn gốc nói tác động ngược nhau. [Nguồn và bảng 12 tháng](d2-q4-five-month-groups-original-source.md). Không phát hành phép chọn ngày.

**D2.2/D4 Bất Tương source (30/11/2026):** fingerprint còn giữ **12 tháng Hán 150 cặp, Việt 152**, một chữ sai khác \`癸己/癸巳\`, hai ô chỉ có Việt và ngoại lệ tháng sáu Mậu Ngọ không dùng. Cổng nguồn bootstrap kiểm rõ những chênh lệch này, **không giả mạo “đã xác minh hai bản”** ở Q11 §27. [Chứng cứ và test](d2-q4-bat-tuong-full-han-viet-12month-discrepancies.md).

**D2.4 Q32 (01/12/2026):** fingerprint bao gồm **hai hàng Kỷ Hợi/Nhâm Tý** đã đọc trực tiếp trong Việt Tập II, có **24 ô chứng Thần giờ/Ngũ Bất Ngộ**, với hai discrepancy transcript Hán đúng revision \`KR3g0051_031.txt\`. Đếm \`soDongGioQ32DaKhoaNguon=2\`, \`soOGioQ32DaKhoaNguon=24\`, không claim đủ 60×12 hay một giấy phép chọn giờ. [Sổ chứng](d2-q32-two-source-hour-rows.md).

**D2.4 Q32 5 hàng đầu (01/12/2026):** [Thêm 5×12 bảng Thần giờ được đọc từ Việt Tập II và Hán WYG_031-2a..4a](d2-q32-first-five-hour-rows-bilingual-audit.md). Fingerprint giữ 7 hàng/84 ô tính cả Kỷ Hợi/Nhâm Tý trước đó; 5 hàng đầu được rà cả hai transcript nhưng **1 ô Bính Dần/Tuất thiếu `司命` Hán**, do đó không quảng cáo 60/60 đã có chứng song ngữ. `soDongGioQ32DaKhoaNguon=7`, `soOGioQ32DaKhoaNguon=84`, `soDongGioQ32DaRaSoatHaiBan=5`, `soOQ32Dau5ChiCoVietHanThieuThan=1`; cờ oracle ngày/giờ vẫn false.

**D2.4 Q32 5 hàng kế tiếp (01/12/2026):** [Kỷ Tị–Quý Dậu, thêm 60 ô từ Việt Tập II và Hán WYG_031-4a..6a](d2-q32-next-five-hour-rows-source.md). Fingerprint gồm 12/60 hàng và 144/720 ô hẹp; 10 hàng đầu đã rà hai bản, 2 ô chênh chữ/mất Thần giờ Hán (Bính Dần/Tuất, Canh Ngọ/Dậu). Đếm **soDongGioQ32DaKhoaNguon=12**, **soOGioQ32DaKhoaNguon=144**, **soDongGioQ32DaRaSoatHaiBan=10**, **soOQ32Tiep5KhacChuThanHan=1**; quyền luận ngày/giờ vẫn false.

**D2.4 Q32 hàng 11–15 (01/12/2026):** fingerprint đã thêm [Giáp Tuất–Mậu Dần, 60 ô giờ từ Việt Tập II in657–658 và Hán WYG_031-6a..8b](d2-q32-hours-11-15-source.md) có **một sai khác `旬陳`/Câu Trận** và ba ô tách chữ Hán. Đếm **soDongGioQ32DaKhoaNguon=17**, **soOGioQ32DaKhoaNguon=204**, **soDongGioQ32DaRaSoatHaiBan=15**, **soOQ32Ngay11Den15KhacChuThanHan=1**. Không sửa runtime hoặc mở quyền phán giờ.

**D2.4 Q32 hàng 16–20 (01/12/2026):** [Kỷ Mão–Quý Mùi Tập II in659–660/PDF662–663 và Hán WYG_031-8b..10b](d2-q32-hours-16-20-source.md) được thêm vào fingerprint nguồn với **54/5/1** Hán theo từng ô. `soDongGioQ32DaKhoaNguon=22`, `soOGioQ32DaKhoaNguon=264`, `soDongGioQ32DaRaSoatHaiBan=20`, `soOQ32Ngay16Den20HanThieuBaoQuang=1`. **Không phát hành giờ Nên hoặc ngày Nên.**

**D2.2/D4 Q5 母倉 (01/12/2026):** source revision bao gồm đúng chứng bản [“Sau Thổ vượng” / \`土王後\`](d2-q5-mau-thuong-after-earth-day-boundary.md), bốn tập Chi mùa và Tị/Ngọ; \`soNguonMauThuongQ5CoRanhNgayBiChan=1\`, \`soOracleNgayMauThuongQ5=0\`. Cổng startup kiểm chữ/nguồn/policy, **không** sửa factor legacy hoặc mở nguồn Q11.

## Sử dụng trong reader

`GET /book/volumes/33/source-evidence` kèm `phienBanKhoNguon` ở mỗi response. Client Q33 chỉ hiển thị **đuôi 16 ký tự** để người đọc nhận diện bản code đang được phục vụ; việc **chống sửa 60 cặp** vẫn dựa vào **đối chiếu WebCrypto của SHA256 bảng Việt pinned**, không tin một mã revision do server tự khai. Frontend không lấy revision này làm quyền cho phép chấm điểm ngày.

Kiểm thử độc lập bao gồm hai lần tạo revision ổn định, thay đổi content rule tuy cùng dữ liệu Q10/Q11 pinned phải thay SHA, nguồn giả/khác tập phải từ chối, và API/frontend vẫn không thể tự mở Nên/Kị. Focused unit/HTTP/web tests, TypeScript và lint đều đã đạt. GitHub CI còn tắt theo yêu cầu người dùng; chưa nghiệm thu D1.7 hay D4/D5.

**Q32 21–25 / 01-12-2026:** Fingerprint/boot source gate nhận thêm `NAM_DONG_21_25_Q32` (5 hàng/60 ô hẹp, Việt Tập II PDF664–665/in661–662; Hán WYG_031-10b..13a). Tổng **27 hàng/324 ô**, 25 hàng đầu Hán Việt đối chiếu. Hai ô Hán tách bố cục không được xem là đồng chữ liền; không mở full-day/day-hour verdict.

**Q32 Kỷ Sửu–Quý Tị (01/12/2026):** Source fingerprint và bootstrap nhận `NAM_DONG_26_30_Q32`, khóa 60 chứng ô Việt PDF666–667/in663–664/Hán WYG_031-13a..15b. Thêm 7 五不, 3 Hán tách bố cục. Tổng **32/60 hàng, 384/720 ô hẹp, 30 hàng đầu đối chiếu song ngữ**, không suy full oracle hoặc giờ tốt.

**Q32 ngày 31–35 (01/12/2026):** Registry build fingerprint và Nest startup thêm ledger `NAM_DONG_31_35_Q32` (Việt PDF668–669/in665–666, Hán 15a..17a). Đủ 60 ô hẹp, 5 五不, 4 Hán split, 1 thiếu Bảo Quang. Tổng **37/60 hàng, 444/720 ô**; không suy full-hour/civil-day oracle.

**Q32 37–40 / 01-12-2026:** Fingerprint/boot nhận thêm 48 ô `NAM_DONG_37_40_Q32` (4 ngày không trùng Kỷ Hợi đã tồn tại), Việt PDF670–671/in667–668, Hán 17b..19b: 5 五不, 3 split. Tổng duy nhất **41 hàng/492 ô phạm vi hẹp**. Không tăng full-day Q10 oracle hoặc ngày/giờ được phép kết luận.

**Q32 41–45 / 01-12-2026:** Source fingerprint/boot nhận `NAM_DONG_41_45_Q32`, 60 ô Việt PDF672–673/in669–670, Hán 19b..21b, 5 五不 và 1 chữ Hán tách. Lũy kế **46 hàng duy nhất/552 ô hẹp**, không kết luận ngày/giờ.

**Q32 ngày 46–50, trừ Nhâm Tý (01/12/2026):** registry/boot giữ 48 ô duy nhất của 4 hàng Việt PDF674–675/in671–672; Hán WYG_031-21b..23b có 41 tên liền, 3 split, 4 tên khác/thiếu; 6 五不. Tổng **50/60 hàng, 600/720 ô hẹp**, không cấp giờ tốt/ngày tốt.

**Q32 Giáp Dần–Mậu Ngọ (01/12/2026):** fingerprint và Nest boot nhận ledger `NAM_DONG_51_55_Q32`, 60 ô Thần giờ Việt Tập II PDF676–677/in673–674, Hán WYG_031-23b..25b có 57 tên liền, 2 tách, một 王堂 khác 玉堂; 5 五不. Tổng **55/60 hàng duy nhất, 660/720 ô hẹp**; không ngày/giờ tốt.

**Q32 56–60, hoàn tất phạm vi hẹp (01/12/2026):** Fingerprint và Nest source gate dùng chung `NAM_DONG_56_60_Q32`, khóa 60 ô Thần giờ/7 五不 Việt PDF678–679/in675–676 và Hán WYG_031-25b..28a (53 Hán liền/6 tách/1 thiếu). Đủ **60/60 ngày duy nhất và 720/720 ô giờ phạm vi hẹp**, không phải 720 full-hour oracle, không thêm động cơ hay phát good-hour/day.
