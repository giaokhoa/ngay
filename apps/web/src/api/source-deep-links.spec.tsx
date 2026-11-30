import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';

import { taoDuongDanNguyenVanQ11, xacNhanMucNguonTuDuongDan } from './source-deep-links';
import { TraNguyenVanHanQ11 } from '../components/q11-han-source-explorer';

const index = [
  { maMucNguon: 'Q11:SECTION_12', tieuDeHan: '宣政事' },
  { maMucNguon: 'Q11:SECTION_51', tieuDeHan: '開市' },
] as const;

describe('D8 exact source deep links, not book-verified day selection', () => {
  it('links a canonical Q11 heading to the read-only source area, never DOB or date verdict', () => {
    const link = taoDuongDanNguyenVanQ11('Q11:SECTION_51');
    expect(link).toBe('/tra-cuu?maMucNguon=Q11%3ASECTION_51');
    expect(link).not.toContain('ngaySinh');
    expect(link).not.toContain('ngayTot');
    expect(link).not.toContain('ngayDanSu');
  });

  it('refuses forged Q11 identifiers or absent catalog items', () => {
    for (const code of [
      'Q11:SECTION_00',
      'Q11:SECTION_74',
      'Q10:PHO_CHU_23',
      'Q11:SECTION_51%0D%0A',
      'Q11:SECTION_51&ngayTot=true',
    ]) {
      expect(() => taoDuongDanNguyenVanQ11(code)).toThrow();
      expect(xacNhanMucNguonTuDuongDan(code, index)).toBeNull();
    }
    expect(xacNhanMucNguonTuDuongDan('Q11:SECTION_12', index)).toBe('Q11:SECTION_12');
    expect(xacNhanMucNguonTuDuongDan('Q11:SECTION_51', index)).toBe('Q11:SECTION_51');
    expect(xacNhanMucNguonTuDuongDan('Q11:SECTION_73', index)).toBeNull();
  });

  it('prefills the EXACT source heading in existing Q11 reader; user still must click to fetch', () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/tra-cuu?maMucNguon=Q11%3ASECTION_51']}>
        <TraNguyenVanHanQ11 muc={index} maMucMacDinh="Q11:SECTION_51" />
      </MemoryRouter>,
    );
    expect(markup).toContain('Q11:SECTION_51');
    expect(markup).toContain('value="Q11:SECTION_51"');
    expect(markup).toContain('selected=""');
    expect(markup).toContain('chưa phô chú Quyển 10');
    expect(markup).not.toContain('Ngày tốt');
    expect(markup).not.toContain('type="date"');
  });

  it('invalid source prefill is not selected or fetched and cannot invent a witness', () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/tra-cuu?maMucNguon=Q11%3ASECTION_73']}>
        <TraNguyenVanHanQ11 muc={index} maMucMacDinh="Q11:SECTION_73" />
      </MemoryRouter>,
    );
    expect(markup).toContain('Chọn một trong 73 mục');
    expect(markup).not.toContain('value="Q11:SECTION_73"');
    expect(markup).not.toContain('ngayTot');
  });
});
