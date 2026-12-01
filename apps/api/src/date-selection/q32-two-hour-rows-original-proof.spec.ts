import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { HAN_CORPUS_MANIFEST, KANRIPO_KR3G0051_REVISION } from '../sources/han-source-manifest';
import { laySaiKhacNguonHan } from '../sources/han-source-discrepancies';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';
import {
  HAI_DONG_12_GIO_NGUON_Q32,
  kiemTraHaiDongGioNguonQ32,
} from './q32-two-hour-rows-original-proof';

const original = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_031.txt'),
);
const han = original.toString('utf8');

describe('D2.4 Q32 directly read two 12-hour rows, original Hán defects not normalized away', () => {
  it('pins the exact 50,573-byte WYG Hán archive, not a live network lookup or an inferred full 60×12 table', () => {
    expect(original.length).toBe(50573);
    const sha = createHash('sha256').update(original).digest('hex');
    expect(sha).toBe('6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce');
    expect(HAN_CORPUS_MANIFEST.find((row) => row.quyen === 32)).toMatchObject({
      tep: 'KR3g0051_031.txt',
      revision: KANRIPO_KR3G0051_REVISION,
      sha256: sha,
    });
    expect(HAI_DONG_12_GIO_NGUON_Q32).toHaveLength(2);
    expect(kiemTraHaiDongGioNguonQ32()).toEqual([]);
  });

  it('Hán 17a prints 巳亥 rather than 己亥, but row content agrees Ngũ Bất Ngộ at 丑/亥', () => {
    const before = han.split('<pb:KR3g0051_WYG_031-17a>¶')[1]!;
    expect(before).toContain('巳亥日十二時');
    expect(before).not.toContain('己亥日十二時');
    const row = before.split('巳亥日十二時¶')[1]!.split('庚子日十二時¶')[0]!;
    expect(row).toContain('丑時(玉堂遇/五不)');
    expect(row).toContain('亥時(日建遇寳光刑/五不');
    expect(row).toContain('辰時(司命/旬空)');
    expect(row).toContain('午時(日禄/)');
    expect(row).toContain('戌時(金匱/)');
    const actual = HAI_DONG_12_GIO_NGUON_Q32[0]!;
    expect(actual).toMatchObject({
      maNguon: 'Q32:GIO_KY_HOI',
      ngayCanChi: { can: ThienCan.KY, chi: DiaChi.HOI },
      folioHan: 'WYG_031-17a..17b',
      trangInViet: [667, 668],
      trangPdfViet: [670, 671],
      saiKhacId: 'Q32_KY_HOI_KANRIPO_JI_AS_SI',
      duocKetLuanGio: false,
      duocKetLuanNgay: false,
    });
    expect(actual.oGio.filter((cell) => cell.nguBatNgo).map((x) => x.chiGio)).toEqual([
      DiaChi.SUU,
      DiaChi.HOI,
    ]);
    expect(laySaiKhacNguonHan(actual.saiKhacId)).toMatchObject({
      quyen: 32,
      loai: 'TRANSCRIPTION_GLYPH',
      anchorHan: 'KR3g0051_WYG_031-17a..17b',
    });
  });

  it('Hán WYG_031-23a omits entire 壬子 row between 辛亥 and 癸丑; Việt p671–672 has 12 cells', () => {
    const relevant = han.split('辛亥日十二時¶')[1]!.split('癸丑日十二時¶')[0]!;
    expect(relevant).toContain('<pb:KR3g0051_WYG_031-23a>¶');
    expect(relevant).not.toContain('壬子日十二時');
    expect(han).not.toContain('壬子日十二時¶');
    const actual = HAI_DONG_12_GIO_NGUON_Q32[1]!;
    expect(actual).toMatchObject({
      maNguon: 'Q32:GIO_NHAM_TY',
      ngayCanChi: { can: ThienCan.NHAM, chi: DiaChi.TY },
      folioHan: 'WYG_031-23a',
      trangInViet: [671, 672],
      trangPdfViet: [674, 675],
      saiKhacId: 'Q32_NHAM_TY_KANRIPO_ROW_OMITTED',
      duocKetLuanGio: false,
      duocKetLuanNgay: false,
    });
    expect(actual.oGio.filter((cell) => cell.nguBatNgo).map((x) => x.chiGio)).toEqual([
      DiaChi.THAN,
    ]);
    expect(actual.oGio[DIA_CHI_THEO_THU_TU.indexOf(DiaChi.THAN)]).toMatchObject({
      chiGio: DiaChi.THAN,
      thanGio: 'THANH_LONG',
      nguBatNgo: true,
    });
    expect(laySaiKhacNguonHan(actual.saiKhacId)).toMatchObject({
      quyen: 32,
      loai: 'TRANSCRIPTION_OMISSION',
      anchorHan: 'KR3g0051_WYG_031-23a',
    });
  });

  it('24/24 original two-row officer gods and Ngũ Bất Ngộ flags match ONE existing Q7/Q32 hour calculation', () => {
    let count = 0,
      forbidden = 0;
    for (const day of HAI_DONG_12_GIO_NGUON_Q32) {
      const actual = xetCacGioTrongNgay({
        canChiNgay: day.ngayCanChi,
        canChiNam: { can: ThienCan.GIAP, chi: DiaChi.DAN },
        canChiThang: { can: ThienCan.BINH, chi: DiaChi.MAO },
        nguoiLienQuan: [],
      });
      expect(actual).toHaveLength(12);
      for (let i = 0; i < 12; i++) {
        const expected = day.oGio[i]!;
        const hour = actual[i]!;
        expect(expected.chiGio).toBe(DIA_CHI_THEO_THU_TU[i]);
        expect(hour.chiGio).toBe(expected.chiGio);
        expect(hour.thanHoangHac.ma).toBe(expected.thanGio);
        expect(hour.lyDoTranh.includes('Ngũ Bất Ngộ')).toBe(expected.nguBatNgo);
        expect(day.duocKetLuanGio).toBe(false);
        expect(day.duocKetLuanNgay).toBe(false);
        count++;
        if (expected.nguBatNgo) forbidden++;
      }
    }
    expect(count).toBe(24);
    expect(forbidden).toBe(3);
  });

  it('fail closed for missing hour or row, wrong source pages/glyph, forged marked hour and a false full-day oracle', () => {
    const source = HAI_DONG_12_GIO_NGUON_Q32;
    expect(kiemTraHaiDongGioNguonQ32(source)).toEqual([]);
    for (const patch of [
      { duocKetLuanGio: true },
      { duocKetLuanNgay: true },
      { trangInViet: [666, 667] },
      { trangPdfViet: [669, 670] },
      { folioHan: 'WYG_031-17a' },
      { saiKhacId: 'Q32_NHAM_TY_KANRIPO_ROW_OMITTED' },
      { ngayCanChi: { can: ThienCan.KY, chi: DiaChi.TY } },
      { oGio: source[0]!.oGio.slice(1) },
      {
        oGio: source[0]!.oGio.map((row, index) =>
          index === 1 ? { ...row, nguBatNgo: false } : row,
        ),
      },
      {
        oGio: source[0]!.oGio.map((row, index) =>
          index === 6 ? { ...row, thanGio: 'BAO_QUANG' } : row,
        ),
      },
    ]) {
      const swapped = [{ ...source[0]!, ...patch }, source[1]!];
      expect(kiemTraHaiDongGioNguonQ32(swapped as typeof source).length).toBeGreaterThan(0);
    }
    expect(kiemTraHaiDongGioNguonQ32([...source].reverse())).not.toEqual([]);
    expect(kiemTraHaiDongGioNguonQ32(source.slice(1))).not.toEqual([]);
    expect(kiemTraHaiDongGioNguonQ32([...source, source[0]!])).not.toEqual([]);
  });

  it('a forged runtime 12-hour array is rejected by independent original-source proof, not simply trusted', () => {
    const real = xetCacGioTrongNgay;
    let count = 0;
    const fake = (input: Parameters<typeof real>[0]): readonly GioDuocChon[] => {
      const hours = real(input);
      count++;
      return hours.map((hour) =>
        hour.chiGio === DiaChi.SUU
          ? { ...hour, thanHoangHac: { ...hour.thanHoangHac, ma: 'MINH_DUONG' as const } }
          : hour,
      );
    };
    expect(kiemTraHaiDongGioNguonQ32(HAI_DONG_12_GIO_NGUON_Q32, fake)).not.toEqual([]);
    expect(count).toBe(2);
  });
});
