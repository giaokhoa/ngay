import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';

import { TraChungCuTheoViecTrongKhoang } from './activity-source-range';
import { TrangChonNgayChuyenTiep } from '../pages/public-calendar-page';
import { TrangChonNgay } from '../pages/chon-ngay-page';

describe('D5 shared source-only J1↔J2 entry, no legacy ranking in public J2', () => {
  it('renders one bounded 73-Q11 catalog activity/date form with DOB-free disclosure', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/chon-ngay']}>
        <TraChungCuTheoViecTrongKhoang />
      </MemoryRouter>,
    );
    expect(html).toContain('Tra chứng cứ một việc trong khoảng ngày');
    expect(html).toContain('Quyển 11');
    expect(html).toContain('Tối đa 31 ngày trong cùng một tháng');
    expect(html).toContain('Tra nhiều tháng');
    expect(html).toContain('tối đa 366 ngày');
    expect(html).toContain('Không cần ngày sinh');
    expect(html).toContain('Đây không phải danh sách ngày tốt');
    expect(html).toContain('disabled=""');
    expect(html).not.toContain('ngày đề xuất');
    expect(html).not.toContain('Ngày tốt nhất');
  });
  it('opens the multi-month source mode from a cross-month deep link, never a good-day list', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter
        initialEntries={[
          '/chon-ngay?maMucNguon=Q11%3ASECTION_51&tuNgay=2028-02-28&denNgay=2028-03-02',
        ]}
      >
        <TraChungCuTheoViecTrongKhoang />
      </MemoryRouter>,
    );
    expect(html).toContain('type="checkbox" checked=""');
    expect(html).toContain('Tối đa 366 ngày liên tục');
    expect(html).toContain('Không cần ngày sinh');
    expect(html).not.toContain('Ngày tốt nhất');
  });

  it('explicit source-only deep link preserves the multi-month mode even inside one month', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter
        initialEntries={['/chon-ngay?traNhieuThang=1&tuNgay=2026-12-01&denNgay=2026-12-02']}
      >
        <TraChungCuTheoViecTrongKhoang />
      </MemoryRouter>,
    );
    expect(html).toContain('type="checkbox" checked=""');
    expect(html).toContain('Tối đa 366 ngày liên tục');
  });

  it('public /chon-ngay does not request DOB or render a legacy ranking engine', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/chon-ngay']}>
        <TrangChonNgay />
      </MemoryRouter>,
    );
    expect(html).toContain('Xem lịch');
    expect(html).toContain('Tra cứu');
    expect(html).toContain('Tra chứng cứ một việc trong khoảng ngày');
    expect(html).toContain('Chưa có đủ oracle Q10');
    expect(html).toContain('Không cần ngày sinh');
    expect(html).not.toContain('Ngày sinh của bạn');
    expect(html).not.toContain('Danh sách legacy cũ');
    expect(html).not.toContain('ngày nên chọn:');
  });

  it('shared source-only shell retains navigation without an embedded legacy page', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/chon-ngay']}>
        <TrangChonNgayChuyenTiep />
      </MemoryRouter>,
    );
    expect(html).toContain('Tra chứng cứ một việc trong khoảng ngày');
    expect(html).not.toContain('Ngày sinh của bạn');
  });
});
