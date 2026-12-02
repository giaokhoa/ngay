# @ngay/engine — lõi tính thuần (bản thử)

**Đây là mã tính thực thi**, không phải API NestJS, không truy database, không phụ
thuộc React, không đọc bảng kết quả 60 hoa giáp trong runtime. Tham số đầu vào
là Can/Chi đã xác định bởi một **calendar adapter khác**.

## Chạy

```bash
pnpm --filter @ngay/engine test
pnpm --filter @ngay/engine typecheck
pnpm --filter @ngay/engine demo
```

API công khai: `tinhCanChiThang`, `tinhCanChiGio`, `tinhTruc`,
`tinhSinhVuongCanTaiChi`, `tinhViTriNhomThanThang`,
`anThanThangQ4`, `tinhNenTracCat`.

## Đọc sách → công thức → test

| Nguồn thực sự đọc                                                                 | Input → công thức chạy                                                    | Oracle kiểm tra                                 |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------- |
| Q1 Ngũ Thử Độn, bản Việt tập 1 trang in **102–103** (PDF 103–104)                 | Can ngày → Can giờ Tý theo 5 nhóm cặp Can → tiến 1 can cho mỗi Chi giờ    | Năm cặp gốc trong sách, toàn vòng 12 giờ        |
| Q1 Ngũ Hổ Độn, Việt tr. **104** (PDF 105)                                         | Can năm → Can tháng Dần theo 5 nhóm → tiến 1 can mỗi tháng kiến tiếp theo | Năm cặp gốc trong sách và 12 tháng kiến Dần→Sửu |
| Q1 Ngũ hành sinh vượng, Việt tr. **84–87** (PDF 85–88)                            | Trường sinh gốc theo Can, dương thuận/âm nghịch vòng 12 Chi               | 10 điểm Trường sinh, hàng Dần của bảng          |
| Q4 Kiến Trừ 12 thần, Việt tr. **303** (PDF 310), Hán `WYG_004-3b`                 | Chi ngày trừ Chi tháng kiến modulo 12 → 12 Trực                           | Nguyên câu Hán tháng Dần có đủ thứ tự 12 trực   |
| Q4 Nguyệt Yếm/Địa Hỏa, Việt tr. **347** (PDF 354), Hán `WYG_004-47a,49a`          | Tháng Dần khởi Tuất, lùi mỗi tháng một Chi                                | Đồ hình 12 tháng gốc, chỉ lưu ở test            |
| Q4 Yếm Đối/Lục Nghi/Chiêu Diêu, Việt tr. **353** (PDF 360), Hán `WYG_004-50b–51b` | Lấy Chi **xung** với Nguyệt Yếm                                           | Đồ hình 12 tháng gốc, chỉ lưu ở test            |

Q4 xác nhận **Yếm Đối** và **Lục Nghi** chung vị trí nhưng trái
tác động về một số công việc. Do đó engine chỉ tính vị trí, **không** gán
cả nhóm một mức cát/hung.

### Phạm vi chưa làm

- **Chưa tính** thời điểm tiết khí, Sóc, Can/Chi ngày theo ngày dương;
  lịch pháp phải chuyển đúng **múi giờ IANA** và **giao tiết** trước khi
  truyền `chiThang` vào engine.
- Chưa có đầy đủ công thức và bản kiểm tháng–năm–ngày–giờ Quyển 2–9;
  chưa thực hiện 6 cấp cân Q10, Q11 theo việc, Q32 chọn giờ.
- API luôn trả `duocKetLuanNenKi: false`. Không có score hay xếp hạng
  giả từ 5 thần tháng hoặc từ Trực/sinh vượng.
- Đây là thử nghiệm **tách core mới**, chưa được backend cũ import/chạy.
  Không được đánh đồng test của package này với việc ứng dụng toàn sách đã đúng.

**Nguyên tắc tiếp theo:** đọc đầu-cuối từng nhóm Nghĩa lệ Q3–8; mỗi phép
tính có input, gốc khởi, chiều tiến/lùi, ngoại lệ theo ngữ cảnh; để bảng
niên/nguyệt/nhật kiểm độc lập, không biến bảng đó thành thuật toán runtime.

### Hai tình huống demo để nhìn thấy quy luật

Cùng **năm Giáp, tháng kiến Dần**, đổi chi ngày:

- **Giáp Tuất**: vị trí Nguyệt Yếm/Địa Hỏa tại Tuất ⇒ hiện hai tên
  `NGUYET_YEM`, `DIA_HOA`; Trực Thành.
- **Giáp Thìn**: vị trí Yếm Đối/Lục Nghi/Chiêu Diêu tại Thìn (xung với
  Tuất) ⇒ hiện ba tên khác; Trực Mãn.

Cả hai đều chỉ là tọa độ thần sát. Đọc Q4 tr.353 thấy Yếm Đối và Lục
Nghi chung vị trí nhưng một số điều Nên/Kị không giống nhau; không được
áp một nhãn “ngày tốt/xấu” chung. Lệnh `pnpm --filter @ngay/engine demo`
in cả đầu vào và đầu ra của hai trường hợp này.
