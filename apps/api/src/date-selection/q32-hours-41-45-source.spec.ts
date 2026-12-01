import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';
import { NAM_DONG_41_45_Q32, kiemTraNamDong41_45Q32 } from './q32-hours-41-45-source';

const bytes = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_031.txt'));
const han = bytes.toString('utf8');
const headings = ['甲辰', '乙巳', '丙午', '丁未', '戊申', '己酉'] as const;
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
const rows = NAM_DONG_41_45_Q32;

describe('D2.4 Q32 original Vietnamese Tập II pp669–670 / PDF672–673: days 41–45', () => {
  it('contains five fixed original rows, pinned Hán SHA and no date/hour verdict', () => {
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce',
    );
    expect(rows).toHaveLength(5);
    expect(
      rows.every(
        (r) =>
          JSON.stringify(r.trangInViet) === '[669,670]' &&
          JSON.stringify(r.trangPdfViet) === '[672,673]' &&
          !r.duocPhepKetLuanGio &&
          !r.duocPhepKetLuanNgay,
      ),
    ).toBe(true);
    expect(kiemTraNamDong41_45Q32()).toEqual([]);
  });
  it('compares sixty scanned Vietnamese hour gods with 59 contiguous Hán names and one split, plus 5 五不', () => {
    let ok = 0,
      split = 0,
      nbn = 0;
    for (let d = 0; d < 5; d++) {
      const a = han.indexOf(headings[d] + '日十二時¶'),
        b = han.indexOf(headings[d + 1] + '日十二時¶');
      expect(a).toBeGreaterThanOrEqual(0);
      expect(b).toBeGreaterThan(a);
      const section = han.slice(a, b);
      let cursor = 0;
      for (let h = 0; h < 12; h++) {
        const start = section.indexOf(hours[h] + '時', cursor),
          end = h === 11 ? section.length : section.indexOf(hours[h + 1] + '時', start + 2);
        expect(start).toBeGreaterThanOrEqual(cursor);
        expect(end).toBeGreaterThan(start);
        cursor = end;
        const original = section.slice(start, end),
          witness = rows[d]!.oGio[h]!;
        expect(original.includes('五不'), headings[d]! + hours[h]!).toBe(witness.nguBatNgo);
        if (witness.nguBatNgo) nbn++;
        if (names[witness.thanGio]!.some((x) => original.includes(x))) {
          expect(witness.trangThaiHan).toBe('HAN_LIEN_CHU');
          ok++;
        } else if (d === 1 && h === 8) {
          expect(original).toContain('天乙貴人刑天官貴人/日刑');
          expect(original).toContain('天');
          expect(witness.trangThaiHan).toBe('HAN_BO_CUC_TACH_THIEN_HINH');
          split++;
        } else throw new Error('Hán anomaly not registered ' + headings[d]! + hours[h]!);
      }
    }
    expect([ok, split, nbn]).toEqual([59, 1, 5]);
    expect(rows.map((r) => r.oGio.filter((c) => c.nguBatNgo).map((c) => c.chiGio))).toEqual([
      [DiaChi.NGO],
      [DiaChi.TI],
      [DiaChi.THIN],
      [DiaChi.MAO],
      [DiaChi.DAN],
    ]);
  });
  it('uses exactly the existing hour evaluator for 60 original facts', () => {
    expect(kiemTraNamDong41_45Q32()).toEqual([]);
    expect(rows.reduce((n, r) => n + r.oGio.length, 0)).toBe(60);
  });
  it('fails closed on forged page/god/hour/五不/Hán layout or promoted hour/day verdict', () => {
    const first = rows[0]!;
    for (const patch of [
      { id: 'FAKE' },
      { folioHan: 'FAKE' },
      { trangInViet: [669, 671] },
      { trangPdfViet: [671, 673] },
      { duocPhepKetLuanNgay: true },
      { duocPhepKetLuanGio: true },
      { sourceScope: 'DECISION' },
      { oGio: first.oGio.slice(1) },
      { oGio: first.oGio.map((x, i) => (i === 0 ? { ...x, thanGio: 'CAU_TRAN' } : x)) },
      { oGio: first.oGio.map((x, i) => (i === 6 ? { ...x, nguBatNgo: false } : x)) },
    ])
      expect(
        kiemTraNamDong41_45Q32([{ ...first, ...patch }, ...rows.slice(1)] as typeof rows),
      ).not.toEqual([]);
    expect(kiemTraNamDong41_45Q32([...rows].reverse())).not.toEqual([]);
    expect(
      kiemTraNamDong41_45Q32(
        rows.map((r, d) =>
          d === 1
            ? {
                ...r,
                oGio: r.oGio.map((c, i) => (i === 8 ? { ...c, trangThaiHan: 'HAN_LIEN_CHU' } : c)),
              }
            : r,
        ) as typeof rows,
      ),
    ).not.toEqual([]);
    let calls = 0;
    const fake = (arg: Parameters<typeof xetCacGioTrongNgay>[0]): readonly GioDuocChon[] => {
      calls++;
      return xetCacGioTrongNgay(arg).map((c) =>
        c.chiGio === DiaChi.NGO ? { ...c, thanHoangHac: { ...c.thanHoangHac, ma: 'CAU_TRAN' } } : c,
      );
    };
    expect(kiemTraNamDong41_45Q32(rows, fake)).not.toEqual([]);
    expect(calls).toBe(5);
  });
});
