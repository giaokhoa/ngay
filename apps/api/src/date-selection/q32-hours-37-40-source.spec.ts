import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';
import { NAM_DONG_37_40_Q32, kiemTraNamDong37_40Q32 } from './q32-hours-37-40-source';

const bytes = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_031.txt'));
const han = bytes.toString('utf8');
const headings = ['庚子', '辛丑', '壬寅', '癸夘', '甲辰'] as const;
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
const rows = NAM_DONG_37_40_Q32;

describe('D2.4 Q32 Canh Tý–Quý Mão: Vietnamese printed 667–668/PDF670–671 and Hán', () => {
  it('has four NEW rows, no double count of previously confirmed Kỷ Hợi', () => {
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce',
    );
    expect(rows).toHaveLength(4);
    expect(
      rows.every(
        (r) =>
          JSON.stringify(r.trangInViet) === '[667,668]' &&
          JSON.stringify(r.trangPdfViet) === '[670,671]' &&
          !r.duocPhepKetLuanGio &&
          !r.duocPhepKetLuanNgay,
      ),
    ).toBe(true);
    expect(kiemTraNamDong37_40Q32()).toEqual([]);
  });
  it('compares 48 source hour god labels + five 五不 markers with Hán, preserving three split glyphs', () => {
    let contiguous = 0,
      split = 0,
      forbidden = 0;
    for (let d = 0; d < 4; d++) {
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
        const raw = section.slice(start, finish),
          cell = rows[d]!.oGio[h]!;
        expect(raw.includes('五不'), headings[d]! + hours[h]!).toBe(cell.nguBatNgo);
        if (cell.nguBatNgo) forbidden++;
        if (names[cell.thanGio]!.some((x) => raw.includes(x))) {
          expect(cell.trangThaiHan).toBe('HAN_LIEN_CHU');
          contiguous++;
        } else {
          split++;
          if (d === 1 && h === 6) {
            expect(raw).toContain('天乙貴人牢/日害');
            expect(raw).toContain('天');
            expect(cell.trangThaiHan).toBe('HAN_BO_CUC_TACH_THIEN_LAO');
          } else if (d === 2 && h === 3) {
            expect(raw).toContain('天乙貴人雀/路空');
            expect(raw).toContain('朱');
            expect(cell.trangThaiHan).toBe('HAN_BO_CUC_TACH_CHU_TUOC');
          } else if (d === 3 && h === 10) {
            expect(raw).toContain('天官貴人牢日合/路空');
            expect(raw).toContain('天');
            expect(cell.trangThaiHan).toBe('HAN_BO_CUC_TACH_THIEN_LAO');
          } else throw new Error('Unregistered Hán glyph split ' + headings[d]! + hours[h]!);
        }
      }
    }
    expect([contiguous, split, forbidden]).toEqual([45, 3, 5]);
    expect(rows.map((row) => row.oGio.filter((c) => c.nguBatNgo).map((c) => c.chiGio))).toEqual([
      [DiaChi.TY, DiaChi.TUAT],
      [DiaChi.DAU],
      [DiaChi.THAN],
      [DiaChi.MUI],
    ]);
  });
  it('one shared hour engine matches 48 Vietnamese source facts', () => {
    expect(kiemTraNamDong37_40Q32()).toEqual([]);
    expect(rows.reduce((n, row) => n + row.oGio.length, 0)).toBe(48);
  });
  it('rejects forged day, hour, Hán layout marker, page, source scope and hour verdict', () => {
    const first = rows[0]!;
    for (const patch of [
      { id: 'Q32:KY_HOI' },
      { folioHan: 'FAKE' },
      { trangInViet: [666, 668] },
      { trangPdfViet: [669, 671] },
      { sourceScope: 'VERDICT' },
      { duocPhepKetLuanNgay: true },
      { duocPhepKetLuanGio: true },
      { oGio: first.oGio.slice(1) },
      { oGio: first.oGio.map((x, i) => (i === 0 ? { ...x, nguBatNgo: false } : x)) },
      { oGio: first.oGio.map((x, i) => (i === 0 ? { ...x, thanGio: 'THIEN_LAO' } : x)) },
    ]) {
      expect(
        kiemTraNamDong37_40Q32([{ ...first, ...patch }, ...rows.slice(1)] as typeof rows),
      ).not.toEqual([]);
    }
    expect(kiemTraNamDong37_40Q32([...rows].reverse())).not.toEqual([]);
    let runs = 0;
    const wrong = (arg: Parameters<typeof xetCacGioTrongNgay>[0]): readonly GioDuocChon[] => {
      runs++;
      return xetCacGioTrongNgay(arg).map((h) =>
        h.chiGio === DiaChi.TY ? { ...h, thanHoangHac: { ...h.thanHoangHac, ma: 'CAU_TRAN' } } : h,
      );
    };
    expect(kiemTraNamDong37_40Q32(rows, wrong)).not.toEqual([]);
    expect(runs).toBe(4);
    expect(
      kiemTraNamDong37_40Q32([
        {
          ...rows[1]!,
          oGio: rows[1]!.oGio.map((c, i) => (i === 6 ? { ...c, trangThaiHan: 'HAN_LIEN_CHU' } : c)),
        },
        ...rows.slice(1),
      ] as typeof rows),
    ).not.toEqual([]);
  });
});
