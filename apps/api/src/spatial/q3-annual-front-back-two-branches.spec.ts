import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { SON_24_THEO_VONG_Q2 } from './q2-24-mountain-context';
import { timCungQ2TheoSon } from './q2-24-mountain-palaces';
import { doiChieuThaiTueTuePhaQ3 } from './q3-annual-thai-tue-sue-pha';
import { doiChieuTangMonThaiAmDieuKhachQ3 } from './q3-annual-front-back-two-branches';

const archived = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_003.txt'),
  'utf8',
);
const normalized = archived.replace(/<pb:[^>]*>/g, '').replace(/[\s¶]/g, '');
const SHA = '44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616';

// Hán WYG_003-28b / 29b–30b, Việt T1 PDF249/p243 and PDF250/p244.
// Two branches ahead/behind for each of 12 annual branches: independent
// test oracle grounded in BOTH original diagrams and Hán year-Tý examples.
const ANNUAL_TWO_BRANCHES = [
  ['子', '寅', '戌'],
  ['丑', '卯', '亥'],
  ['寅', '辰', '子'],
  ['卯', '巳', '丑'],
  ['辰', '午', '寅'],
  ['巳', '未', '卯'],
  ['午', '申', '辰'],
  ['未', '酉', '巳'],
  ['申', '戌', '午'],
  ['酉', '亥', '未'],
  ['戌', '子', '申'],
  ['亥', '丑', '酉'],
] as const;

