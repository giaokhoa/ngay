import { TrangChu } from './home-page';
import { TrangChonNgayChuyenTiep } from './public-calendar-page';

/** Preserve the existing J1/J2 source-only wrapper, now as one lazily loaded route. */
export function TrangChonNgay() {
  return (
    <TrangChonNgayChuyenTiep>
      <TrangChu />
    </TrangChonNgayChuyenTiep>
  );
}
