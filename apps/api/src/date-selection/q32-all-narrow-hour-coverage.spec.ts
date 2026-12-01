import { describe, expect, it } from 'vitest';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { kiemTraPhu60DongQ32, lay60DongQ32PhuNguon } from './q32-all-narrow-hour-coverage';

describe('Q32 source coverage: every distinct sexagenary day exactly once, narrow only', () => {
  const original = lay60DongQ32PhuNguon();
  it('contains exactly 60 non-duplicated source rows and 720 God/五不 cells, no verdict', () => {
    expect(original).toHaveLength(60);
    expect(original.reduce((total, row) => total + row.soOGio, 0)).toBe(720);
    expect(kiemTraPhu60DongQ32()).toEqual([]);
    expect(original.every((row) => !row.duocKetLuanGio && !row.duocKetLuanNgay)).toBe(true);
    for (let i = 0; i < 60; i++)
      expect(
        original.some(
          (row) =>
            row.ngay.can === THIEN_CAN_THEO_THU_TU[i % 10] &&
            row.ngay.chi === DIA_CHI_THEO_THU_TU[i % 12],
        ),
      ).toBe(true);
  });
  it('rejects missing, duplicate, false day, fabricated extra row, false permission and wrong cell counts', () => {
    const originalFirst = original[0]!;
    expect(kiemTraPhu60DongQ32(original.slice(1))).not.toEqual([]);
    expect(kiemTraPhu60DongQ32([...original, originalFirst])).not.toEqual([]);
    expect(kiemTraPhu60DongQ32([originalFirst, ...original.slice(0, -1)])).not.toEqual([]);
    expect(
      kiemTraPhu60DongQ32([{ ...originalFirst, soOGio: 11 }, ...original.slice(1)]),
    ).not.toEqual([]);
    expect(
      kiemTraPhu60DongQ32([
        { ...originalFirst, duocKetLuanGio: true },
        ...original.slice(1),
      ] as typeof original),
    ).not.toEqual([]);
    expect(
      kiemTraPhu60DongQ32([
        { ...originalFirst, duocKetLuanNgay: true },
        ...original.slice(1),
      ] as typeof original),
    ).not.toEqual([]);
    expect(
      kiemTraPhu60DongQ32([
        { ...originalFirst, ngay: { ...originalFirst.ngay, chi: DIA_CHI_THEO_THU_TU[1]! } },
        ...original.slice(1),
      ]),
    ).not.toEqual([]);
  });
});