describe('D7 Q3 Tang Mon and Tai Yin / Dieu Khach: annual spatial source ONLY', () => {
  it('pins exact Hán Q3 source file and independently witnessed clauses without merging Tai Yin traditions', () => {
    expect(createHash('sha256').update(archived).digest('hex')).toBe(SHA);
    for (const page of ['28b', '29b', '30a', '30b']) {
      expect(archived).toContain('<pb:KR3g0051_WYG_003-' + page + '>');
    }
    expect(normalized).toContain('紀歲厯曰喪門者歲之凶神也主死喪哭泣之事常居歲前二辰');
    expect(normalized).toContain('蓬瀛書曰子年在寅順行十二辰');
    expect(normalized).toContain('神樞經曰太隂者歲后也常居歲後二辰');
    expect(normalized).toContain('二辰子年起戌順行十二辰');
    expect(normalized).toContain('太歲前三位為太隂與此同名不同位');
    expect(normalized).toContain('紀歲厯曰弔客者歲之凶神也主疾病哀泣之事常居歲後二辰');
    expect(normalized).toContain('蓬瀛書曰子年在戌順行十二辰是也');
  });

  it('maps all 12 year branches exactly to Tang Mon +2 and Tai Yin / Dieu Khach -2', () => {
    for (const [year, tangMon, thaiAm] of ANNUAL_TWO_BRANCHES) {
      const data = doiChieuTangMonThaiAmDieuKhachQ3(year, thaiAm);
      expect(data).toMatchObject({
        phamVi: 'Q3_NIEN_THAN_TRUOC_SAU_2_CHI_KHONG_PHAI_NGAY',
        chiNamHan: year,
        tangMonHan: tangMon,
        thaiAmHan: thaiAm,
        dieuKhachHan: thaiAm,
        sonTacDongHan: thaiAm,
        quanHeNguon: 'TRUNG_O_THAI_AM_DIEU_KHACH',
        lopThaiAm: 'Q3_THAI_AM_HAU_2_CHI_KHAC_FOUR_LI_THREE_YUAN',
        duocPhepKetLuanPhuongTotXau: false,
        duocKetLuanNgay: false,
      });
      expect(data.nguonHan).toEqual({
        file: 'KR3g0051_003.txt',
        sourceSha256: SHA,
        trang: ['WYG_003-28b', 'WYG_003-29b', 'WYG_003-30a', 'WYG_003-30b'],
      });
      expect(data.nguonViet).toEqual({
        tap: 1,
        trangIn: [243, 244],
        trangPdf: [249, 250],
      });
      expect(data.cungTangMonHan).toBe(timCungQ2TheoSon(tangMon).cungHan);
      expect(data.cungThaiAmDieuKhachHan).toBe(timCungQ2TheoSon(thaiAm).cungHan);
      expect(doiChieuTangMonThaiAmDieuKhachQ3(year, tangMon).quanHeNguon).toBe('TRUNG_O_TANG_MON');
      // A Q3 front/back branch is NOT Tai Sui or Sui Po position by default.
      const taiTue = doiChieuThaiTueTuePhaQ3(year);
      expect(tangMon).not.toBe(taiTue.sonThaiTueHan);
      expect(thaiAm).not.toBe(taiTue.sonTuePhaHan);
    }
  });

  it('12×24 independent spatial comparisons never become 12×24 day-Ji decisions', () => {
    for (const [year, tangMon, thaiAm] of ANNUAL_TWO_BRANCHES) {
      for (const son of SON_24_THEO_VONG_Q2) {
        const result = doiChieuTangMonThaiAmDieuKhachQ3(year, son);
        const relation =
          son === tangMon
            ? 'TRUNG_O_TANG_MON'
            : son === thaiAm
              ? 'TRUNG_O_THAI_AM_DIEU_KHACH'
              : 'KHONG_TRUNG_HAI_O_NGUON_Q3_DA_DOI_CHIEU';
        expect(result.quanHeNguon).toBe(relation);
        expect(result.duocPhepKetLuanPhuongTotXau).toBe(false);
        expect(result.duocKetLuanNgay).toBe(false);
        expect(result).not.toHaveProperty('ketLuanNenKy');
        expect(result).not.toHaveProperty('ngayTot');
        expect(result).not.toHaveProperty('ngayXau');
        expect(result).not.toHaveProperty('huongTot');
        expect(result).not.toHaveProperty('doLaBan');
      }
    }
  });

  it('missing spatial target preserves UNKNOWN without year/date/birth or compass degree inference', () => {
    const data = doiChieuTangMonThaiAmDieuKhachQ3('子');
    expect(data.sonTacDongHan).toBeNull();
    expect(data.quanHeNguon).toBe('CHUA_CO_SON_TAC_DONG');
    expect(data.tangMonHan).toBe('寅');
    expect(data.thaiAmHan).toBe('戌');
    expect(data.dieuKhachHan).toBe('戌');
    expect(data).not.toHaveProperty('namDanSu');
    expect(data).not.toHaveProperty('ngayDanSu');
    expect(data).not.toHaveProperty('ngaySinh');
    expect(data).not.toHaveProperty('lat');
    expect(data).not.toHaveProperty('lon');
    expect(data.duocKetLuanNgay).toBe(false);
  });

  it('rejects 24-mountain glyphs as annual year branches and forged spatial targets', () => {
    for (const year of [
      '',
      '甲',
      '癸',
      '戊',
      '己',
      '乾',
      '坤',
      'Q4:QUAN_PHU',
      '2026',
      'Tý',
      '卯年',
      '亥 ',
    ]) {
      expect(() => doiChieuTangMonThaiAmDieuKhachQ3(year)).toThrow(RangeError);
    }
    for (const target of ['N', '東', '北', '戊', '己', 'Mão', '270°', 'Tuất', '甲子']) {
      expect(() => doiChieuTangMonThaiAmDieuKhachQ3('子', target)).toThrow(RangeError);
    }
    // This exact Han glyph is a valid yearly Earthly Branch, not the
    // year Heavenly Stem 己 appearing in another book clause.
    expect(doiChieuTangMonThaiAmDieuKhachQ3('巳', '卯').quanHeNguon).toBe(
      'TRUNG_O_THAI_AM_DIEU_KHACH',
    );
  });
});
