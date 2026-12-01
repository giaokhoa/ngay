import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';
import { NAM_DONG_11_15_Q32, kiemTraNamDong11_15Q32 } from './q32-hours-11-15-source';

const data = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_031.txt'));
const han = data.toString('utf8');
const rows = NAM_DONG_11_15_Q32;

describe('D2.4 Q32: directly checked original-book hour rows 11–15, no selection oracle', () => {
  it('pins Hán SHA and five day headings following 10th row, source-scoped 12 hours each', () => {
    expect(createHash('sha256').update(data).digest('hex')).toBe(
      '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce',
    );
    expect(HAN_CORPUS_MANIFEST.find((r) => r.quyen === 32)).toMatchObject({
      tep: 'KR3g0051_031.txt',
      sha256: '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce',
    });
    const headings = [
      '甲戌日十二時',
      '乙亥日十二時',
      '丙子日十二時',
      '丁丑日十二時',
      '戊寅日十二時',
      '己夘日十二時',
    ];
    const at = headings.map((x) => han.indexOf(x));
    expect(at.every((x) => x > 0)).toBe(true);
    expect(at).toEqual([...at].sort((a, b) => a - b));
    expect(rows).toHaveLength(5);
    expect(rows.map((r) => r.id)).toEqual([
      'Q32:GIAP_TUAT',
      'Q32:AT_HOI',
      'Q32:BINH_TY',
      'Q32:DINH_SUU',
      'Q32:MAU_DAN',
    ]);
    expect(kiemTraNamDong11_15Q32()).toEqual([]);
  });
  it('five original Hán 五不遇 marks appear at source day+hour, not calculated Yi/Ji', () => {
    const heads = [
      '甲戌日十二時',
      '乙亥日十二時',
      '丙子日十二時',
      '丁丑日十二時',
      '戊寅日十二時',
      '己夘日十二時',
    ];
    const hours = [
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
    let count = 0;
    for (let d = 0; d < 5; d++) {
      const text = han.split(heads[d] + '¶')[1]!.split(heads[d + 1]!)[0]!;
      let cursor = 0;
      for (let h = 0; h < 12; h++) {
        const start = text.indexOf(hours[h]!, cursor);
        const end = h === 11 ? text.length : text.indexOf(hours[h + 1]!, start + 2);
        expect(start).toBeGreaterThanOrEqual(0);
        expect(end).toBeGreaterThan(start);
        cursor = end;
        const original = text.slice(start, end);
        const expectFive = rows[d]!.oGio[h]!.nguBatNgo;
        expect(original.includes('五不'), heads[d] + ':' + hours[h]).toBe(expectFive);
        if (expectFive) count++;
      }
      expect(rows[d]!.trangInViet).toEqual([657, 658]);
      expect(rows[d]!.trangPdfViet).toEqual([660, 661]);
      expect(rows[d]!.duocPhepKetLuanGio).toBe(false);
      expect(rows[d]!.duocPhepKetLuanNgay).toBe(false);
    }
    expect(count).toBe(5);
    expect(rows.map((row) => row.oGio.find((cell) => cell.nguBatNgo)?.chiGio)).toEqual([
      DiaChi.NGO,
      DiaChi.TI,
      DiaChi.THIN,
      DiaChi.MAO,
      DiaChi.DAN,
    ]);
  });

  it('all 60 source hour-officer labels were read from Vietnamese and equal ONE existing engine', () => {
    let count = 0;
    for (const row of rows) {
      const result = xetCacGioTrongNgay({
        canChiNgay: row.canChiNgay,
        canChiNam: { can: ThienCan.GIAP, chi: DiaChi.DAN },
        canChiThang: { can: ThienCan.BINH, chi: DiaChi.MAO },
        nguoiLienQuan: [],
      });
      expect(result).toHaveLength(12);
      for (let h = 0; h < 12; h++) {
        const expected = row.oGio[h]!;
        expect(expected.chiGio).toBe(DIA_CHI_THEO_THU_TU[h]);
        expect(result[h]!.thanHoangHac.ma).toBe(expected.thanGio);
        expect(result[h]!.lyDoTranh.includes('Ngũ Bất Ngộ')).toBe(expected.nguBatNgo);
        count++;
      }
    }
    expect(count).toBe(60);
  });

  it('independent 60 original Hán hour-local god glyphs, preserve layout split and actual mismatch', () => {
    const headings = [
      '甲戌日十二時',
      '乙亥日十二時',
      '丙子日十二時',
      '丁丑日十二時',
      '戊寅日十二時',
      '己夘日十二時',
    ];
    const hours = [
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
    const gods: Record<string, readonly string[]> = {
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
    const lacks: string[] = [];
    let exact = 0;
    for (let d = 0; d < 5; d++) {
      const body = han.split(headings[d] + '¶')[1]!.split(headings[d + 1]!)[0]!;
      let cursor = 0;
      for (let h = 0; h < 12; h++) {
        const start = body.indexOf(hours[h]!, cursor);
        expect(start).toBeGreaterThanOrEqual(0);
        const end = h < 11 ? body.indexOf(hours[h + 1]!, start + 2) : body.length;
        expect(end).toBeGreaterThan(start);
        const cell = body.slice(start, end);
        cursor = end;
        const god = rows[d]!.oGio[h]!.thanGio;
        if (gods[god]!.some((g) => cell.includes(g))) exact++;
        else lacks.push(headings[d] + ':' + hours[h] + ':' + god + ':' + cell.slice(0, 42));
      }
    }
    // Source-sensitive status is established from the exact observed
    // graph distribution, not the operational hour cycle.
    expect(lacks).toHaveLength(4);
    for (const graph of [
      '甲戌日十二時:未時:CHU_TUOC:未時(天乙貴人雀/日刑  朱)',
      '乙亥日十二時:巳時:CAU_TRAN:巳時(日馬遇/五不)　(日破/)　(旬陳/)',
      '乙亥日十二時:申時:THIEN_HINH:申時(天乙貴人刑天官貴人/日害  天',
      '戊寅日十二時:申時:THIEN_LAO:申時(福星貴人牢日馬空/日破  天',
    ])
      expect(lacks.some((x) => x.includes(graph))).toBe(true);
    const states = rows.flatMap((row) => row.oGio.map((cell) => cell.doiChieuHan));
    expect(states.filter((state) => state === 'CO_TEN_THAN_GIO')).toHaveLength(56);
    expect(states.filter((state) => state === 'HAN_BO_CUC_TACH_CHU')).toHaveLength(3);
    expect(states.filter((state) => state === 'HAN_GHI_TUAN_TRAN_KHAC_CAU_TRAN')).toHaveLength(1);
    expect(rows[1]!.oGio[5]).toMatchObject({
      thanGio: 'CAU_TRAN',
      doiChieuHan: 'HAN_GHI_TUAN_TRAN_KHAC_CAU_TRAN',
    });
    expect(exact).toBe(56);
  });

  it('no source-table mutation, missing row/hour or forged good-hour license can pass', () => {
    expect(kiemTraNamDong11_15Q32()).toEqual([]);
    for (const patch of [
      { duocPhepKetLuanGio: true },
      { duocPhepKetLuanNgay: true },
      { folioHan: 'WYG_031-1a' },
      { trangInViet: [655, 656] },
      { trangPdfViet: [657, 658] },
      { scope: 'CHO_PHEP_CHON_GIO' },
      { canChiNgay: { can: ThienCan.GIAP, chi: DiaChi.TY } },
      { oGio: rows[0]!.oGio.slice(1) },
      {
        oGio: rows[0]!.oGio.map((cell, i) =>
          i === 7 ? { ...cell, doiChieuHan: 'CO_TEN_THAN_GIO' } : cell,
        ),
      },
      {
        oGio: rows[0]!.oGio.map((cell, i) => (i === 2 ? { ...cell, thanGio: 'BAO_QUANG' } : cell)),
      },
      { oGio: rows[0]!.oGio.map((cell, i) => (i === 6 ? { ...cell, nguBatNgo: false } : cell)) },
    ]) {
      const altered = [{ ...rows[0]!, ...patch }, ...rows.slice(1)];
      expect(kiemTraNamDong11_15Q32(altered as typeof rows)).not.toEqual([]);
    }
    expect(kiemTraNamDong11_15Q32(rows.slice(1))).not.toEqual([]);
    expect(kiemTraNamDong11_15Q32([...rows].reverse())).not.toEqual([]);
    let seen = 0;
    const hacked = (input: Parameters<typeof xetCacGioTrongNgay>[0]): readonly GioDuocChon[] => {
      seen++;
      return xetCacGioTrongNgay(input).map((cell) =>
        cell.chiGio === DiaChi.NGO
          ? { ...cell, thanHoangHac: { ...cell.thanHoangHac, ma: 'BAO_QUANG' } }
          : cell,
      );
    };
    expect(kiemTraNamDong11_15Q32(rows, hacked)).not.toEqual([]);
    expect(seen).toBe(5);
  });
});
