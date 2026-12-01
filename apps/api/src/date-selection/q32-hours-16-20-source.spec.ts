import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';
import { NAM_DONG_16_20_Q32, kiemTraNamDong16_20Q32 } from './q32-hours-16-20-source';

const bytes = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_031.txt'));
const han = bytes.toString('utf8');
const rows = NAM_DONG_16_20_Q32;
const titles = [
  '己夘日十二時',
  '庚辰日十二時',
  '辛巳日十二時',
  '壬午日十二時',
  '癸未日十二時',
  '甲申日十二時',
];
const hour = [
  '子時',
  '丑時',
  '寅時',
  '夘時',
  '辰時',
  '巳時',
  '午時',
  '未時',
  '申時',
  '酉時',
  '戌時',
  '亥時',
];

describe('D2.4 Q32 16–20: original Việt two-page hour table, pinned Hán comparison', () => {
  it('source pin SHA, five Hán headings and no false clearance for any hour/day', () => {
    const sha = createHash('sha256').update(bytes).digest('hex');
    expect(sha).toBe('6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce');
    expect(HAN_CORPUS_MANIFEST.find((x) => x.quyen === 32)).toMatchObject({
      tep: 'KR3g0051_031.txt',
      sha256: sha,
    });
    const at = titles.map((t) => han.indexOf(t));
    expect(at.every((pos) => pos > 0)).toBe(true);
    expect(at).toEqual([...at].sort((a, b) => a - b));
    expect(rows).toHaveLength(5);
    expect(
      rows.every((r) => r.duocPhepKetLuanNgay === false && r.duocPhepKetLuanGio === false),
    ).toBe(true);
    expect(kiemTraNamDong16_20Q32()).toEqual([]);
  });
  it('7 五不遇 Hán graph witnesses across 60 independently located original hour cells', () => {
    let num = 0;
    for (let d = 0; d < 5; d++) {
      const original = han.split(titles[d] + '¶')[1]!.split(titles[d + 1]!)[0]!;
      let cursor = 0;
      for (let h = 0; h < 12; h++) {
        const start = original.indexOf(hour[h]!, cursor);
        expect(start).toBeGreaterThanOrEqual(0);
        const end = h < 11 ? original.indexOf(hour[h + 1]!, start + 2) : original.length;
        expect(end).toBeGreaterThan(start);
        cursor = end;
        const cell = original.slice(start, end),
          expected = rows[d]!.oGio[h]!;
        expect(cell.includes('五不'), titles[d] + ':' + hour[h]).toBe(expected.nguBatNgo);
        if (expected.nguBatNgo) num++;
      }
      expect(rows[d]!.trangInViet).toEqual([659, 660]);
      expect(rows[d]!.trangPdfViet).toEqual([662, 663]);
    }
    expect(num).toBe(7);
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
  it('one hour engine matches all 60 Vietnamese source god/Ngũ Bất Ngộ facts', () => {
    let n = 0;
    for (const row of rows) {
      const out = xetCacGioTrongNgay({
        canChiNgay: row.canChiNgay,
        canChiNam: { can: ThienCan.GIAP, chi: DiaChi.DAN },
        canChiThang: { can: ThienCan.BINH, chi: DiaChi.MAO },
        nguoiLienQuan: [],
      });
      expect(out).toHaveLength(12);
      for (let h = 0; h < 12; h++) {
        const x = row.oGio[h]!,
          y = out[h]!;
        expect(x.chiGio).toBe(DIA_CHI_THEO_THU_TU[h]);
        expect(y.thanHoangHac.ma).toBe(x.thanGio);
        expect(y.lyDoTranh.includes('Ngũ Bất Ngộ')).toBe(x.nguBatNgo);
        n++;
      }
    }
    expect(n).toBe(60);
  });
  it('60 local Hán God names: missing contiguous graphs are recorded by source cell', () => {
    const symbols: Record<string, readonly string[]> = {
      THANH_LONG: ['青龍'],
      MINH_DUONG: ['明堂'],
      THIEN_HINH: ['天刑'],
      CHU_TUOC: ['朱雀'],
      KIM_QUY: ['金匱'],
      BAO_QUANG: ['寳光', '寶光'],
      BACH_HO: ['白虎'],
      NGOC_DUONG: ['玉堂'],
      THIEN_LAO: ['天牢'],
      HUYEN_VU: ['元武', '玄武'],
      TU_MENH: ['司命'],
      CAU_TRAN: ['勾陳'],
    };
    const missing: string[] = [];
    let count = 0;
    for (let d = 0; d < 5; d++) {
      const original = han.split(titles[d] + '¶')[1]!.split(titles[d + 1]!)[0]!;
      let cursor = 0;
      for (let h = 0; h < 12; h++) {
        const start = original.indexOf(hour[h]!, cursor);
        expect(start).toBeGreaterThanOrEqual(0);
        const end = h < 11 ? original.indexOf(hour[h + 1]!, start + 2) : original.length;
        expect(end).toBeGreaterThan(start);
        const cell = original.slice(start, end);
        cursor = end;
        const god = rows[d]!.oGio[h]!.thanGio;
        if (symbols[god]?.some((s) => cell.includes(s))) count++;
        else missing.push(titles[d] + ':' + hour[h] + ':' + god + ':' + cell.slice(0, 60));
      }
    }
    expect(missing).toHaveLength(6);
    for (const graph of [
      '己夘日十二時:未時:BAO_QUANG:未時(福星貴人/)',
      '己夘日十二時:申時:BACH_HO:申時(天乙貴人虎/路空  白)',
      '庚辰日十二時:午時:THIEN_HINH:午時(天官貴人刑福星貴人/路空  天)',
      '庚辰日十二時:未時:CHU_TUOC:未時(天乙貴人雀/路空  朱)',
      '辛巳日十二時:寅時:THIEN_LAO:寅時(天乙貴人牢/日害  天)',
      '辛巳日十二時:巳時:CAU_TRAN:巳時(天官貴人陳福星貴人/路空  勾)',
    ])
      expect(missing.some((cell) => cell.includes(graph))).toBe(true);
    const states = rows.flatMap((row) => row.oGio.map((cell) => cell.trangThaiHan));
    expect(states.filter((x) => x === 'CO_TEN_THAN_LIEN_CHU')).toHaveLength(54);
    expect(states.filter((x) => x === 'CHU_THAN_BO_CUC_TACH')).toHaveLength(5);
    expect(states.filter((x) => x === 'HAN_THIEU_BAO_QUANG')).toHaveLength(1);
    expect(rows[0]!.oGio[7]).toMatchObject({
      chiGio: DiaChi.MUI,
      thanGio: 'BAO_QUANG',
      trangThaiHan: 'HAN_THIEU_BAO_QUANG',
    });
    expect(count).toBe(54);
  });
  it('source scope, day identity, exact pages, flags and count are fail-closed', () => {
    expect(kiemTraNamDong16_20Q32()).toEqual([]);
    for (const patch of [
      { duocPhepKetLuanNgay: true },
      { duocPhepKetLuanGio: true },
      { sourceScope: 'DA_CO_GIO_TOT' },
      { trangInViet: [659, 661] },
      { trangPdfViet: [661, 663] },
      { folioHan: 'WYG_031-7a' },
      { id: 'Q32:KY_TI' },
      { canChiNgay: { can: ThienCan.KY, chi: DiaChi.TI } },
      { oGio: rows[0]!.oGio.slice(1) },
      { oGio: rows[0]!.oGio.map((x, i) => (i === 1 ? { ...x, nguBatNgo: false } : x)) },
      { oGio: rows[0]!.oGio.map((x, i) => (i === 0 ? { ...x, thanGio: 'CAU_TRAN' } : x)) },
      {
        oGio: rows[0]!.oGio.map((x, i) =>
          i === 8 ? { ...x, trangThaiHan: 'CO_TEN_THAN_LIEN_CHU' } : x,
        ),
      },
    ]) {
      const modified = [{ ...rows[0]!, ...patch }, ...rows.slice(1)];
      expect(kiemTraNamDong16_20Q32(modified as typeof rows)).not.toEqual([]);
    }
    expect(kiemTraNamDong16_20Q32(rows.slice(1))).not.toEqual([]);
    expect(kiemTraNamDong16_20Q32([...rows].reverse())).not.toEqual([]);
    let runs = 0;
    const wrong = (x: Parameters<typeof xetCacGioTrongNgay>[0]): readonly GioDuocChon[] => {
      runs++;
      return xetCacGioTrongNgay(x).map((row) =>
        row.chiGio === DiaChi.NGO
          ? { ...row, thanHoangHac: { ...row.thanHoangHac, ma: 'BACH_HO' } }
          : row,
      );
    };
    expect(kiemTraNamDong16_20Q32(rows, wrong)).not.toEqual([]);
    expect(runs).toBe(5);
  });
});
