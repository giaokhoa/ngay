import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';

import {
  taoDuongDanNguyenVanQ11,
  taoDuongDanTraNguonTheoNgay,
  taoDuongDanTraNguonTheoViecTrongNgay,
} from '../api/source-deep-links';
import { TraChungCuTheoViecTrongKhoang } from './activity-source-range';
import { LienKetNguonNgayTroVeLichVaViec } from './q11-day-source-explorer';
import { LienKetChungCuQ11DungNgay } from './q11-day-source-links';

const ID = 'Q11:SECTION_51';
const DATE = '2028-02-29';

describe('D5 J2 source results ↔ D8 original day proof ↔ J1 calendar: exact date+activity, never a selected date', () => {
  it('J2 single-month AND paged rows each use the SAME Q11 original section/deep-link rendering', () => {
    for (const value of ['2026-11-29', '2028-02-29', '2028-03-01']) {
      const url = taoDuongDanTraNguonTheoNgay(value, ID);
      const html = renderToStaticMarkup(
        <MemoryRouter>
          <LienKetChungCuQ11DungNgay ngayDanSu={value} maMucNguon={ID} />
        </MemoryRouter>,
      );
      expect(url).toBe('/tra-cuu?ngayDanSu=' + value + '&maMucNguon=Q11%3ASECTION_51');
      expect(html).toContain(
        'href="/tra-cuu?ngayDanSu=' + value + '&amp;maMucNguon=Q11%3ASECTION_51"',
      );
      expect(html).toContain('Đọc chứng thư nguồn đúng ngày và mục Q11 này');
      expect(html).not.toContain('Ngày tốt nhất');
      expect(html).not.toContain('được chọn ngày');
      expect(html).not.toContain('ngaySinh=');
    }
  });

  it('D8 source-day result exposes exact civil calendar link and J2 date×source-activity link, no selected-day marker', () => {
    const withHeading = renderToStaticMarkup(
      <MemoryRouter>
        <LienKetNguonNgayTroVeLichVaViec ngayDanSu={DATE} maMucNguon={ID} />
      </MemoryRouter>,
    );
    expect(withHeading).toContain('href="/lich/2028-02-29"');
    expect(withHeading).toContain(
      'href="/chon-ngay?tuNgay=2028-02-29&amp;denNgay=2028-02-29&amp;maMucNguon=Q11%3ASECTION_51"',
    );
    expect(withHeading).toContain('không đánh dấu ngày đã được chọn');
    expect(withHeading).not.toContain('ngaySinh=');
    expect(withHeading).not.toContain('Nên làm việc này');

    const withoutHeading = renderToStaticMarkup(
      <MemoryRouter>
        <LienKetNguonNgayTroVeLichVaViec ngayDanSu={DATE} />
      </MemoryRouter>,
    );
    expect(withoutHeading).toContain('href="/chon-ngay?tuNgay=2028-02-29&amp;denNgay=2028-02-29"');
    expect(withoutHeading).not.toContain('maMucNguon=');
  });

  it('D8→J2 URL opens already-bounded one-day source-only form and still requires user to search', () => {
    const url = taoDuongDanTraNguonTheoViecTrongNgay(DATE, ID);
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={[url]}>
        <TraChungCuTheoViecTrongKhoang />
      </MemoryRouter>,
    );
    expect(url).toBe('/chon-ngay?tuNgay=2028-02-29&denNgay=2028-02-29&maMucNguon=Q11%3ASECTION_51');
    expect(html).toContain('value="2028-02-29"');
    expect(html.match(/value="2028-02-29"/g) ?? []).toHaveLength(2);
    expect(html).toContain('Không cần ngày sinh');
    expect(html).toContain('Đây không phải danh sách ngày tốt');
    expect(html).toContain('Tra chứng cứ nguồn');
    expect(html).not.toContain('Ngày đã chọn');
    expect(html).not.toContain('xếp hạng ngày');
  });

  it('D8→J2 never loses original heading at year/solar-month boundaries', () => {
    for (const [civil, title] of [
      ['2026-12-31', 'Q11:SECTION_01'],
      ['2027-01-01', 'Q11:SECTION_73'],
      ['2028-02-29', 'Q11:SECTION_51'],
      ['2028-03-01', 'Q11:SECTION_51'],
    ] as const) {
      const range = taoDuongDanTraNguonTheoViecTrongNgay(civil, title);
      const source = taoDuongDanTraNguonTheoNgay(civil, title);
      const srcParams = new URLSearchParams(source.split('?')[1]);
      const dstParams = new URLSearchParams(range.split('?')[1]);
      expect(srcParams.get('ngayDanSu')).toBe(civil);
      expect(dstParams.get('tuNgay')).toBe(civil);
      expect(dstParams.get('denNgay')).toBe(civil);
      expect(srcParams.get('maMucNguon')).toBe(dstParams.get('maMucNguon'));
      expect(srcParams.get('maMucNguon')).toBe(title);
      expect(taoDuongDanNguyenVanQ11(title)).toContain(encodeURIComponent(title));
    }
  });

  it('malformed original source name or civil date cannot open a false J2/J8 source-day candidate', () => {
    for (const id of [
      '',
      'Q11:SECTION_00',
      'Q11:SECTION_74',
      'Q10:PHO_CHU_31',
      'Q11:SECTION_51&ngayTot=true',
      'Q11:SECTION_51%0D%0A',
    ]) {
      expect(() => taoDuongDanTraNguonTheoNgay(DATE, id)).toThrow();
      expect(() => taoDuongDanTraNguonTheoViecTrongNgay(DATE, id)).toThrow();
      expect(() =>
        renderToStaticMarkup(
          <MemoryRouter>
            <LienKetChungCuQ11DungNgay ngayDanSu={DATE} maMucNguon={id} />
          </MemoryRouter>,
        ),
      ).toThrow();
    }
    for (const date of ['2028-02-30', '2026-02-29', '0000-01-01', '2028-02-29?ngayTot=true']) {
      expect(() => taoDuongDanTraNguonTheoNgay(date, ID)).toThrow();
      expect(() => taoDuongDanTraNguonTheoViecTrongNgay(date, ID)).toThrow();
    }
  });
});
