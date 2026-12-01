import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import type {
  NgayTrongThangApi,
  NgayTongQuanApi,
  KetQuaTongQuanThangApi,
  XepLoaiNgayApi,
} from './date-selection';
import { GIOI_HAN_NHAN_NGAY_LEGACY, nhanDauHieuNgayLegacy } from './legacy-date-indication';
import { NgayCard } from '../components/activity-date-page';
import { LichTongQuan } from '../pages/home-page';

const statuses: readonly XepLoaiNgayApi[] = [
  'TOT',
  'TRUNG_BINH',
  'NEN_TRANH',
  'DAI_KY',
  'XUNG_TUOI',
];
const date = {
  ngayDanSu: '2026-12-01',
  canChiNgay: { can: 'GIAP', chi: 'TY' },
  truc: 'KHAI',
  thanHoangHac: { ma: 'THANH_LONG', loai: 'HOANG_DAO', ten: 'Thanh Long' },
  xungTuoi: [],
  thongKe: { TOT: 1, TRUNG_BINH: 1, NEN_TRANH: 1, DAI_KY: 1, XUNG_TUOI: 1 },
  theoCongViec: { CUOI_HOI: { xepLoai: 'TOT' } },
};

describe('D6 legacy date UX: raw internal labels are NOT book selection verdicts', () => {
  it('neutral-label map covers exactly all five legacy categories; one unified source for both pages', () => {
    expect(statuses.map(nhanDauHieuNgayLegacy)).toEqual([
      'Có dấu hiệu thuận',
      'Chưa rõ',
      'Có dấu hiệu cần tránh',
      'Có dấu hiệu cản trở',
      'Có dấu hiệu xung tuổi',
    ]);
    expect(GIOI_HAN_NHAN_NGAY_LEGACY).toContain('chưa thể kết luận ngày tốt/xấu');
    for (const label of statuses.map(nhanDauHieuNgayLegacy)) {
      expect(['Tốt', 'Đại kỵ', 'Nên tránh', 'Trung bình']).not.toContain(label);
    }
  });

  it('shared activity month day cards do not color-code or recommend days, even if API says TOT', () => {
    for (const xepLoai of statuses) {
      const html = renderToStaticMarkup(
        <NgayCard
          ngay={{ ...date, xepLoai } as unknown as NgayTrongThangApi}
          nhanNguoi={[]}
          dangChon={false}
          onChon={() => {}}
        />,
      );
      expect(html).toContain('ngay-legacy');
      expect(html).toContain(nhanDauHieuNgayLegacy(xepLoai));
      expect(html).not.toContain('ngay-tot');
      expect(html).not.toContain('ngay-dai-ky');
      expect(html).not.toContain('>Tốt<');
      expect(html).not.toContain('>Đại kỵ<');
    }
  });

  it('birth-date overview uses neutral calendar classes for both filtered and whole-month legacy data', () => {
    const overview = { nam: 2026, thang: 12, ngay: [date] } as unknown as KetQuaTongQuanThangApi;
    const filtered = renderToStaticMarkup(
      <LichTongQuan ketQua={overview} boLoc="CUOI_HOI" ngayDangXem={null} onChonNgay={() => {}} />,
    );
    expect(filtered).toContain('tong-quan-legacy');
    expect(filtered).toContain('nhan-legacy');
    expect(filtered).toContain('Có dấu hiệu thuận');
    expect(filtered).not.toContain('tong-quan-tot');
    expect(filtered).not.toContain('>Tốt<');
    const whole = renderToStaticMarkup(
      <LichTongQuan ketQua={overview} boLoc="TAT_CA" ngayDangXem={null} onChonNgay={() => {}} />,
    );
    expect(whole).toContain('dấu thuận');
    expect(whole).not.toContain(' tốt');
  });
});
