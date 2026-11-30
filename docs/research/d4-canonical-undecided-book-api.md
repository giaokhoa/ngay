# D4/D5 — cổng công bố ba trục tại API chứng cứ Q11 theo ngày

**30/11/2026;** chỉ là adapter trong endpoint sẵn có `GET /book/volumes/11/day-source-evidence`, không có route mới hay engine Q11 mới.

- Khi có `maMucNguon` thuộc 73 đề mục, response thêm `ketQuaLuanSachTheoMuc` theo đúng type `KetQuaLuanHiepKy` của D1.6. Không chọn mục thì trường là `null`.
- Một lần duy nhất dùng bundle ngày/factors của nguồn gốc. Adapter ghim `ruleRevision` vào hai SHA256 Hán Q10 và Q11 hiện tại trong manifest; mã việc là ID gốc Q11 (giữ cả 35 mục chưa có vertical).
- Ba trục: `CHUA_KHOA_NGUON`, `CHUA_KET_LUAN`, `CHUA_THE_KET_LUAN`. Lý do là tập blockers Q10/Q11 đã tính **cho đúng ngày và đề mục**; không biến raw Yi/Ji matched thành annotation.
- Trước return, outcome phải qua `kiemTraKetQuaLuanHiepKyTruocCongBo`. Đây là cổng chặn phát hành; kết quả `NEN/KY/KHONG_CHU` vẫn không có oracle nào (Q10 0/31). Q11 §12 source-only và §51 có vertical đều trả chưa kết luận.
- Chứng cứ nguyên văn nằm ở `chiTietMucDaChon`; trường outcome mới không giả claim source references đã đủ. Client hiện có có thể bỏ qua trường mới; các typed client tương lai phải kiểm fail-closed trước khi dùng.

**Chưa đạt D4/D5:** thiếu Q10 full priority/balance/exception, oracle lịch tháng âm/trigam, so sánh Việt–Hán khác nhau, input theo vai trò/sơn, independent day verdict. Không khẳng định hoàn thành chọn ngày.
