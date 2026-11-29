import { Link } from 'react-router';

import { GioiHanDanhGiaLegacyApi } from '../api/date-selection';
import { DUONG_DAN } from '../routes';

/** All existing per-use/38-activity routes share this warning; no new
 * per-activity UI or fake source-complete verdict. */
export function CanhBaoDanhGiaLegacy({ gioiHan }: { gioiHan?: GioiHanDanhGiaLegacyApi | null }) {
  return (
    <aside className="gioi-han-danh-gia-legacy" aria-label="Giới hạn kiểm chứng Nghi Kị">
      <strong>Đánh giá đang đối chiếu nguồn, chưa phải ngày tốt/xấu theo toàn bộ sách.</strong>
      <p>
        {gioiHan?.moTa ??
          'Nhãn Tốt, Trung bình, Nên tránh và Đại kỵ ở phần này là kết quả từ các quy tắc cũ đang được chuyển sang lõi chung. Chưa đủ chứng cứ Nghi kị và Dụng sự để kết luận ngày được chọn; không có chứng cứ không đồng nghĩa ngày xấu.'}
      </p>
      <p>
        <Link to={DUONG_DAN.LICH}>Xem dữ kiện lịch pháp không cần ngày sinh</Link>
        {' · '}
        <Link to={DUONG_DAN.TRA_CUU}>Tra cứu cấu trúc và nguồn sách</Link>
      </p>
    </aside>
  );
}
