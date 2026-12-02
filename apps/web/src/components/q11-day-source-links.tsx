import { Link } from 'react-router';

import { taoDuongDanTraNguonTheoNgay } from '../api/source-deep-links';

/**
 * One Q11 source-day link reused by J2 one-month and paginated 366-day
 * searches. No source match, rank, auspiciousness or eligibility inference.
 */
export function LienKetChungCuQ11DungNgay({
  ngayDanSu,
  maMucNguon,
  muiGio,
}: {
  ngayDanSu: string;
  maMucNguon: string;
  muiGio?: string;
}) {
  return (
    <Link to={taoDuongDanTraNguonTheoNgay(ngayDanSu, maMucNguon, muiGio)}>
      Đọc chứng thư nguồn đúng ngày và mục Q11 này
    </Link>
  );
}
