import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';
import {
  NAM_DONG_DAU_NHAT_BIEU_Q32,
  kiemTraNamDongDauQ32,
} from './q32-first-five-hour-rows-source';

const original = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_031.txt'),
);
const han = original.toString('utf8');
const rows = NAM_DONG_DAU_NHAT_BIEU_Q32;

describe('D2.4 original Q32 first five rows: 60 source cells from printed Vietnamese and pinned Hán', () => {
  it('checks exact archival Hán revision, first five contiguous row headings, and WYG folios', () => {
    const sha = createHash('sha256').update(original).digest('hex');
    expect(original.length).toBe(50573);
    expect(sha).toBe('6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce');
    expect(HAN_CORPUS_MANIFEST.find((item) => item.quyen === 32)).toMatchObject({
      tep: 'KR3g0051_031.txt',
      sha256: sha,
    });
    const exactHeadings = [
      '甲子日十二時',
      '乙丑日十二時',
      '丙寅日十二時',
      '丁夘日十二時',
      '戊辰日十二時',
    ];
    const seenAt = exactHeadings.map((head) => han.indexOf(head));
    expect(seenAt.every((pos) => pos > 0)).toBe(true);
    expect(seenAt).toEqual([...seenAt].sort((a, b) => a - b));
    expect(han).toContain('<pb:KR3g0051_WYG_031-2a>¶');
    expect(han).toContain('<pb:KR3g0051_WYG_031-2b>¶');
    expect(han).toContain('<pb:KR3g0051_WYG_031-3a>¶');
    expect(han).toContain('<pb:KR3g0051_WYG_031-3b>¶');
    expect(han).toContain('<pb:KR3g0051_WYG_031-4a>¶');
    expect(rows.map((row) => row.id)).toEqual([
      'Q32:GIAP_TY',
      'Q32:AT_SUU',
      'Q32:BINH_DAN',
      'Q32:DINH_MAO',
      'Q32:MAU_THIN',
    ]);
    expect(kiemTraNamDongDauQ32()).toEqual([]);
  });

  it('five Ngũ Bất Ngộ are explicitly printed in BOTH books at the correct cells', () => {
    const snippets = [
      '午時(司命/日破)\u3000(五不遇/)',
      '巳時(玉堂遇/五不)',
      '辰時(金匱遇/五不)',
      '夘時(日建遇明堂空/五不',
      '寅時(日馬遇司命/五不)',
    ];
    // Some Hán rows use spacing/folio variations: use these exact
    // local phrases independently of the operational table formula.
    for (const line of snippets) {
      expect(han).toContain(line);
    }
    expect(rows.map((row) => row.oGio.find((cell) => cell.nguBatNgo)?.chiGio)).toEqual([
      DiaChi.NGO,
      DiaChi.TI,
      DiaChi.THIN,
      DiaChi.MAO,
      DiaChi.DAN,
    ]);
    for (const row of rows) {
      expect(row.oGio.filter((cell) => cell.nguBatNgo)).toHaveLength(1);
      expect(row.duocKetLuanGio).toBe(false);
      expect(row.duocKetLuanNgay).toBe(false);
      expect(row.coDu60OChua).toBe(false);
      expect(row.trangInViet).toEqual([653, 654]);
      expect(row.trangPdfViet).toEqual([656, 657]);
    }
    expect(rows[4]?.canChiNgay).toEqual({ can: ThienCan.MAU, chi: DiaChi.THIN });
    expect(
      rows
        .flatMap((row) => row.oGio)
        .filter((cell) => cell.xacMinhThanGioHan === 'CHI_CO_BAN_VIET_HAN_THIEU_TU_MENH'),
    ).toHaveLength(1);
    expect(rows[4]?.oGio[2]).toMatchObject({
      chiGio: DiaChi.DAN,
      thanGio: 'TU_MENH',
      nguBatNgo: true,
    });
  });

  it('also checks all 60 original Hán hour-local god glyphs, with three explicitly split Hán layouts', () => {
    const headings = [
      '甲子日十二時',
      '乙丑日十二時',
      '丙寅日十二時',
      '丁夘日十二時',
      '戊辰日十二時',
      '己巳日十二時',
    ];
    const hourLabels = [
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
    const hanGod: Record<string, readonly string[]> = {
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
    let exactHan = 0;
    let splitHan = 0;
    const missing: string[] = [];
    for (let day = 0; day < 5; day++) {
      const part = han.split(headings[day] + '¶')[1]!.split(headings[day + 1]!)[0]!;
      let cursor = 0;
      for (let hour = 0; hour < 12; hour++) {
        const start = part.indexOf(hourLabels[hour]!, cursor);
        expect(
          start,
          'missing Hán hour ' + headings[day] + ' ' + hourLabels[hour],
        ).toBeGreaterThanOrEqual(0);
        const next = hour < 11 ? part.indexOf(hourLabels[hour + 1]!, start + 2) : part.length;
        expect(next).toBeGreaterThan(start);
        const cell = part.slice(start, next);
        cursor = next;
        const god = rows[day]!.oGio[hour]!.thanGio;
        if ((day === 0 && hour === 7) || (day === 4 && hour === 3)) {
          // WYG_031-2a/3b splits 勾陳 after a preceding
          // celestial official: "貴人陳/日害 勾" and "貴人陳/日害 勾".
          // Neither pair is a literal contiguous 勾陳 source token.
          expect(cell).toContain('勾');
          expect(cell).toContain('陳');
          expect(cell).not.toContain('勾陳');
          splitHan++;
        } else if (day === 4 && hour === 1) {
          // WYG_031-3b printed "天乙貴人武/路空  元":
          // text layout splits 元武. Do NOT invent a contiguous Hán word.
          expect(cell).toContain('武');
          expect(cell).toContain('元');
          expect(cell).not.toContain('元武');
          splitHan++;
        } else {
          if (hanGod[god]?.some((graph) => cell.includes(graph))) {
            exactHan++;
          } else {
            missing.push(headings[day] + ':' + hourLabels[hour] + ':' + god);
          }
        }
      }
    }
    // Actual discrepancy, NOT a failed test to be "corrected" with fake Hán:
    // Vietnamese T2 p654/PDF657: Bính Dần giờ Tuất has Tư Mệnh,
    // pinned Hán WYG_031-3a has only 戌時(福星貴人/旬空).
    expect(missing).toEqual(['丙寅日十二時:戌時:TU_MENH']);
    expect(rows[2]!.oGio[10]).toMatchObject({
      chiGio: DiaChi.TUAT,
      thanGio: 'TU_MENH',
      xacMinhThanGioHan: 'CHI_CO_BAN_VIET_HAN_THIEU_TU_MENH',
    });
    expect(exactHan).toBe(56);
    expect(splitHan).toBe(3);
  });

  it('all 60 independently transcribed hour officers exactly match shared Q32 runtime', () => {
    let inspected = 0;
    const originalGods = [
      [
        'KIM_QUY',
        'BAO_QUANG',
        'BACH_HO',
        'NGOC_DUONG',
        'THIEN_LAO',
        'HUYEN_VU',
        'TU_MENH',
        'CAU_TRAN',
        'THANH_LONG',
        'MINH_DUONG',
        'THIEN_HINH',
        'CHU_TUOC',
      ],
      [
        'THIEN_HINH',
        'CHU_TUOC',
        'KIM_QUY',
        'BAO_QUANG',
        'BACH_HO',
        'NGOC_DUONG',
        'THIEN_LAO',
        'HUYEN_VU',
        'TU_MENH',
        'CAU_TRAN',
        'THANH_LONG',
        'MINH_DUONG',
      ],
      [
        'THANH_LONG',
        'MINH_DUONG',
        'THIEN_HINH',
        'CHU_TUOC',
        'KIM_QUY',
        'BAO_QUANG',
        'BACH_HO',
        'NGOC_DUONG',
        'THIEN_LAO',
        'HUYEN_VU',
        'TU_MENH',
        'CAU_TRAN',
      ],
      [
        'TU_MENH',
        'CAU_TRAN',
        'THANH_LONG',
        'MINH_DUONG',
        'THIEN_HINH',
        'CHU_TUOC',
        'KIM_QUY',
        'BAO_QUANG',
        'BACH_HO',
        'NGOC_DUONG',
        'THIEN_LAO',
        'HUYEN_VU',
      ],
      [
        'THIEN_LAO',
        'HUYEN_VU',
        'TU_MENH',
        'CAU_TRAN',
        'THANH_LONG',
        'MINH_DUONG',
        'THIEN_HINH',
        'CHU_TUOC',
        'KIM_QUY',
        'BAO_QUANG',
        'BACH_HO',
        'NGOC_DUONG',
      ],
    ];
    for (let d = 0; d < 5; d++) {
      const source = rows[d]!;
      const actual = xetCacGioTrongNgay({
        canChiNgay: source.canChiNgay,
        canChiNam: { can: ThienCan.GIAP, chi: DiaChi.DAN },
        canChiThang: { can: ThienCan.BINH, chi: DiaChi.MAO },
        nguoiLienQuan: [],
      });
      expect(actual).toHaveLength(12);
      for (let h = 0; h < 12; h++) {
        const row = source.oGio[h]!;
        expect(row.chiGio).toBe(DIA_CHI_THEO_THU_TU[h]);
        expect(row.thanGio).toBe(originalGods[d]![h]);
        expect(actual[h]!.thanHoangHac.ma).toBe(row.thanGio);
        expect(actual[h]!.lyDoTranh.includes('Ngũ Bất Ngộ')).toBe(row.nguBatNgo);
        inspected++;
      }
    }
    expect(inspected).toBe(60);
  });

  it('fail-closed on altered source row, missing hour, swapped god/Ngũ Bất Ngộ or fake oracle rights', () => {
    expect(kiemTraNamDongDauQ32(rows)).toEqual([]);
    for (const patch of [
      { duocKetLuanGio: true },
      { duocKetLuanNgay: true },
      { coDu60OChua: true },
      { folioHan: 'WYG_031-5b' },
      { trangInViet: [654, 655] },
      { trangPdfViet: [657, 658] },
      { canChiNgay: { can: ThienCan.AT, chi: DiaChi.SUU } },
      { maChungBan: 'DU_ORACLE_720_GIO' },
      { oGio: rows[0]!.oGio.slice(1) },
      {
        oGio: rows[0]!.oGio.map((item, h) =>
          h === 10 ? { ...item, xacMinhThanGioHan: 'CHI_CO_BAN_VIET_HAN_THIEU_TU_MENH' } : item,
        ),
      },
      { oGio: rows[0]!.oGio.map((cell, h) => (h === 6 ? { ...cell, nguBatNgo: false } : cell)) },
      { oGio: rows[0]!.oGio.map((cell, h) => (h === 1 ? { ...cell, thanGio: 'KIM_QUY' } : cell)) },
    ]) {
      const forged = [{ ...rows[0]!, ...patch }, ...rows.slice(1)];
      expect(kiemTraNamDongDauQ32(forged as typeof rows).length).toBeGreaterThan(0);
    }
    expect(kiemTraNamDongDauQ32(rows.slice(1))).not.toEqual([]);
    expect(kiemTraNamDongDauQ32([...rows].reverse())).not.toEqual([]);
    expect(kiemTraNamDongDauQ32([...rows, rows[0]!])).not.toEqual([]);
  });

  it('source-falsifying implementation change fails without a second day/hour evaluator', () => {
    const actual = xetCacGioTrongNgay;
    let count = 0;
    const corrupt = (input: Parameters<typeof actual>[0]): readonly GioDuocChon[] => {
      count++;
      return actual(input).map((row) =>
        row.chiGio === DiaChi.NGO
          ? { ...row, thanHoangHac: { ...row.thanHoangHac, ma: 'THIEN_LAO' } }
          : row,
      );
    };
    expect(kiemTraNamDongDauQ32(rows, corrupt)).not.toEqual([]);
    expect(count).toBe(5);
  });
});
