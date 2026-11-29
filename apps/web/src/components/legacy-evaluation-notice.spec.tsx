import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';

import { GioiHanDanhGiaLegacyApi } from '../api/date-selection';
import { TrangChu } from '../pages/home-page';
import { TrangXemNgay } from './activity-date-page';
import { CanhBaoDanhGiaLegacy } from './legacy-evaluation-notice';

const gioiHan: GioiHanDanhGiaLegacyApi = {
  phamVi: 'LEGACY_RULES_NOT_FULL_HIEP_KY_PHO_CHU',
  trangThaiKetLuanSach: 'CHUA_DU_CHUNG_CU_Q10_Q11',
  hoanTatPhoChuQ10: false,
  hoanTatDungSuQ11: false,
  coDuCoSoDeChonNgay: false,
  moTa: 'Dữ liệu cũ đang đối chiếu, chưa phải kết luận ngày chọn theo sách.',
};

describe('D5: boundary for legacy activity-based assessments', () => {
  it('one shared warning uses response metadata and links to neutral calendar/book research', () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter>
        <CanhBaoDanhGiaLegacy gioiHan={gioiHan} />
      </MemoryRouter>,
    );
    expect(markup).toContain('Giới hạn kiểm chứng Nghi Kị');
    expect(markup).toContain(gioiHan.moTa);
    expect(markup).toContain('chưa phải ngày tốt/xấu theo toàn bộ sách');
    expect(markup).toContain('href="/lich"');
    expect(markup).toContain('href="/tra-cuu"');
    expect(markup).not.toContain('Q11:SECTION_');
  });

  it('all shared Q11 activity pages show source limitations even before date input', () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/tam-goi']}>
        <TrangXemNgay
          tieuDe="Tắm gội"
          nhanNguon="Q11"
          moTa="Kiểm tra mệnh đề gốc"
          congViec="TAM_GOI"
          nhanNguoi={[]}
        />
      </MemoryRouter>,
    );
    expect(markup).toContain('Tắm gội');
    expect(markup).toContain('Giới hạn kiểm chứng Nghi Kị');
    expect(markup).toContain('Nhãn Tốt, Trung bình, Nên tránh');
    expect(markup).toContain('không có chứng cứ không đồng nghĩa ngày xấu');
  });

  it('legacy month overview also shows the warning; public calendar is a separate route', () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/chon-ngay']}>
        <TrangChu />
      </MemoryRouter>,
    );
    expect(markup).toContain('Giới hạn kiểm chứng Nghi Kị');
    expect(markup).toContain('chưa phải ngày tốt/xấu theo toàn bộ sách');
    expect(markup).toContain('href="/lich"');
    expect(markup).toContain('href="/tra-cuu"');
  });
});
