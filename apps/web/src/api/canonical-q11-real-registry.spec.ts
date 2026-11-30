import { describe, expect, it } from 'vitest';

import { DANH_MUC_73_DUNG_SU_Q11 } from '../../../api/src/sources/hiep-ky-q11-73-sections';
import { DUONG_DAN } from '../routes';
import type { DanhMucDungSuQ11Api } from './book';
import { taoLinkNguonTheoVertical, timMucNguonQ11TheoVertical } from './canonical-legacy-crosswalk';

/**
 * D6 contract against the REAL backend original-book registry, not a
 * synthetic 73 rows in the frontend tests. A source heading is NOT an
 * executable work-specific selection engine nor a lucky-date verdict.
 */
const LOAI_TUYEN_CONG_KHAI = ['TRANG_CHU', 'LICH', 'LICH_NGAY', 'CHON_NGAY', 'TRA_CUU'];
const NAV = new Set(LOAI_TUYEN_CONG_KHAI);
const realLegacyRoutes = Object.keys(DUONG_DAN).filter((key) => !NAV.has(key));
const real = {
  quyen: 11,
  loai: 'MUC_LUC_NGUON_KHONG_PHAI_RULE_CHON_NGAY',
  soMuc: DANH_MUC_73_DUNG_SU_Q11.length,
  soMucCoVertical: DANH_MUC_73_DUNG_SU_Q11.filter((item) => item.coVerticalHienTai).length,
  soMucChuaCoVertical: DANH_MUC_73_DUNG_SU_Q11.filter((item) => !item.coVerticalHienTai).length,
  muc: DANH_MUC_73_DUNG_SU_Q11.map((row) => ({ ...row })),
} satisfies DanhMucDungSuQ11Api;

describe('D6: the real backend Q11 book registry vs all 38 frontend legacy routes', () => {
  it('every REAL legacy route has one and only one correct original-book section', () => {
    expect(realLegacyRoutes).toHaveLength(38);
    expect(real.soMuc).toBe(73);
    expect(real.soMucCoVertical).toBe(38);
    expect(real.soMucChuaCoVertical).toBe(35);

    const ids = new Set<string>();
    const codes = new Set<string>();
    const knownRoutes = new Set(realLegacyRoutes);
    for (const row of real.muc.filter((muc) => muc.coVerticalHienTai)) {
      expect(row.maVerticalHienTai).toBeTruthy();
      expect(knownRoutes.has(row.maVerticalHienTai!)).toBe(true);
      expect(ids.has(row.maMucNguon)).toBe(false);
      expect(codes.has(row.maVerticalHienTai!)).toBe(false);
      ids.add(row.maMucNguon);
      codes.add(row.maVerticalHienTai!);

      expect(timMucNguonQ11TheoVertical(real, row.maVerticalHienTai!)).toBe(row.maMucNguon);
      expect(DUONG_DAN[row.maVerticalHienTai! as keyof typeof DUONG_DAN]).toMatch(/^\/[\w-]+$/);
      const url = taoLinkNguonTheoVertical(real, row.maVerticalHienTai!, '2028-02')!;
      expect(url.startsWith('/chon-ngay?')).toBe(true);
      const query = new URLSearchParams(url.split('?')[1]);
      expect(query.get('maMucNguon')).toBe(row.maMucNguon);
      expect(query.get('tuNgay')).toBe('2028-02-01');
      expect(query.get('denNgay')).toBe('2028-02-29');
      expect(query.has('ngaySinh')).toBe(false);
      expect(query.has('namSinh')).toBe(false);
      expect(query.has('ngayTot')).toBe(false);
    }
    expect(codes).toEqual(knownRoutes);
    expect(ids.size).toBe(38);
  });

  it('all 35 original headings without a vertical remain source-only (no fabricated legacy route)', () => {
    const missing = real.muc.filter((row) => !row.coVerticalHienTai);
    expect(missing).toHaveLength(35);
    for (const row of missing) {
      expect(row.maVerticalHienTai).toBeUndefined();
      expect(row.maMucNguon).toMatch(/^Q11:SECTION_/);
      expect(real.muc.filter((item) => item.maMucNguon === row.maMucNguon)).toHaveLength(1);
      expect(
        realLegacyRoutes.some(
          (vertical) => timMucNguonQ11TheoVertical(real, vertical) === row.maMucNguon,
        ),
      ).toBe(false);
    }
    expect(timMucNguonQ11TheoVertical(real, 'DOI_THO_NGOAI_SACH')).toBeNull();
  });

  it('fails closed if a backend source heading is mapped to a different real frontend vertical', () => {
    const another = structuredClone(real) as DanhMucDungSuQ11Api;
    const first = another.muc.find((muc) => muc.coVerticalHienTai)!;
    const second = another.muc.find(
      (muc) => muc.coVerticalHienTai && muc.maMucNguon !== first.maMucNguon,
    )!;
    // Two different genuine book headings may never claim a single legacy route.
    Object.assign(second, { maVerticalHienTai: first.maVerticalHienTai });
    expect(() => timMucNguonQ11TheoVertical(another, first.maVerticalHienTai!)).toThrow();
  });
});
