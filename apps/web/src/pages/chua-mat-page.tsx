import { TrangXemNgay } from '../components/activity-date-page';

export function TrangChuaMat() {
  return (
    <TrangXemNgay
      tieuDe="Chữa mắt"
      nhanNguon="療目"
      moTa="Đối chiếu mục Chữa mắt trong Q11: chỉ Kị Bế nhật, không có Nên riêng. Q10 cho phép giải Kị theo tháng và Đức/Hợp/Xá/Nguyện; các ngày chư sự giai kị vẫn hiệu lực. Không dùng kết quả lịch thư để trì hoãn việc khám hay điều trị cần thiết."
      congViec="CHUA_MAT"
      nhanNguoi={['Người thực hiện']}
    />
  );
}
