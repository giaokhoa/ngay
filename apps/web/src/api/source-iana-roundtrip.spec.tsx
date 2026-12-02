import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it } from 'vitest';

import {
  taoDuongDanLichTheoNgay,
  taoDuongDanTraNguonTheoNgay,
  taoDuongDanTraNguonTheoViecTrongNgay,
  xacNhanMuiGioTuDuongDan,
} from './source-deep-links';
import { TraChungCuTheoViecTrongKhoang } from '../components/activity-source-range';
import {
  LienKetNguonNgayTroVeLichVaViec,
  TraChungCuNguonQ11TheoNgay,
} from '../components/q11-day-source-explorer';
import { LienKetChungCuQ11DungNgay } from '../components/q11-day-source-links';
import { TrangLichCongKhai } from '../pages/public-calendar-page';

const DAY = '2028-02-29';
const ID = 'Q11:SECTION_36';
const ZONE = 'America/Los_Angeles';

describe('IANA context survives J1 → J2 → J8, including leap day', () => {
  it('preserves explicit IANA timezone and source identity in BOTH link builders', () => {
    for (const build of [taoDuongDanTraNguonTheoNgay, taoDuongDanTraNguonTheoViecTrongNgay]) {
      const link = build(DAY, ID, ZONE);
      const params = new URLSearchParams(link.split('?')[1]);
      expect(params.get('muiGio')).toBe(ZONE);
      expect(params.get('maMucNguon')).toBe(ID);
    }
    expect(xacNhanMuiGioTuDuongDan(ZONE)).toBe(ZONE);
    expect(xacNhanMuiGioTuDuongDan('Asia/Ho_Chi_Minh')).toBe('Asia/Ho_Chi_Minh');
  });

  it('rejects malformed and unknown zones rather than silently changing the source day', () => {
    for (const zone of [
      '',
      'Mars/Olympus',
      'America/Los_Angeles&ngayTot=true',
      '../UTC',
      ' UTC ',
    ]) {
      expect(xacNhanMuiGioTuDuongDan(zone)).toBeNull();
      expect(() => taoDuongDanTraNguonTheoNgay(DAY, ID, zone)).toThrow();
      expect(() => taoDuongDanTraNguonTheoViecTrongNgay(DAY, ID, zone)).toThrow();
    }
  });

  it('prefills the requested IANA zone in actual J2 and J8 source-only readers', () => {
    const j2 = renderToStaticMarkup(
      <MemoryRouter initialEntries={[taoDuongDanTraNguonTheoViecTrongNgay(DAY, ID, ZONE)]}>
        <TraChungCuTheoViecTrongKhoang />
      </MemoryRouter>,
    );
    expect(j2).toContain('id="lk-source-range-zone"');
    expect(j2).toContain('value="America/Los_Angeles"');
    expect(j2).toContain('value="2028-02-29"');
    const j8 = renderToStaticMarkup(
      <TraChungCuNguonQ11TheoNgay
        muc={[{ maMucNguon: ID, tieuDeHan: '求醫療病' }]}
        ngayMacDinh={DAY}
        maMucMacDinh={ID}
        muiGioMacDinh={ZONE}
      />,
    );
    expect(j8).toContain('id="mui-gio-chung-cu-q11"');
    expect(j8).toContain('value="America/Los_Angeles"');
  });

  it('calendar preserves the originating IANA zone and rejects malformed zone URLs', () => {
    expect(taoDuongDanLichTheoNgay(DAY, ZONE)).toBe(
      '/lich/2028-02-29?muiGio=America%2FLos_Angeles',
    );
    for (const [zone, expected] of [
      [ZONE, 'MÚI GIỜ America/Los_Angeles'],
      ['Mars/Olympus', 'Múi giờ IANA trên đường dẫn không hợp lệ'],
    ] as const) {
      const html = renderToStaticMarkup(
        <MemoryRouter initialEntries={['/lich/2028-02-29?muiGio=' + encodeURIComponent(zone)]}>
          <Routes>
            <Route path="/lich/:date" element={<TrangLichCongKhai />} />
          </Routes>
        </MemoryRouter>,
      );
      expect(html).toContain(expected);
      if (zone === 'Mars/Olympus') expect(html).not.toContain('Can Chi ngày');
    }
  });

  it('keeps actual source-row return links bound to the same IANA zone', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <LienKetNguonNgayTroVeLichVaViec ngayDanSu={DAY} maMucNguon={ID} muiGio={ZONE} />
        <LienKetChungCuQ11DungNgay ngayDanSu={DAY} maMucNguon={ID} muiGio={ZONE} />
      </MemoryRouter>,
    );
    expect(html).toContain('muiGio=America%2FLos_Angeles');
    expect(html).toContain('href="/chon-ngay?tuNgay=2028-02-29');
    expect(html).toContain('href="/tra-cuu?ngayDanSu=2028-02-29');
    expect(html).toContain('href="/lich/2028-02-29?muiGio=America%2FLos_Angeles"');
    expect(html).not.toContain('ngayTot=');
    expect(html).not.toContain('ngaySinh=');
  });
});
