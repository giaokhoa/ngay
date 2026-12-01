import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';
import { NAM_DONG_46_50_Q32, kiemTraNamDong46_50Q32 } from './q32-hours-46-50-source';

const bytes = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_031.txt'));
const han = bytes.toString('utf8');
// Hán transcript actually SKIPS entire 壬子 day row. Do not construct it!
const headings = ['己酉', '庚戌', '辛亥', '癸丑', '甲寅'] as const;
const hours = ['子', '丑', '寅', '夘', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'] as const;
const names: Record<string, readonly string[]> = {
  THANH_LONG: ['青龍'],
  MINH_DUONG: ['明堂'],
  THIEN_HINH: ['天刑'],
  CHU_TUOC: ['朱雀'],
  KIM_QUY: ['金匱'],
  BAO_QUANG: ['寶光', '寳光'],
  BACH_HO: ['白虎'],
  NGOC_DUONG: ['玉堂'],
  THIEN_LAO: ['天牢'],
  HUYEN_VU: ['元武', '玄武'],
  TU_MENH: ['司命'],
  CAU_TRAN: ['勾陳'],
};
const rows = NAM_DONG_46_50_Q32;

describe('D2.4 Q32 Vietnamese pp671–672/PDF674–675, Hán rows 46/47/48/50 (49 already verified)', () => {
  it('pins source, four unique NONDUPLICATE rows, 48 source cells and forbids a day/hour verdict', () => {
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce',
    );
    expect(rows).toHaveLength(4);
    expect(rows.some((r) => r.canChiNgay.can === 'NHAM')).toBe(false);
    expect(
      rows.every(
        (r) =>
          JSON.stringify(r.trangInViet) === '[671,672]' &&
          JSON.stringify(r.trangPdfViet) === '[674,675]' &&
          !r.duocPhepKetLuanGio &&
          !r.duocPhepKetLuanNgay,
      ),
    ).toBe(true);
    expect(kiemTraNamDong46_50Q32()).toEqual([]);
  });
  it('checks 48 Hán hour passages, five categories of divergence, and six 五不 markers', () => {
    let contiguous = 0,
      split = 0,
      disagree = 0,
      notFound = 0,
      variant = 0,
      forbidden = 0;
    for (let d = 0; d < 4; d++) {
      const start = han.indexOf(headings[d] + '日十二時¶');
      const finish = han.indexOf(headings[d + 1] + '日十二時¶');
      expect(start).toBeGreaterThanOrEqual(0);
      expect(finish).toBeGreaterThan(start);
      const source = han.slice(start, finish);
      let cursor = 0;
      for (let h = 0; h < 12; h++) {
        const begin = source.indexOf(hours[h] + '時', cursor),
          end = h === 11 ? source.length : source.indexOf(hours[h + 1] + '時', begin + 2);
        expect(begin).toBeGreaterThanOrEqual(cursor);
        expect(end).toBeGreaterThan(begin);
        cursor = end;
        const raw = source.slice(begin, end),
          cell = rows[d]!.oGio[h]!;
        expect(raw.includes('五不'), headings[d]! + hours[h]!).toBe(cell.nguBatNgo);
        if (cell.nguBatNgo) forbidden++;
        if (names[cell.thanGio]!.some((x) => raw.includes(x))) {
          expect(cell.trangThaiHan).toBe('HAN_LIEN_CHU');
          contiguous++;
          continue;
        }
        if ((d === 0 && h === 8) || (d === 1 && h === 10)) {
          expect(raw).toContain('虎');
          expect(raw).toContain('白');
          expect(cell.trangThaiHan).toBe('HAN_BO_CUC_TACH_BACH_HO');
          split++;
        } else if (d === 1 && h === 6) {
          expect(raw).toContain('刑');
          expect(raw).toContain('天');
          expect(cell.trangThaiHan).toBe('HAN_BO_CUC_TACH_THIEN_HINH');
          split++;
        } else if (d === 2 && h === 10) {
          expect(raw).toContain('戌時(天刑/)');
          expect(cell.trangThaiHan).toBe('HAN_KHAC_KIM_QUY_GHI_THIEN_HINH');
          disagree++;
        } else if (d === 2 && h === 11) {
          expect(raw).toContain('亥時(日禄/朱雀)');
          expect(cell.trangThaiHan).toBe('HAN_KHAC_BAO_QUANG_GHI_CHU_TUOC');
          disagree++;
        } else if (d === 3 && h === 6) {
          expect(raw).toContain('午時(日害/)');
          expect(cell.trangThaiHan).toBe('HAN_THIEU_THIEN_LAO');
          notFound++;
        } else if (d === 3 && h === 7) {
          expect(raw).toContain('羅武');
          expect(raw).not.toContain('元武');
          expect(cell.trangThaiHan).toBe('HAN_GHI_LA_VU_KHAC_HUYEN_VU');
          variant++;
        } else throw new Error('Unregistered text disagreement ' + headings[d]! + hours[h]!);
      }
    }
    expect([contiguous, split, disagree, notFound, variant, forbidden]).toEqual([
      41, 3, 2, 1, 1, 6,
    ]);
    expect(rows.map((r) => r.oGio.filter((c) => c.nguBatNgo).map((c) => c.chiGio))).toEqual([
      [DiaChi.SUU, DiaChi.HOI],
      [DiaChi.TY, DiaChi.TUAT],
      [DiaChi.DAU],
      [DiaChi.MUI],
    ]);
  });
  it('48 original Vietnamese God/五不 facts use ONE production hour evaluator', () => {
    expect(kiemTraNamDong46_50Q32()).toEqual([]);
    expect(rows.reduce((n, row) => n + row.oGio.length, 0)).toBe(48);
  });
  it('refuses mutation of source cells, Hán discrepancy status, permissions, row boundaries or formula', () => {
    const first = rows[0]!;
    for (const patch of [
      { id: 'FAKE' },
      { folioHan: 'FAKE' },
      { trangInViet: [670, 672] },
      { trangPdfViet: [674, 676] },
      { sourceScope: 'GOOD_HOUR' },
      { duocPhepKetLuanGio: true },
      { duocPhepKetLuanNgay: true },
      { oGio: first.oGio.slice(1) },
      { oGio: first.oGio.map((c, i) => (i === 0 ? { ...c, thanGio: 'THIEN_HINH' } : c)) },
      { oGio: first.oGio.map((c, i) => (i === 1 ? { ...c, nguBatNgo: false } : c)) },
      { oGio: first.oGio.map((c, i) => (i === 8 ? { ...c, trangThaiHan: 'HAN_LIEN_CHU' } : c)) },
    ])
      expect(
        kiemTraNamDong46_50Q32([{ ...first, ...patch }, ...rows.slice(1)] as typeof rows),
      ).not.toEqual([]);
    expect(kiemTraNamDong46_50Q32([...rows].reverse())).not.toEqual([]);
    let calls = 0;
    const damaged = (arg: Parameters<typeof xetCacGioTrongNgay>[0]): readonly GioDuocChon[] => {
      calls++;
      return xetCacGioTrongNgay(arg).map((c) =>
        c.chiGio === DiaChi.NGO ? { ...c, thanHoangHac: { ...c.thanHoangHac, ma: 'CAU_TRAN' } } : c,
      );
    };
    expect(kiemTraNamDong46_50Q32(rows, damaged)).not.toEqual([]);
    expect(calls).toBe(4);
    expect(
      kiemTraNamDong46_50Q32(
        rows.map((r, d) =>
          d === 2
            ? {
                ...r,
                oGio: r.oGio.map((c, h) => (h === 10 ? { ...c, trangThaiHan: 'HAN_LIEN_CHU' } : c)),
              }
            : r,
        ) as typeof rows,
      ),
    ).not.toEqual([]);
  });
});
