import { describe, expect, it } from 'vitest';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { Mua } from '../calendar/domain/season';
import { doiChieuViTriChiNgayTheoMuaQ5 } from './q5-seasonal-source-condition';
import { doiChieuTuKichNguonQ5 } from './q5-four-strikes-military-source';
import { doiChieuThuNhatHieuDinhQ5 } from './q5-guard-day-corrected-source';
import { doiChieuQuanNhatKhongDaoQ5 } from './q5-official-day-source';
import { doiChieuTuongNhatNguonQ5 } from './q5-minister-day-original-source';

/** Independent expected *Hán and Vietnamese source tables*: Q5 春夏秋冬.
 * No fixture imports the production four original-source tables.
 * The shared kernel is a predicate resolver, not a generator of any Yi/Ji.
 */
const SOURCE_ORACLE = [
  { code: 'Q5:TU_KICH', expected: [DiaChi.TUAT, DiaChi.SUU, DiaChi.THIN, DiaChi.MUI] },
  { code: 'Q5:THU_NHAT', expected: [DiaChi.THIN, DiaChi.MUI, DiaChi.TUAT, DiaChi.SUU] },
  { code: 'Q5:QUAN_NHAT', expected: [DiaChi.MAO, DiaChi.NGO, DiaChi.DAU, DiaChi.TY] },
  { code: 'Q5:TUONG_NHAT', expected: [DiaChi.TI, DiaChi.THAN, DiaChi.HOI, DiaChi.DAN] },
] as const;
const bookSeasons = [Mua.XUAN, Mua.HA, Mua.THU, Mua.DONG] as const;
const monthSeasons: Readonly<Record<DiaChi, number>> = {
  [DiaChi.DAN]: 0,
  [DiaChi.MAO]: 0,
  [DiaChi.THIN]: 0,
  [DiaChi.TI]: 1,
  [DiaChi.NGO]: 1,
  [DiaChi.MUI]: 1,
  [DiaChi.THAN]: 2,
  [DiaChi.DAU]: 2,
  [DiaChi.TUAT]: 2,
  [DiaChi.HOI]: 3,
  [DiaChi.TY]: 3,
  [DiaChi.SUU]: 3,
};
const wrappers = [
  (m: DiaChi, c: DiaChi, stable: boolean) => doiChieuTuKichNguonQ5(m, c, !stable),
  (m: DiaChi, c: DiaChi, stable: boolean) => doiChieuThuNhatHieuDinhQ5(m, c, stable),
  (m: DiaChi, c: DiaChi, stable: boolean) => doiChieuQuanNhatKhongDaoQ5(m, c, stable),
  (m: DiaChi, c: DiaChi, stable: boolean) => doiChieuTuongNhatNguonQ5(m, c, stable),
] as const;

function makeTable(parts: readonly DiaChi[]) {
  return {
    [Mua.XUAN]: parts[0]!,
    [Mua.HA]: parts[1]!,
    [Mua.THU]: parts[2]!,
    [Mua.DONG]: parts[3]!,
  };
}

