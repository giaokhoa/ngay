import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { TenThanHoangHac } from './hoang-hac-dao';
import { NAM_DONG_DAU_NHAT_BIEU_Q32 } from './q32-first-five-hour-rows-source';
import { NAM_DONG_TIEP_NHAT_BIEU_Q32 } from './q32-next-five-hour-rows-source';
import { NAM_DONG_11_15_Q32 } from './q32-hours-11-15-source';
import { NAM_DONG_16_20_Q32 } from './q32-hours-16-20-source';
import { NAM_DONG_21_25_Q32 } from './q32-hours-21-25-source';
import { NAM_DONG_26_30_Q32 } from './q32-hours-26-30-source';
import { NAM_DONG_31_35_Q32 } from './q32-hours-31-35-source';
import { NAM_DONG_37_40_Q32 } from './q32-hours-37-40-source';
import { NAM_DONG_41_45_Q32 } from './q32-hours-41-45-source';
import { NAM_DONG_46_50_Q32 } from './q32-hours-46-50-source';
import { NAM_DONG_51_55_Q32 } from './q32-hours-51-55-source';
import { NAM_DONG_56_60_Q32 } from './q32-hours-56-60-source';
import { HAI_DONG_12_GIO_NGUON_Q32 } from './q32-two-hour-rows-original-proof';

/**
 * Independent oracle: read pinned Hán text at test time; NEVER obtain
 * expected hour labels/五不 from another production array or engine.
 * Canonical Vietnamese Q32 cells are input under test, not expected data.
 * Two exceptions where Hán explicitly differs are source-registered below.
 */
