# D1.5–D1.7 / D5 — Readiness adapter cho ngữ cảnh và kết luận sách

30/11/2026. Đầu vào dựa trên profile đã khóa Hán Q33 論相主 (WYG_032-32b..33a), Việt Tập II tr. in 733–734; hợp đồng kết luận ba trục dựa Q10/Q11. Không thêm nguồn ngoài 36 quyển.

Triển khai trong apps/api/src/date-selection:

1. Kiểm tra role CHU_NHA, NGUOI_MAT, TE_CHU; **mỗi role tối đa một bản ghi**, không tự chọn năm đầu hay gộp hai năm. Long/Sơn/Hướng giữ ba trường; input chỉ chứa khoảng trắng bị từ chối.
2. Mã Q11 phải thuộc 73 đề mục nguồn; ngày dân sự phải tồn tại và nằm trong khoảng tìm kiếm đã khai báo; timezone IANA, profile, năm sinh và khoảng đều được xét trước khi dựng outcome.
3. Bridge danhGiaBoiCanhNgayHiepKy tách thành ba kết quả: LOI_DAU_VAO (không có outcome); THIEU_DAU_VAO (trục chứng minh THIEU_NGU_CANH); BI_CHAN_NGUON (trục chứng minh CHUA_KHOA_NGUON). Hai nhánh hợp lệ đều giữ CHUA_KET_LUAN và CHUA_THE_KET_LUAN.
4. Revision bám SHA256 Hán Q10/Q11 trong corpus manifest; gọi publication gate D1.7 thật trước khi trả, không tự viết oracle.
5. Không ép DOB vào luồng chọn ngày thường; tu tạo yêu cầu năm sinh chủ nhà, an táng yêu cầu năm sinh người mất; giữ thiếu input khác với thiếu phép Q10/Q2/Q3/Q8/Q33–34.

Đây là API-library boundary cho tầng orchestrator ngày sau này, **không mở route** và **không tự xử lý Nên/Kị**. Q10 vẫn 0/31 oracle complete; Q11 raw chứng cứ không làm phép cân. D1/D5 chưa hoàn thành.