describe('Q5 ONE shared source-day predicate for 4 original separate book identities', () => {
  it('crosschecks 4×12 month×60 sexagenary day = 2880 exact original-book predicates', () => {
    let correct = 0,
      notCorrect = 0;
    for (let sourceIndex = 0; sourceIndex < 4; sourceIndex++) {
      const entry = SOURCE_ORACLE[sourceIndex]!;
      const table = makeTable(entry.expected);
      for (const month of DIA_CHI_THEO_THU_TU)
        for (let i = 0; i < 60; i++) {
          const branch = DIA_CHI_THEO_THU_TU[i % 12]!;
          const expectedBranch = entry.expected[monthSeasons[month]]!;
          const expected = branch === expectedBranch ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN';
          const generic = doiChieuViTriChiNgayTheoMuaQ5({
            maNguon: entry.code,
            chiThangTheoTiet: month,
            chiNgay: branch,
            daKhoaKhongGiaoTietDoiThang: true,
            bangGoc: table,
          });
          const wrapper = wrappers[sourceIndex]!(month, branch, true);
          const specificBranch =
            'chiTuKich' in wrapper
              ? wrapper.chiTuKich
              : 'chiThuNhat' in wrapper
                ? wrapper.chiThuNhat
                : 'chiQuanNhat' in wrapper
                  ? wrapper.chiQuanNhat
                  : wrapper.chiTuongNhat;
          expect(generic.ketQuaDieuKien).toBe(expected);
          expect(generic.chiKhopMua).toBe(expectedBranch);
          expect(generic.duocKetLuanNgay).toBe(false);
          expect(wrapper.ketQuaDieuKien).toBe(expected);
          expect(specificBranch).toBe(expectedBranch);
          expect(wrapper.duocKetLuanNgay).toBe(false);
          if (expected === 'KHOP_DIEU_KIEN') correct++;
          else notCorrect++;
        }
    }
    expect([correct, notCorrect]).toEqual([240, 2640]);
  });

  it('4×12×12 source-month/day combinations: stable can be true/false, Jie and absent scope are always UNKNOWN', () => {
    let probes = 0;
    for (let i = 0; i < 4; i++)
      for (const month of DIA_CHI_THEO_THU_TU)
        for (const day of DIA_CHI_THEO_THU_TU) {
          const book = SOURCE_ORACLE[i]!;
          const table = makeTable(book.expected);
          for (const stable of [false, undefined] as const) {
            const result = doiChieuViTriChiNgayTheoMuaQ5({
              maNguon: book.code,
              chiThangTheoTiet: month,
              chiNgay: day,
              daKhoaKhongGiaoTietDoiThang: stable,
              bangGoc: table,
            });
            expect(result).toEqual({
              ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
              chiKhopMua: null,
              duocKetLuanNgay: false,
            });
            expect(wrappers[i]!(month, day, false).ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
            probes++;
          }
        }
    expect(probes).toBe(1152);
  });

  it('rejects forged book tables, inconsistent identities, invalid branches even before making a positive prediction', () => {
    const base = {
      maNguon: 'Q5:TUONG_NHAT',
      chiThangTheoTiet: DiaChi.DAN,
      chiNgay: DiaChi.TI,
      daKhoaKhongGiaoTietDoiThang: true,
      bangGoc: makeTable(SOURCE_ORACLE[3]!.expected),
      bangKhongDuocDongNhat: makeTable([DiaChi.NGO, DiaChi.DAU, DiaChi.TY, DiaChi.MAO]),
    } as const;
    expect(doiChieuViTriChiNgayTheoMuaQ5(base).ketQuaDieuKien).toBe('KHOP_DIEU_KIEN');
    for (const source of [
      { ...base, maNguon: 'Q11:TUONG_NHAT' },
      { ...base, bangGoc: { ...base.bangGoc, [Mua.XUAN]: 'NOT_A_BRANCH' as DiaChi } },
      { ...base, bangKhongDuocDongNhat: { ...base.bangKhongDuocDongNhat, [Mua.XUAN]: DiaChi.TI } },
      { ...base, chiNgay: 'NOT_A_BRANCH' as DiaChi },
      { ...base, chiThangTheoTiet: 'NOT_A_BRANCH' as DiaChi },
    ])
      expect(() => doiChieuViTriChiNgayTheoMuaQ5(source)).toThrow('Q5');
    const invalidOnUnknown = {
      ...base,
      daKhoaKhongGiaoTietDoiThang: false,
      bangGoc: { ...base.bangGoc, [Mua.XUAN]: DiaChi.NGO },
      bangKhongDuocDongNhat: { ...base.bangKhongDuocDongNhat, [Mua.XUAN]: DiaChi.NGO },
    };
    expect(() => doiChieuViTriChiNgayTheoMuaQ5(invalidOnUnknown)).toThrow('Q5');
  });
});
