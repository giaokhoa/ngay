import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { SON_24_THEO_VONG_Q2, timHuongDoiQ2 } from './q2-24-mountain-context';
import { timCungQ2TheoSon } from './q2-24-mountain-palaces';
import { doiChieuThaiTueTuePhaQ3, laChiNamQ3Han } from './q3-annual-thai-tue-sue-pha';

const HAN_Q3 = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_003.txt'),
  'utf8',
);
const HAN_XOA_DANH_TRANG = HAN_Q3.replace(/<pb:[^>]*>/g, '').replace(/[\s¶]/g, '');
const SHA_Q3 = '44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616';

// Q3 Hán WYG_003-13b/16b; Việt T1 PDF228/p222 and PDF233/p227.
// Explicit oracle pairs from the original 12-sector diagrams, not a guessed
// "good direction" rule or an external calendar year lookup.
const NAM_THAI_TUE_TUE_PHA = [
  ['子', '午'],
  ['丑', '未'],
  ['寅', '申'],
  ['卯', '酉'],
  ['辰', '戌'],
  ['巳', '亥'],
  ['午', '子'],
  ['未', '丑'],
  ['申', '寅'],
  ['酉', '卯'],
  ['戌', '辰'],
  ['亥', '巳'],
] as const;

describe('D7 Q3 annual SPATIAL evidence Tai Sui / Sui Po / Da Hao, not day Ji', () => {
  it('pins exact Q3 Kanripo/WYG original text, revision, page markers and independent Hán clauses', () => {
    expect(createHash('sha256').update(HAN_Q3).digest('hex')).toBe(SHA_Q3);
    expect(HAN_Q3).toContain('#+PROPERTY: JUAN 卷三');
    for (const mark of ['13b', '15b', '16b', '17a']) {
      expect(HAN_Q3).toContain('<pb:KR3g0051_WYG_003-' + mark + '>');
    }
    expect(HAN_XOA_DANH_TRANG).toContain('神樞經曰太歲人君之象率領諸神統正方位');
    expect(HAN_XOA_DANH_TRANG).toContain('抵太歲名曰歲下負太歲名曰歲破');
    expect(HAN_XOA_DANH_TRANG).toContain('廣聖厯曰歲破者太歲所衝之辰也');
    expect(HAN_XOA_DANH_TRANG).toContain('明時總要曰歲破者子年在午順行十二辰是也');
    expect(HAN_XOA_DANH_TRANG).toContain('按大耗即係歲破而復以大耗名者');
    expect(HAN_XOA_DANH_TRANG).toContain('不可向之');
  });

  it('12 original annual branches map to exactly opposite Tai Sui and Sui Po Q2 sectors', () => {
    for (const [chiNam, tuePha] of NAM_THAI_TUE_TUE_PHA) {
      const row = doiChieuThaiTueTuePhaQ3(chiNam, tuePha);
      expect(row).toMatchObject({
        chiNamHan: chiNam,
        sonThaiTueHan: chiNam,
        sonTuePhaHan: tuePha,
        sonTacDongHan: tuePha,
        phamVi: 'Q3_NIEN_THAN_KHONG_GIAN_KHONG_PHAI_NGAY_KY',
        chuHanNguon: '太歲歲破大耗',
        quanHeNguon: 'TRUNG_O_TUE_PHA_DAI_HAO',
        doiChieu24Son: 'DOI_VI_12_O_THEO_Q2',
        dauVetNam: 'CHI_NAM_DUOC_CAP_DOC_LAP_CHUA_XAC_MINH_RANH_GIAO_NAM',
        duocPhepKetLuanPhuongTotXau: false,
        duocKetLuanNgay: false,
      });
      expect(row.nguonHan).toEqual({
        file: 'KR3g0051_003.txt',
        sourceSha256: SHA_Q3,
        trang: ['WYG_003-13b', 'WYG_003-15b', 'WYG_003-16b', 'WYG_003-17a'],
      });
      expect(row.nguonViet).toEqual({
        tap: 1,
        trangIn: [222, 225, 227],
        trangPdf: [228, 231, 233],
      });
      expect(row.cungThaiTueHan).toBe(timCungQ2TheoSon(chiNam).cungHan);
      expect(row.cungTuePhaHan).toBe(timCungQ2TheoSon(tuePha).cungHan);
      expect(timHuongDoiQ2(chiNam)).toBe(tuePha);
      const direct = doiChieuThaiTueTuePhaQ3(chiNam, chiNam);
      expect(direct.quanHeNguon).toBe('TRUNG_O_THAI_TUE');
      expect(direct.duocKetLuanNgay).toBe(false);
      expect(direct.duocPhepKetLuanPhuongTotXau).toBe(false);
    }
  });

  it('covers all 12 annual branches × 24 Q2 sector names but NEVER claims unaffected dates', () => {
    for (const [chiNam, tuePha] of NAM_THAI_TUE_TUE_PHA) {
      for (const sector of SON_24_THEO_VONG_Q2) {
        const data = doiChieuThaiTueTuePhaQ3(chiNam, sector);
        const expected =
          sector === chiNam
            ? 'TRUNG_O_THAI_TUE'
            : sector === tuePha
              ? 'TRUNG_O_TUE_PHA_DAI_HAO'
              : 'KHONG_TRUNG_HAI_O_DA_DOI_CHIEU';
        expect(data.quanHeNguon).toBe(expected);
        expect(data.sonTacDongHan).toBe(sector);
        expect(data.duocPhepKetLuanPhuongTotXau).toBe(false);
        expect(data.duocKetLuanNgay).toBe(false);
        expect(data).not.toHaveProperty('ngayTot');
        expect(data).not.toHaveProperty('ngayXau');
        expect(data).not.toHaveProperty('ketLuanNenKy');
        expect(data).not.toHaveProperty('huongTot');
        expect(data).not.toHaveProperty('doLaBan');
      }
    }
  });

  it('missing site sector stays UNKNOWN; no GPS, year boundary or DOB is guessed', () => {
    const row = doiChieuThaiTueTuePhaQ3('子');
    expect(row.sonTacDongHan).toBeNull();
    expect(row.quanHeNguon).toBe('CHUA_CO_SON_TAC_DONG');
    expect(row.sonThaiTueHan).toBe('子');
    expect(row.sonTuePhaHan).toBe('午');
    expect(row).not.toHaveProperty('ngayDanSu');
    expect(row).not.toHaveProperty('namDanSu');
    expect(row).not.toHaveProperty('ngaySinh');
    expect(row).not.toHaveProperty('gio');
    expect(row).not.toHaveProperty('lat');
    expect(row.duocKetLuanNgay).toBe(false);
  });

  it('rejects day/moon-stem/spirit names and fabricated 24-mountain entries', () => {
    for (const bad of [
      '',
      '甲',
      '癸',
      '戊',
      '己',
      '庚',
      '朔',
      '月破',
      'Q6_KIEP_SAT',
      '2026',
      'Tý',
      '巳年',
      '亥 ',
    ]) {
      expect(laChiNamQ3Han(bad)).toBe(false);
      expect(() => doiChieuThaiTueTuePhaQ3(bad)).toThrow(RangeError);
    }
    for (const bad of ['W', '東', '北', '戊', '己', 'Thìn', '0°', '100', '午日']) {
      expect(() => doiChieuThaiTueTuePhaQ3('子', bad)).toThrow(RangeError);
    }
    expect(laChiNamQ3Han('巳')).toBe(true);
    expect(() => doiChieuThaiTueTuePhaQ3('巳', '戊')).toThrow(RangeError);
  });
});
