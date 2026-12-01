# D2.4 Q32 — Kỷ Dậu, Canh Tuất, Tân Hợi, Quý Sửu: 48 ô không đếm trùng Nhâm Tý

**Ngày đọc ảnh gốc:** 01/12/2026, Tập II _Hiệp Kỷ Biện Phương Thư_ **PDF trang 674–675 / trang in 671–672**, bảng `Giáp Thìn (Tiếp theo)` có 5 cột Kỷ Dậu, Canh Tuất, Tân Hợi, Nhâm Tý, Quý Sửu. **Nhâm Tý đã được chứng độc lập 12 giờ**, Hán phiên chép bỏ toàn hàng, nên không tăng coverage cho Nhâm Tý lần thứ hai. PDF Việt SHA-256 `2bd06dc981e8146c7de68243ebcf58d063ed7a9961c66dc66c3d5f173772672c`. Hán pinned `KR3g0051_031.txt` SHA `6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce`, WYG_031-21b..23b.

| Ngày             | 五不遇 Việt và Hán | Hán folio |
| ---------------- | ------------------ | --------- |
| Kỷ Dậu (己酉)    | Sửu, Hợi           | 21b–22a   |
| Canh Tuất (庚戌) | Tý, Tuất           | 22a–22b   |
| Tân Hợi (辛亥)   | Dậu                | 22b–23a   |
| Quý Sửu (癸丑)   | Mùi                | 23a–23b   |

**48 ô Thần giờ Việt** từ trang ảnh được giữ làm expected độc lập. Hán có **41 tên liền**, **3 tên tách chữ bởi bố cục** (Kỷ Dậu–Thân Bạch Hổ `虎...白`; Canh Tuất–Ngọ Thiên Hình `刑...天`; Canh Tuất–Tuất Bạch Hổ `虎...白`), và **4 dị biệt không thể coi là trùng Hán–Việt**:

- **Tân Hợi–Tuất:** Việt Kim Quỹ, Hán `戌時(天刑/)` (Thiên Hình), trạng thái `HAN_KHAC_KIM_QUY_GHI_THIEN_HINH`.
- **Tân Hợi–Hợi:** Việt Bảo Quang, Hán `亥時(日禄/朱雀)` (Chu Tước), trạng thái `HAN_KHAC_BAO_QUANG_GHI_CHU_TUOC`.
- **Quý Sửu–Ngọ:** Việt Thiên Lao, Hán chỉ `午時(日害/)`, trạng thái `HAN_THIEU_THIEN_LAO`.
- **Quý Sửu–Mùi:** Việt Huyền Vũ, Hán `未時(五不遇/) (日破/) (羅武/)`, không ghi `元武`/`玄武`; trạng thái `HAN_GHI_LA_VU_KHAC_HUYEN_VU`, **chưa được sửa thành** một tên Hán hợp chuẩn.

Cả hai bản có **6 dấu Ngũ Bất Ngộ** trong bốn ngày mới. Giữ hai khả năng nguồn khác nhau, không tự đoán bản đúng, không dùng các chữ Hán để tự sửa nhãn giờ Việt trong engine. Ledger `q32-hours-46-50-source.ts`, 4 bài kiểm thử Hán từng ô, nguồn Việt/runtime và fail-closed cùng source bootstrap + build fingerprint; `duocPhepKetLuanGio=false` và `duocPhepKetLuanNgay=false` cho toàn bộ.

**Lũy kế sau bước này: 50/60 hàng duy nhất, 600/720 ô phạm vi hẹp**; Hán archive đã được đọc theo batch cho 48 hàng, hai hàng Việt Kỷ Hợi/Nhâm Tý đã chứng riêng (trong đó Hán khuyết Nhâm Tý). Không chứng đủ mọi nhãn Lộc/Mã/Hình/Không, không được chọn ngày/giờ. **Q10 0/31 full-day oracle; D2.4/D4 PARTIAL.**
