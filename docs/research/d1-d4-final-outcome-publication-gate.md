# D1.7/D4 — cổng phát hành kết luận sách, không dùng chứng nhận giả lập

**30/11/2026. Phạm vi:** một kiểm tra fail-closed trước khi **phát hành** kết quả phô chú/tuyển ngày của Hiệp Kỷ, không thêm rule, oracle hay route.

Bài kiểm ba trục `kiemTraKetQuaLuanHiepKy` vốn là **structural validator**: một fixture mô phỏng `DA_KHOA_TRONG_PHAM_VI` có trace và provenance giả định sẽ qua phép kiểm cấu trúc. Đó **không phải** chứng nhận độc lập rằng Q10, Q11 đã đủ phép chọn ngày.

`kiemTraKetQuaLuanHiepKyTruocCongBo` dùng cấu trúc trên rồi kiểm:

- Mã Dụng sự phải thuộc 73 mục nguyên thư Q11 hoặc hồ sơ canonical liên kết có thật; Q36 không được giả danh Q11.
- Kết quả `CHUA_KET_LUAN`/`CHUA_THE_KET_LUAN` có nguồn và cấu trúc đúng được phép công bố **như thông tin chưa kết luận**, không gọi là xấu.
- Kết luận `NEN`, `KY`, `CA_HAI`, `KHONG_CHU` hay quyết định tuyển/loại đều phải có chứng Q10 trong trace, qua chính `thamDinhRuleHiepKy`, không dùng nhãn `DA_KHOA` tự khai.
- Toàn bộ Q10 hiện có **31 khoản nguồn, 0 oracle đầy đủ**, PC23 bị chặn nguồn Hán-only; chưa tồn tại chứng nhận cuối theo **ngày + mục Q11 sau phép cân**. Vì vậy kết luận cuối **không thể đi qua cổng công bố**. Một thay đổi sau này chỉ có thể bỏ chặn khi D4 kernel cung cấp independent oracle và test chống giả.

Đây là một **cổng thư viện** cho adapter canonical tương lai; các API public hiện có vẫn source-only, legacy vẫn mang phạm vi `LEGACY_RULES_NOT_FULL_HIEP_KY_PHO_CHU`. Không nói D1/D4/D5 đã hoàn thành, không thêm nhãn ngày tốt/xấu.
