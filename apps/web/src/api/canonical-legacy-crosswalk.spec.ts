import { describe, expect, it } from 'vitest';
import type { DanhMucDungSuQ11Api } from './book';
import { taoLinkNguonTheoVertical, timMucNguonQ11TheoVertical } from './canonical-legacy-crosswalk';
import { DUONG_DAN } from '../routes';

const NAV = new Set(['TRANG_CHU', 'LICH', 'LICH_NGAY', 'CHON_NGAY', 'TRA_CUU']);
const VERTICALS = Object.keys(DUONG_DAN).filter((key) => !NAV.has(key));
function catalog(): DanhMucDungSuQ11Api {
  return {
    quyen: 11,
    loai: 'MUC_LUC_NGUON_KHONG_PHAI_RULE_CHON_NGAY',
    soMuc: 73,
    soMucCoVertical: 38,
    soMucChuaCoVertical: 35,
    muc: Array.from({ length: 73 }, (_, i) => ({
      so: i + 1,
      maMucNguon: 'Q11:SECTION_' + String(i + 1).padStart(2, '0'),
      tieuDeHan: 'Mục nguồn ' + (i + 1),
      tenHan: 'Tên nguồn ' + (i + 1),
      trangHanMoDau: '10a',
      coVerticalHienTai: i < 38,
      ...(i < 38 ? { maVerticalHienTai: VERTICALS[i]! } : {}),
    })),
  };
}
describe('D6: one canonical Q11 identity for 38 existing legacy routes, no new evaluators', () => {
  it('pins 38 actual route keys and a one-to-one lookup; 35 nonvertical headings are not fabricated', () => {
    expect(VERTICALS).toHaveLength(38);
    const q11 = catalog();
    for (const [index, vertical] of VERTICALS.entries()) {
      const id = timMucNguonQ11TheoVertical(q11, vertical);
      expect(id).toBe('Q11:SECTION_' + String(index + 1).padStart(2, '0'));
      expect(DUONG_DAN[vertical as keyof typeof DUONG_DAN]).toMatch(/^\//);
    }
    expect(timMucNguonQ11TheoVertical(q11, 'MUC_CHUA_CO_VERTICAL')).toBeNull();
  });
  it('preserves month as source-only range, including Gregorian leap February, no DOB/token', () => {
    const q11 = catalog();
    const link = taoLinkNguonTheoVertical(q11, 'KHAI_TRUONG', '2028-02')!;
    expect(link).toContain('/chon-ngay?');
    const query = new URLSearchParams(link.split('?')[1]);
    expect(query.get('maMucNguon')).toBe(timMucNguonQ11TheoVertical(q11, 'KHAI_TRUONG'));
    expect(query.get('tuNgay')).toBe('2028-02-01');
    expect(query.get('denNgay')).toBe('2028-02-29');
    expect(query.has('ngaySinh')).toBe(false);
    const normal = taoLinkNguonTheoVertical(q11, 'NHAP_HOC', '2026-02')!;
    expect(new URLSearchParams(normal.split('?')[1]).get('denNgay')).toBe('2026-02-28');
    expect(taoLinkNguonTheoVertical(q11, 'MISSING', '2026-02')).toBeNull();
    const invalid = taoLinkNguonTheoVertical(q11, 'NHAP_HOC', '2026-13')!;
    expect(new URLSearchParams(invalid.split('?')[1]).has('tuNgay')).toBe(false);
  });
  it('refuses duplicate route, missing vertical, unknown route, reordered or truncated corpus', () => {
    const edits: Array<(data: DanhMucDungSuQ11Api) => void> = [
      (data) => Object.assign(data.muc[1]!, { maVerticalHienTai: VERTICALS[0] }),
      (data) => Object.assign(data.muc[1]!, { maVerticalHienTai: undefined }),
      (data) => Object.assign(data.muc[1]!, { maVerticalHienTai: 'FORGED_ACTIVITY' }),
      (data) => Object.assign(data.muc[1]!, { maMucNguon: 'Q11:SECTION_01' }),
      (data) => Object.assign(data.muc[2]!, { so: 3, maMucNguon: 'Q11:SECTION_04' }),
      (data) => Object.assign(data, { soMuc: 72 }),
    ];
    for (const edit of edits) {
      const fake = catalog();
      edit(fake);
      expect(() => timMucNguonQ11TheoVertical(fake, VERTICALS[0]!)).toThrow();
    }
  });
});
