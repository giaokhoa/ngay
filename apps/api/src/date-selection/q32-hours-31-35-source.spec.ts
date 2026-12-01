import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';
import { NAM_DONG_31_35_Q32, kiemTraNamDong31_35Q32 } from './q32-hours-31-35-source';

const bytes = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_031.txt'));
const han = bytes.toString('utf8');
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
// Hán's next row Kỷ Hợi is incorrectly headed 巳亥; explicitly preserve that transcript defect.
const headings = ['甲午', '乙未', '丙申', '丁酉', '戊戌', '巳亥'] as const;
const hours = ['子', '丑', '寅', '夘', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'] as const;
const rows = NAM_DONG_31_35_Q32;

describe('D2.4 Q32 original Việt Tập II pp665–666/PDF668–669 + Hán Q32 rows 31–35', () => {
  it('pins Hán and original Vietnamese page scope without licensing hour/day verdict', () => {
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce',
    );
    expect(rows).toHaveLength(5);
    expect(
      rows.every(
        (row) =>
          JSON.stringify(row.trangInViet) === '[665,666]' &&
          JSON.stringify(row.trangPdfViet) === '[668,669]' &&
          !row.duocPhepKetLuanGio &&
          !row.duocPhepKetLuanNgay,
      ),
    ).toBe(true);
    expect(kiemTraNamDong31_35Q32()).toEqual([]);
  });
  it('compares all 60 Vietnamese source cells against exact Hán hour paragraphs, recording 4 splits and 1 absence', () => {
    let matched = 0,
      split = 0,
      missing = 0,
      forbidden = 0;
    for (let d = 0; d < 5; d++) {
      const begin = han.indexOf(headings[d] + '日十二時¶');
      const end = han.indexOf(headings[d + 1] + '日十二時¶');
      expect(begin).toBeGreaterThanOrEqual(0);
      expect(end).toBeGreaterThan(begin);
      const section = han.slice(begin, end);
      let cursor = 0;
      for (let h = 0; h < 12; h++) {
        const start = section.indexOf(hours[h] + '時', cursor);
        const finish = h === 11 ? section.length : section.indexOf(hours[h + 1] + '時', start + 2);
        expect(start).toBeGreaterThanOrEqual(cursor);
        expect(finish).toBeGreaterThan(start);
        cursor = finish;
        const original = section.slice(start, finish),
          witness = rows[d]!.oGio[h]!;
        expect(original.includes('五不'), headings[d]! + hours[h]!).toBe(witness.nguBatNgo);
        if (witness.nguBatNgo) forbidden++;
        if (names[witness.thanGio]!.some((name) => original.includes(name))) {
          expect(witness.trangThaiHan).toBe('HAN_LIEN_CHU');
          matched++;
          continue;
        }
        if (d === 0 && h === 1) {
          expect(original).toContain('丑時(天乙貴人/日害)');
          expect(witness.trangThaiHan).toBe('HAN_THIEU_BAO_QUANG');
          missing++;
        } else if (d === 1 && h === 0) {
          expect(original).toContain('天乙貴人刑/日害');
          expect(original).toContain('天');
          expect(witness.trangThaiHan).toBe('HAN_BO_CUC_TACH_THIEN_HINH');
          split++;
        } else if (d === 2 && h === 11) {
          expect(original).toContain('天乙貴人陳/日害');
          expect(original).toContain('勾');
          expect(witness.trangThaiHan).toBe('HAN_BO_CUC_TACH_CAU_TRAN');
          split++;
        } else if (d === 4 && h === 1) {
          expect(original).toContain('天乙貴人武/路空');
          expect(original).toContain('元');
          expect(witness.trangThaiHan).toBe('HAN_BO_CUC_TACH_HUYEN_VU');
          split++;
        } else if (d === 4 && h === 7) {
          expect(original).toContain('天乙貴人雀/日刑');
          expect(original).toContain('朱');
          expect(witness.trangThaiHan).toBe('HAN_BO_CUC_TACH_CHU_TUOC');
          split++;
        } else throw new Error('Unexpected Hán absence ' + headings[d]! + hours[h]!);
      }
    }
    expect([matched, split, missing, forbidden]).toEqual([55, 4, 1, 5]);
    expect(rows.map((r) => r.oGio.filter((c) => c.nguBatNgo).map((c) => c.chiGio))).toEqual([
      [DiaChi.NGO],
      [DiaChi.TI],
      [DiaChi.THIN],
      [DiaChi.MAO],
      [DiaChi.DAN],
    ]);
  });
  it('holds 60 original independent source facts against ONE existing hour evaluator', () => {
    expect(kiemTraNamDong31_35Q32()).toEqual([]);
    expect(rows.reduce((n, row) => n + row.oGio.length, 0)).toBe(60);
  });
  it('rejects forged source permission, page, god, 五不, split or missing Hán status', () => {
    const first = rows[0]!;
    for (const patch of [
      { duocPhepKetLuanGio: true },
      { duocPhepKetLuanNgay: true },
      { trangPdfViet: [668, 670] },
      { trangInViet: [664, 666] },
      { folioHan: 'WYG_031-99a' },
      { sourceScope: 'DAY_VERDICT' },
      { id: 'Q32:FAKE' },
      { oGio: first.oGio.slice(1) },
      { oGio: first.oGio.map((x, i) => (i === 0 ? { ...x, thanGio: 'BAO_QUANG' } : x)) },
      { oGio: first.oGio.map((x, i) => (i === 6 ? { ...x, nguBatNgo: false } : x)) },
      { oGio: first.oGio.map((x, i) => (i === 1 ? { ...x, trangThaiHan: 'HAN_LIEN_CHU' } : x)) },
    ]) {
      expect(
        kiemTraNamDong31_35Q32([{ ...first, ...patch }, ...rows.slice(1)] as typeof rows),
      ).not.toEqual([]);
    }
    expect(kiemTraNamDong31_35Q32([...rows].reverse())).not.toEqual([]);
    let invoked = 0;
    const fake = (arg: Parameters<typeof xetCacGioTrongNgay>[0]): readonly GioDuocChon[] => {
      invoked++;
      return xetCacGioTrongNgay(arg).map((x) =>
        x.chiGio === DiaChi.NGO ? { ...x, thanHoangHac: { ...x.thanHoangHac, ma: 'CAU_TRAN' } } : x,
      );
    };
    expect(kiemTraNamDong31_35Q32(rows, fake)).not.toEqual([]);
    expect(invoked).toBe(5);
  });
});
