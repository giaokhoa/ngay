import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { TraChungCuTheoViecTrongKhoang } from './activity-source-range';

describe('D6 legacy→canonical Q11 source deep link does not auto-select an auspicious date', () => {
  it('prefills the same book section and bounded month without personal details or a verdict', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter
        initialEntries={[
          '/chon-ngay?maMucNguon=Q11%3ASECTION_51&tuNgay=2028-02-01&denNgay=2028-02-29',
        ]}
      >
        <TraChungCuTheoViecTrongKhoang />
      </MemoryRouter>,
    );
    expect(html).toContain('value="2028-02-01"');
    expect(html).toContain('value="2028-02-29"');
    expect(html).toContain('Đây không phải danh sách ngày tốt');
    expect(html).toContain('Tra chứng cứ nguồn');
    expect(html).not.toContain('Ngày được chọn');
    expect(html).not.toContain('namSinh=');
  });
});
