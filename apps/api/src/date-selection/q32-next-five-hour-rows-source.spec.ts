import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';
import {
  NAM_DONG_TIEP_NHAT_BIEU_Q32,
  kiemTraNamDongTiepQ32,
} from './q32-next-five-hour-rows-source';

const rows = NAM_DONG_TIEP_NHAT_BIEU_Q32;
const raw = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_031.txt'));
const han = raw.toString('utf8');

describe('D2.4: five additional Q32 source rows Kỷ Tị through Quý Dậu', () => {
  it('pins exact Hán sha and five consecutive headings across WYG_031-4a..6a', () => {
    const sha = createHash('sha256').update(raw).digest('hex');
    expect(raw.length).toBe(50573);
    expect(sha).toBe('6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce');
    expect(HAN_CORPUS_MANIFEST.find((row) => row.quyen === 32)).toMatchObject({
      tep: 'KR3g0051_031.txt',
      sha256: sha,
    });
    const headings = [
      '己巳日十二時',
      '庚午日十二時',
      '辛未日十二時',
      '壬申日十二時',
      '癸酉日十二時',
      '甲戌日十二時',
    ];
    const positions = headings.map((x) => han.indexOf(x));
    expect(positions.every((x) => x > 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(rows.map((row) => row.id)).toEqual([
      'Q32:KY_TI',
      'Q32:CANH_NGO',
      'Q32:TAN_MUI',
      'Q32:NHAM_THAN',
      'Q32:QUY_DAU',
    ]);
    expect(kiemTraNamDongTiepQ32()).toEqual([]);
  });

  it('pins exactly seven Vietnamese Ngũ Bất Ngộ marks also visible as 五不 in pinned Hán cell text', () => {
    const known = [
      [DiaChi.SUU, DiaChi.HOI],
      [DiaChi.TY, DiaChi.TUAT],
      [DiaChi.DAU],
      [DiaChi.THAN],
      [DiaChi.MUI],
    ];
    const headings = [
      '己巳日十二時',
      '庚午日十二時',
      '辛未日十二時',
      '壬申日十二時',
      '癸酉日十二時',
      '甲戌日十二時',
    ];
    const chars = [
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
    let markers = 0;
    for (let d = 0; d < 5; d++) {
      const span = han.split(headings[d] + '¶')[1]!.split(headings[d + 1]!)[0]!;
      for (let i = 0; i < 12; i++) {
        const start = span.indexOf(chars[i]!);
        const next = i < 11 ? span.indexOf(chars[i + 1]!, start + 2) : span.length;
        expect(start).toBeGreaterThanOrEqual(0);
        expect(next).toBeGreaterThan(start);
        const text = span.slice(start, next);
        const expected = known[d]!.includes(DIA_CHI_THEO_THU_TU[i]!);
        expect(text.includes('五不'), headings[d] + ':' + chars[i]).toBe(expected);
        const cell = rows[d]!.oGio[i]!;
        expect(cell.nguBatNgo).toBe(expected);
        if (expected) markers++;
      }
      expect(rows[d]!.trangInViet).toEqual([655, 656]);
      expect(rows[d]!.trangPdfViet).toEqual([658, 659]);
      expect(rows[d]!.duocKetLuanGio).toBe(false);
      expect(rows[d]!.duocKetLuanNgay).toBe(false);
    }
    expect(markers).toBe(7);
  });

  it('60 Hán hour cells: 56 contiguous gods, 3 split Han-layout gods, 1 real 明空/Minh Đường disagreement', () => {
    const headings = [
      '己巳日十二時',
      '庚午日十二時',
      '辛未日十二時',
      '壬申日十二時',
      '癸酉日十二時',
      '甲戌日十二時',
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
    const god: Record<string, readonly string[]> = {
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
    let exact = 0,
      split = 0,
      diff = 0;
    for (let d = 0; d < 5; d++) {
      const span = han.split(headings[d] + '¶')[1]!.split(headings[d + 1]!)[0]!;
      let cursor = 0;
      for (let i = 0; i < 12; i++) {
        const start = span.indexOf(hour[i]!, cursor);
        expect(start).toBeGreaterThanOrEqual(0);
        const end = i < 11 ? span.indexOf(hour[i + 1]!, start + 2) : span.length;
        expect(end).toBeGreaterThan(start);
        const text = span.slice(start, end);
        cursor = end;
        const actual = rows[d]!.oGio[i]!;
        if (d === 1 && i === 9) {
          // Original Hán transcription "酉時(明空/)" at WYG_031-5a;
          // Vietnamese canonical clearly says Minh Đường.
          expect(text).toContain('明空');
          expect(text).not.toContain('明堂');
          expect(actual).toMatchObject({
            chiGio: DiaChi.DAU,
            thanGio: 'MINH_DUONG',
            xacMinhThanGioHan: 'HAN_GHI_MINH_KHONG_VIET_MINH_DUONG',
          });
          diff++;
        } else if ((d === 0 && i === 8) || (d === 1 && i === 7) || (d === 3 && i === 3)) {
          // Hán 5 printed grid splits 天刑, 勾陳, 朱雀:
          // shapes survive as individual glyphs but not contiguous word.
          const [a, b] = d === 0 ? ['天', '刑'] : d === 1 ? ['勾', '陳'] : ['朱', '雀'];
          expect(text).toContain(a);
          expect(text).toContain(b);
          expect(text).not.toContain(a + b);
          expect(actual.xacMinhThanGioHan).toBe('DONG_HAI_BAN');
          split++;
        } else {
          expect(
            god[actual.thanGio]?.some((v) => text.includes(v)),
            headings[d] + ':' + hour[i] + ':' + actual.thanGio,
          ).toBe(true);
          expect(actual.xacMinhThanGioHan).toBe('DONG_HAI_BAN');
          exact++;
        }
      }
    }
    expect(exact).toBe(56);
    expect(split).toBe(3);
    expect(diff).toBe(1);
  });

  it('60/60 Vietnamese hours are checked independently against ONE existing hour engine, never whole-day oracle', () => {
    let count = 0;
    const gods = [
      [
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
        'KIM_QUY',
        'BAO_QUANG',
      ],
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
    ] as const;
    for (let d = 0; d < 5; d++) {
      const row = rows[d]!;
      const output = xetCacGioTrongNgay({
        canChiNgay: row.canChiNgay,
        canChiNam: { can: ThienCan.GIAP, chi: DiaChi.DAN },
        canChiThang: { can: ThienCan.BINH, chi: DiaChi.MAO },
        nguoiLienQuan: [],
      });
      for (let h = 0; h < 12; h++) {
        const cell = row.oGio[h]!,
          actual = output[h]!;
        expect(cell.thanGio).toBe(gods[d]![h]);
        expect(actual.thanHoangHac.ma).toBe(cell.thanGio);
        expect(actual.lyDoTranh.includes('Ngũ Bất Ngộ')).toBe(cell.nguBatNgo);
        count++;
      }
    }
    expect(count).toBe(60);
  });

  it('fails closed on forged source pages, header, a wrong human witness, or false hour/day clearance', () => {
    expect(kiemTraNamDongTiepQ32()).toEqual([]);
    const sample = rows[1]!;
    for (const patch of [
      { canChiNgay: { can: ThienCan.CANH, chi: DiaChi.TY } },
      { id: 'Q32:CANH_TY' },
      { folioHan: 'WYG_031-5b' },
      { trangInViet: [654, 655] },
      { trangPdfViet: [657, 658] },
      { duocKetLuanGio: true },
      { duocKetLuanNgay: true },
      { phamVi: 'FULL_Q32_ORACLE' },
      { oGio: sample.oGio.slice(1) },
      {
        oGio: sample.oGio.map((cell, i) =>
          i === 9 ? { ...cell, xacMinhThanGioHan: 'DONG_HAI_BAN' } : cell,
        ),
      },
      { oGio: sample.oGio.map((cell, i) => (i === 10 ? { ...cell, nguBatNgo: false } : cell)) },
      { oGio: sample.oGio.map((cell, i) => (i === 9 ? { ...cell, thanGio: 'THIEN_LAO' } : cell)) },
    ]) {
      const changed = [rows[0]!, { ...sample, ...patch }, ...rows.slice(2)];
      expect(kiemTraNamDongTiepQ32(changed as typeof rows)).not.toEqual([]);
    }
    expect(kiemTraNamDongTiepQ32(rows.slice(1))).not.toEqual([]);
    expect(kiemTraNamDongTiepQ32([...rows].reverse())).not.toEqual([]);
  });

  it('rejects a falsified 12-hour runtime without a second ranking/evaluator engine', () => {
    let passes = 0;
    const falseEngine = (arg: Parameters<typeof xetCacGioTrongNgay>[0]): readonly GioDuocChon[] => {
      passes++;
      return xetCacGioTrongNgay(arg).map((item) =>
        item.chiGio === DiaChi.DAU
          ? { ...item, thanHoangHac: { ...item.thanHoangHac, ma: 'THIEN_LAO' } }
          : item,
      );
    };
    expect(kiemTraNamDongTiepQ32(rows, falseEngine)).not.toEqual([]);
    expect(passes).toBe(5);
  });
});
