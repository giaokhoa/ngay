# D4 — Hợp nhất chứng cứ phô chú Q10 thành một ngữ cảnh có kiểu

**Trạng thái:** cấu trúc shared shadow kernel; không bật kết luận ngày ở runtime.

## Vấn đề đã khắc phục

Các bước PC07/10, PC15, PC16 và PC27 trước đây dần đưa
vào `thuKernelPhoChuQ10Shadow` một tham số theo từng điều
khoản. Cách đó dẫn đến hợp đồng dài năm đối số và mời gọi
thêm một nhánh API/lớp evaluator cho mỗi phép. Trái với
Q10/Q11: có một lần xét Dụng sự, cân/ưu tiên và chuỗi
phô chú theo điều kiện/ngoại lệ từ sách.

**Đã đổi thành một hàm duy nhất:**

```ts
thuKernelPhoChuQ10Shadow(dungSuTheoNguon, {
  nguCan: [{ maKhoan: 'Q10:PHO_CHU_07', daKhoaNguCan: true }],
  doiNhan: [{ maKhoan: 'Q10:PHO_CHU_15', daKhoaVangVong: true }],
  nguyetYemPC16: {
    maKhoan: 'Q10:PHO_CHU_16',
    tinhTrang: 'CHUA_XAC_MINH',
  },
  ngayKhaiPC27: {
    maKhoan: 'Q10:PHO_CHU_27',
    tinhTrang: 'CHUA_XAC_MINH',
  },
  tuKyTuCungPC28: {
    maKhoan: 'Q10:PHO_CHU_28',
    tinhTrang: 'CHUA_XAC_MINH',
  },
});
```

`NguCanPhoChuQ10` hiện có **năm trường tùy chọn có kiểu**; PC28 bổ sung chứng cứ tổ hợp vào chính ngữ cảnh chung, không phải tham số vị trí mới.
Không có trường nghĩa là **không kích hoạt** khoản cần
chứng cứ đó; không mặc định rằng ngày không phạm.
`CHUA_XAC_MINH` khác `DA_XAC_MINH_KHONG_PHAM`/không
phải ngày Khai. Lớp factor/date phải có oracle độc lập
mới được cung cấp chứng cứ verified cho engine.

## Biện pháp giữ đúng hành vi

- Migrate **toàn bộ lời gọi hiện có** trong tests từ
  danh sách positional arguments sang object context,
  không thêm API kết luận mới hoặc đổi các luật Q10.
- Kiểm thử `q10-context-contract.spec.ts` xác minh
  **một** context đủ mang PC07, PC15, PC16, PC27 trong
  cùng lượt phô chú; input và context không bị mutate.
- Không truyền context: kết quả không có trace giả
  cho các trigger ngày chưa được xác minh.
- Các `vetNenKy`, `vetLienThong`,
  `vetLienThongMucNguon`, `vetNguCanPC16`,
  `vetKhaiNhatPC27`, `vetPC28` và `vetDoiNhanNen` tiếp tục
  phân biệt namespace/chứng cứ, không trả `ngayTot`.

Đây là **refactor contract cho D4 shadow**; chưa chứng minh
đúng ngày thực tế hoặc thay nguồn Q10–Q11. Mọi khoản còn
thiếu—PC08/09/11, phạm vi đầy đủ PC14/18/21/23/26/29–31, nửa phần Kị PC27/28—
giữ nguyên cổng chặn.

Xem [Nguyệt yếm Q4 ngày thực cho PC16](d4-q10-pc16-real-day-evidence.md),
[Vãng vong Q6 ngày thực cho PC15](d4-q10-pc15-real-day-evidence.md),
[nguồn thực tế ngày Khai PC27](d4-q10-pc27-real-day-evidence.md),
[Q10 unified shadow](d4-unified-annotation-shadow.md),
[Q10 Nguyệt yếm PC16](d4-q10-pc16-nguyet-yem.md),
[Q10 ngày Khai PC27](d4-q10-pc27-open-day-partial.md).