interface OQ32 {
  chiGio: DiaChi;
  thanGio: TenThanHoangHac;
  nguBatNgo: boolean;
}
interface DongQ32 {
  ngay: Readonly<CanChi>;
  oGio: readonly OQ32[];
}
const dongTu5 = (
  rows: readonly { canChiNgay: Readonly<CanChi>; oGio: readonly OQ32[] }[],
): DongQ32[] => rows.map((row) => ({ ngay: row.canChiNgay, oGio: row.oGio }));
const rows: readonly DongQ32[] = [
  ...dongTu5(NAM_DONG_DAU_NHAT_BIEU_Q32),
  ...dongTu5(NAM_DONG_TIEP_NHAT_BIEU_Q32),
  ...dongTu5(NAM_DONG_11_15_Q32),
  ...dongTu5(NAM_DONG_16_20_Q32),
  ...dongTu5(NAM_DONG_21_25_Q32),
  ...dongTu5(NAM_DONG_26_30_Q32),
  ...dongTu5(NAM_DONG_31_35_Q32),
  ...dongTu5(NAM_DONG_37_40_Q32),
  ...dongTu5(NAM_DONG_41_45_Q32),
  ...dongTu5(NAM_DONG_46_50_Q32),
  ...dongTu5(NAM_DONG_51_55_Q32),
  ...dongTu5(NAM_DONG_56_60_Q32),
  ...HAI_DONG_12_GIO_NGUON_Q32.map((r) => ({ ngay: r.ngayCanChi, oGio: r.oGio })),
];
const sourceBytes = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_031.txt'),
);
const originalHan = sourceBytes.toString('utf8');
const canHan = '甲乙丙丁戊己庚辛壬癸';
const chiHan = '子丑寅夘辰巳午未申酉戌亥';
const tenHan: Readonly<Record<TenThanHoangHac, readonly string[]>> = {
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
/** Hán says 天刑/朱雀; Vietnamese Q32 actually says 金匱/寳光. */
const HAI_SAI_KHAC_HAN_VIET: Readonly<Record<string, TenThanHoangHac>> = {
  '辛亥:戌': 'KIM_QUY',
  '辛亥:亥': 'BAO_QUANG',
};
interface ChungCuOHan {
  nguBatNgo: boolean;
  /** null: original Hán lacks an intact standard god label in this cell. */
  thanGioHan: TenThanHoangHac | null;
  text: string;
}
const fromHan = new Map<string, ChungCuOHan>();
const matches = [
  ...originalHan.matchAll(/([甲乙丙丁戊己庚辛壬癸巳][子丑寅夘辰巳午未申酉戌亥])日十二時¶/g),
];
for (let d = 0; d < matches.length; d++) {
  const heading = matches[d]!;
  const day = heading[1] === '巳亥' ? '己亥' : heading[1]!;
  const startDay = heading.index! + heading[0].length;
  // The first 貴登天門 label is BEFORE the Q32 hour table; find the one AFTER day 60.
  const endDay = matches[d + 1]?.index ?? originalHan.indexOf('貴登天門時定局¶', startDay);
  if (endDay <= startDay) throw new Error('Hán Q32 hours end marker missing for ' + day);
  const original = originalHan.slice(startDay, endDay);
  let cursor = 0;
  for (let h = 0; h < 12; h++) {
    const hour = chiHan[h]!;
    const begin = original.indexOf(hour + '時', cursor);
    const end = h === 11 ? original.length : original.indexOf(chiHan[h + 1]! + '時', begin + 2);
    if (begin < cursor || end <= begin)
      throw new Error('Hán Q32 hour order malformed: ' + day + ':' + hour);
    const fragment = original.slice(begin, end);
    cursor = end;
    const names = (Object.keys(tenHan) as TenThanHoangHac[]).filter((key) =>
      tenHan[key].some((han) => fragment.includes(han)),
    );
    if (names.length > 1) throw new Error('Hán Q32 has ambiguous competing complete God names');
    const key = day + ':' + hour;
    if (fromHan.has(key)) throw new Error('Hán Q32 duplicate day/hour ' + key);
    fromHan.set(key, {
      nguBatNgo: fragment.includes('五不'),
      thanGioHan: names[0] ?? null,
      text: fragment,
    });
  }
}
const dayKey = (row: DongQ32): string =>
  canHan[THIEN_CAN_THEO_THU_TU.indexOf(row.ngay.can)]! +
  chiHan[DIA_CHI_THEO_THU_TU.indexOf(row.ngay.chi)]!;

function kiemTraTheoVanBanHan(input: readonly DongQ32[]): {
  errors: readonly string[];
  coHan: number;
  giongThan: number;
  thanKhacHaiBan: number;
  thanKhongLienChu: number;
  thieuHangHan: number;
} {
  const errors: string[] = [];
  const dayKeys = new Set<string>();
  let coHan = 0;
  let giongThan = 0;
  let thanKhacHaiBan = 0;
  let thanKhongLienChu = 0;
  let thieuHangHan = 0;
  for (const row of input) {
    const day = dayKey(row);
    if (dayKeys.has(day)) errors.push('DAY DUPLICATE ' + day);
    dayKeys.add(day);
    if (row.oGio.length !== 12) errors.push('HOUR COUNT ' + day);
    for (let h = 0; h < 12; h++) {
      const god = row.oGio[h];
      const hour = chiHan[h]!;
      const key = day + ':' + hour;
      if (!god || god.chiGio !== DIA_CHI_THEO_THU_TU[h]) {
        errors.push('HOUR ORDER ' + key);
        continue;
      }
      const source = fromHan.get(key);
      if (!source) {
        thieuHangHan++;
        continue;
      }
      coHan++;
      if (source.nguBatNgo !== god.nguBatNgo) errors.push('NGU_BAT_NGO ' + key);
      if (source.thanGioHan === null) {
        thanKhongLienChu++;
      } else if (HAI_SAI_KHAC_HAN_VIET[key]) {
        thanKhacHaiBan++;
        if (god.thanGio !== HAI_SAI_KHAC_HAN_VIET[key]) errors.push('THAN_VIET_DI_BAN ' + key);
        if (source.thanGioHan === god.thanGio) errors.push('HAN_VIET_MUST_DIFFER ' + key);
      } else {
        giongThan++;
        if (source.thanGioHan !== god.thanGio) errors.push('THAN_HAN ' + key);
      }
    }
  }
  if (input.length !== 60 || dayKeys.size !== 60) errors.push('DAY COUNT');
  for (let i = 0; i < 60; i++) {
    const expected = canHan[i % 10]! + chiHan[i % 12]!;
    if (!dayKeys.has(expected)) errors.push('DAY MISSING ' + expected);
  }
  return { errors, coHan, giongThan, thanKhacHaiBan, thanKhongLienChu, thieuHangHan };
}

function thayO(
  rows: readonly DongQ32[],
  day: string,
  hourIndex: number,
  altered: OQ32,
): readonly DongQ32[] {
  return rows.map((row) =>
    dayKey(row) !== day
      ? row
      : { ...row, oGio: row.oGio.map((value, h) => (h === hourIndex ? altered : value)) },
  );
}

describe('Q32 ALL 60: Hán archive independent from production arrays / engine', () => {
  it('pins original Hán bytes and openly counts 59/60 available Hán rows, not a fabricated 60/60', () => {
    expect(createHash('sha256').update(sourceBytes).digest('hex')).toBe(
      '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce',
    );
    expect(HAN_CORPUS_MANIFEST.find((entry) => entry.quyen === 32)?.sha256).toBe(
      '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce',
    );
    expect(matches).toHaveLength(59);
    expect(fromHan.size).toBe(59 * 12);
    expect(fromHan.has('壬子:子')).toBe(false); // The entire original Hán 壬子 day is omitted.
    expect(matches.some((match) => match[1] === '巳亥')).toBe(true); // Hán typo for 己亥.
    expect(kiemTraTheoVanBanHan(rows)).toMatchObject({
      errors: [],
      coHan: 708,
      giongThan: 659,
      thanKhacHaiBan: 2,
      thanKhongLienChu: 47,
      thieuHangHan: 12,
    });
  });

  it('catches EVERY single flipped 五不 encountered in Hán (708 separate mutations)', () => {
    let mutations = 0;
    for (const row of rows) {
      for (let h = 0; h < 12; h++) {
        if (!fromHan.has(dayKey(row) + ':' + chiHan[h])) continue;
        const actual = row.oGio[h]!;
        const changed = thayO(rows, dayKey(row), h, { ...actual, nguBatNgo: !actual.nguBatNgo });
        expect(kiemTraTheoVanBanHan(changed).errors).toContain(
          'NGU_BAT_NGO ' + dayKey(row) + ':' + chiHan[h],
        );
        mutations++;
      }
    }
    expect(mutations).toBe(708);
  });

  it('catches EVERY tampered directly legible Hán God, and two explicitly different Vietnamese labels (661 mutations)', () => {
    let mutations = 0;
    for (const row of rows) {
      for (let h = 0; h < 12; h++) {
        const key = dayKey(row) + ':' + chiHan[h];
        const actual = row.oGio[h]!;
        const original = fromHan.get(key);
        if (!original || original.thanGioHan === null) continue;
        const wrong = actual.thanGio === 'THANH_LONG' ? 'MINH_DUONG' : 'THANH_LONG';
        const changed = thayO(rows, dayKey(row), h, { ...actual, thanGio: wrong });
        const marker = HAI_SAI_KHAC_HAN_VIET[key] ? 'THAN_VIET_DI_BAN ' : 'THAN_HAN ';
        expect(kiemTraTheoVanBanHan(changed).errors).toContain(marker + key);
        mutations++;
      }
    }
    expect(mutations).toBe(661);
  });
});
