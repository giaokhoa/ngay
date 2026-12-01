import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';
import { NAM_DONG_56_60_Q32, kiemTraNamDong56_60Q32 } from './q32-hours-56-60-source';

const bytes = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_031.txt'));
const han = bytes.toString('utf8');
const headings = ['己未', '庚申', '辛酉', '壬戌', '癸亥', '貴登天門時定局'] as const;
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
const rows = NAM_DONG_56_60_Q32;

describe('D2.4 final Q32 five original days Kỷ Mùi–Quý Hợi PDF678–679/in675–676', () => {
  it('pins final five rows and Hán archive without licensing any date/hour verdict', () => {
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce',
    );
    expect(rows).toHaveLength(5);
    expect(
      rows.every(
        (r) =>
          JSON.stringify(r.trangInViet) === '[675,676]' &&
          JSON.stringify(r.trangPdfViet) === '[678,679]' &&
          !r.duocPhepKetLuanGio &&
          !r.duocPhepKetLuanNgay,
      ),
    ).toBe(true);
    expect(kiemTraNamDong56_60Q32()).toEqual([]);
  });
  it('compares every one of 60 scanned Vietnamese God cells with Hán and 7 五不, preserving six layout splits and one absent 玉堂', () => {
    let contiguous = 0,
      split = 0,
      missing = 0,
      nbn = 0;
    for (let d = 0; d < 5; d++) {
      const start = han.indexOf(headings[d] + '日十二時¶');
      const end =
        d < 4
          ? han.indexOf(headings[d + 1] + '日十二時¶')
          : han.indexOf(headings[5] + '¶', start + 1);
      expect(start).toBeGreaterThanOrEqual(0);
      expect(end).toBeGreaterThan(start);
      const src = han.slice(start, end);
      let cursor = 0;
      for (let h = 0; h < 12; h++) {
        const pos = src.indexOf(hours[h] + '時', cursor),
          finish = h === 11 ? src.length : src.indexOf(hours[h + 1] + '時', pos + 2);
        expect(pos).toBeGreaterThanOrEqual(cursor);
        expect(finish).toBeGreaterThan(pos);
        cursor = finish;
        const raw = src.slice(pos, finish),
          cell = rows[d]!.oGio[h]!;
        expect(raw.includes('五不'), headings[d]! + hours[h]!).toBe(cell.nguBatNgo);
        if (cell.nguBatNgo) nbn++;
        if (names[cell.thanGio]!.some((g) => raw.includes(g))) {
          expect(cell.trangThaiHan).toBe('HAN_LIEN_CHU');
          contiguous++;
          continue;
        }
        if (d === 0 && h === 0) {
          expect(raw).toContain('天乙貴人刑/日害');
          expect(raw).toContain('天');
          expect(cell.trangThaiHan).toBe('HAN_BO_CUC_TACH_THIEN_HINH');
          split++;
        } else if (d === 1 && h === 6) {
          expect(raw).toContain('天官貴人虎福星貴人/路空');
          expect(raw).toContain('白');
          expect(cell.trangThaiHan).toBe('HAN_BO_CUC_TACH_BACH_HO');
          split++;
        } else if (d === 1 && h === 7) {
          expect(raw).toContain('未時(天乙貴人/路空)');
          expect(raw).not.toContain('玉堂');
          expect(cell.trangThaiHan).toBe('HAN_THIEU_NGOC_DUONG');
          missing++;
        } else if (d === 2 && h === 5) {
          expect(raw).toContain('天官貴人雀福星貴人/路空');
          expect(raw).toContain('朱');
          expect(cell.trangThaiHan).toBe('HAN_BO_CUC_TACH_CHU_TUOC');
          split++;
        } else if (d === 3 && h === 3) {
          expect(raw).toContain('天乙貴人陳日合/路空');
          expect(raw).toContain('勾');
          expect(cell.trangThaiHan).toBe('HAN_BO_CUC_TACH_CAU_TRAN');
          split++;
        } else if (d === 3 && h === 7) {
          expect(raw).toContain('天官貴人雀/日刑');
          expect(raw).toContain('朱');
          expect(cell.trangThaiHan).toBe('HAN_BO_CUC_TACH_CHU_TUOC');
          split++;
        } else if (d === 4 && h === 5) {
          expect(raw).toContain('天乙貴人陳日馬/日破');
          expect(raw).toContain('勾');
          expect(cell.trangThaiHan).toBe('HAN_BO_CUC_TACH_CAU_TRAN');
          split++;
        } else throw new Error('Unregistered Hán God discrepancy ' + headings[d]! + hours[h]!);
      }
    }
    expect([contiguous, split, missing, nbn]).toEqual([53, 6, 1, 7]);
    expect(
      rows.map((row) => row.oGio.filter((cell) => cell.nguBatNgo).map((cell) => cell.chiGio)),
    ).toEqual([
      [DiaChi.SUU, DiaChi.HOI],
      [DiaChi.TY, DiaChi.TUAT],
      [DiaChi.DAU],
      [DiaChi.THAN],
      [DiaChi.MUI],
    ]);
  });
  it('all 60 original Vietnamese hour-god and 五不 facts agree with ONE existing engine', () => {
    expect(kiemTraNamDong56_60Q32()).toEqual([]);
    expect(rows.reduce((sum, row) => sum + row.oGio.length, 0)).toBe(60);
  });
  it('refuses tampered sources, Hán status, hour names, 五不, false good-day/hour permissions and corrupted engine', () => {
    const first = rows[0]!;
    for (const patch of [
      { id: 'FAKE' },
      { folioHan: 'FAKE' },
      { trangInViet: [675, 677] },
      { trangPdfViet: [678, 680] },
      { sourceScope: 'DECISION' },
      { duocPhepKetLuanNgay: true },
      { duocPhepKetLuanGio: true },
      { oGio: first.oGio.slice(1) },
      { oGio: first.oGio.map((c, i) => (i === 0 ? { ...c, thanGio: 'CHU_TUOC' } : c)) },
      { oGio: first.oGio.map((c, i) => (i === 1 ? { ...c, nguBatNgo: false } : c)) },
      { oGio: first.oGio.map((c, i) => (i === 0 ? { ...c, trangThaiHan: 'HAN_LIEN_CHU' } : c)) },
    ])
      expect(
        kiemTraNamDong56_60Q32([{ ...first, ...patch }, ...rows.slice(1)] as typeof rows),
      ).not.toEqual([]);
    expect(kiemTraNamDong56_60Q32([...rows].reverse())).not.toEqual([]);
    expect(
      kiemTraNamDong56_60Q32(
        rows.map((r, d) =>
          d === 1
            ? {
                ...r,
                oGio: r.oGio.map((c, i) => (i === 7 ? { ...c, trangThaiHan: 'HAN_LIEN_CHU' } : c)),
              }
            : r,
        ) as typeof rows,
      ),
    ).not.toEqual([]);
    let calls = 0;
    const wrong = (arg: Parameters<typeof xetCacGioTrongNgay>[0]): readonly GioDuocChon[] => {
      calls++;
      return xetCacGioTrongNgay(arg).map((c) =>
        c.chiGio === DiaChi.TY ? { ...c, thanHoangHac: { ...c.thanHoangHac, ma: 'CAU_TRAN' } } : c,
      );
    };
    expect(kiemTraNamDong56_60Q32(rows, wrong)).not.toEqual([]);
    expect(calls).toBe(5);
  });
});
