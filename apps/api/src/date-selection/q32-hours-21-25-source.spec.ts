import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { NAM_DONG_21_25_Q32, kiemTraNamDong21_25Q32 } from './q32-hours-21-25-source';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';

const bytes = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_031.txt'));
const han = bytes.toString('utf8');
const headings = ['甲申', '乙酉', '丙戌', '丁亥', '戊子', '己丑'] as const;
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
const rows = NAM_DONG_21_25_Q32;

describe('Q32 D2.4 original Việt printed 661–662 / PDF664–665: 5 day columns x12 hours', () => {
  it('pins Hán SHA, five exact days, Vietnamese page anchors, original source flags', () => {
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce',
    );
    expect(rows).toHaveLength(5);
    expect(
      rows.every(
        (r) =>
          JSON.stringify(r.trangInViet) === '[661,662]' &&
          JSON.stringify(r.trangPdfViet) === '[664,665]' &&
          !r.duocPhepKetLuanGio &&
          !r.duocPhepKetLuanNgay,
      ),
    ).toBe(true);
    expect(kiemTraNamDong21_25Q32()).toEqual([]);
  });
  it('checks 60 Hán hour witnesses against separately transcribed Vietnamese names, 5 五不 and 2 layout splits', () => {
    let contiguous = 0,
      split = 0,
      nbn = 0;
    for (let d = 0; d < 5; d++) {
      const first = han.indexOf(headings[d] + '日十二時¶');
      const end = han.indexOf(headings[d + 1] + '日十二時¶');
      expect(first).toBeGreaterThanOrEqual(0);
      expect(end).toBeGreaterThan(first);
      const source = han.slice(first, end);
      let cursor = 0;
      for (let h = 0; h < 12; h++) {
        const start = source.indexOf(hours[h] + '時', cursor);
        const stop = h === 11 ? source.length : source.indexOf(hours[h + 1] + '時', start + 2);
        expect(start).toBeGreaterThanOrEqual(cursor);
        expect(stop).toBeGreaterThan(start);
        cursor = stop;
        const cell = source.slice(start, stop),
          witness = rows[d]!.oGio[h]!;
        expect(cell.includes('五不'), headings[d]! + hours[h]!).toBe(witness.nguBatNgo);
        if (witness.nguBatNgo) nbn++;
        const matched = names[witness.thanGio]!.some((symbol) => cell.includes(symbol));
        expect(matched).toBe(witness.trangThaiHan === 'HAN_LIEN_CHU');
        if (matched) contiguous++;
        else {
          split++;
          if (d === 0 && h === 9) {
            expect(cell).toContain('天官貴人武/路空');
            expect(cell).toContain('元');
            expect(witness.trangThaiHan).toBe('HAN_BO_CUC_TACH_HUYEN_VU');
          } else if (d === 4 && h === 7) {
            expect(cell).toContain('天乙貴人陳/日害');
            expect(cell).toContain('勾');
            expect(witness.trangThaiHan).toBe('HAN_BO_CUC_TACH_CAU_TRAN');
          } else throw new Error('Unexpected Hán split ' + headings[d]! + hours[h]!);
        }
      }
    }
    expect([contiguous, split, nbn]).toEqual([58, 2, 5]);
    expect(rows.map((r) => r.oGio.filter((c) => c.nguBatNgo).map((c) => c.chiGio))).toEqual([
      [DiaChi.NGO],
      [DiaChi.TI],
      [DiaChi.THIN],
      [DiaChi.MAO],
      [DiaChi.DAN],
    ]);
  });
  it('60 Vietnamese source god / 五不 facts match the ONE existing hour engine', () => {
    expect(kiemTraNamDong21_25Q32()).toEqual([]);
    expect(rows.reduce((sum, row) => sum + row.oGio.length, 0)).toBe(60);
  });
  it('rejects forged day, page, hour label, 五不 marker, Han status, scope and hour verdict', () => {
    const first = rows[0]!;
    for (const patch of [
      { id: 'Q32:FALSE' },
      { folioHan: 'WYG_031-99a' },
      { trangPdfViet: [663, 665] },
      { trangInViet: [660, 662] },
      { sourceScope: 'VERDICT' },
      { duocPhepKetLuanGio: true },
      { duocPhepKetLuanNgay: true },
      { oGio: first.oGio.slice(1) },
      { oGio: first.oGio.map((x, i) => (i === 0 ? { ...x, thanGio: 'BACH_HO' } : x)) },
      { oGio: first.oGio.map((x, i) => (i === 6 ? { ...x, nguBatNgo: false } : x)) },
      { oGio: first.oGio.map((x, i) => (i === 9 ? { ...x, trangThaiHan: 'HAN_LIEN_CHU' } : x)) },
    ]) {
      expect(
        kiemTraNamDong21_25Q32([{ ...first, ...patch }, ...rows.slice(1)] as typeof rows),
      ).not.toEqual([]);
    }
    expect(kiemTraNamDong21_25Q32([...rows].reverse())).not.toEqual([]);
    let executions = 0;
    const corrupted = (arg: Parameters<typeof xetCacGioTrongNgay>[0]): readonly GioDuocChon[] => {
      executions++;
      return xetCacGioTrongNgay(arg).map((c) =>
        c.chiGio === DiaChi.NGO ? { ...c, thanHoangHac: { ...c.thanHoangHac, ma: 'CAU_TRAN' } } : c,
      );
    };
    expect(kiemTraNamDong21_25Q32(rows, corrupted)).not.toEqual([]);
    expect(executions).toBe(5);
  });
});
